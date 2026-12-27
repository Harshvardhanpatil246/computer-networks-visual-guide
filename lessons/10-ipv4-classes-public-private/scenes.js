/* Lesson 10: IPv4 Classes, Public vs Private IP: animated scenes */
const CLS = {
  A: { c: '#1d4ed8', x: 220, w: 360, r: '0 – 127' },
  B: { c: '#6d28d9', x: 490, w: 180, r: '128 – 191' },
  C: { c: '#0e7490', x: 625, w: 90, r: '192 – 223' },
  D: { c: '#b45309', x: 692.5, w: 45, r: '224–239' },
  E: { c: '#475569', x: 737.5, w: 45, r: '240–255' },
};
const NET_C = '#1d4ed8', HOST_C = '#b45309';

/* 4 octet boxes: two bars per octet (network colour / host colour); show the right one */
function octetBoxes(s, pre, xs, y, w, h, values) {
  xs.forEach((x, i) => {
    s.bar(pre + 'N' + i, x, y, w, h, values ? '' : 'Network', NET_C); s.bar(pre + 'H' + i, x, y, w, h, values ? '' : 'Host', HOST_C);
    if (values) s.tag(pre + 'V' + i, x, y, '', 'title');   // value label as a tag, so the bar keeps its size
  });
}
function setOctets(s, pre, kinds, vals) {
  for (let i = 0; i < 4; i++) {
    const k = kinds ? kinds[i] : null;
    s.show(pre + 'N' + i, k === 'N'); s.show(pre + 'H' + i, k === 'H');
    if (vals) { s.setText(pre + 'V' + i, String(vals[i])); s.show(pre + 'V' + i); }
  }
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'classes',
  title: 'The IPv4 address space cut into 5 classes',
  build(s) {
    s.tag('cap', 400, 32, 'All IPv4 addresses, ordered by the first octet: 0 → 255', 'title');
    s.bar('all', 400, 130, 720, 70, '2³² ≈ 4.3 billion addresses', '#334155');
    Object.entries(CLS).forEach(([k, v]) => {
      s.bar('band' + k, v.x, 130, v.w - 2, 70, k === 'D' || k === 'E' ? k : 'Class ' + k, v.c);
      s.tag('r' + k, v.x, k === 'E' ? 207 : 184, v.r, 'plain');
    });
    s.tag('split', 400, 285, '', 'title');
    octetBoxes(s, 'o', [250, 350, 450, 550], 335, 90, 46);
    s.tag('mask', 400, 385, '', 'plain');
    s.tag('de1', 400, 300, 'Class D (224–239): multicast, one sender → a group of receivers', 'note');
    s.tag('de2', 400, 345, 'Class E (240–255): reserved for experiments, not for normal hosts', 'note');
    s.tag('abc', 400, 330, 'A, B, C → normal devices  ·  D → groups (multicast)  ·  E → reserved', 'good');
  },
  steps: [
    { text: 'Quick recap from Lesson 9: an IPv4 address is 32 bits, written as 4 numbers called <b>octets</b>, each from 0 to 255. That gives about 4.3 billion addresses. In the early 1980s, this pool was cut into 5 groups called <b>classes</b>. This is <b>classful addressing</b>.',
      run(s) { s.show('cap'); s.show('all'); } },
    { text: 'The first half of the space, first octet 0 to 127, is <b>Class A</b>. Only the first octet is the network part, and the other three octets are for hosts. So there are very few Class A networks, but each one is enormous.',
      run(s) { s.hide('all'); s.show('bandA'); s.show('rA'); s.hl('bandA');
        s.setText('split', 'Class A: network . host . host . host'); s.show('split'); setOctets(s, 'o', 'NHHH');
        s.setText('mask', 'Default mask 255.0.0.0  ·  only the first octet names the network'); s.show('mask'); } },
    { text: 'The next quarter, first octet 128 to 191, is <b>Class B</b>. Two octets are the network part and two are for hosts. These were medium-sized networks, for example a big university.',
      run(s) { s.hl('bandA', false); s.show('bandB'); s.show('rB'); s.hl('bandB');
        s.setText('split', 'Class B: network . network . host . host'); setOctets(s, 'o', 'NNHH');
        s.setText('mask', 'Default mask 255.255.0.0  ·  first two octets name the network'); } },
    { text: 'Then one eighth, first octet 192 to 223, is <b>Class C</b>. Three octets are the network part and only one is for hosts. These are small networks, like an office with up to 254 devices.',
      run(s) { s.hl('bandB', false); s.show('bandC'); s.show('rC'); s.hl('bandC');
        s.setText('split', 'Class C: network . network . network . host'); setOctets(s, 'o', 'NNNH');
        s.setText('mask', 'Default mask 255.255.255.0  ·  first three octets name the network'); } },
    { text: '<b>Class D</b>, 224 to 239, is for <b>multicast</b>: one sender reaching a whole group of receivers at once. <b>Class E</b>, 240 to 255, is <b>reserved</b> for experiments. Neither is split into network and host parts.',
      run(s) { s.hl('bandC', false); ['bandD', 'rD', 'bandE', 'rE'].forEach(n => s.show(n)); s.hl('bandD'); s.hl('bandE');
        s.hide('split'); s.hide('mask'); setOctets(s, 'o', null); s.show('de1'); s.show('de2'); } },
    { text: 'So only Classes A, B and C give addresses to normal devices like laptops and servers. Remember the shape: Class A is half of all addresses, B is a quarter, and C is an eighth.',
      run(s) { s.hl('bandD', false); s.hl('bandE', false); s.hide('de1'); s.hide('de2'); s.show('abc'); ['bandA', 'bandB', 'bandC'].forEach(n => s.hl(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'identify',
  title: 'Which class? Look at the first octet',
  build(s) {
    s.tag('rule', 400, 28, 'Rule: look at the FIRST octet only', 'title');
    s.tag('bits', 400, 140, '', 'note');
    const bins = [['A', 'Class A: 1–126', 'first bit 0'], ['B', 'Class B: 128–191', 'first bits 10'], ['C', 'Class C: 192–223', 'first bits 110'],
      ['D', 'Class D: 224–239', 'first bits 1110'], ['E', 'Class E: 240–255', 'first bits 1111']];
    bins.forEach(([k, label, b], i) => { const x = 90 + i * 155; s.bar('bin' + k, x, 340, 148, 64, label, CLS[k].c); s.tag('bb' + k, x, 393, b, 'plain'); });
    [['p1', '10.1.2.3'], ['p2', '150.10.20.30'], ['p3', '200.1.1.1'], ['p4', '230.0.0.5'], ['p5', '245.1.1.1'], ['p6', '8.8.8.8'], ['p7', '127.0.0.1']]
      .forEach(([id, t]) => s.packet(id, t, '#fbbf24'));
    s.tag('trap', 400, 232, 'Starts with 127 → loopback (special), not a normal host', 'bad');
  },
  steps: [
    { text: 'How do you find the class of an address? Look only at the <b>first octet</b>. Each class owns a range of first-octet values. In binary, each class also starts with its own pattern of leading bits.',
      run(s) { s.show('rule'); ['A', 'B', 'C', 'D', 'E'].forEach(k => { s.show('bin' + k); s.show('bb' + k); });
        s.setText('bits', 'Example: 150 in binary is 10010110'); s.show('bits'); } },
    { text: '<b>10.1.2.3</b>: the first octet is 10, which is between 1 and 126. So it is <b>Class A</b>. In binary, 10 starts with a 0 bit.',
      async run(s, a) { s.setText('bits', '10 = 00001010 → first bit 0 → Class A'); s.at('p1', [400, 75]); s.show('p1');
        await s.move('p1', [[400, 75], [90, 272]], 1100, a); s.hl('binA'); await s.wait(400, a); s.hl('binA', false); } },
    { text: '<b>150.10.20.30</b>: 150 is between 128 and 191, so it is <b>Class B</b>. In binary, 150 starts with the bits 1, 0.',
      async run(s, a) { s.setText('bits', '150 = 10010110 → starts 1, 0 → Class B'); s.at('p2', [400, 75]); s.show('p2');
        await s.move('p2', [[400, 75], [245, 272]], 1100, a); s.hl('binB'); await s.wait(400, a); s.hl('binB', false); } },
    { text: '<b>200.1.1.1</b>: 200 is between 192 and 223, so it is <b>Class C</b>. Its binary starts with 1, 1, 0.',
      async run(s, a) { s.setText('bits', '200 = 11001000 → starts 1, 1, 0 → Class C'); s.at('p3', [400, 75]); s.show('p3');
        await s.move('p3', [[400, 75], [400, 272]], 1100, a); s.hl('binC'); await s.wait(400, a); s.hl('binC', false); } },
    { text: '<b>230.0.0.5</b> is <b>Class D</b>, a multicast address. <b>245.1.1.1</b> is <b>Class E</b>, reserved. Their binary starts with 1, 1, 1, 0 and with 1, 1, 1, 1.',
      async run(s, a) { s.setText('bits', '230 = 11100110 → Class D  ·  245 = 11110101 → Class E');
        s.at('p4', [330, 75]); s.at('p5', [470, 75]); s.show('p4'); s.show('p5');
        await Promise.all([s.move('p4', [[330, 75], [555, 272]], 1100, a), s.move('p5', [[470, 75], [710, 272]], 1100, a)]); } },
    { text: 'Two traps. <b>8.8.8.8</b>, Google\'s public DNS server, is a normal Class A address. But <b>127.0.0.1</b> is not a normal Class A host. Anything starting with 127 is the <b>loopback</b> range, which you will see soon.',
      async run(s, a) { s.setText('bits', '8 → Class A  ·  127 → special: loopback');
        s.at('p6', [330, 75]); s.at('p7', [470, 75]); s.show('p6'); s.show('p7');
        await Promise.all([s.move('p6', [[330, 75], [90, 236]], 1100, a), s.move('p7', [[470, 75], [400, 200]], 1100, a)]); s.show('trap'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hosts',
  title: 'Counting hosts: 2 to the power h, minus 2',
  build(s) {
    s.tag('gt', 160, 52, 'Class C: 192.168.1.0 to .255', 'title');
    for (let k = 0; k < 256; k++) s.bar('g' + k, 47 + (k % 16) * 15, 87 + Math.floor(k / 16) * 15, 13, 13, '', '#0e7490');
    s.bar('first', 47, 87, 13, 13, '', '#dc2626'); s.bar('lastc', 272, 312, 13, 13, '', '#dc2626');
    s.tag('l0', 22, 87, '.0', 'plain'); s.tag('l255', 160, 336, '.255 is the last box', 'plain');
    s.tag('t1', 555, 90, 'Host part = last 8 bits → 2⁸ = 256 addresses');
    s.tag('t2', 555, 140, 'First: 192.168.1.0 = network address (names the network)', 'bad');
    s.tag('t3', 555, 190, 'Last: 192.168.1.255 = broadcast address (to every host)', 'bad');
    s.tag('t4', 555, 243, 'Usable hosts = 2ʰ − 2 = 254', 'big');
    s.tag('hA', 555, 296, 'Class A: 24 host bits → 2²⁴ − 2 = 16,777,214 hosts', 'note');
    s.tag('hB', 555, 328, 'Class B: 16 host bits → 2¹⁶ − 2 = 65,534 hosts', 'note');
    s.tag('hC', 555, 360, 'Class C: 8 host bits → 2⁸ − 2 = 254 hosts', 'note');
    s.tag('nets', 400, 395, 'Networks: A = 126 (2⁷ − 2)  ·  B = 16,384 (2¹⁴)  ·  C = 2,097,152 (2²¹)', 'good');
  },
  steps: [
    { text: 'Let us count the addresses in one <b>Class C</b> network, 192.168.1.0. The last octet is the host part. 8 bits give 2 to the power 8, which is <b>256</b> addresses: 0 to 255 in the last octet.',
      async run(s, a) { s.show('gt'); s.show('l0'); s.show('l255');
        for (let r = 0; r < 16; r++) { for (let c = 0; c < 16; c++) s.show('g' + (r * 16 + c)); await s.wait(40, a); } s.show('t1'); } },
    { text: 'The first address, with all host bits zero, is the <b>network address</b>. It is the name of the network itself, used in routing tables. No device can use it.',
      run(s) { s.show('first'); s.hl('first'); s.show('t2'); } },
    { text: 'The last address, with all host bits one, is the <b>broadcast address</b>. A packet sent to it goes to every device in that network. No device can use it either.',
      run(s) { s.hl('first', false); s.show('lastc'); s.hl('lastc'); s.show('t3'); } },
    { text: 'So the usable hosts are 256 minus 2, which is <b>254</b>. The general formula: with h host bits, usable hosts are <b>2 to the power h, minus 2</b>.',
      run(s) { s.hl('lastc', false); s.show('t4'); } },
    { text: 'Apply it to every class. Class C has 8 host bits, so 254 hosts. Class B has 16 host bits, so 65,534 hosts. Class A has 24 host bits, so 16,777,214 hosts in each network.',
      run(s) { s.show('hC'); s.show('hB'); s.show('hA'); } },
    { text: 'And how many networks? Class A has 7 network bits after its leading 0, so 128 networks, but 0 and 127 are reserved, leaving <b>126</b>. Class B has 14 bits, so <b>16,384</b> networks. Class C has 21 bits, so <b>2,097,152</b> networks.',
      run(s) { s.show('nets'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'netbcast',
  title: 'Network address and broadcast address of a classful network',
  build(s) {
    s.tag('given', 400, 70, '', 'title');
    octetBoxes(s, 'q', [205, 335, 465, 595], 150, 115, 60, true);
    s.tag('dot', 400, 200, 'Blue = network part  ·  Amber = host part', 'plain');
    s.tag('net', 400, 255, '', 'good');
    s.tag('bc', 400, 300, '', 'bad');
    s.tag('use', 400, 345, '', 'note');
    s.tag('rule2', 400, 392, 'Rule: host part all 0s → network address  ·  all 1s → broadcast address', 'plain');
  },
  steps: [
    { text: 'Take the host <b>192.168.1.25</b>. The first octet is 192, so it is Class C. The first three octets are the network part. Only the last octet is the host part.',
      run(s) { s.setText('given', 'Host 192.168.1.25  →  Class C'); s.show('given'); setOctets(s, 'q', 'NNNH', [192, 168, 1, 25]); s.show('dot');
        s.hide('net'); s.hide('bc'); s.hide('use'); } },
    { text: 'To get the <b>network address</b>, set the whole host part to zero. So the network address is <b>192.168.1.0</b>.',
      async run(s, a) { s.hl('qH3'); await s.wait(500, a); s.setText('qV3', '0'); s.setText('net', 'Network address: 192.168.1.0'); s.show('net'); await s.wait(300, a); s.hl('qH3', false); } },
    { text: 'To get the <b>broadcast address</b>, set every host bit to one. Eight ones make 255, so the broadcast address is <b>192.168.1.255</b>. Devices can use 192.168.1.1 to 192.168.1.254.',
      async run(s, a) { s.hl('qH3'); await s.wait(500, a); s.setText('qV3', '255'); s.setText('bc', 'Broadcast address: 192.168.1.255'); s.show('bc');
        s.setText('use', 'Usable: 192.168.1.1 to 192.168.1.254  (254 hosts)'); s.show('use'); s.show('rule2'); s.hl('qH3', false); } },
    { text: 'A Class B example: <b>172.16.5.4</b>. Now the last <b>two</b> octets are the host part. The network address is <b>172.16.0.0</b>, and the broadcast address is <b>172.16.255.255</b>.',
      async run(s, a) { s.setText('given', 'Host 172.16.5.4  →  Class B'); setOctets(s, 'q', 'NNHH', [172, 16, 5, 4]); await s.wait(700, a);
        s.setText('net', 'Network address: 172.16.0.0'); s.setText('bc', 'Broadcast address: 172.16.255.255');
        s.setText('use', 'Usable: 172.16.0.1 to 172.16.255.254  (65,534 hosts)'); } },
    { text: 'A Class A example: <b>10.25.3.7</b>. The last <b>three</b> octets are the host part. The network address is <b>10.0.0.0</b>, and the broadcast address is <b>10.255.255.255</b>. Same rule every time: host part all zeros, then all ones.',
      async run(s, a) { s.setText('given', 'Host 10.25.3.7  →  Class A'); setOctets(s, 'q', 'NHHH', [10, 25, 3, 7]); await s.wait(700, a);
        s.setText('net', 'Network address: 10.0.0.0'); s.setText('bc', 'Broadcast address: 10.255.255.255');
        s.setText('use', 'Usable: 10.0.0.1 to 10.255.255.254  (16,777,214 hosts)'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'waste',
  title: 'Why classful addressing wasted addresses',
  build(s) {
    s.node('co', 110, 85, '🏢', 'Company: 300 devices', { w: 90, h: 64 });
    s.bar('cBlk', 480, 80, 200, 50, 'Class C: 254 hosts', CLS.C.c);
    s.tag('small', 480, 130, 'Too small: 300 > 254  ✗', 'bad');
    s.tag('bT', 440, 185, 'One Class B network: 65,534 usable addresses', 'title');
    s.bar('bBlk', 440, 232, 640, 56, '', '#334155');
    s.bar('bUsed', 123, 232, 6, 56, '', '#22c55e');
    s.tag('used', 150, 285, '↑ used: 300', 'good');
    s.tag('wasted', 500, 285, 'wasted: 65,234 addresses (over 99%)', 'bad');
    s.tag('only', 400, 335, 'Only 16,384 Class B networks existed for the whole world', 'note');
    s.tag('cidr', 400, 380, 'Fix (1993): CIDR, blocks of any size  →  Lesson 11', 'good');
  },
  steps: [
    { text: 'Classful addressing had one big problem: the block sizes were fixed. Suppose a company needs addresses for <b>300</b> devices. A Class C network gives only 254 hosts. That is too small.',
      run(s) { s.show('co'); s.show('cBlk'); s.show('small'); } },
    { text: 'The next size up is Class B, with <b>65,534</b> hosts. The company uses 300 of them, and more than 65 thousand addresses sit <b>unused</b>. Nobody else can use them.',
      run(s) { s.show('bT'); s.show('bBlk'); s.show('bUsed'); s.show('used'); s.show('wasted'); s.hl('bBlk'); } },
    { text: 'There were only 16,384 Class B networks for the whole world. Blocks were used up fast, and IPv4 addresses started running out.',
      run(s) { s.hl('bBlk', false); s.show('only'); } },
    { text: 'So in 1993, classful addressing was replaced by <b>classless addressing</b>, called CIDR. With it, a block can be almost any size, for example 512 addresses for this company. You will learn it in Lesson 11. Classes are still asked in interviews and MCQs.',
      run(s) { s.show('cidr'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'home',
  title: 'Private IPs at home, one public IP outside',
  build(s) {
    s.area('house', 230, 232, 380, 296, '🏠 Your home network (private IPs)', '');
    s.node('lap', 120, 232, '💻', 'Laptop\n192.168.1.5', { w: 80, h: 60, iconSize: 28 });
    s.node('tv', 300, 140, '📺', 'Smart TV\n192.168.1.7', { w: 80, h: 60, iconSize: 28 });
    s.node('ph', 300, 308, '📱', 'Phone\n192.168.1.6', { w: 80, h: 60, iconSize: 28 });
    s.node('rt', 490, 232, '📶', 'Router', { w: 80, h: 60, iconSize: 28 });
    s.node('net', 700, 232, '🌐', 'Internet', { w: 80, h: 60, iconSize: 28 });
    ['lap', 'tv', 'ph'].forEach(n => s.link('L' + n, n, 'rt')); s.link('Lnet', 'rt', 'net');
    s.tag('lanip', 490, 305, 'inside: 192.168.1.1', 'plain');
    s.tag('wanip', 600, 180, 'public IP: 203.0.113.25', 'note');
    s.tag('ranges', 400, 40, 'Private ranges: 10.x.x.x  ·  172.16.x.x – 172.31.x.x  ·  192.168.x.x', 'note');
    s.area('nb', 680, 352, 200, 84, '🏠 Neighbour\'s laptop', '');
    s.tag('nbip', 680, 375, 'also 192.168.1.5  ✓', 'good');
    s.packet('pk', 'src 192.168.1.5', '#fbbf24');
    s.tag('cmp', 400, 40, 'ipconfig → 192.168.1.5 (private)  ·  "what is my IP" → 203.0.113.25 (public)', 'good');
    // chain of who assigns public IPs
    const ch = [['IANA (global pool)', 'gives blocks to 5 registries'], ['APNIC (Asia-Pacific)', 'regional registry for India'],
      ['ISP (Jio, Airtel …)', 'assigns to its customers'], ['Your router', 'gets a public IP']];
    ch.forEach(([l, d], i) => { const x = 105 + i * 196; s.bar('ch' + i, x, 150, 172, 64, l, ['#1d4ed8', '#6d28d9', '#0e7490', '#b45309'][i]); s.tag('cd' + i, x, 205, d, 'plain'); });
    for (let i = 0; i < 3; i++) s.link('ca' + i, [105 + i * 196 + 88, 150], [105 + (i + 1) * 196 - 88, 150]);
    s.tag('why1', 400, 290, 'IPv4: only about 4.3 billion addresses', 'big');
    s.tag('why2', 400, 345, 'Private ranges are reused in every home and office → saves public IPs', 'good');
  },
  steps: [
    { text: 'At home, your router gives every device a <b>private IP address</b>, like 192.168.1.5 for your laptop. Private addresses come from three reserved ranges: 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255, and 192.168.0.0 to 192.168.255.255. They work only inside your own network.',
      run(s) { ['house', 'lap', 'tv', 'ph', 'rt', 'Llap', 'Ltv', 'Lph', 'lanip', 'ranges'].forEach(n => s.show(n)); } },
    { text: 'Your neighbour\'s laptop can have the exact same address, 192.168.1.5. There is no clash, because a private address only needs to be unique inside one network. Routers on the Internet do not forward private addresses.',
      run(s) { s.show('nb'); s.show('nbip'); } },
    { text: 'Now your laptop opens YouTube. The packet reaches the router with source 192.168.1.5. The router replaces it with its one <b>public IP address</b> and sends it to the Internet. This swapping is called NAT, and you will learn it in Lesson 14.',
      async run(s, a) { ['net', 'Lnet', 'wanip'].forEach(n => s.show(n)); s.hide('nb'); s.hide('nbip');
        s.setText('pk', 'src 192.168.1.5'); s.at('pk', 'lap'); s.show('pk');
        await s.move('pk', ['lap', 'rt'], 1200, a); s.hl('rt'); await s.wait(500, a); s.setText('pk', 'src 203.0.113.25'); s.hl('rt', false);
        await s.move('pk', ['rt', 'net'], 1200, a); } },
    { text: 'That is why <b>ipconfig</b> on your laptop shows 192.168.1.5, but a "what is my IP" website shows the router\'s public address. All the devices in your home share that one public IP address.',
      run(s) { s.hide('pk'); s.hide('ranges'); s.show('cmp'); s.hl('lap'); s.hl('net'); } },
    { text: 'Who gives out public IP addresses? <b>IANA</b> manages the global pool and hands big blocks to five <b>regional registries</b>. For India, that is <b>APNIC</b>. They give blocks to ISPs like Jio or Airtel, and your ISP gives your router its public IP.',
      async run(s, a) { s.hl('lap', false); s.hl('net', false);
        ['house', 'lap', 'tv', 'ph', 'rt', 'net', 'Llap', 'Ltv', 'Lph', 'Lnet', 'lanip', 'wanip', 'cmp', 'pk'].forEach(n => s.hide(n));
        for (let i = 0; i < 4; i++) { s.show('ch' + i); s.show('cd' + i); if (i < 3) s.show('ca' + i); await s.wait(350, a); } } },
    { text: 'Why do private addresses exist at all? IPv4 has only about 4.3 billion addresses, fewer than all the devices in the world. Private ranges can be reused in every home and office, so millions of devices share a few public addresses.',
      run(s) { s.show('why1'); s.show('why2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'special',
  title: 'Special addresses: loopback, broadcast, 0.0.0.0 and APIPA',
  build(s) {
    s.tag('info', 400, 32, '', 'note');
    s.tag('info2', 400, 68, '', 'plain');
    s.ring('lo', 130, 205, 78, '', '#22c55e');
    s.node('lap', 130, 205, '💻', 'Your laptop', { w: 90, h: 64 });
    s.tag('lip', 130, 300, '', 'good');
    s.node('rt', 420, 205, '📶', 'Router (DHCP)', { w: 80, h: 60, iconSize: 28 });
    s.node('ph', 330, 335, '📱', 'Phone', { w: 70, h: 54, iconSize: 26 });
    s.node('pr', 510, 335, '🖨️', 'Printer', { w: 70, h: 54, iconSize: 26 });
    s.node('net', 700, 205, '🌐', 'Internet', { w: 80, h: 60, iconSize: 28 });
    s.link('Lrt', 'lap', 'rt'); s.link('Lph', 'rt', 'ph'); s.link('Lpr', 'rt', 'pr'); s.link('Lnet', 'rt', 'net');
    s.packet('lp', 'ping 127.0.0.1', '#4ade80');
    ['b1', 'b2', 'b3'].forEach(b => s.packet(b, '255.255.255.255', '#fbbf24'));
    s.packet('dh', 'DHCP: I need an IP!', '#38bdf8');
    s.tag('stop', 560, 160, '⛔ routers do not forward it', 'bad');
    s.tag('down', 310, 140, '❌ DHCP not answering', 'bad');
    s.tag('noNet', 600, 150, '✗ no gateway → no Internet', 'bad');
    this.loop = Array.from({ length: 13 }, (_, k) => [130 + 78 * Math.cos(-Math.PI / 2 + k * Math.PI / 6), 205 + 78 * Math.sin(-Math.PI / 2 + k * Math.PI / 6)]);
  },
  steps: [
    { text: 'Now the special addresses. First, <b>127.0.0.1</b>, called <b>localhost</b>, the <b>loopback</b> address. A packet sent to it never leaves your computer. It loops straight back inside. In fact, the whole 127 range is reserved for loopback.',
      async run(s, a) { ['lap', 'rt', 'ph', 'pr', 'net', 'Lrt', 'Lph', 'Lpr', 'Lnet', 'lo'].forEach(n => s.show(n));
        s.setText('info', '127.0.0.0 – 127.255.255.255: loopback  ·  127.0.0.1 = localhost'); s.show('info');
        s.setText('lip', 'Wi-Fi IP: 192.168.1.5'); s.show('lip');
        const L = SCENES[6].loop; s.at('lp', L[0]); s.show('lp'); await s.move('lp', L, 2400, a); } },
    { text: 'Developers use it every day. When you run a web app and open <b>localhost:3000</b>, the browser talks to your own machine. And ping 127.0.0.1 checks that your computer\'s network software works, even with no Wi-Fi.',
      async run(s, a) { s.setText('info2', 'ping 127.0.0.1   ·   http://localhost:3000   (never reaches the router)'); s.show('info2');
        const L = SCENES[6].loop; s.setText('lp', 'localhost:3000'); s.at('lp', L[0]); s.show('lp'); await s.move('lp', L, 2400, a); } },
    { text: '<b>255.255.255.255</b> is the <b>limited broadcast</b> address. A packet sent to it reaches every device on your local network, but routers do <b>not</b> forward it to the Internet.',
      async run(s, a) { s.hide('lp'); s.hide('lo'); s.hide('info2');
        s.setText('info', '255.255.255.255: limited broadcast, all devices on THIS network only');
        ['b1', 'b2', 'b3'].forEach(b => { s.at(b, 'lap'); s.show(b); });
        await s.move('b1', ['lap', 'rt'], 1000, a);
        await Promise.all([s.move('b2', ['lap', 'rt', 'ph'], 1600, a), s.move('b3', ['lap', 'rt', 'pr'], 1600, a)]);
        s.show('stop'); } },
    { text: '<b>0.0.0.0</b> means "this host" or "no address yet". A laptop that has just joined a network uses 0.0.0.0 as its source address while it asks the DHCP server for an address. Servers also use 0.0.0.0 to mean "listen on all my addresses".',
      async run(s, a) { ['b1', 'b2', 'b3', 'stop'].forEach(n => s.hide(n));
        s.setText('info', '0.0.0.0: "this host" / no address yet'); s.setText('lip', 'my IP: 0.0.0.0 (none yet)');
        s.at('dh', 'lap'); s.show('dh'); await s.move('dh', ['lap', 'rt'], 1200, a); } },
    { text: 'Now suppose the router\'s DHCP service is broken. The laptop asks for an address and gets <b>no reply</b>. So it gives itself an address like <b>169.254.23.41</b>, from the reserved 169.254.0.0 block. This is called <b>APIPA</b>, or a link-local address.',
      async run(s, a) { s.setText('info', '169.254.x.x: APIPA / link-local (no DHCP reply)');
        s.show('down'); s.hl('rt'); s.at('dh', 'lap'); s.show('dh'); await s.move('dh', ['lap', 'rt'], 1200, a); s.hide('dh'); await s.wait(600, a);
        s.setText('lip', 'my IP: 169.254.23.41 (APIPA)'); s.hl('rt', false); } },
    { text: 'With this self-assigned address, the laptop can talk only to devices on the same local link. It has no gateway, so there is <b>no Internet</b>. In an interview, say: an address from the 169.254.0.0 block means the device could not get an address from a DHCP server.',
      run(s) { s.show('noNet'); s.hl('lip'); } },
  ]
},

];
