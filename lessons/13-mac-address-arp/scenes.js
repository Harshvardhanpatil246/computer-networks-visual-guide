/* Lesson 13: MAC Address and ARP: animated scenes
 * All MAC / IP values are example addresses. The OUI 3C:52:82 is registered to Hewlett Packard (checked on an IEEE-based OUI lookup).
 */
const SM = { w: 80, h: 60, iconSize: 28 };          // small node
const PAIRS = ['3C', '52', '82', '1A', '9F', '04'];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'macintro',
  title: 'What a MAC address looks like: 48 bits written in hex',
  build(s) {
    s.node('lap', 110, 110, '💻', 'Your laptop');
    s.tag('if1', 470, 85, '📶 Wi-Fi card  →  3C:52:82:1A:9F:04');
    s.tag('if2', 470, 135, '🔌 Ethernet port  →  3C:52:82:1A:9F:05');
    s.link('l1', [160, 100], [325, 85]); s.link('l2', [160, 120], [315, 135]);
    s.tag('bits', 400, 210, '0011 1100  0101 0010  1000 0010  0001 1010  1001 1111  0000 0100', 'note');
    s.tag('hex1', 400, 245, 'Hex digits:  0 1 2 3 4 5 6 7 8 9 A B C D E F');
    s.tag('hex2', 400, 278, 'A = 10 … F = 15   ·   1 hex digit = 4 bits   (3 = 0011, C = 1100)', 'plain');
    s.tag('n1', 400, 210, 'Colons:   3C:52:82:1A:9F:04   (Linux, macOS)', 'good');
    s.tag('n2', 400, 245, 'Hyphens:   3C-52-82-1A-9F-04   (Windows)', 'good');
    s.tag('n3', 400, 280, 'Dots:   3c52.821a.9f04   (Cisco devices)', 'good');
    s.tag('bytes', 400, 312, 'each pair = 2 hex digits = 1 byte = 8 bits', 'plain');
    PAIRS.forEach((p, i) => s.bar('p' + i, 175 + i * 90, 348, 72, 38, p, '#0e7490'));
    s.tag('tot', 400, 392, '6 pairs × 8 bits = 48 bits', 'big');
  },
  steps: [
    { text: 'A <b>MAC address</b>, short for <b>Media Access Control address</b>, is the hardware address of a <b>network interface card</b>. Every interface has its own: your laptop\'s Wi-Fi card has one, and its Ethernet port has a different one.',
      run(s) { ['lap', 'if1', 'if2', 'l1', 'l2'].forEach(n => s.show(n)); } },
    { text: 'A MAC address is <b>48 bits</b> long. Writing 48 zeros and ones is hard to read, so we write it in <b>hexadecimal</b>.',
      run(s) { s.show('bits'); } },
    { text: '<b>Hexadecimal</b> uses sixteen symbols: 0 to 9, then A to F, where A means ten and F means fifteen. One hex digit stands for exactly <b>four bits</b>.',
      run(s) { s.show('hex1'); s.show('hex2'); } },
    { text: 'So two hex digits make <b>one byte</b>, which is eight bits. A MAC address has <b>six pairs</b>, and six times eight is <b>48 bits</b>.',
      async run(s, a) { s.show('bytes'); for (let i = 0; i < 6; i++) { s.show('p' + i); await s.wait(180, a); } s.show('tot'); } },
    { text: 'The same address can be written with <b>colons</b>, with <b>hyphens</b> as Windows does, or in groups of four with <b>dots</b> on Cisco devices. Capital or small letters mean the same thing.',
      run(s) { ['bits', 'hex1', 'hex2'].forEach(n => s.hide(n)); ['n1', 'n2', 'n3'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'oui',
  title: 'Two halves: manufacturer ID (OUI) + device part, and phone randomisation',
  build(s) {
    const X = [160, 255, 350, 495, 590, 685];
    PAIRS.forEach((p, i) => s.bar('b' + i, X[i], 115, 80, 50, p, i < 3 ? '#1d4ed8' : '#6d28d9'));
    s.tag('ouiT', 255, 62, 'OUI: first 24 bits', 'title');
    s.tag('devT', 590, 62, 'Device part: last 24 bits', 'title');
    s.tag('ieee', 255, 175, 'Given to the maker by the IEEE', 'note');
    s.tag('look', 255, 215, '🔍 Lookup 3C:52:82  →  Hewlett Packard', 'good');
    s.tag('dev', 590, 175, 'Chosen by HP: unique per card', 'note');
    s.tag('cnt', 590, 215, '2^24 ≈ 16.7 million cards per OUI', 'plain');
    s.tag('burn', 400, 268, '🔥 "Burned-in" at the factory … but software can override it');
    s.node('ph', 110, 340, '📱', 'Your phone', { w: 70, h: 56, iconSize: 26 });
    s.tag('r1', 440, 322, '🏠 Home Wi-Fi sees:  7A:1F:C4:02:9B:E6  (random)', 'note');
    s.tag('r2', 440, 362, '☕ Café Wi-Fi sees:  DA:63:0E:55:21:7C  (random)', 'note');
    s.link('k1', [150, 335], [255, 322], { dashed: true }); s.link('k2', [150, 350], [262, 362], { dashed: true });
  },
  steps: [
    { text: 'A MAC address has two halves. The first three pairs, 24 bits, are the <b>Organisationally Unique Identifier</b>. It tells you <b>who made the card</b>.',
      run(s) { for (let i = 0; i < 6; i++) s.show('b' + i); s.show('ouiT'); [0, 1, 2].forEach(i => s.hl('b' + i)); } },
    { text: 'The IEEE, the standards body behind Ethernet and Wi-Fi, gives each manufacturer its own prefix. Look up this prefix in the IEEE list and you get <b>Hewlett Packard</b>.',
      run(s) { s.show('ieee'); s.show('look'); } },
    { text: 'The last three pairs are <b>chosen by the manufacturer</b>, a different value for every card it makes. One prefix is enough for about sixteen point seven million cards.',
      run(s) { [0, 1, 2].forEach(i => s.hl('b' + i, false)); [3, 4, 5].forEach(i => s.hl('b' + i)); s.show('devT'); s.show('dev'); s.show('cnt'); } },
    { text: 'The address is <b>burned in</b> to the card at the factory. But the operating system can <b>override it in software</b>. So MAC addresses are meant to be unique, but they are not guaranteed.',
      run(s) { [3, 4, 5].forEach(i => s.hl('b' + i, false)); s.show('burn'); } },
    { text: 'For <b>privacy</b>, phones use a <b>random MAC address for each Wi-Fi network</b>. It is on by default since Android 10 and Apple\'s iOS 14. So a shop\'s Wi-Fi cannot track you by one fixed address.',
      run(s) { ['ph', 'r1', 'r2', 'k1', 'k2'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'types',
  title: 'Unicast, broadcast and multicast frames on a LAN',
  build(s) {
    s.node('sw', 400, 200, '🔀', 'Switch', { w: 76, h: 60, iconSize: 28 });
    const D = [['A', 150, 90], ['B', 150, 300], ['C', 650, 90], ['D', 650, 300]];
    D.forEach(([id, x, y]) => { s.node(id, x, y, '🖥️', 'PC ' + id, SM); s.link('k' + id, id, 'sw'); });
    s.packet('u', 'to: MAC of C', '#38bdf8');
    ['B', 'C', 'D'].forEach(t => s.packet('b' + t, 'FF:FF:FF:FF:FF:FF', '#fbbf24'));
    ['B', 'D'].forEach(t => s.packet('m' + t, '01:00:5E:…', '#a78bfa'));
    s.tag('uT', 400, 30, 'Unicast: one sender → one receiver', 'good');
    s.tag('bT', 400, 30, 'Broadcast: FF:FF:FF:FF:FF:FF → every device on the LAN', 'note');
    s.tag('mT', 400, 30, 'Multicast: → only the devices that joined a group', '');
    s.tag('swT', 400, 360, 'A switch learns MAC → port (its MAC table, Lesson 16)', 'plain');
    s.tag('stop', 400, 392, '🚫 Routers do not forward broadcasts', 'bad');
  },
  steps: [
    { text: 'A <b>unicast</b> frame goes to <b>one device</b>. Its destination MAC is the address of one card, and the switch delivers it only there.',
      async run(s, a) { ['sw', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD', 'uT', 'swT'].forEach(n => s.show(n));
        s.at('u', 'A'); s.show('u'); await s.move('u', ['A', 'sw', 'C'], 1800, a); s.hide('u'); } },
    { text: 'A <b>broadcast</b> frame uses a special address with all 48 bits set to one, written as F F, six times. <b>Every device</b> on the local network receives it.',
      async run(s, a) { s.hide('uT'); s.show('bT'); s.hide('u');
        ['B', 'C', 'D'].forEach(t => { s.at('b' + t, 'A'); s.show('b' + t); });
        await Promise.all(['B', 'C', 'D'].map(t => s.move('b' + t, ['A', 'sw', t], 2000, a)));
        ['B', 'C', 'D'].forEach(t => s.hl(t)); } },
    { text: '<b>Routers do not forward broadcasts</b>, so a broadcast stays inside its own local network. ARP, which comes next, depends on this broadcast.',
      run(s) { s.show('stop'); } },
    { text: 'Awareness only: a <b>multicast</b> frame goes to a <b>group</b> of devices that joined it, for example for live video streams.',
      async run(s, a) { ['B', 'C', 'D'].forEach(t => { s.hide('b' + t); s.hl(t, false); }); s.hide('bT'); s.show('mT');
        ['B', 'D'].forEach(t => { s.at('m' + t, 'A'); s.show('m' + t); });
        await Promise.all(['B', 'D'].map(t => s.move('m' + t, ['A', 'sw', t], 1800, a))); s.hl('B'); s.hl('D'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'macvsip',
  title: 'MAC vs IP: the MAC stays, the IP changes when you move',
  build(s) {
    s.area('home', 200, 115, 300, 145, '🏠 Home network', '');
    s.area('coll', 600, 115, 300, 145, '🏫 College network', '');
    s.node('lap', 200, 125, '💻', '', { w: 76, h: 58, iconSize: 28 });
    s.tag('mac', 200, 222, 'MAC: 3C:52:82:1A:9F:04', 'good');
    s.tag('ip', 200, 256, 'IP: 192.168.1.10', 'note');
    s.tag('ana', 400, 20, 'Analogy only: MAC ≈ your name · IP ≈ your postal address', 'plain');
    s.tag('rule', 400, 300, 'IP → which network (end to end)   ·   MAC → which card on this link (hop by hop)', 'good');
    s.tag('cM', 200, 342, 'MAC: layer 2 · 48 bits · hex', 'note');
    s.tag('cM2', 200, 374, 'set by the maker · used inside the LAN · switches', 'plain');
    s.tag('cI', 600, 342, 'IP: layer 3 · 32 bits (IPv4) or 128 (IPv6)', 'note');
    s.tag('cI2', 600, 374, 'given by DHCP or an admin · end to end · routers', 'plain');
  },
  steps: [
    { text: 'An analogy, only to remember it: your <b>MAC address</b> is like <b>your name</b>, it goes with you. Your <b>IP address</b> is like your <b>postal address</b>, it depends on where you are.',
      run(s) { ['home', 'coll', 'lap', 'mac', 'ip', 'ana'].forEach(n => s.show(n)); s.at('lap', [200, 125]); s.at('mac', [200, 222]); s.at('ip', [200, 256]); s.setText('ip', 'IP: 192.168.1.10'); } },
    { text: 'Carry the laptop to college. It joins a new network and gets a <b>new IP address</b> from that network. The <b>MAC address stays the same</b>, unless the device randomises it.',
      async run(s, a) { await Promise.all([s.move('lap', [[200, 125], [600, 125]], 1600, a), s.move('mac', [[200, 222], [600, 222]], 1600, a), s.move('ip', [[200, 256], [600, 256]], 1600, a)]);
        s.setText('ip', 'IP: 10.20.5.23  (new)'); s.hl('ip'); } },
    { text: 'That is why <b>routers use the IP address</b> to find the right network, end to end, while the <b>MAC address</b> only delivers the frame to the right card on the local link, hop by hop.',
      run(s) { s.hl('ip', false); s.show('rule'); } },
    { text: 'In short: MAC is <b>layer 2</b>, <b>48 bits</b>, written in hex, set by the manufacturer, and used by switches. IP is <b>layer 3</b>, 32 or 128 bits, given by the network, and used by routers.',
      run(s) { ['cM', 'cM2', 'cI', 'cI2'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'arp',
  title: 'ARP step by step: broadcast request, unicast reply, cache',
  build(s) {
    s.node('sw', 400, 210, '🔀', 'Switch', { w: 76, h: 60, iconSize: 28 });
    const D = [['A', 130, 120, '💻', 'Laptop A\n192.168.1.10'], ['B', 670, 120, '🖥️', 'PC B\n192.168.1.20'],
      ['C', 130, 320, '🖥️', 'PC C\n192.168.1.30'], ['D', 670, 320, '🖥️', 'PC D\n192.168.1.40']];
    D.forEach(([id, x, y, ic, lb]) => { s.node(id, x, y, ic, lb, SM); s.link('k' + id, id, 'sw'); });
    s.tag('tA', 400, 32, 'A\'s ARP table: (empty)', '');
    s.tag('q', 400, 68, 'A wants to send to 192.168.1.20 · needs its MAC', 'note');
    s.tag('reqT', 400, 68, 'ARP request → FF:FF:FF:FF:FF:FF: "Who has 192.168.1.20? Tell 192.168.1.10"', 'note');
    s.tag('repT', 400, 68, 'ARP reply → A only: "192.168.1.20 is at D8:BB:C1:4E:22:07"', 'good');
    ['B', 'C', 'D'].forEach(t => s.packet('r' + t, 'Who has .20?', '#fbbf24'));
    s.packet('rep', 'I am .20', '#4ade80');
    s.packet('data', 'Data → D8:BB:…:07', '#38bdf8');
    s.tag('xC', 270, 320, '✖ not my IP: ignore', 'bad');
    s.tag('xD', 530, 320, '✖ not my IP: ignore', 'bad');
    s.tag('ok', 540, 175, '✔ That\'s my IP!', 'good');
    s.tag('tB', 640, 215, 'B learns: .10 → 3C:52:82:1A:9F:04', 'plain');
    s.tag('ttl', 400, 395, 'Entries expire after a timeout · see your table: arp -a', 'plain');
  },
  steps: [
    { text: 'Laptop A wants to send data to PC B. It knows B\'s <b>IP address</b>, but to build the Ethernet frame it also needs B\'s <b>MAC address</b>. It checks its <b>ARP table</b> first. It is empty.',
      run(s) { ['sw', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD', 'tA', 'q'].forEach(n => s.show(n)); } },
    { text: 'So A <b>broadcasts an ARP request</b>: who has this IP address? Tell me. The request carries A\'s own IP and MAC. Because it goes to the broadcast address, the switch sends it to <b>every</b> device.',
      async run(s, a) { s.hide('q'); s.show('reqT');
        ['B', 'C', 'D'].forEach(t => { s.at('r' + t, 'A'); s.show('r' + t); });
        await Promise.all(['B', 'C', 'D'].map(t => s.move('r' + t, ['A', 'sw', t], 2000, a))); } },
    { text: 'C and D see that the IP is not theirs and <b>ignore</b> it. B sees its own IP. B also saves A\'s IP and MAC from the request, so it can answer directly.',
      run(s) { ['B', 'C', 'D'].forEach(t => s.hide('r' + t)); ['xC', 'xD', 'ok', 'tB'].forEach(n => s.show(n)); s.hl('B'); } },
    { text: 'Only the owner replies. B sends an <b>ARP reply</b> straight to A, by <b>unicast</b>: this IP is at my MAC address.',
      async run(s, a) { ['xC', 'xD', 'ok'].forEach(n => s.hide(n)); s.hl('B', false); s.hide('reqT'); s.show('repT');
        s.at('rep', 'B'); s.show('rep'); await s.move('rep', ['B', 'sw', 'A'], 1800, a); s.hide('rep'); } },
    { text: 'A saves the answer in its <b>ARP table</b>, and now sends the real data frame straight to B\'s MAC address.',
      async run(s, a) { s.hide('rep'); s.setText('tA', 'A\'s ARP table: 192.168.1.20 → D8:BB:C1:4E:22:07'); s.hl('tA');
        s.at('data', 'A'); s.show('data'); await s.move('data', ['A', 'sw', 'B'], 1800, a); s.hide('data'); } },
    { text: 'Next time, A finds B in its <b>ARP cache</b> and skips the broadcast. Entries are removed after a <b>timeout</b>, so the table stays fresh. You can see your own table with the command shown.',
      run(s) { s.hide('data'); s.hl('tA', false); s.hide('repT'); s.show('ttl'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'gateway',
  title: 'Destination on the internet? ARP for the default gateway',
  build(s) {
    s.area('lan', 225, 205, 390, 250, '🏠 Home network 192.168.1.x', '');
    s.node('lap', 110, 190, '💻', 'Your laptop\n192.168.1.10', SM);
    s.node('rt', 420, 190, '📡', 'Home router\n(default gateway)\n192.168.1.1', SM);
    s.node('net', 565, 190, '☁️', 'Internet', SM);
    s.node('srv', 705, 190, '🗄️', 'Web server', SM);
    s.link('k1', 'lap', 'rt'); s.link('k2', 'rt', 'net'); s.link('k3', 'net', 'srv');
    s.tag('q', 400, 35, 'Is the web server on my network?  →  No', 'note');
    s.packet('req', 'Who has 192.168.1.1?', '#fbbf24');
    s.packet('rep', 'Router: my MAC', '#4ade80');
    s.packet('f', 'MAC: router | IP: server', '#38bdf8');
    s.tag('tbl', 230, 300, 'ARP table: 192.168.1.1 → router\'s MAC', '');
    s.tag('fr', 400, 350, 'Frame: dst MAC = router  ·  dst IP = web server', 'note');
    s.tag('nx', 560, 105, 'Router: new frame, ARP for its next hop', 'plain');
    s.tag('rule', 400, 388, 'Same network → ARP for the device · Different network → ARP for the gateway', 'good');
  },
  steps: [
    { text: 'Now the destination is a <b>web server on the internet</b>, not on your network. First, the laptop checks: is this IP inside my own network? Here, <b>no</b>.',
      run(s) { ['lan', 'lap', 'rt', 'net', 'srv', 'k1', 'k2', 'k3', 'q'].forEach(n => s.show(n)); } },
    { text: 'So the laptop does <b>not</b> ask for the server\'s MAC. An ARP broadcast cannot leave the local network anyway. Instead it sends an ARP request for its <b>default gateway</b>, the home router.',
      async run(s, a) { s.at('req', 'lap'); s.show('req'); await s.move('req', ['lap', 'rt'], 1500, a); s.hide('req'); } },
    { text: 'The router replies with <b>its own MAC address</b>, and the laptop stores it in its ARP table.',
      async run(s, a) { s.hide('req'); s.at('rep', 'rt'); s.show('rep'); await s.move('rep', ['rt', 'lap'], 1500, a); s.hide('rep'); s.show('tbl'); } },
    { text: 'Now the frame is built: the destination <b>MAC is the router</b>, but the destination <b>IP is still the web server</b>. The router opens it, builds a new frame, and does ARP again for its next hop.',
      async run(s, a) { s.hide('rep'); s.show('tbl'); s.setText('f', 'MAC: router | IP: server'); s.at('f', 'lap'); s.show('f'); s.show('fr');
        await s.move('f', ['lap', 'rt'], 1500, a); s.setText('f', 'MAC: next hop | IP: server'); s.show('nx');
        await s.move('f', ['rt', 'net', 'srv'], 1600, a); s.hide('f'); s.hl('srv'); } },
    { text: 'Remember the rule. <b>Same network</b>: ARP for the device itself. <b>Different network</b>: ARP for the <b>default gateway</b>. That is why the MAC changes at every hop, while the IP stays the same.',
      run(s) { s.hide('f'); s.hl('srv', false); s.show('rule'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'spoof',
  title: 'ARP spoofing: a fake reply puts the attacker in the middle',
  build(s) {
    s.node('v', 130, 140, '💻', 'Victim\n192.168.1.10', SM);
    s.node('r', 670, 140, '📡', 'Router (gateway)\n192.168.1.1', SM);
    s.node('x', 400, 300, '😈', 'Attacker (same Wi-Fi)', SM);
    s.link('kvr', 'v', 'r'); s.link('kvx', 'v', 'x', { dashed: true }); s.link('kxr', 'x', 'r', { dashed: true });
    s.tag('vt', 400, 30, 'Victim\'s ARP table: 192.168.1.1 → router\'s real MAC', 'good');
    s.tag('vt2', 400, 30, 'Victim\'s ARP table: 192.168.1.1 → ATTACKER\'s MAC ⚠', 'bad');
    s.tag('why', 400, 72, 'ARP has no authentication: replies are accepted even if nobody asked', 'note');
    s.packet('d', 'Victim\'s data', '#38bdf8');
    s.packet('f1', 'Fake: .1 is at MY MAC', '#f87171');
    s.packet('f2', 'Fake: .10 is at MY MAC', '#f87171');
    s.tag('mitm', 400, 215, 'Man-in-the-middle', 'big');
    s.tag('def', 400, 392, '🛡️ Defences: Dynamic ARP Inspection · static ARP entries · HTTPS / VPN', 'good');
  },
  steps: [
    { text: 'Normally, the victim\'s ARP table maps the router\'s IP address to the <b>router\'s real MAC address</b>, and traffic goes straight to the router.',
      async run(s, a) { ['v', 'r', 'kvr', 'vt'].forEach(n => s.show(n)); s.at('d', 'v'); s.show('d'); await s.move('d', ['v', 'r'], 1600, a); s.hide('d'); } },
    { text: 'The weakness: <b>ARP has no authentication</b>. A device accepts ARP replies, even ones it never asked for. An attacker joins the same Wi-Fi.',
      run(s) { s.hide('d'); ['x', 'kvx', 'kxr', 'why'].forEach(n => s.show(n)); } },
    { text: 'The attacker sends <b>fake ARP replies</b>. To the victim it says: I am the router. To the router it says: I am the victim. This is <b>ARP spoofing</b>, also called ARP poisoning.',
      async run(s, a) { s.at('f1', 'x'); s.at('f2', 'x'); s.show('f1'); s.show('f2');
        await Promise.all([s.move('f1', ['x', 'v'], 1600, a), s.move('f2', ['x', 'r'], 1600, a)]);
        s.hide('f1'); s.hide('f2'); s.hide('vt'); s.show('vt2'); s.hl('vt2'); } },
    { text: 'Now the victim\'s frames go to the <b>attacker</b>, who reads them and quietly forwards them to the router. Nobody notices. This is a <b>man in the middle</b> attack.',
      async run(s, a) { ['f1', 'f2'].forEach(n => s.hide(n)); s.hl('vt2', false); s.show('mitm'); s.hl('x');
        s.at('d', 'v'); s.show('d'); await s.move('d', ['v', 'x', 'r'], 2400, a); s.hide('d'); } },
    { text: 'Defences: switches with <b>Dynamic ARP Inspection</b>, <b>static ARP entries</b> for key devices like the gateway, and <b>encryption</b> such as HTTPS or a VPN, so stolen traffic cannot be read.',
      run(s) { s.hide('d'); s.hl('x', false); s.show('def'); } },
  ]
},

];
