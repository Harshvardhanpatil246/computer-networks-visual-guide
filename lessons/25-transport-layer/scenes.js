/* Lesson 25: Role of the transport layer: animated scenes
 * Port numbers on the phone (52000, 50100, 51200) are made-up examples of ephemeral ports (Lesson 15).
 * 203.0.113.x is a documentation range; 192.168.x.x is a private home range.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const SM2 = { w: 64, h: 48, iconSize: 24 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
const lightText = (s, id) => { s.items[id].g.querySelector('text').style.fill = '#e2e8f0'; };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why',
  title: 'IP brings the packet to the right computer. Which app gets it?',
  build(s) {
    s.node('srv', 70, 190, '🗄️', 'YouTube server', SM);
    s.node('r1', 215, 190, '📡', 'Router', SM2);
    s.node('r2', 360, 190, '📡', 'Router', SM2);
    s.area('ph', 645, 200, 270, 290, '📱 Your phone · IP 192.168.1.20', '');
    s.link('k1', 'srv', 'r1'); s.link('k2', 'r1', 'r2'); s.link('k3', 'r2', [510, 190]);
    const A = [['app1', '🌐', 'Browser', '52000'], ['app2', '💬', 'WhatsApp', '50100'], ['app3', '🎵', 'Spotify', '51200']];
    A.forEach(([id, ic, lb, p], i) => {
      const y = 100 + i * 92;
      s.node(id, 715, y, ic, lb, SM2);
      s.bar('d' + (i + 1), 585, y, 100, 30, '🚪 port ' + p, '#1d4ed8');
    });
    s.packet('pk', 'to 192.168.1.20', '#38bdf8');
    s.tag('ipok', 290, 110, '✔ IP: right computer', 'good');
    s.tag('q', 645, 375, '❓ IP header names the computer, not the app', 'bad');
    s.tag('pp', 645, 375, '✔ Port 52000 → the browser', 'good');
    s.tag('lv1', 230, 300, 'Hop-to-hop: data link layer (one link, MAC)', 'plain');
    s.tag('lv2', 230, 335, 'Host-to-host: network layer (IP address)', 'note');
    s.tag('lv3', 230, 370, 'Process-to-process: transport layer (port)', 'good');
  },
  steps: [
    { text: 'In Lesson 22, routers carried a packet across networks using its destination IP address. Here, a YouTube server sends some video data to your phone.',
      run(s) { showAll(s, ['srv', 'r1', 'r2', 'ph', 'k1', 'k2', 'k3', 'app1', 'app2', 'app3']); } },
    { text: 'The packet goes router by router. The network layer, IP, brings it to the <b>right computer</b>, your phone. This is called <b>host to host</b> delivery.',
      async run(s, a) { s.at('pk', 'srv'); s.show('pk'); await s.move('pk', ['srv', 'r1', 'r2', [505, 190]], 2000, a); s.show('ipok'); } },
    { text: 'But your phone runs many apps at the same time: a browser, WhatsApp and Spotify. The IP header only names the computer. So which app should get this data? IP cannot answer that.',
      run(s) { s.at('pk', [505, 190]); s.show('pk'); s.show('q'); } },
    { text: 'This is the job of the <b>transport layer</b>. A running program is called a <b>process</b>. The transport header carries <b>port numbers</b>, and each process uses its own port, like a flat number inside a building.',
      run(s) { s.hide('q'); showAll(s, ['d1', 'd2', 'd3']); } },
    { text: 'This segment says <b>destination port 52000</b>, so the phone hands it to the browser, and not to WhatsApp. Delivering data to the right process is called <b>process to process</b> delivery.',
      async run(s, a) { s.setText('pk', 'to port 52000'); s.at('pk', [505, 190]); s.show('pk'); await s.move('pk', [[505, 190], [530, 100], 'd1', 'app1'], 1600, a); s.hl('d1'); s.hl('app1'); s.show('pp'); } },
    { text: 'So there are three levels of delivery. The data link layer delivers over <b>one link</b>. The network layer delivers from <b>host to host</b>. The transport layer delivers from <b>process to process</b>.',
      run(s) { s.hide('pk'); showAll(s, ['lv1', 'lv2', 'lv3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'where',
  title: 'Layer 4 runs only in the two end computers: it is the end-to-end layer',
  build(s) {
    const L = [['Application (7-5)', '#334155'], ['Transport (4)', '#7c3aed'], ['Network (3)', '#1d4ed8'], ['Data link (2)', '#0f766e'], ['Physical (1)', '#475569']];
    [['A', 110], ['B', 690]].forEach(([h, x]) => L.forEach(([t, c], i) => s.bar(h + i, x, 95 + i * 45, 150, 36, t, c)));
    L.slice(2).forEach(([t, c], i) => s.bar('R' + (i + 2), 400, 185 + i * 45, 150, 36, t, c));
    s.tag('tA', 110, 50, '💻 Your laptop', 'title');
    s.tag('tB', 690, 50, '🗄️ Server', 'title');
    s.tag('tR', 400, 305, '📡 Router (only layers 1-3)', 'title');
    s.link('w1', [185, 275], [325, 275]); s.link('w2', [475, 275], [615, 275]);
    s.link('e2e', [185, 140], [615, 140], { dashed: true });
    s.tag('e2eT', 400, 140, 'Transport talks end-to-end', 'note');
    s.packet('pk', 'segment', '#a78bfa');
    s.tag('pdu', 400, 355, 'Data unit at layer 4: segment (TCP) · datagram (UDP)', 'good');
    s.tag('tcpip', 400, 392, 'TCP/IP model: transport layer (older DoD name: host-to-host)', 'plain');
  },
  steps: [
    { text: 'Where does the transport layer sit? It is <b>layer 4</b> of the OSI model, and the transport layer of the TCP/IP model. It sits between the application above and the network layer, IP, below.',
      run(s) { showAll(s, ['A0', 'A1', 'A2', 'A3', 'A4', 'B0', 'B1', 'B2', 'B3', 'B4', 'R2', 'R3', 'R4', 'tA', 'tB', 'tR', 'w1', 'w2']); s.hl('A1'); s.hl('B1'); } },
    { text: 'Your browser hands data down to layer 4. The transport layer adds its header, with the port numbers. Data plus this header is called a <b>segment</b>. Then IP and the lower layers wrap it, as in Lesson 8.',
      async run(s, a) { s.at('pk', 'A0'); s.show('pk'); await s.move('pk', ['A0', 'A1'], 900, a); await s.wait(400, a); await s.move('pk', ['A1', 'A4', [185, 275]], 1200, a); } },
    { text: 'Routers open the packet only up to <b>layer 3</b>. They read the destination IP address and pass the packet on. They do not run the transport layer.',
      async run(s, a) { s.at('pk', [185, 275]); s.show('pk'); await s.move('pk', [[185, 275], [325, 275], 'R4', 'R2'], 1500, a); s.hl('R2'); await s.wait(400, a); await s.move('pk', ['R2', 'R4', [475, 275], [615, 275]], 1500, a); s.hl('R2', false); } },
    { text: 'Only the server\'s transport layer opens the segment and reads the ports. So layer 4 works <b>end to end</b>, from one end computer to the other. That is why it is called the <b>end to end layer</b>.',
      async run(s, a) { s.at('pk', [615, 275]); s.show('pk'); await s.move('pk', [[615, 275], 'B4', 'B1'], 1400, a); s.show('e2e'); s.show('e2eT'); } },
    { text: 'Two names to remember. With TCP, the data unit is called a <b>segment</b>. With UDP, it is called a <b>datagram</b>. In the TCP/IP model this layer is the transport layer, and an older model, from the US Department of Defense, calls it host to host.',
      run(s) { s.hide('pk'); showAll(s, ['pdu', 'tcpip']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mux',
  title: 'Multiplexing and demultiplexing: many apps share one link, ports sort them out',
  build(s) {
    s.area('ph', 150, 195, 280, 300, '📱 Your phone · one IP address', '');
    const A = [['a1', '🌐', 'Browser', '52000', '#38bdf8'], ['a2', '💬', 'WhatsApp', '50100', '#4ade80'], ['a3', '🎵', 'Spotify', '51200', '#fbbf24']];
    A.forEach(([id, ic, lb, p], i) => {
      const y = 95 + i * 90;
      s.node(id, 60, y, ic, lb, SM2);
      s.bar('p' + (i + 1), 160, y, 92, 30, ':' + p, '#1d4ed8');
    });
    s.bar('tl', 245, 207, 28, 236, '', '#7c3aed');
    s.tag('tlT', 150, 368, 'Transport layer adds / reads ports', 'note');
    s.node('net', 590, 180, '☁️', '', SM2);
    s.link('wire', [259, 180], 'net');
    const V = [['sy', '▶️', 'YouTube :443'], ['sw', '💬', 'WhatsApp :443'], ['ss', '🎵', 'Spotify :443']];
    V.forEach(([id, ic, lb], i) => { s.node(id, 715, 80 + i * 100, ic, lb, SM2); s.link('l' + id, 'net', id); });
    s.tag('one', 470, 150, 'One Wi-Fi link', 'plain');
    A.forEach(([, , , p, c], i) => {
      s.packet('o' + (i + 1), p + '→443', c);
      s.packet('i' + (i + 1), '443→' + p, c);
    });
    s.tag('sum1', 540, 360, 'Multiplexing: many apps → one link (sender)', 'good');
    s.tag('sum2', 540, 395, 'Demultiplexing: one link → the right app, by port (receiver)', 'good');
  },
  steps: [
    { text: 'Your phone runs three apps at once. Each one has its own <b>port number</b>, as we saw in Lesson 15. But the phone has only <b>one</b> Wi-Fi link and <b>one</b> IP address.',
      run(s) { showAll(s, ['ph', 'a1', 'a2', 'a3', 'p1', 'p2', 'p3', 'tl', 'tlT', 'net', 'wire', 'sy', 'sw', 'ss', 'lsy', 'lsw', 'lss', 'one']); } },
    { text: '<b>Multiplexing</b>, at the sender: the transport layer collects data from all the apps, adds a header with the <b>source and destination ports</b> to each piece, and sends them all down the same link.',
      async run(s, a) {
        const go = (k, srv) => { const y = 95 + (k - 1) * 90; s.at('o' + k, 'a' + k); s.show('o' + k);
          return s.move('o' + k, ['a' + k, 'p' + k, [245, y], [259, 180], 'net', srv], 2200, a).then(() => { s.hide('o' + k); s.hl(srv); }); };
        await Promise.all([go(1, 'sy'), s.wait(450, a).then(() => go(2, 'sw')), s.wait(900, a).then(() => go(3, 'ss'))]); } },
    { text: 'The replies come back from the three servers, all mixed together on the same link. Each one carries a <b>destination port</b> in its transport header.',
      async run(s, a) { hideAll(s, ['o1', 'o2', 'o3']); ['sy', 'sw', 'ss'].forEach(n => s.hl(n, false));
        const back = (k, srv) => { s.at('i' + k, srv); s.show('i' + k); return s.move('i' + k, [srv, 'net', [330, 140 + (k - 1) * 40]], 1800, a); };
        await Promise.all([back(2, 'sw'), s.wait(400, a).then(() => back(1, 'sy')), s.wait(800, a).then(() => back(3, 'ss'))]); } },
    { text: '<b>Demultiplexing</b>, at the receiver: the transport layer reads each segment\'s destination port and hands it to the matching app. Port 52000 goes to the browser, 50100 to WhatsApp, 51200 to Spotify.',
      async run(s, a) {
        const sort = k => { const y = 95 + (k - 1) * 90; s.at('i' + k, [330, 140 + (k - 1) * 40]); s.show('i' + k);
          return s.move('i' + k, [[330, 140 + (k - 1) * 40], [245, y], 'p' + k, 'a' + k], 1500, a).then(() => { s.hide('i' + k); s.hl('p' + k); s.hl('a' + k); }); };
        await Promise.all([sort(1), s.wait(400, a).then(() => sort(2)), s.wait(800, a).then(() => sort(3))]); } },
    { text: 'So multiplexing means many apps share one link, at the sender. Demultiplexing means each arriving segment reaches the right app, using its port, at the receiver. TCP picks the socket using all four values, the 4-tuple from Lesson 15.',
      run(s) { hideAll(s, ['i1', 'i2', 'i3']); showAll(s, ['sum1', 'sum2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'segment',
  title: 'Segmentation and reassembly: cut into numbered pieces, put back in order',
  build(s) {
    s.area('tx', 120, 240, 200, 250, "Sender's transport", '');
    s.area('rx', 680, 240, 200, 250, "Receiver's transport", '');
    s.area('net', 400, 220, 200, 170, 'Internet (many paths)', '');
    s.tag('file', 120, 75, '📄 photo.jpg (big)', 'big');
    s.tag('cut', 120, 75, '✂ cut into 4 segments', 'note');
    const C = ['#38bdf8', '#a78bfa', '#4ade80', '#fbbf24'];
    for (let k = 1; k <= 4; k++) {
      s.packet('s' + k, 'seg ' + k, C[k - 1]);
      s.bar('slot' + k, 680, 115 + k * 40, 120, 30, '', '#1e293b');
    }
    s.tag('hdr', 400, 395, 'Each segment = header (ports + sequence number) + a piece of data', 'note');
    s.tag('ooo', 400, 85, '⚠ Arrived as 1, 3, 2, 4', 'bad');
    s.tag('ord', 400, 85, '✔ Sorted by sequence number: 1, 2, 3, 4', 'good');
    s.tag('done', 680, 75, '📄 photo.jpg, complete ✔', 'good');
    s.tag('udp', 400, 395, 'UDP: no sequence numbers, no reordering (Lesson 27)', 'plain');
  },
  steps: [
    { text: 'An app wants to send a big photo. The network carries data in packets of limited size, so the whole photo cannot go as one piece.',
      run(s) { showAll(s, ['tx', 'rx', 'net', 'file', 'slot1', 'slot2', 'slot3', 'slot4']); } },
    { text: '<b>Segmentation</b>: the sender\'s transport layer cuts the data into pieces. Each piece gets a header with the port numbers and a <b>sequence number</b>, which says which piece it is.',
      async run(s, a) { s.hide('file'); s.show('hdr'); s.show('cut');
        for (let k = 1; k <= 4; k++) { s.at('s' + k, [120, 75]); s.show('s' + k); await s.move('s' + k, [[120, 75], [120, 115 + k * 40]], 450, a); } } },
    { text: 'The segments travel separately and can take different paths. Here, segment 3 overtakes segment 2, so they arrive <b>out of order</b>.',
      async run(s, a) {
        const dest = { 1: 1, 3: 2, 2: 3, 4: 4 };          // arrival order → slot
        const ms = { 1: 1500, 2: 2600, 3: 1700, 4: 3000 };
        const lane = { 1: 175, 2: 260, 3: 200, 4: 240 };
        await Promise.all([1, 2, 3, 4].map(k => s.wait((k - 1) * 250, a).then(() => {
          s.at('s' + k, [120, 115 + k * 40]);
          return s.move('s' + k, [[120, 115 + k * 40], [330, lane[k]], [470, lane[k]], [680, 115 + dest[k] * 40]], ms[k], a); })));
        s.show('ooo'); } },
    { text: '<b>Reassembly</b>: the receiver\'s transport layer looks at the sequence numbers and puts the segments back in order: 1, 2, 3, 4.',
      async run(s, a) { s.hide('ooo'); s.at('s2', [680, 235]); s.at('s3', [680, 195]);
        await Promise.all([s.move('s3', [[680, 195], [760, 195], [760, 235], [680, 235]], 1200, a), s.move('s2', [[680, 235], [600, 235], [600, 195], [680, 195]], 1200, a)]);
        s.show('ord'); } },
    { text: 'Only then does it join the pieces and hand the <b>complete photo</b> to the app. The app never sees the pieces. TCP works like this.',
      async run(s, a) { s.hide('ord'); for (let k = 1; k <= 4; k++) { s.at('s' + k, [680, 115 + k * 40]); s.hl('slot' + k); }
        await s.wait(500, a); s.show('done'); s.hl('done'); } },
    { text: 'UDP is simpler. It does not number or reorder anything. Each app message goes as one <b>datagram</b>, and the app gets datagrams in whatever order they arrive. More on this in Lesson 27.',
      run(s) { s.hide('hdr'); s.show('udp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'problems',
  title: 'IP is best effort: what can go wrong, and which transport service fixes it',
  build(s) {
    s.node('A', 70, 85, '💻', 'Sender', SM2);
    s.node('B', 730, 85, '💻', 'Receiver', SM2);
    s.link('k', 'A', 'B');
    s.tag('ip', 400, 40, 'IP: best effort, no promises', 'note');
    s.tag('x', 400, 120, '✖ lost', 'bad');
    s.tag('cp', 650, 125, 'a copy!', 'bad');
    s.packet('pa', '2', '#38bdf8');
    s.packet('pb', '3', '#a78bfa');
    s.packet('pc', '3', '#a78bfa');
    s.packet('pd', '4', '#4ade80');
    s.packet('pe', '5', '#fbbf24');
    s.packet('pf', '6 ⚡', '#f87171');
    s.bar('th', 400, 170, 720, 28, '', '#312e81');
    s.tag('h0', 225, 170, 'What can go wrong with IP alone', 'title');
    s.tag('h1', 575, 170, 'Transport service that fixes it', 'title');
    const R = [
      ['📦 A packet is lost', 'Acks + resend → reliable delivery'],
      ['📦📦 Same packet arrives twice', 'Sequence numbers → drop the copy'],
      ['🔀 Packets arrive out of order', 'Sequence numbers → put back in order'],
      ['⚡ Bits damaged on the way', 'Checksum → detect, discard (Lesson 19)'],
      ['🐢 Sender too fast for receiver', 'Flow control (Lesson 20)'],
      ['🚦 Network is overloaded', 'Congestion control (Lesson 28)'],
    ];
    R.forEach(([p, f], k) => {
      const y = 205 + k * 35;
      s.bar('r' + k, 400, y, 720, 30, '', '#1e293b');
      s.tag('p' + k, 225, y, p, 'plain'); lightText(s, 'p' + k);
      s.tag('f' + k, 575, y, f, 'plain'); s.items['f' + k].g.querySelector('text').style.fill = '#86efac';
    });
  },
  steps: [
    { text: 'IP is a <b>best effort</b> service. It tries to deliver every packet, but it promises nothing. Its own standard says it does not provide reliable communication.',
      run(s) { showAll(s, ['A', 'B', 'k', 'ip', 'th', 'h0', 'h1']); } },
    { text: 'Problem one: a packet can be <b>lost</b>, for example when a busy router\'s queue is full. The fix: the receiver sends back <b>acknowledgements</b>, and the sender <b>resends</b> what is missing. This gives reliable delivery.',
      async run(s, a) { s.at('pa', 'A'); s.show('pa'); await s.move('pa', ['A', [400, 85]], 1100, a); s.hide('pa'); s.show('x'); showAll(s, ['r0', 'p0']); await s.wait(600, a); s.show('f0'); } },
    { text: 'Problem two: the same packet can arrive <b>twice</b>. The fix: <b>sequence numbers</b>. The receiver sees it already has number 3, and drops the copy.',
      async run(s, a) { s.hide('x'); s.at('pb', 'A'); s.at('pc', 'A'); s.show('pb'); s.show('pc');
        await Promise.all([s.move('pb', ['A', [690, 85]], 1300, a), s.wait(300, a).then(() => s.move('pc', ['A', [650, 85]], 1300, a))]);
        s.show('cp'); showAll(s, ['r1', 'p1']); await s.wait(600, a); s.show('f1'); } },
    { text: 'Problem three: packets can arrive <b>out of order</b>, because they may take different paths. Here, 5 arrives before 4. The same sequence numbers let the receiver put them back in order.',
      async run(s, a) { hideAll(s, ['pb', 'pc', 'cp']); s.at('pd', 'A'); s.at('pe', 'A'); s.show('pd'); s.show('pe');
        await Promise.all([s.move('pd', ['A', [690, 85]], 2000, a), s.wait(200, a).then(() => s.move('pe', ['A', [650, 85]], 900, a))]);
        showAll(s, ['r2', 'p2']); await s.wait(600, a); s.show('f2'); } },
    { text: 'Problem four: some bits can get <b>damaged</b> on the way. The fix: a <b>checksum</b>, from Lesson 19. The receiver recalculates it, and if it does not match, the segment is thrown away.',
      async run(s, a) { hideAll(s, ['pd', 'pe']); s.at('pf', 'A'); s.show('pf'); await s.move('pf', ['A', [690, 85]], 1300, a); showAll(s, ['r3', 'p3']); await s.wait(600, a); s.show('f3'); } },
    { text: 'Two more problems are about speed. A fast sender can flood a slow receiver: <b>flow control</b> fixes that, as in Lesson 20. Too much traffic can overload the network itself: <b>congestion control</b> fixes that, in Lesson 28.',
      run(s) { s.hide('pf'); showAll(s, ['r4', 'p4', 'f4', 'r5', 'p5', 'f5']); } },
    { text: 'These are the services a transport protocol <b>may</b> add on top of IP. TCP adds all of them. UDP adds only ports and a checksum, and leaves the rest to the app. Next, let us compare these two choices.',
      run(s) { s.hl('th'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'services',
  title: 'Two main choices at layer 4: TCP (connection-oriented) and UDP (connectionless)',
  build(s) {
    s.area('tcp', 215, 195, 360, 310, 'TCP · connection-oriented', '');
    s.area('udp', 590, 195, 360, 310, 'UDP · connectionless', '');
    const T = ['✔ Ports (multiplexing)', '✔ Checksum (error detection)', '✔ Sets up a connection first', '✔ Reliable delivery (acks, resend)', '✔ In-order delivery', '✔ Flow + congestion control'];
    const U = ['✔ Ports (multiplexing)', '✔ Checksum (error detection)', '✖ No connection set-up', '✖ No delivery guarantee', '✖ No ordering', '✖ No flow / congestion control'];
    T.forEach((t, k) => { s.tag('t' + k, 215, 92 + k * 35, t, k < 2 ? 'note' : 'good'); });
    U.forEach((t, k) => { s.tag('u' + k, 590, 92 + k * 35, t, k < 2 ? 'note' : 'bad'); });
    s.tag('tA', 215, 320, '📞 Like a phone call: connect, talk, hang up', 'plain');
    s.tag('uA', 590, 320, '✉️ Like sending SMS: just send', 'plain');
    s.tag('next', 400, 385, 'How TCP connects → Lesson 26 · full TCP vs UDP → Lesson 27', 'big');
    s.tag('quic', 400, 385, '🟢 QUIC (used by HTTP/3) runs on top of UDP and adds its own reliability', 'note');
  },
  steps: [
    { text: 'The internet has two main transport protocols. Each one picks a different set of services from that list.',
      run(s) { showAll(s, ['tcp', 'udp']); } },
    { text: 'Both give the basics: <b>port numbers</b>, for multiplexing, and a <b>checksum</b>, to detect damaged data. Getting data to the right process is the one job <b>every</b> transport protocol must do.',
      run(s) { showAll(s, ['t0', 't1', 'u0', 'u1']); } },
    { text: '<b>TCP</b>, the Transmission Control Protocol, is <b>connection-oriented</b>. Like a phone call, it first sets up a connection, then gives reliable, in-order delivery, with flow and congestion control.',
      run(s) { showAll(s, ['t2', 't3', 't4', 't5', 'tA']); } },
    { text: '<b>UDP</b>, the User Datagram Protocol, is <b>connectionless</b>. Like sending an SMS, it just sends each message, with no set-up and no guarantees. So it has less overhead and less delay.',
      run(s) { showAll(s, ['u2', 'u3', 'u4', 'u5', 'uA']); } },
    { text: 'The app chooses. Web pages, files and email need every byte, so they use TCP. Live calls and games care more about speed, so they often use UDP. How TCP sets up its connection is Lesson 26, and the full comparison is Lesson 27.',
      run(s) { s.hide('quic'); s.show('next'); } },
    { text: 'One modern example: <b>QUIC</b>, used by HTTP version 3, runs on top of UDP and builds its own reliability and encryption. So UDP can also be the base for new protocols.',
      run(s) { s.hide('next'); s.show('quic'); } },
  ]
},

];
