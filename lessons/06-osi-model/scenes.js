/* Lesson 6: OSI Model: animated scenes */
const LAYERS = [
  // [number, name, colour, job]
  [1, 'Physical', '#475569', 'bits as signals · hub'],
  [2, 'Data Link', '#0e7490', 'frames, MAC address · switch'],
  [3, 'Network', '#1d4ed8', 'IP address + routing · router'],
  [4, 'Transport', '#6d28d9', 'ports, TCP / UDP, reliability'],
  [5, 'Session', '#a21caf', 'start, manage, end sessions'],
  [6, 'Presentation', '#be185d', 'translate, encrypt, compress'],
  [7, 'Application', '#b45309', 'HTTP, DNS, FTP, SMTP'],
];
const ly = (n, base = 380, gap = 52) => base - (n - 1) * gap;
const SD = { w: 64, h: 52, iconSize: 22 };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'layers',
  title: 'The 7 layers of the OSI model',
  build(s) {
    LAYERS.forEach(([n, name, c, job]) => {
      s.bar('b' + n, 250, ly(n), 330, 42, n + '  ·  ' + name, c);
      s.tag('j' + n, 610, ly(n), job, 'plain');
    });
    s.tag('m1', 635, 25, '⬆ 1→7: Please Do Not Throw Sausage Pizza Away', 'note');
    s.tag('m2', 250, 25, '⬇ 7→1: All People Seem To Need Data Processing', 'note');
  },
  steps: [
    { text: 'The <b>OSI model</b>, made by <b>ISO</b>, splits network communication into <b>7 layers</b>. Let us build it from the bottom. <b>Layer 1, Physical:</b> sends raw bits as signals.',
      run(s) { s.show('b1'); s.show('j1'); s.hl('b1'); } },
    { text: '<b>Layer 2, Data Link:</b> puts data into frames and uses <b>MAC addresses</b> inside a local network; switches work here. <b>Layer 3, Network:</b> <b>IP addresses</b> and <b>routing</b>; routers work here.',
      async run(s, a) { s.hl('b1', false); for (const n of [2, 3]) { s.show('b' + n); s.show('j' + n); s.hl('b' + n); await s.wait(500, a); } } },
    { text: '<b>Layer 4, Transport:</b> delivers data to the right application using <b>port numbers</b>, with <b>TCP</b> for reliability or <b>UDP</b> for speed.',
      run(s) { s.hl('b2', false); s.hl('b3', false); s.show('b4'); s.show('j4'); s.hl('b4'); } },
    { text: '<b>Layer 5, Session:</b> starts and ends sessions. <b>Layer 6, Presentation:</b> translates, <b>encrypts</b> and compresses. <b>Layer 7, Application:</b> network services like HTTP, DNS, FTP and SMTP.',
      async run(s, a) { s.hl('b4', false); for (const n of [5, 6, 7]) { s.show('b' + n); s.show('j' + n); s.hl('b' + n); await s.wait(500, a); s.hl('b' + n, false); } } },
    { text: 'Memory trick, bottom to top: <b>Please Do Not Throw Sausage Pizza Away</b>. Top to bottom: <b>All People Seem To Need Data Processing</b>.',
      run(s) { s.show('m1'); s.show('m2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'journey',
  title: 'Data going down and up the layers (with PDU names)',
  build(s) {
    s.tag('sT', 140, 30, 'SENDER', 'title'); s.tag('rT', 660, 30, 'RECEIVER', 'title');
    LAYERS.forEach(([n, name, c]) => {
      s.bar('L' + n, 140, ly(n, 385, 50), 210, 38, n + ' · ' + name, c);
      s.bar('R' + n, 660, ly(n, 385, 50), 210, 38, n + ' · ' + name, c);
    });
    s.packet('p', 'Data', '#fbbf24');
    s.tag('pdu', 400, 30, '', 'big');
  },
  steps: [
    { text: 'The sender and the receiver both have the same 7 layers.',
      async run(s, a) { s.show('sT'); s.show('rT'); for (let n = 7; n >= 1; n--) { s.show('L' + n); s.show('R' + n); await s.wait(120, a); } } },
    { text: 'The app creates the <b>data</b> at layer 7. At layer 6 it is encrypted and formatted. At layer 5 a session is open. At these top layers, the unit is simply called <b>data</b>.',
      async run(s, a) { s.at('p', [350, ly(7, 385, 50)]); s.show('p'); s.setText('pdu', 'Layers 7 – 5: DATA'); s.show('pdu');
        s.hl('L7'); await s.wait(500, a); s.hl('L7', false); s.setText('p', 'Data 🔒');
        await s.move('p', [[350, ly(7, 385, 50)], [350, ly(5, 385, 50)]], 1200, a); } },
    { text: 'Layer 4 adds a <b>TCP header</b> with port numbers and sequence numbers. Now it is called a <b>segment</b>.',
      async run(s, a) { await s.move('p', [[350, ly(5, 385, 50)], [350, ly(4, 385, 50)]], 600, a); s.setText('p', 'TCP|Data'); s.setText('pdu', 'Layer 4 adds TCP header → SEGMENT'); s.hl('L4'); } },
    { text: 'Layer 3 adds an <b>IP header</b> with the source and destination IP addresses. Now it is a <b>packet</b>.',
      async run(s, a) { s.hl('L4', false); await s.move('p', [[350, ly(4, 385, 50)], [350, ly(3, 385, 50)]], 600, a); s.setText('p', 'IP|TCP|Data'); s.setText('pdu', 'Layer 3 adds IP header → PACKET'); s.hl('L3'); } },
    { text: 'Layer 2 adds <b>MAC addresses</b> in front and a <b>CRC</b> error check at the end. Now it is a <b>frame</b>.',
      async run(s, a) { s.hl('L3', false); await s.move('p', [[350, ly(3, 385, 50)], [350, ly(2, 385, 50)]], 600, a); s.setText('p', 'MAC|IP|TCP|Data|CRC'); s.setText('pdu', 'Layer 2 adds MAC + CRC → FRAME'); s.hl('L2'); } },
    { text: 'Layer 1 turns the frame into <b>bits</b>, zeros and ones, and sends them as signals to the receiver.',
      async run(s, a) { s.hl('L2', false); await s.move('p', [[350, ly(2, 385, 50)], [350, ly(1, 385, 50)]], 600, a); s.setText('p', '01101001…'); s.setText('pdu', 'Layer 1 → BITS'); s.hl('L1');
        await s.move('p', [[350, ly(1, 385, 50)], [450, ly(1, 385, 50)]], 1500, a); s.hl('L1', false); } },
    { text: 'Going <b>up</b>, each layer <b>removes its own header</b>, until the receiver\'s app gets the original data. Each layer talks logically to the <b>same layer</b> on the other side; this is called a peer-to-peer process.',
      async run(s, a) { const lab = { 2: 'MAC|IP|TCP|Data|CRC', 3: 'IP|TCP|Data', 4: 'TCP|Data', 5: 'Data 🔒', 6: 'Data 🔒', 7: 'Data' };
        s.setText('pdu', 'Going up: headers removed');
        for (let n = 2; n <= 7; n++) { await s.move('p', [[450, ly(n - 1, 385, 50)], [450, ly(n, 385, 50)]], 500, a); s.setText('p', lab[n]); }
        s.hl('R7'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'upper',
  title: 'Layers 7, 6, 5 in action',
  build(s) {
    s.bar('b7', 100, 75, 170, 44, '7 · Application', '#b45309');
    s.bar('b6', 100, 200, 170, 44, '6 · Presentation', '#be185d');
    s.bar('b5', 100, 335, 170, 44, '5 · Session', '#a21caf');
    s.node('br', 290, 75, '🌐', '', { w: 54, h: 46, iconSize: 22 });
    s.node('sv', 720, 75, '🗄️', '', { w: 54, h: 46, iconSize: 22 });
    s.link('k', 'br', 'sv');
    s.packet('get', 'GET /video (HTTP)', '#fbbf24');
    s.tag('notchrome', 500, 125, 'Layer 7 = the protocols (HTTP), not the app (Chrome) itself', 'plain');
    s.tag('plain1', 330, 180, '"my password is 1234"', 'note');
    s.tag('enc', 660, 180, '🔒 "x8#k@2!q…"', 'good');
    s.tag('arrow', 495, 180, '→ encrypt →', 'plain');
    s.tag('cmp', 420, 232, '📦 compress: 5 MB → 1 MB', 'note');
    s.tag('fmt', 660, 232, '🔤 translate: UTF-8, JPEG', 'note');
    s.tag('sess', 330, 300, '🤝 Session started', 'good');
    s.tag('prog', 560, 300, 'Download: 0%', 'note');
    s.tag('brk', 560, 345, '✂️ Connection broke at 80%', 'bad');
    s.tag('res', 560, 390, '✅ Resume from checkpoint 80% → 100%', 'good');
  },
  steps: [
    { text: '<b>Layer 7, Application</b>, gives network services to apps. Here, the browser uses <b>HTTP</b> to request a video. Remember: layer 7 is the protocol, not Chrome itself.',
      async run(s, a) { ['b7', 'br', 'sv', 'k'].forEach(n => s.show(n)); s.hl('b7');
        s.at('get', 'br'); s.show('get'); await s.move('get', ['br', 'sv'], 1600, a); s.hide('get'); s.show('notchrome'); } },
    { text: '<b>Layer 6, Presentation</b>, makes data safe and understandable. First job: <b>encryption</b>. Your password turns into unreadable text before it leaves your device.',
      async run(s, a) { s.hl('b7', false); s.show('b6'); s.hl('b6'); s.show('plain1'); await s.wait(500, a); s.show('arrow'); await s.wait(400, a); s.show('enc'); } },
    { text: 'Its other jobs: <b>compression</b>, making data smaller, and <b>translation</b>, converting formats like text encodings and images.',
      async run(s, a) { s.show('cmp'); await s.wait(400, a); s.show('fmt'); } },
    { text: '<b>Layer 5, Session</b>, starts, manages and ends a session. During a big download it keeps <b>checkpoints</b>.',
      async run(s, a) { s.hl('b6', false); s.show('b5'); s.hl('b5'); s.show('sess'); s.show('prog');
        for (const p of [20, 40, 60, 80]) { s.setText('prog', 'Download: ' + p + '%'); await s.wait(350, a); } } },
    { text: 'If the connection breaks at 80 percent, the session can <b>resume from the checkpoint</b> instead of starting again from zero.',
      async run(s, a) { s.show('brk'); await s.wait(700, a); s.show('res'); s.setText('prog', 'Download: 100% ✅'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'transport',
  title: 'Layer 4, Transport: ports, segments, reliability',
  build(s) {
    s.node('cl', 110, 210, '💻', 'Your laptop', { w: 72, h: 60, iconSize: 26 });
    s.node('sv', 690, 210, '🗄️', 'Server\n(port 443 = HTTPS)', { w: 72, h: 60, iconSize: 26 });
    s.link('k', 'cl', 'sv');
    s.tag('big', 110, 110, '📄 big data', 'note');
    ['s1', 's2', 's3'].forEach((x, i) => s.packet(x, 'seg ' + (i + 1) + ' → :443', ['#38bdf8', '#a78bfa', '#4ade80'][i]));
    s.tag('lost', 400, 170, '✖ segment 2 lost', 'bad');
    s.packet('ack', '✔ got 1, 3 · need 2', '#fbbf24');
    s.tag('done', 690, 120, '✅ Reassembled: 1 2 3', 'good');
    s.tag('udp', 400, 395, 'UDP skips acknowledgements and resending, so it is faster but unreliable', 'plain');
  },
  steps: [
    { text: '<b>Layer 4, Transport</b>, delivers data to the right <b>application</b> on the other computer, using a <b>port number</b>. Here, port 443 means the HTTPS service.',
      run(s) { ['cl', 'sv', 'k', 'big'].forEach(n => s.show(n)); } },
    { text: 'Big data is split into <b>segments</b>. Each one carries the destination port and a sequence number.',
      async run(s, a) { s.hide('big'); for (let i = 0; i < 3; i++) { const id = 's' + (i + 1); s.at(id, [110, 110]); s.show(id); await s.move(id, [[110, 110], [110, 305 + i * 30]], 500, a); } } },
    { text: 'The segments travel. Segment 2 gets lost on the way.',
      async run(s, a) { await Promise.all([
          s.move('s1', [[110, 305], [640, 305]], 1600, a),
          s.move('s2', [[110, 335], [400, 335]], 900, a).then(() => { s.hide('s2'); s.show('lost'); }),
          s.move('s3', [[110, 365], [640, 365]], 1800, a)]); } },
    { text: 'With <b>TCP</b>, the receiver acknowledges what it got and asks for the missing segment. Segment 2 is resent, and everything is put back in order. This is <b>reliability</b>.',
      async run(s, a) { s.at('ack', 'sv'); s.show('ack'); await s.move('ack', ['sv', 'cl'], 1300, a); s.hide('ack'); s.hide('lost');
        s.at('s2', [110, 335]); s.show('s2'); await s.move('s2', [[110, 335], [640, 335]], 1300, a); s.show('done'); s.show('udp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'network',
  title: 'Layer 3, Network: IP addresses and routing',
  build(s) {
    s.node('src', 80, 210, '💻', 'You\n192.168.1.5', SD);
    s.node('R1', 250, 210, '📡', 'Router', SD); s.node('R2', 420, 95, '📡', 'Router', SD);
    s.node('R3', 420, 325, '📡', 'Router', SD); s.node('R4', 590, 210, '📡', 'Router', SD);
    s.node('dst', 730, 210, '🗄️', 'Server\n142.250.1.10', SD);
    [['src', 'R1'], ['R1', 'R2'], ['R1', 'R3'], ['R2', 'R4'], ['R3', 'R4'], ['R4', 'dst']].forEach(([a, b]) => s.link(a + b, a, b));
    s.tag('hdr', 400, 30, 'Packet: from 192.168.1.5 → to 142.250.1.10', 'note');
    s.packet('p', 'IP packet', '#38bdf8');
    s.tag('cut', 335, 150, '✂️ path down', 'bad');
    s.tag('dev', 400, 400, 'Device: Router (layer 3) · Protocols: IP, ICMP (used by ping)', 'big');
  },
  steps: [
    { text: '<b>Layer 3, Network</b>, uses <b>IP addresses</b>. Every packet carries a <b>source</b> IP and a <b>destination</b> IP.',
      run(s) { ['src', 'R1', 'R2', 'R3', 'R4', 'dst', 'srcR1', 'R1R2', 'R1R3', 'R2R4', 'R3R4', 'R4dst', 'hdr'].forEach(n => s.show(n)); } },
    { text: '<b>Routers</b> read the destination IP and forward the packet hop by hop along the <b>best path</b>. This is called <b>routing</b>.',
      async run(s, a) { s.at('p', 'src'); s.show('p'); await s.move('p', ['src', 'R1', 'R2', 'R4', 'dst'], 2600, a); s.hide('p'); } },
    { text: 'If a path fails, routers choose <b>another path</b> to the same destination.',
      async run(s, a) { s.hide('R1R2'); s.show('cut'); s.at('p', 'src'); s.show('p'); await s.move('p', ['src', 'R1', 'R3', 'R4', 'dst'], 2600, a); s.hide('p'); } },
    { text: 'The device at this layer is the <b>router</b>. The main protocol is <b>IP</b>; <b>ICMP</b>, used by the ping command, also works here.',
      run(s) { s.show('dev'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'datalink',
  title: 'Layers 2 and 1: MAC addresses, frames, error check, signals',
  build(s) {
    s.node('sw', 400, 190, '🔀', 'Switch', { w: 76, h: 60, iconSize: 28 });
    const D = [['A', 150, 90, 'AA:11'], ['B', 150, 290, 'BB:22'], ['C', 650, 90, 'CC:33'], ['D', 650, 290, 'DD:44']];
    D.forEach(([id, x, y, mac]) => { s.node(id, x, y, '🖥️', 'MAC ' + mac, SD); s.link('k' + id, id, 'sw'); });
    s.packet('f1', 'frame → CC:33', '#38bdf8');
    s.packet('f2', 'frame → DD:44', '#f87171');
    s.tag('noise', 260, 245, '⚡ noise damaged it', 'bad');
    s.tag('drop', 400, 260, '❌ CRC check failed: frame dropped', 'bad');
    s.tag('sig1', 140, 390, '⚡ copper: electrical pulses', 'note');
    s.tag('sig2', 400, 390, '💡 fibre: light', 'note');
    s.tag('sig3', 650, 390, '📶 Wi-Fi: radio waves', 'note');
    s.packet('bits', '0 1 1 0 1', '#e2e8f0');
  },
  steps: [
    { text: '<b>Layer 2, Data Link</b>, works inside a <b>local network</b>. Devices are found by their <b>MAC address</b>, the hardware address of the network card.',
      run(s) { ['sw', 'A', 'B', 'C', 'D', 'kA', 'kB', 'kC', 'kD'].forEach(n => s.show(n)); } },
    { text: 'A sends a <b>frame</b> to C. The <b>switch</b> reads the destination MAC address and sends it <b>only to C</b>, not to everyone.',
      async run(s, a) { s.at('f1', 'A'); s.show('f1'); await s.move('f1', ['A', 'sw', 'C'], 1800, a); s.hide('f1'); s.hl('C'); } },
    { text: 'Every frame carries a <b>CRC</b> check value. If noise damages the frame on the way, the check fails and the damaged frame is <b>dropped</b>. This is <b>error detection</b>.',
      async run(s, a) { s.hl('C', false); s.at('f2', 'B'); s.show('f2'); s.show('noise'); await s.move('f2', ['B', 'sw'], 1300, a); s.hide('f2'); s.show('drop'); } },
    { text: '<b>Layer 1, Physical</b>, carries the actual <b>bits</b> as signals: electrical pulses in copper, light in fibre, or radio waves in Wi-Fi. Hubs and repeaters work here.',
      async run(s, a) { s.hide('noise'); s.hide('drop'); ['sig1', 'sig2', 'sig3'].forEach(n => s.show(n));
        s.at('bits', 'A'); s.show('bits'); await s.move('bits', ['A', 'sw', 'D'], 2000, a); s.hide('bits'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'troubleshoot',
  title: 'Practical use: troubleshoot "website not loading" layer by layer',
  build(s) {
    LAYERS.forEach(([n, name, c]) => s.bar('b' + n, 150, ly(n, 385, 50), 220, 38, n + ' · ' + name, c));
    const checks = { 1: ['Wi-Fi / cable connected?  ✅', 'good'], 2: ['Connected to the router?  ✅', 'good'], 3: ['Have an IP? Can ping the server?  ✅', 'good'],
      4: ['Port 443 open, not blocked?  ✅', 'good'], 6: ['TLS / certificate OK?  ✅', 'good'], 7: ['Server says 500 Internal Error  ❌', 'bad'] };
    Object.entries(checks).forEach(([n, [t, c]]) => s.tag('c' + n, 540, ly(+n, 385, 50), t, c));
    s.tag('q', 540, 30, '🙁 "The website is not loading!"', 'note');
    s.tag('ans', 545, ly(5, 385, 50), '→ Application bug! Tell the backend team.', 'big');
  },
  steps: [
    { text: 'A user says the website is not loading. Engineers check <b>layer by layer</b>, from the bottom. <b>Layer 1:</b> is Wi-Fi or the cable connected? Yes.',
      async run(s, a) { s.show('q'); for (let n = 1; n <= 7; n++) s.show('b' + n); s.hl('b1'); await s.wait(300, a); s.show('c1'); } },
    { text: '<b>Layer 2:</b> connected to the router? Yes. <b>Layer 3:</b> do we have an IP address, and can we ping the server? Yes.',
      async run(s, a) { s.hl('b1', false); s.hl('b2'); s.show('c2'); await s.wait(700, a); s.hl('b2', false); s.hl('b3'); s.show('c3'); } },
    { text: '<b>Layer 4:</b> is port 443 open, or is a firewall blocking it? It is open. The certificate check at the presentation layer is also fine.',
      async run(s, a) { s.hl('b3', false); s.hl('b4'); s.show('c4'); await s.wait(700, a); s.hl('b4', false); s.hl('b6'); s.show('c6'); } },
    { text: '<b>Layer 7:</b> the server replies with error <b>500</b>. Found it! The network is fine; it is an <b>application bug</b> on the server.',
      run(s) { s.hl('b6', false); s.hl('b7'); s.show('c7'); s.show('ans'); } },
  ]
},

];
