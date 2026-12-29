/* Lesson 28: Flow Control vs Congestion Control (TCP): animated scenes
 * cwnd numbers follow the per-RTT model used in textbooks and GATE (window in segments, one value per round trip):
 * slow start doubles cwnd each RTT (capped at ssthresh), congestion avoidance adds 1 per RTT,
 * 3 duplicate ACKs (Reno) -> ssthresh = cwnd/2 and cwnd = ssthresh, timeout -> ssthresh = cwnd/2 and cwnd = 1 (RFC 5681).
 * The sawtooth values were re-checked by a script: 1 2 4 8 16 17 18 19 20 | 10 11 12 | 1 2 4 6 7 8.
 * Chart colours: slow start #338ced, congestion avoidance #e76624 (checked for colour-blind separation on the dark stage).
 */
const COL = { seg: '#38bdf8', ack: '#4ade80', lost: '#f87171', ss: '#338ced', ca: '#e76624', empty: '#1e293b', full: '#2563eb', red: '#7f1d1d' };
const fill = (s, id, c) => { s.items[id].g.querySelector('rect').setAttribute('fill', c); };
const paint = (s, id, c) => { s.items[id].g.style.stroke = c; };
const SM = { w: 80, h: 60, iconSize: 28 };
const RY = [76, 156, 236, 316];          // slow start rows (data line y; ACK line = y + 28)
const XS = { w: 56, h: 44, iconSize: 22 };
// Fly several packets: list of [id, path, ms, delay]. Each packet is hidden again when it arrives.
function fly(s, a, list) {
  return Promise.all(list.map(([id, path, ms, delay]) => s.wait(delay || 0, a).then(() => {
    s.at(id, path[0]); s.show(id); return s.move(id, path, ms, a);
  }).then(() => s.hide(id))));
}
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'two',
  title: 'Two different overloads: the receiver\'s buffer vs a router\'s queue',
  build(s) {
    s.tag('lT', 200, 24, 'Problem 1: the RECEIVER is slow', 'title');
    s.tag('rT', 600, 24, 'Problem 2: the NETWORK is busy', 'title');
    s.link('div', [400, 44], [400, 338], { dashed: true });
    // Left: fast server -> slow phone with a 4-slot receive buffer
    s.node('srv', 75, 110, '🗄️', 'Fast server', SM);
    s.node('ph', 300, 110, '📱', 'Phone', SM);
    s.link('l1', [117, 110], [258, 110]);
    s.tag('slow', 300, 60, '🐢 its app reads slowly', 'plain');
    for (let i = 0; i < 4; i++) s.bar('b' + i, 300, 285 - i * 27, 96, 23, '', COL.empty);
    s.tag('bufT', 300, 313, 'receive buffer (4 slots)', 'plain');
    for (let i = 0; i < 5; i++) s.packet('p' + i, 'seg', COL.seg);
    s.tag('dropL', 175, 200, '✖ no room: dropped', 'bad');
    s.packet('rw', 'ACK · rwnd = 0', COL.ack);
    s.tag('fixL', 205, 360, 'Fix: receiver says how much room is left', 'good');
    // Right: three senders -> one router queue -> one link
    s.node('s1', 460, 75, '💻', '', XS);
    s.node('s2', 460, 150, '📱', '', XS);
    s.node('s3', 460, 225, '🖥️', '', XS);
    s.tag('many', 460, 268, 'many senders', 'plain');
    s.node('rt', 600, 150, '🔀', 'Router', { w: 70, h: 54, iconSize: 26 });
    s.node('ds', 735, 150, '🗄️', 'Server', { w: 62, h: 50, iconSize: 24 });
    s.link('r1', [488, 78], [565, 140]);
    s.link('r2', [488, 150], [565, 150]);
    s.link('r3', [488, 222], [565, 160]);
    s.link('r4', [635, 150], [704, 150]);
    s.tag('one', 670, 128, 'one link', 'plain');
    for (let i = 0; i < 5; i++) s.bar('q' + i, 560 + i * 20, 236, 16, 28, '', COL.empty);
    s.tag('qT', 600, 266, 'router queue', 'plain');
    for (let i = 0; i < 8; i++) s.packet('x' + i, 'pkt', COL.seg);
    s.tag('dropR', 600, 300, '✖ queue full: packets dropped', 'bad');
    s.tag('fixR', 598, 360, 'Fix: senders sense loss and slow down', 'good');
    s.tag('sum', 400, 396, 'Flow control protects the RECEIVER · Congestion control protects the NETWORK', 'note');
  },
  steps: [
    { text: 'A sender can be too fast in two ways. On the left, the <b>receiver</b> is slow. On the right, the <b>network</b> in the middle is too busy. TCP has a separate fix for each.',
      run(s) { showAll(s, ['lT', 'rT', 'div', 'srv', 'ph', 'l1', 'slow', 'b0', 'b1', 'b2', 'b3', 'bufT', 's1', 's2', 's3', 'many', 'rt', 'ds', 'r1', 'r2', 'r3', 'r4', 'one', 'q0', 'q1', 'q2', 'q3', 'q4', 'qT']); } },
    { text: 'Left side. A fast server sends to a phone. The phone keeps the arriving data in its <b>receive buffer</b> until the app reads it. The app is slow, so the four slots fill up, and the fifth segment has nowhere to go. It is dropped.',
      async run(s, a) {
        await fly(s, a, [0, 1, 2, 3].map(i => ['p' + i, ['srv', 'ph', 'b' + i], 1300, i * 280]).concat([['p4', ['srv', [252, 110]], 1000, 1250]]));
        [0, 1, 2, 3].forEach(i => fill(s, 'b' + i, COL.full)); s.show('dropL'); } },
    { text: 'This problem is easy to fix, because the receiver knows its own buffer. In every acknowledgement, it tells the sender how much room is left. This number is the <b>receive window</b>. Here it says zero, so the sender waits. That is <b>flow control</b>.',
      async run(s, a) { s.at('rw', 'ph'); s.show('rw'); await s.move('rw', ['ph', 'srv'], 1400, a); s.hide('rw'); s.show('fixL'); } },
    { text: 'Right side. Three senders each send at a speed that would be fine on its own. But all their packets must leave the router on <b>one link</b>. The router holds the extra packets in a <b>queue</b>. The queue fills up, and new packets are dropped. This is <b>congestion</b>.',
      async run(s, a) {
        const src = ['s1', 's2', 's3'];
        await fly(s, a, [0, 1, 2, 3, 4, 5, 6, 7].map(i => ['x' + i, i < 5 ? [src[i % 3], 'rt', 'q' + i] : [src[i % 3], 'rt'], 1200, i * 200]));
        [0, 1, 2, 3, 4].forEach(i => fill(s, 'q' + i, COL.red)); s.show('dropR'); } },
    { text: 'Here no single receiver is slow, and no one tells each sender the right speed. So every TCP sender must <b>work it out by itself</b>. It watches for lost packets and late acknowledgements, and slows down when it sees them. That is <b>congestion control</b>.',
      run(s) { s.show('fixR'); s.hl('rt'); } },
    { text: 'So remember the difference. Flow control protects the <b>receiver</b>, and the receiver tells the sender directly. Congestion control protects the <b>network</b>, and the sender has to guess from signs like loss. TCP runs both at the same time.',
      run(s) { s.hl('rt', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'collapse',
  title: 'Congestion collapse: more traffic, less useful data',
  build(s) {
    s.link('ax', [110, 330], [720, 330]);
    s.link('ay', [110, 330], [110, 70]);
    s.tag('yT', 140, 50, 'Useful data delivered (goodput) ↑', 'plain');
    s.tag('xT', 415, 352, 'Total traffic everyone tries to send (offered load) →', 'plain');
    s.link('cap', [110, 130], [720, 130], { dashed: true });
    s.tag('capT', 680, 148, 'link capacity', 'plain');
    s.link('up', [110, 330], [390, 132]);
    s.link('c1', [390, 132], [500, 170]);
    s.link('c2', [500, 170], [600, 250]);
    s.link('c3', [600, 250], [700, 310]);
    s.link('ok', [390, 132], [720, 132]);
    s.tag('knee', 250, 105, 'link full → queues and delay grow', 'note');
    s.tag('col', 470, 300, 'congestion collapse: resends add load', 'bad');
    s.tag('okT', 590, 105, 'with congestion control: stays near capacity', 'good');
    s.tag('hist', 415, 388, 'October 1986: 32 kbps fell to 40 bps (Jacobson and Karels, 1988)', 'note');
  },
  steps: [
    { text: 'What happens when everyone sends more and more? Across: the total traffic that all senders offer. Up: the <b>useful</b> data that really arrives. At first, more sending means more useful data. The line rises.',
      run(s) { showAll(s, ['ax', 'ay', 'yT', 'xT', 'cap', 'capT']); paint(s, 'up', COL.ss); s.show('up'); } },
    { text: 'Then the bottleneck link is full. Sending more cannot deliver more. The extra packets wait in router queues, so <b>delay</b> grows. When the queues are full, packets are <b>dropped</b>.',
      run(s) { s.show('knee'); } },
    { text: 'Without congestion control, senders resend every lost packet and keep sending at full speed. The resends add even more load, so even more packets are dropped. Useful data falls towards zero. This is called <b>congestion collapse</b>.',
      async run(s, a) { ['c1', 'c2', 'c3'].forEach(n => paint(s, n, COL.ca));
        for (const n of ['c1', 'c2', 'c3']) { s.show(n); await s.wait(500, a); } s.show('col'); } },
    { text: 'This really happened. In October 1986, the throughput between two sites about four hundred yards apart fell from thirty two kilobits per second to forty bits per second, a thousand times less. A 1988 paper by Van Jacobson and Michael Karels described the fix.',
      run(s) { s.show('hist'); } },
    { text: 'The fix is <b>congestion control</b> in TCP. When the network shows signs of overload, every sender slows down instead of pushing harder. The internet\'s guide to congestion control says that it is these TCP algorithms that prevent congestion collapse. The useful data stays near the capacity.',
      run(s) { paint(s, 'ok', COL.ss); s.show('ok'); s.hl('ok'); s.show('okT'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'window',
  title: 'The sender\'s real limit: the smaller of rwnd and cwnd',
  build(s) {
    s.node('snd', 90, 140, '💻', 'Sender', SM);
    s.node('rcv', 710, 140, '📱', 'Receiver', SM);
    s.link('ln', [132, 140], [668, 140]);
    s.tag('brain', 225, 72, '🧠 cwnd lives only in the sender', 'note');
    s.packet('ack', 'ACK · rwnd = 64 KB', COL.ack);
    s.packet('ack2', 'ACK · rwnd = 4 KB', COL.ack);
    for (let i = 0; i < 3; i++) s.packet('d' + i, 'data', COL.seg);
    s.tag('rwL', 150, 230, 'rwnd: receiver tells', 'plain');
    s.tag('cwL', 150, 275, 'cwnd: sender guesses', 'plain');
    // bars start at x = 240, 4 px per KB (case 3: 4 px per 1000 bytes)
    const bar = (id, kb, y, c, v) => { const w = Math.max(6, kb * 4); s.bar(id, 240 + w / 2, y, w, 26, '', c); s.tag(id + 'V', 240 + w + 42, y, v, 'plain'); };
    bar('rw1', 64, 230, COL.ack, '64 KB'); bar('cw1', 10, 275, COL.ca, '10 KB');
    bar('rw2', 4, 230, COL.ack, '4 KB'); bar('cw2', 40, 275, COL.ca, '40 KB');
    bar('rw3', 14, 230, COL.ack, '14,000 B'); bar('cw3', 12, 275, COL.ca, '12,000 B');
    s.tag('res1', 400, 322, 'may have in flight = min(64, 10) = 10 KB', 'big');
    s.tag('res2', 400, 322, 'may have in flight = min(4, 40) = 4 KB', 'big');
    s.tag('res3', 400, 322, 'min(14,000, 12,000) = 12,000 bytes', 'big');
    s.tag('lim1', 590, 72, 'the NETWORK is the limit', 'bad');
    s.tag('lim2', 590, 72, 'the RECEIVER is the limit', 'bad');
    s.tag('c1', 400, 366, 'rwnd = 20,000 buffer − 6,000 unread = 14,000 · cwnd = 12,000', 'plain');
    s.tag('c2', 400, 396, '12,000 − 3,000 already in flight = 9,000 more bytes', 'good');
  },
  steps: [
    { text: 'The sender keeps <b>two</b> limits. The first is the <b>receive window</b>, from Lesson 20. The receiver writes it in every acknowledgement: the free room in its buffer. Here it says sixty four kilobytes.',
      async run(s, a) { showAll(s, ['snd', 'rcv', 'ln', 'rwL']); s.at('ack', 'rcv'); s.show('ack'); await s.move('ack', ['rcv', 'snd'], 1400, a); s.hide('ack'); s.show('rw1'); s.show('rw1V'); } },
    { text: 'The second is the <b>congestion window</b>. Nobody sends this number. The sender keeps it in its own memory, as its <b>guess</b> of how much the network can carry right now. Here the guess is ten kilobytes.',
      run(s) { showAll(s, ['brain', 'cwL', 'cw1', 'cw1V']); } },
    { text: 'The rule: the sender may have only the <b>smaller</b> of the two in flight, meaning sent but not yet acknowledged. The receiver allows sixty four, the network guess is ten. So the network is the limit: ten kilobytes.',
      async run(s, a) { s.show('res1'); s.show('lim1'); s.hl('cw1');
        await fly(s, a, [0, 1, 2].map(i => ['d' + i, ['snd', 'rcv'], 1300, i * 300])); } },
    { text: 'Now the phone gets busy. Its receive window drops to four kilobytes, while the congestion window has grown to forty. Now the <b>receiver</b> is the limit: four kilobytes. Whichever is smaller always wins.',
      async run(s, a) { hideAll(s, ['rw1', 'rw1V', 'cw1', 'cw1V', 'res1', 'lim1']);
        s.at('ack2', 'rcv'); s.show('ack2'); await s.move('ack2', ['rcv', 'snd'], 1300, a); s.hide('ack2');
        showAll(s, ['rw2', 'rw2V', 'cw2', 'cw2V', 'res2', 'lim2']); s.hl('rw2'); } },
    { text: 'A typical exam question. The receive buffer is twenty thousand bytes, and six thousand are still unread, so the receive window is fourteen thousand. The congestion window is twelve thousand. The smaller one is twelve thousand. Three thousand bytes are already in flight, so the sender can send <b>nine thousand</b> more.',
      run(s) { hideAll(s, ['rw2', 'rw2V', 'cw2', 'cw2V', 'res2', 'lim2']); showAll(s, ['rw3', 'rw3V', 'cw3', 'cw3V', 'res3', 'c1', 'c2']); s.hl('cw3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'slowstart',
  title: 'Slow start: +1 segment per ACK, so cwnd doubles every round trip',
  build(s) {
    s.tag('sT', 150, 28, '💻 Sender', 'title');
    s.tag('rT', 470, 28, '🗄️ Receiver', 'title');
    s.link('sl', [150, 48], [150, 352]);
    s.link('rl', [470, 48], [470, 352]);
    const Y = RY, N = [1, 2, 4, 8];
    Y.forEach((y, k) => {
      s.tag('row' + k, 78, y + 14, 'RTT ' + (k + 1) + ' · cwnd ' + N[k], 'plain');
      s.link('dl' + k, [150, y], [470, y]); s.link('al' + k, [470, y + 28], [150, y + 28]);
      s.tag('dT' + k, 310, y - 14, N[k] === 1 ? '1 segment' : N[k] + ' segments', 'plain');
      s.tag('aT' + k, 310, y + 40, N[k] + (N[k] === 1 ? ' ACK' : ' ACKs') + ' → cwnd ' + N[k] + ' + ' + N[k] + ' = ' + 2 * N[k], 'plain');
      for (let i = 0; i < N[k]; i++) { s.packet('p' + k + '_' + i, String(N[k] - 1 + i + 1), COL.seg); s.packet('a' + k + '_' + i, 'ACK', COL.ack); }
    });
    // bar chart of cwnd per RTT
    s.tag('chT', 668, 95, 'cwnd in segments', 'plain');
    s.link('base', [582, 345], [772, 345]);
    N.forEach((n, k) => { const x = 600 + k * 45, h = n * 18;
      s.bar('c' + k, x, 345 - h / 2, 34, h, '', COL.ss);
      s.tag('cv' + k, x, 345 - h - 15, String(n), 'plain');
      s.tag('cx' + k, x, 360, String(k + 1), 'plain'); });
    s.tag('cxT', 668, 390, 'round trip →', 'plain');
    s.link('th', [592, 201], [772, 201], { dashed: true });
    s.tag('thT', 545, 201, 'ssthresh', 'note');
    s.tag('why', 380, 396, '"Slow" = starts small. Early TCP sent a whole window at once.', 'note');
    s.tag('next', 380, 396, 'cwnd reaches ssthresh → switch to congestion avoidance', 'good');
  },
  steps: [
    { text: 'A new connection does not know how fast the network is. So TCP starts small and <b>probes</b>. This first phase is called <b>slow start</b>. Here the congestion window starts at one segment, so one segment is sent in the first round trip.',
      async run(s, a) { showAll(s, ['sT', 'rT', 'sl', 'rl', 'chT', 'base', 'row0', 'dT0']); paint(s, 'dl0', COL.seg);
        await fly(s, a, [['p0_0', [[150, 76], [470, 76]], 1100, 0]]); s.show('dl0'); s.show('c0'); s.show('cv0'); s.show('cx0'); } },
    { text: 'The rule in slow start: for every acknowledgement that arrives, the congestion window grows by <b>one</b> segment. One ack comes back, so the window becomes two.',
      async run(s, a) { paint(s, 'al0', COL.ack); await fly(s, a, [['a0_0', [[470, 104], [150, 104]], 1000, 0]]); showAll(s, ['al0', 'aT0']);
        showAll(s, ['row1', 'dT1']); paint(s, 'dl1', COL.seg);
        await fly(s, a, [0, 1].map(i => ['p1_' + i, [[150, 156], [470, 156]], 1100, i * 200])); s.show('dl1'); showAll(s, ['c1', 'cv1', 'cx1']); } },
    { text: 'Two acks come back, so plus two: the window becomes four. Four acks: it becomes eight. Plus one for every ack means the window <b>doubles</b> every round trip. One, two, four, eight. That is <b>exponential</b> growth.',
      async run(s, a) {
        for (const k of [1, 2]) { const y = RY[k] + 28, n = [1, 2, 4, 8][k];
          paint(s, 'al' + k, COL.ack);
          await fly(s, a, [...Array(n).keys()].map(i => ['a' + k + '_' + i, [[470, y], [150, y]], 900, i * 130])); showAll(s, ['al' + k, 'aT' + k]);
          const k2 = k + 1, y2 = RY[k2], n2 = [1, 2, 4, 8][k2];
          showAll(s, ['row' + k2, 'dT' + k2]); paint(s, 'dl' + k2, COL.seg);
          await fly(s, a, [...Array(n2).keys()].map(i => ['p' + k2 + '_' + i, [[150, y2], [470, y2]], 900, i * 110])); s.show('dl' + k2); showAll(s, ['c' + k2, 'cv' + k2, 'cx' + k2]); }
        s.show('cxT'); } },
    { text: 'So why is it called slow? Because early TCP sent a whole receive window at once, and that helped cause the collapse you just saw. Slow start begins <b>small</b> instead. Textbooks and exams start at one segment. Real systems today usually start with up to ten.',
      run(s) { s.show('why'); } },
    { text: 'Doubling cannot go on forever. When the window reaches a limit called the <b>slow start threshold</b>, here eight, TCP stops doubling and switches to careful growth. That is the next scene.',
      run(s) { s.hide('why'); showAll(s, ['th', 'thT', 'next']); s.hl('c3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sawtooth',
  title: 'The cwnd graph, round by round: slow start, threshold, AIMD, loss (TCP Reno)',
  build(s) {
    const V = [1, 2, 4, 8, 16, 17, 18, 19, 20, 10, 11, 12, 1, 2, 4, 6, 7, 8];
    const SS = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0];
    const L = 75, STEP = 38.5, BASE = 350, K = 11;
    const cx = i => L + (i + 0.5) * STEP, y = v => BASE - v * K;
    s.link('ax', [L, BASE], [768, BASE]);
    s.tag('yT', 40, 130, 'cwnd', 'plain');
    s.tag('xT', 120, 394, 'round trip →', 'plain');
    V.forEach((v, i) => {
      s.bar('b' + i, cx(i), BASE - v * K / 2, 28, v * K, '', SS[i] ? COL.ss : COL.ca);
      s.tag('v' + i, cx(i), y(v) - 14, String(v), 'plain');
      s.tag('n' + i, cx(i), 366, String(i + 1), 'plain');
    });
    s.link('t16', [L, y(16)], [L + 9 * STEP, y(16)], { dashed: true });
    s.link('t10', [L + 9 * STEP, y(10)], [L + 12 * STEP, y(10)], { dashed: true });
    s.link('t6', [L + 12 * STEP, y(6)], [768, y(6)], { dashed: true });
    s.tag('ph1', L + 2.5 * STEP, 56, 'slow start (ssthresh 16)', 'plain');
    s.tag('ph2', L + 7 * STEP, 56, 'avoidance +1', 'plain');
    s.tag('ph3', L + 10.5 * STEP, 56, 'ssthresh 10', 'plain');
    s.tag('ph4', L + 15 * STEP, 56, 'slow start (ssthresh 6)', 'plain');
    s.tag('ev1', L + 9 * STEP, 87, '3 dup ACKs', 'bad');
    s.tag('ev2', L + 12 * STEP, 87, '⏰ timeout', 'bad');
    s.tag('leg', 480, 396, 'blue: slow start · orange: congestion avoidance · dashed: ssthresh', 'plain');
    s.tag('aimd', 470, 396, 'AIMD: add 1 per RTT, halve on loss → the "sawtooth"', 'good');
  },
  steps: [
    { text: 'Here is the congestion window, one bar per round trip. The slow start threshold starts at sixteen segments: the dashed line. In slow start the window doubles: one, two, four, eight, sixteen.',
      async run(s, a) { showAll(s, ['ax', 'yT', 'xT', 'leg', 't16', 'ph1']);
        for (let i = 0; i < 5; i++) { showAll(s, ['b' + i, 'v' + i, 'n' + i]); await s.wait(350, a); } } },
    { text: 'At sixteen it reaches the threshold. Now TCP switches to <b>congestion avoidance</b>. It adds just <b>one</b> segment per round trip: seventeen, eighteen, nineteen, twenty. This slow, steady growth is the <b>additive increase</b>.',
      async run(s, a) { s.show('ph2'); for (let i = 5; i < 9; i++) { showAll(s, ['b' + i, 'v' + i, 'n' + i]); await s.wait(350, a); } } },
    { text: 'In round nine a segment is lost, and <b>three duplicate acks</b> arrive. TCP Reno treats this as mild congestion. It <b>halves</b> the window: the new threshold is ten, and the window drops to ten. This halving is the <b>multiplicative decrease</b>. Then it adds one per round trip again.',
      async run(s, a) { s.show('ev1'); s.hl('b8'); s.show('t10'); s.show('ph3');
        for (let i = 9; i < 12; i++) { showAll(s, ['b' + i, 'v' + i, 'n' + i]); await s.wait(350, a); } } },
    { text: 'In round twelve a <b>timeout</b> happens: no acks come back at all. That is a strong sign of congestion. The threshold becomes half of twelve, which is six, and the window goes all the way back to <b>one</b>. Slow start begins again: one, two, four.',
      async run(s, a) { s.hl('b8', false); s.show('ev2'); s.hl('b11'); s.show('t6'); s.show('ph4');
        for (let i = 12; i < 15; i++) { showAll(s, ['b' + i, 'v' + i, 'n' + i]); await s.wait(350, a); } } },
    { text: 'Look at round sixteen. Doubling four would give eight, but the threshold is six, so the window stops at <b>six</b>. After that it is congestion avoidance again: seven, eight. In exams, always check where the threshold is.',
      async run(s, a) { s.hl('b11', false); for (let i = 15; i < 18; i++) { showAll(s, ['b' + i, 'v' + i, 'n' + i]); await s.wait(350, a); } s.hl('b15'); } },
    { text: 'Add one per round trip, and cut in half on loss. This is called <b>A I M D</b>: additive increase, multiplicative decrease. It gives the <b>saw-tooth</b> shape: climb slowly, drop sharply, climb again. It keeps the network stable, and lets many connections share a link fairly.',
      run(s) { s.hl('b15', false); s.hide('leg'); s.show('aimd'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'loss',
  title: 'Two loss signals: 3 duplicate ACKs (mild) vs a timeout (severe)',
  build(s) {
    s.tag('lT', 200, 24, 'Signal 1: three duplicate ACKs', 'title');
    s.tag('rT', 600, 24, 'Signal 2: a timeout', 'title');
    s.link('div', [400, 44], [400, 340], { dashed: true });
    const N = { w: 70, h: 54, iconSize: 24 };
    s.node('sA', 75, 110, '💻', 'Sender', N);
    s.node('rA', 325, 110, '🗄️', 'Receiver', N);
    s.link('lA', [110, 110], [290, 110]);
    s.node('sB', 475, 110, '💻', 'Sender', N);
    s.node('rB', 725, 110, '🗄️', 'Receiver', N);
    s.link('lB', [510, 110], [690, 110]);
    ['1', '2', '3', '4', '5'].forEach(n => s.packet('L' + n, n, COL.seg));
    s.packet('L2r', '2 again', COL.seg);
    for (let i = 0; i < 4; i++) s.packet('k' + i, 'ACK 2', COL.ack);
    s.packet('k4', 'ACK 6', COL.ack);
    s.tag('lost2', 200, 72, '✖ segment 2 lost', 'bad');
    s.tag('dup', 200, 180, 'duplicate ACKs: 3', 'note');
    s.tag('fr', 200, 215, 'fast retransmit: resend 2 at once', 'good');
    s.tag('mild', 200, 250, 'later segments arrive → mild', 'plain');
    s.tag('reno', 200, 285, 'Reno: halve cwnd, no slow start', 'note');
    s.tag('tahoe', 200, 320, 'Tahoe: cwnd back to 1', 'bad');
    ['6', '7', '8'].forEach(n => s.packet('R' + n, n, COL.seg));
    s.tag('lostR', 600, 72, '✖ lost (or their ACKs lost)', 'bad');
    s.tag('wait', 600, 180, '⏱ waiting for an ACK…', 'note');
    s.tag('to', 600, 180, '⏰ timer ran out: timeout', 'bad');
    s.tag('sev', 600, 215, 'nothing comes back → severe', 'plain');
    s.tag('half', 600, 250, 'ssthresh = half of cwnd', 'plain');
    s.tag('one', 600, 285, 'cwnd = 1, slow start again', 'note');
    s.tag('both', 600, 320, 'Tahoe and Reno both do this', 'plain');
    s.tag('sum', 400, 384, 'Timeout = worse news than 3 duplicate ACKs, so TCP cuts harder', 'good');
  },
  steps: [
    { text: 'TCP learns about congestion mostly from <b>lost segments</b>. A loss shows up in one of two ways, and TCP reacts differently to each. On the left, segment 2 is lost, but segments 3, 4 and 5 still arrive.',
      async run(s, a) { showAll(s, ['lT', 'rT', 'div', 'sA', 'rA', 'lA', 'sB', 'rB', 'lB']);
        await fly(s, a, [['L1', ['sA', 'rA'], 1200, 0], ['L2', ['sA', [200, 110]], 700, 250], ['L3', ['sA', 'rA'], 1200, 500], ['L4', ['sA', 'rA'], 1200, 750], ['L5', ['sA', 'rA'], 1200, 1000]]);
        s.show('lost2'); } },
    { text: 'Each later segment makes the receiver repeat <b>ack 2</b>, which means: I still need segment 2. After <b>three duplicate acks</b>, the sender resends segment 2 at once, without waiting for its timer. This is <b>fast retransmit</b>, from Lesson 26. Then one ack, ack 6, confirms everything.',
      async run(s, a) {
        await fly(s, a, [0, 1, 2, 3].map(i => ['k' + i, ['rA', 'sA'], 1100, i * 250])); s.show('dup');
        await fly(s, a, [['L2r', ['sA', 'rA'], 1100, 0]]); await fly(s, a, [['k4', ['rA', 'sA'], 1000, 0]]); s.show('fr'); } },
    { text: 'What do duplicate acks say about the network? Later segments are still getting through, so the congestion is <b>mild</b>. TCP Reno <b>halves</b> the window and carries on with congestion avoidance, without going back to slow start. This is called <b>fast recovery</b>.',
      run(s) { s.show('mild'); s.show('reno'); s.hl('sA'); } },
    { text: 'On the right, nothing comes back at all. The segments, or their acks, are lost. The sender\'s <b>retransmission timer</b> runs out. This is a <b>timeout</b>.',
      async run(s, a) { s.hl('sA', false);
        await fly(s, a, [6, 7, 8].map((n, i) => ['R' + n, ['sB', [600, 110]], 800, i * 250])); s.show('lostR'); s.show('wait');
        await s.wait(1200, a); s.hide('wait'); s.show('to'); } },
    { text: 'A timeout suggests <b>heavy</b> congestion. So TCP cuts hard. The threshold becomes half the window, the window goes back to <b>one</b> segment, and slow start begins again. Both Tahoe and Reno do this.',
      run(s) { s.hide('wait'); showAll(s, ['sev', 'half', 'one', 'both']); s.hl('sB'); } },
    { text: 'The older <b>TCP Tahoe</b> had fast retransmit but no fast recovery. On three duplicate acks, it also dropped back to one segment. <b>Reno</b> added fast recovery: it only halves when the network is still delivering. Remember: a timeout is worse news than duplicate acks, so TCP cuts harder.',
      run(s) { s.hl('sB', false); s.show('tahoe'); s.show('sum'); } },
  ]
},
];
