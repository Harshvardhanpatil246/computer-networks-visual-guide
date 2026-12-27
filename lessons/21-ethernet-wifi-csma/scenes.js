/* Lesson 21: Ethernet, Wi-Fi, CSMA/CD vs CSMA/CA: animated scenes
 * Icons: PC 🖥️, laptop 💻, switch 🔀, access point 📶.
 * Numbers used (backoff values, slot counts) are examples chosen for the animation.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
const hlOnly = (s, all, on) => all.forEach(n => s.hl(n, on.includes(n)));
const BLUE = '#38bdf8', RED = '#f87171', GREEN = '#4ade80', AMBER = '#fbbf24', PURPLE = '#a78bfa';

/* A bus cable with PCs hanging from it */
function bus(s, pcs, y = 230) {
  s.link('bus', [50, y], [750, y]);
  pcs.forEach(([id, x]) => { s.node(id, x, 115, '🖥️', 'PC ' + id, SM); s.link('d' + id, [x, 145], [x, y]); });
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'access',
  title: 'The multiple-access problem: many PCs, one shared cable',
  build(s) {
    bus(s, [['A', 120], ['B', 300], ['C', 500], ['D', 680]]);
    s.tag('tT', 400, 30, 'One shared cable (a bus) = one shared medium', 'note');
    s.packet('p1', 'A → C', BLUE);
    s.tag('okC', 500, 275, '✔ C keeps it', 'good');
    s.tag('all', 300, 275, 'Everyone hears it', 'plain');
    s.packet('pa', 'A → C', BLUE);
    s.packet('pd', 'D → B', RED);
    s.tag('bang', 400, 190, '💥 Collision!', 'big');
    s.tag('garb', 400, 280, 'Both frames are damaged · the time is wasted', 'bad');
    s.tag('q', 400, 315, 'Who may send, and when?', 'big');
    s.tag('mac', 400, 355, 'The rules = a multiple access protocol (MAC part of the data link layer)');
    s.tag('same', 400, 392, 'Same problem: old bus / hub Ethernet (Lessons 4, 16) and Wi-Fi (everyone shares the air)', 'plain');
  },
  steps: [
    { text: 'Many devices are connected to <b>one shared cable</b>. This is called a <b>bus</b>, and you saw it in Lesson 4. On a shared medium, only <b>one</b> device can send at a time.',
      run(s) { showAll(s, ['bus', 'A', 'B', 'C', 'D', 'dA', 'dB', 'dC', 'dD', 'tT']); } },
    { text: 'PC A sends a frame to PC C. The signal spreads along the whole cable, so <b>every</b> PC hears it. Only C keeps it, because the frame carries C\'s MAC address.',
      async run(s, a) { hideAll(s, ['pa', 'pd', 'bang', 'garb']);
        s.at('p1', 'A'); s.show('p1'); await s.move('p1', ['A', [120, 230], [500, 230], 'C'], 1800, a);
        s.hide('p1'); showAll(s, ['okC', 'all']); s.hl('C'); } },
    { text: 'Now A and D send at the <b>same moment</b>. Their signals meet on the cable and get mixed up. This is a <b>collision</b>. Both frames are damaged, and the time is wasted.',
      async run(s, a) { hideAll(s, ['p1', 'okC', 'all']); s.hl('C', false);
        s.at('pa', 'A'); s.at('pd', 'D'); s.show('pa'); s.show('pd');
        await Promise.all([s.move('pa', ['A', [120, 230], [370, 230]], 1500, a), s.move('pd', ['D', [680, 230], [430, 230]], 1500, a)]);
        showAll(s, ['bang', 'garb']); } },
    { text: 'So the devices need rules that decide <b>who may send, and when</b>. These rules are called a <b>multiple access protocol</b>. They belong to the MAC part of the data link layer.',
      run(s) { hideAll(s, ['pa', 'pd', 'garb']); s.show('bang'); showAll(s, ['q', 'mac']); } },
    { text: 'The same problem appears in old hub-based Ethernet, and in Wi-Fi, where every device shares the same air. Wired Ethernet answered it with <b>collision detection</b>. Wi-Fi uses <b>collision avoidance</b>.',
      run(s) { showAll(s, ['bang', 'q', 'mac', 'same']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ethernet',
  title: 'Ethernet (IEEE 802.3) and the fields of an Ethernet frame',
  build(s) {
    s.tag('eT', 400, 32, 'Ethernet = IEEE 802.3 · the standard for wired LANs', 'note');
    s.tag('spd', 400, 70, 'Common speeds: 100 Mbps · 1 Gbps (most PCs today) · 10 Gbps and more (servers)', 'plain');
    const F = [['pre', 80, 120, 'Preamble+SFD', '#64748b', '8 B'], ['dst', 202.5, 115, 'Dest MAC', '#2563eb', '6 B'],
      ['src', 322.5, 115, 'Source MAC', '#0891b2', '6 B'], ['typ', 422.5, 75, 'Type', '#7c3aed', '2 B'],
      ['pay', 582.5, 235, 'Payload (data)', '#16a34a', '46–1500 B'], ['fcs', 742.5, 75, 'FCS', '#dc2626', '4 B']];
    F.forEach(([id, x, w, l, c, sz]) => { s.bar(id, x, 165, w, 52, l, c); s.tag(id + 'S', x, 210, sz, 'plain'); });
    s.tag('hdr', 302.5, 125, '◀──── header: 14 bytes ────▶', 'plain');
    s.tag('trl', 742.5, 125, 'trailer', 'plain');
    s.tag('ex', 400, 265, '', 'note');
    s.tag('ex2', 400, 302, '', 'plain');
    s.tag('sum', 400, 350, 'Frame size (not counting the preamble): minimum 64 bytes, maximum 1518 bytes', 'good');
    s.tag('sum2', 400, 390, '14 header + 46 payload + 4 FCS = 64   ·   14 + 1500 + 4 = 1518', 'plain');
  },
  steps: [
    { text: '<b>Ethernet</b> is the technology used for <b>wired</b> LANs: the cable from your office PC to a switch. Its rules are written by the <b>IEEE</b>, in the standard numbered <b>802.3</b>. Most PCs today connect at 1 gigabit per second.',
      run(s) { showAll(s, ['eT', 'spd']); } },
    { text: 'Ethernet sends data in <b>frames</b>. A frame starts with a <b>preamble</b>: a pattern of ones and zeros that wakes up the receiver and lines up its clock. The last byte, the start frame delimiter, says: the frame starts now.',
      run(s) { const F = ['pre', 'dst', 'src', 'typ', 'pay', 'fcs']; showAll(s, F.concat(F.map(f => f + 'S'), ['ex', 'ex2']));
        hlOnly(s, F, ['pre']); s.setText('ex', 'Preamble (7 B) + SFD (1 B): a 1010… pattern that syncs the receiver');
        s.setText('ex2', 'SFD = Start Frame Delimiter: "the frame starts now"'); } },
    { text: 'Next come the <b>destination</b> and <b>source MAC addresses</b>, 6 bytes each. You met them in Lesson 13. The destination comes first, so a switch can read it early.',
      run(s) { hlOnly(s, ['pre', 'dst', 'src', 'typ', 'pay', 'fcs'], ['dst', 'src']); s.show('hdr');
        s.setText('ex', 'Destination MAC + source MAC: 6 bytes each (Lesson 13)');
        s.setText('ex2', 'Destination first, so a switch can start reading it early'); } },
    { text: 'The 2-byte <b>Type</b> field says which protocol is inside the frame. For example, one type value means IPv4, another means IPv6, and another means ARP.',
      run(s) { hlOnly(s, ['pre', 'dst', 'src', 'typ', 'pay', 'fcs'], ['typ']); s.show('hdr');
        s.setText('ex', 'Type (EtherType): which protocol is inside');
        s.setText('ex2', '0x0800 = IPv4 · 0x86DD = IPv6 · 0x0806 = ARP'); } },
    { text: 'The <b>payload</b> is the data, usually an IP packet. It is <b>46 to 1500 bytes</b>. If the data is smaller, padding is added. 1500 bytes is Ethernet\'s MTU, the biggest packet it carries.',
      run(s) { hlOnly(s, ['pre', 'dst', 'src', 'typ', 'pay', 'fcs'], ['pay']); s.show('hdr');
        s.setText('ex', 'Payload: the IP packet, 46 to 1500 bytes');
        s.setText('ex2', 'Too small? Padding is added · 1500 bytes = Ethernet\'s MTU'); } },
    { text: 'The frame ends with the <b>FCS</b>, the frame check sequence. It is a 4-byte CRC value. The receiver calculates it again. If it does not match, the frame was damaged, and it is <b>dropped</b>.',
      run(s) { hlOnly(s, ['pre', 'dst', 'src', 'typ', 'pay', 'fcs'], ['fcs']); showAll(s, ['hdr', 'trl']);
        s.setText('ex', 'FCS: a 4-byte CRC check value (Lesson 8)');
        s.setText('ex2', 'Receiver recalculates it: mismatch → the frame is dropped'); } },
    { text: 'So, not counting the preamble, an Ethernet frame is at least <b>64 bytes</b> and at most <b>1518 bytes</b>. You will soon see why a minimum size is needed.',
      run(s) { hlOnly(s, ['pre', 'dst', 'src', 'typ', 'pay', 'fcs'], []); showAll(s, ['hdr', 'trl', 'sum', 'sum2']);
        s.setText('ex', 'Header 14 B + payload 46–1500 B + FCS 4 B'); s.setText('ex2', 'The preamble + SFD (8 B) is sent first but not counted'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'csmacd',
  title: 'CSMA/CD: listen, send, detect the collision, jam, back off, retry',
  build(s) {
    bus(s, [['A', 120], ['B', 400], ['D', 680]]);
    s.tag('sA', 120, 45, '', 'note'); s.tag('sB', 400, 45, '', 'note'); s.tag('sD', 680, 45, '', 'note');
    s.packet('fa', 'A → B', BLUE);
    s.packet('fd', 'D → B', RED);
    s.tag('prop', 400, 285, '⏱ Signals take time to travel: D has not heard A yet', 'plain');
    s.tag('bang', 455, 190, '💥', 'big');
    s.packet('jL', 'JAM', AMBER); s.packet('jR', 'JAM', AMBER);
    s.tag('cd', 400, 285, 'Collision detected: both stop at once and send a 32-bit jam signal', 'bad');
    s.tag('bo1', 400, 290, 'Binary exponential backoff: wait K slot times, K picked at random', 'note');
    s.tag('bo2', 400, 325, '1st collision: K from 0–1  ·  2nd: 0–3  ·  3rd: 0–7  ·  nth: 0 to 2ⁿ − 1');
    s.tag('bo3', 400, 360, 'The range stops growing after 10 collisions (0–1023) · gives up after 16 tries', 'plain');
    s.tag('ok', 400, 290, '✔ A\'s frame reaches B: success', 'good');
    s.tag('sum1', 400, 300, 'Listen → Send → Detect collision → Jam → Back off → Retry', 'big');
    s.tag('sum2', 400, 345, 'Used on shared, half-duplex Ethernet (bus cable or hub)', 'note');
    s.tag('mf1', 400, 300, 'Rule: transmission time ≥ 2 × propagation delay', 'big');
    s.tag('mf2', 400, 345, 'A must still be sending when news of a collision at the far end comes back', 'note');
    s.tag('mf3', 400, 385, 'Classic 10 Mbps Ethernet: 512 bits = 64 bytes minimum frame', 'plain');
  },
  steps: [
    { text: 'The first rule is <b>carrier sense</b>, which simply means: <b>listen before you talk</b>. If the cable is quiet, send. If it is busy, wait. A hears silence, so it starts sending.',
      async run(s, a) { showAll(s, ['bus', 'A', 'B', 'D', 'dA', 'dB', 'dD', 'sA']); hideAll(s, ['fd', 'sD', 'prop', 'bang', 'jL', 'jR', 'cd']);
        s.setText('sA', '👂 Line idle? Yes → send'); s.at('fa', 'A'); s.show('fa');
        await s.move('fa', ['A', [120, 230], [300, 230]], 1300, a); } },
    { text: 'But a signal takes time to travel along the cable. PC D, at the far end, has not heard A yet. So D also thinks the line is free, and starts sending too.',
      async run(s, a) { hideAll(s, ['bang', 'jL', 'jR', 'cd']); showAll(s, ['sA', 'sD', 'fa', 'fd', 'prop']); s.setText('sA', '👂 Line idle? Yes → send');
        s.setText('sD', '👂 Seems idle → send'); s.at('fa', [300, 230]); s.at('fd', 'D');
        await Promise.all([s.move('fa', [[300, 230], [420, 230]], 1300, a), s.move('fd', ['D', [680, 230], [490, 230]], 1300, a)]);
        s.show('bang'); } },
    { text: 'Both PCs keep <b>listening while they send</b>. They notice the signal on the cable is not their own. That is <b>collision detection</b>. They stop at once, and send a short <b>jam signal</b>, so every station knows there was a collision.',
      async run(s, a) { hideAll(s, ['fa', 'fd', 'prop', 'bo1', 'bo2', 'bo3']); showAll(s, ['bang', 'sA', 'sD', 'cd']);
        s.setText('sA', '⚠ Collision! Stop + jam'); s.setText('sD', '⚠ Collision! Stop + jam');
        s.at('jL', [455, 230]); s.at('jR', [455, 230]); s.show('jL'); s.show('jR');
        await Promise.all([s.move('jL', [[455, 230], [60, 230]], 1300, a), s.move('jR', [[455, 230], [740, 230]], 1300, a)]);
        hideAll(s, ['jL', 'jR']); } },
    { text: 'Now each PC waits a <b>random</b> time before trying again. This is called <b>binary exponential backoff</b>. After the first collision, it picks 0 or 1 slot times. After each new collision the range doubles, so the chance of colliding again keeps falling.',
      run(s) { hideAll(s, ['bang', 'cd', 'jL', 'jR', 'ok', 'fa']); showAll(s, ['sA', 'sD', 'bo1', 'bo2', 'bo3']);
        s.setText('sA', '🎲 picks K = 0: wait 0 slots'); s.setText('sD', '🎲 picks K = 1: wait 1 slot'); } },
    { text: 'A picked the shorter wait, so it listens and sends first. When D\'s turn comes, D hears that the line is busy, so it waits. A\'s frame reaches B safely.',
      async run(s, a) { hideAll(s, ['bo1', 'bo2', 'bo3', 'sum1', 'sum2']); showAll(s, ['sA', 'sD', 'sB']);
        s.setText('sA', '👂 Idle → send'); s.setText('sD', '👂 Busy → wait'); s.setText('sB', '…');
        s.at('fa', 'A'); s.show('fa'); await s.move('fa', ['A', [120, 230], [400, 230], 'B'], 1700, a);
        s.hide('fa'); s.setText('sB', '✔ Got it'); s.show('ok'); s.hl('B'); } },
    { text: 'So <b>carrier sense with collision detection</b> is: listen, send, detect a collision, jam, back off, and retry. It was made for <b>shared</b> Ethernet: a bus cable or a hub, where devices work in <b>half duplex</b>.',
      run(s) { s.hl('B', false); hideAll(s, ['ok', 'fa', 'mf1', 'mf2', 'mf3']); showAll(s, ['sA', 'sB', 'sD', 'sum1', 'sum2']); } },
    { text: 'One more rule. A frame must be long enough that A is <b>still sending</b> when news of a collision comes back from the far end. That means the sending time must be at least twice the travel time. This is why Ethernet frames have a <b>minimum size of 64 bytes</b>.',
      run(s) { hideAll(s, ['sum1', 'sum2', 'ok', 'sA', 'sB', 'sD']); showAll(s, ['mf1', 'mf2', 'mf3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fullduplex',
  title: 'Switched, full-duplex Ethernet: no shared wire, so no collisions',
  build(s) {
    s.node('sw', 400, 205, '🔀', 'Switch', { w: 84, h: 64, iconSize: 30 });
    const P = [['A', 150, 95], ['B', 150, 315], ['C', 650, 95], ['D', 650, 315]];
    P.forEach(([id, x, y]) => { s.node(id, x, y, '🖥️', 'PC ' + id, SM); s.link('k' + id, id, 'sw'); });
    s.tag('tT', 400, 28, 'Each PC has its own cable to its own switch port', 'note');
    s.packet('up', 'out', BLUE); s.packet('down', 'in', GREEN);
    s.tag('fd', 400, 396, 'Full duplex: separate wire pairs for sending and receiving → both at once', 'good');
    [['AD', 'A', 'D', BLUE], ['BC', 'B', 'C', GREEN], ['CA', 'C', 'A', AMBER], ['DB', 'D', 'B', RED]].forEach(([id, f, t, c]) => s.packet(id, f + ' → ' + t, c));
    s.tag('nc', 400, 396, '✔ All four send at once: no collisions, nobody shares a wire', 'good');
    s.packet('q1', 'A → C', BLUE); s.packet('q2', 'B → C', GREEN);
    s.tag('buf', 400, 396, 'Two frames for C? The switch queues one in memory: waiting, not a collision', 'note');
    s.tag('c1', 400, 300, 'Full duplex → CSMA/CD is not used', 'big');
    s.tag('c2', 400, 345, 'CSMA/CD matters only in half duplex: hubs, old shared cables', 'note');
    s.tag('c3', 400, 385, '10 Gbps and faster Ethernet: full duplex only, no CSMA/CD at all', 'plain');
  },
  steps: [
    { text: 'Today, Ethernet looks different. Every PC has its <b>own cable</b> to its own port on a <b>switch</b>, as you saw in Lesson 16. There is no shared bus any more.',
      run(s) { showAll(s, ['sw', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD', 'tT']); } },
    { text: 'The cable has separate wire pairs for sending and for receiving. So a PC can send and receive <b>at the same time</b>. This is called <b>full duplex</b>. Nothing on the link can collide.',
      async run(s, a) { hideAll(s, ['AD', 'BC', 'CA', 'DB', 'q1', 'q2', 'buf', 'nc']); s.show('fd');
        s.at('up', 'A'); s.at('down', 'sw'); s.show('up'); s.show('down');
        await Promise.all([s.move('up', ['A', 'sw'], 1400, a), s.move('down', ['sw', 'A'], 1400, a)]);
        hideAll(s, ['up', 'down']); s.hl('kA'); } },
    { text: 'Now all four PCs send at the same moment. The switch forwards each frame to the right port. There are <b>no collisions</b>, because no two devices share the same wire.',
      async run(s, a) { s.hl('kA', false); hideAll(s, ['up', 'down', 'fd', 'q1', 'q2', 'buf']);
        const R = [['AD', 'A', 'D'], ['BC', 'B', 'C'], ['CA', 'C', 'A'], ['DB', 'D', 'B']];
        R.forEach(([p, f]) => { s.at(p, f); s.show(p); });
        await Promise.all(R.map(([p, f, t]) => s.move(p, [f, 'sw', t], 2000, a)));
        R.forEach(([p]) => s.hide(p)); s.show('nc'); } },
    { text: 'What if two frames go to the <b>same</b> port at once? The switch keeps one in its memory, called a buffer, and sends it right after the other. The frame waits a little. It does not collide.',
      async run(s, a) { hideAll(s, ['nc', 'AD', 'BC', 'CA', 'DB', 'c1', 'c2', 'c3']); s.show('buf');
        s.at('q1', 'A'); s.at('q2', 'B'); s.show('q1'); s.show('q2');
        await Promise.all([s.move('q1', ['A', 'sw', 'C'], 1500, a), s.move('q2', ['B', [400, 245]], 1100, a)]);
        await s.wait(500, a); await s.move('q2', [[400, 245], 'sw', 'C'], 1100, a); hideAll(s, ['q1', 'q2']); } },
    { text: 'So on a switched, full-duplex link, <b>collision detection is not used</b>. It matters only in half duplex, like hubs and old shared cables. Ethernet at 10 gigabits per second and faster does not support half duplex at all.',
      run(s) { hideAll(s, ['buf', 'q1', 'q2']); showAll(s, ['c1', 'c2', 'c3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'wifi',
  title: 'Wi-Fi (IEEE 802.11): why it cannot detect collisions, and the hidden node problem',
  build(s) {
    s.ring('rA', 250, 225, 180, "A's radio range", BLUE);
    s.ring('rC', 550, 225, 180, "C's radio range", RED);
    s.node('A', 250, 225, '💻', 'Laptop A', SM);
    s.node('AP', 400, 225, '📶', 'Access point', SM);
    s.node('C', 550, 225, '💻', 'Laptop C', SM);
    s.tag('tT', 400, 25, 'Wi-Fi = IEEE 802.11 · every device shares the same air', 'note');
    s.tag('sA', 225, 165, '', 'note'); s.tag('sC', 575, 165, '', 'note');
    s.tag('n1', 400, 335, '📢 While a radio transmits, its own signal drowns out everything else', 'bad');
    s.tag('n2', 400, 372, 'So Wi-Fi cannot detect a collision while sending', 'note');
    s.tag('h1', 400, 335, 'A and C both reach the access point, but they cannot hear each other', 'bad');
    s.packet('pa', 'A → AP', BLUE); s.packet('pc', 'C → AP', RED);
    s.tag('bang', 400, 118, '💥 Collision at the AP', 'big');
    s.tag('h2', 400, 372, 'Both thought the air was free, and neither knows: the hidden node problem', 'note');
    s.tag('f1', 400, 335, 'Fix: avoid collisions (CSMA/CA) + an ACK for every frame', 'good');
    s.tag('f2', 400, 372, 'No ACK = assume it was lost and retry · RTS/CTS helps with hidden nodes', 'plain');
  },
  steps: [
    { text: '<b>Wi-Fi</b> is the wireless LAN. Its rules are the IEEE standard <b>802.11</b>. Laptops talk to an <b>access point</b> by radio, and all of them share the same channel in the air.',
      run(s) { showAll(s, ['A', 'AP', 'C', 'tT']); } },
    { text: 'Why not use collision detection, like Ethernet? A radio\'s own signal is far stronger than anything it could hear from others. So while it is sending, it <b>cannot</b> hear a collision.',
      run(s) { hideAll(s, ['rA', 'rC', 'h1', 'h2', 'pa', 'pc', 'bang', 'sC']); showAll(s, ['n1', 'n2', 'sA']); s.setText('sA', '📢 sending…'); } },
    { text: 'There is a second problem. This circle is A\'s radio range. The access point is inside it, but laptop C is <b>outside</b>. So A cannot hear C at all.',
      run(s) { hideAll(s, ['n1', 'n2', 'sA', 'sC', 'rC', 'pa', 'pc', 'bang', 'h2']); showAll(s, ['rA', 'h1']); } },
    { text: 'C also cannot hear A. Both listen, both hear silence, and both send to the access point. The frames <b>collide at the access point</b>, and neither laptop knows. This is the <b>hidden node problem</b>.',
      async run(s, a) { hideAll(s, ['h1', 'bang', 'f1', 'f2']); showAll(s, ['rA', 'rC', 'sA', 'sC', 'h2']);
        s.setText('sA', '👂 quiet → send'); s.setText('sC', '👂 quiet → send');
        s.at('pa', 'A'); s.at('pc', 'C'); s.show('pa'); s.show('pc');
        await Promise.all([s.move('pa', ['A', [372, 205]], 1300, a), s.move('pc', ['C', [428, 245]], 1300, a)]);
        s.show('bang'); s.hl('AP'); } },
    { text: 'So Wi-Fi does not try to detect collisions. It tries to <b>avoid</b> them. This is called <b>collision avoidance</b>. And the receiver sends an acknowledgement for every frame. If no acknowledgement comes back, the sender assumes the frame was lost, and tries again.',
      run(s) { s.hl('AP', false); hideAll(s, ['pa', 'pc', 'bang', 'h2', 'sA', 'sC']); showAll(s, ['rA', 'rC', 'f1', 'f2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'csmaca',
  title: 'CSMA/CA in Wi-Fi: sense, wait (DIFS), random backoff, send, ACK',
  build(s) {
    s.node('A', 110, 115, '💻', 'Laptop A', SM);
    s.node('B', 110, 245, '💻', 'Laptop B', SM);
    s.node('AP', 690, 180, '📶', 'Access point', SM);
    s.tag('cA', 280, 115, '', 'note'); s.tag('cB', 280, 245, '', 'note');
    s.tag('st', 470, 32, '', 'note');
    s.tag('tl', 400, 312, 'The channel over time ↓', 'plain');
    const T = [['busy', 90, 120, 'Busy', '#475569'], ['difs', 195, 80, 'DIFS', '#7c3aed'], ['bo', 320, 160, 'Backoff', '#d97706'],
      ['data', 495, 180, "A's DATA", '#2563eb'], ['sifs', 615, 50, 'SIFS', '#7c3aed'], ['ack', 707.5, 125, 'ACK', '#16a34a']];
    T.forEach(([id, x, w, l, c]) => s.bar(id, x, 350, w, 40, l, c));
    s.tag('arrow', 400, 392, 'time →', 'plain');
    s.packet('pd', 'DATA', BLUE); s.packet('pk', 'ACK', GREEN);
  },
  steps: [
    { text: 'In Wi-Fi, a device first <b>listens</b>. Here the channel is busy, because someone else is sending. Laptops A and B both want to send, so both wait.',
      run(s) { showAll(s, ['A', 'B', 'AP', 'cA', 'cB', 'st', 'tl', 'arrow', 'busy']); hideAll(s, ['difs', 'bo', 'data', 'sifs', 'ack', 'pd', 'pk']);
        s.setText('st', '📡 Channel busy → A and B wait'); s.setText('cA', 'wants to send'); s.setText('cB', 'wants to send'); } },
    { text: 'The channel becomes free. Every device waits a short, fixed gap first. This gap is called <b>DIFS</b>. It is the same for everyone.',
      run(s) { showAll(s, ['busy', 'difs']); hideAll(s, ['bo', 'data', 'sifs', 'ack', 'pd', 'pk']);
        s.setText('st', 'Channel idle → wait a fixed gap (DIFS)'); s.setText('cA', 'waiting DIFS'); s.setText('cB', 'waiting DIFS'); } },
    { text: 'Then each device picks a <b>random</b> number of time slots, and counts down while the channel stays idle. A picked 2, and B picked 5. A reaches zero first.',
      async run(s, a) { showAll(s, ['busy', 'difs', 'bo']); hideAll(s, ['data', 'sifs', 'ack', 'pd', 'pk']);
        s.setText('st', 'Random backoff: count down while idle');
        for (let k = 0; k <= 2; k++) { s.setText('cA', '🎲 backoff: ' + (2 - k)); s.setText('cB', '🎲 backoff: ' + (5 - k)); await s.wait(700, a); }
        s.setText('cA', '🎲 backoff: 0 → send!'); s.setText('cB', '🎲 backoff: 3'); s.hl('A'); } },
    { text: 'A sends its frame. B hears that the channel is busy again, so it <b>freezes</b> its counter at 3. It does not pick a new number.',
      async run(s, a) { s.hl('A', false); showAll(s, ['busy', 'difs', 'bo', 'data']); hideAll(s, ['sifs', 'ack', 'pk']);
        s.setText('st', 'A sends · B senses busy'); s.setText('cA', 'sending…'); s.setText('cB', '⏸ busy → frozen at 3');
        s.at('pd', 'A'); s.show('pd'); await s.move('pd', ['A', 'AP'], 1500, a); s.hide('pd'); } },
    { text: 'The access point waits a very short gap, called <b>SIFS</b>, and sends back an <b>acknowledgement</b>, or ACK. Now A knows the frame arrived. If no ACK comes, A assumes a collision, and retries with a bigger random range.',
      async run(s, a) { showAll(s, ['busy', 'difs', 'bo', 'data', 'sifs', 'ack']); s.hide('pd');
        s.setText('st', 'AP waits SIFS → sends ACK'); s.setText('cB', '⏸ frozen at 3');
        s.at('pk', 'AP'); s.show('pk'); await s.move('pk', ['AP', 'A'], 1500, a); s.hide('pk');
        s.setText('cA', '✔ ACK received'); s.hl('A'); } },
    { text: 'Later, B continues from 3. So the steps are: <b>sense, wait, random backoff, send, and get an ACK</b>. That is <b>CSMA/CA</b>, carrier sense multiple access with collision avoidance.',
      run(s) { s.hl('A', false); hideAll(s, ['pd', 'pk']); showAll(s, ['busy', 'difs', 'bo', 'data', 'sifs', 'ack']);
        s.setText('st', 'Sense → wait DIFS → random backoff → send → ACK'); s.setText('cA', '✔ done'); s.setText('cB', 'next: resumes from 3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rtscts',
  title: 'Optional RTS/CTS: the access point tells hidden nodes to stay quiet',
  build(s) {
    s.ring('rA', 250, 225, 180, "A's radio range", BLUE);
    s.ring('rC', 550, 225, 180, "C's radio range", RED);
    s.node('A', 250, 225, '💻', 'Laptop A', SM);
    s.node('AP', 400, 225, '📶', 'Access point', SM);
    s.node('C', 550, 225, '💻', 'Laptop C', SM);
    s.tag('tT', 400, 25, 'RTS / CTS: an optional handshake before a big frame', 'note');
    s.tag('sA', 225, 165, '', 'note'); s.tag('sC', 575, 165, '', 'note');
    s.packet('rts', 'RTS', AMBER); s.packet('ctsA', 'CTS', PURPLE); s.packet('ctsC', 'CTS', PURPLE);
    s.packet('dat', 'DATA', BLUE); s.packet('ack', 'ACK', GREEN);
    s.tag('b', 400, 350, '', 'note');
    s.tag('b2', 400, 386, '', 'plain');
  },
  steps: [
    { text: 'Remember the hidden node problem. A and C cannot hear each other, but both reach the access point. <b>RTS and CTS</b> is an optional fix.',
      run(s) { showAll(s, ['rA', 'rC', 'A', 'AP', 'C', 'tT', 'b']); hideAll(s, ['sA', 'sC', 'b2', 'rts', 'ctsA', 'ctsC', 'dat', 'ack']);
        s.setText('b', 'A and C are hidden from each other'); } },
    { text: 'Before a big frame, A sends a tiny <b>request to send</b> to the access point. It says how long A wants the channel.',
      async run(s, a) { showAll(s, ['sA', 'b', 'b2']); hideAll(s, ['sC', 'ctsA', 'ctsC', 'dat', 'ack']);
        s.setText('sA', 'RTS: may I send?'); s.setText('b', 'RTS = Request To Send (a tiny frame with a duration)'); s.setText('b2', 'C cannot hear it: C is out of A\'s range');
        s.at('rts', 'A'); s.show('rts'); await s.move('rts', ['A', 'AP'], 1200, a); s.hide('rts'); } },
    { text: 'The access point answers with <b>clear to send</b>. Everyone in the access point\'s range hears it, <b>including C</b>. So C knows it must stay quiet for that time.',
      async run(s, a) { hideAll(s, ['rts', 'dat', 'ack']); showAll(s, ['sA', 'sC', 'b', 'b2']); s.setText('sA', 'RTS: may I send?'); s.setText('sC', '…');
        s.setText('b', 'CTS = Clear To Send: heard by everyone in the AP\'s range'); s.setText('b2', 'C hears the CTS too, so it stays silent for that time');
        s.at('ctsA', 'AP'); s.at('ctsC', 'AP'); s.show('ctsA'); s.show('ctsC');
        await Promise.all([s.move('ctsA', ['AP', 'A'], 1200, a), s.move('ctsC', ['AP', 'C'], 1200, a)]);
        hideAll(s, ['ctsA', 'ctsC']); s.setText('sA', '✔ CTS: go ahead'); s.setText('sC', '🤫 CTS heard: I wait'); } },
    { text: 'Now A sends its data with no interruption from C, and the access point replies with an ACK.',
      async run(s, a) { hideAll(s, ['ctsA', 'ctsC']); showAll(s, ['sA', 'sC', 'b', 'b2']); s.setText('sC', '🤫 CTS heard: I wait'); s.setText('sA', 'sending DATA…');
        s.setText('b', 'DATA, then ACK: no collision from C'); s.setText('b2', 'RTS → CTS → DATA → ACK');
        s.at('dat', 'A'); s.show('dat'); await s.move('dat', ['A', 'AP'], 1300, a); s.hide('dat');
        s.at('ack', 'AP'); s.show('ack'); await s.move('ack', ['AP', 'A'], 1100, a); s.hide('ack'); s.setText('sA', '✔ ACK received'); } },
    { text: 'RTS and CTS cost extra time. So they are <b>optional</b>, and are usually used only for big frames, or when hidden nodes cause many collisions.',
      run(s) { hideAll(s, ['rts', 'ctsA', 'ctsC', 'dat', 'ack']); showAll(s, ['sA', 'sC', 'b', 'b2']); s.setText('sA', '✔ ACK received'); s.setText('sC', 'free to send again');
        s.setText('b', 'Optional: extra overhead, so used mainly for big frames'); s.setText('b2', 'Basic CSMA/CA (with ACKs) is always used; RTS/CTS is extra'); } },
  ]
},
];
