/* Lesson 20: Flow Control: Stop-and-Wait, Sliding Window (Go-Back-N, Selective Repeat): animated scenes
 * Frame counts, window sizes and buffer sizes are small on purpose so the idea is easy to see.
 * Formulas shown in tags are checked against university lecture notes (see the lesson notes, section 8).
 */
const SM = { w: 80, h: 60, iconSize: 28 };            // small node
const XS = { w: 60, h: 50, iconSize: 24 };            // extra-small node (icon only)
// Colours for frame slots
const C = { idle: '#1e293b', ready: '#475569', sent: '#2563eb', acked: '#15803d', bad: '#b91c1c', buf: '#b45309' };
// Recolour a bar (s.bar) and a line (s.link)
const fill = (s, id, c) => { s.items[id].g.querySelector('rect').setAttribute('fill', c); };
const paint = (s, id, c) => { s.items[id].g.style.stroke = c; };
// Fly several packets with a small delay between them: list of [id, path, ms, delay]
const fly = (s, a, list) => Promise.all(list.map(([id, path, ms, delay]) => {
  s.at(id, path[0]);
  return s.wait(delay, a).then(() => { s.show(id); return s.move(id, path, ms, a); });
}));

// Two-row layout used by the Go-Back-N and Selective Repeat scenes
const ROW = { sy: 95, ry: 250, x0: 140, dx: 75 };
const sx = i => ROW.x0 + i * ROW.dx;
function twoRows(s, rwTitle, rwWidth) {
  s.tag('sT', 52, ROW.sy, 'Sender', 'title');
  s.tag('rT', 52, ROW.ry, 'Receiver', 'title');
  for (let i = 0; i < 8; i++) {
    s.bar('s' + i, sx(i), ROW.sy, 54, 40, String(i), C.ready);
    s.bar('r' + i, sx(i), ROW.ry, 54, 40, String(i), C.idle);
    s.packet('p' + i, 'F' + i, '#38bdf8');
    s.packet('q' + i, 'F' + i, '#38bdf8');           // second copy, for resends
  }
  s.area('sw', sx(1.5), ROW.sy - 6, 4 * ROW.dx, 92, 'sender window (N = 4)', '');
  s.area('rw', sx(2), ROW.ry - 6, rwWidth, 92, rwTitle, '');
  s.tag('lost', sx(2) + 52, 172, '✖ lost', 'bad');
  s.tag('tout', 720, 40, '⏰ timeout for F2', 'bad');
}
// Path of frame i from the sender row down to the receiver row
const down = i => [[sx(i), ROW.sy + 22], [sx(i), ROW.ry - 22]];
const up = i => [[sx(i) + 20, ROW.ry - 22], [sx(i) + 20, ROW.sy + 22]];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'overflow',
  title: 'Why flow control? A fast sender overflows a slow receiver\'s buffer',
  build(s) {
    s.tag('bt', 400, 30, 'Buffer = memory where arriving frames wait until the app reads them', 'note');
    s.node('snd', 100, 150, '💻', 'Fast sender', SM);
    s.node('rcv', 500, 150, '🖥️', 'Receiver', SM);
    s.link('ln', [142, 150], [458, 150]);
    s.tag('bufT', 680, 100, 'Buffer: 4 slots', 'plain');
    for (let i = 0; i < 4; i++) s.bar('b' + i, 605 + i * 50, 150, 44, 50, '', C.idle);
    s.node('app', 680, 268, '📱', 'App reads slowly', XS);
    for (let i = 1; i <= 6; i++) s.packet('f' + i, 'F' + i, '#38bdf8');
    s.packet('fb', '✋ room for 2', '#fbbf24');
    s.tag('drop', 330, 235, '💥 Buffer full: F5 and F6 are dropped', 'bad');
    s.tag('ok', 330, 235, '✅ Sender sends only what fits: nothing lost', 'good');
    s.tag('def', 400, 362, 'Flow control = the receiver controls how much the sender may send', 'good');
    s.tag('l5', 400, 396, 'Lesson 5 called this "timing" · used at the data link layer and in TCP', 'plain');
  },
  steps: [
    { text: 'A sender is connected to a receiver. Arriving frames first go into the receiver\'s <b>buffer</b>, a small piece of memory. They wait there until the application reads them. This buffer has room for only four frames.',
      run(s) { ['bt', 'snd', 'rcv', 'ln', 'bufT', 'app', 'b0', 'b1', 'b2', 'b3'].forEach(n => s.show(n)); } },
    { text: 'The sender is fast and sends six frames, one after another. The first four fill the buffer. Frames five and six find no space, so the receiver has to <b>drop</b> them. They are lost.',
      async run(s, a) {
        await fly(s, a, [1, 2, 3, 4, 5, 6].map(i => ['f' + i, ['snd', 'rcv', i <= 4 ? 'b' + (i - 1) : [500, 200]], 1300, (i - 1) * 260]));
        s.hide('f5'); s.hide('f6'); s.show('drop'); } },
    { text: 'The network did nothing wrong. The problem is speed: a <b>fast sender</b> and a <b>slow receiver</b>. The app reads slowly, here two frames, so now there are two free slots.',
      async run(s, a) { s.hide('f5'); s.hide('f6'); s.show('drop');
        await fly(s, a, [['f1', ['b0', 'app'], 900, 0], ['f2', ['b1', 'app'], 900, 300]]);
        s.hide('f1'); s.hide('f2'); } },
    { text: 'With <b>flow control</b>, the receiver tells the sender how much room it has. Here it says: room for two. The sender sends only two frames, and nothing is lost.',
      async run(s, a) { s.hide('f1'); s.hide('f2'); s.hide('drop');
        s.at('fb', 'rcv'); s.show('fb'); await s.move('fb', ['rcv', 'snd'], 1300, a); s.hide('fb');
        await fly(s, a, [['f5', ['snd', 'rcv', 'b0'], 1300, 0], ['f6', ['snd', 'rcv', 'b1'], 1300, 300]]);
        s.show('ok'); } },
    { text: 'So, flow control means the <b>receiver</b> controls how much data the sender may send, so its buffer never overflows. Lesson 5 called this timing. It is used at the data link layer, between two neighbours, and in TCP, between two computers.',
      run(s) { s.hide('fb'); s.show('ok'); s.show('def'); s.show('l5'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stopwait',
  title: 'Stop-and-Wait: send one frame, wait for its ack; on a timeout, send it again',
  build(s) {
    s.tag('S', 230, 42, '💻 Sender', 'title');
    s.tag('R', 570, 42, '🖥️ Receiver', 'title');
    s.tag('td', 42, 230, 'time ↓', 'plain');
    s.link('sl', [230, 62], [230, 345]);
    s.link('rl', [570, 62], [570, 345]);
    const T = { t0: [[230, 80], [570, 115]], ta0: [[570, 120], [230, 155]], t1: [[230, 165], [400, 183]],
                t1b: [[230, 258], [570, 293]], ta1: [[570, 298], [230, 333]] };
    Object.entries(T).forEach(([id, [p, q]]) => s.link(id, p, q, id === 't1' ? { dashed: true } : {}));
    paint(s, 'ta0', '#4ade80'); paint(s, 'ta1', '#4ade80');
    s.packet('f0', 'F0', '#38bdf8'); s.packet('a0', 'ack 0', '#4ade80');
    s.packet('f1', 'F1', '#38bdf8'); s.packet('f1b', 'F1 again', '#38bdf8'); s.packet('a1', 'ack 1', '#4ade80');
    s.bar('idle', 245, 118, 8, 70, '', '#ef4444');
    s.tag('idleT', 135, 118, 'idle: waiting', 'bad');
    s.tag('lostT', 455, 196, '✖ F1 lost (noise)', 'bad');
    s.bar('tmr', 216, 211, 8, 90, '', '#f59e0b');
    s.tag('tmrT', 128, 200, '⏱ timer running', 'note');
    s.tag('toT', 128, 258, '⏰ timeout!', 'bad');
    s.tag('keep', 690, 150, 'Sender keeps a copy', 'plain');
    s.tag('L0', 612, 112, 'F0 ✔', 'plain'); s.tag('L1', 612, 290, 'F1 ✔', 'plain');
    s.tag('La0', 185, 160, 'ack 0', 'plain'); s.tag('La1', 185, 336, 'ack 1', 'plain');
    s.tag('seq', 400, 370, 'Frames carry number 0 or 1, so a resent copy is spotted as a duplicate', 'note');
    s.tag('eff', 400, 400, 'Efficiency = 1 / (1 + 2a),  a = propagation time / transmission time', 'good');
  },
  steps: [
    { text: '<b>Stop-and-Wait</b> is the simplest method. The sender sends <b>one frame</b>, keeps a copy, starts a timer, and then waits. The receiver gets frame zero and sends back an <b>ack</b>, short for acknowledgement. It means: got it.',
      async run(s, a) { ['S', 'R', 'td', 'sl', 'rl', 'keep'].forEach(n => s.show(n));
        s.at('f0', [230, 80]); s.show('f0'); await s.move('f0', [[230, 80], [570, 115]], 1300, a); s.hide('f0'); s.show('t0'); s.show('L0');
        s.at('a0', [570, 120]); s.show('a0'); await s.move('a0', [[570, 120], [230, 155]], 1300, a); s.hide('a0'); s.show('ta0'); s.show('La0'); } },
    { text: 'Look at the sender\'s side. From the moment frame zero left until its ack came back, the sender sent <b>nothing</b>. The link sat <b>idle</b>, just waiting.',
      run(s) { s.hide('f0'); s.hide('a0'); s.show('t0'); s.show('ta0'); s.show('idle'); s.show('idleT'); } },
    { text: 'Now the sender sends frame one. On the way, noise destroys it. The receiver gets nothing, so it sends no ack.',
      async run(s, a) { s.at('f1', [230, 165]); s.show('f1'); await s.move('f1', [[230, 165], [400, 183]], 900, a);
        s.hide('f1'); s.show('t1'); s.show('lostT'); } },
    { text: 'But the sender\'s timer is running. When it runs out, that is a <b>timeout</b>, and the sender sends its saved copy of frame one again. This time it arrives, and the ack comes back.',
      async run(s, a) { s.hide('f1'); ['t1', 'lostT', 'tmr', 'tmrT'].forEach(n => s.show(n)); await s.wait(700, a); s.show('toT');
        s.at('f1b', [230, 258]); s.show('f1b'); await s.move('f1b', [[230, 258], [570, 293]], 1300, a); s.hide('f1b'); s.show('t1b'); s.show('L1');
        s.at('a1', [570, 298]); s.show('a1'); await s.move('a1', [[570, 298], [230, 333]], 1300, a); s.hide('a1'); s.show('ta1'); s.show('La1'); } },
    { text: 'What if the frame arrives but the <b>ack</b> is lost? The sender times out and sends the same frame again. To spot this duplicate, frames are numbered zero and one, in turn. A repeated number means: already have it, so the copy is thrown away and acked again.',
      run(s) { s.hide('f1b'); s.hide('a1'); ['t1b', 'ta1', 'toT', 'tmr', 'tmrT'].forEach(n => s.show(n)); s.show('seq'); } },
    { text: 'Stop-and-Wait is simple, but slow. On a long or very fast link, sending a frame takes a moment, but the trip takes much longer. The sender spends most of its time waiting. The formula on screen measures this. The fix is the sliding window.',
      run(s) { s.show('seq'); s.show('eff'); s.hl('idle'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'slide',
  title: 'Sliding window: several frames in flight; the window slides as acks return',
  build(s) {
    for (let i = 0; i < 10; i++) s.bar('w' + i, 85 + i * 70, 120, 58, 44, String(i), C.ready);
    s.area('win', 190, 112, 4 * 70 + 6, 100, 'window = 4', '');
    s.tag('leg', 400, 188, 'green = sent and acked · blue = sent, waiting for ack · grey = not sent yet', 'plain');
    s.node('snd', 90, 300, '💻', 'Sender', SM);
    s.node('rcv', 710, 300, '🖥️', 'Receiver', SM);
    s.link('ln', [132, 300], [668, 300]);
    for (let i = 0; i < 7; i++) s.packet('p' + i, 'F' + i, '#38bdf8');
    s.packet('a0', 'ack 0', '#4ade80'); s.packet('a2', 'ack 2', '#4ade80');
    s.tag('k2', 400, 245, 'Up to 4 frames in flight before any ack', 'good');
    s.tag('k1', 400, 395, 'Stop-and-Wait is just a sliding window of size 1', 'note');
  },
  steps: [
    { text: 'The fix for all that waiting: let the sender send <b>several frames</b> before it stops for an ack. The number of frames it may send without an ack is called the <b>window</b>. Here the window is four frames.',
      run(s) { for (let i = 0; i < 10; i++) s.show('w' + i); ['win', 'leg', 'snd', 'rcv', 'ln'].forEach(n => s.show(n)); } },
    { text: 'The sender sends frames zero, one, two and three, back to back. Four frames are <b>in flight</b> at the same time, so the link stays busy instead of idle.',
      async run(s, a) { s.show('k2');
        await fly(s, a, [0, 1, 2, 3].map(i => ['p' + i, ['snd', 'rcv'], 1500, i * 300]));
        [0, 1, 2, 3].forEach(i => { s.hide('p' + i); fill(s, 'w' + i, C.sent); }); } },
    { text: 'The ack for frame zero comes back. Frame zero is done, so the window <b>slides</b> one place to the right. Now frame four is inside the window, and the sender sends it at once.',
      async run(s, a) { [0, 1, 2, 3].forEach(i => { s.hide('p' + i); fill(s, 'w' + i, C.sent); }); s.show('k2');
        s.at('a0', 'rcv'); s.show('a0'); await s.move('a0', ['rcv', 'snd'], 1300, a); s.hide('a0');
        fill(s, 'w0', C.acked); await s.move('win', [[190, 112], [260, 112]], 700, a);
        fill(s, 'w4', C.sent); s.at('p4', 'snd'); s.show('p4'); await s.move('p4', ['snd', 'rcv'], 1300, a); s.hide('p4'); } },
    { text: 'An ack for frame two arrives. It confirms frames one and two together. The window slides two more places, and frames five and six go out. The window keeps sliding forward as acks return. That is why it is called a <b>sliding window</b>.',
      async run(s, a) { s.hide('a0'); s.hide('p4'); fill(s, 'w0', C.acked); fill(s, 'w4', C.sent); s.at('win', [260, 112]);
        s.at('a2', 'rcv'); s.show('a2'); await s.move('a2', ['rcv', 'snd'], 1300, a); s.hide('a2');
        fill(s, 'w1', C.acked); fill(s, 'w2', C.acked); await s.move('win', [[260, 112], [400, 112]], 900, a);
        fill(s, 'w5', C.sent); fill(s, 'w6', C.sent);
        await fly(s, a, [['p5', ['snd', 'rcv'], 1300, 0], ['p6', ['snd', 'rcv'], 1300, 300]]); s.hide('p5'); s.hide('p6'); } },
    { text: 'Notice that Stop-and-Wait is simply a sliding window of size one. A bigger window keeps more frames on the wire. TCP uses this same sliding window idea. Next: what happens when a frame inside the window is lost.',
      run(s) { s.hide('a2'); s.hide('p5'); s.hide('p6'); s.show('k1'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'gbn',
  title: 'Go-Back-N: frame 2 is lost, so frames 2, 3, 4 and 5 are all sent again',
  build(s) {
    twoRows(s, 'receiver window = 1', 66);
    s.packet('ak', 'ack 1', '#4ade80');
    s.tag('disc', 400, 312, '✖ 3, 4, 5 discarded: out of order', 'bad');
    s.tag('cum', 400, 338, 'Cumulative ack: "ack 1" = got everything up to F1', 'note');
    s.tag('rule', 400, 366, 'Go-Back-N: resend the lost frame and every frame after it', 'good');
    s.tag('lim', 400, 398, 'Sender window N ≤ 2^k − 1 · receiver window = 1 · k = sequence number bits', 'plain');
  },
  steps: [
    { text: 'In <b>Go-Back-N</b>, the sender has a window of N frames. Here N is four. The receiver has a window of just one: it accepts only the <b>next frame in order</b>. The sender sends frames zero to three, but frame two is lost.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.show('s' + i); s.show('r' + i); } ['sT', 'rT', 'sw', 'rw'].forEach(n => s.show(n));
        await fly(s, a, [0, 1, 2, 3].map(i => ['p' + i, i === 2 ? [down(2)[0], [sx(2), 172]] : down(i), 1300, i * 300]));
        [0, 1, 3].forEach(i => s.hide('p' + i)); s.hide('p2'); s.show('lost');
        fill(s, 'r0', C.acked); fill(s, 'r1', C.acked); fill(s, 'r3', C.bad);
        [0, 1, 2, 3].forEach(i => fill(s, 's' + i, C.sent)); s.at('rw', [sx(2), ROW.ry - 6]); } },
    { text: 'Frames zero and one are accepted and acked, so the sender\'s window slides on, and it sends frames four and five. But the receiver is still waiting for frame two. So it <b>throws away</b> frames three, four and five, even though they arrived safely.',
      async run(s, a) { [0, 1, 2, 3].forEach(i => s.hide('p' + i)); s.show('lost');
        fill(s, 's0', C.acked); fill(s, 's1', C.acked); await s.move('sw', [[sx(1.5), ROW.sy - 6], [sx(3.5), ROW.sy - 6]], 700, a);
        [4, 5].forEach(i => fill(s, 's' + i, C.sent));
        await fly(s, a, [4, 5].map(i => ['p' + i, down(i), 1300, (i - 4) * 300]));
        s.hide('p4'); s.hide('p5'); [3, 4, 5].forEach(i => fill(s, 'r' + i, C.bad)); s.show('disc'); } },
    { text: 'For each frame it throws away, the receiver repeats <b>ack one</b>. In Go-Back-N, acks are <b>cumulative</b>: ack one means, I have everything up to frame one. So the sender learns that frame two is missing.',
      async run(s, a) { s.hide('p4'); s.hide('p5'); s.show('disc');
        s.at('ak', up(3)[0]); s.show('ak'); await s.move('ak', up(3), 1300, a); s.hide('ak'); s.show('cum'); } },
    { text: 'The timer for frame two runs out. The sender <b>goes back</b> to frame two and sends it again, and then every frame after it: three, four and five. Now everything arrives in order.',
      async run(s, a) { s.hide('ak'); s.show('cum'); s.hide('lost'); s.show('tout');
        await fly(s, a, [2, 3, 4, 5].map(i => ['q' + i, down(i), 1300, (i - 2) * 300]));
        [2, 3, 4, 5].forEach(i => { s.hide('q' + i); fill(s, 'r' + i, C.acked); }); s.hide('disc'); s.show('rule');
        await s.move('rw', [[sx(2), ROW.ry - 6], [sx(6), ROW.ry - 6]], 700, a); } },
    { text: 'Go-Back-N keeps the receiver simple: no buffer, no sorting. The cost is wasted bandwidth: frames three, four and five crossed the link twice. On a noisy link, that waste adds up.',
      run(s) { [2, 3, 4, 5].forEach(i => s.hide('q' + i)); s.show('rule'); s.show('lim'); s.at('rw', [sx(6), ROW.ry - 6]); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sr',
  title: 'Selective Repeat: only the lost frame 2 is sent again; the receiver buffers 3, 4, 5',
  build(s) {
    twoRows(s, 'receiver window = 4', 4 * ROW.dx);
    ['k0', 'k1', 'k3', 'k4', 'k5'].forEach(k => s.packet(k, 'ack ' + k[1], '#4ade80'));
    s.tag('bufd', 560, 312, '🗃 3, 4, 5 kept in the buffer (out of order)', 'note');
    s.tag('ind', 230, 312, 'Each frame gets its own ack', 'plain');
    s.tag('order', 400, 312, '✅ 2, 3, 4, 5 handed to the upper layer in order', 'good');
    s.tag('rule', 400, 362, 'Selective Repeat: resend only the lost frame', 'good');
    s.tag('lim', 400, 396, 'Window ≤ 2^(k−1) on each side · receiver needs a buffer and sorting', 'plain');
  },
  steps: [
    { text: '<b>Selective Repeat</b> starts the same way: a window of four, frames zero to three sent, and frame two lost. The difference is the receiver. It also has a window of four, so it can <b>accept frames out of order</b>.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.show('s' + i); s.show('r' + i); } ['sT', 'rT', 'sw'].forEach(n => s.show(n));
        s.at('rw', [sx(1.5), ROW.ry - 6]); s.show('rw');
        await fly(s, a, [0, 1, 2, 3].map(i => ['p' + i, i === 2 ? [down(2)[0], [sx(2), 172]] : down(i), 1300, i * 300]));
        [0, 1, 2, 3].forEach(i => { s.hide('p' + i); fill(s, 's' + i, C.sent); }); s.show('lost');
        fill(s, 'r0', C.acked); fill(s, 'r1', C.acked); fill(s, 'r3', C.buf); } },
    { text: 'Frames zero and one are acked, and the receiver\'s window moves to start at frame two. Frame three is <b>kept in a buffer</b>, not thrown away. Every good frame gets its <b>own ack</b>: ack zero, ack one, ack three.',
      async run(s, a) { [0, 1, 2, 3].forEach(i => s.hide('p' + i)); s.show('lost');
        await s.move('rw', [[sx(1.5), ROW.ry - 6], [sx(3.5), ROW.ry - 6]], 600, a);
        await fly(s, a, [0, 1, 3].map((i, k) => ['k' + i, up(i), 1300, k * 250]));
        ['k0', 'k1', 'k3'].forEach(k => s.hide(k)); s.show('ind');
        fill(s, 's0', C.acked); fill(s, 's1', C.acked); fill(s, 's3', C.acked); s.at('rw', [sx(3.5), ROW.ry - 6]); } },
    { text: 'The sender\'s window slides to start at frame two, so it sends frames four and five. They arrive and are buffered too, and acked one by one. Only frame two is still missing.',
      async run(s, a) { ['k0', 'k1', 'k3'].forEach(k => s.hide(k)); s.show('ind');
        await s.move('sw', [[sx(1.5), ROW.sy - 6], [sx(3.5), ROW.sy - 6]], 600, a);
        [4, 5].forEach(i => fill(s, 's' + i, C.sent));
        await fly(s, a, [4, 5].map(i => ['p' + i, down(i), 1300, (i - 4) * 300]));
        s.hide('p4'); s.hide('p5'); fill(s, 'r4', C.buf); fill(s, 'r5', C.buf); s.show('bufd');
        await fly(s, a, [4, 5].map(i => ['k' + i, up(i), 1200, (i - 4) * 250]));
        s.hide('k4'); s.hide('k5'); fill(s, 's4', C.acked); fill(s, 's5', C.acked); } },
    { text: 'Each frame has its own timer. Only frame two\'s timer runs out, so the sender resends <b>only frame two</b>. Nothing else is sent twice.',
      async run(s, a) { s.hide('p4'); s.hide('p5'); s.hide('k4'); s.hide('k5'); s.show('bufd'); s.hide('lost'); s.show('tout');
        s.at('q2', down(2)[0]); s.show('q2'); await s.move('q2', down(2), 1300, a); s.hide('q2'); s.show('rule'); } },
    { text: 'Now the receiver has frames two, three, four and five. It puts them <b>in order</b> and hands them to the layer above. The cost: the receiver needs buffer space and sorting logic, so it is more complex than Go-Back-N.',
      async run(s, a) { s.hide('q2'); s.show('rule'); s.hide('bufd'); s.hide('ind');
        for (const i of [2, 3, 4, 5]) { fill(s, 'r' + i, C.acked); await s.wait(250, a); }
        s.show('order'); s.show('lim'); fill(s, 's2', C.acked); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rwnd',
  title: 'TCP flow control: the receiver advertises its free buffer space (rwnd)',
  build(s) {
    s.tag('top', 400, 28, 'rwnd = free space in the receive buffer, sent back in every TCP header', 'note');
    s.node('snd', 100, 150, '🖥️', 'Sender (server)', SM);
    s.node('rcv', 470, 150, '📱', 'Receiver (phone)', SM);
    s.link('ln', [142, 150], [428, 150]);
    s.tag('bufT', 672, 98, 'Receive buffer (6 slots)', 'plain');
    for (let i = 0; i < 6; i++) s.bar('b' + i, 597 + i * 30, 150, 26, 50, '', C.idle);
    s.node('app', 672, 268, '🎬', 'App (busy)', XS);
    for (let i = 0; i < 6; i++) s.packet('d' + i, 'seg', '#38bdf8');
    s.packet('w', 'ack · rwnd = 6', '#4ade80');
    s.packet('pig', 'data + ack + rwnd', '#fbbf24');
    s.tag('stop', 290, 232, '⏸ rwnd = 0: sender pauses (only tiny probes)', 'bad');
    s.tag('go', 290, 232, '▶ rwnd = 3: sender may send 3 more', 'good');
    s.tag('pigT', 290, 232, 'Piggybacking: the ack rides on data going back', 'good');
    s.tag('fc', 400, 362, 'Flow control protects the RECEIVER (rwnd) · Congestion control protects the NETWORK (cwnd)', 'note');
    s.tag('min', 400, 396, 'TCP sends at most the smaller of rwnd and cwnd (Lesson 28)', 'plain');
  },
  steps: [
    { text: 'TCP, from Lesson 5, uses a sliding window too. The receiver keeps a <b>receive buffer</b>. In every segment it sends back, it writes how much free space is left. This number is called the <b>receive window</b>. Right now it is six.',
      async run(s, a) { ['top', 'snd', 'rcv', 'ln', 'bufT', 'app'].forEach(n => s.show(n)); for (let i = 0; i < 6; i++) s.show('b' + i);
        s.setText('w', 'ack · rwnd = 6'); s.at('w', 'rcv'); s.show('w'); await s.move('w', ['rcv', 'snd'], 1300, a); s.hide('w'); } },
    { text: 'The sender sends four segments. The app is busy and reads nothing, so four slots fill up. The receiver replies: receive window two.',
      async run(s, a) { s.hide('w');
        await fly(s, a, [0, 1, 2, 3].map(i => ['d' + i, ['snd', 'rcv', 'b' + i], 1400, i * 250]));
        [0, 1, 2, 3].forEach(i => { s.hide('d' + i); fill(s, 'b' + i, C.sent); });
        s.setText('w', 'ack · rwnd = 2'); s.at('w', 'rcv'); s.show('w'); await s.move('w', ['rcv', 'snd'], 1200, a); s.hide('w'); } },
    { text: 'The sender sends only two more. Now the buffer is full, and the receiver says: receive window <b>zero</b>. The sender must <b>pause</b>. It only sends a tiny probe now and then, to ask if space has opened.',
      async run(s, a) { s.hide('w'); [0, 1, 2, 3].forEach(i => { s.hide('d' + i); fill(s, 'b' + i, C.sent); });
        await fly(s, a, [4, 5].map(i => ['d' + i, ['snd', 'rcv', 'b' + i], 1400, (i - 4) * 250]));
        [4, 5].forEach(i => { s.hide('d' + i); fill(s, 'b' + i, C.sent); });
        s.setText('w', 'ack · rwnd = 0'); s.at('w', 'rcv'); s.show('w'); await s.move('w', ['rcv', 'snd'], 1200, a); s.hide('w'); s.show('stop'); } },
    { text: 'The app finally reads three segments. Three slots are free, so the receiver says: receive window three. The sender starts again. The window grows and shrinks with the receiver\'s free space.',
      async run(s, a) { s.hide('w'); for (let i = 0; i < 6; i++) { s.hide('d' + i); fill(s, 'b' + i, C.sent); } s.show('stop');
        for (const i of [0, 1, 2]) { fill(s, 'b' + i, C.idle); await s.wait(250, a); }
        s.setText('w', 'ack · rwnd = 3'); s.at('w', 'rcv'); s.show('w'); await s.move('w', ['rcv', 'snd'], 1200, a); s.hide('w');
        s.hide('stop'); s.show('go'); } },
    { text: 'When both sides are sending data, the ack and the window size do not need a separate message. They <b>ride along</b> inside a data segment going the other way. This trick is called <b>piggybacking</b>. It saves bandwidth.',
      async run(s, a) { s.hide('w'); s.hide('stop'); s.hide('go');
        s.at('pig', 'rcv'); s.show('pig'); await s.move('pig', ['rcv', 'snd'], 1500, a); s.hide('pig'); s.show('pigT'); } },
    { text: 'Do not mix this up with <b>congestion control</b>. Flow control protects the <b>receiver</b> from too much data. Congestion control protects the <b>network</b> in the middle. TCP obeys both limits. Lesson 28 covers congestion control.',
      run(s) { s.hide('pig'); s.show('pigT'); s.show('fc'); s.show('min'); } },
  ]
},
];
