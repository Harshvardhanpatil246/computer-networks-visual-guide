/* Lesson 36: What happens when you type a URL and press Enter: animated scenes
 * Addresses: 192.168.1.x is a private home LAN. 198.51.100.20 (the "server") and 203.0.113.7 (the home
 * router's public IP) are documentation addresses (RFC 5737), used instead of real public IPs.
 * 00:00:5e:00:53:01 is a documentation MAC address (RFC 7042). Ports 52000 / 40001 are examples.
 * Real header values shown (301 redirect, Alt-Svc h3, Strict-Transport-Security preload) come from
 * curl runs against google.com and github.com on 29 Dec 2026 (see the "example" section of the page).
 */
const K = { dns: '#fbbf24', tcp: '#4ade80', tls: '#c084fc', http: '#38bdf8', resp: '#f472b6', arp: '#fb923c', ok: '#15803d', cur: '#2563eb', idle: '#334155', miss: '#7f1d1d' };
const fillBar = (s, id, c) => s.items[id].g.querySelector('rect').setAttribute('fill', c);
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
// Fly a packet along a path of item ids / points, then hide it (works instantly when a = false)
async function fly(s, a, id, path, ms = 1000) {
  s.at(id, path[0]); s.show(id);
  await s.move(id, path, ms, a);
  s.hide(id);
}
const NB = { w: 84, h: 62, iconSize: 28 };   // standard node box

/* Two-timeline helpers (scene "connect"), same idea as Lesson 26 */
const TX1 = 200, TX2 = 600;
function arrow(s, id, dir, y1, y2, pkt, color, label) {
  const x1 = dir === 'cs' ? TX1 : TX2, x2 = dir === 'cs' ? TX2 : TX1;
  s.link(id, [x1, y1], [x2, y2]);
  s.items[id].g.style.stroke = color;
  s.packet(id + 'P', pkt, color);
  s.tag(id + 'L', 400, (y1 + y2) / 2, label, '');
  (s.ar || (s.ar = {}))[id] = [[x1, y1], [x2, y2]];
}
async function send(s, a, id, ms = 1100) {
  const [p, q] = s.ar[id];
  s.at(id + 'P', p); s.show(id + 'P');
  await s.move(id + 'P', [p, q], ms, a);
  s.hide(id + 'P'); s.show(id); s.show(id + 'L');
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'overview',
  title: 'The whole journey in one picture: from Enter to a painted page',
  build(s) {
    const Y = 225;
    s.node('pc', 70, Y, '💻', 'Your browser', NB);
    s.node('rt', 210, Y, '📶', 'Home router', NB);
    s.node('net', 370, Y, '🌐', 'Internet routers', NB);
    s.node('lb', 515, Y, '⚖️', 'Load balancer', NB);
    s.node('app', 630, Y, '🖥️', 'App server', NB);
    s.node('db', 745, Y, '🛢️', 'Database', { w: 80, h: 62, iconSize: 28 });
    s.node('dns', 370, 95, '📒', 'DNS resolver', NB);
    s.link('l1', 'pc', 'rt'); s.link('l2', 'rt', 'net'); s.link('l3', 'net', 'lb');
    s.link('l4', 'lb', 'app'); s.link('l5', 'app', 'db'); s.link('l6', [370, 194], [370, 126]);
    s.tag('url', 128, 140, '⌨️ www.google.com ⏎', 'note');
    s.tag('ip', 128, 170, 'IP = 198.51.100.20 (example)', 'good');
    s.tag('say', 400, 330, '', 'plain');
    s.tag('done', 400, 360, '🖼️ Page painted · connection kept open for more requests', 'good');
    // progress row
    const P = ['1 Parse', '2 DNS', '3 TCP', '4 TLS', '5 Request', '6 Server', '7 Response + render'];
    const W = P.map(t => t.length * 8.5 + 18);
    let x = (800 - (W.reduce((p, q) => p + q, 0) + 10 * (P.length - 1))) / 2;
    P.forEach((t, i) => { s.bar('p' + i, x + W[i] / 2, 395, W[i], 26, t, K.idle); x += W[i] + 10; });
    s.packet('q', 'DNS?', K.dns); s.packet('a', 'IP!', K.dns);
    s.packet('s1', 'SYN', K.tcp); s.packet('s2', 'SYN-ACK', K.tcp); s.packet('s3', 'ACK', K.tcp);
    s.packet('t1', 'Hello', K.tls); s.packet('t2', 'Hello + cert', K.tls); s.packet('t3', 'Finished', K.tls);
    s.packet('g', '🔒 GET /', K.http); s.packet('r1', 'request', K.http); s.packet('r2', 'query', K.http);
    s.packet('r3', 'rows', K.resp); s.packet('ok', '🔒 200 OK + HTML', K.resp);
  },
  steps: [
    { text: 'You type <b>www.google.com</b> and press Enter. Here is the whole journey; later scenes zoom into each step. Step one: the browser <b>reads the address</b>. HTTPS means port 443, and the host is www.google.com.',
      run(s) {
        showAll(s, ['pc', 'rt', 'net', 'lb', 'app', 'db', 'dns', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'url', 'say']);
        for (let i = 0; i < 7; i++) s.show('p' + i);
        prog(s, 0); s.setText('say', 'https  ·  host www.google.com  ·  port 443  ·  path /'); s.hl('pc'); } },
    { text: 'Step two: <b>DNS</b>. The browser needs the server\'s IP address. It checks its caches first. If they have no answer, it asks a <b>DNS resolver</b>, which finds the IP address and sends it back.',
      async run(s, a) { prog(s, 1); s.hl('pc', false); s.setText('say', 'caches miss → ask the resolver → get the IP address');
        await fly(s, a, 'q', ['pc', 'rt', 'net', 'dns'], 1300); s.hl('dns');
        await fly(s, a, 'a', ['dns', 'net', 'rt', 'pc'], 1300); s.hl('dns', false); s.show('ip'); } },
    { text: 'Step three: <b>TCP</b>. The browser opens a TCP connection to that IP address on port 443, with the <b>three-way handshake</b>: SYN, SYN-ACK, ACK. This costs one round trip.',
      async run(s, a) { prog(s, 2); s.setText('say', 'SYN → SYN-ACK → ACK  (1 round trip)');
        await fly(s, a, 's1', ['pc', 'rt', 'net', 'lb'], 900); await fly(s, a, 's2', ['lb', 'net', 'rt', 'pc'], 900);
        await fly(s, a, 's3', ['pc', 'rt', 'net', 'lb'], 900); } },
    { text: 'Step four: <b>TLS</b>, because the address is HTTPS. The server proves who it is with a <b>certificate</b>, and both sides agree on secret keys. From now on, everything on this connection is <b>encrypted</b>.',
      async run(s, a) { prog(s, 3); s.setText('say', 'hello → certificate checked → keys agreed → 🔒');
        await fly(s, a, 't1', ['pc', 'rt', 'net', 'lb'], 900); await fly(s, a, 't2', ['lb', 'net', 'rt', 'pc'], 900);
        await fly(s, a, 't3', ['pc', 'rt', 'net', 'lb'], 900); ['l1', 'l2', 'l3'].forEach(n => s.hl(n)); } },
    { text: 'Step five: the <b>HTTP request</b>. The browser asks: GET the home page, from host www.google.com, and it attaches its saved cookies for this site. Routers carry it across the Internet, hop by hop.',
      async run(s, a) { prog(s, 4); s.setText('say', 'GET /  ·  Host: www.google.com  ·  Cookie: …  (encrypted)');
        await fly(s, a, 'g', ['pc', 'rt', 'net', 'lb'], 1400); } },
    { text: 'Step six: the <b>server side</b>. A <b>load balancer</b> hands the request to one of many servers. The app server runs code, may ask a database, and builds the page.',
      async run(s, a) { prog(s, 5); s.setText('say', 'load balancer → app server → database → page built');
        s.hl('lb'); await fly(s, a, 'r1', ['lb', 'app'], 800); s.hl('lb', false); s.hl('app');
        await fly(s, a, 'r2', ['app', 'db'], 700); s.hl('db'); await fly(s, a, 'r3', ['db', 'app'], 700); s.hl('db', false); } },
    { text: 'Step seven: the <b>response</b> comes back, with status <b>200 OK</b> and the HTML. The browser reads the HTML, fetches the CSS, scripts and images, and <b>paints</b> the page. The connection stays open for the next requests. That is the whole journey.',
      async run(s, a) { prog(s, 6); s.hl('app', false); s.setText('say', '200 OK + HTML → build the page → fetch CSS, JS, images → paint');
        await fly(s, a, 'ok', ['app', 'lb', 'net', 'rt', 'pc'], 1700); s.hl('pc'); s.show('done'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'parse',
  title: 'Step 1: The browser reads the URL, then checks its HSTS list',
  build(s) {
    s.tag('typed', 400, 30, '⌨️  www.google.com/search?q=networks#top   ⏎ Enter', 'note');
    const parts = [['sch', 'https', '#7c3aed'], ['sep', '://', '#475569'], ['host', 'www.google.com', '#2563eb'], ['port', ':443', '#0891b2'],
      ['path', '/search', '#16a34a'], ['qry', '?q=networks', '#ca8a04'], ['frag', '#top', '#be123c']];
    const W = parts.map(p => p[1].length * 10 + 18);
    let x = (800 - (W.reduce((p, q) => p + q, 0) + 4 * (parts.length - 1))) / 2;
    const C = {};
    parts.forEach((p, i) => { C[p[0]] = x + W[i] / 2; s.bar(p[0], x + W[i] / 2, 88, W[i], 40, p[1], p[2]); x += W[i] + 4; });
    s.tag('Lsch', C.sch, 126, 'scheme', 'plain'); s.tag('Lhost', C.host, 148, 'host (domain name)', 'plain');
    s.tag('Lport', C.port, 126, 'port', 'plain'); s.tag('Lpath', C.path, 148, 'path', 'plain');
    s.tag('Lqry', C.qry, 126, 'query', 'plain'); s.tag('Lfrag', C.frag, 148, 'fragment', 'plain');
    s.tag('n1', 400, 190, '', ''); s.tag('n2', 400, 222, '', 'note');
    // HSTS demo
    s.node('b', 90, 315, '🧭', 'Browser', NB);
    s.node('gh', 710, 315, '🗄️', 'github.com', NB);
    s.link('bl', [132, 315], [668, 315], { dashed: true });
    s.tag('list', 400, 272, '📋 HSTS list: github.com ✔ (preloaded)', 'note');
    s.packet('pk', 'http://github.com', '#f87171');
    s.tag('up', 400, 356, 'Upgraded inside the browser: no plain-HTTP request leaves', 'good');
    s.tag('hdr', 400, 392, 'Strict-Transport-Security: max-age=31536000; includeSubdomains; preload', 'plain');
  },
  steps: [
    { text: 'You type an address and press Enter. First, the browser decides: is this a <b>web address</b> or a <b>search</b>? This text looks like an address. Words like best phones would go to your search engine instead. You typed no scheme, and modern Chrome tries HTTPS first, so it uses <b>HTTPS</b>.',
      run(s) { s.show('typed'); } },
    { text: 'Now it splits the URL into parts. The <b>scheme</b>, HTTPS, says which protocol to use. The <b>host</b>, www.google.com, names the server; DNS will turn it into an IP address. The <b>port</b> is the door on that server. For HTTPS it is <b>443</b> by default, so you rarely see it typed.',
      run(s) { ['sch', 'sep', 'host', 'port', 'Lsch', 'Lhost', 'Lport'].forEach(n => s.show(n));
        s.setText('n1', 'https = which protocol  ·  www.google.com = which server'); s.setText('n2', 'no port typed → https uses 443 (http uses 80)');
        s.show('n1'); s.show('n2'); s.hl('host'); } },
    { text: 'The <b>path</b> says which page or file on that server. The <b>query</b>, after the question mark, carries extra key and value pairs, here q equals networks. The <b>fragment</b>, after the hash sign, points to a spot inside the page. It is <b>never sent</b> to the server.',
      run(s) { s.hl('host', false); ['path', 'qry', 'frag', 'Lpath', 'Lqry', 'Lfrag'].forEach(n => s.show(n));
        s.setText('n1', '/search = which resource  ·  ?q=networks = key = value data for the server');
        s.setText('n2', '#top = a spot on the page: stays in the browser, never sent ✖'); s.hl('frag'); } },
    { text: 'Before connecting, the browser checks its <b>HSTS</b> list. HSTS means strict transport security: a site tells browsers, always use HTTPS with me. If you type GitHub with plain HTTP, the browser itself changes it to HTTPS, before any packet leaves.',
      async run(s, a) { s.hl('frag', false); ['b', 'gh', 'bl', 'list'].forEach(n => s.show(n));
        s.setText('pk', 'http://github.com'); s.items.pk.g.querySelector('rect').setAttribute('fill', '#f87171');
        s.at('pk', 'b'); s.show('pk'); await s.move('pk', ['b', [400, 315]], 1000, a);
        s.setText('pk', 'https://github.com'); s.items.pk.g.querySelector('rect').setAttribute('fill', '#4ade80'); await s.wait(500, a);
        await s.move('pk', [[400, 315], 'gh'], 1000, a); s.hide('pk'); s.show('up'); } },
    { text: 'A site gets on this list in two ways. After one secure visit, the browser <b>remembers</b> the site\'s strict transport security header, for the time it gives. Or the site is on the <b>preload list</b> built into the browser, so even the first visit is safe. GitHub is on that preload list.',
      run(s) { s.show('hdr'); s.setText('list', '📋 HSTS list = sites remembered from this header + the built-in preload list'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dns',
  title: 'Steps 2 and 3: caches first, then a DNS lookup (summary of Lesson 29)',
  build(s) {
    s.bar('c1', 150, 55, 250, 36, 'Browser DNS cache', K.idle);
    s.bar('c2', 150, 100, 250, 36, 'OS DNS cache', K.idle);
    s.bar('c3', 150, 145, 250, 36, 'hosts file', K.idle);
    s.tag('hc', 290, 205, 'HTTP cache = copies of files (a different cache)', 'plain');
    s.node('pc', 80, 300, '💻', 'Your laptop', NB);
    s.node('res', 380, 300, '📒', 'Recursive resolver', NB);
    s.node('root', 660, 70, '🌳', 'Root server', NB);
    s.node('tld', 660, 185, '🏷️', '.com TLD server', NB);
    s.node('auth', 660, 300, '📜', 'Authoritative server\nfor google.com', NB);
    s.link('lr', [122, 300], [338, 300]);
    s.link('l1', [422, 290], [618, 80]); s.link('l2', [422, 295], [618, 190]); s.link('l3', [422, 300], [618, 300]);
    s.tag('p53', 230, 282, 'UDP port 53', 'plain');
    s.tag('ans', 400, 394, 'Answer: www.google.com → 198.51.100.20 (example) · cached for its TTL', 'good');
    s.packet('q', 'www.google.com?', K.dns);
    s.packet('q1', 'ask root', K.dns); s.packet('a1', 'try .com', K.dns);
    s.packet('q2', 'ask .com', K.dns); s.packet('a2', 'try Google NS', K.dns);
    s.packet('q3', 'ask Google NS', K.dns); s.packet('a3', 'IP!', K.dns);
    s.packet('ap', 'IP!', K.dns);
  },
  steps: [
    { text: 'To connect, the browser needs the server\'s <b>IP address</b>. First it looks in its caches. Careful, there are two different caches. A <b>DNS cache</b> remembers name to IP answers. The <b>HTTP cache</b> keeps copies of files, like images and scripts. Right now we need the DNS cache.',
      run(s) { showAll(s, ['c1', 'c2', 'c3', 'hc', 'pc']); } },
    { text: 'First, the browser\'s own DNS cache. Then the <b>operating system\'s</b> cache. The <b>hosts file</b> on your computer can also map a name to an IP address by hand. If any of them has a fresh answer, no DNS packet is sent at all. Here, all three miss.',
      run(s) { [['c1', 'Browser DNS cache: miss ✖'], ['c2', 'OS DNS cache: miss ✖'], ['c3', 'hosts file: no entry ✖']]
        .forEach(([id, t]) => { s.setText(id, t); fillBar(s, id, K.miss); }); } },
    { text: 'So the laptop sends a <b>DNS query</b>, usually over UDP port 53, to its configured <b>resolver</b>. That is often the home router, the ISP\'s resolver, or a public one like 8.8.8.8.',
      async run(s, a) { showAll(s, ['res', 'lr', 'p53']); await fly(s, a, 'q', ['pc', 'res'], 1300); s.hl('res'); } },
    { text: 'If the resolver\'s own cache misses too, it does the hard work. A <b>root server</b> points it to the dot com servers. A <b>dot com server</b> points it to Google\'s own name servers. Those are <b>authoritative</b>: they give the final answer, the IP address.',
      async run(s, a) { s.hl('res'); showAll(s, ['root', 'tld', 'auth', 'l1', 'l2', 'l3']);
        await fly(s, a, 'q1', ['res', 'root'], 800); s.hl('root'); await fly(s, a, 'a1', ['root', 'res'], 800); s.hl('root', false);
        await fly(s, a, 'q2', ['res', 'tld'], 800); s.hl('tld'); await fly(s, a, 'a2', ['tld', 'res'], 800); s.hl('tld', false);
        await fly(s, a, 'q3', ['res', 'auth'], 800); s.hl('auth'); await fly(s, a, 'a3', ['auth', 'res'], 800); s.hl('auth', false); } },
    { text: 'The answer comes back to the laptop. The resolver, the operating system and the browser all <b>store it</b> for its time to live, the TTL. So the next visit skips all of this. Lesson 29 covers DNS in depth.',
      async run(s, a) { s.hl('res', false); await fly(s, a, 'ap', ['res', 'pc'], 1200);
        [['c1', 'Browser DNS cache: saved ✔'], ['c2', 'OS DNS cache: saved ✔']].forEach(([id, t]) => { s.setText(id, t); fillBar(s, id, K.ok); });
        s.show('ans'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'nexthop',
  title: 'Step 4 (and 8): leaving your network: gateway, ARP, NAT, then router by router',
  build(s) {
    const Y = 200;
    s.node('lap', 70, Y, '💻', 'Laptop\n192.168.1.10', NB);
    s.node('rt', 250, Y, '📶', 'Home router\n192.168.1.1', NB);
    s.node('isp', 430, Y, '🏢', 'ISP router', NB);
    s.node('r2', 575, Y, '🌐', 'Internet router', NB);
    s.node('srv', 720, Y, '🗄️', 'Server\n198.51.100.20', NB);
    s.link('w', 'lap', 'rt'); s.link('x', 'rt', 'isp'); s.link('y', 'isp', 'r2'); s.link('z', 'r2', 'srv');
    s.tag('chk', 400, 30, 'Is 198.51.100.20 inside my network 192.168.1.0/24?  ✖ No → send to the default gateway', 'note');
    s.tag('mac', 175, 92, 'gateway MAC = 00:00:5e:00:53:01 (example)', 'good');
    s.tag('pub', 345, 140, 'public IP 203.0.113.7 (example)', 'plain');
    s.packet('aq', 'ARP: who has 192.168.1.1?', K.arp);
    s.packet('ar', 'ARP reply: my MAC', K.arp);
    s.packet('f1', 'frame', K.http);
    s.packet('f2', 'from 203.0.113.7', K.http);
    s.packet('f3', 'packet', K.http);
    s.tag('frm', 400, 300, 'Frame: dst MAC = router  |  dst IP = 198.51.100.20  |  TCP 52000 → 443  |  data', '');
    s.tag('nat0', 400, 334, 'Home router\'s NAT table (Lesson 14)', 'plain');
    s.tag('nat1', 400, 370, '192.168.1.10 : 52000   ⇄   203.0.113.7 : 40001', 'note');
    s.tag('hops', 400, 330, 'Each router: look up the dst IP in its routing table → next hop · TTL − 1 · new frame per link', '');
    s.tag('trc', 400, 365, 'tracert / traceroute lists these hops (Lesson 24)', 'plain');
  },
  steps: [
    { text: 'Now the laptop knows the server\'s IP address. But <b>where</b> does the first packet go? The laptop compares that IP with its own network, using the subnet mask from Lesson 11. It is <b>not</b> on the home network. So the packet must go to the <b>default gateway</b>: the home router.',
      run(s) { showAll(s, ['lap', 'rt', 'isp', 'r2', 'srv', 'w', 'x', 'y', 'z', 'chk']); s.hl('rt'); } },
    { text: 'To put the packet into a Wi-Fi frame, the laptop needs the router\'s <b>MAC address</b>. It checks its ARP cache. If the MAC is not there, it broadcasts an <b>ARP request</b>: who has 192.168.1.1? The router replies with its MAC. Lesson 13 shows this in detail.',
      async run(s, a) { s.hl('rt', false); await fly(s, a, 'aq', ['lap', 'rt'], 1300); await fly(s, a, 'ar', ['rt', 'lap'], 1200); s.show('mac'); } },
    { text: 'The frame goes to the router. Notice the two addresses. The destination <b>MAC</b> is the router\'s, for this one hop only. The destination <b>IP</b> is the server\'s, for the whole trip. The DNS query a moment ago left the same way, through the gateway.',
      async run(s, a) { s.show('frm'); await fly(s, a, 'f1', ['lap', 'rt'], 1200); s.hl('rt'); } },
    { text: 'The home router does <b>NAT</b>. It swaps the laptop\'s private address and port for its own <b>public</b> address and a new port. It writes this in its NAT table, so the reply can find its way back to the laptop. Lesson 14 covers NAT.',
      async run(s, a) { s.hl('rt'); showAll(s, ['pub', 'nat0', 'nat1']); s.hide('frm'); await fly(s, a, 'f2', ['rt', 'isp'], 1300); s.hl('rt', false); } },
    { text: 'Then routers across the Internet pass it on, <b>hop by hop</b>. Each one looks up the destination IP in its <b>routing table</b> and picks the next hop, as in Lesson 22. The IP addresses stay the same, but a new frame is built on every link. Traceroute shows these hops.',
      async run(s, a) { hideAll(s, ['frm', 'nat0', 'nat1']); s.hl('rt', false); showAll(s, ['hops', 'trc']);
        s.hl('isp'); await fly(s, a, 'f3', ['isp', 'r2'], 900); s.hl('isp', false); s.hl('r2');
        await fly(s, a, 'f3', ['r2', 'srv'], 900); s.hl('r2', false); s.hl('srv'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'connect',
  title: 'Steps 5 and 6: TCP handshake, then TLS handshake (or one QUIC handshake for HTTP/3)',
  build(s) {
    s.tag('cT', TX1, 22, '💻 Browser', 'title');
    s.tag('sT', TX2, 22, '🗄️ www.google.com : 443', 'title');
    s.link('cl', [TX1, 40], [TX1, 280]); s.link('sl', [TX2, 40], [TX2, 280]);
    arrow(s, 'a1', 'cs', 47, 69, 'SYN', K.tcp, 'SYN');
    arrow(s, 'a2', 'sc', 80, 102, 'SYN-ACK', K.tcp, 'SYN-ACK');
    arrow(s, 'a3', 'cs', 113, 135, 'ACK', K.tcp, 'ACK');
    arrow(s, 'a4', 'cs', 145, 169, 'Client Hello', K.tls, 'Client Hello · TLS versions, key share, server name');
    arrow(s, 'a5', 'sc', 178, 202, 'Server Hello', K.tls, 'Server Hello · certificate · Finished');
    arrow(s, 'a6', 'cs', 211, 235, 'Finished + GET', K.http, 'Finished · then 🔒 GET /');
    arrow(s, 'a7', 'sc', 244, 268, '200 OK', K.resp, '🔒 HTTP response: 200 OK + HTML');
    s.tag('r1', 700, 91, 'TCP: 1 round trip', 'plain');
    s.tag('r2', 700, 174, 'TLS 1.3: 1 round trip', 'plain');
    s.tag('r3', 700, 240, 'request: 1 round trip', 'plain');
    s.tag('cert', 400, 305, 'Certificate check: trusted CA ✔ · name = www.google.com ✔ · not expired ✔', 'good');
    s.tag('tot', 400, 337, 'TCP + TLS 1.3 = 2 round trips before the request can go (TLS 1.2: 3)', 'note');
    s.tag('q1', 400, 368, 'HTTP/3 = QUIC over UDP: transport + TLS 1.3 handshake together = 1 round trip', 'good');
    s.tag('q2', 400, 397, 'How the browser learns it: Google sends  Alt-Svc: h3=":443"  (seen 29 Dec 2026)', 'plain');
  },
  steps: [
    { text: 'Now the browser opens a <b>TCP connection</b> to port 443. SYN, SYN-ACK, ACK: the three-way handshake from Lesson 26. This costs <b>one round trip</b>. A round trip is the time for a message to reach the server and a reply to come back.',
      async run(s, a) { showAll(s, ['cT', 'sT', 'cl', 'sl']); await send(s, a, 'a1', 900); await send(s, a, 'a2', 900); await send(s, a, 'a3', 900); s.show('r1'); } },
    { text: 'Because the address is HTTPS, the <b>TLS handshake</b> comes next. The browser\'s Client Hello lists the TLS versions and encryption methods it supports, a key share for making secret keys, and the <b>server name</b>, so the server knows which website you want.',
      async run(s, a) { await send(s, a, 'a4'); } },
    { text: 'The server answers with a Server Hello, its <b>certificate</b>, and a Finished message. The browser checks the certificate. Is it signed by an authority it trusts? Does the name match www.google.com? Has it expired? If any check fails, you see a certificate warning.',
      async run(s, a) { await send(s, a, 'a5'); s.show('r2'); s.show('cert'); } },
    { text: 'Both sides now have the same secret keys. The browser sends Finished, and right behind it the <b>encrypted HTTP request</b>. So with TLS 1.3, the request leaves after <b>two round trips</b>; with TLS 1.2, after three. The first bytes of the page arrive one round trip later.',
      async run(s, a) { s.show('cert'); await send(s, a, 'a6'); await send(s, a, 'a7'); s.show('r3'); s.show('tot'); } },
    { text: 'With <b>HTTP/3</b>, the browser uses <b>QUIC over UDP</b> instead of TCP. QUIC does the transport and the TLS handshakes <b>together</b>, in one round trip. The browser usually learns that a site supports HTTP/3 from an alternative service header in an earlier response. Lesson 27 introduced QUIC, and Lesson 32 covers TLS.',
      run(s) { showAll(s, ['cert', 'tot', 'q1', 'q2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'server',
  title: 'Steps 7 to 10: the request, a CDN edge or the origin servers, and the response',
  build(s) {
    s.node('br', 70, 210, '🧭', 'Browser', NB);
    s.node('edge', 235, 210, '🏙️', 'CDN edge\nnear you', NB);
    s.node('lb', 400, 210, '⚖️', 'Load balancer', NB);
    s.node('a1', 555, 125, '🖥️', 'App server 1', NB);
    s.node('a2', 555, 285, '🖥️', 'App server 2', NB);
    s.node('db', 715, 210, '🛢️', 'Cache / DB', NB);
    s.link('k1', 'br', 'edge'); s.link('k2', 'edge', 'lb'); s.link('k3', 'lb', 'a1'); s.link('k4', 'lb', 'a2');
    s.link('k5', 'a1', 'db'); s.link('k6', 'a2', 'db');
    s.tag('req', 400, 28, 'GET / HTTP/1.1  ·  Host: www.google.com  ·  Cookie: NID=…  ·  Accept: text/html', 'note');
    s.tag('tun', 400, 58, 'all inside the TLS tunnel: only the two ends can read it', 'plain');
    s.tag('eT', 210, 145, 'fresh copy? answer here', 'plain');
    s.tag('lT', 410, 145, 'picks a healthy server', 'plain');
    s.tag('aT', 680, 125, 'builds the HTML', 'plain');
    s.tag('resp', 400, 366, 'HTTP/1.1 200 OK  ·  Content-Type: text/html  ·  Set-Cookie: …  ·  Cache-Control: private, max-age=0', '');
    s.tag('code', 400, 396, 'Status: 2xx success · 3xx redirect (301) · 4xx client error (404) · 5xx server error (500, 503)', 'plain');
    s.packet('p1', '🔒 GET /', K.http); s.packet('p2', 'forward to origin', K.http); s.packet('p3', 'request', K.http);
    s.packet('p4', 'query', K.http); s.packet('p5', 'data', K.resp); s.packet('p6', '🔒 200 OK + HTML', K.resp);
  },
  steps: [
    { text: 'Now the <b>HTTP request</b> goes out, inside the encrypted TLS tunnel. It says: GET the page at path slash, from host www.google.com. The browser also attaches the <b>cookies</b> it saved for this site, and headers like the formats it accepts. Lesson 31 covers HTTP, and Lesson 33 covers cookies.',
      async run(s, a) { showAll(s, ['br', 'edge', 'lb', 'a1', 'a2', 'db', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'req', 'tun']);
        await fly(s, a, 'p1', ['br', 'edge'], 1200); s.hl('edge'); } },
    { text: 'Big sites often put a <b>CDN</b>, a content delivery network, in front. DNS may have pointed you to an <b>edge server</b> near you. If it has a fresh cached copy, for example an image or a script, it answers at once. If not, or the page is personal, it forwards the request to the origin servers.',
      async run(s, a) { s.hl('edge'); s.show('eT'); await s.wait(600, a); await fly(s, a, 'p2', ['edge', 'lb'], 1200); s.hl('edge', false); s.hl('lb'); } },
    { text: 'At the origin, a <b>load balancer</b> receives the request and picks one <b>healthy</b> server from many. This spreads the load, and a failed server is simply skipped.',
      async run(s, a) { s.hl('edge', false); s.hl('lb'); s.show('lT'); await fly(s, a, 'p3', ['lb', 'a1'], 1000); s.hl('lb', false); s.hl('a1'); } },
    { text: 'The <b>app server</b> runs the site\'s code. It may read from a cache or a <b>database</b>, then builds the HTML. This is the three-tier design from Lesson 3: client, application server, database.',
      async run(s, a) { s.hl('lb', false); s.hl('a1'); s.show('aT'); await fly(s, a, 'p4', ['a1', 'db'], 900); s.hl('db');
        await fly(s, a, 'p5', ['db', 'a1'], 900); s.hl('db', false); } },
    { text: 'The <b>response</b> travels back the same way. Its first line has a <b>status code</b>: 200 means OK. Codes starting with 3 mean redirect, like 301. Codes starting with 4 mean a client error, like 404 not found. Codes starting with 5 mean a server error. The headers give the content type, set cookies, and say how long it may be cached.',
      async run(s, a) { s.hl('a1', false); await fly(s, a, 'p6', ['a1', 'lb', 'edge', 'br'], 1700); s.hl('br'); s.show('resp'); s.show('code'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'render',
  title: 'Steps 11 and 12: the browser builds and paints the page, and reuses the connection',
  build(s) {
    s.bar('html', 110, 55, 160, 36, 'HTML bytes', '#475569');
    s.bar('dom', 330, 55, 170, 36, 'DOM tree', '#1d4ed8');
    s.bar('css', 110, 115, 160, 36, 'CSS files', '#475569');
    s.bar('cssom', 330, 115, 170, 36, 'CSSOM tree', '#7c3aed');
    s.bar('js', 110, 175, 160, 36, 'JavaScript', '#a16207');
    s.tag('jsT', 370, 175, 'a plain script pauses parsing', 'plain');
    s.link('e1', [190, 55], [245, 55]); s.link('e2', [190, 115], [245, 115]);
    s.bar('rtree', 590, 85, 170, 44, 'Render tree', '#0f766e');
    s.link('e3', [415, 55], [505, 78]); s.link('e4', [415, 115], [505, 92]);
    s.tag('disp', 590, 126, 'visible elements only (no display:none)', 'plain');
    s.tag('xr0', 650, 156, 'More requests, same connection:', 'plain');
    s.tag('xr1', 650, 186, 'GET /style.css', ''); s.tag('xr2', 650, 218, 'GET /app.js', ''); s.tag('xr3', 650, 250, 'GET /logo.png', '');
    const PL = [['st', 'Style', 130], ['lay', 'Layout', 300], ['pnt', 'Paint', 470], ['cmp', 'Composite', 640]];
    PL.forEach(([id, t, x]) => s.bar(id, x, 300, 140, 40, t, K.idle));
    s.link('e5', [200, 300], [230, 300]); s.link('e6', [370, 300], [400, 300]); s.link('e7', [540, 300], [570, 300]);
    s.tag('pipeT', 400, 350, 'layout = size and position of every box · paint = pixels · composite = layers in order', 'plain');
    s.tag('ka', 400, 388, 'HTTP/1.1 keep-alive: reuse the connection · HTTP/2: many requests at once · idle → FIN / ACK close', 'good');
  },
  steps: [
    { text: 'The HTML arrives, and the browser starts <b>parsing</b> it at once, even before all of it has arrived. It turns the tags into a tree of objects called the <b>DOM</b>, the document object model.',
      run(s) { showAll(s, ['html', 'dom', 'e1']); s.hl('dom'); } },
    { text: 'While parsing, it finds links to more files: a style sheet, scripts and images. Each one is <b>another HTTP request</b>, often to the same server. So the browser <b>reuses the open connection</b>, with no new handshake. A preload scanner fetches the important files early.',
      run(s) { s.hl('dom', false); ['xr0', 'xr1', 'xr2', 'xr3'].forEach(n => s.show(n)); } },
    { text: 'CSS becomes a second tree, the <b>CSSOM</b>, with the styles. JavaScript runs too, and it can change the page. A plain script tag, without async or defer, <b>pauses</b> HTML parsing until it is downloaded and run.',
      run(s) { showAll(s, ['css', 'cssom', 'e2', 'js', 'jsT']); s.hl('cssom'); } },
    { text: 'The DOM and the CSSOM are combined into the <b>render tree</b>: only the visible elements, with their styles. Elements with display none are left out.',
      run(s) { s.hl('cssom', false); showAll(s, ['rtree', 'e3', 'e4', 'disp']); s.hl('rtree'); } },
    { text: 'Then <b>layout</b> works out the size and position of every box. <b>Paint</b> turns the boxes into pixels. <b>Compositing</b> draws the layers in the right order. The page appears on screen, and soon it responds to clicks.',
      async run(s, a) { s.hl('rtree', false); showAll(s, ['st', 'lay', 'pnt', 'cmp', 'e5', 'e6', 'e7', 'pipeT']);
        for (const id of ['st', 'lay', 'pnt', 'cmp']) { fillBar(s, id, K.cur); s.hl(id); await s.wait(500, a); s.hl(id, false); fillBar(s, id, K.ok); } } },
    { text: 'Last, the connection. HTTP 1.1 keeps it open by default, called <b>keep-alive</b>, so later requests skip the handshakes. HTTP/2 sends many requests over one connection at the same time. When it has been idle for a while, it is closed with TCP\'s FIN and ACK, from Lesson 26.',
      run(s) { s.show('ka'); } },
  ]
},
];

/* progress row for the overview scene: done = green, current = blue + glow, later = grey */
function prog(s, k) {
  for (let i = 0; i < 7; i++) { fillBar(s, 'p' + i, i < k ? K.ok : i === k ? K.cur : K.idle); s.hl('p' + i, i === k); }
}
