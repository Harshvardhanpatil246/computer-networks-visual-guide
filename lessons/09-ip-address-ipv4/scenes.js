/* Lesson 9: IP Address basics + IPv4: animated scenes */
const L9_BITS = ['11000000', '10101000', '00000001', '00001010'];   // 192.168.1.10
const L9_DEC = ['192', '168', '1', '10'];
const L9_OCT_C = ['#1d4ed8', '#6d28d9', '#0e7490', '#b45309'];
const L9_PV = [128, 64, 32, 16, 8, 4, 2, 1];
const l9x = (o, b) => 60 + o * 185 + b * 21;          // x of bit b in octet o (grouped view)
const l9c = o => l9x(o, 0) + 73.5;                      // centre of octet o
const l9px = i => 155 + i * 70;                          // x of place-value column i

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'whyip',
  title: 'Why every device needs an IP address (like a postal address)',
  build(s) {
    s.node('h1', 110, 80, '🏠', 'Your house', { w: 80, h: 58, iconSize: 28 });
    s.node('po', 400, 80, '📮', 'Post office', { w: 80, h: 58, iconSize: 28 });
    s.node('h2', 690, 80, '🏠', "Friend's house", { w: 80, h: 58, iconSize: 28 });
    s.link('pl1', 'h1', 'po', { dashed: true }); s.link('pl2', 'po', 'h2', { dashed: true });
    s.packet('letter', '✉ To: 5 Park Street', '#fde68a');

    s.node('lap', 110, 285, '💻', 'Laptop\n192.168.1.10', { w: 80, h: 58, iconSize: 28 });
    s.node('r1', 320, 285, '📡', 'Router', { w: 70, h: 58, iconSize: 26 });
    s.node('r2', 480, 285, '📡', 'Router', { w: 70, h: 58, iconSize: 26 });
    s.node('srv', 690, 285, '🗄️', 'Server\n203.0.113.5', { w: 80, h: 58, iconSize: 28 });
    s.link('n1', 'lap', 'r1'); s.link('n2', 'r1', 'r2'); s.link('n3', 'r2', 'srv');
    s.packet('pkt', 'From 192.168.1.10 → To 203.0.113.5', '#38bdf8');
    s.tag('read', 400, 200, 'Each router reads the destination IP', 'note');
    s.tag('l3', 400, 200, 'IP = Layer 3 (OSI: Network · TCP/IP: Internet)', 'note');
    s.tag('ipd', 215, 395, 'IP → final destination (same end to end)', 'good');
    s.tag('mac', 590, 395, 'MAC → next hop (changes every hop)', 'note');
  },
  steps: [
    { text: 'Think of a letter. You write your friend\'s full address on it, so every post office knows where to send it next. Without an address, the letter cannot be delivered.',
      async run(s, a) { ['h1', 'po', 'h2', 'pl1', 'pl2'].forEach(n => s.show(n));
        s.at('letter', [110, 30]); s.show('letter'); await s.move('letter', [[110, 30], [400, 30], [690, 30]], 2200, a); } },
    { text: 'Computers need the same thing. An <b>IP address</b> is a number given to every device on a network, so that data can find it. IP stands for <b>Internet Protocol</b>.',
      run(s) { ['lap', 'r1', 'r2', 'srv', 'n1', 'n2', 'n3'].forEach(n => s.show(n)); s.hl('lap'); s.hl('srv'); } },
    { text: 'Your laptop sends a packet with two addresses on it: the <b>source IP</b>, which is its own address, and the <b>destination IP</b>, which is the server\'s address. Every router reads the destination IP and passes the packet one step closer.',
      async run(s, a) { s.hl('lap', false); s.hl('srv', false); s.show('read');
        s.at('pkt', [230, 240]); s.show('pkt');
        s.hl('r1'); await s.move('pkt', [[230, 240], [400, 240]], 1300, a); s.hl('r1', false);
        s.hl('r2'); await s.move('pkt', [[400, 240], [570, 240]], 1300, a); s.hl('r2', false); s.hl('srv'); } },
    { text: 'Connect this to Lessons 6, 7 and 8. IP works at <b>layer 3</b>: the Network layer in OSI, and the Internet layer in TCP/IP. The IP header, with both addresses, is added during encapsulation.',
      run(s) { s.hl('srv', false); s.hide('read'); s.show('l3'); } },
    { text: 'The destination IP normally stays the same for the whole journey. The <b>MAC address</b>, which we meet in Lesson 13, changes at every hop. Simple rule: <b>IP is for the final destination, MAC is for the next hop.</b>',
      run(s) { s.show('ipd'); s.show('mac'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'octets',
  title: 'IPv4 format: 32 bits → 4 octets → dotted decimal',
  build(s) {
    s.tag('t32', 400, 35, 'An IPv4 address = 32 bits', 'title');
    const all = L9_BITS.join('');
    for (let i = 0; i < 32; i++) s.bar('g' + i, 52 + i * 22.5, 110, 20, 40, all[i], '#475569');
    L9_BITS.forEach((bits, o) => {
      for (let b = 0; b < 8; b++) s.bar('c' + o + '_' + b, l9x(o, b), 110, 19, 40, bits[b], L9_OCT_C[o]);
      s.tag('on' + o, l9c(o), 72, 'Octet ' + (o + 1) + ' (8 bits)', 'plain');
      s.link('ar' + o, [l9c(o), 135], [l9c(o), 180]);
      s.tag('d' + o, l9c(o), 205, L9_DEC[o], 'big');
      if (o < 3) s.tag('dot' + o, l9c(o) + 92, 205, '.', 'big');
    });
    s.tag('dd', 400, 260, 'Dotted decimal: 192.168.1.10', 'good');
    s.tag('rng', 400, 298, 'Each octet is a number from 0 to 255', 'note');
    s.tag('v1', 110, 355, '✓ 10.0.0.1', 'good');
    s.tag('v2', 355, 355, '✗ 256.1.1.1 (256 is more than 255)', 'bad');
    s.tag('v3', 640, 355, '✗ 192.168.1 (only 3 numbers)', 'bad');
    s.tag('v4', 400, 395, '✗ 192.168.1.1.5 (5 numbers)   ✗ 192.168.a.1 (letters)', 'bad');
  },
  steps: [
    { text: 'An <b>IPv4</b> address, IP version 4, is <b>32 bits</b> long. A bit is a single 0 or 1. To the computer, the address is just this row of 32 zeros and ones.',
      async run(s, a) { s.show('t32'); for (let i = 0; i < 32; i++) { s.show('g' + i); if (i % 4 === 3) await s.wait(60, a); } } },
    { text: 'A row of 32 bits is hard for people to read. So we cut it into <b>4 groups of 8 bits</b>. Each group of 8 bits is called an <b>octet</b>. 4 times 8 is 32.',
      async run(s, a) { for (let i = 0; i < 32; i++) s.hide('g' + i);
        for (let o = 0; o < 4; o++) { for (let b = 0; b < 8; b++) s.show('c' + o + '_' + b); s.show('on' + o); await s.wait(300, a); } } },
    { text: 'Each octet is changed from binary into a normal decimal number. 1 1 0 0 0 0 0 0 becomes 192, then 168, then 1, then 10. The next scene shows exactly how.',
      async run(s, a) { for (let o = 0; o < 4; o++) { s.show('ar' + o); s.show('d' + o); await s.wait(450, a); } } },
    { text: 'We write the 4 numbers with dots between them: 192.168.1.10. This is called <b>dotted decimal notation</b>. Each number can only be from <b>0 to 255</b>.',
      run(s) { for (let o = 0; o < 3; o++) s.show('dot' + o); s.show('dd'); s.show('rng'); } },
    { text: 'So a valid IPv4 address has exactly 4 numbers, each from 0 to 255, separated by dots. 10.0.0.1 is valid. 256.1.1.1 is invalid, because 256 is more than 255. Three numbers, five numbers, or letters are also invalid.',
      run(s) { ['v1', 'v2', 'v3', 'v4'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bin2dec',
  title: 'Binary ↔ decimal for one octet (place values 128 … 1)',
  build(s) {
    s.tag('tt', 400, 30, 'One octet = 8 bits. Each position has a place value.', 'title');
    L9_PV.forEach((v, i) => s.tag('pv' + i, l9px(i), 85, String(v), 'note'));
    const sets = { A: '11000000', B: '10101000', C: '00001010', D: '11111111', E: '00000000' };
    Object.entries(sets).forEach(([k, bits]) => {
      for (let i = 0; i < 8; i++) s.bar(k + i, l9px(i), 150, 56, 50, bits[i], bits[i] === '1' ? '#16a34a' : '#334155');
    });
    s.tag('sum', 400, 235, '', 'big');
    s.tag('exp', 400, 285, '', 'plain');
    s.tag('why1', 400, 330, '00000000 = 0 (smallest)    11111111 = 255 (biggest)', 'good');
    s.tag('why2', 400, 372, '8 bits → 2 to the power 8 = 256 values: 0, 1, 2 … 255', 'note');
  },
  steps: [
    { text: 'Every octet has <b>8 bits</b>. Each position has a <b>place value</b>. From the right, the values double: 1, 2, 4, 8, 16, 32, 64 and 128.',
      async run(s, a) { s.show('tt'); for (let i = 7; i >= 0; i--) { s.show('pv' + i); await s.wait(180, a); } } },
    { text: '<b>Binary to decimal:</b> add the place values wherever the bit is 1. For 1 1 0 0 0 0 0 0, that is 128 plus 64, which is <b>192</b>.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.show('A' + i); await s.wait(120, a); }
        s.setText('sum', '11000000 → 128 + 64 = 192'); s.show('sum');
        s.setText('exp', 'Green = bit 1 (add its place value) · Grey = bit 0 (skip)'); s.show('exp'); } },
    { text: 'Another one: 1 0 1 0 1 0 0 0. The ones are under 128, 32 and 8. 128 plus 32 plus 8 is <b>168</b>.',
      async run(s, a) { for (let i = 0; i < 8; i++) s.hide('A' + i);
        for (let i = 0; i < 8; i++) { s.show('B' + i); await s.wait(120, a); }
        s.setText('sum', '10101000 → 128 + 32 + 8 = 168'); s.show('sum'); s.show('exp'); } },
    { text: '<b>Decimal to binary:</b> take 10. Go from the left. 128, 64, 32 and 16 are bigger than 10, so those bits are 0. 8 fits, so write 1, and 2 is left. 4 does not fit: 0. 2 fits: 1, and nothing is left. The last bit is 0. So 10 is 0 0 0 0 1 0 1 0.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.hide('A' + i); s.hide('B' + i); }
        for (let i = 0; i < 8; i++) { s.show('C' + i); await s.wait(350, a); }
        s.setText('sum', '10 = 8 + 2 → 00001010'); s.show('sum');
        s.setText('exp', 'Subtract the biggest place value that fits, write 1; otherwise write 0'); s.show('exp'); } },
    { text: '<b>Why only 0 to 255?</b> If all 8 bits are 0, the value is 0. If all 8 bits are 1, it is 128 plus 64 plus 32 plus 16 plus 8 plus 4 plus 2 plus 1, which is <b>255</b>. 8 bits give 2 to the power 8, which is 256 different values.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.hide('A' + i); s.hide('B' + i); s.hide('C' + i); }
        for (let i = 0; i < 8; i++) { s.show('D' + i); await s.wait(120, a); }
        s.setText('sum', '11111111 → 128+64+32+16+8+4+2+1 = 255'); s.show('sum');
        s.setText('exp', 'That is why 256 can never be an octet'); s.show('exp'); s.show('why1'); s.show('why2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'count',
  title: 'How many IPv4 addresses exist, and why they ran out',
  build(s) {
    s.tag('b1', 190, 60, '1 bit → 2 addresses', 'plain');
    s.tag('b2', 190, 95, '2 bits → 4 addresses', 'plain');
    s.tag('b8', 190, 130, '8 bits → 256 addresses', 'plain');
    s.tag('b32', 190, 165, '32 bits → 2 to the power 32', 'note');
    s.tag('total', 400, 225, '2³² = 4,294,967,296 ≈ 4.3 billion', 'big');
    s.tag('dev', 590, 95, '📱 💻 ⌚ 📺 🎮 📷 🚗 🏭', 'plain');
    s.tag('ppl', 590, 135, '~8 billion people, many devices each', 'plain');
    s.tag('res', 590, 165, 'Some blocks are reserved for special uses', 'plain');
    s.tag('out', 400, 285, 'Free IPv4 pool ran out (IANA: February 2011)', 'bad');
    s.tag('nat', 230, 345, '🔁 NAT: many devices share one public IP (Lesson 14)', 'good');
    s.tag('v6', 590, 385, '🆕 IPv6: 128-bit addresses (Lesson 12)', 'good');
  },
  steps: [
    { text: 'How many IPv4 addresses can exist? Every extra bit <b>doubles</b> the count. 1 bit gives 2 addresses, 2 bits give 4, and 8 bits give 256.',
      async run(s, a) { for (const n of ['b1', 'b2', 'b8', 'b32']) { s.show(n); await s.wait(350, a); } } },
    { text: 'With 32 bits, we get 2 to the power 32. That is 4,294,967,296 addresses, or about <b>4.3 billion</b>.',
      run(s) { s.show('total'); } },
    { text: 'Sounds like a lot? But the world has around 8 billion people, and many people own a phone, a laptop, a smart TV and more. Some address blocks are also reserved for special uses.',
      async run(s, a) { s.show('dev'); await s.wait(300, a); s.show('ppl'); await s.wait(300, a); s.show('res'); } },
    { text: 'So IPv4 addresses <b>ran out</b>. The central pool, managed by the Internet Assigned Numbers Authority (IANA), handed out its last free blocks in February 2011.',
      run(s) { s.show('out'); } },
    { text: 'There are two main fixes. <b>NAT</b> lets many devices share one public address; that is Lesson 14. And <b>IPv6</b> uses much longer, 128-bit addresses; that is Lesson 12.',
      run(s) { s.show('nat'); s.show('v6'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'nethost',
  title: 'Network part vs host part (street name vs house number)',
  build(s) {
    s.bar('np', 300, 110, 330, 56, '192 . 168 . 1', '#1d4ed8');
    s.bar('hp', 545, 110, 150, 56, '. 10', '#b45309');
    s.tag('npl', 300, 60, 'Network part = street name', 'note');
    s.tag('hpl', 545, 60, 'Host part = house number', 'note');
    s.area('lanA', 220, 275, 300, 140, 'Network 192.168.1', '');
    [['💻', '.10'], ['📱', '.11'], ['🖨️', '.12']].forEach(([i, l], k) => s.node('ha' + k, 140 + k * 80, 288, i, l, { w: 46, h: 40, iconSize: 22 }));
    s.area('lanB', 610, 275, 280, 140, 'Network 192.168.2', '');
    [['💻', '.10'], ['💻', '.20']].forEach(([i, l], k) => s.node('hb' + k, 560 + k * 100, 288, i, l, { w: 46, h: 40, iconSize: 22 }));
    s.node('rt', 420, 275, '📡', 'Router', { w: 62, h: 54, iconSize: 24 });
    s.packet('p', 'To 192.168.2.20', '#38bdf8');
    s.tag('same', 400, 175, 'Same network part = same network', 'good');
    s.tag('mask', 400, 395, 'Where the line falls is decided by the subnet mask (Lesson 11)', 'plain');
  },
  steps: [
    { text: 'An IP address has <b>two parts</b>. The <b>network part</b> tells which network the device is on, like the street name. The <b>host part</b> tells which device on that network, like the house number. A host simply means a device.',
      run(s) { ['np', 'hp', 'npl', 'hpl'].forEach(n => s.show(n)); } },
    { text: 'Devices on the same network share the same network part. Here, the laptop, phone and printer all start with 192.168.1. Only the last number is different.',
      run(s) { s.show('lanA'); [0, 1, 2].forEach(k => s.show('ha' + k)); s.show('same'); s.hl('np'); } },
    { text: 'Another network has a different network part, 192.168.2. A <b>router</b> joins the two networks. It looks at the network part to decide where to send a packet, just like a postman first finds the right street.',
      async run(s, a) { s.hl('np', false); s.show('lanB'); [0, 1].forEach(k => s.show('hb' + k)); s.show('rt');
        s.at('p', [220, 246]); s.show('p'); s.hl('rt');
        await s.move('p', [[220, 246], [420, 246], [610, 246]], 2000, a); s.hl('rt', false); } },
    { text: 'Where exactly the line between the two parts falls is decided by a second number, called the <b>subnet mask</b>. In home networks it is often after the third number, but not always. We learn this properly in Lesson 11.',
      run(s) { s.show('mask'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'staticdyn',
  title: 'Dynamic IP (DHCP) vs static IP',
  build(s) {
    s.node('rt', 400, 95, '📶', 'Wi-Fi router (DHCP server)', { w: 80, h: 58, iconSize: 28 });
    s.tag('pool', 400, 172, 'Free addresses: .21  .22  .23  .24 …', 'plain');
    s.node('ph', 130, 260, '📱', 'Your phone', { w: 76, h: 58, iconSize: 28 });
    s.node('srv', 670, 260, '🗄️', 'Web server', { w: 76, h: 58, iconSize: 28 });
    s.link('l1', 'ph', [358, 112], { dashed: true });
    s.packet('ask', 'Can I get an IP address?', '#fde68a');
    s.packet('give', 'Use 192.168.1.23 (lease)', '#86efac');
    s.tag('dyn', 130, 345, '192.168.1.23 (dynamic)', 'good');
    s.tag('chg', 130, 345, 'Next time: maybe .31', 'note');
    s.tag('st', 670, 345, '203.0.113.5 (static: fixed)', 'good');
    s.tag('s1', 215, 395, 'Dynamic: automatic (DHCP), can change', 'note');
    s.tag('s2', 590, 395, 'Static: set by hand, never changes', 'note');
  },
  steps: [
    { text: 'When your phone joins a Wi-Fi network, it has no IP address yet. So it asks the network: can someone give me an address?',
      async run(s, a) { s.show('rt'); s.show('ph'); s.show('l1');
        s.at('ask', [170, 215]); s.show('ask'); await s.move('ask', [[170, 215], [255, 178]], 1300, a); } },
    { text: 'The router runs a <b>DHCP server</b>. DHCP stands for Dynamic Host Configuration Protocol. It picks a free address from its pool and lends it to the phone for some time. This loan is called a <b>lease</b>.',
      async run(s, a) { s.hide('ask'); s.show('pool');
        s.at('give', [255, 178]); s.show('give'); await s.move('give', [[255, 178], [170, 215]], 1300, a); s.show('dyn'); } },
    { text: 'This is a <b>dynamic IP</b>. It can change. Tomorrow, or on another network, your phone may get a different address. Most phones and laptops use dynamic addresses, and home internet connections usually get a dynamic public IP from the internet provider too.',
      run(s) { s.hide('ask'); s.hide('give'); s.hide('dyn'); s.show('chg'); } },
    { text: 'A <b>static IP</b> is set by hand and does not change. Servers, printers and routers use static addresses, because others must always find them at the same address. If a website\'s server kept changing its address, DNS, the internet\'s phone book, would point to the wrong place.',
      run(s) { s.show('srv'); s.hl('srv'); s.show('st'); } },
    { text: 'In short: <b>dynamic</b> means automatic through DHCP, and it can change. <b>Static</b> means set by hand, and it stays fixed.',
      run(s) { s.hl('srv', false); s.show('s1'); s.show('s2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'myip',
  title: 'How to see your IP address (ipconfig vs a "what is my IP" site)',
  build(s) {
    s.area('term', 220, 140, 390, 200, 'Command Prompt (Windows)', '');
    s.tag('k1', 220, 95, 'C:\\> ipconfig', 'plain');
    s.tag('k2', 220, 130, 'IPv4 Address . . . : 192.168.1.10', 'note');
    s.tag('k3', 220, 165, 'Default Gateway . . : 192.168.1.1', 'plain');
    s.tag('k4', 220, 205, 'Linux: ip a   ·   Mac: ifconfig', 'plain');
    s.area('web', 610, 140, 300, 200, '🌐 "What is my IP" website', '');
    s.tag('w1', 610, 120, 'Your IP address is', 'plain');
    s.tag('w2', 610, 160, '203.0.113.5', 'big');
    s.tag('q', 610, 210, 'A different number!', 'bad');
    s.node('rt', 415, 300, '📶', '', { w: 56, h: 48, iconSize: 22 });
    s.tag('in', 200, 300, 'Inside your home: 192.168.1.10', 'good');
    s.tag('out', 630, 300, 'On the internet: 203.0.113.5', 'good');
    s.link('la', [320, 300], [387, 300]); s.link('lb', [443, 300], [520, 300]);
    s.tag('next', 400, 360, 'Private vs public IP: Lesson 10', 'note');
    s.tag('dev', 400, 398, 'Developers check IPs to connect to servers, set firewall rules and debug APIs', 'plain');
  },
  steps: [
    { text: 'To see your computer\'s IP address on Windows, open Command Prompt and type <b>ipconfig</b>. Look for the line called IPv4 Address. On Linux, type <b>ip a</b>. On a Mac, use <b>ifconfig</b>.',
      async run(s, a) { s.show('term'); for (const n of ['k1', 'k2', 'k3', 'k4']) { s.show(n); await s.wait(300, a); } s.hl('term'); } },
    { text: 'Now open a "what is my IP" website in your browser. It shows a <b>different number</b>!',
      async run(s, a) { s.hl('term', false); s.show('web'); s.show('w1'); await s.wait(300, a); s.show('w2'); s.show('q'); } },
    { text: 'Why? <b>ipconfig</b> shows your address inside your home network. The website sees the address your <b>router</b> uses on the internet, given by your internet provider. All your home devices share it.',
      run(s) { ['rt', 'in', 'out', 'la', 'lb'].forEach(n => s.show(n)); s.hl('rt'); } },
    { text: 'These two kinds are called <b>private</b> and <b>public</b> IP addresses, and that is the next lesson, Lesson 10. As a developer, you will check IP addresses to connect to servers, set firewall rules and debug an API.',
      run(s) { s.hl('rt', false); s.show('next'); s.show('dev'); } },
  ]
},

];
