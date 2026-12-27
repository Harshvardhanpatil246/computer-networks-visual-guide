/* Lesson 11: Subnetting, Subnet Mask, CIDR: animated scenes */
const NET_C = '#1d4ed8', HOST_C = '#15803d', BIT_C = '#334155';
const bx = i => 40 + i * 22 + Math.floor(i / 8) * 12;          // x of bit i (0..31) in a 32-bit row
const octMid = k => (bx(8 * k) + bx(8 * k + 7)) / 2;            // x of the middle of octet k
const IP_BITS = '11000000' + '10101000' + '00000001' + '10000010'; // 192.168.1.130
const maskOct = (p, k) => { const ones = Math.max(0, Math.min(8, p - 8 * k)); return ones ? 256 - Math.pow(2, 8 - ones) : 0; };
const maskStr = p => [0, 1, 2, 3].map(k => maskOct(p, k)).join('.');
const fmt = n => n.toLocaleString('en-US');

function setPrefix(s, p) {
  for (let i = 0; i < 32; i++) { if (i < p) { s.show('n' + i); s.hide('h' + i); } else { s.show('h' + i); s.hide('n' + i); } }
  [0, 1, 2, 3].forEach(k => s.setText('m' + k, String(maskOct(p, k))));
  s.setText('pfx', '/' + p + '  =  ' + maskStr(p));
  s.setText('netp', 'Network: ' + p + ' bits'); s.at('netp', [(bx(0) + bx(p - 1)) / 2, 262]);
  s.setText('hostp', 'Host: ' + (32 - p) + ' bits'); s.at('hostp', [(bx(p) + bx(31)) / 2, 262]);
  const h = 32 - p;
  s.setText('hosts', 'Host bits = 32 − ' + p + ' = ' + h + '   →   2^' + h + ' − 2 = ' + fmt(Math.pow(2, h) - 2) + ' usable hosts');
}

/* number line for the block-size scene: last octet 0..256 → x 60..740 */
const lx = v => 60 + v * (680 / 256);

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'whysub',
  title: 'Why we subnet: one flat network vs 4 floor subnets',
  build(s) {
    const X = [115, 305, 495, 685], Y = [185, 280];
    const icons = [['💻', '🖨️'], ['💻', '🖥️'], ['🖥️', '🗄️'], ['📱', '💻']];
    s.area('big', 400, 225, 760, 250, 'One flat network: 192.168.1.0/24 (about 250 devices)', '');
    const names = ['Floor 1 · HR', 'Floor 2 · Dev', 'Floor 3 · Finance', 'Floor 4 · Guest Wi-Fi'];
    X.forEach((x, c) => {
      s.area('f' + c, x, 225, 175, 250, names[c], '');
      Y.forEach((y, r) => s.node('d' + c + r, x, y, icons[c][r], '', { w: 64, h: 48, iconSize: 24 }));
    });
    s.node('rt', 400, 48, '🛡️', '', { w: 64, h: 44, iconSize: 22 });
    s.tag('rtl', 525, 48, 'Router + firewall', 'plain');
    X.forEach((x, c) => s.link('l' + c, 'rt', [x, 100]));
    for (let k = 0; k < 7; k++) s.packet('b' + k, '📢', '#fbbf24');
    s.packet('g', 'Guest', '#f87171');
    s.tag('t1', 400, 385, '1 network = 1 broadcast domain: everyone hears everything', 'note');
    s.tag('t2', 400, 385, 'Every broadcast disturbs all 250 devices: noisy and slow', 'bad');
    s.tag('t3', 400, 385, 'Subnetting: 4 smaller networks, one per floor', 'note');
    s.tag('t4', 400, 385, 'A broadcast now stays inside its own subnet', 'good');
    s.tag('t5', 400, 385, 'Traffic between subnets must pass the router, so rules can block it', 'good');
    s.tag('t6', 400, 385, 'Smaller broadcast domains · Organisation · Security · Less address waste', 'big');
    s.tag('no', 300, 48, '❌ Blocked', 'bad');
  },
  steps: [
    { text: 'Imagine an office where all <b>250 devices</b> sit in <b>one flat network</b>. HR, developers, Finance and guests are all mixed together.',
      run(s) { s.show('big'); for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) s.show('d' + c + r); s.show('t1'); } },
    { text: 'A <b>broadcast</b> is a message sent to every device at once. In one big network, every broadcast reaches <b>all 250 devices</b>. More devices means more noise and a slower network.',
      async run(s, a) {
        s.hide('t1'); s.show('t2');
        const others = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) if (c + r) others.push('d' + c + r);
        others.forEach((d, k) => { s.at('b' + k, 'd00'); s.show('b' + k); });
        await Promise.all(others.map((d, k) => s.move('b' + k, ['d00', d], 1300, a)));
        others.forEach(d => s.hl(d));
      } },
    { text: '<b>Subnetting</b> cuts this one network into <b>smaller networks</b>, called subnets. Here, one subnet for each floor.',
      run(s) {
        for (let k = 0; k < 7; k++) s.hide('b' + k);
        for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) s.hl('d' + c + r, false);
        s.hide('big'); s.hide('t2'); [0, 1, 2, 3].forEach(c => s.show('f' + c)); s.show('t3');
      } },
    { text: 'Now a broadcast on Floor 2 stays on <b>Floor 2</b>. The other floors are not disturbed. Each subnet is its own small <b>broadcast domain</b>.',
      async run(s, a) {
        s.hide('t3'); s.show('t4');
        s.at('b0', 'd10'); s.show('b0');
        await s.move('b0', ['d10', 'd11'], 900, a); s.hl('d11');
      } },
    { text: 'Subnets also help <b>security</b>. Traffic between subnets must pass through the <b>router</b>, where a firewall rule can block it. Here, a guest device cannot reach the Finance floor.',
      async run(s, a) {
        s.hide('b0'); s.hl('d11', false); s.hide('t4'); s.show('t5');
        s.show('rt'); s.show('rtl'); [0, 1, 2, 3].forEach(c => s.show('l' + c));
        s.at('g', 'd30'); s.show('g');
        await s.move('g', ['d30', [685, 100], [458, 74]], 1400, a);
        s.hl('rt'); s.show('no');
      } },
    { text: 'So we subnet for <b>smaller broadcast domains</b>, <b>organisation</b> by floor or department, <b>security</b>, and <b>less address waste</b>, because each group gets a block of the right size.',
      run(s) { s.hide('t5'); s.show('t6'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bits',
  title: 'The subnet mask: network bits vs host bits (the sliding boundary)',
  build(s) {
    s.tag('head', 400, 30, 'IP address 192.168.1.130 in binary (32 bits = 4 octets)', 'title');
    ['192', '168', '1', '130'].forEach((v, k) => s.tag('o' + k, octMid(k), 62, v, 'plain'));
    for (let i = 0; i < 32; i++) {
      s.bar('ip' + i, bx(i), 100, 19, 30, IP_BITS[i], BIT_C);
      s.bar('n' + i, bx(i), 170, 19, 30, '1', NET_C);
      s.bar('h' + i, bx(i), 170, 19, 30, '0', HOST_C);
    }
    s.tag('mh', 400, 137, 'Subnet mask (blue = network bits, green = host bits)', 'plain');
    [0, 1, 2, 3].forEach(k => s.tag('m' + k, octMid(k), 205, '255', 'plain'));
    s.tag('netp', 200, 262, 'Network: 24 bits', 'note');
    s.tag('hostp', 650, 262, 'Host: 8 bits', 'good');
    s.tag('pfx', 400, 315, '/24  =  255.255.255.0', 'big');
    s.tag('hosts', 400, 370, 'Host bits', 'plain');
  },
  steps: [
    { text: 'An IPv4 address is <b>32 bits</b>, in 4 groups of 8 called <b>octets</b>. Here is 192.168.1.130 written in binary.',
      async run(s, a) { s.show('head'); for (let k = 0; k < 4; k++) { s.show('o' + k); for (let j = 0; j < 8; j++) s.show('ip' + (8 * k + j)); await s.wait(250, a); } } },
    { text: 'The <b>subnet mask</b> is another 32 bits. The <b>ones</b> mark the <b>network part</b>, and the <b>zeros</b> mark the <b>host part</b>. The ones always come first.',
      run(s) { setPrefix(s, 24); s.show('mh'); [0, 1, 2, 3].forEach(k => s.show('m' + k)); } },
    { text: 'Eight ones make <b>255</b>, and eight zeros make <b>0</b>. So 24 ones and then 8 zeros is written <b>255.255.255.0</b>. In <b>CIDR</b> notation we simply write <b>slash 24</b>: the number of ones.',
      run(s) { setPrefix(s, 24); s.show('netp'); s.show('hostp'); s.show('pfx'); } },
    { text: '8 host bits give 2 to the power 8, which is 256 addresses. Two are reserved: the <b>network address</b> and the <b>broadcast address</b>. So a slash 24 has <b>254 usable hosts</b>.',
      run(s) { setPrefix(s, 24); s.show('hosts'); } },
    { text: 'Now <b>borrow 2 host bits</b> for the network: slash 26. The last octet becomes 1 1 0 0 0 0 0 0, which is 128 plus 64, that is <b>192</b>. The mask is 255.255.255.192, and 6 host bits give <b>62 hosts</b>.',
      async run(s, a) { for (let p = 25; p <= 26; p++) { await s.wait(500, a); setPrefix(s, p); } } },
    { text: 'Slide the boundary left to <b>slash 16</b>: the mask is 255.255.0.0, with 16 host bits, so 65,534 hosts. <b>Longer prefix, smaller network. Shorter prefix, bigger network.</b>',
      async run(s, a) { for (let p = 25; p >= 16; p--) { await s.wait(180, a); setPrefix(s, p); } } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cidrwhy',
  title: 'Why CIDR replaced classful addressing',
  build(s) {
    s.tag('need', 400, 34, 'A company needs 500 addresses', 'title');
    s.link('line', [lx0(500), 86], [lx0(500), 150], { dashed: true });
    s.link('line2', [lx0(500), 275], [lx0(500), 325], { dashed: true });
    s.tag('needl', lx0(500), 70, 'needed: 500', 'note');
    s.tag('rC', 115, 125, 'Class C · /24', 'title');
    s.bar('bC', 230 + 254 * 0.6 / 2, 125, 254 * 0.6, 40, '254 hosts', '#b45309');
    s.tag('xC', 680, 125, '❌ Too small', 'bad');
    s.tag('rB', 115, 205, 'Class B · /16', 'title');
    s.bar('bB', 505, 205, 550, 40, '65,534 hosts (not to scale)', '#6d28d9');
    s.tag('xB', 505, 250, '❌ Uses 500, wastes about 65,000 addresses', 'bad');
    s.tag('rN', 115, 300, 'CIDR · /23', 'title');
    s.bar('bN', 230 + 510 * 0.6 / 2, 300, 510 * 0.6, 40, '510 usable', '#15803d');
    s.tag('xN', 680, 300, '✅ Just right', 'good');
    s.tag('sum', 400, 355, 'CIDR (1993): any prefix length, written with the address', 'big');
    s.tag('sum2', 400, 395, 'Bonus: routers can combine many small networks into one route', 'plain');
  },
  steps: [
    { text: 'Before CIDR, addressing was <b>classful</b>: the class fixed the size of a network. Say a company needs <b>500 addresses</b>.',
      run(s) { s.show('need'); s.show('line'); s.show('needl'); } },
    { text: 'A <b>Class C</b> network gives only <b>254 hosts</b>. That is too small.',
      run(s) { s.show('rC'); s.show('bC'); s.show('xC'); } },
    { text: 'The next size up was <b>Class B</b>, with <b>65,534 hosts</b>. The company uses 500, and about 65,000 addresses are <b>wasted</b>. Repeat that for thousands of companies, and IPv4 addresses get used up fast.',
      run(s) { s.show('rB'); s.show('bB'); s.show('xB'); } },
    { text: '<b>CIDR</b>, Classless Inter-Domain Routing, removed the fixed classes. The prefix can be <b>any length</b>. A slash 23 gives <b>510 usable addresses</b>: just right.',
      run(s) { s.show('rN'); s.show('bN'); s.show('xN'); s.show('line2'); } },
    { text: 'Since <b>1993</b>, addresses are written with their prefix, like 10.0.0.0 slash 23. CIDR also lets routers <b>combine</b> many small networks into one route, which keeps routing tables small.',
      run(s) { s.show('sum'); s.show('sum2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'andop',
  title: 'Bitwise AND: IP address AND mask = network address',
  build(s) {
    s.tag('rule', 400, 30, 'AND rule: 1 AND 1 = 1 · anything with a 0 = 0', 'note');
    s.tag('bh', 590, 78, '4th octet in binary', 'plain');
    const OX = [100, 165, 230, 300];
    [['IP', 120, ['192', '168', '1', '130']], ['Mask', 185, ['255', '255', '255', '192']], ['Network', 260, ['192', '168', '1', '128']]]
      .forEach(([lab, y, vals], r) => {
        s.tag('lab' + r, 38, y, lab, 'plain');
        vals.forEach((v, k) => s.tag('v' + r + k, OX[k], y, v, r === 2 ? 'good' : ''));
      });
    s.link('sep', [20, 222], [780, 222]);
    const B = ['10000010', '11000000', '10000000'];
    for (let j = 0; j < 8; j++) {
      const x = 450 + j * 40;
      s.bar('ib' + j, x, 120, 32, 34, B[0][j], BIT_C);
      s.bar('mb' + j, x, 185, 32, 34, B[1][j], B[1][j] === '1' ? NET_C : '#475569');
      s.bar('rb' + j, x, 260, 32, 34, B[2][j], '#0e7490');
    }
    s.tag('eq', 400, 120, '=', 'plain'); s.tag('eq2', 400, 185, '=', 'plain'); s.tag('eq3', 400, 260, '=', 'plain');
    s.tag('res', 400, 325, 'Network address: 192.168.1.128', 'big');
    s.tag('tip', 400, 385, '255 copies the octet as it is · 0 makes it 0 · only the "partial" octet needs binary', 'plain');
  },
  steps: [
    { text: 'A device finds its <b>network address</b> with a <b>bitwise AND</b>. The rule is simple: one AND one gives one. Anything with a zero gives zero.',
      run(s) { s.show('rule'); } },
    { text: 'Take the IP address <b>192.168.1.130</b>, with mask <b>255.255.255.192</b>. That is a slash 26.',
      run(s) { s.show('lab0'); s.show('lab1'); for (let k = 0; k < 4; k++) { s.show('v0' + k); s.show('v1' + k); } } },
    { text: 'Where the mask is <b>255</b>, the IP octet is simply <b>copied</b>. So the first three octets of the network address stay 192, 168 and 1.',
      async run(s, a) { s.show('sep'); s.show('lab2'); for (let k = 0; k < 3; k++) { s.hl('v0' + k); await s.wait(350, a); s.show('v2' + k); } } },
    { text: 'The fourth octet needs binary. <b>130</b> is 1 0 0 0 0 0 1 0. <b>192</b> is 1 1 0 0 0 0 0 0.',
      async run(s, a) { for (let k = 0; k < 3; k++) s.hl('v0' + k, false); s.show('bh'); s.show('eq'); s.show('eq2'); s.hl('v03'); s.hl('v13');
        for (let j = 0; j < 8; j++) { s.show('ib' + j); s.show('mb' + j); await s.wait(120, a); } } },
    { text: 'Now AND each pair of bits. Only the <b>first position</b> has a one in both rows. So the result is 1 0 0 0 0 0 0 0, which is <b>128</b>.',
      async run(s, a) { s.show('eq3'); for (let j = 0; j < 8; j++) { s.hl('ib' + j); s.hl('mb' + j); await s.wait(260, a); s.show('rb' + j); s.hl('ib' + j, false); s.hl('mb' + j, false); } } },
    { text: 'So the network address is <b>192.168.1.128</b>. Your computer does this calculation every time it sends a packet.',
      run(s) { s.hl('v03', false); s.hl('v13', false); s.show('v23'); s.show('res'); s.show('tip'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'decide',
  title: 'Same subnet → send directly; different → send to the default gateway',
  build(s) {
    s.area('sa', 200, 245, 360, 290, 'My subnet: 192.168.1.128/26', '');
    s.area('sb', 680, 140, 200, 170, 'Subnet 192.168.1.64/26', '');
    s.node('lap', 100, 175, '💻', 'Laptop\n.130', { w: 76, h: 56, iconSize: 28 });
    s.node('prn', 100, 310, '🖨️', 'Printer\n.150', { w: 76, h: 56, iconSize: 28 });
    s.node('sw', 290, 245, '🔀', 'Switch', { w: 76, h: 56, iconSize: 28 });
    s.node('rt', 500, 245, '📡', 'Default gateway\n192.168.1.129', { w: 76, h: 56, iconSize: 28 });
    s.node('pc', 680, 150, '🖥️', 'PC 192.168.1.70', { w: 76, h: 56, iconSize: 28 });
    s.node('net', 680, 320, '☁️', 'Internet server\n8.8.8.8', { w: 76, h: 56, iconSize: 30 });
    s.link('k1', 'lap', 'sw'); s.link('k2', 'prn', 'sw'); s.link('k3', 'sw', 'rt'); s.link('k4', 'rt', 'pc'); s.link('k5', 'rt', 'net');
    s.packet('p', 'data', '#fbbf24');
    s.tag('calc', 400, 28, '', 'note');
  },
  steps: [
    { text: 'This laptop has IP <b>192.168.1.130</b> with a 26-bit prefix, so its network is 192.168.1.128. Its <b>default gateway</b> is the router at 192.168.1.129: the door out of its own subnet.',
      run(s) { ['sa', 'sb', 'lap', 'prn', 'sw', 'rt', 'pc', 'net', 'k1', 'k2', 'k3', 'k4', 'k5', 'calc'].forEach(n => s.show(n)); s.hl('lap');
        s.setText('calc', 'My network: 192.168.1.130 AND 255.255.255.192 = 192.168.1.128'); } },
    { text: 'To send to the printer, <b>192.168.1.150</b>, the laptop ANDs that address with its own mask. The answer is 192.168.1.128: the <b>same network</b>. So it sends <b>directly</b>, through the switch.',
      async run(s, a) { s.hl('lap', false); s.setText('calc', 'Printer: 192.168.1.150 AND mask = 192.168.1.128 → same ✅ → direct');
        s.at('p', 'lap'); s.show('p'); await s.move('p', ['lap', 'sw', 'prn'], 1600, a); s.hl('prn'); } },
    { text: 'Now a PC at <b>192.168.1.70</b>. It also starts with 192.168.1, but the AND gives <b>192.168.1.64</b>, a <b>different subnet</b>. So the laptop hands the packet to the <b>default gateway</b>, which forwards it.',
      async run(s, a) { s.hl('prn', false); s.setText('calc', 'PC: 192.168.1.70 AND mask = 192.168.1.64 → different ❌ → gateway');
        s.at('p', 'lap'); s.show('p'); await s.move('p', ['lap', 'sw', 'rt'], 1500, a); s.hl('rt'); await s.wait(400, a); s.hl('rt', false);
        await s.move('p', ['rt', 'pc'], 900, a); s.hl('pc'); } },
    { text: 'A server on the Internet, like <b>8.8.8.8</b>, is clearly on another network. Again the packet goes to the <b>default gateway</b>, which sends it out.',
      async run(s, a) { s.hl('pc', false); s.setText('calc', 'Server: 8.8.8.8 AND mask = 8.8.8.0 → different ❌ → gateway');
        s.at('p', 'lap'); s.show('p'); await s.move('p', ['lap', 'sw', 'rt'], 1500, a); s.hl('rt'); await s.wait(400, a); s.hl('rt', false);
        await s.move('p', ['rt', 'net'], 900, a); s.hl('net'); } },
    { text: 'That is the whole rule. <b>Same network</b> after the AND: deliver directly. <b>Different network</b>: send it to the default gateway.',
      run(s) { s.hl('net', false); s.hide('p'); s.setText('calc', 'Same network → direct  ·  Different network → default gateway'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'blocks',
  title: 'Block-size method: network, broadcast and hosts for 192.168.1.130/26',
  build(s) {
    s.tag('q', 400, 32, '192.168.1.130 /26  →  mask 255.255.255.192', 'big');
    s.tag('bs', 400, 85, 'Block size = 256 − 192 = 64', 'note');
    const labs = ['0 – 63', '64 – 127', '128 – 191', '192 – 255'];
    for (let k = 0; k < 4; k++) s.bar('blk' + k, lx(64 * k + 32), 175, 64 * (680 / 256) - 4, 40, labs[k], ['#334155', '#475569', '#334155', '#475569'][k]);
    [0, 64, 128, 192, 256].forEach((v, k) => s.tag('tk' + k, lx(v), 212, String(v), 'plain'));
    s.packet('mk', '130 ↓', '#fbbf24');
    s.tag('rN', 220, 265, 'Network: 192.168.1.128', 'good');
    s.tag('rB', 580, 265, 'Broadcast: 192.168.1.191', 'bad');
    s.tag('rF', 220, 315, 'First host: 192.168.1.129', 'note');
    s.tag('rL', 580, 315, 'Last host: 192.168.1.190', 'note');
    s.tag('rH', 400, 362, 'Usable hosts = 2^6 − 2 = 62', 'big');
  },
  steps: [
    { text: 'Let us find everything for <b>192.168.1.130</b> with a 26-bit prefix. Step one: the mask is 255.255.255.192. The <b>interesting octet</b> is the last one, where the mask is not 255.',
      run(s) { s.show('q'); } },
    { text: 'Step two: <b>block size</b> is 256 minus 192, which is <b>64</b>. So the subnets start at 0, 64, 128 and 192.',
      async run(s, a) { s.show('bs'); for (let k = 0; k < 4; k++) { s.show('blk' + k); s.show('tk' + k); await s.wait(250, a); } s.show('tk4'); } },
    { text: 'Step three: <b>130</b> falls in the block from 128 to 191. So the <b>network address</b> is 192.168.1.128.',
      async run(s, a) { s.at('mk', [lx(130), 40]); s.show('mk'); await s.move('mk', [[lx(130), 40], [lx(130), 132]], 900, a); s.hl('blk2'); s.show('rN'); } },
    { text: 'Step four: the <b>broadcast address</b> is the next network minus one. 192 minus 1 is 191, so the broadcast is 192.168.1.191.',
      run(s) { s.show('rB'); } },
    { text: 'The <b>first usable host</b> is network plus one: 192.168.1.129. The <b>last usable host</b> is broadcast minus one: 192.168.1.190. Usable hosts: 2 to the power 6, minus 2, which is <b>62</b>.',
      run(s) { s.show('rF'); s.show('rL'); s.show('rH'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'floors',
  title: 'Dividing 192.168.1.0/24 into 4 floor subnets (/26)',
  build(s) {
    const X = [115, 305, 495, 685], C = ['#1d4ed8', '#6d28d9', '#b45309', '#0e7490'];
    s.bar('all', 400, 45, 740, 44, '192.168.1.0/24 · 254 usable hosts', '#334155');
    s.tag('borrow', 400, 100, 'Need 4 subnets → 2^2 = 4 → borrow 2 bits → /26 · block size 64', 'note');
    const nets = ['0', '64', '128', '192'];
    const hosts = ['.1 – .62', '.65 – .126', '.129 – .190', '.193 – .254'];
    const bcs = ['.63', '.127', '.191', '.255'];
    X.forEach((x, k) => {
      s.bar('fl' + k, x, 150, 176, 40, 'Floor ' + (k + 1), C[k]);
      s.tag('nw' + k, x, 195, '192.168.1.' + nets[k] + '/26', '');
      s.tag('hs' + k, x, 228, 'Hosts ' + hosts[k], 'good');
      s.tag('bc' + k, x, 261, 'Broadcast ' + bcs[k], 'bad');
    });
    s.tag('each', 400, 300, 'Each floor: 62 usable hosts', 'plain');
    s.tag('aws1', 400, 335, '☁️ AWS VPC 10.0.0.0/16  →  public subnet 10.0.1.0/24 (web servers)', 'note');
    s.tag('aws2', 400, 368, '→  private subnet 10.0.2.0/24 (databases)', 'note');
    s.tag('rule', 400, 399, 'Each borrowed bit doubles the number of subnets and halves their size', 'plain');
  },
  steps: [
    { text: 'An office gets <b>192.168.1.0 slash 24</b>: 254 usable addresses. The company wants <b>one subnet for each of 4 floors</b>.',
      run(s) { s.show('all'); } },
    { text: 'How many bits to borrow? 2 to the power n must be at least 4, so <b>n is 2</b>. The new prefix is 24 plus 2, which is <b>slash 26</b>, and the mask is 255.255.255.192.',
      run(s) { s.show('borrow'); } },
    { text: 'Block size is 256 minus 192, which is <b>64</b>. So the four networks start at <b>0, 64, 128 and 192</b>.',
      async run(s, a) { for (let k = 0; k < 4; k++) { s.show('fl' + k); s.show('nw' + k); await s.wait(350, a); } } },
    { text: 'Each subnet gets its host range and broadcast. Floor 1: hosts 1 to 62, broadcast 63. Floor 2: hosts 65 to 126, broadcast 127. And so on. Every floor has <b>62 usable hosts</b>.',
      async run(s, a) { for (let k = 0; k < 4; k++) { s.hl('fl' + k); s.show('hs' + k); s.show('bc' + k); await s.wait(500, a); s.hl('fl' + k, false); } s.show('each'); } },
    { text: 'The cloud works the same way. In AWS, a private network called a VPC, like 10.0.0.0 slash 16, is split into a <b>public subnet</b> for web servers and a <b>private subnet</b> for databases.',
      run(s) { s.show('aws1'); s.show('aws2'); s.show('rule'); } },
  ]
},

];

function lx0(v) { return 230 + v * 0.6; }   // x scale for the CIDR scene (500 needed → 530)
