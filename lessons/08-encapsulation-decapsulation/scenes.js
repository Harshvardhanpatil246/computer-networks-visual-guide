/* Lesson 8: Encapsulation & Decapsulation: animated scenes */
const C = { data: '#fbbf24', tcp: '#a78bfa', ip: '#60a5fa', eth: '#2dd4bf', fcs: '#2dd4bf', bits: '#e2e8f0' };
const STACK = [['Application', '#b45309'], ['Transport', '#6d28d9'], ['Internet', '#1d4ed8'], ['Network Access', '#0e7490']];
const SY = [120, 190, 260, 330];
const S8 = { w: 64, h: 52, iconSize: 22 };

/* shared builder for the header blocks row */
function blocks(s) {
  STACK.forEach(([n, c], i) => s.bar('L' + i, 80, SY[i], 140, 46, n, c));
  s.packet('eth', 'ETH hdr', C.eth); s.at('eth', [250, 200]);
  s.packet('ip', 'IP hdr', C.ip); s.at('ip', [322, 200]);
  s.packet('tcp', 'TCP hdr', C.tcp); s.at('tcp', [395, 200]);
  s.packet('data', 'HTTP: GET /index.html', C.data); s.at('data', [530, 200]);
  s.packet('fcs', 'FCS', C.fcs); s.at('fcs', [655, 200]);
  s.tag('pdu', 470, 60, '', 'big');
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'courier',
  title: 'The courier analogy: wrapping a letter',
  build(s) {
    s.node('snd', 80, 160, '🏠', 'Sender', S8);
    s.node('rcv', 720, 160, '🏠', 'Receiver', S8);
    s.link('road', 'snd', 'rcv');
    s.packet('pkg', '✉️ letter', C.data);
    s.tag('m1', 400, 255, '✉️ Letter = your DATA', 'plain');
    s.tag('m2', 400, 290, '👤 Name on the envelope = PORT (which app)', 'note');
    s.tag('m3', 400, 325, '🏙️ Full address on the parcel = IP ADDRESS (which computer)', 'note');
    s.tag('m4', 400, 360, '🚐 Van route slip = MAC ADDRESS (only for this short trip)', 'note');
    s.tag('unw', 400, 30, 'Opened in reverse: van → parcel → envelope → letter', 'good');
  },
  steps: [
    { text: 'Think of sending a letter by courier. You start with the <b>letter</b> itself: that is your <b>data</b>.',
      run(s) { ['snd', 'rcv', 'road', 'm1'].forEach(n => s.show(n)); s.at('pkg', [400, 100]); s.show('pkg'); } },
    { text: 'You put it in an envelope with the <b>person\'s name</b>. In networking, that is the <b>TCP header</b> with the <b>port number</b>: which app gets it.',
      run(s) { s.setText('pkg', '[To: Priya] ✉️'); s.show('m2'); } },
    { text: 'The envelope goes into a parcel with the <b>full address</b>. That is the <b>IP header</b>: which computer, anywhere in the world.',
      run(s) { s.setText('pkg', '[Pune 411001] [To: Priya] ✉️'); s.show('m3'); } },
    { text: 'The parcel is loaded into a local van with a <b>route slip</b> for this short trip only. That is the <b>Ethernet header</b> with <b>MAC addresses</b>. Each wrapper is one layer of <b>encapsulation</b>.',
      run(s) { s.setText('pkg', '[Van 7] [Pune 411001] [To: Priya] ✉️'); s.show('m4'); } },
    { text: 'At the destination, everything is opened in <b>reverse order</b>: van, then parcel, then envelope, then the letter. That is <b>decapsulation</b>.',
      async run(s, a) { await s.move('pkg', [[400, 100], [630, 100]], 1600, a);
        for (const t of ['[Pune 411001] [To: Priya] ✉️', '[To: Priya] ✉️', '✉️ letter']) { await s.wait(500, a); s.setText('pkg', t); }
        s.show('unw'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'encap',
  title: 'Encapsulation: headers added layer by layer',
  build(s) {
    blocks(s);
    s.tag('iTcp', 395, 262, 'ports 52000 → 443 · sequence no.', 'plain');
    s.tag('iIp', 322, 302, 'your IP → server IP · TTL', 'plain');
    s.tag('iEth', 260, 342, 'laptop MAC → router MAC', 'plain');
    s.tag('iFcs', 655, 262, 'error check (CRC)', 'plain');
    s.packet('bits', '0110100101011101001…', C.bits);
  },
  steps: [
    { text: 'At the sender, the <b>application</b> creates the data: an HTTP request for a web page.',
      run(s) { STACK.forEach((_, i) => s.show('L' + i)); s.hl('L0'); s.show('data'); s.setText('pdu', 'DATA'); s.show('pdu'); } },
    { text: 'The <b>Transport</b> layer adds a <b>TCP header</b> in front: source and destination <b>port numbers</b> and a <b>sequence number</b>. Data plus TCP header is called a <b>segment</b>.',
      run(s) { s.hl('L0', false); s.hl('L1'); s.show('tcp'); s.show('iTcp'); s.setText('pdu', 'SEGMENT = TCP header + data'); } },
    { text: 'The <b>Internet</b> layer adds an <b>IP header</b>: source and destination <b>IP addresses</b>, and a hop limit called TTL. Now it is a <b>packet</b>.',
      run(s) { s.hl('L1', false); s.hl('L2'); s.show('ip'); s.show('iIp'); s.setText('pdu', 'PACKET = IP header + segment'); } },
    { text: 'The <b>Network Access</b> layer adds an <b>Ethernet header</b> with <b>MAC addresses</b> in front, and a <b>trailer</b> at the end called FCS, an error check. Now it is a <b>frame</b>. Only this layer adds a trailer.',
      run(s) { s.hl('L2', false); s.hl('L3'); s.show('eth'); s.show('fcs'); s.show('iEth'); s.show('iFcs'); s.setText('pdu', 'FRAME = ETH header + packet + FCS'); } },
    { text: 'Finally the frame is sent as <b>bits</b>: zeros and ones, as electrical, light or radio signals. That whole wrapping process is <b>encapsulation</b>.',
      async run(s, a) { ['eth', 'ip', 'tcp', 'data', 'fcs', 'iTcp', 'iIp', 'iEth', 'iFcs'].forEach(n => s.hide(n)); s.setText('pdu', 'BITS on the wire');
        s.at('bits', [250, 200]); s.show('bits'); await s.move('bits', [[250, 200], [700, 200]], 1800, a); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'decap',
  title: 'Decapsulation: headers removed at the receiver',
  build(s) {
    blocks(s);
    s.tag('k1', 470, 280, '✅ FCS check OK · destination MAC is mine → remove ETH header + FCS', 'good');
    s.tag('k2', 470, 280, '✅ Destination IP is mine → remove IP header', 'good');
    s.tag('k3', 470, 280, '✅ Port 443 → give it to the web server app → remove TCP header', 'good');
    s.tag('k4', 470, 280, '🎉 The web server reads: GET /index.html', 'good');
  },
  steps: [
    { text: 'The receiver gets the bits and rebuilds the <b>frame</b>: Ethernet header, IP header, TCP header, data, and the FCS trailer.',
      run(s) { STACK.forEach((_, i) => s.show('L' + i)); ['eth', 'ip', 'tcp', 'data', 'fcs'].forEach(n => s.show(n)); s.hl('L3'); s.setText('pdu', 'FRAME arrives'); s.show('pdu'); } },
    { text: '<b>Network Access</b> checks the FCS: is the frame damaged? It also checks that the destination MAC is its own. Then it <b>removes</b> the Ethernet header and trailer.',
      async run(s, a) { s.show('k1'); await s.wait(900, a); s.hide('eth'); s.hide('fcs'); s.setText('pdu', 'PACKET'); } },
    { text: '<b>Internet</b> checks that the destination IP is its own, and removes the IP header.',
      async run(s, a) { s.hide('k1'); s.hl('L3', false); s.hl('L2'); s.show('k2'); await s.wait(800, a); s.hide('ip'); s.setText('pdu', 'SEGMENT'); } },
    { text: '<b>Transport</b> reads the destination <b>port, 443</b>, hands the data to the web server app, and removes the TCP header.',
      async run(s, a) { s.hide('k2'); s.hl('L2', false); s.hl('L1'); s.show('k3'); await s.wait(800, a); s.hide('tcp'); s.setText('pdu', 'DATA'); } },
    { text: 'The <b>application</b> gets the original request. Unwrapping layer by layer, in reverse, is called <b>decapsulation</b>.',
      run(s) { s.hide('k3'); s.hl('L1', false); s.hl('L0'); s.show('k4'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hops',
  title: 'At every router: MAC changes, IP stays the same',
  build(s) {
    s.node('you', 80, 250, '💻', 'You', S8); s.node('R1', 300, 250, '📡', 'Router 1', S8);
    s.node('R2', 520, 250, '📡', 'Router 2', S8); s.node('srv', 730, 250, '🗄️', 'Server', S8);
    s.link('a', 'you', 'R1'); s.link('b', 'R1', 'R2'); s.link('c', 'R2', 'srv');
    s.packet('f', 'MAC You→R1 | IP You→Server | TTL 64', C.eth);
    s.tag('mac', 400, 40, '🔁 MAC header changes at every hop (next hop only)', 'note');
    s.tag('ipT', 400, 80, '🔒 IP addresses stay the same end to end (final destination)', 'good');
    s.tag('ttl', 400, 395, 'TTL drops by 1 at each router, so a packet can never loop forever', 'plain');
    s.tag('work', 300, 340, 'unwrap → read IP → rewrap', 'plain');
    s.tag('work2', 520, 340, 'unwrap → read IP → rewrap', 'plain');
  },
  steps: [
    { text: 'Your packet passes through two routers to reach the server. Watch what changes at each hop.',
      run(s) { ['you', 'R1', 'R2', 'srv', 'a', 'b', 'c'].forEach(n => s.show(n)); } },
    { text: 'Your laptop sends a frame addressed to <b>Router 1\'s MAC</b>. Inside it, the IP header says: from you, to the server.',
      async run(s, a) { s.at('f', [175, 170]); s.show('f'); await s.move('f', [[175, 170], [300, 170]], 1700, a); } },
    { text: 'Router 1 <b>removes the frame</b>, reads the destination IP, picks the next hop, and puts the packet in a <b>new frame</b> with new MAC addresses. TTL goes down by one.',
      async run(s, a) { s.show('work'); s.setText('f', 'IP You→Server | TTL 63'); await s.wait(900, a);
        s.setText('f', 'MAC R1→R2 | IP You→Server | TTL 63'); await s.move('f', [[300, 170], [520, 170]], 1700, a); } },
    { text: 'Router 2 does the same: new MAC addresses again, same IP addresses, and TTL down by one.',
      async run(s, a) { s.show('work2'); s.setText('f', 'IP You→Server | TTL 62'); await s.wait(900, a);
        s.setText('f', 'MAC R2→Server | IP You→Server | TTL 62'); await s.move('f', [[520, 170], [625, 170]], 1700, a); } },
    { text: 'Remember: <b>MAC is for the next hop, IP is for the final destination</b>. MAC addresses change at every hop; IP addresses stay the same, unless NAT changes them.',
      run(s) { s.show('mac'); s.show('ipT'); s.show('ttl'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mtu',
  title: 'MTU and fragmentation',
  build(s) {
    s.node('snd', 90, 220, '💻', 'Sender', S8); s.node('rt', 400, 220, '📡', 'Router', S8); s.node('dst', 710, 220, '🗄️', 'Destination', S8);
    s.link('l1', 'snd', 'rt'); s.link('l2', 'rt', 'dst');
    s.tag('mtuT', 555, 300, 'This link: MTU 1500 bytes (typical Ethernet)', 'note');
    s.packet('big', 'IP | 3000-byte packet', '#f472b6');
    ['f1', 'f2', 'f3'].forEach((f, i) => s.packet(f, 'IP | frag ' + (i + 1), '#60a5fa'));
    s.tag('too', 400, 130, '⚠️ Too big for the next link!', 'bad');
    s.tag('ok', 630, 130, '✅ Reassembled: 3000-byte packet', 'good');
    s.tag('lost', 555, 130, '❌ Fragment 2 lost', 'bad');
    s.tag('all', 420, 390, 'One fragment lost → the WHOLE packet is discarded and resent', 'bad');
  },
  steps: [
    { text: '<b>MTU</b>, Maximum Transmission Unit, is the <b>largest packet a link can carry</b>. On Ethernet it is usually <b>1500 bytes</b>. Here, a 3000-byte packet arrives at a router.',
      async run(s, a) { ['snd', 'rt', 'dst', 'l1', 'l2', 'mtuT'].forEach(n => s.show(n));
        s.at('big', 'snd'); s.show('big'); await s.move('big', ['snd', [400, 180]], 1500, a); s.show('too'); } },
    { text: 'In IPv4, the router can <b>fragment</b> it: split it into smaller pieces, each with its own IP header, small enough for the link.',
      async run(s, a) { s.hide('too'); s.hide('big');
        for (let i = 0; i < 3; i++) { const f = 'f' + (i + 1); s.at(f, [400, 180]); s.show(f); await s.move(f, [[400, 180], [400, 120 + i * 35]], 400, a); } } },
    { text: 'The fragments travel separately, and the <b>destination puts them back together</b>. This is called reassembly.',
      async run(s, a) { await Promise.all([0, 1, 2].map(i => s.move('f' + (i + 1), [[400, 120 + i * 35], [710, 120 + i * 35]], 1600 + i * 200, a)));
        ['f1', 'f2', 'f3'].forEach(f => s.hide(f)); s.show('ok'); } },
    { text: 'But if <b>one fragment is lost</b>, the destination cannot rebuild the packet, so the <b>whole packet is discarded</b> and must be sent again. That is why systems try to avoid fragmentation.',
      async run(s, a) { s.hide('ok');
        await Promise.all([0, 1, 2].map(i => { const f = 'f' + (i + 1); s.at(f, [400, 120 + i * 35]); s.show(f);
          return s.move(f, [[400, 120 + i * 35], i === 1 ? [555, 155] : [710, 120 + i * 35]], i === 1 ? 900 : 1600, a).then(() => s.hide(f)); }));
        s.show('lost'); s.show('all'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tunnel',
  title: 'Encapsulation in real life: a VPN tunnel (IPsec tunnel mode)',
  build(s) {
    s.node('pc', 70, 220, '💻', 'Office A PC', S8); s.node('gA', 240, 220, '🔐', 'Gateway A', S8);
    s.node('net', 400, 220, '🌐', 'Internet', S8); s.node('gB', 560, 220, '🔐', 'Gateway B', S8); s.node('sv', 730, 220, '🗄️', 'Office B server', S8);
    s.link('l1', 'pc', 'gA'); s.link('l2', 'gA', 'net'); s.link('l3', 'net', 'gB'); s.link('l4', 'gB', 'sv');
    s.packet('p', 'IP PC→Server | data', C.ip);
    s.tag('wrap', 400, 120, 'Whole original packet encrypted and wrapped in a NEW IP header', 'note');
    s.tag('del', 400, 395, 'Interview link: "What do you mean by tunnel mode?" (Deloitte sample list)', 'plain');
  },
  steps: [
    { text: 'A PC in office A sends a packet to a server in office B. The original packet says: from the PC, to the server.',
      async run(s, a) { ['pc', 'gA', 'net', 'gB', 'sv', 'l1', 'l2', 'l3', 'l4'].forEach(n => s.show(n));
        s.at('p', [70, 160]); s.show('p'); await s.move('p', [[70, 160], [240, 160]], 1200, a); } },
    { text: 'Gateway A <b>encrypts the whole original packet</b> and <b>wraps it inside a new packet</b> addressed from gateway A to gateway B. A packet inside a packet!',
      async run(s, a) { s.show('wrap'); await s.wait(600, a); s.setText('p', 'NEW IP gwA→gwB | 🔒 [encrypted original]'); } },
    { text: 'On the Internet, nobody can read the original addresses or data; they only see gateway to gateway.',
      async run(s, a) { await s.move('p', [[240, 160], [560, 160]], 2000, a); } },
    { text: 'Gateway B <b>removes the outer packet</b>, decrypts it, and forwards the original to the server. This is <b>IPsec tunnel mode</b>, the idea behind many company VPNs.',
      async run(s, a) { s.setText('p', 'IP PC→Server | data'); await s.wait(400, a); await s.move('p', [[560, 160], [730, 160]], 1200, a); s.show('del'); } },
  ]
},

];
