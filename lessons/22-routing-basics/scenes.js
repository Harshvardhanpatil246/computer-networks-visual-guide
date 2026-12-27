/* Lesson 22: Routing basics, static vs dynamic routing: animated scenes
 * Router icon 📡 (same as Lesson 16). IP addresses are private / documentation examples
 * (203.0.113.x is a documentation range; 8.8.8.8 is a well-known public DNS server).
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
const ROW_BASE = '#1e293b', ROW_YES = '#166534', ROW_NO = '#7f1d1d', ROW_MAYBE = '#854d0e';
function rowC(s, k, c) { s.items['r' + k].g.querySelector('rect').style.fill = c; }
function linkDown(s, id, on) { const g = s.items[id].g; g.style.stroke = on ? '#ef4444' : ''; g.style.opacity = on ? '0.55' : ''; }

/* ---- Shared picture 1: Router 1, its routing table, and its 4 exits ---- */
const COLS = [170, 350, 520, 650];
const ROWS = [
  ['192.168.1.0/24', 'Directly connected', 'eth0', '0'],
  ['10.0.0.0/8', '172.16.0.2 (Router 2)', 'eth1', '2'],
  ['10.1.0.0/16', '172.16.1.2 (Router 3)', 'eth2', '1'],
  ['0.0.0.0/0 (default)', '203.0.113.1 (ISP)', 'eth3', '1'],
];
const TABLE_IDS = ['th', 'h0', 'h1', 'h2', 'h3'];
ROWS.forEach((r, k) => { TABLE_IDS.push('r' + k); r.forEach((_, i) => TABLE_IDS.push('c' + k + i)); });
const NET_IDS = ['rt', 'lan', 'nb2', 'nb3', 'isp', 'e0', 'e1', 'e2', 'e3'];
const EXIT = ['lan', 'nb2', 'nb3', 'isp'];
function buildTable(s) {
  s.bar('th', 400, 38, 640, 26, '', '#312e81');
  ['Destination', 'Next hop', 'Interface', 'Metric'].forEach((t, i) => s.tag('h' + i, COLS[i], 38, t, 'title'));
  ROWS.forEach((r, k) => {
    const y = 70 + 30 * k;
    s.bar('r' + k, 400, y, 640, 26, '', ROW_BASE);
    r.forEach((c, i) => { s.tag('c' + k + i, COLS[i], y, c, 'plain'); s.items['c' + k + i].g.querySelector('text').style.fill = '#e2e8f0'; });
  });
  s.node('rt', 400, 235, '📡', 'Router 1', SM);
  s.node('lan', 130, 345, '🖥️', 'Office LAN (eth0)', SM);
  s.node('nb2', 320, 345, '📡', 'Router 2 (eth1)', SM);
  s.node('nb3', 490, 345, '📡', 'Router 3 (eth2)', SM);
  s.node('isp', 670, 345, '☁️', 'ISP, internet (eth3)', SM);
  EXIT.forEach((n, i) => s.link('e' + i, 'rt', n));
  s.tag('lk1', 215, 205, '', 'note');
  s.tag('lk2', 610, 205, '', 'plain');
  s.tag('lk3', 610, 240, '', 'good');
}
function tableReady(s) { showAll(s, TABLE_IDS.concat(NET_IDS)); }

/* ---- Shared picture 2: office → branch with a backup path ---- */
const NET2 = ['pa', 'r1', 'r2', 'r3', 'sv', 'lpa', 'l12', 'l13', 'l32', 'l2s', 'brn'];
function buildNet(s, tableTitle) {
  s.node('pa', 70, 230, '💻', 'Office PC', SM);
  s.node('r1', 230, 230, '📡', 'Router 1', SM);
  s.node('r2', 570, 230, '📡', 'Router 2', SM);
  s.node('r3', 400, 340, '📡', 'Router 3', SM);
  s.node('sv', 730, 230, '🗄️', 'Branch server', SM);
  s.link('lpa', 'pa', 'r1'); s.link('l12', 'r1', 'r2'); s.link('l13', 'r1', 'r3'); s.link('l32', 'r3', 'r2'); s.link('l2s', 'r2', 'sv');
  s.tag('brn', 712, 305, 'Branch: 10.2.0.0/16', 'plain');
  s.area('tb', 430, 75, 440, 92, tableTitle, '');
  s.tag('rt1', 430, 82, '', 'good');
  s.tag('rt2', 430, 108, '', 'plain');
  s.tag('x', 400, 230, '✖ link down', 'bad');
  s.packet('pk', 'to branch', '#38bdf8');
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'routing',
  title: 'Routing: a packet crosses many networks, one hop at a time',
  build(s) {
    s.area('netA', 95, 215, 160, 190, 'Your network', '');
    s.area('netB', 705, 215, 160, 190, "Server's network", '');
    s.node('pc', 95, 215, '💻', 'Laptop', SM);
    s.node('srv', 705, 215, '🗄️', 'Server', SM);
    s.node('R1', 245, 215, '📡', 'Router 1', SM);
    s.node('R2', 400, 115, '📡', 'Router 2', SM);
    s.node('R3', 400, 315, '📡', 'Router 3', SM);
    s.node('R4', 555, 215, '📡', 'Router 4', SM);
    [['a', 'pc', 'R1'], ['b', 'R1', 'R2'], ['c', 'R1', 'R3'], ['d', 'R2', 'R4'], ['e', 'R3', 'R4'], ['f', 'R4', 'srv']].forEach(([id, x, y]) => s.link(id, x, y));
    s.packet('pk', 'to server', '#38bdf8');
    s.tag('t1', 245, 140, '🔍 Next hop: Router 2', 'note');
    s.tag('t2', 400, 45, '🔍 Next hop: Router 4', 'note');
    s.tag('t3', 545, 140, '✔ Server is on my network', 'good');
    s.tag('route', 400, 395, 'The route: Router 1 → Router 2 → Router 4', 'big');
    s.tag('alt', 400, 395, 'Two possible paths: via Router 2 or via Router 3', 'note');
  },
  steps: [
    { text: '<b>Routing</b> means choosing the path a packet takes from one network to another. The internet is many networks joined by <b>routers</b>. Here, your laptop and the server are on different networks.',
      run(s) { showAll(s, ['netA', 'netB', 'pc', 'srv', 'R1', 'R2', 'R3', 'R4', 'a', 'b', 'c', 'd', 'e', 'f']); } },
    { text: 'Your laptop cannot reach the server directly. As we learnt in Lesson 11, it sends the packet to its <b>default gateway</b>, which is Router 1.',
      async run(s, a) { s.at('pk', 'pc'); s.show('pk'); s.hl('a'); await s.move('pk', ['pc', 'R1'], 1300, a); s.hl('R1'); } },
    { text: 'Router 1 reads the <b>destination IP address</b> and checks its <b>routing table</b>. The table does not hold the whole path. It only says which neighbour to send to next. This is called the <b>next hop</b>.',
      async run(s, a) { s.at('pk', 'R1'); s.show('pk'); s.show('t1'); await s.wait(700, a); s.hl('b'); await s.move('pk', ['R1', 'R2'], 1200, a); s.hl('R1', false); s.hl('R2'); } },
    { text: 'Router 2 does the same thing. It reads the destination again, looks in its <b>own</b> table, and passes the packet on. Each router decides only <b>one hop</b>.',
      async run(s, a) { s.at('pk', 'R2'); s.show('pk'); s.show('t2'); await s.wait(700, a); s.hl('d'); await s.move('pk', ['R2', 'R4'], 1200, a); s.hl('R2', false); s.hl('R4'); } },
    { text: 'Router 4 is connected to the server\'s network, so it delivers the packet. This hop by hop decision at every router is <b>routing</b>, and the path taken is the <b>route</b>.',
      async run(s, a) { s.at('pk', 'R4'); s.show('pk'); s.show('t3'); s.hl('f'); await s.move('pk', ['R4', 'srv'], 1200, a); s.hide('pk'); s.hl('R4', false); s.hl('srv'); s.show('route'); } },
    { text: 'Why is routing needed? There is usually <b>more than one path</b>, and links can fail. Routers must pick a good path, and change it when something breaks. Next, let us open a routing table.',
      run(s) { hideAll(s, ['pk', 'route']); s.hl('srv', false); ['a', 'b', 'd', 'f'].forEach(l => s.hl(l, false)); s.hl('c'); s.hl('e'); s.hl('b'); s.hl('d'); s.show('alt'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'table',
  title: 'Inside the routing table: a packet arrives and the router finds its row',
  build(s) { buildTable(s); s.packet('pk', 'to 10.2.3.4', '#38bdf8'); },
  steps: [
    { text: 'This is Router 1 and its <b>routing table</b>. Each row is one <b>route</b>. It says: for this destination network, hand the packet to this next hop, out of this interface.',
      run(s) { tableReady(s); } },
    { text: '<b>Destination</b> is a network address with its prefix length, as in Lesson 11. <b>Next hop</b> is the neighbour router to hand the packet to. <b>Interface</b> is the port it leaves from. <b>Metric</b> is the cost of the route. Lower is better.',
      run(s) { s.hl('th'); } },
    { text: 'A packet arrives for <b>10.2.3.4</b>. The router compares this destination with every row, using each row\'s prefix length.',
      async run(s, a) { s.hl('th', false); s.at('pk', [30, 235]); s.show('pk'); s.setText('lk1', '🔍 Looking up 10.2.3.4'); s.show('lk1');
        await s.move('pk', [[30, 235], 'rt'], 1300, a); s.hl('rt');
        for (let k = 0; k < 4; k++) { s.hl('r' + k); await s.wait(350, a); s.hl('r' + k, false); } } },
    { text: 'The office row, 192.168.1.0, does not match. The 10.0.0.0 row has an 8-bit prefix, so only the first number must match. 10 matches! The 10 dot 1 row needs 10 dot 1, but our packet has 10 dot 2, so no match.',
      run(s) { rowC(s, 0, ROW_NO); rowC(s, 1, ROW_YES); rowC(s, 2, ROW_NO); s.hl('r1'); s.setText('lk2', '10.2.3.4 matches 10.0.0.0/8 only'); s.show('lk2'); } },
    { text: 'The last row is the default route. It matches everything, but it is used only when nothing better matches. Here, a real match exists.',
      run(s) { rowC(s, 3, ROW_MAYBE); } },
    { text: 'So Router 1 sends the packet to the next hop, <b>Router 2</b>, out of the interface that leads to it. Router 2 will repeat the same lookup in its own table.',
      async run(s, a) { s.setText('lk3', '➜ Next hop Router 2, out of eth1'); s.show('lk3'); s.hl('e1'); s.at('pk', 'rt'); s.show('pk');
        await s.move('pk', ['rt', 'nb2'], 1300, a); s.hl('rt', false); s.hl('nb2'); } },
    { text: 'Remember: if no row matched and there was no default route, the router would <b>drop</b> the packet, and it can send an ICMP "destination unreachable" error back to the sender.',
      run(s) { s.hide('pk'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'lpm',
  title: 'Longest prefix match: two rows match, the most specific one wins',
  build(s) { buildTable(s); s.packet('pk', 'to 10.1.5.9', '#f472b6'); },
  steps: [
    { text: 'Same router, same table. Now a packet arrives for <b>10.1.5.9</b>. This time, <b>two rows</b> match it.',
      async run(s, a) { tableReady(s); s.at('pk', [30, 235]); s.show('pk'); s.setText('lk1', '🔍 Looking up 10.1.5.9'); s.show('lk1');
        await s.move('pk', [[30, 235], 'rt'], 1300, a); s.hl('rt'); rowC(s, 1, ROW_MAYBE); rowC(s, 2, ROW_MAYBE); } },
    { text: 'The 10.0.0.0 row matches, because its first <b>8 bits</b> match. The 10.1.0.0 row also matches, because its first <b>16 bits</b> match. The office row does not match at all.',
      run(s) { rowC(s, 0, ROW_NO); s.setText('lk2', '10.0.0.0/8 → 8 bits match'); s.show('lk2'); s.setText('lk3', '10.1.0.0/16 → 16 bits match'); s.show('lk3'); } },
    { text: 'When more than one row matches, the router picks the <b>most specific</b> one: the row with the <b>longest prefix</b>, which means the most matching bits. This rule is called <b>longest prefix match</b>.',
      run(s) { rowC(s, 1, ROW_NO); rowC(s, 2, ROW_YES); s.hl('r2'); s.setText('lk3', '✔ Longest prefix wins: 10.1.0.0/16'); } },
    { text: 'So the packet goes to <b>Router 3</b>, the next hop of the 16-bit row, even though the 8-bit row also matched. The longest match is checked first, before the metric.',
      async run(s, a) { s.hl('e2'); s.at('pk', 'rt'); s.show('pk'); await s.move('pk', ['rt', 'nb3'], 1300, a); s.hl('rt', false); s.hl('nb3'); } },
    { text: 'Think of a postal sorting office. One rule says: anything for Maharashtra goes to Mumbai. Another says: anything for Pune goes to the Pune van. A letter for Pune follows the more specific rule.',
      run(s) { s.hide('pk'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'default',
  title: 'The default route 0.0.0.0/0 catches everything else',
  build(s) { buildTable(s); s.packet('pk', 'to 8.8.8.8', '#a78bfa'); s.tag('pc', 400, 190, '💻 Your laptop: 0.0.0.0/0 → 192.168.1.1 (default gateway)', 'note'); },
  steps: [
    { text: 'A packet arrives for <b>8.8.8.8</b>, a server on the internet. The router checks the specific rows first. None of them match.',
      async run(s, a) { tableReady(s); s.at('pk', [30, 235]); s.show('pk'); s.setText('lk1', '🔍 Looking up 8.8.8.8'); s.show('lk1');
        await s.move('pk', [[30, 235], 'rt'], 1300, a); s.hl('rt'); [0, 1, 2].forEach(k => rowC(s, k, ROW_NO)); } },
    { text: 'The last row is the <b>default route</b>: 0.0.0.0 with a prefix length of zero. Zero bits need to match, so it matches <b>every</b> address. It is the shortest possible match, so it wins only when nothing else matches.',
      run(s) { rowC(s, 3, ROW_YES); s.hl('r3'); s.setText('lk2', '0.0.0.0/0 → 0 bits to match'); s.show('lk2'); } },
    { text: 'So the packet goes to the <b>ISP</b>. Cisco routers call this route the <b>gateway of last resort</b>. It keeps tables small: an office router does not need a route to every network in the world.',
      async run(s, a) { s.setText('lk3', '➜ Default route: to the ISP'); s.show('lk3'); s.hl('e3'); s.at('pk', 'rt'); s.show('pk');
        await s.move('pk', ['rt', 'isp'], 1400, a); s.hl('rt', false); s.hl('isp'); } },
    { text: 'Your own laptop has a default route too. Its next hop is your <b>default gateway</b>, the home router. You can see it with <b>route print</b> on Windows, or <b>ip route</b> on Linux.',
      run(s) { hideAll(s, ['pk', 'lk1', 'lk2']); s.show('pc'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'static',
  title: 'Static routing: the admin types the routes, and a failure leaves it stuck',
  build(s) {
    buildNet(s, "Router 1's routing table (typed by hand)");
    s.node('ad', 100, 75, '👩‍💻', 'Admin', SM);
    s.tag('cmd', 400, 165, 'R1(config)# ip route 10.2.0.0 255.255.0.0 172.16.0.2', 'note');
    s.tag('drop', 230, 165, '❌ No working route: packets dropped', 'bad');
  },
  steps: [
    { text: '<b>Static routing</b> means a network administrator types each route into the router <b>by hand</b>. Here, Router 1 must reach the branch network.',
      run(s) { showAll(s, NET2.concat(['ad'])); } },
    { text: 'The admin adds a <b>static route</b>: to reach the branch network, send packets to Router 2. Router 1 does not talk to other routers. It simply follows what was typed.',
      run(s) { s.hl('ad'); s.show('cmd'); s.show('tb'); s.setText('rt1', 'S  10.2.0.0/16 → via Router 2 (static)'); s.show('rt1'); } },
    { text: 'Packets now flow from the office to the branch. Static routing is simple and predictable. It uses no extra bandwidth or router CPU, and nothing is shared with other routers.',
      async run(s, a) { s.hl('ad', false); s.hide('cmd'); ['lpa', 'l12', 'l2s'].forEach(l => s.hl(l)); s.at('pk', 'pa'); s.show('pk');
        await s.move('pk', ['pa', 'r1', 'r2', 'sv'], 2200, a); s.hide('pk'); } },
    { text: 'Now the link between Router 1 and Router 2 <b>fails</b>.',
      run(s) { s.hide('pk'); s.hl('l12', false); linkDown(s, 'l12', true); s.show('x'); } },
    { text: 'Router 1 has no other route to the branch. Static routing does not find the backup path through Router 3 by itself. So packets for the branch are <b>dropped</b>.',
      async run(s, a) { s.at('pk', 'pa'); s.show('pk'); await s.move('pk', ['pa', 'r1'], 1200, a); s.show('drop'); s.setText('rt1', 'S  10.2.0.0/16 → via Router 2 ✖ (path broken)'); } },
    { text: 'The admin must notice the problem and type a new route, through Router 3. This is the big weakness of static routing: it <b>cannot adapt</b> by itself. So it suits <b>small, stable</b> networks, and the single default route to an ISP.',
      async run(s, a) { s.hide('drop'); s.hl('ad'); s.setText('rt1', 'S  10.2.0.0/16 → via Router 3 (typed again)'); ['l13', 'l32'].forEach(l => s.hl(l));
        s.at('pk', 'r1'); s.show('pk'); await s.move('pk', ['r1', 'r3', 'r2', 'sv'], 2000, a); s.hide('pk'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dynamic',
  title: 'Dynamic routing: routers share updates and reroute around a failure',
  build(s) {
    buildNet(s, "Router 1's routing table (learned automatically)");
    s.packet('u1', 'I reach 10.2', '#a78bfa'); s.packet('u2', 'I reach 10.2', '#a78bfa'); s.packet('u3', 'I reach 10.2', '#a78bfa');
    s.tag('proto', 230, 150, '⚙ Routing protocol ON', 'note');
    s.tag('conv', 560, 165, 'Convergence: all routers agree on the new routes', 'good');
  },
  steps: [
    { text: 'Same network, but now the routers use <b>dynamic routing</b>. They run a <b>routing protocol</b>, talk to their neighbours, and share which networks they can reach. The admin only switches the protocol on.',
      run(s) { showAll(s, NET2.concat(['proto'])); } },
    { text: 'Router 2 tells its neighbours: I can reach the branch network. Router 1 and Router 3 learn this, and Router 3 passes it on to Router 1 as well.',
      async run(s, a) { s.show('tb'); ['u1', 'u2'].forEach(u => { s.at(u, 'r2'); s.show(u); });
        await Promise.all([s.move('u1', ['r2', 'r1'], 1500, a), s.move('u2', ['r2', 'r3'], 1100, a)]);
        s.at('u3', 'r3'); s.show('u3'); s.hide('u2'); await s.move('u3', ['r3', 'r1'], 1100, a); hideAll(s, ['u1', 'u3']); } },
    { text: 'Router 1 now knows two paths. It picks the <b>best</b> one, with the <b>lowest metric</b>, and puts it in its routing table. Packets flow through Router 2.',
      async run(s, a) { hideAll(s, ['u1', 'u2', 'u3']); s.setText('rt1', '10.2.0.0/16 → Router 2 · metric 1 (best)'); s.show('rt1'); s.setText('rt2', 'also heard: via Router 3 · metric 2'); s.show('rt2');
        ['lpa', 'l12', 'l2s'].forEach(l => s.hl(l)); s.at('pk', 'pa'); s.show('pk'); await s.move('pk', ['pa', 'r1', 'r2', 'sv'], 2200, a); s.hide('pk'); } },
    { text: 'Now the same link <b>fails</b>. Router 1 and Router 2 notice that they can no longer reach each other over it.',
      run(s) { s.hide('pk'); s.hl('l12', false); linkDown(s, 'l12', true); s.show('x'); s.setText('rt1', '10.2.0.0/16 → Router 2 ✖ (lost)'); } },
    { text: 'The routers send new updates. Router 1 learns that the branch is still reachable through Router 3, and <b>updates its table automatically</b>. No admin needed.',
      async run(s, a) { s.at('u3', 'r3'); s.show('u3'); await s.move('u3', ['r3', 'r1'], 1200, a); s.hide('u3');
        s.setText('rt1', '10.2.0.0/16 → Router 3 · metric 2 (new best)'); s.setText('rt2', 'learned from the routing protocol'); } },
    { text: 'Packets take the new path. The time routers take to agree on the new routes is called <b>convergence</b>. The cost: updates use bandwidth, CPU and memory, and setup is more complex. Examples are RIP, Open Shortest Path First, and BGP, coming in Lesson 23.',
      async run(s, a) { s.hide('u3'); ['l13', 'l32'].forEach(l => s.hl(l)); s.at('pk', 'pa'); s.show('pk');
        await s.move('pk', ['pa', 'r1', 'r3', 'r2', 'sv'], 2400, a); s.hide('pk'); s.show('conv'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'planes',
  title: 'Routing vs forwarding: the control plane decides, the data plane moves packets',
  build(s) {
    s.area('box', 400, 222, 560, 330, 'Inside one router', '');
    s.bar('cp', 400, 135, 520, 104, '', '#4c1d95');
    s.bar('dp', 400, 305, 520, 104, '', '#0c4a6e');
    s.tag('cpt', 400, 102, '🧠 Control plane = ROUTING (decides the paths)', 'title');
    s.tag('cpd', 400, 135, 'Routing protocols + static routes → build the routing table', 'plain');
    s.tag('cps', 400, 162, 'Runs in the background, in software', 'plain');
    s.tag('ft', 400, 220, '📋 Routing table: 10.0.0.0/8 → Router 2 · 0.0.0.0/0 → ISP …', 'note');
    s.tag('dpt', 400, 272, '⚡ Data plane = FORWARDING (moves each packet)', 'title');
    s.tag('dpd', 400, 300, 'Read destination → look up the table → send out the right port', 'plain');
    s.node('n1', 60, 135, '📡', 'Neighbour', SM);
    s.node('n2', 740, 135, '📡', 'Neighbour', SM);
    s.packet('m1', 'update', '#a78bfa'); s.packet('m2', 'update', '#a78bfa');
    ['p1', 'p2', 'p3'].forEach((p, i) => s.packet(p, 'packet', ['#38bdf8', '#4ade80', '#fbbf24'][i]));
    s.tag('sum', 400, 397, 'Routing = planning the route on a map · Forwarding = taking each turn', 'good');
  },
  steps: [
    { text: 'A router does two different jobs. <b>Routing</b> decides the paths. <b>Forwarding</b> moves each packet. They happen in two parts of the router, called <b>planes</b>.',
      run(s) { showAll(s, ['box', 'cp', 'dp', 'cpt', 'dpt']); } },
    { text: 'The <b>control plane</b> does routing. It runs routing protocols, talks to neighbour routers, uses any static routes, and <b>builds the routing table</b>. It works in the background.',
      async run(s, a) { showAll(s, ['cpd', 'cps', 'n1', 'n2']); s.hl('cp'); s.at('m1', 'n1'); s.at('m2', 'n2'); s.show('m1'); s.show('m2');
        await Promise.all([s.move('m1', ['n1', [300, 135]], 1300, a), s.move('m2', ['n2', [500, 135]], 1300, a)]); hideAll(s, ['m1', 'm2']); s.show('ft'); } },
    { text: 'The <b>data plane</b> does forwarding. For every single packet, it reads the destination, looks up the table, and sends the packet out of the right interface. This must be very fast, so it is often done in hardware.',
      async run(s, a) { hideAll(s, ['m1', 'm2']); s.hl('cp', false); s.hl('dp'); s.show('dpd');
        for (const p of ['p1', 'p2', 'p3']) { s.at(p, [40, 335]); s.show(p); }
        await Promise.all(['p1', 'p2', 'p3'].map((p, i) => s.wait(i * 350, a).then(() => s.move(p, [[40, 335], [760, 335]], 1600, a))));
        hideAll(s, ['p1', 'p2', 'p3']); } },
    { text: 'Easy way to remember: routing is <b>planning the route</b> on a map. Forwarding is <b>taking each turn</b> at every junction. Routing builds the table. Forwarding uses it.',
      run(s) { hideAll(s, ['p1', 'p2', 'p3']); s.hl('dp', false); s.show('sum'); } },
  ]
},

];
