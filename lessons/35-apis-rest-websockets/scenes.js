/* Lesson 35: APIs, REST and WebSockets: animated scenes
 * Facts used: Fielding 2000 dissertation ch. 5 (REST constraints: client-server, stateless, cache, uniform interface,
 * layered system, optional code-on-demand); RFC 9110 (safe and idempotent methods; PUT creates or replaces; 201 + Location;
 * 204; 400; 404; 101 Switching Protocols); RFC 5789 (PATCH: partial change, "neither safe nor idempotent");
 * Stripe API docs + IETF draft "The Idempotency-Key HTTP Header Field" (idempotency keys for POST);
 * RFC 6202 (short polling vs long polling); MDN "Using server-sent events" (one-way, text/event-stream, auto-reconnect);
 * RFC 6455 (WebSocket: HTTP Upgrade handshake, 101, Sec-WebSocket-Key/Accept, version 13, frames, ping/pong/close,
 * "independent TCP-based protocol", ports 80 and 443).
 * The weather numbers, todo ids, order numbers and names are illustrative examples.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const TINY = { w: 50, h: 40, iconSize: 20 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end (unless keep) */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'api',
  title: 'An API is a contract: the app asks in the agreed way, the server answers',
  build(s) {
    s.tag('t0', 400, 36, 'API = Application Programming Interface', 'title');
    s.node('app', 100, 150, '📱', 'Weather app\n(the client)', SM);
    s.node('srv', 700, 150, '🗄️', 'Weather service\n(the server)', SM);
    s.node('db', 700, 315, '🗃️', 'Its database', SM);
    s.link('l1', 'app', 'srv', { dashed: true });
    s.link('l2', [700, 230], 'db');
    s.area('menu', 400, 262, 340, 140, 'The API contract (like a menu)', '');
    s.tag('m1', 400, 232, 'GET /weather?city=Pune', 'plain');
    s.tag('m2', 400, 260, 'GET /forecast?city=Pune&days=3', 'plain');
    s.tag('m3', 400, 288, 'Answers in JSON · needs an API key', 'plain');
    s.packet('req', 'GET /weather?city=Pune', '#38bdf8');
    s.packet('q2', 'read Pune data', '#fbbf24');
    s.packet('q3', 'rows', '#fbbf24');
    s.packet('res', '200 OK · JSON', '#4ade80');
    s.tag('json', 400, 96, '{ "city": "Pune", "tempC": 31 }   (example data)', 'good');
    s.tag('hide', 400, 356, 'The app never sees the code or the database behind the API', 'note');
    s.tag('big', 400, 396, 'API = a contract between programs', 'big');
  },
  steps: [
    { text: 'Two programs need to talk. A <b>weather app</b> on your phone needs today\'s weather, which lives in the weather service\'s database. The app cannot open that database directly. It needs an agreed way to ask.',
      run(s) { showAll(s, ['t0', 'app', 'srv', 'db', 'l1', 'l2']); } },
    { text: 'So the service publishes an <b>API</b>, an Application Programming Interface. It is a <b>contract</b>: what you may ask for, exactly how to ask, and what you will get back. Like a restaurant menu, it lists what you can order, not how the kitchen cooks.',
      run(s) { showAll(s, ['menu', 'm1', 'm2', 'm3']); } },
    { text: 'The app sends a request that follows the contract: a method, a URL with the city, and its API key in a header. Over the internet, a web API uses HTTP, from Lesson 31.',
      async run(s, a) { s.hl('srv', false); await fly(s, 'req', 'app', 'srv', 1500, a); s.hl('srv'); } },
    { text: 'Behind the API, the server\'s own code checks the request, reads its database, and builds the answer. This part is hidden from the app.',
      async run(s, a) { s.hl('srv'); await fly(s, 'q2', 'srv', 'db', 900, a); s.hl('db'); await fly(s, 'q3', 'db', 'srv', 900, a); s.hl('db', false); } },
    { text: 'The response comes back: a <b>status code</b>, here 200 OK, and the data, usually as <b>JSON</b>, a simple text format of names and values.',
      async run(s, a) { s.hl('srv', false); await fly(s, 'res', 'srv', 'app', 1500, a); s.show('json'); s.hl('app'); } },
    { text: 'The app never sees the code or the database. The service can change them freely, and as long as the contract stays the same, the app keeps working. This is a <b>web API</b>, called over the network. A <b>library API</b>, like a Python function, or the socket functions of Lesson 15, is the same idea inside one program.',
      run(s) { s.hl('app', false); s.show('hide'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stateless',
  title: 'Stateless, layered and cacheable: why any server can answer any request',
  build(s) {
    s.tag('t0', 400, 28, 'Stateless: every request carries everything the server needs', 'title');
    s.node('cl', 80, 210, '💻', 'Client app', SM);
    s.node('cache', 255, 210, '📦', 'Cache', SM);
    s.node('lb', 430, 210, '⚖️', 'Load balancer', SM);
    s.node('s1', 690, 85, '🗄️', 'Server 1', SM);
    s.node('s2', 690, 210, '🗄️', 'Server 2', SM);
    s.node('s3', 690, 335, '🗄️', 'Server 3', SM);
    s.link('k1', 'cl', 'cache'); s.link('k2', 'cache', 'lb');
    s.link('k3', 'lb', 's1'); s.link('k4', 'lb', 's2'); s.link('k5', 'lb', 's3');
    s.tag('carry', 260, 118, 'Request = method + URL + token + data', 'note');
    s.packet('r1', 'GET /orders · token', '#38bdf8');
    s.packet('r2', 'GET /orders · token', '#38bdf8');
    s.packet('r3', 'GET /products/9', '#a78bfa');
    s.packet('r3b', '200 · cached copy', '#4ade80');
    s.tag('down', 590, 178, '✖ Server 2 down', 'bad');
    s.tag('any', 430, 322, 'No session kept on a server → any server can answer', 'good');
    s.tag('big', 400, 396, 'Stateless + cacheable = easy to scale', 'big');
  },
  steps: [
    { text: 'REST servers are <b>stateless</b>. The server keeps no memory of your earlier requests. So every request must carry everything needed: the method, the URL, the data, and who you are, usually a <b>token</b>, which Lesson 33 explains.',
      run(s) { showAll(s, ['t0', 'cl', 'cache', 'lb', 's1', 's2', 's3', 'k1', 'k2', 'k3', 'k4', 'k5', 'carry']); s.setText('carry', 'Request = method + URL + token + data'); } },
    { text: 'Request one passes the cache and the load balancer, and reaches server 1, which answers it.',
      async run(s, a) { s.hl('s1', false); await fly(s, 'r1', 'cl', 'cache', 700, a, true); await s.move('r1', ['cache', 'lb', 's1'], 1300, a); s.hide('r1'); s.hl('s1'); } },
    { text: 'Request two lands on server 3. Server 3 never saw request one, and it does not need to. The token inside the request says who you are, so any server can answer.',
      async run(s, a) { s.hl('s1', false); s.hl('s3', false); await fly(s, 'r2', 'cl', 'cache', 700, a, true); await s.move('r2', ['cache', 'lb', 's3'], 1300, a); s.hide('r2'); s.hl('s3'); s.show('any'); } },
    { text: 'If server 2 goes down, no session is lost, because no server was holding one. The load balancer simply uses the others, and adding servers is easy. This also shows the <b>layered</b> rule: the client talks only to the next layer, and cannot tell how many servers are behind it.',
      run(s) { s.hl('s3', false); s.show('down'); } },
    { text: '<b>Cacheable</b>: a response must say whether it may be cached, and for how long. Here a cache answers a repeated GET itself, without disturbing the servers at all.',
      async run(s, a) { s.setText('carry', 'Response said: Cache-Control: max-age=60'); s.hl('cache', false);
        await fly(s, 'r3', 'cl', 'cache', 900, a); s.hl('cache'); await fly(s, 'r3b', 'cache', 'cl', 900, a); } },
    { text: 'Careful: stateless does <b>not</b> mean the server stores no data. Orders still live in the database. It means the server keeps no memory of the <b>conversation</b> between requests. Together, these rules make REST easy to scale.',
      run(s) { s.hl('cache', false); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'crud',
  title: 'One resource, many methods: create, read, update and delete a to-do',
  build(s) {
    s.tag('t0', 400, 26, 'Collection: /todos  ·  One item: /todos/42', 'title');
    s.node('cl', 80, 78, '💻', 'Client', SM);
    s.node('sv', 720, 78, '🗄️', 'Todo API server', SM);
    s.link('ln', 'cl', 'sv', { dashed: true });
    const P = [['p1', 'POST /todos'], ['a1', '201 Created'], ['p2', 'GET /todos/42'], ['a2', '200 OK + JSON'],
      ['p3', 'PATCH /todos/42'], ['a3', '200 OK'], ['p4', 'DELETE /todos/42'], ['a4', '204 No Content'],
      ['p5', 'GET /todos/42'], ['a5', '404 Not Found'], ['p6', 'POST /todos (no title)'], ['a6', '400 Bad Request']];
    P.forEach(([id, l]) => s.packet(id, l, id[0] === 'p' ? '#38bdf8' : '#4ade80'));
    s.tag('r1', 400, 148, 'POST /todos  {"title":"Revise REST"}  →  201 Created · Location: /todos/42', 'good');
    s.tag('r2', 400, 186, 'GET /todos/42  →  200 OK  {"id":42, "title":"Revise REST", "done":false}', 'good');
    s.tag('r3', 400, 224, 'PATCH /todos/42  {"done":true}  →  200 OK', 'good');
    s.tag('r4', 400, 262, 'DELETE /todos/42  →  204 No Content', 'good');
    s.tag('r5', 400, 300, 'GET /todos/42  →  404 Not Found', 'bad');
    s.tag('r6', 400, 338, 'POST /todos  {}  (title missing)  →  400 Bad Request', 'bad');
    s.tag('big', 400, 392, 'URL = the noun · method = the verb', 'big');
  },
  steps: [
    { text: 'In REST, every thing is a <b>resource</b> with its own URL. All to-dos together are a <b>collection</b>. One to-do has its own URL, ending in its number, 42. The URL names the thing. The HTTP method says what to do with it.',
      run(s) { showAll(s, ['t0', 'cl', 'sv', 'ln']); } },
    { text: '<b>Create</b>: POST to the collection, with the new to-do as JSON. The server answers <b>201 Created</b>, and its Location header gives the URL of the new to-do.',
      async run(s, a) { await fly(s, 'p1', 'cl', 'sv', 1200, a); await fly(s, 'a1', 'sv', 'cl', 1200, a); s.show('r1'); } },
    { text: '<b>Read</b>: GET the to-do\'s URL. The answer is <b>200 OK</b>, with the to-do as JSON. GET only reads. It changes nothing on the server.',
      async run(s, a) { await fly(s, 'p2', 'cl', 'sv', 1100, a); await fly(s, 'a2', 'sv', 'cl', 1100, a); s.show('r2'); } },
    { text: '<b>Update</b>: PATCH sends only the field that changes, here done equals true. PUT would send the whole to-do, to replace it. Both usually answer 200 OK, or 204 if no body comes back.',
      async run(s, a) { await fly(s, 'p3', 'cl', 'sv', 1100, a); await fly(s, 'a3', 'sv', 'cl', 1100, a); s.show('r3'); } },
    { text: '<b>Delete</b>: DELETE removes it. <b>204 No Content</b> means it worked, and there is nothing to send back.',
      async run(s, a) { await fly(s, 'p4', 'cl', 'sv', 1100, a); await fly(s, 'a4', 'sv', 'cl', 1100, a); s.show('r4'); } },
    { text: 'Now GET the same to-do again: <b>404 Not Found</b>, because it is gone. And a create request without a title gets <b>400 Bad Request</b>: the client sent something wrong. Picking the right status code is part of good REST design.',
      async run(s, a) { await fly(s, 'p5', 'cl', 'sv', 900, a); await fly(s, 'a5', 'sv', 'cl', 900, a); s.show('r5');
        await fly(s, 'p6', 'cl', 'sv', 900, a); await fly(s, 'a6', 'sv', 'cl', 900, a); s.show('r6'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'idem',
  title: 'A lost response and a retry: why idempotency matters',
  build(s) {
    s.tag('t0', 400, 28, 'Idempotent = doing it twice has the same effect as doing it once', 'title');
    s.node('app', 90, 112, '📱', 'Shopping app', SM);
    s.node('api', 710, 112, '🗄️', 'Orders API', SM);
    s.link('ln', 'app', 'api', { dashed: true });
    s.packet('po1', 'POST /orders', '#38bdf8');
    s.packet('ok1', '201 Created', '#4ade80');
    s.packet('po2', 'POST /orders (retry)', '#38bdf8');
    s.packet('ok2', '201 Created (a 2nd order!)', '#f87171');
    s.packet('pu1', 'PUT /orders/7', '#a78bfa');
    s.packet('pu2', 'PUT /orders/7 (retry)', '#a78bfa');
    s.packet('pk1', 'POST /orders · Idempotency-Key: a1b2', '#fbbf24');
    s.packet('pk2', 'same POST, same key (retry)', '#fbbf24');
    s.packet('sv', 'saved 201 · same order', '#4ade80');
    s.tag('lost', 450, 74, '✖ response lost', 'bad');
    s.tag('res1', 400, 205, 'POST twice → 2 orders, money taken twice', 'bad');
    s.tag('res2', 400, 252, 'PUT twice → order 7 ends in the same state', 'good');
    s.tag('res3', 400, 299, 'POST + same key twice → server returns the saved result', 'good');
    s.tag('note', 400, 346, 'GET, PUT, DELETE: idempotent · POST, PATCH: not guaranteed', 'note');
    s.tag('big', 400, 394, 'Safe to retry = idempotent', 'big');
  },
  steps: [
    { text: 'Networks fail. Your app sends a POST to place an order. The server creates it, but the response is <b>lost</b> on the way back. Now the app cannot tell whether the order went through.',
      async run(s, a) { showAll(s, ['t0', 'app', 'api', 'ln']); s.hide('lost');
        await fly(s, 'po1', 'app', 'api', 1200, a); await fly(s, 'ok1', 'api', [450, 112], 800, a); s.show('lost'); } },
    { text: 'If the app simply retries the POST, the server creates a <b>second</b> order. You are charged twice. POST is <b>not idempotent</b>: each call may create something new.',
      async run(s, a) { s.hide('lost'); await fly(s, 'po2', 'app', 'api', 1200, a); await fly(s, 'ok2', 'api', 'app', 1200, a); s.show('res1'); } },
    { text: 'Now take PUT, which sets order 7 to a complete new state. Sending it once or twice leaves the same final state. PUT and DELETE are <b>idempotent</b>, and GET is too. So a client may safely retry them.',
      async run(s, a) { await fly(s, 'pu1', 'app', 'api', 1100, a); await fly(s, 'pu2', 'app', 'api', 1100, a); s.show('res2'); } },
    { text: 'To make a POST safe to retry, the client adds a unique <b>idempotency key</b>. The server remembers the key. On a retry it returns the saved result instead of creating a new order. Payment services such as Stripe work this way.',
      async run(s, a) { await fly(s, 'pk1', 'app', 'api', 1300, a); await fly(s, 'pk2', 'app', 'api', 1300, a); await fly(s, 'sv', 'api', 'app', 1200, a); s.show('res3'); } },
    { text: 'Remember: idempotent means the same <b>effect</b> on the server, not always the same response. Deleting the same item twice can give 204 and then 404, but either way the item is gone.',
      run(s) { s.show('note'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'realtime',
  title: 'Live updates four ways: short polling, long polling, SSE and WebSocket',
  build(s) {
    const L = [['A', 62, 'Short polling: ask again and again'], ['B', 146, 'Long polling: ask, and the server waits to answer'],
      ['C', 230, 'Server-Sent Events: one request, server streams events down'], ['D', 314, 'WebSocket: one connection, both sides talk']];
    L.forEach(([k, y, t]) => { s.area('lane' + k, 400, y, 760, 76, t, ''); s.node('c' + k, 62, y + 8, '💻', '', TINY); s.node('s' + k, 738, y + 8, '🗄️', '', TINY); });
    /* lane A */
    ['a1', 'a2', 'a3'].forEach(id => s.packet(id, 'Anything new?', '#38bdf8'));
    s.packet('n1', 'No', '#94a3b8'); s.packet('n2', 'No', '#94a3b8'); s.packet('y3', '1 new message', '#4ade80');
    /* lane B */
    s.packet('lp', 'Anything new? (held open)', '#38bdf8'); s.packet('lr', '1 new message', '#4ade80'); s.packet('lp2', 'Ask again', '#38bdf8');
    /* lane C */
    s.packet('sreq', 'GET /events', '#38bdf8');
    ['e1', 'e2', 'e3'].forEach((id, i) => s.packet(id, 'event ' + (i + 1), '#4ade80'));
    /* lane D */
    s.packet('up', 'Upgrade', '#fbbf24'); s.packet('upok', '101', '#fbbf24');
    s.packet('w1', 'msg →', '#22d3ee'); s.packet('w2', '← msg', '#22d3ee'); s.packet('w3', 'msg →', '#22d3ee'); s.packet('w4', '← msg', '#22d3ee');
    s.tag('kA', 400, 72, 'Many requests, most answers are "No"', 'bad');
    s.tag('kB', 400, 156, 'Fewer empty answers, but one new request per update', 'note');
    s.tag('kC', 400, 240, 'One-way, server → client · reconnects by itself', 'good');
    s.tag('kD', 400, 324, 'Two-way, any time · smallest overhead per message', 'good');
    s.tag('big', 400, 386, 'Server must speak first? Use SSE or WebSocket', 'big');
  },
  steps: [
    { text: 'Plain HTTP is request and response. The client always asks first, and the server cannot start a message. So how does a chat app learn about a new message the moment it arrives? There are four common ways.',
      run(s) { ['A', 'B', 'C', 'D'].forEach(k => showAll(s, ['lane' + k, 'c' + k, 's' + k])); } },
    { text: '<b>Short polling</b>: the client asks every few seconds: anything new? Most answers are no. It is simple, but it wastes requests, and an update can wait almost a whole interval.',
      async run(s, a) { const y = 70;
        await fly(s, 'a1', [100, y], [700, y], 800, a); await fly(s, 'n1', [700, y], [100, y], 800, a);
        await fly(s, 'a2', [100, y], [700, y], 800, a); await fly(s, 'n2', [700, y], [100, y], 800, a);
        await fly(s, 'a3', [100, y], [700, y], 800, a); await fly(s, 'y3', [700, y], [100, y], 800, a); s.show('kA'); } },
    { text: '<b>Long polling</b>: the client asks, and the server <b>holds</b> the request open until it has news, or a timeout. Then it answers, and the client asks again at once. Updates arrive quickly, with far fewer empty answers.',
      async run(s, a) { const y = 154;
        await fly(s, 'lp', [100, y], [640, y], 1100, a, true); await s.wait(900, a); s.hide('lp');
        await fly(s, 'lr', [700, y], [100, y], 1000, a); await fly(s, 'lp2', [100, y], [640, y], 1000, a, true); s.show('kB'); } },
    { text: '<b>Server-Sent Events</b>: the client makes one HTTP request, and the server keeps the response open, sending events down whenever they happen. It is one-way, server to client, and the browser reconnects by itself. AI chat apps stream their answers like this.',
      async run(s, a) { const y = 238; s.hide('lp2');
        await fly(s, 'sreq', [100, y], [700, y], 900, a);
        for (const e of ['e1', 'e2', 'e3']) await fly(s, e, [700, y], [100, y], 850, a); s.show('kC'); } },
    { text: '<b>WebSocket</b>: one HTTP request is <b>upgraded</b> into a long-lived, two-way connection. After that, both sides send small messages at any time. It is the best fit when both sides talk often, like chat or games.',
      async run(s, a) { const y = 322;
        await fly(s, 'up', [100, y], [700, y], 800, a); await fly(s, 'upok', [700, y], [100, y], 800, a);
        await Promise.all([fly(s, 'w1', [100, y - 8], [700, y - 8], 1000, a), fly(s, 'w2', [700, y + 10], [100, y + 10], 1000, a)]);
        await Promise.all([fly(s, 'w3', [100, y - 8], [700, y - 8], 1000, a), fly(s, 'w4', [700, y + 10], [100, y + 10], 1000, a)]);
        s.show('kD'); } },
    { text: 'So: rare updates, polling is fine. Server to client only, use Server-Sent Events. Frequent messages in both directions, use a WebSocket.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'handshake',
  title: 'The WebSocket handshake: one HTTP request upgrades into a two-way channel',
  build(s) {
    s.tag('t0', 400, 28, 'WebSocket (RFC 6455) runs over one TCP connection', 'title');
    s.node('br', 90, 115, '🌐', 'Browser', SM);
    s.node('sv', 710, 115, '🗄️', 'Chat server', SM);
    s.link('ln', 'br', 'sv', { dashed: true });
    s.packet('tcp', 'TCP handshake (+ TLS for wss)', '#fbbf24');
    s.packet('get', 'GET /chat · Upgrade: websocket', '#38bdf8');
    s.packet('ok', '101 Switching Protocols', '#4ade80');
    s.packet('f1', 'text frame: Hi!', '#22d3ee');
    s.packet('f2', 'text frame: Hello!', '#22d3ee');
    s.packet('f3', 'pushed: new message', '#22d3ee');
    s.packet('pg', 'ping', '#e2e8f0'); s.packet('po', 'pong', '#e2e8f0'); s.packet('cx', 'close', '#f87171');
    s.tag('hdr', 400, 205, 'Upgrade: websocket · Connection: Upgrade · Sec-WebSocket-Key: (random) · Version: 13', 'plain');
    s.tag('acc', 400, 240, 'Sec-WebSocket-Accept = proof calculated from that key', 'plain');
    s.tag('now', 400, 280, 'From now on: no more HTTP on this connection, only WebSocket frames', 'note');
    s.tag('keep', 400, 320, 'Ping / pong keeps it alive · either side can close', 'plain');
    s.tag('ports', 400, 356, 'ws:// → port 80 · wss:// (over TLS) → port 443', 'good');
    s.tag('big', 400, 396, 'One handshake, then full-duplex messages', 'big');
  },
  steps: [
    { text: 'A WebSocket starts like any web request. First the browser opens a TCP connection, with the three-way handshake from Lesson 26. For the secure version, TLS is set up on top, as in Lesson 32.',
      async run(s, a) { showAll(s, ['t0', 'br', 'sv', 'ln']); await fly(s, 'tcp', 'br', 'sv', 1300, a); } },
    { text: 'Then the browser sends an ordinary HTTP GET with extra headers: Upgrade websocket, Connection Upgrade, a random key, and the version number 13. It is asking: can we switch protocols?',
      async run(s, a) { await fly(s, 'get', 'br', 'sv', 1500, a); s.show('hdr'); s.hl('sv'); } },
    { text: 'The server agrees with status <b>101 Switching Protocols</b>. It sends back an accept value, calculated from the browser\'s key. This proves the server really understands WebSocket.',
      async run(s, a) { s.hl('sv', false); await fly(s, 'ok', 'sv', 'br', 1500, a); s.show('acc'); } },
    { text: 'Now the same TCP connection stops speaking HTTP. Both sides send small <b>framed</b> messages, in either direction, whenever they want. This is <b>full duplex</b>. The server can push a new message without being asked.',
      async run(s, a) { s.hl('ln');
        await Promise.all([fly(s, 'f1', [130, 100], [670, 100], 1300, a), fly(s, 'f2', [670, 132], [130, 132], 1300, a)]);
        await fly(s, 'f3', 'sv', 'br', 1200, a); s.show('now'); } },
    { text: '<b>Ping</b> and <b>pong</b> frames check that the other side is still there, and keep an idle connection alive through proxies. To finish, either side sends a <b>close</b> frame.',
      async run(s, a) { await fly(s, 'pg', 'br', 'sv', 1000, a); await fly(s, 'po', 'sv', 'br', 1000, a); await fly(s, 'cx', 'br', 'sv', 1000, a); s.hl('ln', false); s.show('keep'); } },
    { text: 'The plain form uses port 80, and the encrypted form, over TLS, uses port 443: the same ports as HTTP and HTTPS. Always use the encrypted form in real apps.',
      run(s) { s.hl('ln', false); s.show('ports'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'chat',
  title: 'A group chat: REST loads the history, WebSockets deliver live messages',
  build(s) {
    s.node('sv', 400, 85, '🗄️', '', SM);
    s.tag('svl', 500, 85, 'Chat server', 'plain');
    s.node('u1', 120, 290, '📱', 'Asha', SM);
    s.node('u2', 400, 290, '📱', 'Ravi', SM);
    s.node('u3', 680, 290, '📱', 'Meera', SM);
    s.link('w1', 'u1', 'sv', { dashed: true }); s.link('w2', 'u2', 'sv', { dashed: true }); s.link('w3', 'u3', 'sv', { dashed: true });
    s.tag('rest', 160, 36, 'REST: old messages, once', 'note');
    s.tag('ws', 640, 36, 'WebSocket: kept open for live ones', 'good');
    ['g1', 'g2', 'g3'].forEach(id => s.packet(id, 'GET history', '#38bdf8'));
    ['h1', 'h2', 'h3'].forEach(id => s.packet(id, '200 · history', '#4ade80'));
    s.packet('m1', 'Reached?', '#22d3ee'); s.packet('m2', 'Reached?', '#22d3ee'); s.packet('m3', 'Reached?', '#22d3ee');
    s.packet('m4', 'Yes!', '#a78bfa'); s.packet('m5', 'Yes!', '#a78bfa'); s.packet('m6', 'Yes!', '#a78bfa');
    s.tag('msg', 400, 386, '', 'note');
    s.tag('big', 400, 392, 'REST for normal actions · WebSocket for the live part', 'big');
  },
  steps: [
    { text: 'Three friends open a group chat. First, each app loads the old messages with a normal <b>REST</b> call: GET the chat\'s messages. That is a one-time request and response.',
      async run(s, a) { showAll(s, ['sv', 'svl', 'u1', 'u2', 'u3', 'rest']);
        await Promise.all([fly(s, 'g1', 'u1', 'sv', 1100, a), fly(s, 'g2', 'u2', 'sv', 1100, a), fly(s, 'g3', 'u3', 'sv', 1100, a)]);
        await Promise.all([fly(s, 'h1', 'sv', 'u1', 1100, a), fly(s, 'h2', 'sv', 'u2', 1100, a), fly(s, 'h3', 'sv', 'u3', 1100, a)]); } },
    { text: 'Then each app opens one <b>WebSocket</b> to the chat server, and keeps it open. Now the server has a direct line to every online user.',
      run(s) { showAll(s, ['w1', 'w2', 'w3', 'ws']); } },
    { text: 'Asha types: reached? It goes up her WebSocket. The server <b>pushes</b> it down the other two sockets at once. Ravi and Meera did not have to ask.',
      async run(s, a) { s.setText('msg', 'Pushed at once: nobody had to ask'); s.hide('msg');
        await fly(s, 'm1', 'u1', 'sv', 1100, a); s.hl('sv');
        await Promise.all([fly(s, 'm2', 'sv', 'u2', 1100, a), fly(s, 'm3', 'sv', 'u3', 1100, a)]); s.hl('sv', false); s.show('msg'); } },
    { text: 'Meera replies, and the same thing happens the other way. With plain HTTP, the others would only see her reply at their next poll.',
      async run(s, a) { s.setText('msg', 'With plain HTTP: seen only at the next poll'); s.show('msg');
        await fly(s, 'm4', 'u3', 'sv', 1100, a); s.hl('sv');
        await Promise.all([fly(s, 'm5', 'sv', 'u1', 1100, a), fly(s, 'm6', 'sv', 'u2', 1100, a)]); s.hl('sv', false); } },
    { text: 'The cost: the server holds an open connection for every online user, and apps must reconnect when the network drops. With many servers, a message may arrive at a different server than the one Meera is connected to, so servers share messages through a publish and subscribe system.',
      run(s) { s.hide('big'); s.setText('msg', 'Cost: one open connection per user · reconnects · scaling'); s.show('msg'); } },
    { text: 'So the usual design is: REST for normal actions like login, history and settings, and a WebSocket only for the live, two-way part.',
      run(s) { s.hide('msg'); s.show('big'); } },
  ]
},

];
