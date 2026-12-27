/* Lesson 16: Networking Devices: animated scenes
 * Device icons used here: repeater 🔁, hub 🔌, bridge 🌉, switch 🔀, router 📡, modem 📟, access point 📶.
 * All IP addresses are example private addresses.
 */
const SM = { w: 80, h: 60, iconSize: 28 };          // small node

/* A coloured zone (used for collision / broadcast domains) */
function zone(s, id, x, y, w, h, color, title) {
  s.area(id, x, y, w, h, title, '');
  const g = s.items[id].g;
  const r = g.querySelector('rect');
  r.style.fill = color; r.style.fillOpacity = '0.10'; r.style.stroke = color;
  g.querySelector('text').style.fill = color;
}
const RED = '#f87171', BLUE = '#60a5fa';
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'repeater',
  title: 'Repeater: a weak signal is regenerated so it can travel further',
  build(s) {
    s.node('A', 70, 170, '💻', 'PC A', SM);
    s.node('B', 730, 170, '🖥️', 'PC B', SM);
    s.link('c', [110, 170], [690, 170]);
    s.tag('dist', 400, 115, 'One long copper cable (over about 100 metres)', 'plain');
    s.node('rep', 400, 170, '🔁', '', SM);
    s.tag('repL', 400, 115, '🔁 Repeater in the middle of the long run', 'good');
    s.packet('sig', '1 0 1 1 0', '#4ade80');
    s.packet('weak', '1 0 ? 1 ?', '#94a3b8');
    s.packet('fresh', '1 0 1 1 0', '#4ade80');
    // signal-strength bars (base line y = 238)
    const W = [44, 36, 28, 20, 13, 7], R = [44, 34, 24, 44, 34, 24], X = [165, 245, 325, 475, 555, 635];
    X.forEach((x, i) => {
      s.bar('w' + i, x, 238 - W[i] / 2, 34, W[i], '', i < 2 ? '#22c55e' : i < 4 ? '#f59e0b' : '#ef4444');
      s.bar('r' + i, x, 238 - R[i] / 2, 34, R[i], '', R[i] > 40 ? '#22c55e' : R[i] > 30 ? '#84cc16' : '#f59e0b');
    });
    s.tag('meter', 400, 258, 'signal strength along the cable', 'plain');
    s.tag('att', 400, 292, 'The signal gets weaker and noisier with distance (attenuation)', 'note');
    s.tag('xB', 680, 118, '✖ PC B cannot read the bits', 'bad');
    s.tag('regen', 400, 292, '⚡ Takes in weak bits → sends out fresh, full-strength bits', 'good');
    s.tag('okB', 690, 118, '✔ PC B reads every bit', 'good');
    s.tag('l1', 400, 350, 'Layer 1 (Physical) · works only with bits · reads no addresses · 2 ports');
    s.tag('amp', 400, 388, 'It regenerates the signal: rebuilds clean bits. An amplifier would boost the noise too.', 'plain');
  },
  steps: [
    { text: 'First, the problem. A signal on a copper cable gets <b>weaker</b> as it travels, and it picks up <b>noise</b>. This is called <b>attenuation</b>. A normal Ethernet cable works for only about 100 metres.',
      run(s) { showAll(s, ['A', 'B', 'c', 'dist']); } },
    { text: 'Send bits over a cable that is too long. By the time the signal reaches PC B, it is so weak and noisy that some bits <b>cannot be read</b>.',
      async run(s, a) { showAll(s, ['meter']); for (let i = 0; i < 6; i++) { s.show('w' + i); await s.wait(120, a); }
        s.at('sig', 'A'); s.show('sig'); await s.move('sig', ['A', [400, 170]], 1100, a); s.hide('sig');
        s.at('weak', [400, 170]); s.show('weak'); await s.move('weak', [[400, 170], 'B'], 1100, a); s.hide('weak');
        showAll(s, ['att', 'xB']); } },
    { text: 'Now put a <b>repeater</b> in the middle. It receives the weak signal, <b>regenerates</b> it, and sends out a fresh, full-strength copy. So the bits reach PC B correctly, and the network can be longer.',
      async run(s, a) { hideAll(s, ['att', 'xB', 'dist', 'w0', 'w1', 'w2', 'w3', 'w4', 'w5', 'weak']); showAll(s, ['rep', 'repL']);
        for (let i = 0; i < 6; i++) s.show('r' + i);
        s.at('sig', 'A'); s.show('sig'); await s.move('sig', ['A', 'rep'], 1100, a); s.hide('sig');
        s.at('fresh', 'rep'); s.show('fresh'); await s.move('fresh', ['rep', 'B'], 1100, a); s.hide('fresh');
        showAll(s, ['regen', 'okB']); s.hl('B'); } },
    { text: 'A repeater works at <b>layer 1</b>, the physical layer. It does not understand addresses or frames. It only copies bits from one port to the other. Remember: it <b>regenerates</b> the signal, it does not just make the noise louder.',
      run(s) { s.hl('B', false); s.hide('sig'); s.hide('fresh'); showAll(s, ['l1', 'amp']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hub',
  title: 'Hub: a multiport repeater that copies every frame to every port',
  build(s) {
    s.node('hub', 400, 200, '🔌', 'Hub', { w: 80, h: 64, iconSize: 28 });
    const P = [['A', 150, 95], ['B', 150, 305], ['C', 650, 95], ['D', 650, 305]];
    P.forEach(([id, x, y]) => { s.node(id, x, y, '🖥️', 'PC ' + id, SM); s.link('k' + id, id, 'hub'); });
    s.tag('hT', 400, 30, 'Hub = "multiport repeater" · layer 1', 'note');
    ['B', 'C', 'D'].forEach(t => s.packet('c' + t, 'A → C', '#38bdf8'));
    s.tag('okC', 650, 36, '✔ C: this is for me', 'good');
    s.tag('xB', 300, 332, '✖ B: not mine, drop', 'bad');
    s.tag('xD', 500, 332, '✖ D: not mine, drop', 'bad');
    s.packet('pa', 'A → C', '#38bdf8');
    s.packet('pd', 'D → B', '#f87171');
    s.tag('bang', 400, 128, '💥 Collision!', 'big');
    s.tag('retry', 400, 394, 'Both frames are damaged · both wait a random time and resend (Lesson 21)', 'note');
    zone(s, 'z', 400, 207, 680, 326, RED, '🟥 One collision domain: all ports share it');
    s.tag('sum', 400, 394, 'Half-duplex · bandwidth shared by everyone · every PC sees every frame', 'note');
    s.tag('old', 400, 394, 'Hubs are obsolete today: switches replaced them', 'good');
  },
  steps: [
    { text: 'A <b>hub</b> connects many devices in one place. It is simply a <b>repeater with many ports</b>, so it also works at <b>layer 1</b>. It cannot read MAC addresses.',
      run(s) { showAll(s, ['hub', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD', 'hT']); } },
    { text: 'PC A sends a frame to PC C. The hub does not know where C is, so it <b>copies the frame out of every other port</b>. B and D receive it too, check the address, and drop it. Only C keeps it.',
      async run(s, a) { ['B', 'C', 'D'].forEach(t => { s.at('c' + t, 'A'); s.show('c' + t); });
        await Promise.all(['B', 'C', 'D'].map(t => s.move('c' + t, ['A', 'hub', t], 1900, a)));
        ['B', 'C', 'D'].forEach(t => s.hide('c' + t)); showAll(s, ['okC', 'xB', 'xD']); s.hl('C'); } },
    { text: 'Now A and D send <b>at the same moment</b>. On a hub, all devices share one channel, so the two signals crash into each other. This is a <b>collision</b>. Both frames are damaged, and both must be sent again.',
      async run(s, a) { hideAll(s, ['okC', 'xB', 'xD', 'cB', 'cC', 'cD']); s.hl('C', false);
        s.at('pa', 'A'); s.at('pd', 'D'); s.show('pa'); s.show('pd');
        await Promise.all([s.move('pa', ['A', [372, 188]], 1300, a), s.move('pd', ['D', [428, 212]], 1300, a)]);
        s.show('bang'); s.show('retry'); s.hl('hub'); } },
    { text: 'So all ports of a hub form <b>one collision domain</b>. Only one device can talk at a time, which is called <b>half duplex</b>, and the bandwidth is shared. Also, every PC sees every frame, which is bad for privacy.',
      run(s) { hideAll(s, ['pa', 'pd', 'bang', 'retry', 'hT']); s.hl('hub', false); s.show('z'); s.show('sum'); } },
    { text: 'Because of collisions, wasted bandwidth and poor privacy, hubs are <b>obsolete</b> today. Switches replaced them. But hubs are still asked in interviews, as the opposite of a switch.',
      run(s) { s.hide('sum'); s.show('old'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bridge',
  title: 'Bridge: joins two LAN segments and filters frames by MAC address',
  build(s) {
    s.area('segL', 200, 220, 330, 290, 'Segment 1', '');
    s.area('segR', 600, 220, 330, 290, 'Segment 2', '');
    s.node('h1', 205, 220, '🔌', 'Hub', SM);
    s.node('h2', 595, 220, '🔌', 'Hub', SM);
    s.node('br', 400, 220, '🌉', 'Bridge', SM);
    const P = [['A', 95, 130, 'h1'], ['B', 95, 300, 'h1'], ['C', 705, 130, 'h2'], ['D', 705, 300, 'h2']];
    P.forEach(([id, x, y, h]) => { s.node(id, x, y, '🖥️', 'PC ' + id, SM); s.link('k' + id, id, h); });
    s.link('k1', 'h1', 'br'); s.link('k2', 'br', 'h2');
    s.tag('tbl', 400, 35, 'Bridge table:  A, B → left side   ·   C, D → right side');
    s.packet('ab', 'A → B', '#38bdf8'); s.packet('ab2', 'A → B', '#38bdf8');
    s.tag('blk', 400, 300, '✋ B is on the same side: not forwarded', 'bad');
    s.packet('ac', 'A → C', '#4ade80'); s.packet('ac2', 'A → C', '#4ade80');
    s.tag('fwd', 400, 300, '➜ C is on the other side: forwarded', 'good');
    zone(s, 'c1', 200, 220, 344, 304, RED, '');
    zone(s, 'c2', 600, 220, 344, 304, RED, '');
    s.tag('c1t', 240, 335, '🟥 collision domain 1', 'bad');
    s.tag('c2t', 560, 335, '🟥 collision domain 2', 'bad');
    s.tag('two', 400, 392, '2 collision domains · but still 1 broadcast domain', 'note');
    s.tag('multi', 400, 392, '🔀 A switch is a bridge with many ports (see the next scene)', 'good');
  },
  steps: [
    { text: 'A <b>bridge</b> joins <b>two LAN segments</b>. It works at <b>layer 2</b>, so it can read MAC addresses. It learns which devices are on its left side and which are on its right side.',
      run(s) { showAll(s, ['segL', 'segR', 'h1', 'h2', 'br', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD', 'k1', 'k2', 'tbl']); } },
    { text: 'PC A sends to PC B. The frame also reaches the bridge, but the bridge sees that B is on the <b>same side</b>. So it does <b>not</b> forward it. This is called <b>filtering</b>, and it keeps traffic off the other segment.',
      async run(s, a) { s.at('ab', 'A'); s.at('ab2', 'A'); s.show('ab'); s.show('ab2');
        await Promise.all([s.move('ab', ['A', 'h1', 'B'], 1700, a), s.move('ab2', ['A', 'h1', [360, 220]], 1700, a)]);
        s.hide('ab'); s.hide('ab2'); s.show('blk'); s.hl('br'); } },
    { text: 'PC A sends to PC C. Now the destination is on the <b>other side</b>, so the bridge <b>forwards</b> the frame across.',
      async run(s, a) { hideAll(s, ['ab', 'ab2', 'blk']); s.hl('br', false);
        s.at('ac', 'A'); s.show('ac'); await s.move('ac', ['A', 'h1', 'br', 'h2'], 1800, a);
        s.at('ac2', 'h2'); s.show('ac2'); await Promise.all([s.move('ac', ['h2', 'C'], 800, a), s.move('ac2', ['h2', 'D'], 800, a)]);
        s.hide('ac'); s.hide('ac2'); s.show('fwd'); s.hl('C'); } },
    { text: 'The result: each side is now its own <b>collision domain</b>, so there are fewer collisions. But a broadcast still crosses the bridge, so both sides are still <b>one broadcast domain</b>.',
      run(s) { hideAll(s, ['ac', 'ac2', 'fwd']); s.hl('C', false); showAll(s, ['c1', 'c2', 'c1t', 'c2t', 'two']); } },
    { text: 'Keep this in mind: a <b>switch</b> is basically a <b>bridge with many ports</b>, one port for each device, and much faster hardware. That is the next scene.',
      run(s) { s.hide('two'); s.show('multi'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'switch',
  title: 'Switch: learn the source MAC, flood the unknown, forward to one port',
  build(s) {
    s.node('sw', 270, 210, '🔀', 'Switch', { w: 90, h: 66, iconSize: 30 });
    const P = [['A', 90, 95, 'PC A · port 1'], ['B', 450, 95, 'PC B · port 2'], ['C', 90, 325, 'PC C · port 3'], ['D', 450, 325, 'PC D · port 4']];
    P.forEach(([id, x, y, lb]) => { s.node(id, x, y, '🖥️', lb, SM); s.link('k' + id, id, 'sw'); });
    s.area('tbox', 665, 165, 230, 230, '', '');
    s.tag('tT', 665, 72, 'MAC address table', 'title');
    s.tag('th', 665, 102, 'MAC  →  port', 'plain');
    s.tag('empty', 665, 140, '(empty)', 'plain');
    s.tag('r1', 665, 140, 'A  →  port 1', 'good');
    s.tag('r2', 665, 180, 'C  →  port 3', 'good');
    s.tag('r4', 665, 220, 'D  →  port 4', 'good');
    s.tag('a1', 665, 322, '', 'note');
    s.tag('a2', 665, 362, '', 'note');
    s.packet('f', 'A → C', '#38bdf8');
    ['B', 'C', 'D'].forEach(t => s.packet('fl' + t, 'A → C', '#38bdf8'));
    s.tag('xB', 450, 32, '✖ drop', 'bad');
    s.tag('xD', 450, 262, '✖ drop', 'bad');
    s.tag('okC', 90, 262, '✔ mine', 'good');
    s.packet('rep', 'C → A', '#4ade80');
    ['A', 'B', 'C'].forEach(t => s.packet('bc' + t, 'to everyone', '#fbbf24'));
  },
  steps: [
    { text: 'A <b>switch</b> works at <b>layer 2</b> and reads <b>MAC addresses</b>. It keeps a <b>MAC address table</b>: which device is on which port. When the switch is turned on, this table is empty.',
      run(s) { showAll(s, ['sw', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD', 'tbox', 'tT', 'th', 'empty']); } },
    { text: 'PC A sends a frame to PC C. First the switch <b>learns</b> from the <b>source</b> address: A is on port 1. It writes this in its table.',
      async run(s, a) { s.at('f', 'A'); s.show('f'); await s.move('f', ['A', 'sw'], 1100, a);
        s.hide('empty'); s.show('r1'); s.hl('r1'); s.setText('a1', 'LEARN: A is on port 1'); s.show('a1'); } },
    { text: 'Now, where is C? The table does not say yet. So the switch <b>floods</b> the frame out of <b>every other port</b>. B and D see it is not for them and drop it. C accepts it.',
      async run(s, a) { s.hide('f'); s.hl('r1', false); s.setText('a2', 'FLOOD: C unknown → all ports'); s.show('a2');
        ['B', 'C', 'D'].forEach(t => { s.at('fl' + t, 'sw'); s.show('fl' + t); });
        await Promise.all(['B', 'C', 'D'].map(t => s.move('fl' + t, ['sw', t], 1200, a)));
        ['B', 'C', 'D'].forEach(t => s.hide('fl' + t)); showAll(s, ['xB', 'xD', 'okC']); } },
    { text: 'C replies to A. The switch <b>learns</b> that C is on port 3. And A is already in the table, so the switch <b>forwards</b> the reply <b>only to port 1</b>. No flooding this time.',
      async run(s, a) { hideAll(s, ['xB', 'xD', 'okC', 'flB', 'flC', 'flD']);
        s.at('rep', 'C'); s.show('rep'); await s.move('rep', ['C', 'sw'], 1000, a);
        s.show('r2'); s.hl('r2'); s.setText('a1', 'LEARN: C is on port 3'); s.setText('a2', 'FORWARD: A → port 1 only');
        await s.move('rep', ['sw', 'A'], 1000, a); s.hide('rep'); s.hl('A'); } },
    { text: 'From now on, frames between A and C go <b>straight to the right port</b>. B and D never see them. This is why a switch is <b>faster and more private</b> than a hub.',
      async run(s, a) { s.hide('rep'); s.hl('A', false); s.hl('r2', false);
        s.setText('a1', 'FORWARD: C → port 3 only'); s.setText('a2', 'B and D see nothing');
        s.at('f', 'A'); s.show('f'); await s.move('f', ['A', 'sw', 'C'], 1700, a); s.hide('f'); s.hl('C'); } },
    { text: 'A <b>broadcast</b>, such as an ARP request, is meant for everyone. So the switch <b>always floods</b> it to all ports. The table keeps filling as devices send, and old entries are removed after a few minutes.',
      async run(s, a) { s.hide('f'); s.hl('C', false);
        s.setText('a1', 'LEARN: D is on port 4'); s.setText('a2', 'BROADCAST → always flooded');
        s.show('r4'); s.hl('r4');
        ['A', 'B', 'C'].forEach(t => { s.at('bc' + t, 'D'); s.show('bc' + t); });
        await Promise.all(['A', 'B', 'C'].map(t => s.move('bc' + t, ['D', 'sw', t], 1900, a)));
        ['A', 'B', 'C'].forEach(t => s.hide('bc' + t)); } },
    { text: 'Each port is a separate link, so a device can send and receive <b>at the same time</b>. This is <b>full duplex</b>. There are no collisions, and <b>every port is its own collision domain</b>.',
      async run(s, a) { ['A', 'B', 'C'].forEach(t => s.hide('bc' + t)); s.hl('r4', false);
        s.setText('a1', 'Full duplex on every port'); s.setText('a2', '1 collision domain per port');
        s.at('f', 'A'); s.at('rep', 'C'); s.show('f'); s.show('rep');
        await Promise.all([s.move('f', ['A', 'sw', 'C'], 1800, a), s.move('rep', ['C', 'sw', 'A'], 1800, a)]);
        s.hide('f'); s.hide('rep'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'router',
  title: 'Router: joins different networks, reads the routing table, stops broadcasts',
  build(s) {
    s.area('lanL', 170, 195, 300, 240, '🏠 Network 1: 192.168.1.0/24', '');
    s.area('lanR', 630, 195, 300, 240, '🏢 Network 2: 10.0.0.0/24', '');
    s.node('swL', 235, 195, '🔀', 'Switch', SM);
    s.node('swR', 565, 195, '🔀', 'Switch', SM);
    s.node('P1', 85, 135, '💻', 'PC 1', SM);
    s.node('P2', 85, 255, '🖥️', 'PC 2', SM);
    s.node('S1', 715, 135, '🗄️', 'Server', SM);
    s.node('P3', 715, 255, '🖥️', 'PC 3', SM);
    s.node('rt', 400, 195, '📡', 'Router', SM);
    s.node('net', 400, 48, '☁️', 'Internet', SM);
    [['l1', 'P1', 'swL'], ['l2', 'P2', 'swL'], ['l3', 'swL', 'rt'], ['l4', 'rt', 'swR'], ['l5', 'swR', 'S1'], ['l6', 'swR', 'P3'], ['l7', 'rt', 'net']]
      .forEach(([id, x, y]) => s.link(id, x, y));
    s.area('rtb', 400, 369, 600, 80, '', '');
    s.tag('rh', 400, 343, 'Router\'s routing table', 'title');
    s.tag('rr1', 400, 367, '192.168.1.0/24 → interface 1 (left)   ·   10.0.0.0/24 → interface 2 (right)', 'plain');
    s.tag('rr2', 400, 391, 'anything else (default route) → towards the internet', 'plain');
    s.packet('pk', 'to 10.0.0.5', '#38bdf8');
    s.packet('pw', 'to a website', '#a78bfa');
    s.tag('look', 400, 128, '🔍 10.0.0.5 → interface 2', 'good');
    s.tag('look2', 520, 100, '🔍 no match → default route', 'good');
    s.packet('b1', 'broadcast', '#fbbf24'); s.packet('b2', 'broadcast', '#fbbf24');
    s.tag('stop', 400, 128, '🚫 broadcast stops at the router', 'bad');
  },
  steps: [
    { text: 'A switch connects devices <b>inside one network</b>. To connect <b>different networks</b>, you need a <b>router</b>. A router works at <b>layer 3</b> and reads <b>IP addresses</b>.',
      run(s) { showAll(s, ['lanL', 'lanR', 'swL', 'swR', 'P1', 'P2', 'S1', 'P3', 'rt', 'net', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7']); } },
    { text: 'PC 1 wants to reach the server in network 2. The server is not on PC 1\'s own network, so PC 1 sends the packet to its <b>default gateway</b>, which is the router.',
      async run(s, a) { s.at('pk', 'P1'); s.show('pk'); await s.move('pk', ['P1', 'swL', 'rt'], 1600, a); s.hl('rt'); } },
    { text: 'The router reads the <b>destination IP address</b> and looks it up in its <b>routing table</b>. The table says network 2 is on interface 2. So the router sends the packet out of that interface.',
      async run(s, a) { s.at('pk', 'rt'); s.show('pk'); showAll(s, ['rtb', 'rh', 'rr1', 'rr2', 'look']); s.hl('rr1');
        await s.wait(500, a); await s.move('pk', ['rt', 'swR', 'S1'], 1500, a); s.hide('pk'); s.hl('rt', false); s.hl('S1'); } },
    { text: 'For any other address, such as a website, there is no exact match. So the router uses its <b>default route</b> and sends the packet towards the internet. When there are many paths, routers choose the <b>best path</b>, using routing protocols that come in later lessons.',
      async run(s, a) { hideAll(s, ['pk', 'look']); s.hl('S1', false); s.hl('rt', false); s.hl('rr1', false); s.hl('rr2'); s.show('look2');
        s.at('pw', 'P2'); s.show('pw'); await s.move('pw', ['P2', 'swL', 'rt', 'net'], 2000, a); s.hide('pw'); s.hl('net'); } },
    { text: 'A <b>broadcast</b> in network 1 reaches every device in network 1, but the router <b>does not forward it</b>. So a router <b>separates broadcast domains</b>. Each router interface is its own broadcast domain.',
      async run(s, a) { hideAll(s, ['pw', 'look2']); s.hl('net', false); s.hl('rr2', false);
        s.at('b1', 'P2'); s.at('b2', 'P2'); s.show('b1'); s.show('b2');
        await Promise.all([s.move('b1', ['P2', 'swL', 'P1'], 1600, a), s.move('b2', ['P2', 'swL', [318, 195]], 1600, a)]);
        s.hide('b1'); s.show('stop'); s.hl('rt'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'homebox',
  title: 'Inside your home "Wi-Fi router": modem + router + switch + access point',
  build(s) {
    s.area('box', 422, 195, 410, 290, '📦 Your home "Wi-Fi router" box', '');
    s.bar('bM', 325, 130, 180, 44, '📟 Modem / ONT', '#b45309');
    s.bar('bR', 520, 130, 180, 44, '📡 Router', '#1d4ed8');
    s.bar('bS', 325, 262, 180, 44, '🔀 Switch (LAN ports)', '#0e7490');
    s.bar('bA', 520, 262, 180, 44, '📶 Access point', '#6d28d9');
    s.link('i1', [415, 130], [430, 130]); s.link('i2', [470, 152], [370, 240]); s.link('i3', [520, 152], [520, 240]);
    s.node('isp', 70, 130, '🏢', 'Internet provider', SM);
    s.link('o1', [110, 130], [235, 130]);
    s.tag('line', 160, 104, 'provider\'s line', 'plain');
    s.node('pc', 85, 275, '🖥️', 'Desktop / TV', SM);
    s.link('o2', [125, 275], [235, 262]);
    s.node('ph', 725, 175, '📱', 'Phone', SM);
    s.node('lp', 725, 305, '💻', 'Laptop', SM);
    s.link('o3', [610, 262], [685, 182], { dashed: true }); s.link('o4', [610, 262], [685, 300], { dashed: true });
    s.tag('d', 400, 385, '', 'note');
    s.tag('d2', 422, 322, '', 'plain');
    s.packet('yt', 'to YouTube', '#38bdf8');
  },
  steps: [
    { text: 'Most homes have one box that everyone calls the <b>Wi-Fi router</b>. Inside, it is really <b>three or four devices in one</b>.',
      run(s) { showAll(s, ['box', 'bM', 'bR', 'bS', 'bA', 'i1', 'i2', 'i3', 'isp', 'o1', 'line', 'pc', 'o2', 'ph', 'lp', 'o3', 'o4']); } },
    { text: 'The <b>modem</b> part talks to your internet provider\'s line. Modem means <b>modulator demodulator</b>. On a phone line or a cable line, it converts digital data into analog signals, and back. For <b>fibre</b>, a box called an <b>optical network terminal</b> converts light into electrical signals instead.',
      run(s) { s.hl('bM'); s.setText('d', 'Modem: digital ↔ analog (phone or cable line) · Fibre: the ONT converts light ↔ electrical'); s.show('d'); } },
    { text: 'The <b>router</b> part joins your home network to the internet. It gives every device an IP address using DHCP, and shares one public IP address using NAT. Its local address is your <b>default gateway</b>.',
      run(s) { s.hl('bM', false); s.hl('bR'); s.setText('d', 'Router: home network ↔ internet · DHCP · NAT · it is your default gateway (e.g. 192.168.1.1)'); s.show('d'); } },
    { text: 'The <b>switch</b> part is the set of <b>LAN ports</b> at the back. Wired devices, like a desktop or a smart TV, plug in here.',
      run(s) { s.hl('bR', false); s.hl('bS'); s.hl('pc'); s.setText('d', 'Switch: the LAN ports at the back, for wired devices'); s.show('d'); } },
    { text: 'The <b>access point</b> part is the <b>Wi-Fi radio</b>. It lets phones and laptops join the wired network without any cable.',
      run(s) { s.hl('bS', false); s.hl('pc', false); s.hl('bA'); s.hl('ph'); s.hl('lp'); s.setText('d', 'Access point: Wi-Fi radio that connects wireless devices to the wired network'); s.show('d'); } },
    { text: 'So when your phone opens YouTube, the data goes from the phone to the <b>access point</b>, then the <b>router</b>, then the <b>modem</b>, and out to your internet provider. In big offices, these are <b>separate boxes</b>.',
      async run(s, a) { ['bA', 'ph', 'lp'].forEach(n => s.hl(n, false)); s.setText('d', 'Phone → access point → router → modem → internet provider'); s.show('d');
        s.setText('d2', 'Offices use separate devices: router, switches, access points, firewall'); s.show('d2');
        s.at('yt', 'ph'); s.show('yt'); await s.move('yt', ['ph', [520, 262], [520, 130], [325, 130], 'isp'], 2600, a); s.hide('yt'); s.hl('isp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'domains',
  title: 'Collision domains vs broadcast domains: hub, switch, router, VLAN',
  build(s) {
    const PC = [['p1', 130, 95], ['p2', 130, 325], ['p3', 670, 95], ['p4', 670, 325]];
    PC.forEach(([id, x, y], i) => s.node(id, x, y, '🖥️', 'PC ' + (i + 1), SM));
    s.node('hub', 400, 210, '🔌', 'Hub', SM);
    s.node('sw', 400, 210, '🔀', 'Switch', SM);
    PC.forEach(([id]) => s.link('k' + id, id, 'sw'));
    s.node('swL', 250, 210, '🔀', 'Switch', SM);
    s.node('swR', 550, 210, '🔀', 'Switch', SM);
    s.node('rt', 400, 210, '📡', 'Router', SM);
    s.link('rp1', 'p1', 'swL'); s.link('rp2', 'p2', 'swL'); s.link('rp3', 'p3', 'swR'); s.link('rp4', 'p4', 'swR');
    s.link('rl', 'swL', 'rt'); s.link('rr', 'rt', 'swR');
    s.tag('defC', 400, 160, '🟥 Collision domain: where two frames sent at the same time can crash', 'bad');
    s.tag('defB', 400, 250, '🟦 Broadcast domain: every device that one broadcast frame reaches', 'good');
    // hub
    zone(s, 'hB', 400, 210, 720, 380, BLUE, '🟦 1 broadcast domain');
    zone(s, 'hC', 400, 222, 660, 316, RED, '🟥 1 collision domain (all ports)');
    // switch
    zone(s, 'sB', 400, 210, 740, 380, BLUE, '🟦 1 broadcast domain (whole switch)');
    zone(s, 'sc1', 205, 115, 260, 130, RED, '🟥 port 1');
    zone(s, 'sc2', 205, 312, 260, 144, RED, '🟥 port 2');
    zone(s, 'sc3', 595, 115, 260, 130, RED, '🟥 port 3');
    zone(s, 'sc4', 595, 312, 260, 144, RED, '🟥 port 4');
    // router
    zone(s, 'rB1', 205, 210, 330, 380, BLUE, '🟦 broadcast domain 1');
    zone(s, 'rB2', 595, 210, 330, 380, BLUE, '🟦 broadcast domain 2');
    s.tag('rcnt', 400, 128, '🟥 6 collision domains', 'bad');
    // vlan
    zone(s, 'vB1', 205, 210, 330, 380, BLUE, '🟦 Virtual LAN 10 (e.g. HR)');
    zone(s, 'vB2', 595, 210, 330, 380, BLUE, '🟦 Virtual LAN 20 (e.g. Sales)');
    s.tag('vnote', 400, 128, 'To talk across: a router or a layer 3 switch', 'note');
    ['a', 'b', 'c'].forEach(k => s.packet('bc' + k, 'broadcast', '#fbbf24'));
    s.tag('stop', 400, 300, '🚫 stops here', 'bad');
    // summary
    s.tag('t1', 400, 110, 'Hub: 1 collision domain · 1 broadcast domain', 'bad');
    s.tag('t2', 400, 170, 'Switch: 1 collision domain per port · 1 broadcast domain (without virtual LANs)', 'note');
    s.tag('t3', 400, 230, 'Router: 1 collision domain per port · 1 broadcast domain per interface', 'good');
    s.tag('t4', 400, 300, 'Count collision domains → switch and router ports', 'title');
    s.tag('t5', 400, 335, 'Count broadcast domains → router interfaces (and virtual LANs)', 'title');
  },
  steps: [
    { text: 'Two terms interviewers love. A <b>collision domain</b> is the part of a network where two frames sent at the same time can crash. A <b>broadcast domain</b> is every device that one broadcast frame can reach.',
      run(s) { showAll(s, ['defC', 'defB']); } },
    { text: 'With a <b>hub</b>, all four PCs share one channel. So there is <b>one collision domain</b>, and a broadcast reaches everyone, so there is also <b>one broadcast domain</b>.',
      async run(s, a) { hideAll(s, ['defC', 'defB']); showAll(s, ['hB', 'hC', 'p1', 'p2', 'p3', 'p4', 'hub', 'kp1', 'kp2', 'kp3', 'kp4']);
        const T = ['p2', 'p3', 'p4']; ['a', 'b', 'c'].forEach((k, i) => { s.at('bc' + k, 'p1'); s.show('bc' + k); });
        await Promise.all(['a', 'b', 'c'].map((k, i) => s.move('bc' + k, ['p1', 'hub', T[i]], 1700, a)));
        ['a', 'b', 'c'].forEach(k => s.hide('bc' + k)); } },
    { text: 'Replace the hub with a <b>switch</b>. Each port is now its own <b>collision domain</b>: four ports, four collision domains. But a broadcast is still flooded to every port, so it is still <b>one broadcast domain</b>.',
      async run(s, a) { hideAll(s, ['hB', 'hC', 'hub', 'bca', 'bcb', 'bcc']); showAll(s, ['sB', 'sc1', 'sc2', 'sc3', 'sc4', 'sw']);
        const T = ['p2', 'p3', 'p4']; ['a', 'b', 'c'].forEach(k => { s.at('bc' + k, 'p1'); s.show('bc' + k); });
        await Promise.all(['a', 'b', 'c'].map((k, i) => s.move('bc' + k, ['p1', 'sw', T[i]], 1700, a)));
        ['a', 'b', 'c'].forEach(k => s.hide('bc' + k)); } },
    { text: 'Now put a <b>router</b> between two switches. The broadcast stays on its own side, because routers do not forward broadcasts. So we get <b>two broadcast domains</b>, one per router interface. Every switch and router port is still its own collision domain, so there are six.',
      async run(s, a) { hideAll(s, ['sB', 'sc1', 'sc2', 'sc3', 'sc4', 'sw', 'kp1', 'kp2', 'kp3', 'kp4', 'bca', 'bcb', 'bcc']);
        showAll(s, ['rB1', 'rB2', 'swL', 'swR', 'rt', 'rp1', 'rp2', 'rp3', 'rp4', 'rl', 'rr', 'rcnt']);
        s.at('bca', 'p1'); s.at('bcb', 'p1'); s.show('bca'); s.show('bcb');
        await Promise.all([s.move('bca', ['p1', 'swL', 'p2'], 1600, a), s.move('bcb', ['p1', 'swL', [318, 210]], 1600, a)]);
        s.hide('bca'); s.show('stop'); } },
    { text: 'Awareness only: a <b>virtual LAN</b> splits one switch into separate logical networks. Each virtual LAN is its own broadcast domain. To talk between them, you need a router or a <b>layer 3 switch</b>.',
      run(s) { hideAll(s, ['rB1', 'rB2', 'swL', 'swR', 'rt', 'rp1', 'rp2', 'rp3', 'rp4', 'rl', 'rr', 'rcnt', 'bca', 'bcb', 'stop']);
        showAll(s, ['vB1', 'vB2', 'sw', 'kp1', 'kp2', 'kp3', 'kp4', 'vnote']); } },
    { text: 'The rule to remember. <b>Hub</b>: one collision domain and one broadcast domain. <b>Switch</b>: one collision domain per port, but one broadcast domain. <b>Router</b>: it separates broadcast domains, one per interface.',
      run(s) { hideAll(s, ['vB1', 'vB2', 'sw', 'kp1', 'kp2', 'kp3', 'kp4', 'vnote', 'p1', 'p2', 'p3', 'p4']);
        showAll(s, ['t1', 't2', 't3', 't4', 't5']); } },
  ]
},

];
