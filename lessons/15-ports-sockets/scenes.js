/* Lesson 15: Ports and Sockets: animated scenes
 * All IP addresses are examples. 203.0.113.x is a documentation range (RFC 5737); 192.168.1.x is a private home range.
 * Port ranges: IANA registry (System 0-1023, User 1024-49151, Dynamic/Private 49152-65535).
 * Ephemeral defaults: Windows Vista and later 49152-65535 (Microsoft KB 929851); Linux 32768-60999 (kernel ip-sysctl docs).
 */
const SM = { w: 80, h: 60, iconSize: 28 };          // small node

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'doors',
  title: 'One computer, many apps: the port number picks the app',
  build(s) {
    s.area('srv', 470, 200, 420, 290, '🗄️ Server · IP 203.0.113.10', '');
    s.node('cli', 75, 200, '💻', 'Client', SM);
    const D = [['22', 'SSH server (remote login)'], ['80', 'Web server (HTTP)'], ['443', 'Web server (HTTPS)'], ['5432', 'PostgreSQL database']];
    D.forEach(([p, app], i) => {
      const y = 112 + i * 56;
      s.bar('d' + p, 345, y, 120, 38, '🚪 Port ' + p, '#1d4ed8');
      s.tag('a' + p, 545, y, app, 'note');
    });
    s.tag('ipT', 470, 30, 'IP address → finds the computer · Port → finds the app', 'good');
    s.packet('p443', 'dst port 443', '#38bdf8');
    s.packet('p22', 'dst port 22', '#a78bfa');
    s.tag('bits', 400, 375, '16 bits → 0 to 65535 · in the TCP / UDP header', 'big');
    s.tag('tu', 400, 375, 'TCP port 53 ≠ UDP port 53: two separate sets of 65,536 ports', 'note');
  },
  steps: [
    { text: 'Quick recap from Lesson 5. The <b>IP address</b> finds the <b>computer</b>, like the address of a building. The <b>port number</b> finds the <b>application</b> inside it, like a flat number.',
      run(s) { ['srv', 'cli', 'ipT'].forEach(n => s.show(n)); } },
    { text: 'One server runs many programs at once. Each server program <b>listens</b> on its own port: remote login on 22, the website on 80 and 443, the database on 5432.',
      run(s) { ['22', '80', '443', '5432'].forEach(p => { s.show('d' + p); s.show('a' + p); }); } },
    { text: 'A packet arrives for this IP address. Its header says <b>destination port 443</b>, so the operating system hands it to the HTTPS web server, and not to the database.',
      async run(s, a) { s.at('p443', 'cli'); s.show('p443'); await s.move('p443', ['cli', [230, 200], [230, 224], 'd443'], 1800, a); s.hl('d443'); } },
    { text: 'Another packet says <b>destination port 22</b>. Same computer, same IP address, but now the remote login program gets it.',
      async run(s, a) { s.hide('p443'); s.hl('d443', false); s.at('p22', 'cli'); s.show('p22');
        await s.move('p22', ['cli', [230, 200], [230, 112], 'd22'], 1800, a); s.hl('d22'); } },
    { text: 'A port number is <b>16 bits</b>, so it goes from <b>0 to 65535</b>. It is written in the <b>TCP or UDP header</b>, so ports belong to the <b>transport layer</b>.',
      run(s) { s.hide('p443'); s.hide('p22'); s.hl('d22', false); s.hide('tu'); s.show('bits'); } },
    { text: 'TCP and UDP keep <b>separate</b> port numbers. TCP port 53 and UDP port 53 are two different doors. That is why we always say the protocol with the port.',
      run(s) { s.hide('bits'); s.show('tu'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ranges',
  title: 'Three port ranges: well-known, registered, dynamic (ephemeral)',
  build(s) {
    s.tag('tot', 400, 40, '16 bits → 65,536 port numbers (0 to 65535)', 'big');
    s.bar('all', 400, 110, 740, 44, '0  ………………………………  65535', '#334155');
    const C = [
      ['w', 140, 220, '0 – 1023', '#b91c1c', 'Well-known (System)', ['22 SSH · 53 DNS · 80 HTTP', '443 HTTPS · 25 SMTP', 'Linux: root needed to bind']],
      ['r', 400, 270, '1024 – 49151', '#1d4ed8', 'Registered (User)', ['3306 MySQL · 5432 PostgreSQL', '6379 Redis · 27017 MongoDB', '8080 · 3000 · 5173 (dev)']],
      ['d', 660, 240, '49152 – 65535', '#047857', 'Dynamic / Ephemeral', ['Never assigned to a service', 'OS lends them to clients', 'for one connection, then frees']],
    ];
    C.forEach(([k, x, w, lab, col, title, ex]) => {
      s.bar('b' + k, x, 110, w, 44, lab, col);
      s.tag('t' + k, x, 165, title, 'title');
      ex.forEach((e, i) => s.tag(k + i, x, 205 + i * 36, e, i === 2 ? 'plain' : 'note'));
    });
    s.tag('os', 400, 335, 'Windows (Vista and later): 49152–65535  ·  Linux default: 32768–60999', 'good');
    s.tag('scale', 400, 375, 'Not to scale: the well-known range is only 1,024 numbers', 'plain');
  },
  steps: [
    { text: 'There are 65,536 port numbers. The <b>IANA</b>, the body that manages port numbers, divides them into <b>three ranges</b>.',
      run(s) { s.show('tot'); s.show('all'); } },
    { text: '<b>Well-known ports</b>, 0 to 1023, also called system ports. Standard services use them: SSH on 22, DNS on 53, HTTP on 80, HTTPS on 443. On Linux, a program needs root rights to use them.',
      run(s) { s.hide('all'); ['bw', 'tw', 'w0', 'w1', 'w2', 'scale'].forEach(n => s.show(n)); } },
    { text: '<b>Registered ports</b>, 1024 to 49151, also called user ports. Software companies register them for their products. Databases live here: MySQL 3306, PostgreSQL 5432, Redis 6379, MongoDB 27017.',
      run(s) { ['br', 'tr', 'r0', 'r1', 'r2'].forEach(n => s.show(n)); } },
    { text: '<b>Dynamic or ephemeral ports</b>, 49152 to 65535. They are never given to a service. The operating system lends one to a <b>client</b> for a single connection, then takes it back.',
      run(s) { ['bd', 'td', 'd0', 'd1', 'd2'].forEach(n => s.show(n)); } },
    { text: 'In practice, operating systems choose their own ephemeral range. Windows uses the official one. Linux, by default, uses 32768 to 60999. So just say: the client gets a <b>random, temporary, high port</b>.',
      run(s) { s.show('os'); s.hl('os'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ephemeral',
  title: 'A socket = IP address + port: the client gets a random ephemeral port',
  build(s) {
    s.node('lap', 110, 150, '💻', 'Your laptop (browser)\n192.168.1.10', SM);
    s.node('srv', 690, 150, '🗄️', 'Web server\n203.0.113.10', SM);
    s.link('k', 'lap', 'srv', { dashed: true });
    s.tag('lis', 690, 70, 'Listening on port 443', 'good');
    s.tag('eph', 110, 70, 'OS picks port 52814', 'note');
    s.packet('req', '52814 → 443', '#38bdf8');
    s.packet('rep', '443 → 52814', '#4ade80');
    s.tag('cs', 210, 270, 'Client socket: 192.168.1.10 : 52814 (TCP)', 'note');
    s.tag('ss', 590, 310, 'Server socket: 203.0.113.10 : 443 (TCP)', 'good');
    s.tag('def', 400, 360, 'Socket = IP address + port number (+ protocol)', 'big');
    s.tag('pair', 400, 398, 'Two sockets, one at each end = one connection', 'plain');
  },
  steps: [
    { text: 'You open a website. The web server is <b>listening on port 443</b>. This port is fixed and well known, so every browser knows where to knock.',
      run(s) { ['lap', 'srv', 'k', 'lis'].forEach(n => s.show(n)); } },
    { text: 'Your browser also needs a port, as a <b>return address</b> for the replies. You never choose it. The operating system picks a free <b>ephemeral port</b>, for example 52814.',
      run(s) { s.show('eph'); s.hl('eph'); } },
    { text: 'The request leaves with <b>source port 52814</b> and <b>destination port 443</b>.',
      async run(s, a) { s.hl('eph', false); s.at('req', 'lap'); s.show('req'); await s.move('req', ['lap', 'srv'], 1700, a); s.hide('req'); } },
    { text: 'The reply comes back with the ports <b>swapped</b>: from 443, to 52814. That is how the reply reaches the right browser tab.',
      async run(s, a) { s.hide('req'); s.at('rep', 'srv'); s.show('rep'); await s.move('rep', ['srv', 'lap'], 1700, a); s.hide('rep'); } },
    { text: 'Each end of this conversation is a <b>socket</b>: an IP address plus a port number, plus the protocol, here TCP. A <b>port</b> is just a number. A <b>socket</b> is a real endpoint that a program uses to send and receive.',
      run(s) { s.hide('rep'); ['cs', 'ss', 'def'].forEach(n => s.show(n)); } },
    { text: 'The two sockets together make <b>one connection</b>. When you close the tab, the connection ends and port 52814 goes back to the free pool.',
      run(s) { s.show('pair'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tuple',
  title: 'One server port, thousands of clients: every connection has a different 4-tuple',
  build(s) {
    const C = [['t1', 70, '🌐', 'Laptop tab 1'], ['t2', 160, '🌐', 'Laptop tab 2'], ['t3', 250, '📱', 'Phone']];
    C.forEach(([id, y, ic, lb], i) => {
      s.node(id, 80, y, ic, lb, { w: 70, h: 50, iconSize: 24 });
      s.link('a' + id, id, [560, y]); s.link('b' + id, [560, y], [660, 160]);
      s.tag('c' + id, 560, y, '🔌 socket ' + (i + 1), 'good');
    });
    s.node('srv', 700, 160, '🗄️', 'Web server\n203.0.113.10', SM);
    s.tag('lis', 680, 38, 'Listening socket: port 443', 'good');
    s.packet('q1', '52814 → 443', '#38bdf8');
    s.packet('q2', '52815 → 443', '#38bdf8');
    s.packet('q3', '61002 → 443', '#fbbf24');
    s.tag('hd', 400, 292, 'Source IP : port   →   Destination IP : port', 'plain');
    s.tag('r1', 400, 324, '① 192.168.1.10 : 52814   →   203.0.113.10 : 443', 'note');
    s.tag('r2', 400, 358, '② 192.168.1.10 : 52815   →   203.0.113.10 : 443', 'note');
    s.tag('r3', 400, 392, '③ 192.168.1.11 : 61002   →   203.0.113.10 : 443', 'note');
  },
  steps: [
    { text: 'A big question: the server has only <b>one port</b>, 443. How can it talk to thousands of users at the same time? Here, two tabs on your laptop and one phone all open the same site.',
      run(s) { ['t1', 't2', 't3', 'srv', 'lis'].forEach(n => s.show(n)); } },
    { text: 'Tab 1 connects. Its operating system picks port 52814. The connection is named by four values: <b>source IP, source port, destination IP, destination port</b>. This is the <b>4-tuple</b>.',
      async run(s, a) { ['at1', 'bt1', 'hd'].forEach(n => s.show(n)); s.at('q1', 't1'); s.show('q1'); await s.move('q1', ['t1', [560, 70], 'srv'], 1600, a); s.hide('q1'); s.show('r1'); s.hl('r1'); } },
    { text: 'Tab 2 is on the <b>same laptop</b>, so the same IP, same server, same port 443. Only one value differs: the source port, 52815. That is enough to make it a <b>different connection</b>.',
      async run(s, a) { s.hide('q1'); s.hl('r1', false); ['at2', 'bt2'].forEach(n => s.show(n)); s.at('q2', 't2'); s.show('q2'); await s.move('q2', ['t2', [560, 160], 'srv'], 1600, a); s.hide('q2'); s.show('r2'); s.hl('r2'); } },
    { text: 'The phone has a <b>different IP address</b>, so its 4-tuple is different too, even if it picks a similar port.',
      async run(s, a) { s.hide('q2'); s.hl('r2', false); ['at3', 'bt3'].forEach(n => s.show(n)); s.at('q3', 't3'); s.show('q3'); await s.move('q3', ['t3', [560, 250], 'srv'], 1600, a); s.hide('q3'); s.show('r3'); s.hl('r3'); } },
    { text: 'For every new client, the server makes a <b>new connected socket</b>. The <b>listening socket</b> on 443 only welcomes new clients and keeps waiting for more.',
      run(s) { s.hide('q3'); s.hl('r3', false); ['ct1', 'ct2', 'ct3'].forEach(n => s.show(n)); s.hl('lis'); } },
    { text: 'So all three share port 443, but every <b>4-tuple is unique</b>. The operating system uses it to hand each packet to the right socket. Add the protocol, and it is called the <b>5-tuple</b>.',
      run(s) { s.hl('lis', false); s.setText('hd', '4-tuple + protocol (TCP) = 5-tuple · every row is unique'); s.hl('hd'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'api',
  title: 'The socket API: server and client calls, step by step',
  build(s) {
    s.tag('sT', 140, 40, '🗄️ Server', 'title');
    s.tag('cT', 660, 40, '💻 Client', 'title');
    const SV = [['s1', 90, '1. socket()'], ['s2', 145, '2. bind(IP, port)'], ['s3', 200, '3. listen()'], ['s4', 255, '4. accept()'], ['s5', 310, '5. recv() / send()'], ['s6', 365, '6. close()']];
    SV.forEach(([id, y, lab]) => s.bar(id, 140, y, 180, 40, lab, '#1d4ed8'));
    const CL = [['c1', 90, '1. socket()'], ['c2', 255, '2. connect(IP, port)'], ['c3', 310, '3. send() / recv()'], ['c4', 365, '4. close()']];
    CL.forEach(([id, y, lab]) => s.bar(id, 660, y, 180, 40, lab, '#047857'));
    s.tag('info', 400, 145, 'bind → 127.0.0.1 : 5000', 'note');
    s.tag('wait', 400, 200, '👂 Listening socket waits…', 'good');
    s.packet('con', 'connect → port 5000', '#fbbf24');
    s.packet('hi', 'hi', '#38bdf8');
    s.packet('re', 'Hello, hi', '#4ade80');
    s.tag('new', 400, 282, 'accept() returns a NEW connected socket', 'good');
    s.tag('cn', 400, 400, 'Client: no bind needed · the OS picks an ephemeral port', 'plain');
  },
  steps: [
    { text: 'Programs use ports through the <b>socket API</b>, a set of functions given by the operating system. The server first <b>creates a socket</b>, then <b>binds</b> it to an IP address and a port, here 5000.',
      run(s) { ['sT', 'cT', 's1', 's2', 's3', 's4', 's5', 's6', 'c1', 'c2', 'c3', 'c4', 'info'].forEach(n => s.show(n)); s.hl('s1'); s.hl('s2'); } },
    { text: 'Then it calls <b>listen</b>. Now it is a <b>listening socket</b>: it sends no data, it only waits for clients to connect.',
      run(s) { s.hl('s1', false); s.hl('s2', false); s.hl('s3'); s.show('wait'); } },
    { text: 'The client creates its own socket and calls <b>connect</b> with the server\'s IP address and port. The client does not bind. The operating system gives it an ephemeral port. For TCP, the three-way handshake happens here, in Lesson 26.',
      async run(s, a) { s.hl('s3', false); s.hl('c1'); s.hl('c2'); s.show('cn');
        s.at('con', 'c2'); s.show('con'); await s.move('con', ['c2', 's4'], 1700, a); s.hide('con'); } },
    { text: 'The server calls <b>accept</b>. It returns a <b>brand new connected socket</b> just for this client. The listening socket goes straight back to waiting for the next client.',
      run(s) { s.hide('con'); s.hl('c1', false); s.hl('c2', false); s.hl('s4'); s.show('new'); } },
    { text: 'Now both sides <b>send and receive</b> data through their connected sockets. The client sends hi, and the server replies.',
      async run(s, a) { s.hl('s4', false); s.hl('s5'); s.hl('c3');
        s.at('hi', 'c3'); s.show('hi'); await s.move('hi', ['c3', 's5'], 1300, a); s.hide('hi');
        s.at('re', 's5'); s.show('re'); await s.move('re', ['s5', 'c3'], 1300, a); s.hide('re'); } },
    { text: 'Finally, both sides <b>close</b> the connected socket. A real server keeps its listening socket open, so new clients can still connect.',
      run(s) { s.hide('hi'); s.hide('re'); s.hl('s5', false); s.hl('c3', false); s.hl('s6'); s.hl('c4'); s.hl('wait'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'inuse',
  title: '"Address already in use": two programs cannot listen on the same port',
  build(s) {
    s.area('lap', 400, 180, 560, 270, '💻 Your laptop', '');
    s.bar('p3000', 500, 120, 130, 40, '🚪 Port 3000', '#1d4ed8');
    s.bar('p3001', 500, 230, 130, 40, '🚪 Port 3001', '#1d4ed8');
    s.node('app1', 230, 120, '⚛️', 'Old dev server\n(still running)', { w: 70, h: 50, iconSize: 24 });
    s.node('app2', 230, 230, '🆕', 'New dev server', { w: 70, h: 50, iconSize: 24 });
    s.link('k1', 'app1', [435, 120]); s.link('k2', 'app2', [435, 230]);
    s.tag('err', 400, 345, '✖ EADDRINUSE: address already in use :::3000', 'bad');
    s.tag('win', 400, 380, 'Windows / Python: WinError 10048 "Only one usage of each socket address…"', 'plain');
    s.tag('f1', 400, 345, 'Windows: netstat -ano | findstr :3000  → PID 44204', 'note');
    s.tag('f2', 400, 380, 'Linux / macOS: lsof -i :3000   ·   Linux: ss -ltnp', 'note');
    s.tag('ok', 625, 230, '✔ works', 'good');
    s.tag('kill', 400, 345, 'Fix: stop the old process (taskkill /PID 44204 /F · kill 44204)', 'good');
    s.tag('alt', 400, 380, '… or use another port: PORT=3001', 'good');
  },
  steps: [
    { text: 'Your React development server is running. It asked the operating system for <b>port 3000</b>, and got it. Now it is listening there.',
      run(s) { ['lap', 'p3000', 'app1', 'k1'].forEach(n => s.show(n)); s.hl('p3000'); } },
    { text: 'You forget about it and start the server again in a new terminal. The new program asks for the <b>same port, 3000</b>.',
      async run(s, a) { s.hl('p3000', false); s.at('app2', [230, 230]); s.show('app2'); await s.move('app2', [[230, 230], [370, 140]], 1400, a); } },
    { text: 'The operating system <b>refuses</b>. Only one program can listen on the same IP address, port and protocol. You get the famous error: <b>address already in use</b>.',
      run(s) { s.at('app2', [370, 140]); s.show('err'); s.show('win'); s.hl('err'); } },
    { text: 'Find out who holds the port. On Windows, the netstat command shows the <b>process ID</b> next to the port. On Linux or a Mac, use lsof, or the ss command.',
      async run(s, a) { s.hl('err', false); ['err', 'win'].forEach(n => s.hide(n)); s.show('f1'); s.show('f2'); s.hl('app1'); s.at('app2', [370, 140]); } },
    { text: 'Then fix it: <b>stop the old process</b> using its process ID, or start the new one on <b>another port</b>, like 3001. Some tools, like Vite, try the next free port by themselves.',
      async run(s, a) { s.hl('app1', false); ['f1', 'f2'].forEach(n => s.hide(n)); s.show('kill'); s.show('alt'); s.show('p3001');
        await s.move('app2', [[370, 140], [300, 230], [230, 230]], 1200, a); s.show('k2'); s.show('ok'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bindaddr',
  title: 'Bind to 127.0.0.1 (only this computer) or 0.0.0.0 (all interfaces)',
  build(s) {
    s.area('lap', 330, 205, 460, 290, '💻 Your laptop', '');
    s.node('app', 330, 130, '⚙️', '', SM); s.tag('appL', 222, 130, 'Your server app', 'plain');
    s.node('br', 190, 290, '🌐', 'Browser on laptop', { w: 64, h: 48, iconSize: 22 });
    s.bar('lo', 300, 232, 160, 36, '127.0.0.1 loopback', '#6d28d9');
    s.bar('wf', 470, 232, 150, 36, 'Wi-Fi 192.168.1.10', '#0e7490');
    s.link('kb', 'br', [222, 240]); s.link('kl', [300, 214], 'app'); s.link('kw', [470, 214], 'app', { dashed: true });
    s.node('ph', 710, 232, '📱', 'Phone on\nsame Wi-Fi', { w: 64, h: 48, iconSize: 22 });
    s.link('kp', 'ph', [545, 232], { dashed: true });
    s.bar('fw', 605, 232, 22, 120, '', '#b91c1c');
    s.packet('pb', 'to 127.0.0.1 : 5000', '#38bdf8');
    s.packet('pp', 'to 192.168.1.10 : 5000', '#fbbf24');
    s.tag('okb', 145, 240, '✔', 'good');
    s.tag('nop', 710, 160, '✖ refused', 'bad');
    s.tag('okp', 710, 160, '✔ works', 'good');
    s.tag('bind', 400, 385, 'bind 127.0.0.1 : 5000  →  only this computer', 'big');
    s.tag('fwT', 400, 30, '🧱 Firewall / cloud security group: allow only the ports you need', 'note');
    s.tag('rule', 400, 385, 'Dev: 127.0.0.1 (only you) · Share / production: 0.0.0.0 + firewall', 'good');
  },
  steps: [
    { text: '<b>localhost</b>, or 127.0.0.1, is the <b>loopback</b> address: the computer talking to itself. Your app binds to 127.0.0.1, port 5000. The browser on the same laptop connects. It works.',
      async run(s, a) { ['lap', 'app', 'appL', 'br', 'lo', 'wf', 'kb', 'kl', 'ph', 'bind'].forEach(n => s.show(n));
        s.at('pb', 'br'); s.show('pb'); await s.move('pb', ['br', 'lo', 'app'], 1500, a); s.hide('pb'); s.show('okb'); } },
    { text: 'Now your phone on the same Wi-Fi tries the laptop\'s Wi-Fi address, port 5000. It is <b>refused</b>, because the app listens only on the loopback address, not on the Wi-Fi card.',
      async run(s, a) { s.hide('pb'); s.show('kp'); s.at('pp', 'ph'); s.show('pp'); await s.move('pp', ['ph', 'wf'], 1400, a); s.hide('pp'); s.show('nop'); } },
    { text: 'Bind to 0.0.0.0 instead. It means <b>all IPv4 interfaces</b> of this computer. Now the app also listens on the Wi-Fi address, and the phone gets in.',
      async run(s, a) { s.hide('pp'); s.hide('nop'); s.setText('bind', 'bind 0.0.0.0 : 5000  →  all interfaces'); s.show('kw');
        s.at('pp', 'ph'); s.show('pp'); await s.move('pp', ['ph', 'wf', 'app'], 1600, a); s.hide('pp'); s.show('okp'); } },
    { text: 'But now anyone who can reach this computer can try that port. A <b>firewall</b>, or a <b>security group</b> in the cloud, decides which ports are allowed in. Open only the ports you really need.',
      run(s) { s.hide('pp'); s.hide('okp'); s.show('fw'); s.show('fwT'); s.setText('bind', 'bind 0.0.0.0 : 5000  →  all interfaces'); s.show('kw'); } },
    { text: 'Rule of thumb: during development, bind to 127.0.0.1. To share with other devices or in production, bind to 0.0.0.0 and protect it with a firewall. Databases like PostgreSQL and Redis listen only on localhost by default, for safety.',
      run(s) { s.hide('bind'); s.show('rule'); } },
  ]
},

];
