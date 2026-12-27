/* Lesson 19: Framing & Error Detection: animated scenes
 * Every bit pattern shown here (bit stuffing, parity counts, checksum sum, CRC division, Hamming syndrome)
 * was computed and checked with a small script before it was put into a scene.
 */
const C = { one: '#2563eb', zero: '#334155', flag: '#b45309', stuff: '#16a34a', err: '#dc2626', par: '#7c3aed', gen: '#c2410c', res: '#0e7490', pad: '#1e293b' };
// A row of bit cells built with s.bar. p = id prefix, ids are p0, p1, ...
const bitRow = (s, p, str, x0, y, step = 46, w = 40, col) =>
  [...str].forEach((b, i) => s.bar(p + i, x0 + i * step, y, w, 30, b, col ? col(b, i) : (b === '1' ? C.one : C.zero)));
// Change a bit cell's label and/or colour (s.setText would resize a bar, so edit it directly)
const setBit = (s, id, label, color) => {
  const g = s.items[id].g;
  if (label != null) g.querySelector('text').textContent = label;
  if (color) g.querySelector('rect').setAttribute('fill', color);
};
const showRow = (s, p, n) => { for (let i = 0; i < n; i++) s.show(p + i); };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'framing',
  title: 'Framing: where does one frame end and the next begin?',
  build(s) {
    s.tag('dll', 400, 30, 'Data link layer (Layer 2): framing · MAC addressing · error control · flow control', 'note');
    s.tag('rawT', 400, 66, 'What the physical layer hands over: just a stream of bits', 'title');
    bitRow(s, 'r', '011010011101001011100101', 55, 102, 30, 26);
    s.tag('q', 400, 145, 'Where does one frame end and the next one begin?  ✖', 'bad');
    s.bar('f1', 70, 200, 96, 34, '01111110', C.flag);
    s.bar('d1', 230, 200, 210, 34, 'Frame 1', '#1e3a8a');
    s.bar('f2', 390, 200, 96, 34, '01111110', C.flag);
    s.bar('d2', 550, 200, 210, 34, 'Frame 2', '#1e3a8a');
    s.bar('f3', 710, 200, 96, 34, '01111110', C.flag);
    s.tag('flagT', 400, 245, 'Flag = a special pattern at the start and end of every frame', 'good');
    s.packet('eye', '👀', '#fde047');
    s.tag('m1', 400, 288, '1. Character count: the header says how many bytes the frame has', '');
    s.tag('m2', 400, 320, '2. Byte stuffing: flag byte + escape (ESC) byte', '');
    s.tag('m3', 400, 352, '3. Bit stuffing: flag 01111110, add a 0 after five 1s', '');
    s.tag('cc', 400, 320, 'Character count is fragile: one corrupted count → every later frame is misread', 'bad');
    s.tag('eth', 400, 392, 'Ethernet: preamble + start frame delimiter mark the start · FCS (CRC-32) at the end', 'note');
  },
  steps: [
    { text: 'The data link layer, layer 2, sits just above the physical layer. Its jobs are framing, MAC addressing, error control and flow control. This lesson covers <b>framing</b> and <b>error detection</b>.',
      run(s) { s.show('dll'); } },
    { text: 'The physical layer only delivers a long stream of zeros and ones. Looking at it, the receiver cannot tell where one frame ends and the next one begins. That is the <b>framing problem</b>.',
      async run(s, a) { s.show('rawT'); showRow(s, 'r', 24);
        s.at('eye', [55, 130]); s.show('eye'); await s.move('eye', [[55, 130], [745, 130]], 1800, a); s.hide('eye'); s.show('q'); } },
    { text: 'The common fix is a <b>flag</b>: a special bit pattern placed at the start and end of every frame. The receiver watches the stream for the flag, so it always knows where a frame begins and ends.',
      async run(s, a) { s.hide('eye'); s.hide('q'); ['f1', 'd1', 'f2', 'd2', 'f3', 'flagT'].forEach(n => s.show(n));
        s.at('eye', [70, 170]); s.show('eye');
        await s.move('eye', [[70, 170], [390, 170]], 1300, a); s.hl('f2');
        await s.move('eye', [[390, 170], [710, 170]], 1300, a); s.hl('f3'); s.hl('f1'); s.hide('eye'); } },
    { text: 'Textbooks list three classic methods. A <b>character count</b> in the header says how long the frame is. <b>Byte stuffing</b> uses a flag byte and an escape byte. <b>Bit stuffing</b> uses an eight-bit flag: a zero, six ones, and a zero.',
      run(s) { s.hide('eye'); ['f1', 'f2', 'f3'].forEach(n => s.hl(n, false)); ['m1', 'm2', 'm3'].forEach(n => s.show(n)); } },
    { text: 'The character count method is fragile. If noise corrupts the count itself, the receiver jumps to the wrong place, and every frame after it is misread. That is why flags with stuffing are preferred.',
      run(s) { s.hide('m2'); s.show('cc'); s.hl('m1'); } },
    { text: 'Real Ethernet marks the start of a frame with a <b>preamble</b> and a start frame delimiter. At the end of every frame sits a four-byte <b>FCS</b>, the error check you met in Lesson 8. It is a CRC, which we will build later in this lesson.',
      run(s) { s.hl('m1', false); s.hide('cc'); s.show('m2'); s.show('eth'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bitstuff',
  title: 'Bit stuffing: add a 0 after five 1s, remove it at the receiver',
  build(s) {
    s.tag('top', 400, 28, 'Bit stuffing flag = 01111110 (a 0, six 1s, a 0). It must never appear inside the data.', 'note');
    s.tag('dT', 70, 82, 'Data', 'title');
    bitRow(s, 'd', '01111110', 170, 82);
    s.tag('looks', 660, 82, 'The data looks like a flag! ✖', 'bad');
    s.tag('cnt', 660, 82, 'five 1s in a row → stuff a 0', 'good');
    s.packet('ptr', '▼', '#fde047');
    s.tag('sT', 400, 132, 'Sent on the wire', 'title');
    s.bar('fs', 85, 172, 104, 30, '01111110', C.flag);
    bitRow(s, 's', '011111010', 170, 172, 46, 40, (b, i) => i === 6 ? C.stuff : (b === '1' ? C.one : C.zero));
    s.bar('fe', 650, 172, 104, 30, '01111110', C.flag);
    s.tag('sNote', 400, 214, 'The green 0 is stuffed: now six 1s never appear inside the frame', 'good');
    s.tag('rT', 70, 262, 'Receiver', 'title');
    bitRow(s, 'o', '01111110', 170, 262);
    s.tag('rNote', 640, 262, 'five 1s then 0 → delete the 0', 'good');
    s.tag('rNote2', 640, 296, 'five 1s then 1 → that is a flag', 'plain');
    s.tag('bT', 75, 350, 'Bytes in', 'title');
    ['A', 'FLAG', 'B', 'ESC', 'C'].forEach((b, i) => s.bar('bi' + i, 160 + i * 64, 350, 58, 28, b, b === 'FLAG' || b === 'ESC' ? C.flag : '#1e3a8a'));
    s.tag('bT2', 75, 392, 'Sent', 'title');
    ['A', 'ESC', 'FLAG', 'B', 'ESC', 'ESC', 'C'].forEach((b, i) => s.bar('bo' + i, 160 + i * 64, 392, 58, 28, b,
      (i === 1 || i === 4) ? C.stuff : (b === 'FLAG' || b === 'ESC' ? C.flag : '#1e3a8a')));
    s.tag('bNote', 670, 370, 'ESC added before FLAG and ESC', 'plain');
  },
  steps: [
    { text: 'In bit stuffing, every frame starts and ends with the same flag: a zero, six ones, and a zero. But what if the data itself contains that pattern? The receiver would think the frame had ended early.',
      run(s) { s.show('top'); s.show('dT'); showRow(s, 'd', 8); s.show('looks'); } },
    { text: 'So the sender counts the ones as it sends. After <b>five ones in a row</b>, it always inserts an extra zero, whatever the next bit is.',
      async run(s, a) { s.hide('looks');
        s.at('ptr', [170, 54]); s.show('ptr');
        for (let i = 1; i <= 5; i++) { await s.move('ptr', [[170 + (i - 1) * 46, 54], [170 + i * 46, 54]], 380, a); s.hl('d' + i); }
        s.show('cnt'); } },
    { text: 'The stuffed zero, shown in green, breaks the run of ones. Now six ones can never appear inside the frame, so the flag stays unique. The frame is sent between two flags.',
      run(s) { s.hide('ptr'); for (let i = 1; i <= 5; i++) s.hl('d' + i, false);
        ['sT', 'fs', 'fe', 'sNote'].forEach(n => s.show(n)); showRow(s, 's', 9); s.hl('s6'); } },
    { text: 'The receiver does the opposite. After five ones, if the next bit is a zero, it deletes that zero. If the next bit is a one, it knows it is looking at a flag. The original data comes back exactly.',
      async run(s, a) { s.hl('s6', false); setBit(s, 's6', '✖', '#475569'); s.hide('sNote');
        s.show('rT'); s.show('rNote'); s.show('rNote2'); await s.wait(500, a); showRow(s, 'o', 8); } },
    { text: '<b>Byte stuffing</b> works the same way with whole bytes. Before any flag byte or escape byte inside the data, the sender adds an <b>escape</b> byte. The receiver removes each escape byte and keeps the byte after it as data.',
      async run(s, a) { s.show('bT'); for (let i = 0; i < 5; i++) s.show('bi' + i);
        await s.wait(700, a); s.show('bT2'); for (let i = 0; i < 7; i++) s.show('bo' + i); s.show('bNote'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'errors',
  title: 'Errors: single-bit vs burst, and detection (resend) vs correction (fix)',
  build(s) {
    s.tag('sT', 75, 60, 'Sent', 'title');
    bitRow(s, 'a', '10110010', 170, 60);
    s.node('noise', 650, 60, '⚡', '', { w: 56, h: 44, iconSize: 24 });
    s.tag('nT', 650, 102, 'noise on the line', 'plain');
    s.tag('oT', 75, 135, 'Single-bit', 'title');
    bitRow(s, 'b', '10100010', 170, 135, 46, 40, (b, i) => i === 3 ? C.err : (b === '1' ? C.one : C.zero));
    s.tag('oN', 640, 135, 'only 1 bit changed', 'bad');
    s.tag('uT', 75, 200, 'Burst', 'title');
    bitRow(s, 'c', '10000110', 170, 200, 46, 40, (b, i) => [2, 3, 5].includes(i) ? C.err : (b === '1' ? C.one : C.zero));
    s.tag('uN', 640, 200, '2 or more bits changed', 'bad');
    s.tag('uL', 331, 240, '◄── burst length 4: first to last wrong bit ──►', 'plain');
    s.packet('z1', '⚡', '#fbbf24'); s.packet('z2', '⚡', '#fbbf24');
    s.node('snd', 80, 316, '💻', 'Sender', { w: 70, h: 54, iconSize: 24 });
    s.node('rcv', 720, 316, '🖥️', 'Receiver', { w: 70, h: 54, iconSize: 24 });
    s.link('ln', [118, 316], [682, 316]);
    s.tag('red', 400, 276, 'Redundancy: send data + a few extra check bits', 'note');
    s.tag('det', 400, 276, 'Detection: "something is wrong" → discard, send again (ARQ)', 'bad');
    s.tag('cor', 400, 276, 'Correction: "bit 4 is wrong" → flip it back, no resend (FEC)', 'good');
    s.packet('fr', 'frame ✖', '#fca5a5');
    s.packet('nak', '↩ resend', '#fde047');
    s.packet('ok', 'frame ✔', '#86efac');
    s.tag('sum', 400, 392, 'Detection: parity, checksum, CRC (cheap)  ·  Correction: Hamming code (more extra bits)', 'note');
  },
  steps: [
    { text: 'Noise on the medium can flip bits: a zero becomes a one, or a one becomes a zero. In a <b>single-bit error</b>, only one bit of the data unit changes.',
      async run(s, a) { ['sT', 'noise', 'nT', 'oT', 'oN'].forEach(n => s.show(n)); showRow(s, 'a', 8);
        s.at('z1', 'noise'); s.show('z1'); await s.move('z1', ['noise', [308, 112]], 1100, a); s.hide('z1'); showRow(s, 'b', 8); } },
    { text: 'In a <b>burst error</b>, two or more bits change. The burst length is counted from the first wrong bit to the last. Bursts are common on real links, because one spike of noise usually lasts longer than one bit.',
      async run(s, a) { s.hide('z1'); s.at('z2', 'noise'); s.show('z2');
        await s.move('z2', ['noise', [331, 176]], 1100, a); s.hide('z2'); ['uT', 'uN', 'uL'].forEach(n => s.show(n)); showRow(s, 'c', 8); } },
    { text: 'To catch errors, the sender adds <b>redundant bits</b>: a few extra bits calculated from the data. The receiver calculates them again and compares. If they do not match, the data was damaged.',
      run(s) { s.hide('z2'); ['snd', 'rcv', 'ln', 'red'].forEach(n => s.show(n)); } },
    { text: 'With <b>error detection</b>, the receiver only learns that something is wrong, not where. It throws the frame away, and the frame is sent again. This is called automatic repeat request.',
      async run(s, a) { s.hide('red'); s.show('det');
        s.at('fr', 'snd'); s.show('fr'); await s.move('fr', ['snd', 'rcv'], 1300, a); s.hide('fr');
        s.at('nak', 'rcv'); s.show('nak'); await s.move('nak', ['rcv', 'snd'], 1200, a); s.hide('nak');
        s.at('ok', 'snd'); s.show('ok'); await s.move('ok', ['snd', 'rcv'], 1300, a); } },
    { text: 'With <b>error correction</b>, the receiver also finds which bit is wrong and flips it back itself, with no resend. That needs more extra bits. It is called forward error correction.',
      async run(s, a) { s.hide('det'); s.hide('ok'); s.show('cor'); s.hide('fr'); s.hide('nak');
        await s.wait(400, a); setBit(s, 'b3', '1', C.stuff); s.hl('b3'); } },
    { text: 'Detection is cheap, so most network links use it: parity, checksum and CRC. Correction, like Hamming code, is used where resending is slow or impossible, such as memory chips and deep-space links.',
      run(s) { s.hl('b3', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'parity',
  title: 'Parity check: one extra bit catches one flip, but misses two',
  build(s) {
    s.tag('top', 400, 30, 'Even parity: add 1 bit so the total number of 1s is even  ·  Odd parity: make it odd', 'note');
    s.tag('sT', 85, 90, 'Sent', 'title');
    bitRow(s, 'a', '1011011', 190, 90, 46, 40);
    s.bar('ap', 190 + 7 * 46 + 12, 90, 40, 30, '1', C.par);
    s.tag('pL', 640, 90, '← parity bit', 'plain');
    s.tag('c1', 400, 132, 'Data has five 1s → parity bit = 1 → total six 1s (even)', 'good');
    s.packet('fr', '📦 frame', '#fde047');
    s.tag('rT', 85, 205, 'Received', 'title');
    bitRow(s, 'b', '1011011', 190, 205, 46, 40);
    s.bar('bp', 190 + 7 * 46 + 12, 205, 40, 30, '1', C.par);
    s.tag('v0', 400, 248, 'Receiver counts six 1s → even → accept ✔', 'good');
    s.tag('v1', 400, 248, 'One bit flipped → seven 1s → odd → error detected ✔', 'good');
    s.tag('v2', 400, 248, 'Two bits flipped → eight 1s → even → error MISSED ✖', 'bad');
    s.tag('rule', 400, 290, 'Single parity detects any odd number of flipped bits, never an even number', 'note');
    s.tag('d2a', 400, 352, 'Two-dimensional parity: a parity bit for every row AND every column', 'title');
    s.tag('d2b', 400, 386, 'Detects all 1-, 2- and 3-bit errors, and can locate and fix a single flipped bit', 'plain');
  },
  steps: [
    { text: '<b>Parity</b> is the simplest check. The sender counts the ones in the data. With <b>even parity</b>, it adds one bit so that the total number of ones becomes even. Odd parity makes the total odd instead.',
      run(s) { ['top', 'sT', 'ap', 'pL'].forEach(n => s.show(n)); showRow(s, 'a', 7); } },
    { text: 'Here the data has five ones, so the even parity bit is a one, making six. The frame is sent, and the receiver counts the ones again. Six is even, so the data is accepted.',
      async run(s, a) { s.show('c1'); s.at('fr', [400, 120]); s.show('fr');
        await s.move('fr', [[400, 120], [400, 180]], 1100, a); s.hide('fr');
        s.show('rT'); s.show('bp'); showRow(s, 'b', 7); s.show('v0'); } },
    { text: 'Now noise flips one bit, a zero into a one. The receiver counts seven ones, which is odd. The parity check fails, so the error is <b>detected</b>.',
      run(s) { s.hide('fr'); s.hide('v0'); setBit(s, 'b1', '1', C.err); s.hl('b1'); s.show('v1'); } },
    { text: 'But if <b>two</b> bits flip, the count changes by two and is even again. The receiver says everything is fine, and the error is <b>missed</b>. Single parity catches only an odd number of bit errors.',
      run(s) { s.hide('v1'); setBit(s, 'b1', '1', C.err); setBit(s, 'b4', '1', C.err); s.hl('b1'); s.hl('b4'); s.show('v2'); s.show('rule'); } },
    { text: '<b>Two-dimensional parity</b> arranges the data in rows and adds a parity bit for every row and every column. It catches all one, two and three bit errors, and it can even locate a single flipped bit and fix it.',
      run(s) { s.hl('b1', false); s.hl('b4', false); s.show('d2a'); s.show('d2b'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'checksum',
  title: 'Checksum: add the words, wrap the carry around, flip the bits',
  build(s) {
    const X = 330, ST = 34, W = 30;
    s.tag('top', 400, 28, 'Toy example with 8-bit words (the real Internet checksum uses 16-bit words)', 'note');
    s.tag('l1', 190, 70, 'Word 1', 'title');  bitRow(s, 'w', '10110011', X, 70, ST, W);
    s.tag('l2', 190, 108, '+ Word 2', 'title'); bitRow(s, 'v', '01101010', X, 108, ST, W);
    s.tag('l3', 190, 152, 'Sum', 'title');
    s.bar('cy', X - ST, 152, W, 30, '1', C.err);
    bitRow(s, 'u', '00011101', X, 152, ST, W);
    s.tag('cyT', 680, 152, '9 bits: a carry came out', 'bad');
    s.packet('cp', '+1', '#fca5a5');
    s.tag('l4', 190, 196, 'Wrap carry', 'title'); bitRow(s, 'p', '00011110', X, 196, ST, W);
    s.tag('pT', 680, 196, 'carry added back at the right', 'plain');
    s.tag('l5', 190, 240, 'Checksum', 'title'); bitRow(s, 'k', '11100001', X, 240, ST, W, () => C.par);
    s.tag('kT', 680, 240, 'flip every bit', 'plain');
    s.tag('r1', 400, 290, 'Receiver adds Word 1 + Word 2 + Checksum = 11111111 → flip → 00000000 → accept ✔', 'good');
    s.tag('r2', 400, 330, 'Any bit changed → the result is not all 0s → discard ✖', 'bad');
    s.tag('use', 400, 392, 'Real one: 16-bit words · used in the IPv4 header, TCP, UDP, ICMP · IPv6 header has none', 'note');
  },
  steps: [
    { text: 'The <b>checksum</b> is the check used by IP, TCP and UDP. The sender splits the data into equal-sized words. We use two 8-bit words to keep it small. The real Internet checksum uses 16-bit words.',
      run(s) { ['top', 'l1', 'l2'].forEach(n => s.show(n)); showRow(s, 'w', 8); showRow(s, 'v', 8); } },
    { text: 'First, it adds the words. The answer has one bit too many: a <b>carry</b> comes out of the left end.',
      run(s) { ['l3', 'cy', 'cyT'].forEach(n => s.show(n)); showRow(s, 'u', 8); s.hl('cy'); } },
    { text: 'In this kind of addition, called one\'s complement addition, the carry is not thrown away. It wraps around and is added back at the right end.',
      async run(s, a) { s.hl('cy', false); s.at('cp', 'cy'); s.show('cp');
        await s.move('cp', ['cy', [296, 174], [568, 174]], 1500, a); s.hide('cp');
        s.show('l4'); s.show('pT'); showRow(s, 'p', 8); s.hl('p7'); } },
    { text: 'Then it flips every bit: ones become zeros, and zeros become ones. The result is the <b>checksum</b>, and it is sent along with the data.',
      run(s) { s.hide('cp'); s.hl('p7', false); s.show('l5'); s.show('kT'); showRow(s, 'k', 8); } },
    { text: 'The receiver adds all the words and the checksum together, in the same way. If nothing changed, the sum is all ones, and flipping it gives all zeros. So the data is accepted.',
      run(s) { s.show('r1'); } },
    { text: 'If any bit changed on the way, the result is not all zeros, and the packet is discarded. The checksum is simple and fast in software, but it is weaker than CRC. For example, it cannot notice two words that swapped places.',
      run(s) { s.show('r2'); s.show('use'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'crc',
  title: 'CRC: modulo-2 division, append the remainder, receiver checks for remainder 0',
  build(s) {
    const X = 230, ST = 34, W = 30;
    const cell = (p, str, c0, y, color) => [...str].forEach((b, i) => s.bar(p + i, X + (c0 + i) * ST, y, W, 26, b, color));
    s.tag('top', 400, 28, 'Data 1101 · Generator 1011 (x³ + x + 1, degree 3) → append 3 zeros', 'note');
    s.tag('dvT', 130, 68, 'Dividend', 'title');
    cell('q', '1101', 0, 68, C.one); cell('z', '000', 4, 68, C.pad);
    // four XOR steps: generator row under the window, then the result (with the next bit brought down)
    [['g1', 0, 102], ['g2', 1, 170], ['g3', 2, 238], ['g4', 3, 306]].forEach(([p, c, y]) => cell(p, '1011', c, y, C.gen));
    [['x1', '1100', 1, 136], ['x2', '1110', 2, 204], ['x3', '1010', 3, 272]].forEach(([p, str, c, y]) => cell(p, str, c, y, C.res));
    cell('rm', '001', 4, 340, C.par);
    [['t1', 102], ['t2', 170], ['t3', 238], ['t4', 306]].forEach(([id, y]) => s.tag(id, 130, y, 'XOR 1011', 'plain'));
    s.tag('rT', 130, 340, 'Remainder', 'title');
    s.tag('m2', 655, 80, 'Modulo-2 = XOR, no carries', '');
    s.tag('m2b', 655, 112, '0⊕0=0 · 1⊕1=0 · 1⊕0=1', 'plain');
    s.tag('rem', 655, 160, 'Remainder: 3 bits = 001', 'good');
    s.tag('cwT', 655, 205, 'Sent: data + remainder', 'title');
    [...'1101001'].forEach((b, i) => s.bar('cw' + i, 565 + i * 30, 240, 26, 26, b, i >= 4 ? C.par : C.one));
    s.tag('ok', 655, 285, 'Receiver ÷ 1011 → remainder 000 ✔', 'good');
    s.tag('bad', 655, 285, '1 bit flipped → remainder 110 ✖', 'bad');
    s.tag('eth', 400, 392, 'Ethernet FCS = CRC-32: a 32-bit remainder at the end of every frame', 'note');
  },
  steps: [
    { text: '<b>CRC</b>, the cyclic redundancy check, divides the data by a fixed bit pattern called the <b>generator</b>. Both sides agree on it in advance. Our generator has degree 3, so the sender first appends <b>three zeros</b> to the data.',
      run(s) { ['top', 'dvT'].forEach(n => s.show(n)); showRow(s, 'q', 4); showRow(s, 'z', 3); } },
    { text: 'The division uses <b>modulo-2</b> arithmetic: just XOR, with no carries and no borrows. Matching bits give zero, and different bits give one. The generator is XORed under the first four bits.',
      run(s) { ['m2', 'm2b', 't1'].forEach(n => s.show(n)); showRow(s, 'g1', 4); showRow(s, 'x1', 4); } },
    { text: 'Each result brings down the next bit of the dividend. Whenever the leading bit is a one, XOR the generator again, and repeat.',
      async run(s, a) { s.show('t2'); showRow(s, 'g2', 4); showRow(s, 'x2', 4);
        await s.wait(900, a); s.show('t3'); showRow(s, 'g3', 4); showRow(s, 'x3', 4); } },
    { text: 'After the last step, what is left is the <b>remainder</b>. It always has one bit fewer than the generator, so here it is 3 bits long.',
      run(s) { s.show('t4'); showRow(s, 'g4', 4); s.show('rT'); showRow(s, 'rm', 3); s.show('rem'); for (let i = 0; i < 3; i++) s.hl('rm' + i); } },
    { text: 'The sender puts the remainder in place of the three zeros and sends data plus remainder. Those extra bits are the CRC.',
      run(s) { for (let i = 0; i < 3; i++) s.hl('rm' + i, false); s.show('cwT'); showRow(s, 'cw', 7); } },
    { text: 'The receiver divides the whole frame by the same generator. If the remainder is <b>zero</b>, nothing changed on the way, and the frame is accepted.',
      run(s) { s.show('ok'); } },
    { text: 'If even one bit flipped, the remainder is <b>not zero</b>, and the frame is discarded. Ethernet does exactly this with a 32-bit CRC, stored in the FCS field at the end of every frame.',
      run(s) { s.hide('ok'); setBit(s, 'cw2', '1', C.err); s.hl('cw2'); s.show('bad'); s.show('eth'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hamming',
  title: 'Hamming code (awareness): parity bits at positions 1, 2, 4 point to the wrong bit',
  build(s) {
    const pos = i => 190 + i * 70;
    s.tag('top', 400, 28, 'Hamming(7,4): 4 data bits + 3 parity bits = 7 bits · data = 1011', 'note');
    [...'0110011'].forEach((b, i) => {
      const p = [0, 1, 3].includes(i);
      s.tag('n' + i, pos(i), 70, 'pos ' + (i + 1), 'plain');
      s.bar('h' + i, pos(i), 108, 56, 34, (p ? 'P' : 'D') + ' ' + b, p ? C.par : C.one);
    });
    s.tag('k1', 330, 170, 'P1 checks positions 1, 3, 5, 7', '');
    s.tag('k2', 330, 204, 'P2 checks positions 2, 3, 6, 7', '');
    s.tag('k4', 330, 238, 'P4 checks positions 4, 5, 6, 7', '');
    s.tag('e1', 590, 170, '✖ fails', 'bad');
    s.tag('e2', 590, 204, '✔ passes', 'good');
    s.tag('e4', 590, 238, '✖ fails', 'bad');
    s.tag('syn', 400, 288, 'P4 + P1 failed → 4 + 1 = 5 → flip bit 5', 'big');
    s.tag('f1', 400, 346, 'How many parity bits r for m data bits?  Smallest r with  2^r ≥ m + r + 1', 'note');
    s.tag('f2', 400, 386, 'm = 4 → r = 3 (8 ≥ 8)  ·  m = 7 → r = 4  ·  m = 8 → r = 4 (16 ≥ 13)', 'plain');
  },
  steps: [
    { text: '<b>Hamming code</b> goes one step further than parity: it can <b>correct</b> a single-bit error. Parity bits sit at the positions that are powers of two: 1, 2 and 4. The data bits fill the other positions.',
      run(s) { s.show('top'); for (let i = 0; i < 7; i++) { s.show('n' + i); s.show('h' + i); } } },
    { text: 'Each parity bit checks its own group of positions. Every position belongs to a different mix of groups, like a binary address. Here, 4 data bits need 3 parity bits, so 7 bits are sent.',
      run(s) { ['k1', 'k2', 'k4'].forEach(n => s.show(n)); } },
    { text: 'Now the bit at position 5 flips. The receiver re-checks every group. The groups of parity bits 1 and 4 fail. The group of parity bit 2 passes.',
      run(s) { setBit(s, 'h4', 'D 1', C.err); s.hl('h4'); ['e1', 'e2', 'e4'].forEach(n => s.show(n)); } },
    { text: 'Add up the positions of the failing parity bits: 4 plus 1 is 5. So bit 5 is the wrong one. The receiver flips it back by itself, with no resend.',
      async run(s, a) { s.hl('h4', false); setBit(s, 'h4', 'D 1', C.err); s.show('syn'); await s.wait(900, a); setBit(s, 'h4', 'D 0', C.stuff); s.hl('h4'); } },
    { text: 'For GATE and bank exams, remember the rule for the number of parity bits. Two to the power r must be at least m plus r plus one, where m is the number of data bits. For 4 data bits, r is 3.',
      run(s) { s.hl('h4', false); s.show('f1'); s.show('f2'); } },
  ]
},
];
