/* Lesson 7: TCP/IP Model: animated scenes */
const T4 = [
  // [n, name, colour, protocols]
  [1, 'Network Access', '#0e7490', 'Ethernet, Wi-Fi, MAC addresses'],
  [2, 'Internet', '#1d4ed8', 'IP, ICMP'],
  [3, 'Transport', '#6d28d9', 'TCP, UDP'],
  [4, 'Application', '#b45309', 'HTTP, HTTPS, DNS, SMTP, FTP, DHCP, SSH'],
];
const OSI = [[1, 'Physical', '#475569'], [2, 'Data Link', '#0e7490'], [3, 'Network', '#1d4ed8'], [4, 'Transport', '#6d28d9'], [5, 'Session', '#a21caf'], [6, 'Presentation', '#be185d'], [7, 'Application', '#b45309']];
const oy = n => 385 - (n - 1) * 50;

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'layers4',
  title: 'The 4 layers of the TCP/IP model',
  build(s) {
    T4.forEach(([n, name, c, pr]) => {
      const y = 360 - (n - 1) * 85;
      s.bar('b' + n, 230, y, 320, 62, name, c);
      s.tag('p' + n, 590, y, pr, 'plain');
    });
    s.tag('name', 400, 22, 'Named after its two key protocols: TCP + IP', 'note');
    s.tag('trick', 400, 22, 'Top → bottom: All Teachers Inspire Nerds', 'note');
  },
  steps: [
    { text: 'The <b>TCP/IP model</b> is the model the real Internet actually runs on. It has just <b>4 layers</b>. At the bottom is <b>Network Access</b>: it delivers frames on the local network and sends the bits, using Ethernet or Wi-Fi.',
      run(s) { s.show('b1'); s.show('p1'); s.hl('b1'); } },
    { text: 'Above it is the <b>Internet layer</b>: <b>IP addressing and routing</b> across networks. ICMP, used by ping, also lives here.',
      run(s) { s.hl('b1', false); s.show('b2'); s.show('p2'); s.hl('b2'); } },
    { text: 'Then the <b>Transport layer</b>: <b>TCP</b> for reliable delivery, <b>UDP</b> for fast delivery, both using port numbers.',
      run(s) { s.hl('b2', false); s.show('b3'); s.show('p3'); s.hl('b3'); } },
    { text: 'On top is the <b>Application layer</b>: HTTP, DNS, SMTP and all the protocols apps use. The model is named after its two key protocols, <b>TCP and IP</b>.',
      run(s) { s.hl('b3', false); s.show('b4'); s.show('p4'); s.hl('b4'); s.show('name'); } },
    { text: 'Memory trick, top to bottom: <b>All Teachers Inspire Nerds</b>: Application, Transport, Internet, Network Access.',
      run(s) { s.hl('b4', false); s.hide('name'); s.show('trick'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mapping',
  title: 'OSI (7 layers) mapped to TCP/IP (4 layers)',
  build(s) {
    s.tag('tO', 190, 30, 'OSI (7)', 'title'); s.tag('tT', 600, 30, 'TCP/IP (4)', 'title');
    OSI.forEach(([n, name, c]) => s.bar('o' + n, 190, oy(n), 210, 40, n + ' · ' + name, c));
    s.bar('tA', 600, oy(6), 240, 140, 'Application', '#b45309');
    s.bar('tT4', 600, oy(4), 240, 40, 'Transport', '#6d28d9');
    s.bar('tI', 600, oy(3), 240, 40, 'Internet', '#1d4ed8');
    s.bar('tN', 600, (oy(1) + oy(2)) / 2, 240, 90, 'Network Access', '#0e7490');
    s.link('mA', [298, oy(6)], [478, oy(6)]); s.link('mT', [298, oy(4)], [478, oy(4)]);
    s.link('mI', [298, oy(3)], [478, oy(3)]); s.link('mN', [298, (oy(1) + oy(2)) / 2], [478, (oy(1) + oy(2)) / 2]);
    s.tag('five', 600, 410, 'Some books split Network Access into Data Link + Physical (5 layers)', 'plain');
  },
  steps: [
    { text: 'On the left, the 7-layer <b>OSI</b> model from Lesson 6.',
      async run(s, a) { s.show('tO'); for (let n = 7; n >= 1; n--) { s.show('o' + n); await s.wait(120, a); } } },
    { text: 'TCP/IP\'s <b>Application</b> layer covers <b>three</b> OSI layers: Application, Presentation and Session. Formatting, encryption and sessions are handled by the application protocols themselves.',
      run(s) { s.show('tT'); s.show('tA'); s.show('mA'); ['o7', 'o6', 'o5', 'tA'].forEach(n => s.hl(n)); } },
    { text: '<b>Transport</b> maps one-to-one to OSI Transport. OSI\'s <b>Network</b> layer is called the <b>Internet</b> layer in TCP/IP.',
      run(s) { ['o7', 'o6', 'o5', 'tA'].forEach(n => s.hl(n, false)); ['tT4', 'tI', 'mT', 'mI'].forEach(n => s.show(n)); ['o4', 'o3', 'tT4', 'tI'].forEach(n => s.hl(n)); } },
    { text: '<b>Network Access</b> combines OSI\'s <b>Data Link</b> and <b>Physical</b> layers. Some books split it again and show TCP/IP with 5 layers; both views are correct.',
      run(s) { ['o4', 'o3', 'tT4', 'tI'].forEach(n => s.hl(n, false)); s.show('tN'); s.show('mN'); ['o2', 'o1', 'tN'].forEach(n => s.hl(n)); s.show('five'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'flow',
  title: 'Data through TCP/IP: routers use only the bottom layers',
  build(s) {
    const L = [['Application', '#b45309'], ['Transport', '#6d28d9'], ['Internet', '#1d4ed8'], ['Net Access', '#0e7490']];
    const Y = [110, 180, 250, 320];
    s.tag('h1', 110, 50, '💻 Your laptop', 'title'); s.tag('h2', 400, 190, '📡 Router', 'title'); s.tag('h3', 690, 50, '🗄️ Server', 'title');
    L.forEach(([n, c], i) => { s.bar('a' + i, 110, Y[i], 170, 46, n, c); s.bar('c' + i, 690, Y[i], 170, 46, n, c); });
    s.bar('r2', 400, 250, 170, 46, 'Internet', '#1d4ed8'); s.bar('r3', 400, 320, 170, 46, 'Net Access', '#0e7490');
    s.link('w1', [110, 380], [400, 380]); s.link('w2', [400, 380], [690, 380]);
    s.packet('p', 'GET /page', '#fbbf24');
    s.tag('e2e', 400, 110, '↔ Application + Transport: end-to-end only', 'good');
    s.tag('hop', 400, 410, 'Internet + Network Access: used at every hop', 'note');
  },
  steps: [
    { text: 'Your laptop and the server both have all <b>4 layers</b>. The router in the middle has only the <b>bottom two</b>: Internet and Network Access.',
      run(s) { ['h1', 'h3', 'a0', 'a1', 'a2', 'a3', 'c0', 'c1', 'c2', 'c3'].forEach(n => s.show(n)); s.show('h2'); s.show('r2'); s.show('r3'); } },
    { text: 'Your request goes <b>down</b> your laptop\'s stack: the app\'s message gets a TCP header to become a <b>segment</b>, then an IP header to become a <b>packet</b>, then a frame, then bits.',
      async run(s, a) { const lab = ['GET /page', 'TCP|GET', 'IP|TCP|GET', 'MAC|IP|TCP|GET'];
        s.at('p', [110, 110]); s.setText('p', lab[0]); s.show('p');
        for (let i = 1; i < 4; i++) { await s.move('p', [[110, 110 + (i - 1) * 70], [110, 110 + i * 70]], 600, a); s.setText('p', lab[i]); } } },
    { text: 'At the <b>router</b>, the packet goes up only to the <b>Internet layer</b>. The router reads the <b>destination IP</b>, picks the next hop, and sends it on. It does not open your HTTP data.',
      async run(s, a) { s.show('w1'); await s.move('p', [[110, 320], [110, 380], [400, 380], [400, 320]], 1500, a);
        s.setText('p', 'IP|TCP|GET'); await s.move('p', [[400, 320], [400, 250]], 600, a); s.hl('r2'); await s.wait(600, a); s.hl('r2', false);
        s.setText('p', 'MAC|IP|TCP|GET'); await s.move('p', [[400, 250], [400, 320]], 600, a); } },
    { text: 'At the server, the data goes all the way <b>up</b> to the Application layer. So <b>Application and Transport are end-to-end</b>, and <b>Internet and Network Access are used at every hop</b>.',
      async run(s, a) { s.show('w2'); await s.move('p', [[400, 320], [400, 380], [690, 380], [690, 320]], 1500, a);
        const lab = ['MAC|IP|TCP|GET', 'IP|TCP|GET', 'TCP|GET', 'GET /page'];
        for (let i = 1; i < 4; i++) { await s.move('p', [[690, 320 - (i - 1) * 70], [690, 320 - i * 70]], 600, a); s.setText('p', lab[i]); }
        s.show('e2e'); s.show('hop'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sort',
  title: 'Sort the protocols into their TCP/IP layers',
  build(s) {
    T4.forEach(([n, name, c]) => s.bar('L' + n, 560, 360 - (n - 1) * 90, 360, 70, '', c));
    T4.forEach(([n, name]) => s.tag('n' + n, 560, 360 - (n - 1) * 90 - 24, name, 'title'));
    const chips = [['HTTP', 4, '#fbbf24'], ['DNS', 4, '#fbbf24'], ['SMTP', 4, '#fbbf24'], ['DHCP', 4, '#fbbf24'],
      ['TCP', 3, '#a78bfa'], ['UDP', 3, '#a78bfa'], ['IP', 2, '#38bdf8'], ['ICMP', 2, '#38bdf8'], ['Ethernet', 1, '#5eead4'], ['Wi-Fi', 1, '#5eead4']];
    chips.forEach(([t, , c], i) => { s.packet('c' + i, t, c); });
    this.chips = chips;
  },
  steps: [
    { text: 'Here are the 4 TCP/IP layers, and a pile of protocols. Let us put each protocol where it belongs.',
      run(s) { [1, 2, 3, 4].forEach(n => { s.show('L' + n); s.show('n' + n); });
        SCENES[3].chips.forEach((_, i) => { s.at('c' + i, [90 + (i % 2) * 110, 60 + Math.floor(i / 2) * 70]); s.show('c' + i); }); } },
    { text: '<b>Application layer:</b> HTTP for the web, DNS for names, SMTP for email, DHCP for automatic IP addresses.',
      async run(s, a) { await Promise.all([0, 1, 2, 3].map((i, k) => s.move('c' + i, [s.p('c' + i), [430 + k * 85, 100]], 1000, a))); } },
    { text: '<b>Transport layer:</b> TCP and UDP.',
      async run(s, a) { await Promise.all([4, 5].map((i, k) => s.move('c' + i, [s.p('c' + i), [470 + k * 120, 190]], 1000, a))); } },
    { text: '<b>Internet layer:</b> IP, and ICMP, which the ping command uses.',
      async run(s, a) { await Promise.all([6, 7].map((i, k) => s.move('c' + i, [s.p('c' + i), [470 + k * 120, 280]], 1000, a))); } },
    { text: '<b>Network Access layer:</b> Ethernet and Wi-Fi. Now you can answer "which layer does this protocol belong to?" for the most common ones.',
      async run(s, a) { await Promise.all([8, 9].map((i, k) => s.move('c' + i, [s.p('c' + i), [470 + k * 130, 370]], 1000, a))); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'history',
  title: 'Why the Internet uses TCP/IP and not OSI',
  build(s) {
    s.link('tl', [60, 210], [740, 210]);
    s.tag('y1', 140, 210, '1970s', 'note'); s.tag('y2', 400, 210, '1 Jan 1983', 'note'); s.tag('y3', 640, 210, '1984', 'note');
    s.tag('e1', 270, 120, '🔧 TCP/IP designed for ARPANET (US defence research network)', 'plain');
    s.tag('e1b', 270, 145, 'by Vint Cerf and Bob Kahn', 'plain');
    s.tag('e2', 400, 290, '✅ ARPANET switches to TCP/IP: it is working', 'good');
    s.tag('e3', 640, 120, '📘 ISO publishes the OSI model', 'plain');
    s.tag('sum1', 400, 360, 'OSI: model first  ·  TCP/IP: protocols first', 'big');
    s.tag('sum2', 400, 400, 'TCP/IP won in practice; OSI stays as the teaching and troubleshooting reference', 'plain');
  },
  steps: [
    { text: 'In the <b>1970s</b>, Vint Cerf and Bob Kahn designed <b>TCP/IP</b> for <b>ARPANET</b>, a US defence research network that grew into the Internet.',
      run(s) { s.show('tl'); s.show('y1'); s.show('e1'); s.show('e1b'); } },
    { text: 'On <b>1 January 1983</b>, ARPANET switched to TCP/IP. It was running and proven in practice.',
      run(s) { s.show('y2'); s.show('e2'); } },
    { text: 'In <b>1984</b>, ISO published the <b>OSI model</b>. By then, TCP/IP was already working, simpler, and open for everyone.',
      run(s) { s.show('y3'); s.show('e3'); } },
    { text: 'So <b>OSI was designed model first</b>, while <b>TCP/IP\'s protocols came first</b> and the model was described from them. TCP/IP won in practice; OSI remains the teaching and troubleshooting reference.',
      run(s) { s.show('sum1'); s.show('sum2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tools',
  title: 'Developer tools for each TCP/IP layer',
  build(s) {
    T4.forEach(([n, name, c]) => s.bar('L' + n, 150, 360 - (n - 1) * 90, 240, 60, name, c));
    const cmd = { 4: ['$ curl https://api.example.com', 'Does the HTTP API answer correctly?'], 3: ['$ netstat -an', 'Which ports are open or connected?'],
      2: ['$ ping google.com  ·  tracert', 'Can I reach the host? Which routers on the way?'], 1: ['$ ipconfig  /  ip a', 'My IP, MAC address and gateway'] };
    Object.entries(cmd).forEach(([n, [c, d]]) => { const y = 360 - (n - 1) * 90; s.tag('k' + n, 540, y - 14, c, 'note'); s.tag('d' + n, 540, y + 16, d, 'plain'); });
  },
  steps: [
    { text: 'Engineers debug network problems with simple commands, and each one checks a different layer. At the bottom, <b>ipconfig</b> on Windows, or <b>ip a</b> on Linux, shows your IP address, MAC address and gateway.',
      run(s) { [1, 2, 3, 4].forEach(n => s.show('L' + n)); s.hl('L1'); s.show('k1'); s.show('d1'); } },
    { text: '<b>ping</b> tests the Internet layer: can I reach that host, and how long does it take? <b>tracert</b> shows every router on the way.',
      run(s) { s.hl('L1', false); s.hl('L2'); s.show('k2'); s.show('d2'); } },
    { text: '<b>netstat</b> shows the Transport layer: which ports are open and which connections exist.',
      run(s) { s.hl('L2', false); s.hl('L3'); s.show('k3'); s.show('d3'); } },
    { text: '<b>curl</b> tests the Application layer: does the HTTP API give the right answer? Your own code sits here too, while the operating system\'s TCP/IP stack handles the layers below.',
      run(s) { s.hl('L3', false); s.hl('L4'); s.show('k4'); s.show('d4'); } },
  ]
},

];
