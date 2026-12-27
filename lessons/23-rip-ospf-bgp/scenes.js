/* Lesson 23: Routing protocols RIP, OSPF, BGP (overview): animated scenes
 * Router icon 📡 (same as Lessons 16 and 22). AS numbers 100–500 are made-up teaching numbers.
 * 203.0.113.0/24 is a documentation prefix (RFC 5737), not a real network.
 * The Dijkstra result in the 'ospf' scene (R3 = 1, R4 = 2, R2 = 3, R5 = 4; fewest-hop path R1-R2-R5 costs 20)
 * and the distance-vector rounds in the 'dv' scene were re-checked with a script.
 * Captions avoid the spoken abbreviations "AS", "LSA", "SPF" and "EIGRP" (the voice would misread them).
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const TINY = { w: 46, h: 40, iconSize: 20 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
function tint(s, id, color) {
  const g = s.items[id].g, r = g.querySelector('rect'), t = g.querySelector('text');
  r.style.fill = color + '1c'; r.style.stroke = color; if (t) t.style.fill = color;
}
function linkDown(s, id, on) { const g = s.items[id].g; g.style.stroke = on ? '#ef4444' : ''; g.style.opacity = on ? '0.5' : ''; }
function tagColor(s, id, c) { s.items[id].g.querySelector('text').style.fill = c; }

/* ---- Shared picture: 5 routers with OSPF costs (used by 'ls' and 'ospf') ---- */
const GR = { r1: [110, 215], r2: [380, 105], r3: [300, 330], r4: [500, 330], r5: [690, 215] };
const GE = [['e12', 'r1', 'r2', 10, 238, 148], ['e13', 'r1', 'r3', 1, 190, 285], ['e34', 'r3', 'r4', 1, 400, 312],
            ['e42', 'r4', 'r2', 1, 455, 210], ['e45', 'r4', 'r5', 2, 610, 285], ['e25', 'r2', 'r5', 10, 548, 148]];
const G_IDS = Object.keys(GR).concat(GE.map(e => e[0]), GE.map(e => 'c' + e[0]));
function buildGraph(s) {
  Object.entries(GR).forEach(([id, p]) => s.node(id, p[0], p[1], '📡', 'Router ' + id[1], SM));
  GE.forEach(([id, a, b, c, x, y]) => { s.link(id, a, b); s.tag('c' + id, x, y, 'cost ' + c, c >= 10 ? 'bad' : 'good'); });
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'as',
  title: 'Autonomous systems: interior protocols inside, BGP between them',
  build(s) {
    const A = [['asA', 135, 'AS 100 · an ISP', '#38bdf8'], ['asB', 400, 'AS 200 · a college', '#4ade80'], ['asC', 665, 'AS 300 · a cloud company', '#f472b6']];
    A.forEach(([id, x, t]) => s.area(id, x, 215, 235, 250, t, ''));
    s._tints = A;
    [['a1', 75, 150], ['a2', 75, 280], ['a3', 200, 215], ['b1', 330, 215], ['b2', 400, 145], ['b3', 400, 285], ['b4', 470, 215],
     ['c1', 600, 215], ['c2', 720, 150], ['c3', 720, 280]].forEach(([id, x, y]) => s.node(id, x, y, '📡', '', TINY));
    [['i1', 'a1', 'a2'], ['i2', 'a1', 'a3'], ['i3', 'a2', 'a3'], ['i4', 'b1', 'b2'], ['i5', 'b1', 'b3'], ['i6', 'b2', 'b4'], ['i7', 'b3', 'b4'],
     ['i8', 'c1', 'c2'], ['i9', 'c1', 'c3'], ['i10', 'c2', 'c3']].forEach(([id, a, b]) => s.link(id, a, b));
    s.link('x1', 'a3', 'b1', { dashed: true }); s.link('x2', 'b4', 'c1', { dashed: true });
    s.tag('n1', 135, 368, 'Inside: RIP or OSPF', 'note'); s.tag('n2', 400, 368, 'Inside: RIP or OSPF', 'note'); s.tag('n3', 665, 368, 'Inside: RIP or OSPF', 'note');
    s.tag('g1', 267, 168, 'BGP', 'good'); s.tag('g2', 533, 168, 'BGP', 'good');
    s.tag('top', 400, 40, 'The internet = many autonomous systems (AS), each with its own number', 'title');
    s.tag('sum', 400, 404, 'IGP (RIP, OSPF) inside one AS · EGP (BGP) between ASes', 'big');
    s.packet('pk', 'packet', '#fbbf24');
  },
  steps: [
    { text: 'The internet is not one big network run by one company. It is many thousands of networks, each run by its own organisation. Each of these is called an <b>autonomous system</b>.',
      run(s) { s._tints.forEach(([id, , , c]) => tint(s, id, c)); showAll(s, ['asA', 'asB', 'asC', 'a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8', 'i9', 'i10', 'top']); } },
    { text: 'An autonomous system is a group of networks and routers under <b>one organisation\'s control</b>, with one routing policy. For example an ISP, a large college, or a cloud company. Each one gets a unique number, here 100, 200 and 300.',
      run(s) { ['asA', 'asB', 'asC'].forEach(a => s.hl(a)); } },
    { text: 'Inside its own autonomous system, each organisation runs an <b>interior</b> routing protocol, an IGP, such as RIP or OSPF. Its job is to find the best path <b>inside</b> that one network.',
      run(s) { ['asA', 'asB', 'asC'].forEach(a => s.hl(a, false)); showAll(s, ['n1', 'n2', 'n3']); ['i2', 'i4', 'i6', 'i9'].forEach(l => s.hl(l)); } },
    { text: 'Between autonomous systems, the <b>border routers</b> run the <b>exterior</b> protocol, BGP. With BGP they tell each other which networks can be reached through them.',
      run(s) { ['i2', 'i4', 'i6', 'i9'].forEach(l => s.hl(l, false)); showAll(s, ['x1', 'x2', 'g1', 'g2']); ['a3', 'b1', 'b4', 'c1'].forEach(n => s.hl(n)); } },
    { text: 'A packet from a user of the ISP to the cloud company uses both kinds. The interior protocol carries it across the ISP. BGP decided which neighbour leads to the cloud company. Then the cloud company\'s own interior protocol delivers it.',
      async run(s, a) { ['a3', 'b1', 'b4', 'c1'].forEach(n => s.hl(n, false)); s.at('pk', 'a1'); s.show('pk');
        await s.move('pk', ['a1', 'a3', 'b1', 'b2', 'b4', 'c1', 'c3'], 3600, a); s.hl('c3'); } },
    { text: 'Lesson 22 introduced the two ideas behind these protocols: distance vector and link state. Now let us open each protocol: RIP, then OSPF, then BGP.',
      run(s) { s.hide('pk'); s.hl('c3', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dv',
  title: 'Distance vector: neighbours swap tables until everyone knows every network',
  build(s) {
    s.node('na', 55, 150, '🖥️', 'Net A', SM); s.node('nd', 745, 150, '🖥️', 'Net D', SM);
    const X = [190, 340, 490, 640];
    X.forEach((x, i) => { s.node('r' + (i + 1), x, 150, '📡', 'Router ' + (i + 1), SM);
      s.tag('h' + (i + 1), x, 235, 'R' + (i + 1) + ' table', 'title');
      s.tag('A' + (i + 1), x, 268, '', 'plain'); s.tag('D' + (i + 1), x, 300, '', 'plain');
      tagColor(s, 'A' + (i + 1), '#e2e8f0'); tagColor(s, 'D' + (i + 1), '#e2e8f0'); });
    [['l0', 'na', 'r1'], ['l1', 'r1', 'r2'], ['l2', 'r2', 'r3'], ['l3', 'r3', 'r4'], ['l4', 'r4', 'nd']].forEach(([id, a, b]) => s.link(id, a, b));
    s.tag('rnd', 400, 45, '', 'title');
    s.tag('rule', 400, 350, 'Rule: my distance = neighbour\'s distance + 1 hop', 'note');
    s.tag('done', 400, 395, '✔ Converged: every router knows every network, without seeing the map', 'good');
    s.tag('rip', 400, 395, 'RIP: whole table to neighbours every 30 s · metric = hop count', 'big');
    ['u1', 'u2', 'u3', 'u4'].forEach(u => s.packet(u, '', '#a78bfa'));
  },
  steps: [
    { text: 'In <b>distance vector</b> routing, a router talks only to its <b>direct neighbours</b>. It tells them: here is every network I know, and how far away each one is. That list of distances is the distance vector.',
      run(s) { showAll(s, ['na', 'nd', 'r1', 'r2', 'r3', 'r4', 'l0', 'l1', 'l2', 'l3', 'l4', 'h1', 'h2', 'h3', 'h4']);
        s.setText('A1', 'A: 0 (direct)'); s.setText('D4', 'D: 0 (direct)'); showAll(s, ['A1', 'D4']); } },
    { text: 'Round 1. Router 1 tells router 2: I reach network A in 0 hops. Router 2 adds one hop for itself: A is 1 hop away, through router 1. On the other side, router 3 learns network D the same way.',
      async run(s, a) { s.setText('rnd', 'Round 1'); s.show('rnd'); s.show('rule');
        s.setText('u1', 'A: 0'); s.setText('u2', 'D: 0'); s.at('u1', 'r1'); s.at('u2', 'r4'); s.show('u1'); s.show('u2');
        await Promise.all([s.move('u1', ['r1', 'r2'], 1300, a), s.move('u2', ['r4', 'r3'], 1300, a)]); hideAll(s, ['u1', 'u2']);
        s.setText('A2', 'A: 1 via R1'); s.setText('D3', 'D: 1 via R4'); showAll(s, ['A2', 'D3']); s.hl('A2'); s.hl('D3'); } },
    { text: 'Round 2. Now router 2 and router 3 share their tables with their neighbours. Router 3 learns: A is 1 plus 1, so 2 hops, through router 2. Router 2 learns: D is 2 hops, through router 3.',
      async run(s, a) { s.hl('A2', false); s.hl('D3', false); s.setText('rnd', 'Round 2');
        s.setText('u1', 'A: 1'); s.setText('u2', 'D: 1'); s.at('u1', 'r2'); s.at('u2', 'r3'); s.show('u1'); s.show('u2');
        await Promise.all([s.move('u1', ['r2', 'r3'], 1300, a), s.move('u2', ['r3', 'r2'], 1300, a)]); hideAll(s, ['u1', 'u2']);
        s.setText('A3', 'A: 2 via R2'); s.setText('D2', 'D: 2 via R3'); showAll(s, ['A3', 'D2']); s.hl('A3'); s.hl('D2'); } },
    { text: 'Round 3. The news reaches the ends. Router 4 learns A is 3 hops away, through router 3. Router 1 learns D is 3 hops away, through router 2.',
      async run(s, a) { s.hl('A3', false); s.hl('D2', false); s.setText('rnd', 'Round 3');
        s.setText('u1', 'A: 2'); s.setText('u2', 'D: 2'); s.at('u1', 'r3'); s.at('u2', 'r2'); s.show('u1'); s.show('u2');
        await Promise.all([s.move('u1', ['r3', 'r4'], 1300, a), s.move('u2', ['r2', 'r1'], 1300, a)]); hideAll(s, ['u1', 'u2']);
        s.setText('A4', 'A: 3 via R3'); s.setText('D1', 'D: 3 via R2'); showAll(s, ['A4', 'D1']); s.hl('A4'); s.hl('D1'); } },
    { text: 'Another round brings no change, so the network has <b>converged</b>. No router ever saw the whole map. Each one simply trusted its neighbours. That is why distance vector is called routing by rumour. This is the <b>Bellman-Ford</b> idea.',
      run(s) { s.hl('A4', false); s.hl('D1', false); s.setText('rnd', 'Round 4: no change'); s.show('done'); } },
    { text: '<b>RIP</b>, the Routing Information Protocol, is the classic distance vector protocol. Its distance is the <b>hop count</b>, the number of routers on the way. RIP sends its whole table to its neighbours <b>every 30 seconds</b>, even when nothing has changed.',
      async run(s, a) { s.hide('done'); s.hide('rnd'); s.show('rip');
        const P = [['u1', 'r1', 'r2'], ['u2', 'r2', 'r3'], ['u3', 'r3', 'r4'], ['u4', 'r4', 'r3']];
        P.forEach(([u, x]) => { s.setText(u, 'my table'); s.at(u, x); s.show(u); });
        await Promise.all(P.map(([u, x, y]) => s.move(u, [x, y], 1300, a))); hideAll(s, ['u1', 'u2', 'u3', 'u4']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rip',
  title: 'RIP limits: 15 hops at most, 16 means unreachable, and why (count to infinity)',
  build(s) {
    for (let i = 0; i <= 16; i++) {
      const x = 32 + i * 46;
      s.node('h' + i, x, 95, i === 0 ? '🖥️' : '📡', '', { w: 36, h: 32, iconSize: 16 });
      s.tag('k' + i, x, 135, i === 0 ? 'X' : String(i), i === 16 ? 'bad' : (i === 0 ? 'plain' : 'good'));
      if (i) s.link('hl' + i, 'h' + (i - 1), 'h' + i);
    }
    s.tag('lim', 400, 180, 'Max 15 hops · 16 = infinity = unreachable', 'big');
    s.tag('t0', 400, 45, 'Hops from network X', 'title');
    s.node('nx', 90, 292, '🖥️', 'Network X', SM);
    s.node('q1', 330, 292, '📡', 'Router 1', SM);
    s.node('q2', 600, 292, '📡', 'Router 2', SM);
    s.link('m0', 'nx', 'q1'); s.link('m1', 'q1', 'q2');
    s.tag('fail', 210, 292, '✖', 'bad');
    s.tag('t1', 330, 228, '', 'note'); s.tag('t2', 600, 228, '', 'note');
    s.tag('loop', 465, 292, '🔁 loop', 'bad');
    s.tag('fix1', 400, 370, 'Split horizon: never advertise a route back to where you learned it', 'good');
    s.tag('fix2', 400, 402, 'Poison reverse: advertise it back as 16 · Hold-down: ignore it for a while', 'good');
    s.packet('pk', 'X: 1 hop', '#f472b6');
  },
  steps: [
    { text: 'RIP measures distance in <b>hops</b>. Each router on the way adds one hop. Here every router shows how many hops away network X is.',
      async run(s, a) { s.show('t0'); s.show('h0'); s.show('k0');
        for (let i = 1; i <= 15; i++) { showAll(s, ['h' + i, 'hl' + i, 'k' + i]); await s.wait(160, a); } } },
    { text: 'RIP allows <b>at most 15 hops</b>. A distance of <b>16 means infinity</b>: the network is unreachable. So RIP can only be used in <b>small networks</b>.',
      run(s) { showAll(s, ['h16', 'hl16', 'k16', 'lim']); s.hl('k16'); } },
    { text: 'Why such a small limit? Because of a problem called <b>count to infinity</b>. Look at two routers. Router 1 is directly connected to network X. Router 2 reaches X through router 1, 1 hop away.',
      run(s) { s.hl('k16', false); s.setText('t1', 'X = 0 (direct)'); s.setText('t2', 'X = 1 via Router 1'); showAll(s, ['nx', 'q1', 'q2', 'm0', 'm1', 't1', 't2']); } },
    { text: 'Now the link to network X <b>fails</b>. Router 1 removes its route. But before router 1 tells anyone, router 2 sends its regular update: I can reach X in 1 hop.',
      async run(s, a) { linkDown(s, 'm0', true); s.show('fail'); s.setText('t1', 'X = ? (link down)');
        s.at('pk', 'q2'); s.setText('pk', 'X: 1 hop'); s.show('pk'); await s.move('pk', ['q2', 'q1'], 1300, a); s.hide('pk'); } },
    { text: 'Router 1 believes it! It thinks: X is 2 hops away, through router 2. But router 2\'s route goes through router 1. Now each points at the other. This is a <b>routing loop</b>.',
      run(s) { s.hide('pk'); s.setText('t1', 'X = 2 via Router 2 ✖'); s.hl('t1'); s.show('loop'); s.hl('m1'); } },
    { text: 'They keep updating each other: 3, 4, 5 and so on, one step per update. Packets for X bounce between them. This is <b>count to infinity</b>. It only stops at 16, when X is finally marked unreachable.',
      async run(s, a) { s.hl('t1', false);
        for (let n = 3; n <= 15; n++) {
          if (n % 2) s.setText('t2', 'X = ' + n + ' via Router 1'); else s.setText('t1', 'X = ' + n + ' via Router 2');
          await s.wait(260, a);
        }
        s.setText('t1', 'X = 16 ✖ unreachable'); s.setText('t2', 'X = 16 ✖ unreachable'); s.hl('m1', false); } },
    { text: 'The fixes. <b>Split horizon</b>: never advertise a route back to the neighbour you learned it from. <b>Poison reverse</b>: advertise it back as 16, unreachable. <b>Hold-down timers</b>: ignore updates about a failed route for a while. And the small limit of 16 keeps the counting short.',
      run(s) { s.hide('loop'); showAll(s, ['fix1', 'fix2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ls',
  title: 'Link state: every router floods its links, so all routers hold the same map',
  build(s) {
    buildGraph(s);
    s.tag('mp1', 110, 160, '🗺 full map', 'note'); s.tag('mp2', 480, 82, '🗺 full map', 'note'); s.tag('mp3', 215, 362, '🗺 full map', 'note');
    s.tag('mp4', 590, 352, '🗺 full map', 'note'); s.tag('mp5', 690, 160, '🗺 full map', 'note');
    s.tag('bot', 400, 404, '', 'big');
    ['f1', 'f2', 'f3', 'f4', 'f5'].forEach(f => s.packet(f, '', '#fbbf24'));
    s.tag('down', 548, 175, '✖', 'bad');
  },
  steps: [
    { text: 'In <b>link state</b> routing, each router first finds its direct neighbours, using small <b>Hello</b> messages, and knows the <b>cost</b> of each of its links. A lower cost means a better link.',
      run(s) { showAll(s, G_IDS); } },
    { text: 'Each router then makes a <b>link-state advertisement</b>: a small message that lists only its own links and their costs. Router 1 says: I connect to router 2 at cost 10, and to router 3 at cost 1.',
      run(s) { s.hl('r1'); s.setText('f1', 'R1: R2 10, R3 1'); s.at('f1', [110, 265]); s.show('f1'); } },
    { text: 'This message is <b>flooded</b>. Every router passes a copy on to all its other neighbours, until every router has it. Not just the neighbours: <b>every</b> router in the area.',
      async run(s, a) { s.setText('f1', 'R1 links'); s.setText('f2', 'R1 links'); s.at('f1', 'r1'); s.at('f2', 'r1'); s.show('f1'); s.show('f2');
        await Promise.all([s.move('f1', ['r1', 'r2'], 1200, a), s.move('f2', ['r1', 'r3'], 1200, a)]);
        ['f3', 'f4'].forEach(f => s.setText(f, 'R1 links')); s.at('f3', 'r2'); s.at('f4', 'r3'); s.show('f3'); s.show('f4');
        await Promise.all([s.move('f1', ['r2', 'r5'], 1200, a), s.move('f3', ['r2', 'r4'], 1200, a), s.move('f2', ['r3', 'r4'], 1200, a)]);
        hideAll(s, ['f1', 'f2', 'f3', 'f4']); s.hl('r1', false); } },
    { text: 'Every router floods its own advertisement in the same way. In the end, all routers hold the <b>same complete map</b> of the network. This map is called the link-state database.',
      run(s) { hideAll(s, ['f1', 'f2', 'f3', 'f4']); s.hl('r1', false); showAll(s, ['mp1', 'mp2', 'mp3', 'mp4', 'mp5']); } },
    { text: 'Then each router runs <b>Dijkstra\'s shortest path</b> algorithm on this map <b>by itself</b>, with itself as the starting point, and builds its own routing table. So the map is the same, but each table is different.',
      run(s) { Object.keys(GR).forEach(r => s.hl(r)); s.setText('bot', 'Same map everywhere → each router runs Dijkstra'); s.show('bot'); } },
    { text: 'If a link fails, the routers at each end flood a new advertisement about just that change. It spreads in moments, every router re-runs Dijkstra, and the network <b>converges fast</b>. There is no waiting for 30 second updates like RIP.',
      async run(s, a) { Object.keys(GR).forEach(r => s.hl(r, false)); linkDown(s, 'e25', true); s.hide('ce25'); s.show('down');
        s.setText('bot', 'Change → flood only the change → recalculate'); s.show('bot');
        ['f1', 'f2', 'f3'].forEach(f => s.setText(f, 'link down')); s.at('f1', 'r2'); s.at('f2', 'r2'); s.at('f3', 'r5'); showAll(s, ['f1', 'f2', 'f3']);
        await Promise.all([s.move('f1', ['r2', 'r1'], 1200, a), s.move('f2', ['r2', 'r4'], 1200, a), s.move('f3', ['r5', 'r4'], 1200, a)]);
        s.setText('f4', 'link down'); s.at('f4', 'r4'); s.show('f4'); await s.move('f4', ['r4', 'r3'], 900, a);
        hideAll(s, ['f1', 'f2', 'f3', 'f4']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ospf',
  title: 'OSPF: cost based on bandwidth, and Dijkstra picks the cheapest path',
  build(s) {
    buildGraph(s);
    s.tag('d1', 110, 160, '', 'note'); s.tag('d2', 380, 50, '', 'note'); s.tag('d3', 300, 278, '', 'note');
    s.tag('d4', 520, 278, '', 'note'); s.tag('d5', 690, 160, '', 'note');
    s.tag('bot', 400, 404, 'Cisco: cost = 100 Mbps ÷ link bandwidth (10 Mbps → 10, 100 Mbps → 1)', 'plain');
    s.tag('ripP', 625, 60, 'RIP (fewest hops): R1→R2→R5, cost 20', 'bad');
    s.tag('osP', 165, 105, 'OSPF: R1→R3→R4→R5 = cost 4 ✔', 'good');
  },
  steps: [
    { text: '<b>OSPF</b>, Open Shortest Path First, is an open-standard link state protocol, widely used inside large organisations. Its metric is <b>cost</b>, based on link bandwidth. On Cisco routers, cost is 100 Mbps divided by the link\'s bandwidth. So a slow 10 Mbps link costs 10, and a 100 Mbps link costs 1.',
      run(s) { showAll(s, G_IDS.concat(['bot'])); } },
    { text: 'Router 1 runs Dijkstra. It starts at itself, distance 0. Its neighbours are router 3 at cost 1 and router 2 at cost 10. The closest unconfirmed router is router 3, so router 3 is <b>confirmed at 1</b>.',
      run(s) { s.setText('d1', 'start: 0'); s.setText('d3', '1 ✔'); s.setText('d2', '10 ?'); showAll(s, ['d1', 'd2', 'd3']); s.hl('r1'); s.hl('r3'); s.hl('e13'); } },
    { text: 'From router 3, router 4 is 1 more, so 2 in total. That is now the closest unconfirmed router, so router 4 is <b>confirmed at 2</b>.',
      run(s) { s.setText('d4', '1 + 1 = 2 ✔'); s.show('d4'); s.hl('r4'); s.hl('e34'); } },
    { text: 'From router 4, router 2 costs 2 plus 1, which is 3. That beats the direct link\'s 10! Router 5 costs 2 plus 2, which is 4. So router 2 is confirmed at 3, and then router 5 at 4.',
      run(s) { s.setText('d2', '2 + 1 = 3 ✔ (not 10)'); s.setText('d5', '2 + 2 = 4 ✔'); s.show('d5'); s.hl('r2'); s.hl('r5'); s.hl('e42'); s.hl('e45'); } },
    { text: 'The result: to reach router 5, OSPF goes through routers 3 and 4, total cost 4. RIP only counts hops, so it would pick the 2-hop path through router 2, over two slow links, total cost 20. OSPF picks the <b>faster</b> path.',
      run(s) { showAll(s, ['osP', 'ripP']); } },
    { text: 'Large OSPF networks are split into <b>areas</b>, to keep each map small. Every area connects to the backbone area, called <b>area 0</b>. And OSPF does not use TCP or UDP. It runs <b>directly on IP</b>, as protocol number 89.',
      run(s) { s.setText('bot', 'Areas: every area joins backbone area 0 · OSPF runs directly on IP (protocol 89)'); s.hl('bot'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bgp',
  title: 'BGP: autonomous systems announce paths to each other',
  build(s) {
    const A = [['s1', 110, 215, 170, 130, 'AS 100', '#38bdf8'], ['s2', 340, 95, 170, 110, 'AS 200', '#4ade80'], ['s3', 690, 215, 150, 130, 'AS 300', '#f472b6'],
               ['s4', 300, 335, 170, 100, 'AS 400', '#fbbf24'], ['s5', 520, 335, 170, 100, 'AS 500', '#a78bfa']];
    A.forEach(([id, x, y, w, h, t]) => s.area(id, x, y, w, h, t, ''));
    s._tints = A;
    [['b1', 110, 222], ['b2', 340, 108], ['b3', 690, 222], ['b4', 300, 345], ['b5', 520, 345]].forEach(([id, x, y]) => s.node(id, x, y, '📡', '', TINY));
    [['p12', 'b1', 'b2'], ['p23', 'b2', 'b3'], ['p14', 'b1', 'b4'], ['p45', 'b4', 'b5'], ['p53', 'b5', 'b3']].forEach(([id, a, b]) => s.link(id, a, b, { dashed: true }));
    s.tag('own', 110, 262, 'owns 203.0.113.0/24', 'plain');
    s.tag('tcp', 135, 45, 'BGP session = TCP port 179', 'note');
    s.tag('pv1', 640, 70, 'via AS 200: 200 100 ✔ shorter', 'good');
    s.tag('pv2', 640, 102, 'via AS 500: 500 400 100', 'plain');
    s.tag('pol', 640, 134, 'Policy can override this', 'note');
    s.tag('rej', 420, 245, '✖ rejected: own AS 400 already in path', 'bad');
    s.tag('fb', 400, 404, 'Real case: 4 Oct 2021, Facebook\'s BGP routes withdrawn → unreachable', 'bad');
    ['m1', 'm2', 'm3', 'm4'].forEach(m => s.packet(m, '', '#38bdf8'));
  },
  steps: [
    { text: '<b>BGP</b>, the Border Gateway Protocol, runs <b>between autonomous systems</b>. It is the protocol that glues the internet together. Border routers of neighbouring autonomous systems become <b>BGP peers</b> over a TCP connection on <b>port 179</b>.',
      run(s) { s._tints.forEach(a => tint(s, a[0], a[6])); showAll(s, ['s1', 's2', 's3', 's4', 's5', 'b1', 'b2', 'b3', 'b4', 'b5', 'p12', 'p23', 'p14', 'p45', 'p53', 'tcp']); } },
    { text: 'Autonomous system 100 owns a block of addresses. It <b>announces</b> it to its neighbours: this network is reachable through me. The path so far is just 100.',
      async run(s, a) { s.show('own'); s.hl('own');
        s.setText('m1', 'path: 100'); s.setText('m2', 'path: 100'); s.at('m1', 'b1'); s.at('m2', 'b1'); s.show('m1'); s.show('m2');
        await Promise.all([s.move('m1', ['b1', 'b2'], 1300, a), s.move('m2', ['b1', 'b4'], 1300, a)]); hideAll(s, ['m1', 'm2']); } },
    { text: 'Each autonomous system adds <b>its own number</b> to the front of the path and passes the announcement on. Because BGP carries this whole list of autonomous systems, it is called a <b>path vector</b> protocol.',
      async run(s, a) { s.hl('own', false); hideAll(s, ['m1', 'm2']);
        s.setText('m1', 'path: 200 100'); s.setText('m2', 'path: 400 100'); s.at('m1', 'b2'); s.at('m2', 'b4'); s.show('m1'); s.show('m2');
        await Promise.all([s.move('m1', ['b2', 'b3'], 1500, a), s.move('m2', ['b4', 'b5'], 1200, a)]); s.hide('m1');
        s.setText('m2', 'path: 500 400 100'); await s.move('m2', ['b5', 'b3'], 1200, a); s.hide('m2'); } },
    { text: 'Autonomous system 300 now hears <b>two paths</b> to the same network. If no policy says otherwise, it prefers the <b>shorter path</b>, through 200. But BGP is <b>policy based</b>: the admin can choose the other path, for example because that link is cheaper.',
      run(s) { hideAll(s, ['m1', 'm2']); showAll(s, ['pv1', 'pv2', 'pol']); s.hl('p23'); s.hl('p12'); } },
    { text: 'How does BGP avoid loops? Autonomous system 500 passes its path on to 400. But 400 sees <b>its own number</b> already in the path, so it rejects the announcement. A path can never go round in a circle.',
      async run(s, a) { s.hl('p23', false); s.hl('p12', false);
        s.setText('m3', 'path: 500 400 100'); s.at('m3', 'b5'); s.show('m3'); await s.move('m3', ['b5', 'b4'], 1300, a); s.hide('m3'); s.show('rej'); } },
    { text: 'BGP sends updates only when something changes, not its whole table every 30 seconds. And when routes are withdrawn, networks vanish. On 4 October 2021, Facebook\'s routes to its DNS servers were withdrawn. Facebook, Instagram and WhatsApp were unreachable for about five and a half hours.',
      run(s) { s.hide('m3'); s.hide('rej'); s.show('fb'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compare',
  title: 'RIP vs OSPF vs BGP: the comparison table',
  build(s) {
    const COLS = [95, 285, 480, 675];
    s.bar('th', 400, 40, 760, 30, '', '#312e81');
    ['', 'RIP', 'OSPF', 'BGP'].forEach((t, i) => s.tag('h' + i, COLS[i], 40, t, 'title'));
    const ROWS = [
      ['Type', 'Distance vector', 'Link state', 'Path vector'],
      ['Used', 'Inside one AS (IGP)', 'Inside one AS (IGP)', 'Between ASes (EGP)'],
      ['Algorithm', 'Bellman-Ford', 'Dijkstra (SPF)', 'Best path by policy'],
      ['Metric', 'Hop count, max 15', 'Cost (bandwidth)', 'Path attributes + policy'],
      ['Updates', 'Whole table every 30 s', 'Only changes (LSAs)', 'Only changes'],
      ['Runs over', 'UDP port 520', 'IP, protocol 89', 'TCP port 179'],
      ['Convergence', 'Slow', 'Fast', 'Slow (huge tables)'],
      ['Best for', 'Small networks', 'Large company networks', 'The internet, ISPs'],
    ];
    s._ids = [];
    ROWS.forEach((r, k) => {
      const y = 78 + 38 * k;
      s.bar('row' + k, 400, y, 760, 32, '', k % 2 ? '#1e293b' : '#172033');
      r.forEach((c, i) => { s.tag('c' + k + i, COLS[i], y, c, i ? 'plain' : 'title'); if (i) tagColor(s, 'c' + k + i, '#e2e8f0'); });
      s._ids.push(['row' + k].concat(r.map((_, i) => 'c' + k + i)));
    });
    s.tag('say', 400, 395, 'RIP: small & simple · OSPF: big networks inside one organisation · BGP: between organisations', 'good');
  },
  steps: [
    { text: 'Let us put the three side by side. RIP is distance vector. OSPF is link state. BGP is path vector. RIP and OSPF work <b>inside</b> one autonomous system. BGP works <b>between</b> them.',
      run(s) { showAll(s, ['th', 'h0', 'h1', 'h2', 'h3']); showAll(s, s._ids[0].concat(s._ids[1])); } },
    { text: 'RIP uses Bellman-Ford and counts hops, at most 15. OSPF uses Dijkstra, with a cost based on bandwidth. BGP chooses paths using path attributes and each network\'s own policy.',
      run(s) { showAll(s, s._ids[2].concat(s._ids[3])); } },
    { text: 'RIP sends its whole table every 30 seconds, over UDP port 520. OSPF and BGP send updates only when something changes. OSPF runs directly on IP, as protocol 89. BGP runs over TCP port 179, for reliable delivery.',
      run(s) { showAll(s, s._ids[4].concat(s._ids[5])); } },
    { text: 'So RIP converges slowly and suits small networks. OSPF converges fast and suits large company networks. BGP is slow to converge, but it carries the routes of the whole internet between providers.',
      run(s) { showAll(s, s._ids[6].concat(s._ids[7])); } },
    { text: 'In one line: RIP for small, simple networks. OSPF for big networks inside one organisation. BGP between organisations, across the internet.',
      run(s) { s.show('say'); } },
  ]
},

];
