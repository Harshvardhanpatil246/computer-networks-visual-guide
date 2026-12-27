/* Lesson 3: Network Architecture: animated scenes */
const SM = { w: 64, h: 54, iconSize: 24 };
const CLIENTS = [['c1', 130, 60, '💻', 'Laptop'], ['c2', 130, 160, '📱', 'Phone'], ['c3', 130, 260, '🖥️', 'PC'], ['c4', 130, 350, '📱', 'Phone']];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'client-server',
  title: 'Client-Server: request and response',
  build(s) {
    s.node('server', 620, 205, '🗄️', 'SERVER\n(always on)', { w: 110, h: 90, iconSize: 40 });
    CLIENTS.forEach(([id, x, y, ic, lb]) => { s.node(id, x, y, ic, lb, SM); s.link('l' + id, id, 'server'); });
    s.tag('t-server', 620, 80, 'Provides: web pages, videos, emails, data', 'note');
    s.tag('t-client', 330, 395, 'Clients ASK  ·  Server GIVES', 'big');
    s.tag('central', 620, 330, '🔐 Central data, security & control', 'good');
    s.packet('req', 'GET page', '#fbbf24');
    s.packet('res', '📄 page', '#4ade80');
    CLIENTS.forEach(([id]) => { s.packet('q' + id, 'request', '#fbbf24'); s.packet('r' + id, 'response', '#4ade80'); });
  },
  steps: [
    { text: 'A <b>server</b> is a powerful computer that is <b>always on</b> and <b>provides</b> a service: web pages, videos, emails or data.',
      run(s) { s.show('server'); s.show('t-server'); } },
    { text: '<b>Clients</b> are the devices and apps people use: laptop, phone, PC. They <b>ask</b> the server for something.',
      async run(s, a) { s.hide('t-server'); for (const [id] of CLIENTS) { s.show(id); s.show('l' + id); await s.wait(200, a); } } },
    { text: 'The client sends a <b>request</b>. The server processes it and sends back a <b>response</b>. This is the <b>request-response model</b>.',
      async run(s, a) { s.at('req', 'c1'); s.show('req'); await s.move('req', ['c1', 'server'], 1400, a); s.hide('req');
        s.hl('server'); await s.wait(400, a); s.hl('server', false);
        s.at('res', 'server'); s.show('res'); await s.move('res', ['server', 'c1'], 1400, a); s.hide('res'); } },
    { text: 'One server serves <b>many clients</b> at the same time.',
      async run(s, a) {
        await Promise.all(CLIENTS.map(([id]) => { s.at('q' + id, id); s.show('q' + id); return s.move('q' + id, [id, 'server'], 1300, a).then(() => s.hide('q' + id)); }));
        await Promise.all(CLIENTS.map(([id]) => { s.at('r' + id, 'server'); s.show('r' + id); return s.move('r' + id, ['server', id], 1300, a).then(() => s.hide('r' + id)); }));
      } },
    { text: 'Clients talk <b>only to the server</b>, not to each other. Data, security and control are <b>centralised</b> in one place. Examples: YouTube, Gmail, online banking.',
      run(s) { s.show('central'); s.show('t-client'); s.hl('server'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'spof',
  title: 'The weakness: overload and single point of failure',
  build(s) {
    s.node('server', 620, 140, '🗄️', 'Server', { w: 96, h: 76, iconSize: 34 });
    s.node('down', 620, 140, '💥', 'Server DOWN', { w: 96, h: 76, iconSize: 34 });
    s.node('server2', 620, 320, '🗄️', 'Backup server', { w: 96, h: 76, iconSize: 34 });
    CLIENTS.forEach(([id, x, y, ic, lb]) => { s.node(id, x, y, ic, lb, SM); s.link('l' + id, id, 'server'); s.link('m' + id, id, 'server2', { dashed: true }); });
    s.tag('busy', 620, 40, '😰 Overloaded: requests wait in a queue', 'bad');
    s.tag('fail', 380, 395, '❌ Every client fails = SINGLE POINT OF FAILURE', 'bad');
    s.tag('ok', 380, 395, '✅ Backup server keeps the service running', 'good');
    CLIENTS.forEach(([id]) => { s.packet('a' + id, 'req', '#fbbf24'); s.packet('b' + id, 'req', '#fb923c'); s.packet('x' + id, '❌', '#f87171'); });
  },
  steps: [
    { text: 'Normally, one server answers all the clients without trouble.',
      async run(s, a) { s.show('server'); CLIENTS.forEach(([id]) => { s.show(id); s.show('l' + id); });
        await Promise.all(CLIENTS.map(([id]) => { s.at('a' + id, id); s.show('a' + id); return s.move('a' + id, [id, 'server'], 1300, a).then(() => s.hide('a' + id)); })); } },
    { text: 'Too many clients at once, like on exam-results day: the server gets <b>overloaded</b> and everyone has to wait.',
      async run(s, a) {
        await Promise.all(CLIENTS.flatMap(([id], k) => ['a', 'b'].map((p, j) => {
          s.at(p + id, id); s.show(p + id);
          return s.wait((k * 2 + j) * 180, a).then(() => s.move(p + id, [id, [560, 140 - 45 + (k * 2 + j) * 12]], 1200, a));
        })));
        s.show('busy'); } },
    { text: 'Now the server <b>crashes</b>. Every client fails. One part whose failure stops the whole system is called a <b>single point of failure</b>.',
      async run(s, a) { s.hide('busy'); CLIENTS.forEach(([id]) => { s.hide('a' + id); s.hide('b' + id); });
        s.hide('server'); s.show('down');
        await Promise.all(CLIENTS.map(([id]) => { s.at('x' + id, id); s.show('x' + id); return s.move('x' + id, [id, [430, s.p(id)[1] * 0.4 + 84]], 1100, a); }));
        s.show('fail'); } },
    { text: 'Real systems run <b>more than one server</b>, with a <b>load balancer</b> (Lesson 41), so one failure does not stop everything.',
      async run(s, a) { s.hide('fail'); CLIENTS.forEach(([id]) => { s.hide('x' + id); s.hide('l' + id); s.show('m' + id); });
        s.show('server2');
        await Promise.all(CLIENTS.map(([id]) => { s.at('a' + id, id); s.show('a' + id); return s.move('a' + id, [id, 'server2'], 1300, a).then(() => s.hide('a' + id)); }));
        s.show('ok'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tiers',
  title: '3-tier architecture: how most web apps work',
  build(s) {
    s.node('client', 100, 200, '🌐', 'Tier 1: Client\n(browser / app)', { w: 96, h: 76, iconSize: 34 });
    s.node('app', 400, 200, '⚙️', 'Tier 2: Application\nserver (logic)', { w: 96, h: 76, iconSize: 34 });
    s.node('db', 700, 200, '🗃️', 'Tier 3: Database\nserver (data)', { w: 96, h: 76, iconSize: 34 });
    s.link('t1', 'client', 'app'); s.link('t2', 'app', 'db');
    s.tag('ex1', 100, 95, 'e.g. React login page', 'plain');
    s.tag('ex2', 400, 95, 'e.g. Spring Boot / Node.js', 'plain');
    s.tag('ex3', 700, 95, 'e.g. MySQL', 'plain');
    s.tag('never', 400, 345, '🚫 The client never talks to the database directly', 'note');
    s.tag('two', 400, 390, '2-tier: client ↔ database  ·  3-tier: client ↔ app server ↔ database', 'big');
    s.packet('p1', 'login', '#fbbf24');
    s.packet('p2', 'find user', '#a78bfa');
    s.packet('p3', 'user row', '#38bdf8');
    s.packet('p4', '✅ welcome', '#4ade80');
  },
  steps: [
    { text: '<b>Tier 1: Client.</b> What the user sees, for example the login page in your browser or app.',
      run(s) { s.show('client'); s.show('ex1'); } },
    { text: '<b>Tier 2: Application server.</b> Runs the <b>business logic</b>: it checks rules, like "is this password correct?"',
      run(s) { s.show('app'); s.show('t1'); s.show('ex2'); } },
    { text: '<b>Tier 3: Database server.</b> Stores the data: users, orders, balances.',
      run(s) { s.show('db'); s.show('t2'); s.show('ex3'); } },
    { text: 'You log in. The request goes <b>client to application server to database</b>, and the answer comes back the same way.',
      async run(s, a) {
        s.at('p1', 'client'); s.show('p1'); await s.move('p1', ['client', 'app'], 1200, a); s.hide('p1');
        s.at('p2', 'app'); s.show('p2'); await s.move('p2', ['app', 'db'], 1200, a); s.hide('p2');
        s.at('p3', 'db'); s.show('p3'); await s.move('p3', ['db', 'app'], 1200, a); s.hide('p3');
        s.at('p4', 'app'); s.show('p4'); await s.move('p4', ['app', 'client'], 1200, a); } },
    { text: 'The client <b>never talks to the database directly</b>. That is safer and easier to scale. In <b>2-tier</b>, the client talks to the database directly; in <b>3-tier</b>, an application server sits in between.',
      run(s) { s.show('never'); s.show('two'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'p2p',
  title: 'Peer-to-Peer: every computer is equal',
  build(s) {
    const P = [['p1', 220, 95, 'Peer 1'], ['p2', 580, 95, 'Peer 2'], ['p3', 580, 300, 'Peer 3'], ['p4', 220, 300, 'Peer 4']];
    P.forEach(([id, x, y, lb]) => s.node(id, x, y, '💻', lb, { w: 80, h: 62, iconSize: 28 }));
    [['p1', 'p2'], ['p2', 'p3'], ['p3', 'p4'], ['p4', 'p1'], ['p1', 'p3'], ['p2', 'p4']].forEach(([a, b]) => s.link(a + b, a, b));
    s.tag('noserver', 400, 200, '🚫 No central server', 'bad');
    s.tag('r1', 400, 40, 'Peer 1 = client · Peer 2 = server', 'note');
    s.tag('r2', 400, 40, 'Now Peer 2 = client · Peer 3 = server', 'note');
    s.tag('off', 220, 390, '📴 Peer 4 offline', 'bad');
    s.tag('still', 560, 390, '✅ Others continue', 'good');
    s.packet('song', '🎵 song', '#4ade80');
    s.packet('notes', '📄 notes', '#38bdf8');
    s.packet('pic', '🖼️ photo', '#f472b6');
  },
  steps: [
    { text: '<b>Peer-to-peer:</b> there is <b>no central server</b>. Every computer is a <b>peer</b>, an equal member.',
      run(s) { ['p1', 'p2', 'p3', 'p4', 'noserver'].forEach(n => s.show(n)); } },
    { text: 'Peers connect <b>directly</b> to each other.',
      async run(s, a) { s.hide('noserver'); for (const l of ['p1p2', 'p2p3', 'p3p4', 'p4p1', 'p1p3', 'p2p4']) { s.show(l); await s.wait(150, a); } } },
    { text: 'Peer 1 asks Peer 2 for a song. Here Peer 1 acts as the <b>client</b> and Peer 2 acts as the <b>server</b>.',
      async run(s, a) { s.show('r1'); s.at('song', 'p2'); s.show('song'); await s.move('song', ['p2', 'p1'], 1400, a); s.hide('song'); } },
    { text: 'Now Peer 2 asks Peer 3 for notes. Peer 2 is now the client. <b>Every peer can be both client and server.</b>',
      async run(s, a) { s.hide('r1'); s.show('r2'); s.at('notes', 'p3'); s.show('notes'); await s.move('notes', ['p3', 'p2'], 1400, a); s.hide('notes'); } },
    { text: 'Peer 4 goes offline, but the others continue: <b>no single point of failure</b>. The downside: no central control, security check or backup.',
      async run(s, a) { s.hide('r2'); s.hide('p4'); ['p3p4', 'p4p1', 'p2p4'].forEach(l => s.hide(l)); s.show('off');
        s.at('pic', 'p3'); s.show('pic'); await s.move('pic', ['p3', 'p1'], 1500, a); s.hide('pic'); s.show('still'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bittorrent',
  title: 'P2P file sharing (how BitTorrent works)',
  build(s) {
    s.node('A', 150, 95, '💻', 'Peer A', SM); s.node('B', 400, 70, '💻', 'Peer B', SM); s.node('C', 650, 95, '💻', 'Peer C', SM);
    s.node('N', 400, 280, '💻', 'New peer', { w: 76, h: 60, iconSize: 26 });
    s.node('M', 680, 330, '💻', 'Another newcomer', SM);
    s.tag('hA', 150, 165, 'has pieces 1, 2', 'plain'); s.tag('hB', 400, 140, 'has piece 3', 'plain'); s.tag('hC', 650, 165, 'has piece 4', 'plain');
    s.link('nA', 'N', 'A'); s.link('nB', 'N', 'B'); s.link('nC', 'N', 'C'); s.link('nM', 'N', 'M');
    s.tag('file', 400, 395, '📦 One big file = pieces 1 · 2 · 3 · 4', 'note');
    s.tag('hasAll', 400, 350, '✅ Has all pieces: 1 2 3 4', 'good');
    s.tag('legal', 400, 395, 'P2P itself is legal; sharing copyrighted content without permission is not', 'plain');
    s.packet('k1', '1', '#38bdf8'); s.packet('k2', '2', '#a78bfa'); s.packet('k3', '3', '#fbbf24'); s.packet('k4', '4', '#4ade80');
    s.packet('m1', '2', '#a78bfa');
  },
  steps: [
    { text: 'A big file is split into <b>pieces</b>. Different peers hold different pieces.',
      run(s) { ['A', 'B', 'C', 'hA', 'hB', 'hC', 'file'].forEach(n => s.show(n)); } },
    { text: 'A <b>new peer</b> joins and wants the whole file.',
      run(s) { s.show('N'); ['nA', 'nB', 'nC'].forEach(l => s.show(l)); } },
    { text: 'It downloads <b>different pieces from different peers at the same time</b>, so the download is fast.',
      async run(s, a) { s.hide('file');
        const plan = [['k1', 'A'], ['k2', 'A'], ['k3', 'B'], ['k4', 'C']];
        await Promise.all(plan.map(([k, from], i) => { s.at(k, from); s.show(k);
          return s.wait(i * 250, a).then(() => s.move(k, [from, [350 + i * 33, 235]], 1500, a)); }));
        s.show('hasAll'); } },
    { text: 'Now the new peer also <b>uploads</b> pieces to the next newcomer. <b>More peers means more uploaders</b>, so P2P sharing scales well.',
      async run(s, a) { s.show('M'); s.show('nM'); s.at('m1', 'N'); s.show('m1'); await s.move('m1', ['N', 'M'], 1500, a); } },
    { text: 'This is how <b>BitTorrent</b> works. Remember: P2P itself is legal. Sharing copyrighted content without permission is not.',
      run(s) { s.hide('hasAll'); s.show('legal'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hybrid',
  title: 'Hybrid: a server to find peers, data flows peer to peer',
  build(s) {
    s.node('tracker', 400, 85, '🗂️', '', { w: 90, h: 66, iconSize: 30 });
    s.tag('trk', 400, 30, 'Tracker / index server', 'note');
    s.node('p1', 140, 300, '💻', 'Peer 1 (you)', SM);
    s.node('p2', 400, 320, '💻', 'Peer 2', SM);
    s.node('p3', 660, 300, '💻', 'Peer 3', SM);
    s.link('t1', 'p1', 'tracker', { dashed: true }); s.link('t2', 'p2', 'tracker', { dashed: true }); s.link('t3', 'p3', 'tracker', { dashed: true });
    s.link('d13', 'p1', 'p3');
    s.packet('ask', 'who has it?', '#fbbf24');
    s.packet('ans', 'Peer 3 has it', '#38bdf8');
    ['f1', 'f2', 'f3'].forEach(f => s.packet(f, '📦', '#4ade80'));
    s.tag('direct', 400, 250, 'Data flows directly between peers', 'good');
    s.tag('ex', 400, 395, 'Examples: BitTorrent with a tracker · WebRTC video calls', 'big');
  },
  steps: [
    { text: 'In a <b>hybrid</b> design, a central server only helps peers <b>find each other</b>. Here Peer 1 asks the tracker who has the file.',
      async run(s, a) { ['tracker', 'trk', 'p1', 'p2', 'p3', 't1', 't2', 't3'].forEach(n => s.show(n));
        s.at('ask', 'p1'); s.show('ask'); await s.move('ask', ['p1', 'tracker'], 1300, a); s.hide('ask');
        s.at('ans', 'tracker'); s.show('ans'); await s.move('ans', ['tracker', 'p1'], 1300, a); s.hide('ans'); } },
    { text: 'The actual data then flows <b>directly from peer to peer</b>, not through the server.',
      async run(s, a) { s.show('d13'); s.show('direct');
        await Promise.all(['f1', 'f2', 'f3'].map((f, i) => { s.at(f, 'p3'); s.show(f); return s.wait(i * 400, a).then(() => s.move(f, ['p3', 'p1'], 1500, a)).then(() => s.hide(f)); })); } },
    { text: 'Examples: <b>BitTorrent</b> with a tracker, and <b>WebRTC</b> video calls, where a server helps two browsers find each other and then audio and video can flow directly.',
      run(s) { s.show('ex'); } },
  ]
},

];
