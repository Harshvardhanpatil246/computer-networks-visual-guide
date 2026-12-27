/* Lesson 26: TCP & the 3-way Handshake (and connection termination): animated scenes
 * The handshake numbers (ISN 100 and 300, then 400 for the retry) are the same ones RFC 9293
 * uses in its own figures (Figure 6 "Basic Three-Way Handshake", Figure 8 "Recovery from Old Duplicate SYN").
 * Byte counts are small round numbers so the arithmetic is easy to follow.
 */
const CX = 230, SX = 570;           // client and server timeline x
const LC = 118, RC = 683;           // centre of the left / right label columns
const COL = { syn: '#fbbf24', ack: '#4ade80', data: '#38bdf8', fin: '#c084fc', rst: '#f87171' };
const paint = (s, id, c) => { s.items[id].g.style.stroke = c; };
const fill = (s, id, c) => { s.items[id].g.querySelector('rect').setAttribute('fill', c); };

// Two vertical timelines with titles
function timeline(s, titleY, top, bottom) {
  s.tag('cT', CX, titleY, '💻 Client', 'title');
  s.tag('sT', SX, titleY, '🗄️ Server', 'title');
  s.tag('td', 38, top + 12, 'time ↓', 'plain');
  s.link('cl', [CX, top], [CX, bottom]);
  s.link('sl', [SX, top], [SX, bottom]);
}
// One message arrow: a line, a moving packet and a label next to the arrow head.
// dir 'cs' = client → server, 'sc' = server → client. o.end = x where a lost packet stops.
function arrow(s, id, dir, y1, y2, pkt, color, label, o = {}) {
  const x1 = dir === 'cs' ? CX : SX;
  const x2 = o.end || (dir === 'cs' ? SX : CX);
  s.link(id, [x1, y1], [x2, y2], o.dashed ? { dashed: true } : {});
  if (!o.dashed) paint(s, id, color);
  s.packet(id + 'P', pkt, color);
  if (label) s.tag(id + 'L', o.lx || (dir === 'cs' ? RC : LC), o.ly || y2, label, o.cls || '');
  (s.ar || (s.ar = {}))[id] = [[x1, y1], [x2, y2]];
}
// Fly the packet along its arrow, then leave the line and the label on screen
async function send(s, a, id, ms = 1300) {
  const [p, q] = s.ar[id];
  s.at(id + 'P', p); s.show(id + 'P');
  await s.move(id + 'P', [p, q], ms, a);
  s.hide(id + 'P'); s.show(id);
  if (s.items[id + 'L']) s.show(id + 'L');
}
// Set a state tag (client or server) to a text
const state = (s, id, text) => { s.setText(id, text); s.show(id); };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'handshake',
  title: 'The 3-way handshake: SYN, SYN-ACK, ACK (with sequence numbers)',
  build(s) {
    timeline(s, 26, 75, 372);
    s.tag('cS', CX, 52, 'CLOSED', 'note');
    s.tag('sS', SX, 52, 'LISTEN', 'note');
    s.tag('isnC', LC, 95, 'picks ISN = 100', 'plain');
    s.tag('isnS', RC, 175, 'picks ISN = 300', 'plain');
    arrow(s, 'h1', 'cs', 95, 145, 'SYN  seq=100', COL.syn, 'SYN: seq 100');
    arrow(s, 'h2', 'sc', 175, 225, 'SYN-ACK  seq=300  ack=101', COL.syn, 'SYN-ACK: seq 300, ack 101');
    arrow(s, 'h3', 'cs', 245, 295, 'ACK  seq=101  ack=301', COL.ack, 'ACK: seq 101, ack 301');
    arrow(s, 'h4', 'cs', 315, 362, 'data  seq=101', COL.data, 'data: seq 101');
    s.tag('rtt', LC, 280, '1 round trip before data', 'plain');
    s.tag('sum', 400, 396, 'Both starting numbers sent AND acknowledged → ESTABLISHED', 'good');
  },
  steps: [
    { text: 'Before TCP sends any data, the two sides set up a <b>connection</b>. This setup is called the <b>three-way handshake</b>. The server is in the <b>listen</b> state: it waits for clients on its port, like port 443 for a website. The client has no connection yet.',
      run(s) { ['cT', 'sT', 'td', 'cl', 'sl', 'cS', 'sS'].forEach(n => s.show(n)); } },
    { text: 'Step one: <b>SYN</b>, short for synchronise. The client picks a random starting number, called its <b>initial sequence number</b>. Here it is 100. It sends a SYN segment carrying sequence number 100. The client now waits in the SYN-sent state.',
      async run(s, a) { s.show('isnC'); state(s, 'cS', 'SYN-SENT'); await send(s, a, 'h1'); state(s, 'sS', 'SYN-RECEIVED'); } },
    { text: 'Step two: <b>SYN-ACK</b>. The server picks its own random starting number, here 300. Its reply does two jobs at once. The SYN part sends sequence number 300. The ACK part says <b>ack 101</b>, which means: I got your SYN, and the next number I expect from you is 101.',
      async run(s, a) { s.show('isnS'); await send(s, a, 'h2'); } },
    { text: 'Step three: <b>ACK</b>. The client replies with <b>ack 301</b>: I got your number too, and I expect 301 next. Now both sides know both starting numbers, and both directions have been tested. Both sides are <b>established</b>.',
      async run(s, a) { await send(s, a, 'h3'); state(s, 'cS', 'ESTABLISHED'); state(s, 'sS', 'ESTABLISHED'); s.show('sum'); } },
    { text: 'Now data can flow. The client\'s first data byte gets number <b>101</b>, because the SYN used up number 100. The handshake costs one round trip before the first request can be sent. That is one reason apps reuse connections instead of opening a new one each time.',
      async run(s, a) { s.show('sum'); await send(s, a, 'h4'); s.show('rtt'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'why3',
  title: 'Why three steps? An old duplicate SYN is caught and rejected',
  build(s) {
    timeline(s, 24, 70, 380);
    s.tag('cS', CX, 48, 'SYN-SENT (seq 100)', 'note');
    s.tag('sS', SX, 48, 'LISTEN', 'note');
    arrow(s, 'g1', 'cs', 80, 120, 'old SYN  seq=90', '#94a3b8', 'old SYN: seq 90 (delayed)', { dashed: true });
    s.tag('ghost', 400, 158, '2 steps only? Server opens a connection nobody asked for ✖', 'bad');
    arrow(s, 'g2', 'sc', 135, 175, 'SYN-ACK  ack=91', COL.syn, 'SYN-ACK: seq 300, ack 91');
    s.tag('think', LC, 209, 'ack 91? I sent 100!', 'note');
    arrow(s, 'g3', 'cs', 190, 230, 'RST  seq=91', COL.rst, 'RST: reset, forget it', { cls: 'bad' });
    arrow(s, 'g4', 'cs', 245, 285, 'SYN  seq=100', COL.syn, 'SYN: seq 100');
    arrow(s, 'g5', 'sc', 290, 330, 'SYN-ACK  ack=101', COL.syn, 'SYN-ACK: seq 400, ack 101');
    arrow(s, 'g6', 'cs', 335, 375, 'ACK  ack=401', COL.ack, 'ACK: seq 101, ack 401', { ly: 367 });
    s.tag('sum', 400, 399, 'Each side\'s number is confirmed by the OTHER side before data flows', 'good');
  },
  steps: [
    { text: 'Why not just two steps? Remember from Lesson 18: packets can be <b>delayed</b> and <b>duplicated</b> in the network. Here, an <b>old SYN</b> with sequence number 90, from an earlier attempt the client already gave up on, finally reaches the server.',
      async run(s, a) { ['cT', 'sT', 'td', 'cl', 'sl', 'cS', 'sS'].forEach(n => s.show(n)); await send(s, a, 'g1', 1500); state(s, 'sS', 'SYN-RECEIVED'); } },
    { text: 'If TCP used only two steps, the server would treat its own reply as the end of the setup. It would open a connection for this old SYN, keep memory for it, and wait for data that never comes. Nobody asked for this connection.',
      run(s) { s.show('ghost'); } },
    { text: 'With three steps, the server only replies with a SYN-ACK that says <b>ack 91</b>, and waits. The client checks it. Its current SYN was number 100, so ack 91 is wrong. It answers with a <b>reset</b>, written R S T, which means: abort this. The server goes back to listen.',
      async run(s, a) { s.hide('ghost'); await send(s, a, 'g2'); s.show('think'); await send(s, a, 'g3'); state(s, 'sS', 'LISTEN'); } },
    { text: 'Now the client\'s real SYN, number 100, arrives. The server answers with its own number, 400, and ack 101. The client answers ack 401. The right connection is set up, and the old one never was.',
      async run(s, a) { s.hide('ghost'); await send(s, a, 'g4'); state(s, 'sS', 'SYN-RECEIVED'); await send(s, a, 'g5');
        await send(s, a, 'g6'); state(s, 'cS', 'ESTABLISHED'); state(s, 'sS', 'ESTABLISHED'); } },
    { text: 'So three steps are the minimum for two things. Each side\'s starting number is <b>sent and confirmed by the other side</b>, and both directions are <b>proven to work</b>. With two steps, the server would never know if the client really wanted the connection, or got the server\'s number.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'seqack',
  title: 'Sequence and ack numbers count bytes; one ack can confirm many segments',
  build(s) {
    s.tag('bT', 400, 22, 'The client\'s data as TCP sees it: a stream of numbered bytes', 'plain');
    s.bar('b1', 280, 55, 116, 34, 'bytes 101–200', '#475569');
    s.bar('b2', 400, 55, 116, 34, 'bytes 201–300', '#475569');
    s.bar('b3', 520, 55, 116, 34, 'bytes 301–400', '#475569');
    s.tag('cT', CX, 102, '💻 Client', 'title');
    s.tag('sT', SX, 102, '🗄️ Server', 'title');
    s.link('cl', [CX, 120], [CX, 380]);
    s.link('sl', [SX, 120], [SX, 380]);
    arrow(s, 'd1', 'cs', 135, 180, 'seq=101 (100 B)', COL.data, 'seq 101 · 100 bytes');
    arrow(s, 'a1', 'sc', 190, 235, 'ack=201', COL.ack, 'ack 201');
    arrow(s, 'd2', 'cs', 250, 295, 'seq=201', COL.data, 'seq 201 · 100 bytes', { ly: 286 });
    arrow(s, 'd3', 'cs', 268, 313, 'seq=301', COL.data, 'seq 301 · 100 bytes', { ly: 322 });
    arrow(s, 'a2', 'sc', 330, 375, 'ack=401', COL.ack, 'ack 401 (covers both)');
    s.tag('r1', LC, 160, 'seq = number of the', 'plain');
    s.tag('r1b', LC, 181, 'FIRST byte inside', 'plain');
    s.tag('r2', LC, 264, '= next byte I expect', 'plain');
    s.tag('rule', 400, 399, 'ack number = next byte expected = seq + bytes received', 'good');
  },
  steps: [
    { text: 'TCP treats the app\'s data as one long <b>stream of bytes</b>, and gives <b>every byte a number</b>. After the handshake, this client\'s bytes start at 101. TCP cuts the stream into pieces called <b>segments</b>. Here, three segments of 100 bytes each.',
      run(s) { ['bT', 'b1', 'b2', 'b3', 'cT', 'sT', 'cl', 'sl'].forEach(n => s.show(n)); } },
    { text: 'The first segment carries <b>sequence number 101</b>. A sequence number is the number of the <b>first byte</b> inside the segment. It carries bytes 101 to 200.',
      async run(s, a) { fill(s, 'b1', '#2563eb'); await send(s, a, 'd1'); s.show('r1'); s.show('r1b'); } },
    { text: 'The server replies <b>ack 201</b>. An ack number is not the last byte received. It is the <b>next byte expected</b>: I have everything before 201, send 201 next. So, ack equals sequence number plus the bytes received: 101 plus 100 is 201.',
      async run(s, a) { await send(s, a, 'a1'); fill(s, 'b1', '#15803d'); s.show('r2'); s.show('rule'); } },
    { text: 'With a sliding window, from Lesson 20, the client sends the next two segments without waiting: sequence numbers 201 and 301. The server sends just <b>one ack, 401</b>. It confirms both segments at once. This is a <b>cumulative ack</b>: it means, I have every byte up to 400.',
      async run(s, a) { s.show('rule'); fill(s, 'b2', '#2563eb'); fill(s, 'b3', '#2563eb');
        await Promise.all([send(s, a, 'd2'), s.wait(250, a).then(() => send(s, a, 'd3'))]);
        await send(s, a, 'a2'); fill(s, 'b2', '#15803d'); fill(s, 'b3', '#15803d'); } },
    { text: 'Sequence numbers let the receiver put segments <b>back in order</b> and spot <b>duplicates</b>: a segment whose bytes it already has is simply thrown away. TCP is full-duplex, so the server\'s data has its own sequence numbers too, starting after its own starting number.',
      run(s) { s.hl('rule'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'reliable',
  title: 'Reliable delivery: a lost segment, duplicate acks, a timeout and a resend',
  build(s) {
    timeline(s, 24, 45, 390);
    arrow(s, 'd1', 'cs', 60, 100, 'seq=101', COL.data, 'seq 101 ✔');
    arrow(s, 'a1', 'sc', 105, 145, 'ack=201', COL.ack, 'ack 201');
    arrow(s, 'd2', 'cs', 160, 185, 'seq=201', COL.data, '', { end: 400, dashed: true });
    s.tag('lost', 452, 186, '✖ lost', 'bad');
    arrow(s, 'd3', 'cs', 180, 220, 'seq=301', COL.data, 'seq 301 ✔ (kept)');
    arrow(s, 'a2', 'sc', 228, 268, 'ack=201', COL.ack, 'ack 201 again');
    s.tag('dup', LC, 295, '= duplicate ack', 'plain');
    s.tag('gap', RC, 250, 'still missing 201–300', 'plain');
    s.bar('tmr', 212, 230, 8, 140, '', '#f59e0b');
    s.tag('tmrT', LC, 200, '⏱ timer for seq 201', 'note');
    s.tag('toT', LC, 322, '⏰ timeout!', 'bad');
    arrow(s, 'd4', 'cs', 300, 340, 'seq=201 again', COL.data, 'seq 201 again ✔');
    arrow(s, 'a3', 'sc', 345, 385, 'ack=401', COL.ack, 'ack 401 (up to 400)');
    s.tag('app', RC, 377, '101–400 → app, in order', 'good');
    s.tag('fast', RC, 150, 'Fast retransmit: 3 dup acks', 'note');
  },
  steps: [
    { text: 'How does TCP make delivery <b>reliable</b>? For every segment it sends, the sender keeps a <b>copy</b> and starts a <b>timer</b>. Segment 101 arrives, and ack 201 comes back. The copy can now be deleted.',
      async run(s, a) { ['cT', 'sT', 'td', 'cl', 'sl'].forEach(n => s.show(n)); await send(s, a, 'd1'); await send(s, a, 'a1'); } },
    { text: 'Next, segment 201 is <b>lost</b> on the way, but segment 301 arrives. The server keeps bytes 301 to 400 in its buffer. But it cannot ack them yet, because 201 to 300 are missing. So it repeats <b>ack 201</b>. A repeated ack like this is called a <b>duplicate ack</b>.',
      async run(s, a) { s.show('tmrT');
        await Promise.all([send(s, a, 'd2', 800).then(() => s.show('lost')), s.wait(300, a).then(() => send(s, a, 'd3'))]);
        await send(s, a, 'a2'); s.show('dup'); s.show('gap'); } },
    { text: 'The timer for segment 201 runs out. This is a <b>retransmission timeout</b>. The sender sends its saved copy of segment 201 again, and this time it arrives.',
      async run(s, a) { s.show('tmr'); await s.wait(600, a); s.show('toT'); await send(s, a, 'd4'); } },
    { text: 'Now the server has every byte from 101 to 400, with no gap. It sends one cumulative <b>ack 401</b>, which also covers the segment it had kept. It hands the bytes to the app <b>in order</b>. The app never sees the loss.',
      async run(s, a) { await send(s, a, 'a3'); s.hide('gap'); s.show('app'); } },
    { text: 'Good to know: if the sender gets <b>three duplicate acks</b>, it does not wait for the timer. It resends at once. This is called <b>fast retransmit</b>. And a segment that fails its <b>checksum</b> is dropped and resent the same way. Numbers, acks, timers, resending and checksums together make TCP reliable.',
      run(s) { s.show('fast'); s.hl('a2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'header',
  title: 'The TCP header: the fields that matter (20 bytes, up to 60 with options)',
  build(s) {
    s.tag('top', 400, 24, 'TCP header: each row = 32 bits = 4 bytes', 'plain');
    const R = [62, 106, 150, 194, 238, 282];          // row y positions
    s.bar('sp', 270, R[0], 236, 38, 'Source port (16 bits)', '#334155');
    s.bar('dp', 510, R[0], 236, 38, 'Destination port (16 bits)', '#334155');
    s.bar('sq', 390, R[1], 476, 38, 'Sequence number (32 bits)', '#334155');
    s.bar('an', 390, R[2], 476, 38, 'Acknowledgment number (32 bits)', '#334155');
    s.bar('ho', 181, R[3], 58, 38, 'Hlen', '#334155');
    s.bar('rs', 241, R[3], 58, 38, 'Rsvd', '#334155');
    s.bar('fl', 331, R[3], 118, 38, 'Flags', '#334155');
    s.bar('wn', 510, R[3], 236, 38, 'Window (16 bits)', '#334155');
    s.bar('ck', 270, R[4], 236, 38, 'Checksum (16 bits)', '#334155');
    s.bar('up', 510, R[4], 236, 38, 'Urgent pointer', '#334155');
    s.bar('op', 390, R[5], 476, 38, 'Options (0 to 40 bytes)', '#1e293b');
    s.bar('dt', 390, 340, 476, 38, 'Data: the bytes from the app', '#0f3a5f');
    s.tag('min', 76, 126, 'rows 1–5 =', 'plain');
    s.tag('min2', 76, 160, '20 bytes', 'big');
    s.tag('max', 76, 282, 'max 60 bytes', 'plain');
    s.tag('pT', 715, 62, 'Which app (Lesson 15)', 'plain');
    s.tag('qT', 715, 106, 'Number of 1st byte', 'plain');
    s.tag('aT', 715, 150, 'Next byte expected', 'plain');
    ['SYN = start', 'ACK = ack valid', 'FIN = I am done', 'RST = abort now', 'PSH = deliver now', 'URG = urgent data']
      .forEach((t, i) => s.tag('f' + i, 715, 190 + i * 22, t, 'plain'));
    s.tag('wT', 400, 386, 'Window = free buffer space (flow control, Lessons 20 and 28)', 'note');
    s.tag('cT2', 400, 386, 'Checksum = error check over header + data (Lesson 19)', 'note');
    s.tag('sizes', 400, 386, 'TCP header 20–60 bytes · UDP header always 8 bytes (Lesson 27)', 'good');
  },
  steps: [
    { text: 'Every TCP segment starts with a <b>header</b>: extra information TCP adds in front of the data, as you saw in Lesson 8. Each row is 32 bits, which is 4 bytes. The five fixed rows make the minimum header: <b>20 bytes</b>. Options can add up to 40 more, so the header is <b>20 to 60 bytes</b>.',
      run(s) { ['top', 'sp', 'dp', 'sq', 'an', 'ho', 'rs', 'fl', 'wn', 'ck', 'up', 'op', 'dt', 'min', 'min2', 'max'].forEach(n => s.show(n)); } },
    { text: 'Row one: the <b>source port</b> and <b>destination port</b>, 16 bits each. They tell TCP which application the data belongs to, as in Lesson 15. Notice there is no IP address here. IP addresses are in the IP header.',
      run(s) { s.hl('sp'); s.hl('dp'); s.show('pT'); } },
    { text: 'Rows two and three: the <b>sequence number</b> and the <b>acknowledgment number</b>, 32 bits each. These are the two numbers you saw in the handshake and in the data transfer.',
      run(s) { s.hl('sp', false); s.hl('dp', false); s.show('pT'); s.hl('sq'); s.hl('an'); s.show('qT'); s.show('aT'); } },
    { text: 'Row four holds the <b>flags</b>: one bit each, switched on or off. <b>SYN</b> starts a connection. <b>ACK</b> says the ack number is valid. <b>FIN</b> says: I have no more data. <b>Reset</b>, written R S T, aborts the connection at once. Two more are push and urgent. The header length field next to them says how long the header is.',
      run(s) { ['sq', 'an'].forEach(n => s.hl(n, false)); ['pT', 'qT', 'aT'].forEach(n => s.show(n)); s.hl('fl'); s.hl('ho'); for (let i = 0; i < 6; i++) s.show('f' + i); } },
    { text: 'The <b>window</b> field is the receive window from Lesson 20: how many more bytes the receiver can accept right now. That is flow control.',
      run(s) { s.hl('fl', false); s.hl('ho', false); s.hl('wn'); s.show('wT'); } },
    { text: 'The <b>checksum</b> checks the header and the data for errors, like in Lesson 19. A damaged segment is thrown away, and the sender resends it after a timeout. Compare the sizes: the TCP header is 20 to 60 bytes, the UDP header is always 8 bytes. Lesson 27 compares the two.',
      async run(s, a) { s.hl('wn', false); s.hide('wT'); s.hl('ck'); s.show('cT2'); await s.wait(1800, a); s.hide('cT2'); s.show('sizes'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'close',
  title: 'Closing a connection: FIN, ACK, FIN, ACK, then TIME-WAIT',
  build(s) {
    timeline(s, 24, 72, 372);
    s.tag('cS', CX, 50, 'ESTABLISHED', 'note');
    s.tag('sS', SX, 50, 'ESTABLISHED', 'note');
    arrow(s, 'f1', 'cs', 88, 133, 'FIN  seq=501', COL.fin, 'FIN: seq 501');
    arrow(s, 'k1', 'sc', 148, 193, 'ACK  ack=502', COL.ack, 'ACK: ack 502');
    arrow(s, 'dd', 'sc', 205, 248, 'data  seq=701', COL.data, 'data: seq 701, 100 B');
    s.tag('half', RC, 222, 'still allowed (half-close)', 'plain');
    arrow(s, 'f2', 'sc', 262, 307, 'FIN  seq=801', COL.fin, 'FIN: seq 801');
    arrow(s, 'k2', 'cs', 318, 363, 'ACK  ack=802', COL.ack, 'ACK: ack 802');
    s.bar('tw', 214, 352, 8, 60, '', '#f59e0b');
    s.tag('twT', LC, 350, '⏳ wait 2 × MSL', 'note');
    s.tag('sum', 400, 398, 'TIME-WAIT = 2 × MSL · RFC 9293: MSL = 2 minutes · Linux waits 60 s', 'good');
  },
  steps: [
    { text: 'Now the client has finished sending. Its next sequence number is 501. It sends a <b>FIN</b> segment, short for finish. It means: I have no more data to send. The client moves to FIN-wait-1. The server moves to close-wait.',
      async run(s, a) { ['cT', 'sT', 'td', 'cl', 'sl', 'cS', 'sS'].forEach(n => s.show(n)); state(s, 'cS', 'FIN-WAIT-1'); await send(s, a, 'f1'); state(s, 'sS', 'CLOSE-WAIT'); } },
    { text: 'The server acknowledges it with <b>ack 502</b>. Like a SYN, a FIN uses up one sequence number. The client moves to FIN-wait-2. Now only the client-to-server direction is closed.',
      async run(s, a) { await send(s, a, 'k1'); state(s, 'cS', 'FIN-WAIT-2'); } },
    { text: 'TCP is <b>full-duplex</b>: each direction closes on its own. So the server may still send its last data to the client. This in-between stage is called a <b>half-close</b>.',
      async run(s, a) { await send(s, a, 'dd'); s.show('half'); } },
    { text: 'When the server is done, it sends its own <b>FIN</b>, sequence number 801, and moves to last-ack. The client answers <b>ack 802</b>, and the server closes. That makes four messages: FIN, ACK, FIN, ACK. If the server has nothing left to send, its ACK and FIN can travel together in one segment.',
      async run(s, a) { state(s, 'sS', 'LAST-ACK'); await send(s, a, 'f2'); state(s, 'cS', 'TIME-WAIT'); await send(s, a, 'k2'); state(s, 'sS', 'CLOSED'); } },
    { text: 'The client does not close at once. It waits in <b>time-wait</b> for twice the maximum segment lifetime. Two reasons. One: if its last ACK was lost, the server will resend its FIN, and the client can ack it again. Two: old, delayed segments die out, so they cannot confuse a new connection on the same ports. Then it closes.',
      async run(s, a) { s.show('tw'); s.show('twT'); s.show('sum'); await s.wait(1500, a); state(s, 'cS', 'CLOSED'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'synflood',
  title: 'SYN flood: fake SYNs fill the server\'s half-open table (awareness)',
  build(s) {
    s.node('atk', 110, 120, '😈', 'Attacker (fake source IPs)', { w: 80, h: 60, iconSize: 28 });
    s.node('usr', 110, 300, '💻', 'Real user', { w: 80, h: 60, iconSize: 28 });
    s.node('srv', 440, 210, '🗄️', 'Server', { w: 80, h: 60, iconSize: 28 });
    s.link('l1', [152, 128], [398, 200]);
    s.link('l2', [152, 292], [398, 220]);
    s.tag('tbl', 660, 120, 'Half-open table (SYN-RECEIVED)', 'plain');
    for (let i = 0; i < 5; i++) s.bar('t' + i, 660, 150 + i * 34, 200, 28, 'free', '#1e293b');
    s.tag('void', 440, 50, '❓ fake addresses: nobody replies', 'plain');
    for (let i = 0; i < 5; i++) { s.packet('a' + i, 'SYN', COL.syn); s.packet('r' + i, 'SYN-ACK', COL.syn); }
    s.packet('u', 'SYN', COL.syn);
    s.tag('drop', 300, 365, '✖ Table full: the real user\'s SYN is dropped', 'bad');
    s.tag('def', 400, 397, 'Defences: SYN cookies, firewalls and rate limits (Lesson 39)', 'good');
  },
  steps: [
    { text: 'This is an attack, for awareness. When a server gets a SYN, it sends a SYN-ACK and <b>remembers</b> the half-finished connection while it waits for the final ACK. These entries are called <b>half-open</b> connections, and the server has room for only a limited number.',
      run(s) { ['atk', 'usr', 'srv', 'l1', 'l2', 'tbl'].forEach(n => s.show(n)); for (let i = 0; i < 5; i++) s.show('t' + i); } },
    { text: 'In a <b>SYN flood</b>, an attacker sends a huge number of SYNs, often with <b>fake source addresses</b>. The server replies to each one with a SYN-ACK and keeps a slot for it.',
      async run(s, a) {
        await Promise.all([0, 1, 2, 3, 4].map(i => { s.at('a' + i, 'atk');
          return s.wait(i * 220, a).then(() => { s.show('a' + i); return s.move('a' + i, ['atk', 'srv', 't' + i], 1400, a); })
            .then(() => { s.hide('a' + i); s.setText('t' + i, 'waiting for ACK…'); fill(s, 't' + i, '#7f1d1d'); }); })); } },
    { text: 'But the SYN-ACKs go to addresses that never answer. So no final ACK ever comes, and every slot stays busy until it times out.',
      async run(s, a) { s.show('void');
        await Promise.all([0, 1, 2, 3, 4].map(i => { s.at('r' + i, 'srv');
          return s.wait(i * 150, a).then(() => { s.show('r' + i); return s.move('r' + i, ['srv', [300 + i * 70, 70]], 1100, a); })
            .then(() => s.hide('r' + i)); })); } },
    { text: 'Now a <b>real user</b> sends a SYN. The table is full, so the server cannot accept it. Real users are locked out. This is a <b>denial of service</b>.',
      async run(s, a) { s.at('u', 'usr'); s.show('u'); await s.move('u', ['usr', [330, 240]], 1100, a); s.hide('u'); s.show('drop'); } },
    { text: 'Defences include <b>SYN cookies</b>, where the server stores nothing until the final ACK and hides the needed information inside its own starting sequence number, plus firewalls and rate limits. Lesson 39 covers attacks in more detail.',
      run(s) { s.show('def'); } },
  ]
},
];
