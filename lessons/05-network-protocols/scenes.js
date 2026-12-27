/* Lesson 5: Network Protocols: animated scenes */
const S5 = { w: 70, h: 58, iconSize: 26 };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'http-format',
  title: 'A protocol in action: browser and server speak HTTP',
  build(s) {
    s.node('br', 110, 200, '🌐', 'Browser', { w: 90, h: 72, iconSize: 32 });
    s.node('sv', 690, 200, '🗄️', 'Web server', { w: 90, h: 72, iconSize: 32 });
    s.link('l', 'br', 'sv');
    s.tag('rules', 400, 70, '📘 Both follow the same rules: HTTP', 'note');
    s.packet('req', 'GET /index.html HTTP/1.1', '#fbbf24');
    s.packet('res', '200 OK + page', '#4ade80');
    s.packet('bad', 'gimme the page pls', '#f87171');
    s.packet('err', '400 Bad Request', '#f87171');
    s.tag('ok', 110, 300, '✅ Page shown', 'good');
    s.tag('no', 690, 300, '❓ Not in HTTP format', 'bad');
    s.tag('sum', 400, 385, 'Protocol = agreed rules for format, meaning and timing', 'big');
  },
  steps: [
    { text: 'A browser and a web server are made by different companies. To understand each other, both follow the same rules, called a <b>protocol</b>. For web pages, that protocol is <b>HTTP</b>.',
      run(s) { ['br', 'sv', 'l', 'rules'].forEach(n => s.show(n)); } },
    { text: 'The browser sends a request in the exact HTTP format: "GET index dot html". The server understands it and replies "200 OK" with the page.',
      async run(s, a) { s.at('req', 'br'); s.show('req'); await s.move('req', ['br', 'sv'], 1700, a); s.hide('req');
        s.at('res', 'sv'); s.show('res'); await s.move('res', ['sv', 'br'], 1700, a); s.hide('res'); s.show('ok'); } },
    { text: 'Now a message that breaks the format. The server cannot understand it and replies "400 Bad Request". Without following the protocol, communication fails.',
      async run(s, a) { s.hide('ok'); s.at('bad', 'br'); s.show('bad'); await s.move('bad', ['br', 'sv'], 1700, a); s.hide('bad'); s.show('no');
        s.at('err', 'sv'); s.show('err'); await s.move('err', ['sv', 'br'], 1500, a); } },
    { text: 'So a <b>protocol</b> is an agreed set of rules: the <b>format</b> of messages, what they <b>mean</b>, and <b>when</b> to send them.',
      run(s) { s.hide('err'); s.hide('no'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'elements',
  title: 'The 3 elements of a protocol: syntax, semantics, timing',
  build(s) {
    s.tag('h1', 90, 60, '1. SYNTAX', 'title');
    s.tag('f1', 290, 60, 'To: B', 'note'); s.tag('f2', 420, 60, 'From: A', 'note'); s.tag('f3', 560, 60, 'Data: "Hi"', 'note');
    s.tag('fmt', 430, 100, 'format and order of the fields', 'plain');
    s.tag('h2', 105, 170, '2. SEMANTICS', 'title');
    s.tag('c1', 300, 170, '200 → OK', 'good'); s.tag('c2', 450, 170, '404 → Not Found', 'bad'); s.tag('c3', 630, 170, '500 → Server error', 'bad');
    s.tag('mean', 450, 210, 'what each value means and what to do', 'plain');
    s.tag('h3', 85, 265, '3. TIMING', 'title');
    s.node('tx', 110, 340, '💻', 'Fast sender', { w: 64, h: 52, iconSize: 24 });
    s.node('rx', 690, 340, '📱', 'Slow receiver', { w: 64, h: 52, iconSize: 24 });
    s.link('tl', 'tx', 'rx');
    for (let i = 0; i < 6; i++) s.packet('d' + i, String(i + 1), '#38bdf8');
    s.tag('over', 600, 270, '💥 Too fast: data lost!', 'bad');
    s.packet('slow', '✋ slow down', '#fbbf24');
    s.tag('right', 600, 270, '✅ Right speed: nothing lost', 'good');
  },
  steps: [
    { text: '<b>Syntax</b> is the <b>format</b>: which fields come in which order. Here: first the destination, then the source, then the data.',
      async run(s, a) { s.show('h1'); for (const f of ['f1', 'f2', 'f3']) { s.show(f); await s.wait(300, a); } s.show('fmt'); } },
    { text: '<b>Semantics</b> is the <b>meaning</b> of each part and the action to take. For example, status code 200 means OK, 404 means not found, and 500 means a server error.',
      async run(s, a) { s.show('h2'); for (const c of ['c1', 'c2', 'c3']) { s.show(c); await s.wait(300, a); } s.show('mean'); } },
    { text: '<b>Timing</b> is <b>when</b> to send and <b>how fast</b>. Here a fast sender floods a slow receiver, and data is lost.',
      async run(s, a) { s.show('h3'); s.show('tx'); s.show('rx'); s.show('tl');
        await Promise.all([0, 1, 2, 3, 4, 5].map(i => { s.at('d' + i, 'tx'); s.show('d' + i); return s.wait(i * 120, a).then(() => s.move('d' + i, ['tx', [640 - i * 18, 340]], 800, a)); }));
        s.show('over'); } },
    { text: 'With proper timing rules, the receiver says "slow down", and the sender matches its speed. Nothing is lost. Remember: <b>syntax, semantics, timing</b>.',
      async run(s, a) { s.hide('over'); [0, 1, 2, 3, 4, 5].forEach(i => s.hide('d' + i));
        s.at('slow', 'rx'); s.show('slow'); await s.move('slow', ['rx', 'tx'], 1200, a); s.hide('slow');
        for (let i = 0; i < 3; i++) { s.at('d' + i, 'tx'); s.show('d' + i); await s.move('d' + i, ['tx', 'rx'], 900, a); s.hide('d' + i); }
        s.show('right'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stack',
  title: 'Protocols work in layers: the protocol stack',
  build(s) {
    const L = [['HTTP: what to ask for', 'HTTP: read the request'], ['TCP: reliable delivery', 'TCP: put data in order'], ['IP: addressing and routing', 'IP: check the address'], ['Wi-Fi / Ethernet: local link', 'Wi-Fi / Ethernet: receive']];
    s.tag('sT', 150, 30, 'SENDER', 'title'); s.tag('rT', 650, 30, 'RECEIVER', 'title');
    L.forEach(([a, b], i) => { s.area('L' + i, 150, 85 + i * 82, 250, 62, a, ''); s.area('R' + i, 650, 85 + i * 82, 250, 62, b, ''); });
    s.link('wire', [150, 380], [650, 380]);
    s.packet('p', 'GET', '#fbbf24');
    s.tag('sum', 400, 200, 'This layering = OSI & TCP/IP models (next lessons)', 'note');
  },
  steps: [
    { text: 'One protocol cannot do everything. So each protocol does <b>one job</b>, and they are <b>stacked in layers</b>. This is called a protocol stack.',
      async run(s, a) { s.show('sT'); for (let i = 0; i < 4; i++) { s.show('L' + i); await s.wait(250, a); } } },
    { text: 'The receiver has the same layers, in the same order.',
      async run(s, a) { s.show('rT'); for (let i = 0; i < 4; i++) { s.show('R' + i); await s.wait(200, a); } } },
    { text: 'Going <b>down</b> the stack, each protocol adds its own information: HTTP says what to ask for, TCP adds sequence numbers, IP adds addresses, and Wi-Fi prepares it for the local link.',
      async run(s, a) { const lab = ['GET', 'TCP | GET', 'IP | TCP | GET', 'WiFi | IP | TCP | GET'];
        s.at('p', [150, 100]); s.setText('p', lab[0]); s.show('p');
        for (let i = 1; i < 4; i++) { await s.move('p', [[150, 100 + (i - 1) * 82], [150, 100 + i * 82]], 800, a); s.setText('p', lab[i]); } } },
    { text: 'The data travels as a signal over Wi-Fi or a cable to the receiver.',
      async run(s, a) { s.show('wire'); await s.move('p', [[150, 346], [150, 380], [650, 380], [650, 346]], 1800, a); } },
    { text: 'Going <b>up</b>, each protocol reads and removes its own part, until the web server gets the original request. This layered idea is exactly what the <b>OSI</b> and <b>TCP/IP</b> models describe.',
      async run(s, a) { const lab = ['WiFi | IP | TCP | GET', 'IP | TCP | GET', 'TCP | GET', 'GET'];
        for (let i = 1; i < 4; i++) { await s.move('p', [[650, 346 - (i - 1) * 82], [650, 346 - i * 82]], 800, a); s.setText('p', lab[i]); }
        s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ports',
  title: 'Port numbers: which application gets the data',
  build(s) {
    s.node('client', 110, 210, '💻', 'Your laptop', S5);
    s.area('server', 570, 210, 340, 340, 'Server (one IP address)', '');
    const D = [['p22', 490, 120, '22 SSH'], ['p25', 650, 120, '25 SMTP'], ['p80', 490, 290, '80 HTTP'], ['p443', 650, 290, '443 HTTPS']];
    D.forEach(([id, x, y, lb]) => s.node(id, x, y, '🚪', lb, { w: 66, h: 56, iconSize: 26 }));
    s.link('net', 'client', [400, 210]);
    s.packet('a', 'to port 443', '#4ade80');
    s.packet('b', 'to port 22', '#a78bfa');
    s.packet('c', 'mail → 25', '#fbbf24');
    s.tag('sum', 330, 395, 'IP address = the building · Port number = the flat', 'big');
  },
  steps: [
    { text: 'One server runs many services at once. The <b>IP address</b> finds the <b>computer</b>. The <b>port number</b> finds the <b>application</b> on it, like a door number.',
      run(s) { ['client', 'server', 'p22', 'p25', 'p80', 'p443', 'net'].forEach(n => s.show(n)); } },
    { text: 'You open a secure website. Your browser sends the request to <b>port 443</b>, which is <b>HTTPS</b>.',
      async run(s, a) { s.at('a', 'client'); s.show('a'); await s.move('a', ['client', [400, 210], 'p443'], 1800, a); s.hl('p443'); } },
    { text: 'A developer logs into the server remotely. That uses <b>SSH</b> on <b>port 22</b>.',
      async run(s, a) { s.hl('p443', false); s.hide('a'); s.at('b', 'client'); s.show('b'); await s.move('b', ['client', [400, 210], 'p22'], 1800, a); s.hl('p22'); } },
    { text: 'An email arrives for this mail server. Mail servers deliver email on <b>port 25</b>, which is <b>SMTP</b>.',
      async run(s, a) { s.hl('p22', false); s.hide('b'); s.at('c', 'client'); s.show('c'); await s.move('c', ['client', [400, 210], 'p25'], 1800, a); s.hl('p25'); } },
    { text: 'Remember: the IP address is the building, and the port number is the flat. Plain web, <b>HTTP</b>, uses <b>port 80</b>.',
      run(s) { s.hl('p25', false); s.hide('c'); s.hl('p80'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'email',
  title: 'Email: SMTP sends, POP3 and IMAP receive',
  build(s) {
    s.node('you', 80, 200, '💻', 'You', S5);
    s.node('ms1', 290, 200, '🗄️', 'Your mail\nserver', S5);
    s.node('ms2', 510, 200, '🗄️', 'Friend\'s mail\nserver', S5);
    s.node('ph', 720, 110, '📱', 'Friend\'s phone', S5);
    s.node('lp', 720, 300, '💻', 'Friend\'s laptop', S5);
    s.link('e1', 'you', 'ms1'); s.link('e2', 'ms1', 'ms2'); s.link('e3', 'ms2', 'ph'); s.link('e4', 'ms2', 'lp');
    s.tag('smtp1', 185, 165, 'SMTP', 'note'); s.tag('smtp2', 400, 165, 'SMTP', 'note');
    s.packet('m', '✉️ mail', '#fbbf24');
    s.packet('m2', '✉️ mail', '#fbbf24');
    s.tag('copy', 510, 290, '✉️ stays on server', 'good');
    s.tag('pop', 400, 385, 'POP3: downloaded to ONE device (often removed from server)', 'note');
    s.tag('imap', 400, 385, 'IMAP: kept on server, synced to ALL devices (like Gmail)', 'good');
  },
  steps: [
    { text: 'You send an email. <b>SMTP</b> pushes it from your device to your mail server, and then from your mail server to your friend\'s mail server. <b>SMTP sends</b>.',
      async run(s, a) { ['you', 'ms1', 'ms2', 'e1', 'e2', 'smtp1', 'smtp2'].forEach(n => s.show(n));
        s.at('m', 'you'); s.show('m'); await s.move('m', ['you', 'ms1', 'ms2'], 2200, a); } },
    { text: 'To read it, your friend <b>receives</b> it. With <b>POP3</b>, the mail is <b>downloaded to one device</b>, and usually removed from the server.',
      async run(s, a) { ['ph', 'lp', 'e3', 'e4'].forEach(n => s.show(n)); await s.move('m', ['ms2', 'ph'], 1400, a); s.show('pop'); } },
    { text: 'With <b>IMAP</b>, the mail <b>stays on the server</b> and is <b>synced to every device</b>: phone, laptop and web. That is why your Gmail looks the same everywhere.',
      async run(s, a) { s.hide('pop'); s.at('m', 'ms2'); s.at('m2', 'ms2'); s.show('m2'); s.show('copy');
        await Promise.all([s.move('m', ['ms2', 'ph'], 1400, a), s.move('m2', ['ms2', 'lp'], 1400, a)]); s.show('imap'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tcp-udp',
  title: 'Connection-oriented (TCP) vs connectionless (UDP)',
  build(s) {
    s.tag('tT', 400, 30, 'TCP: connection-oriented (like a phone call)', 'title');
    s.node('a1', 110, 110, '💻', 'A', { w: 56, h: 46, iconSize: 22 }); s.node('b1', 690, 110, '🗄️', 'B', { w: 56, h: 46, iconSize: 22 });
    s.link('k1', 'a1', 'b1');
    s.tag('uT', 400, 240, 'UDP: connectionless (like posting letters)', 'title');
    s.node('a2', 110, 320, '💻', 'A', { w: 56, h: 46, iconSize: 22 }); s.node('b2', 690, 320, '🗄️', 'B', { w: 56, h: 46, iconSize: 22 });
    s.link('k2', 'a2', 'b2');
    s.packet('syn', 'SYN', '#fbbf24'); s.packet('synack', 'SYN-ACK', '#fbbf24'); s.packet('ack', 'ACK', '#fbbf24');
    s.tag('conn', 400, 70, '🤝 Connected', 'good');
    s.packet('t1', 'data 1', '#38bdf8'); s.packet('t1a', '✔ got 1', '#4ade80');
    s.packet('t2', 'data 2', '#38bdf8'); s.packet('t2a', '✔ got 2', '#4ade80');
    s.tag('lostT', 400, 150, '✖ data 2 lost → resent', 'bad');
    ['u1', 'u2', 'u3'].forEach((u, i) => s.packet(u, 'data ' + (i + 1), '#f472b6'));
    s.tag('lostU', 400, 360, '✖ data 2 lost: nobody resends', 'bad');
    s.tag('useT', 400, 190, 'Used by: web (HTTP/HTTPS), email, file transfer, SSH', 'good');
    s.tag('useU', 400, 400, 'Used by: DNS lookups, live video/voice calls, online games', 'note');
  },
  steps: [
    { text: '<b>TCP</b> is <b>connection-oriented</b>. Before sending data, it sets up a connection with a three-step handshake, like dialling and saying hello on a phone call.',
      async run(s, a) { ['tT', 'a1', 'b1', 'k1'].forEach(n => s.show(n));
        s.at('syn', 'a1'); s.show('syn'); await s.move('syn', ['a1', 'b1'], 1000, a); s.hide('syn');
        s.at('synack', 'b1'); s.show('synack'); await s.move('synack', ['b1', 'a1'], 1000, a); s.hide('synack');
        s.at('ack', 'a1'); s.show('ack'); await s.move('ack', ['a1', 'b1'], 1000, a); s.hide('ack'); s.show('conn'); } },
    { text: 'Every piece of data is <b>acknowledged</b>. If a piece is lost, TCP <b>sends it again</b>, and keeps everything in order. Reliable, but a little slower.',
      async run(s, a) {
        s.at('t1', 'a1'); s.show('t1'); await s.move('t1', ['a1', 'b1'], 1000, a); s.hide('t1');
        s.at('t1a', 'b1'); s.show('t1a'); await s.move('t1a', ['b1', 'a1'], 900, a); s.hide('t1a');
        s.at('t2', 'a1'); s.show('t2'); await s.move('t2', ['a1', [400, 110]], 600, a); s.hide('t2'); s.show('lostT');
        s.at('t2', 'a1'); s.show('t2'); await s.move('t2', ['a1', 'b1'], 1000, a); s.hide('t2');
        s.at('t2a', 'b1'); s.show('t2a'); await s.move('t2a', ['b1', 'a1'], 900, a); s.hide('t2a'); s.show('useT'); } },
    { text: '<b>UDP</b> is <b>connectionless</b>. No setup, no acknowledgements, no resending. It just sends, so it is <b>fast</b>, but some data can be lost.',
      async run(s, a) { ['uT', 'a2', 'b2', 'k2'].forEach(n => s.show(n));
        await Promise.all(['u1', 'u2', 'u3'].map((u, i) => { s.at(u, 'a2'); s.show(u);
          return s.wait(i * 250, a).then(() => s.move(u, ['a2', i === 1 ? [400, 320] : 'b2'], i === 1 ? 700 : 1300, a)).then(() => s.hide(u)); }));
        s.show('lostU'); } },
    { text: 'Use <b>TCP</b> when every byte matters: web pages, email, payments. Use <b>UDP</b> when speed matters more: live video calls, online games, and quick DNS lookups.',
      run(s) { s.show('useU'); } },
  ]
},

];
