/* Lesson 31: HTTP: methods, status codes, headers, versions: animated scenes
 * Facts used: RFC 9110 (HTTP semantics: stateless; methods table 9.1; safe = GET, HEAD, OPTIONS, TRACE (9.2.1);
 * idempotent = PUT, DELETE + safe methods (9.2.2); 5 status classes (15); 201 + Location (9.3.3, 15.3.2);
 * 204, 301, 302, 304, 400, 401 (+ WWW-Authenticate), 403, 404, 500, 502, 503 (+ Retry-After), 504 definitions;
 * Host header 7.2), RFC 9112 (HTTP/1.1 message format 2.1: start line, headers, empty line, body; Host required 3.2;
 * persistent connections by default 9.3), RFC 5789 (PATCH = partial modification, not idempotent by definition),
 * RFC 1945 (HTTP/1.0: connection closed after each response), RFC 9113 (HTTP/2: binary frames, multiplexed
 * streams over one TCP connection, compressed fields; TCP head-of-line blocking not solved), RFC 9114 (HTTP/3 over QUIC).
 * example.com is the IANA documentation domain. Record values, sizes and the users/orders are illustrative.
 */
const SM = { w: 90, h: 72, iconSize: 32 };
const XS = { w: 70, h: 52, iconSize: 26 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points, or a list of points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) {
  const path = Array.isArray(to) && Array.isArray(to[0]) ? [from, ...to] : [from, to];
  s.at(id, from); s.show(id); await s.move(id, path, ms, a); if (!keep) s.hide(id);
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'reqres',
  title: 'HTTP: the client sends a request, the server sends back a response',
  build(s) {
    s.tag('t0', 400, 40, 'HTTP = HyperText Transfer Protocol · application layer', 'title');
    s.node('br', 110, 190, '🌐', 'Browser (client)', SM);
    s.node('sv', 690, 190, '🗄️', 'Web server\nexample.com', SM);
    s.link('ln', 'br', 'sv', { dashed: true });
    s.tag('tcp', 400, 100, 'Underneath: a TCP connection to port 80 (Lessons 15, 26)', 'note');
    s.packet('q1', 'GET /index.html HTTP/1.1', '#fbbf24');
    s.packet('r1', 'HTTP/1.1 200 OK + the HTML page', '#4ade80');
    s.packet('q2', 'GET /logo.png HTTP/1.1', '#fbbf24');
    s.packet('r2', 'HTTP/1.1 200 OK + the image', '#4ade80');
    s.tag('pg', 110, 300, '✅ Page shown', 'good');
    s.tag('rule', 410, 300, 'One request → one response · the client always asks first', 'plain');
    s.tag('stl', 400, 342, 'Stateless: each request stands alone; the server keeps no memory of earlier ones', 'bad');
    s.tag('big', 400, 390, 'HTTP = request → response, carried by TCP', 'big');
  },
  steps: [
    { text: '<b>HTTP</b> stands for <b>HyperText Transfer Protocol</b>. It is the web\'s <b>application layer</b> protocol. Your browser is the <b>client</b>, and the web server is the <b>server</b>: the client-server model of Lesson 3.',
      run(s) { showAll(s, ['t0', 'br', 'sv', 'ln']); } },
    { text: 'HTTP does not carry the bits itself. It runs on top of a <b>TCP connection</b>, usually to port 80. TCP gives reliable delivery, as we saw in Lesson 26. HTTP only decides <b>what to ask</b> and <b>what to answer</b>.',
      run(s) { s.show('tcp'); s.hl('ln'); } },
    { text: 'The browser sends a <b>request</b>. Its first word, <b>GET</b>, is the <b>method</b>. It means: please give me this. Then come the path of the page, index dot html, and the version, HTTP/1.1.',
      async run(s, a) { s.hl('ln', false); await fly(s, 'q1', 'br', 'sv', 1700, a); s.hl('sv'); } },
    { text: 'The server sends back a <b>response</b>. It starts with a <b>status code</b>. 200 OK means success. After that comes the page itself, the HTML.',
      async run(s, a) { s.hl('sv', false); await fly(s, 'r1', 'sv', 'br', 1700, a); s.show('pg'); } },
    { text: 'The page also needs a logo, so the browser sends a <b>second request</b> and gets a second response. Each request gets its own response, and the client always speaks first. The server never sends a page nobody asked for.',
      async run(s, a) { s.show('pg'); await fly(s, 'q2', 'br', 'sv', 1400, a); await fly(s, 'r2', 'sv', 'br', 1400, a); s.show('rule'); } },
    { text: 'One more key idea. HTTP is <b>stateless</b>. The server handles every request on its own, and does not remember the earlier ones. So how does a site remember that you logged in? With cookies or tokens, sent again in every request. Lesson 33 covers them.',
      run(s) { s.show('rule'); s.show('stl'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'message',
  title: 'Inside a request and a response: start line, headers, blank line, body',
  build(s) {
    s.tag('rqT', 200, 45, 'REQUEST: browser → server', 'title');
    s.tag('rsT', 600, 45, 'RESPONSE: server → browser', 'title');
    const W = 290;
    s.bar('rq1', 200, 85, W, 32, 'GET /index.html HTTP/1.1', '#7c3aed');
    s.bar('rq2', 200, 127, W, 30, 'Host: example.com', '#1d4ed8');
    s.bar('rq3', 200, 161, W, 30, 'User-Agent: Mozilla/5.0 (…)', '#1d4ed8');
    s.bar('rq4', 200, 195, W, 30, 'Accept: text/html', '#1d4ed8');
    s.bar('rq5', 200, 228, W, 22, '(empty line)', '#334155');
    s.bar('rq6', 200, 264, W, 34, 'Body: empty for a GET', '#0e7490');
    s.bar('rs1', 600, 85, W, 32, 'HTTP/1.1 200 OK', '#15803d');
    s.bar('rs2', 600, 127, W, 30, 'Content-Type: text/html', '#1d4ed8');
    s.bar('rs3', 600, 161, W, 30, 'Content-Length: 1256', '#1d4ed8');
    s.bar('rs4', 600, 195, W, 30, 'Cache-Control: max-age=3600', '#1d4ed8');
    s.bar('rs5', 600, 228, W, 22, '(empty line)', '#334155');
    s.bar('rs6', 600, 264, W, 34, 'Body: <html> … the page … </html>', '#0e7490');
    s.tag('p1', 400, 85, 'start line', 'note');
    s.tag('p2', 400, 161, 'headers', 'note');
    s.tag('p3', 400, 228, 'blank', 'note');
    s.tag('p4', 400, 264, 'body', 'note');
    s.tag('l1', 400, 312, 'Request line: method + path + version  ·  Status line: version + code + reason', 'plain');
    s.tag('l2', 400, 342, 'Header = Name: value  ·  an empty line ends the headers  ·  the body is optional', 'plain');
    s.tag('big', 400, 388, 'Start line → headers → empty line → body', 'big');
  },
  steps: [
    { text: 'An HTTP/1.1 message is plain text, so you can read it. Here is a request, like the one a browser sends for a home page. First comes the <b>request line</b>: the method, the path, and the version.',
      run(s) { showAll(s, ['rqT', 'rq1', 'p1']); s.hl('rq1'); } },
    { text: 'Next come the <b>headers</b>. Each header is a name, a colon, and a value. <b>Host</b> names the website, and HTTP/1.1 requires it. <b>User-Agent</b> says which browser or tool is asking. <b>Accept</b> says which formats it can handle.',
      run(s) { s.hl('rq1', false); showAll(s, ['rq2', 'rq3', 'rq4', 'p2']); s.hl('rq2'); } },
    { text: 'An <b>empty line</b> marks the end of the headers. Then comes the <b>body</b>. A GET request normally has no body. A POST request would carry form data or JSON here.',
      run(s) { s.hl('rq2', false); showAll(s, ['rq5', 'rq6', 'p3', 'p4']); } },
    { text: 'The response has the same shape. Its first line is the <b>status line</b>: the version, the status code 200, and the reason phrase, OK.',
      run(s) { showAll(s, ['rsT', 'rs1']); s.hl('rs1'); } },
    { text: 'Response headers describe what is coming. <b>Content-Type</b> says what it is, here an HTML page. <b>Content-Length</b> says how many bytes the body has. <b>Cache-Control</b> says how long it may be stored and reused.',
      run(s) { s.hl('rs1', false); showAll(s, ['rs2', 'rs3', 'rs4']); } },
    { text: 'After the empty line comes the body: the page itself. So every HTTP message has four parts. A start line, headers, an empty line, and an optional body.',
      run(s) { showAll(s, ['rs5', 'rs6', 'l1', 'l2', 'big']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'methods',
  title: 'The methods: what each request asks the server to do with a resource',
  build(s) {
    s.node('cl', 90, 215, '📱', 'Shopping app\n(client)', SM);
    s.area('sv', 610, 220, 330, 220, 'Server · the /users resource', '');
    s.link('ln', 'cl', [445, 215], { dashed: true });
    s.bar('r42a', 610, 170, 300, 32, 'User 42 · Asha · Pune · Free plan', '#1d4ed8');
    s.bar('r42b', 610, 170, 300, 32, 'User 42 · Asha · Mumbai · Free plan', '#7c3aed');
    s.bar('r42c', 610, 170, 300, 32, 'User 42 · Asha · Mumbai · Pro plan', '#7c3aed');
    s.bar('r43', 610, 215, 300, 32, 'User 43 · Ravi · Delhi · Free plan', '#15803d');
    s.tag('code', 610, 290, '', 'good');
    s.tag('mt', 400, 55, 'The method = the first word of every request', 'note');
    [['qG', 'GET /users/42'], ['qP', 'POST /users + {Ravi, Delhi}'], ['qU', 'PUT /users/42 + full record'],
      ['qA', 'PATCH /users/42 {plan: Pro}'], ['qD', 'DELETE /users/43'], ['qH', 'HEAD /users/42'], ['qO', 'OPTIONS /users']]
      .forEach(([id, l]) => s.packet(id, l, '#fbbf24'));
    [['aG', '200 OK + data of user 42'], ['aP', '201 Created'], ['aU', '200 OK'], ['aA', '200 OK'],
      ['aD', '204 No Content'], ['aH', '200 OK · headers only'], ['aO', '200 OK · Allow: GET, POST, OPTIONS']]
      .forEach(([id, l]) => s.packet(id, l, '#4ade80'));
    s.tag('sum', 400, 347, 'GET read · POST create · PUT replace · PATCH update part · DELETE remove', 'good');
    s.tag('big', 400, 391, 'The method says what to do with the resource', 'big');
  },
  steps: [
    { text: 'The first word of every request is the <b>method</b>. It tells the server what to do with the <b>resource</b> named in the path. Here the resource is a list of users stored on a server.',
      run(s) { showAll(s, ['cl', 'sv', 'ln', 'r42a', 'mt']); } },
    { text: '<b>GET</b> reads. The app asks for user 42, and the server replies 200 OK with the data. Nothing changes on the server. Opening any web page is a GET.',
      async run(s, a) { s.setText('mt', 'GET = read. Nothing changes on the server'); s.show('r42a'); hideAll(s, ['r42b', 'r42c', 'r43', 'code']);
        await fly(s, 'qG', 'cl', [440, 190], 1300, a); await fly(s, 'aG', [440, 245], 'cl', 1300, a);
        s.setText('code', 'Reply: 200 OK + the data of user 42'); s.show('code'); } },
    { text: '<b>POST</b> sends data for the server to process, most often to <b>create</b> something new. The server creates user 43, and replies <b>201 Created</b>, with a Location header giving the address of the new user.',
      async run(s, a) { s.setText('mt', 'POST = send data to be processed, usually to create'); s.hide('code');
        await fly(s, 'qP', 'cl', [440, 190], 1300, a); s.show('r43'); await fly(s, 'aP', [440, 245], 'cl', 1300, a);
        s.setText('code', '201 Created · Location: /users/43'); s.show('code'); } },
    { text: '<b>PUT</b> <b>replaces</b> the whole resource with what you send. The app sends the complete record for user 42, now with the city Mumbai, and the server stores exactly that.',
      async run(s, a) { s.setText('mt', 'PUT = replace the whole resource with what you send'); s.hide('code'); s.show('r43');
        await fly(s, 'qU', 'cl', [440, 190], 1300, a); s.hide('r42a'); s.hide('r42c'); s.show('r42b'); await fly(s, 'aU', [440, 245], 'cl', 1300, a);
        s.setText('code', 'Reply: 200 OK (whole record replaced)'); s.show('code'); } },
    { text: '<b>PATCH</b> changes only <b>part</b> of the resource. The app sends just one field, the new plan, and the server updates only that field. Everything else stays as it was.',
      async run(s, a) { s.setText('mt', 'PATCH = change only part of the resource'); s.hide('code'); s.show('r43'); s.hide('r42a');
        await fly(s, 'qA', 'cl', [440, 190], 1300, a); s.hide('r42b'); s.show('r42c'); await fly(s, 'aA', [440, 245], 'cl', 1300, a);
        s.setText('code', 'Reply: 200 OK (only the plan changed)'); s.show('code'); } },
    { text: '<b>DELETE</b> removes the resource. User 43 is deleted, and the server replies <b>204 No Content</b>. That means: done, and there is nothing more to send.',
      async run(s, a) { s.setText('mt', 'DELETE = remove the resource'); s.hide('code'); hideAll(s, ['r42a', 'r42b']); s.show('r42c');
        await fly(s, 'qD', 'cl', [440, 190], 1300, a); s.hide('r43'); await fly(s, 'aD', [440, 245], 'cl', 1300, a);
        s.setText('code', 'Reply: 204 No Content (deleted)'); s.show('code'); } },
    { text: 'Two more. <b>HEAD</b> is like GET, but the reply has only the headers and no body, handy to check if something exists or has changed. <b>OPTIONS</b> asks which methods are allowed for this resource.',
      async run(s, a) { s.setText('mt', 'HEAD = GET without the body · OPTIONS = which methods are allowed?'); s.hide('code'); s.hide('r43');
        await fly(s, 'qH', 'cl', [440, 190], 1100, a); await fly(s, 'aH', [440, 245], 'cl', 1100, a);
        await fly(s, 'qO', 'cl', [440, 190], 1100, a); await fly(s, 'aO', [440, 245], 'cl', 1300, a);
        s.setText('code', 'Allow: GET, POST, OPTIONS'); s.show('code'); s.show('sum'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'idempotent',
  title: 'The same request arrives twice: safe, idempotent, or neither?',
  build(s) {
    s.tag('t0', 400, 40, 'The same request is sent twice (a retry after a timeout)', 'title');
    s.area('la', 400, 108, 770, 94, 'Lane 1 · POST /orders (place an order for ₹499)', '');
    s.area('lb', 400, 210, 770, 94, 'Lane 2 · PUT /users/42 (send the same full record)', '');
    s.area('lc', 400, 312, 770, 94, 'Lane 3 · DELETE /orders/7', '');
    [['c1', 112], ['c2', 214], ['c3', 316]].forEach(([id, y]) => s.node(id, 70, y, '📱', '', XS));
    [['s1', 112], ['s2', 214], ['s3', 316]].forEach(([id, y]) => s.node(id, 730, y, '🗄️', '', XS));
    s.packet('p1a', 'POST /orders', '#fbbf24'); s.packet('p1b', 'POST /orders (retry)', '#fbbf24');
    s.packet('a1', '201 Created', '#4ade80');
    s.tag('lost1', 400, 112, '✖ reply lost', 'bad');
    s.packet('p2a', 'PUT /users/42', '#fbbf24'); s.packet('p2b', 'PUT /users/42 (retry)', '#fbbf24');
    s.packet('p3a', 'DELETE /orders/7', '#fbbf24'); s.packet('p3b', 'DELETE /orders/7 (retry)', '#fbbf24');
    s.packet('a3a', '204 No Content', '#4ade80'); s.packet('a3b', '404 Not Found', '#f87171');
    s.tag('r1', 400, 137, 'Reply lost → retry → 2 orders, charged twice ✖  not idempotent', 'bad');
    s.tag('r2', 400, 239, 'Same record after 1 or 2 PUTs ✔  idempotent', 'good');
    s.tag('r3', 400, 341, '1st: 204 · 2nd: 404 · order 7 stays deleted ✔  idempotent', 'good');
    s.tag('big', 400, 390, 'Safe: GET, HEAD, OPTIONS · Idempotent: those + PUT, DELETE', 'big');
  },
  steps: [
    { text: 'Networks fail. Sometimes an app sends a request, the reply is lost or late, and the app <b>sends it again</b>. Is that safe to do? It depends on the method. The HTTP standard defines two properties: <b>safe</b> and <b>idempotent</b>.',
      run(s) { showAll(s, ['t0', 'la', 'lb', 'lc', 'c1', 'c2', 'c3', 's1', 's2', 's3']); } },
    { text: 'Lane one: a <b>POST</b> that places an order. The order is created, but the reply is lost, so the app retries. The server creates a <b>second order</b>, and you are charged twice. POST is <b>not idempotent</b>.',
      async run(s, a) { await fly(s, 'p1a', 'c1', 's1', 1200, a); await fly(s, 'a1', 's1', [400, 112], 800, a); s.show('lost1');
        await s.wait(600, a); await fly(s, 'p1b', 'c1', 's1', 1300, a); s.hide('lost1'); s.show('r1'); } },
    { text: 'Lane two: a <b>PUT</b> that sets user 42 to a full record, sent twice. The second PUT writes the same data again, so the end state is the same as after one. PUT is <b>idempotent</b>.',
      async run(s, a) { await fly(s, 'p2a', 'c2', 's2', 1200, a); await fly(s, 'p2b', 'c2', 's2', 1300, a); s.show('r2'); } },
    { text: 'Lane three: <b>DELETE</b> order 7, sent twice. The first one deletes it. The second finds nothing and may get 404, but order 7 is still deleted. The <b>effect</b> on the server is the same, so DELETE is idempotent too.',
      async run(s, a) { await fly(s, 'p3a', 'c3', 's3', 1100, a); await fly(s, 'a3a', 's3', 'c3', 1000, a);
        await fly(s, 'p3b', 'c3', 's3', 1100, a); await fly(s, 'a3b', 's3', 'c3', 1000, a); s.show('r3'); } },
    { text: '<b>Safe</b> means read only: GET, HEAD and OPTIONS ask for no change at all. <b>Idempotent</b> means doing it twice has the same effect as doing it once: every safe method, plus PUT and DELETE. POST and PATCH are not, so payment apps add a unique idempotency key to each order.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'status',
  title: 'Status codes: the first digit tells you what happened',
  build(s) {
    s.tag('t0', 400, 40, 'Status code = 3 digits · the first digit is the class', 'title');
    /* five bins: x centre, width */
    const B = [['b1', 70, 116, '1xx Info'], ['b2', 206, 150, '2xx Success'], ['b3', 364, 160, '3xx Redirection'],
      ['b4', 527, 160, '4xx Client error'], ['b5', 698, 175, '5xx Server error']];
    B.forEach(([id, x, w, t]) => s.area(id, x, 215, w, 170, t, ''));
    s.tag('ex', 400, 92, '', 'note');
    const G = '#475569', OK = '#15803d', RE = '#0369a1', CE = '#b45309', SE = '#b91c1c';
    const P = [['k100', '100 Continue', 70, 175, 106, G], ['k101', '101 Switching', 70, 207, 106, G],
      ['k200', '200 OK', 206, 175, 140, OK], ['k201', '201 Created', 206, 207, 140, OK], ['k204', '204 No Content', 206, 239, 140, OK],
      ['k301', '301 Moved (perm.)', 364, 175, 150, RE], ['k302', '302 Found (temp.)', 364, 207, 150, RE], ['k304', '304 Not Modified', 364, 239, 150, RE],
      ['k400', '400 Bad Request', 527, 175, 150, CE], ['k401', '401 Unauthorized', 527, 207, 150, CE], ['k403', '403 Forbidden', 527, 239, 150, CE], ['k404', '404 Not Found', 527, 271, 150, CE],
      ['k500', '500 Internal Error', 698, 175, 165, SE], ['k502', '502 Bad Gateway', 698, 207, 165, SE], ['k503', '503 Unavailable', 698, 239, 165, SE], ['k504', '504 Gateway Timeout', 698, 271, 165, SE]];
    P.forEach(([id, l, x, y, w, c]) => s.bar(id, x, y, w, 26, l, c));
    s.tag('c2', 206, 322, '2xx: it worked', 'good');
    s.tag('c3', 364, 322, '3xx: go elsewhere', 'note');
    s.tag('c4', 527, 322, '4xx: fix the request', 'bad');
    s.tag('c5', 698, 322, '5xx: server failed', 'bad');
    s.tag('k1', 400, 356, '401 = no valid credentials: log in (send them), then retry', 'note');
    s.tag('k3', 400, 388, '403 = understood, but refused: logging in again will not help', 'bad');
  },
  steps: [
    { text: 'Every response begins with a three-digit <b>status code</b>. The <b>first digit</b> gives the class. There are exactly five classes, numbered 1 to 5.',
      run(s) { showAll(s, ['t0', 'b1', 'b2', 'b3', 'b4', 'b5']); } },
    { text: 'Codes starting with <b>1</b> are <b>informational</b>: the request was received, keep going. 101 Switching Protocols is used when a connection is upgraded, for example to a WebSocket, which Lesson 35 covers.',
      run(s) { showAll(s, ['k100', 'k101']); s.setText('ex', '1xx: received, continuing · 101 = switching protocols (e.g. to WebSocket)'); s.show('ex'); } },
    { text: 'Codes starting with <b>2</b> mean <b>success</b>. 200 OK is the normal success. 201 Created means something new was made, usually by a POST. 204 No Content means done, with nothing to send back.',
      run(s) { showAll(s, ['k200', 'k201', 'k204', 'c2']); s.setText('ex', '2xx: 200 success · 201 created (after POST) · 204 done, no body'); s.show('ex'); } },
    { text: 'Codes starting with <b>3</b> mean <b>look somewhere else</b>. 301 is a permanent move and 302 a temporary one. Both give the new address in the Location header. 304 Not Modified means your cached copy is still good.',
      run(s) { showAll(s, ['k301', 'k302', 'k304', 'c3']); s.setText('ex', '3xx: 301 permanent · 302 temporary (new URL in Location) · 304 use your cache'); s.show('ex'); } },
    { text: 'Codes starting with <b>4</b> mean the <b>request</b> has a problem. 400 is a badly formed request, and 404 means nothing exists at that address. Codes starting with <b>5</b> mean the <b>server</b> failed, like 500 Internal Server Error.',
      run(s) { showAll(s, ['k400', 'k401', 'k403', 'k404', 'k500', 'k502', 'k503', 'k504', 'c4', 'c5']);
        s.setText('ex', '4xx: the client must change the request · 5xx: the server could not handle a valid request'); s.show('ex'); } },
    { text: 'The most confused pair is <b>401</b> and <b>403</b>. 401 Unauthorized really means <b>not authenticated</b>: no valid credentials came with the request. The server asks you to log in, and you can then try again.',
      run(s) { s.hl('k401'); s.hl('k403', false); s.show('k1'); s.setText('ex', '401: who are you? (missing, wrong or expired login)'); s.show('ex'); } },
    { text: '403 Forbidden means the server understood the request but <b>refuses</b> it. Logging in again will not help. For example, a normal user trying to delete another user, which needs the admin role.',
      run(s) { s.hl('k401', false); s.hl('k403'); s.show('k1'); s.show('k3'); s.setText('ex', '403: I know what you want, but you are not allowed'); s.show('ex'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'gateway',
  title: 'A gateway sits in the middle: 502 Bad Gateway, 504 Gateway Timeout, 503',
  build(s) {
    s.tag('t0', 400, 40, '5xx from a gateway: 502 vs 504 (and 503)', 'title');
    s.node('br', 90, 200, '🌐', 'Browser', SM);
    s.node('gw', 400, 200, '🔀', 'Gateway\n(reverse proxy / load balancer)', SM);
    s.node('ap', 710, 200, '🗄️', 'App server\n(upstream)', SM);
    s.link('l1', 'br', 'gw'); s.link('l2', 'gw', 'ap');
    s.packet('q', 'GET /orders', '#fbbf24');
    s.packet('qf', 'GET /orders (forwarded)', '#fbbf24');
    s.packet('ok', '200 OK + orders', '#4ade80');
    s.packet('junk', 'invalid reply', '#f87171');
    s.packet('g502', '502 Bad Gateway', '#f87171');
    s.packet('g504', '504 Gateway Timeout', '#f87171');
    s.packet('g503', '503 Service Unavailable · Retry-After', '#f87171');
    s.tag('crash', 640, 118, '✖ crashed, or sent an invalid reply', 'bad');
    s.tag('slow', 640, 118, '⏳ alive, but too slow to reply', 'note');
    s.tag('busy', 640, 118, '🚧 overloaded, or down for maintenance', 'note');
    s.tag('tmr', 360, 118, '⏱ gateway stops waiting', 'note');
    s.tag('fine', 400, 118, 'All three are 5xx: the client’s request was fine', 'good');
    s.tag('r502', 400, 318, '502 Bad Gateway = upstream sent a bad (invalid) answer', 'bad');
    s.tag('r504', 400, 350, '504 Gateway Timeout = upstream sent no answer in time', 'bad');
    s.tag('r503', 400, 382, '503 Service Unavailable = server busy or down for now, try later', 'note');
  },
  steps: [
    { text: 'Big websites put a <b>gateway</b> in front of their app servers. It can be a reverse proxy or a load balancer, which Lesson 41 covers. The browser talks to the gateway, and the gateway forwards each request to an app server.',
      run(s) { showAll(s, ['t0', 'br', 'gw', 'ap', 'l1', 'l2']); } },
    { text: 'Normally the request goes through, the app server replies, and the gateway passes <b>200 OK</b> back to the browser.',
      async run(s, a) { hideAll(s, ['crash', 'slow', 'busy', 'tmr', 'fine']);
        await fly(s, 'q', 'br', 'gw', 1000, a); await fly(s, 'qf', 'gw', 'ap', 1000, a); await fly(s, 'ok', 'ap', ['gw', 'br'].map(n => s.p(n)), 1700, a); } },
    { text: 'Now the app server has <b>crashed</b>, or sends back something broken. The gateway got an <b>invalid response</b> from the server behind it. So it tells the browser: <b>502 Bad Gateway</b>.',
      async run(s, a) { hideAll(s, ['slow', 'busy', 'tmr', 'fine']); s.show('crash'); s.hl('ap');
        await fly(s, 'qf', 'gw', 'ap', 1000, a); await fly(s, 'junk', 'ap', 'gw', 900, a); await fly(s, 'g502', 'gw', 'br', 1100, a); s.show('r502'); } },
    { text: 'Now the app is alive but <b>too slow</b>, maybe stuck on a long database query. The gateway waits, its timer runs out, and it replies <b>504 Gateway Timeout</b>. No answer came back in time.',
      async run(s, a) { hideAll(s, ['crash', 'busy', 'fine']); s.show('slow'); s.hl('ap'); s.show('r502');
        await fly(s, 'qf', 'gw', 'ap', 1000, a); s.show('tmr'); await s.wait(700, a); await fly(s, 'g504', 'gw', 'br', 1100, a); s.show('r504'); } },
    { text: '<b>503 Service Unavailable</b> means the server is temporarily overloaded, or down for maintenance. It can add a <b>Retry-After</b> header that says when to try again.',
      async run(s, a) { hideAll(s, ['crash', 'slow', 'tmr', 'fine']); s.show('busy'); s.hl('ap'); showAll(s, ['r502', 'r504']);
        await fly(s, 'qf', 'gw', 'ap', 1000, a); await fly(s, 'g503', 'ap', ['gw', 'br'].map(n => s.p(n)), 1700, a); s.show('r503'); } },
    { text: 'So remember: 502 means a <b>bad answer</b> from upstream. 504 means <b>no answer in time</b>. 503 means <b>busy, try later</b>. All three are server side errors. The request was fine, so the fix is on the server side.',
      run(s) { hideAll(s, ['crash', 'slow', 'busy', 'tmr']); s.hl('ap', false); showAll(s, ['r502', 'r504', 'r503', 'fine']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'versions',
  title: 'HTTP/1.0, 1.1, 2 and 3: same methods and codes, different delivery',
  build(s) {
    s.area('v10', 400, 62, 770, 80, 'HTTP/1.0 (1996): by default, a new TCP connection for every file', '');
    s.area('v11', 400, 150, 770, 80, 'HTTP/1.1 (1997): persistent connection (keep-alive), one request after another', '');
    s.area('v2', 400, 238, 770, 80, 'HTTP/2 (2015): binary frames, many requests at once on one TCP connection', '');
    s.area('v3', 400, 326, 770, 80, 'HTTP/3 (2022): runs on QUIC over UDP, streams are independent', '');
    const AM = '#b45309', BL = '#1d4ed8', TE = '#0e7490';
    /* lane 1 */
    s.bar('a1', 104, 72, 88, 26, 'TCP setup', AM); s.bar('a2', 184, 72, 64, 26, 'File 1', BL);
    s.bar('a3', 264, 72, 88, 26, 'TCP setup', AM); s.bar('a4', 344, 72, 64, 26, 'File 2', BL);
    s.bar('a5', 424, 72, 88, 26, 'TCP setup', AM); s.bar('a6', 504, 72, 64, 26, 'File 3', BL);
    s.tag('n1', 660, 72, '3 setups · slowest', 'bad');
    /* lane 2 */
    s.bar('b1', 104, 160, 88, 26, 'TCP setup', AM); s.bar('b2', 184, 160, 64, 26, 'File 1', BL);
    s.bar('b3', 252, 160, 64, 26, 'File 2', BL); s.bar('b4', 320, 160, 64, 26, 'File 3', BL);
    s.tag('n2', 600, 160, '1 setup · files one after another', 'note');
    /* lane 3 */
    s.bar('c1', 104, 248, 88, 26, 'TCP setup', AM); s.bar('c2', 237, 248, 170, 26, '1 + 2 + 3 at once', TE);
    s.tag('n3', 560, 248, 'multiplexed · headers compressed', 'good');
    s.tag('n3x', 560, 248, 'but 1 lost TCP packet stalls every stream', 'bad');
    /* lane 4 */
    s.bar('d1', 120, 336, 120, 26, 'QUIC setup', TE); s.bar('d2', 269, 336, 170, 26, '1 + 2 + 3 at once', TE);
    s.tag('n4', 590, 336, 'a loss stalls only its own stream', 'good');
    s.tag('sum', 400, 392, 'Same methods, status codes and headers in every version; only the delivery changes', 'note');
  },
  steps: [
    { text: 'Methods, status codes and headers mean the same in every version of HTTP. What changes is <b>how the messages travel</b>. Here a page needs three files. Watch how each version fetches them.',
      run(s) { showAll(s, ['v10', 'v11', 'v2', 'v3']); } },
    { text: 'In <b>HTTP/1.0</b>, by default, every file gets its <b>own TCP connection</b>. Set up the connection, send one request, get one response, close. Then do it all again for the next file. Each setup costs an extra round trip.',
      async run(s, a) { for (const id of ['a1', 'a2', 'a3', 'a4', 'a5', 'a6']) { s.show(id); await s.wait(350, a); } s.show('n1'); } },
    { text: '<b>HTTP/1.1</b> made connections <b>persistent</b> by default, also called <b>keep-alive</b>. One setup, then all the requests reuse the same connection. But on one connection, the responses still come back one after another.',
      async run(s, a) { for (const id of ['b1', 'b2', 'b3', 'b4']) { s.show(id); await s.wait(350, a); } s.show('n2'); } },
    { text: '<b>HTTP/2</b> keeps the same meaning, but sends <b>binary frames</b> instead of text. Many requests share one connection at the same time. This is called <b>multiplexing</b>. Repeated headers are also <b>compressed</b>.',
      async run(s, a) { s.hide('n3x'); for (const id of ['c1', 'c2']) { s.show(id); await s.wait(400, a); } s.show('n3'); } },
    { text: 'But HTTP/2 still runs on TCP, and TCP delivers bytes strictly in order. So if one TCP packet is lost, every stream waits for it. This is called <b>head-of-line blocking</b>.',
      run(s) { s.show('c1'); s.show('c2'); s.hide('n3'); s.show('n3x'); } },
    { text: '<b>HTTP/3</b> fixes this by running on <b>QUIC</b>, over UDP, as we saw in Lesson 27. A loss stalls only its own stream, and QUIC sets up the connection and the encryption together, so it starts faster.',
      async run(s, a) { for (const id of ['d1', 'd2']) { s.show(id); await s.wait(400, a); } s.show('n4'); s.show('sum'); } },
  ]
},

];
