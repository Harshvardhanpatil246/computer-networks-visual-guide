/* Lesson 41: Load Balancer, CDN, Caching: animated scenes
 * Facts used: AWS Elastic Load Balancing docs (single point of contact, routes only to healthy targets, health checks,
 * ALB = layer 7, NLB = layer 4, sticky sessions bind a session to one target); NGINX "Using nginx as HTTP load balancer"
 * (round-robin default, least-connected, ip-hash keeps a client on the same server "except when this server is unavailable",
 * weight=3 example: 3 of every 5 requests to srv1); Azure Architecture Center (vertical = change capacity, often needs
 * redeploy; horizontal = add instances; design services to be stateless; Cache-Aside pattern: read cache, on miss read
 * store and add to cache, on update write store then invalidate cache); Cloudflare Learning (CDN caches content closer
 * to users, may help against DDoS; anycast; cache hit / miss / TTL); Amazon CloudFront "How CloudFront delivers content"
 * (DNS routes to the POP that can best serve, miss → origin, object added to cache); MDN HTTP caching guide
 * (max-age, ETag + If-None-Match → 304 Not Modified, no-cache = store but revalidate, no-store = do not store).
 * Prices, product numbers, city names and the 60-second TTL are illustrative examples.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }
/* send packet along a path of points / ids */
async function flyPath(s, id, path, ms, a) { s.at(id, path[0]); s.show(id); await s.move(id, path, ms, a); s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why',
  title: 'One server for every user: it overloads, and if it crashes the whole site is down',
  build(s) {
    s.node('u1', 80, 140, '📱', '', SM); s.node('u2', 80, 225, '💻', '', SM); s.node('u3', 80, 310, '📱', '', SM);
    s.tag('users', 80, 95, 'Users', 'plain');
    ['1', '2', '3'].forEach(n => s.link('l' + n, 'u' + n, [590, 225]));
    s.node('s2', 590, 225, '🗄️', 'Web server', SM);
    s.node('s1', 590, 140, '🗄️', '', SM); s.node('s3', 590, 310, '🗄️', '', SM);
    s.node('big', 590, 225, '🖥️', 'Bigger server', { w: 112, h: 84, iconSize: 40 });
    s.bar('lowb', 715, 225, 130, 30, 'Load: low', '#15803d');
    s.bar('hib', 715, 225, 130, 30, 'Load: 100%', '#b91c1c');
    s.tag('down', 590, 225, '✖ down', 'bad');
    s.tag('ok', 400, 62, 'A few users: replies are quick', 'good');
    s.tag('slow', 400, 62, 'Too many requests: CPU full, pages slow, requests time out', 'bad');
    s.tag('spof', 400, 94, 'It crashes → the whole site is down: a single point of failure', 'bad');
    s.tag('vert', 400, 62, 'Vertical scaling (scale up): a bigger machine, more CPU and RAM', 'note');
    s.tag('vbad', 400, 94, 'Size limit · still one machine · upgrade may need downtime', 'bad');
    s.tag('hor', 400, 62, 'Horizontal scaling (scale out): more servers running the same app', 'good');
    s.tag('hgood', 400, 94, 'Room to grow · one server fails, the others keep serving', 'good');
    ['1', '2', '3'].forEach(n => { s.link('lu' + n, 'u' + n, [335, 225], { dashed: true }); s.link('ls' + n, [335, 225], 's' + n, { dashed: true }); });
    s.node('lb', 335, 225, '⚖️', 'Load balancer', SM);
    s.tag('q', 335, 160, 'Who picks the server?', 'note');
    s.tag('bigt', 400, 393, 'Many servers need a traffic manager', 'big');
    for (let i = 1; i <= 6; i++) s.packet('p' + i, 'Request', '#38bdf8');
  },
  steps: [
    { text: 'Imagine a website that runs on just <b>one server</b>. Every request from every user goes to that one machine. With a few users, the replies are quick.',
      async run(s, a) { showAll(s, ['u1', 'u2', 'u3', 'users', 'l1', 'l2', 'l3', 's2', 'lowb', 'ok']);
        await Promise.all([fly(s, 'p1', 'u1', 's2', 1300, a), fly(s, 'p2', 'u3', 's2', 1300, a)]); } },
    { text: 'Then results day arrives, or a big sale. Thousands of requests come at once. The server\'s CPU and memory fill up, pages slow down, and requests start to <b>time out</b>.',
      async run(s, a) { hideAll(s, ['ok', 'lowb']); showAll(s, ['slow', 'hib']); s.hl('s2');
        const us = ['u1', 'u2', 'u3', 'u1', 'u2', 'u3'];
        await Promise.all(us.map((u, i) => (async () => { await s.wait(i * 220, a); await fly(s, 'p' + (i + 1), u, 's2', 1000, a); })())); } },
    { text: 'If this one server crashes, the website is down for <b>everyone</b>. A part whose failure stops the whole system is called a <b>single point of failure</b>. We met this idea in Lesson 3.',
      run(s) { s.hl('s2', false); showAll(s, ['down', 'spof']); } },
    { text: 'Fix one: buy a <b>bigger server</b> with more CPU and memory. This is <b>vertical scaling</b>, or scaling up. It is simple, but every machine has a size limit, an upgrade may need downtime, and it is still only one machine.',
      run(s) { hideAll(s, ['slow', 'spof', 'down', 'hib', 's2']); showAll(s, ['big', 'vert', 'vbad']); } },
    { text: 'Fix two: add <b>more servers</b> that run the same app. This is <b>horizontal scaling</b>, or scaling out. There is room to grow, and if one server fails, the others keep serving.',
      run(s) { hideAll(s, ['big', 'vert', 'vbad', 'l1', 'l2', 'l3']); showAll(s, ['s1', 's2', 's3', 'hor', 'hgood']); } },
    { text: 'But users still type one website name. So who decides which server gets each request, and who notices a dead server? That is the job of a <b>load balancer</b>, which comes next.',
      run(s) { showAll(s, ['lu1', 'lu2', 'lu3', 'ls1', 'ls2', 'ls3', 'lb', 'q', 'bigt']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'lb',
  title: 'A load balancer: one address in front, many servers behind, health checks decide who gets traffic',
  build(s) {
    s.node('u1', 75, 140, '📱', '', SM); s.node('u2', 75, 225, '💻', '', SM); s.node('u3', 75, 310, '📱', '', SM);
    s.node('lb', 320, 225, '⚖️', 'Load balancer\n(one public address)', SM);
    s.node('s1', 620, 130, '🗄️', 'Server 1', SM); s.node('s2', 620, 225, '🗄️', 'Server 2', SM); s.node('s3', 620, 320, '🗄️', 'Server 3', SM);
    ['1', '2', '3'].forEach(n => { s.link('lu' + n, 'u' + n, 'lb'); s.link('ls' + n, 'lb', 's' + n); });
    s.tag('addr', 400, 42, 'Users see only one address, for example shop.example', 'plain');
    ['1', '2', '3'].forEach(n => { s.tag('h' + n + 'g', 735, n === '1' ? 130 : n === '2' ? 225 : 320, '✔ healthy', 'good'); });
    s.tag('h2b', 735, 225, '✖ unhealthy', 'bad');
    s.tag('x2', 620, 225, '✖', 'bad');
    s.tag('share', 400, 75, 'Each request goes to one server: they share the load', 'good');
    s.tag('hc', 400, 75, 'Health check every few seconds: "Are you OK?" → "OK"', 'note');
    s.tag('fail', 400, 75, 'Server 2 fails its health check → taken out of rotation', 'bad');
    s.tag('ok2', 400, 75, 'Users notice nothing: traffic goes to servers 1 and 3', 'good');
    s.tag('back', 400, 75, 'Server 2 passes its checks again → back in rotation', 'good');
    s.tag('bigt', 400, 393, 'No single web server can take the site down', 'big');
    for (let i = 1; i <= 3; i++) { s.packet('r' + i, 'Request', '#38bdf8'); s.packet('c' + i, 'Health?', '#fbbf24'); s.packet('k' + i, 'OK', '#4ade80'); }
  },
  steps: [
    { text: 'Here is the fix. A <b>load balancer</b> sits in front of a group of servers that all run the same app. Users see only one address, the load balancer\'s. The servers stay hidden behind it.',
      run(s) { showAll(s, ['u1', 'u2', 'u3', 'lb', 's1', 's2', 's3', 'lu1', 'lu2', 'lu3', 'ls1', 'ls2', 'ls3', 'addr']); } },
    { text: 'Every request reaches the load balancer first. It picks one server and forwards the request to it. The next request can go to a different server, so all the servers share the load.',
      async run(s, a) { s.show('share');
        await Promise.all(['1', '2', '3'].map((n, i) => (async () => { await s.wait(i * 300, a); await flyPath(s, 'r' + n, ['u' + n, 'lb', 's' + n], 1600, a); })())); } },
    { text: 'How does it know which servers are alive? Every few seconds it sends each server a small <b>health check</b>, for example a request for a status page. A healthy server answers OK.',
      async run(s, a) { s.hide('share'); s.show('hc');
        await Promise.all(['1', '2', '3'].map(n => fly(s, 'c' + n, 'lb', 's' + n, 1000, a)));
        await Promise.all(['1', '2', '3'].map(n => fly(s, 'k' + n, 's' + n, 'lb', 1000, a)));
        showAll(s, ['h1g', 'h2g', 'h3g']); } },
    { text: 'Now server 2 crashes. Its health check gets no answer. The load balancer marks it <b>unhealthy</b> and stops sending it any traffic.',
      async run(s, a) { s.hide('hc'); s.show('x2'); await fly(s, 'c2', 'lb', 's2', 1000, a); s.hide('h2g'); showAll(s, ['h2b', 'fail']); } },
    { text: 'Users notice nothing. New requests go only to servers 1 and 3. One server failing no longer takes the website down.',
      async run(s, a) { s.hide('fail'); s.show('ok2');
        await flyPath(s, 'r1', ['u1', 'lb', 's1'], 1400, a); await flyPath(s, 'r2', ['u2', 'lb', 's3'], 1400, a); await flyPath(s, 'r3', ['u3', 'lb', 's1'], 1400, a); } },
    { text: 'When server 2 is fixed and passes its checks again, it goes back into rotation. On a busy day you can add more servers the same way, without changing the address that users type.',
      async run(s, a) { hideAll(s, ['ok2', 'x2']); await fly(s, 'c2', 'lb', 's2', 900, a); await fly(s, 'k2', 's2', 'lb', 900, a);
        s.hide('h2b'); showAll(s, ['h2g', 'back', 'bigt']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'algorithms',
  title: 'How the load balancer picks a server: round robin, weighted, least connections, IP hash',
  build(s) {
    s.tag('reqs', 60, 180, 'Requests', 'plain');
    s.link('in', [30, 225], [240, 225], { dashed: true });
    s.node('lb', 240, 225, '⚖️', 'Load balancer', SM);
    s.node('s1', 560, 120, '🗄️', 'Server 1', SM); s.node('s2', 560, 225, '🗄️', 'Server 2', SM); s.node('s3', 560, 330, '🗄️', 'Server 3', SM);
    ['1', '2', '3'].forEach(n => s.link('ls' + n, 'lb', 's' + n));
    s.tag('mode', 400, 40, 'Which server next?', 'title');
    s.tag('c1', 700, 120, '', ''); s.tag('c2', 700, 225, '', ''); s.tag('c3', 700, 330, '', '');
    s.tag('hash', 400, 398, '', 'note');
    s.tag('lost', 270, 330, 'If server 3 dies, A\'s cart is lost', 'bad');
    s.packet('p', '1', '#38bdf8');
  },
  steps: [
    { text: 'Requests arrive one after another, and the load balancer must pick a server for each one. The rule it follows is called the <b>load balancing algorithm</b>. Here are the four that interviews ask about.',
      run(s) { showAll(s, ['reqs', 'in', 'lb', 's1', 's2', 's3', 'ls1', 'ls2', 'ls3', 'mode']); s.setText('mode', 'Which server next?');
        s.setText('hash', 'The rule = the load balancing algorithm'); s.show('hash'); } },
    { text: '<b>Round robin</b> is the simplest. The servers take turns: one, two, three, then back to one. It is the default in Nginx, and it works well when the servers and the requests are similar.',
      async run(s, a) { s.setText('mode', 'Round robin'); s.setText('hash', 'Take turns: 1, 2, 3, 1, 2, 3 (the Nginx default)');
        const got = [0, 0, 0]; ['c1', 'c2', 'c3'].forEach(c => { s.setText(c, 'got 0'); s.show(c); });
        for (let i = 0; i < 6; i++) { const k = i % 3; s.setText('p', String(i + 1));
          await flyPath(s, 'p', [[30, 225], 'lb', 's' + (k + 1)], 800, a); got[k]++; s.setText('c' + (k + 1), 'got ' + got[k]); } } },
    { text: 'If server 1 is a bigger machine, give it a higher <b>weight</b>. With weights three, one and one, server 1 gets three out of every five requests, and the others get one each. This is <b>weighted round robin</b>.',
      async run(s, a) { s.setText('mode', 'Weighted round robin'); s.setText('hash', 'Weights 3 : 1 : 1 → out of every 5 requests: 3, 1, 1');
        const w = [3, 1, 1], got = [0, 0, 0]; ['c1', 'c2', 'c3'].forEach((c, i) => { s.setText(c, 'weight ' + w[i] + ' · got 0'); s.show(c); });
        const order = [0, 1, 0, 2, 0];
        for (let i = 0; i < order.length; i++) { const k = order[i]; s.setText('p', String(i + 1));
          await flyPath(s, 'p', [[30, 225], 'lb', 's' + (k + 1)], 800, a); got[k]++; s.setText('c' + (k + 1), 'weight ' + w[k] + ' · got ' + got[k]); } } },
    { text: 'Some requests take much longer, like a big report download. Then taking turns is not fair. <b>Least connections</b> sends each new request to the server with the fewest active connections. Here that is server 2.',
      async run(s, a) { s.setText('mode', 'Least connections'); s.setText('hash', 'New request → the server with the fewest active connections');
        s.setText('c1', '5 open connections'); s.setText('c2', '2 open connections'); s.setText('c3', '4 open connections'); showAll(s, ['c1', 'c2', 'c3']);
        s.setText('p', 'New'); await flyPath(s, 'p', [[30, 225], 'lb', 's2'], 1100, a); s.setText('c2', '3 open connections'); } },
    { text: '<b>IP hash</b> turns the client\'s IP address into a number, and that number picks the server. So the same user keeps reaching the same server, unless that server is down. The Nginx documentation describes exactly this.',
      async run(s, a) { s.setText('mode', 'IP hash'); s.setText('hash', 'hash(client IP) → always the same server');
        s.hide('c2'); s.setText('c1', 'User B lands here'); s.setText('c3', 'User A lands here'); s.hide('c1'); s.hide('c3');
        s.setText('p', 'User A'); await flyPath(s, 'p', [[30, 225], 'lb', 's3'], 1000, a); s.show('c3');
        s.setText('p', 'User B'); await flyPath(s, 'p', [[30, 225], 'lb', 's1'], 1000, a); s.show('c1');
        s.setText('p', 'User A again'); await flyPath(s, 'p', [[30, 225], 'lb', 's3'], 1000, a); s.setText('c3', 'User A, every time'); } },
    { text: 'Keeping a user on one server is called a <b>sticky session</b>. It helps when a server keeps the user\'s cart in its own memory. But if that server dies, the session is lost. So apps are usually made <b>stateless</b>, with sessions kept in a shared store.',
      run(s) { s.setText('mode', 'Sticky sessions'); s.hide('c2'); showAll(s, ['c1', 'c3']); s.setText('c3', 'A\'s cart in its memory');
        s.setText('hash', 'Better: stateless servers + a shared session store'); s.show('lost'); s.hl('s3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'caching',
  title: 'A cache in front of the database: miss, hit, TTL, and stale data',
  build(s) {
    s.node('app', 110, 215, '⚙️', 'App server', SM);
    s.node('ca', 430, 100, '⚡', 'Cache (Redis, in memory)', SM);
    s.node('db', 430, 330, '🛢️', 'Database', SM);
    s.link('lc', 'app', 'ca'); s.link('ld', 'app', 'db');
    s.tag('cv', 640, 100, 'product 42: ₹499 · TTL 60 s', 'good');
    s.tag('dv', 640, 330, 'product 42: ₹499', 'plain');
    s.tag('cnt', 640, 215, 'Hits 0 · Misses 0', '');
    s.tag('miss', 400, 38, 'Cache MISS → read the database → keep a copy', 'note');
    s.tag('hit', 400, 38, 'Cache HIT → answer from memory, database not touched', 'good');
    s.tag('stale', 400, 38, 'STALE: the cache says ₹499, the database says ₹449', 'bad');
    s.tag('fix', 400, 38, 'Invalidate: update the database, then delete the cached copy', 'good');
    s.tag('sum', 400, 38, 'TTL trade-off: longer = more hits but staler · shorter = fresher but more misses', 'note');
    s.packet('q', 'Get product 42?', '#38bdf8');
    s.packet('r', '₹499', '#4ade80');
    s.packet('old', '₹499 (old price!)', '#f87171');
  },
  steps: [
    { text: 'A <b>cache</b> is a small, fast store that keeps copies of data that is read often. Here the app keeps a cache in memory, using Redis, in front of the slower database.',
      run(s) { showAll(s, ['app', 'ca', 'db', 'lc', 'ld', 'dv', 'cnt']); s.setText('dv', 'product 42: ₹499'); s.setText('cnt', 'Hits 0 · Misses 0'); } },
    { text: 'The first request for product 42 checks the cache first. It is not there: a <b>cache miss</b>. So the app reads the database, then stores a copy in the cache with a time limit, called the <b>TTL</b>. Here it is 60 seconds.',
      async run(s, a) { s.show('miss');
        s.setText('q', 'Get product 42?'); await fly(s, 'q', 'app', 'ca', 900, a);
        s.setText('r', '✖ not found'); await fly(s, 'r', 'ca', 'app', 900, a);
        s.setText('q', 'Read product 42'); await fly(s, 'q', 'app', 'db', 900, a);
        s.setText('r', '₹499'); await fly(s, 'r', 'db', 'app', 900, a);
        s.setText('q', 'Save copy, TTL 60 s'); await fly(s, 'q', 'app', 'ca', 900, a);
        s.setText('cv', 'product 42: ₹499 · TTL 60 s'); s.show('cv'); s.setText('cnt', 'Hits 0 · Misses 1'); } },
    { text: 'The next three requests find the copy: <b>cache hits</b>. The answer comes from memory, so it is fast, and the database does no work at all. Three hits out of four requests is a <b>hit ratio</b> of 75 percent.',
      async run(s, a) { s.hide('miss'); s.show('hit');
        for (let i = 1; i <= 3; i++) { s.setText('q', 'Get product 42?'); await fly(s, 'q', 'app', 'ca', 600, a);
          s.setText('r', '₹499'); await fly(s, 'r', 'ca', 'app', 600, a); s.setText('cnt', 'Hits ' + i + ' · Misses 1'); }
        s.setText('cnt', 'Hits 3 · Misses 1 → hit ratio 75%'); } },
    { text: 'Now the seller changes the price to 449 rupees, and the app writes it to the database. But the cache still holds 499. Until that copy expires, users are shown the old price. This is <b>stale data</b>.',
      async run(s, a) { s.hide('hit'); s.setText('q', 'Update price to ₹449'); await fly(s, 'q', 'app', 'db', 1000, a);
        s.setText('dv', 'product 42: ₹449 (updated)'); s.show('stale');
        s.setText('q', 'Get product 42?'); await fly(s, 'q', 'app', 'ca', 700, a); await fly(s, 'old', 'ca', 'app', 900, a); } },
    { text: 'The fix is <b>cache invalidation</b>. When the app updates the database, it also deletes the cached copy. The next read is a miss, and it loads the new price. Even without this, the TTL would end the stale copy within 60 seconds.',
      async run(s, a) { s.hide('stale'); s.show('fix');
        s.setText('q', 'Delete product 42'); await fly(s, 'q', 'app', 'ca', 900, a); s.hide('cv');
        s.setText('q', 'Get product 42?'); await fly(s, 'q', 'app', 'ca', 700, a);
        s.setText('r', '✖ not found'); await fly(s, 'r', 'ca', 'app', 700, a);
        s.setText('q', 'Read product 42'); await fly(s, 'q', 'app', 'db', 700, a);
        s.setText('r', '₹449'); await fly(s, 'r', 'db', 'app', 700, a);
        s.setText('q', 'Save copy, TTL 60 s'); await fly(s, 'q', 'app', 'ca', 700, a);
        s.setText('cv', 'product 42: ₹449 · TTL 60 s'); s.show('cv'); s.setText('cnt', 'Hits 3 · Misses 2'); } },
    { text: 'Choosing the TTL is a trade-off. A longer TTL gives more hits and less database load, but stale data can live longer. A shorter TTL keeps data fresher, but causes more misses. This way of reading through a cache is called <b>cache-aside</b>.',
      run(s) { s.hide('fix'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cdn',
  title: 'A CDN: copies of static files on edge servers near users; the origin is asked only on a miss',
  build(s) {
    s.node('u1', 75, 110, '📱', 'User in Pune', SM);
    s.node('u2', 75, 300, '💻', 'User in London', SM);
    s.node('or', 690, 215, '🏢', 'Origin server\n(in the USA)', SM);
    s.link('d1', 'u1', 'or', { dashed: true }); s.link('d2', 'u2', 'or', { dashed: true });
    s.link('l1', 'u1', [300, 110]); s.link('l2', 'u2', [300, 300]);
    s.link('o1', [300, 110], 'or', { dashed: true }); s.link('o2', [300, 300], 'or', { dashed: true });
    s.node('e1', 300, 110, '🗄️', 'CDN edge, Mumbai', SM);
    s.node('e2', 300, 300, '🗄️', 'CDN edge, London', SM);
    s.tag('c1', 300, 48, 'Edge cache: empty', 'plain');
    s.tag('c2', 300, 386, 'Edge cache: empty', 'plain');
    s.tag('route', 300, 205, 'DNS or anycast → a nearby edge', 'plain');
    s.tag('far', 555, 330, 'Far from users = long round trips = slow pages', 'bad');
    s.tag('miss', 555, 330, 'Miss: the edge fetches from the origin once, keeps a copy', 'note');
    s.tag('hit', 555, 330, 'Hit: served from Mumbai, the origin is not asked', 'good');
    s.tag('each', 555, 330, 'Each edge fills its own cache · the origin serves only misses', 'plain');
    s.tag('dd', 555, 330, 'The flood is spread over many edges and filtered there', 'good');
    s.tag('safe', 690, 140, 'Origin stays safe', 'good');
    s.packet('q', 'GET logo.png', '#38bdf8');
    s.packet('r', 'logo.png', '#4ade80');
    for (let i = 1; i <= 6; i++) s.packet('f' + i, 'junk', '#f87171');
  },
  steps: [
    { text: 'This website\'s main server, called the <b>origin</b>, is in the USA. Users in Pune and London are far away from it, so every request makes a long round trip, and pages load slowly.',
      async run(s, a) { showAll(s, ['u1', 'u2', 'or', 'd1', 'd2', 'far']);
        s.setText('r', 'GET logo.png');
        await Promise.all([fly(s, 'q', 'u1', 'or', 1800, a), fly(s, 'r', 'u2', 'or', 1800, a)]); } },
    { text: 'A <b>content delivery network</b>, or CDN, places <b>edge servers</b> in many cities. They keep copies of the site\'s static files, such as images, style sheets, scripts and videos, close to the users.',
      run(s) { hideAll(s, ['d1', 'd2', 'far']); showAll(s, ['e1', 'e2', 'l1', 'l2', 'o1', 'o2', 'c1', 'c2']);
        s.setText('c1', 'Edge cache: empty'); s.setText('c2', 'Edge cache: empty'); } },
    { text: 'The Pune user is sent to a nearby edge in Mumbai, by DNS or by anycast. The edge does not have the logo yet. That is a <b>cache miss</b>, so it fetches the logo from the origin once, keeps a copy, and returns it.',
      async run(s, a) { showAll(s, ['route', 'miss']); s.setText('r', 'logo.png');
        await fly(s, 'q', 'u1', 'e1', 900, a); await fly(s, 'q', 'e1', 'or', 1300, a);
        await fly(s, 'r', 'or', 'e1', 1300, a); s.setText('c1', 'Edge cache: logo.png ✔'); await fly(s, 'r', 'e1', 'u1', 900, a); } },
    { text: 'The next users near Mumbai get a <b>cache hit</b>. The logo comes straight from the nearby edge. It arrives much faster, and the origin is not asked at all.',
      async run(s, a) { s.hide('miss'); s.show('hit');
        for (let i = 0; i < 2; i++) { await fly(s, 'q', 'u1', 'e1', 700, a); await fly(s, 'r', 'e1', 'u1', 700, a); } } },
    { text: 'The London user goes to the London edge, which fills its own cache the same way. So the origin only answers the misses. That saves its bandwidth, and its load.',
      async run(s, a) { s.hide('hit'); s.show('each');
        await fly(s, 'q', 'u2', 'e2', 900, a); await fly(s, 'q', 'e2', 'or', 1300, a);
        await fly(s, 'r', 'or', 'e2', 1300, a); s.setText('c2', 'Edge cache: logo.png ✔'); await fly(s, 'r', 'e2', 'u2', 900, a); } },
    { text: 'A CDN also helps against a <b>DDoS attack</b>, a flood of junk traffic. The flood is spread across many edge servers, which can absorb and filter it, so the origin stays safe. Lesson 39 covers attacks.',
      async run(s, a) { s.hide('each'); s.show('dd');
        const src = [[20, 30], [20, 160], [160, 30], [20, 250], [20, 380], [160, 380]];
        await Promise.all(src.map((p, i) => fly(s, 'f' + (i + 1), p, i < 3 ? 'e1' : 'e2', 1100, a)));
        s.show('safe'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'httpcache',
  title: 'HTTP caching: Cache-Control says how long a copy is fresh; the ETag lets the browser ask "has it changed?"',
  build(s) {
    s.node('br', 110, 160, '🌐', 'Browser', SM);
    s.node('bc', 110, 320, '🗃️', 'Browser cache', SM);
    s.node('sv', 690, 160, '🗄️', 'Server or CDN', SM);
    s.link('lk', 'br', 'sv', { dashed: true }); s.link('lc', 'br', 'bc');
    s.tag('clock', 110, 88, 'Time: 0 s', 'plain');
    s.tag('h1', 400, 60, 'Cache-Control: max-age=60', 'note');
    s.tag('h2', 400, 95, 'ETag: "v1"', 'note');
    s.tag('ce', 340, 320, 'logo.png · ETag "v1" · fresh for 60 s', 'good');
    s.tag('st1', 480, 240, 'Fresh copy → used from the cache, no request sent', 'good');
    s.tag('st2', 480, 240, 'Stale copy → ask the server: "changed since v1?"', 'note');
    s.tag('st3', 480, 270, '304 → no body sent, reuse the stored copy', 'good');
    s.tag('st4', 480, 240, 'If it had changed: 200 OK + the new file + a new ETag', 'plain');
    s.tag('nc', 480, 240, 'no-cache = may store it, but must check with the server before each use', 'note');
    s.tag('ns', 480, 270, 'no-store = never store it (sensitive data)', 'bad');
    s.packet('get', 'GET /logo.png', '#38bdf8');
    s.packet('ok', '200 OK + logo.png', '#4ade80');
    s.packet('loc', 'from cache', '#22d3ee');
    s.packet('cond', 'GET + If-None-Match: "v1"', '#38bdf8');
    s.packet('nm', '304 Not Modified (no body)', '#fbbf24');
  },
  steps: [
    { text: 'The first time the browser asks for the site logo, the server sends it with two headers. <b>Cache-Control max-age 60</b> says this copy stays fresh for 60 seconds. The <b>ETag</b> is a version label for the file, here v1.',
      async run(s, a) { showAll(s, ['br', 'bc', 'sv', 'lk', 'lc', 'clock']); s.setText('clock', 'Time: 0 s');
        await fly(s, 'get', 'br', 'sv', 1300, a); await fly(s, 'ok', 'sv', 'br', 1300, a); showAll(s, ['h1', 'h2']);
        s.setText('ce', 'logo.png · ETag "v1" · fresh for 60 s'); s.show('ce'); } },
    { text: 'Twenty seconds later the logo is needed again. The copy is still fresh, so the browser takes it straight from its own cache. No request goes out at all.',
      async run(s, a) { s.setText('clock', '20 s later'); s.at('loc', [110, 320]); s.show('loc');
        await s.move('loc', [[110, 320], [110, 160]], 900, a); s.hide('loc'); s.show('st1'); } },
    { text: 'Seventy seconds later the copy is <b>stale</b>. The browser does not download it again blindly. It sends a <b>conditional request</b> with If-None-Match v1, which asks: has the file changed since version v1?',
      async run(s, a) { s.hide('st1'); s.setText('clock', '70 s later'); s.setText('ce', 'logo.png · ETag "v1" · stale (over 60 s old)');
        s.show('st2'); await fly(s, 'cond', 'br', 'sv', 1500, a); } },
    { text: 'It has not changed, so the server replies <b>304 Not Modified</b>, with no body. The browser reuses its copy for another 60 seconds. Only a tiny message crossed the network.',
      async run(s, a) { await fly(s, 'nm', 'sv', 'br', 1500, a); s.setText('ce', 'logo.png · ETag "v1" · fresh again for 60 s'); s.show('st3'); } },
    { text: 'If the file had changed, the server would answer 200 OK with the new file and a new ETag instead. Either way, the browser ends up with the correct version.',
      run(s) { hideAll(s, ['st2', 'st3']); s.show('st4'); } },
    { text: 'Two more directives to remember. <b>no-cache</b> means you may store it, but must check with the server before each use. <b>no-store</b> means never store it at all, which suits sensitive data such as a bank statement.',
      run(s) { s.hide('st4'); showAll(s, ['nc', 'ns']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'flow',
  title: 'One visit, end to end: browser cache, DNS, CDN edge, load balancer, app server, Redis, database',
  build(s) {
    s.node('br', 70, 110, '🌐', 'Browser\n+ its cache', SM);
    s.node('dns', 240, 250, '📖', 'DNS (Lesson 29)', SM);
    s.node('edge', 420, 110, '🗄️', '', SM); s.tag('edgel', 512, 110, 'CDN edge', 'plain');
    s.node('lb', 420, 290, '⚖️', 'Load balancer', SM);
    s.node('app', 600, 290, '⚙️⚙️', 'App servers', { w: 96, h: 60, iconSize: 22 });
    s.node('rd', 740, 180, '⚡', 'Redis cache', SM);
    s.node('db', 740, 345, '🛢️', 'Database', SM);
    s.link('l1', 'br', 'dns', { dashed: true }); s.link('l2', 'br', 'edge'); s.link('l3', 'edge', 'lb');
    s.link('l4', 'lb', 'app'); s.link('l5', 'app', 'rd'); s.link('l6', 'app', 'db');
    s.tag('tt', 400, 40, '', 'title');
    s.tag('note', 400, 395, '', 'note');
    s.packet('q', 'request', '#38bdf8');
    s.packet('r', 'reply', '#4ade80');
  },
  steps: [
    { text: 'Let us follow one visit to a shopping site from start to end, and see where every idea in this lesson fits.',
      run(s) { showAll(s, ['br', 'dns', 'edge', 'edgel', 'lb', 'app', 'rd', 'db', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'tt']); s.setText('tt', 'One visit to a shopping site'); } },
    { text: 'First, the browser checks its own cache. Fresh copies of the logo, style sheets and scripts are used at once, with no network trip at all.',
      run(s) { s.setText('tt', '1 · Browser cache'); s.hl('br'); s.setText('note', 'Fresh logo, CSS, JS → no request at all'); s.show('note'); } },
    { text: 'For everything else, it needs an IP address. DNS returns the address of a nearby CDN edge. The DNS answer is cached too, for its TTL, as Lesson 29 explains.',
      async run(s, a) { s.hl('br', false); s.setText('tt', '2 · DNS'); s.setText('note', 'DNS answers are cached for their TTL');
        s.setText('q', 'IP of shop?'); await fly(s, 'q', 'br', 'dns', 1000, a); s.setText('r', 'nearby edge IP'); await fly(s, 'r', 'dns', 'br', 1000, a); } },
    { text: 'Static files, like product images, come from the CDN edge. On a hit, the edge answers at once. On a miss, it fetches from the origin once and keeps a copy.',
      async run(s, a) { s.setText('tt', '3 · CDN edge'); s.setText('note', 'Static files: a hit at the edge, origin not asked');
        s.setText('q', 'GET shoe.jpg'); await fly(s, 'q', 'br', 'edge', 1100, a); s.setText('r', 'shoe.jpg (hit)'); await fly(s, 'r', 'edge', 'br', 1100, a); } },
    { text: 'Your cart and today\'s prices are dynamic and personal, so they cannot be served from a shared copy. The request passes through to the origin, where the <b>load balancer</b> picks a healthy app server.',
      async run(s, a) { s.setText('tt', '4 · Load balancer'); s.setText('note', 'Dynamic, personal data → on to the origin');
        s.setText('q', 'GET /cart'); s.at('q', 'br'); s.show('q'); await s.move('q', ['br', 'edge', 'lb', 'app'], 2200, a); s.hide('q'); s.hl('app'); } },
    { text: 'The app server checks Redis first. A hit is answered from memory. Only on a miss does it query the database, and then it saves a copy with a TTL.',
      async run(s, a) { s.hl('app', false); s.setText('tt', '5 · App cache, then database'); s.setText('note', 'Redis hit = memory · miss → database, save with TTL');
        s.setText('q', 'cart?'); await fly(s, 'q', 'app', 'rd', 900, a); s.setText('r', 'hit'); await fly(s, 'r', 'rd', 'app', 900, a);
        s.setText('q', 'prices? (miss)'); await fly(s, 'q', 'app', 'db', 900, a); s.setText('r', 'rows'); await fly(s, 'r', 'db', 'app', 900, a); } },
    { text: 'The response travels back to the browser. Every cache layer removed work from the layers behind it, and the load balancer spread what was left. That is how big sites stay fast for millions of users.',
      async run(s, a) { s.setText('tt', 'Each cache layer saves work for every layer behind it'); s.setText('note', 'Fewer trips, less load → fast at scale');
        s.setText('r', 'page data'); s.at('r', 'app'); s.show('r'); await s.move('r', ['app', 'lb', 'edge', 'br'], 2200, a); s.hide('r'); } },
  ]
},

];
