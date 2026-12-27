/* Lesson 27: UDP and TCP vs UDP: animated scenes
 * Facts used: RFC 768 (UDP header: 4 fields of 16 bits, Length includes the header, minimum 8;
 * all-zero checksum = no checksum), RFC 8200 s8.1 (UDP checksum mandatory over IPv6),
 * RFC 9293 (TCP header 20 bytes without options; Data Offset counts 32-bit words, so max 60),
 * RFC 9000 (QUIC runs over UDP, integrates TLS), RFC 9114 (HTTP/3 = HTTP over QUIC),
 * RFC 3550 (real-time audio/video usually runs over UDP).
 * 8.8.8.8 is a well-known public DNS server; other addresses are illustrative.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }
function fillBar(s, id, c) { s.items[id].g.querySelector('rect').style.fill = c; }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'udp',
  title: 'UDP: put the message in a datagram and send it. No handshake, no ACK',
  build(s) {
    s.node('pc', 110, 205, '💻', 'Your laptop\n(app on port 51000)', SM);
    s.node('dns', 690, 205, '🗄️', 'DNS server 8.8.8.8\n(UDP port 53)', SM);
    s.link('ln', 'pc', 'dns', { dashed: true });
    s.tag('t0', 400, 45, 'UDP = User Datagram Protocol (transport layer, like TCP)', 'title');
    s.packet('q', 'UDP datagram: where is google.com?', '#38bdf8');
    s.packet('r', 'UDP datagram: here is the IP', '#4ade80');
    s.tag('nohs', 400, 110, 'No handshake: the first packet already carries the data', 'note');
    s.tag('addr', 400, 285, 'Every datagram carries its own ports: from 51000 to 53', 'plain');
    s.tag('noack', 400, 320, 'No ACK · no connection to open or close · no state kept', 'good');
    s.tag('lost', 400, 355, 'Lost? UDP does not notice. The DNS app waits and asks again.', 'bad');
    s.tag('big', 400, 395, 'UDP = send and forget', 'big');
  },
  steps: [
    { text: '<b>UDP</b> stands for <b>User Datagram Protocol</b>. Like TCP, it works at the <b>transport layer</b>, and uses port numbers to reach the right app, as we saw in Lesson 15. One UDP message is called a <b>datagram</b>.',
      run(s) { showAll(s, ['pc', 'dns', 'ln', 't0']); } },
    { text: 'Your laptop wants the IP address of google.com, so it asks a <b>DNS</b> server. With UDP there is <b>no connection set up first</b>. The question goes into one datagram and leaves <b>immediately</b>.',
      async run(s, a) { s.show('nohs'); await fly(s, 'q', 'pc', 'dns', 1600, a); s.hl('dns'); } },
    { text: 'The server puts the answer into its own datagram and sends it straight back. One small question, one small answer. That is the whole conversation.',
      async run(s, a) { s.hl('dns', false); await fly(s, 'r', 'dns', 'pc', 1600, a); s.hl('pc'); } },
    { text: 'Notice what did <b>not</b> happen. No acknowledgement was sent. No connection was opened or closed, and neither side keeps any connection state. Each datagram stands alone and carries its own ports.',
      run(s) { s.hl('pc', false); s.show('addr'); s.show('noack'); } },
    { text: 'And if a datagram is lost on the way? UDP itself does not notice and does not resend. Here the DNS app simply waits a moment and asks again. So UDP is often called <b>send and forget</b>.',
      run(s) { s.show('lost'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'race',
  title: 'Side-by-side: TCP sets up a connection first, UDP sends at once',
  build(s) {
    s.area('ta', 400, 112, 760, 150, 'TCP lane', '');
    s.area('ua', 400, 300, 760, 150, 'UDP lane', '');
    s.node('tc', 85, 112, '💻', '', SM); s.node('ts', 715, 112, '🗄️', '', SM);
    s.node('uc', 85, 300, '💻', '', SM); s.node('us', 715, 300, '🗄️', '', SM);
    s.packet('syn', 'SYN', '#fbbf24'); s.packet('sa', 'SYN-ACK', '#fbbf24'); s.packet('ack', 'ACK', '#fbbf24');
    s.packet('td', 'Data', '#38bdf8');
    s.packet('u1', 'Data 1', '#4ade80'); s.packet('u2', 'Data 2', '#4ade80'); s.packet('u3', 'Data 3', '#4ade80');
    s.tag('tn', 400, 80, 'Handshake first (Lesson 26)', 'note');
    s.tag('un', 400, 268, 'No handshake: data leaves at once', 'good');
    s.tag('tc1', 400, 160, '', 'plain');
    s.tag('uc1', 400, 348, '', 'plain');
    s.tag('big', 400, 400, 'UDP: lower delay and less overhead', 'big');
  },
  steps: [
    { text: 'Two apps on two lanes send the same small request. The top lane uses <b>TCP</b>. The bottom lane uses <b>UDP</b>. Watch which one gets data to the server first.',
      run(s) { showAll(s, ['ta', 'ua', 'tc', 'ts', 'uc', 'us']); } },
    { text: 'TCP must first set up a connection with the <b>three-way handshake</b>: SYN, then SYN-ACK. Lesson 26 explains it. Meanwhile, UDP has already sent its first datagram.',
      async run(s, a) { s.show('tn'); s.show('un');
        await Promise.all([
          (async () => { await fly(s, 'syn', 'tc', 'ts', 1300, a); await fly(s, 'sa', 'ts', 'tc', 1300, a); })(),
          (async () => { await fly(s, 'u1', 'uc', 'us', 1300, a); await fly(s, 'u2', 'uc', 'us', 1300, a); })(),
        ]);
        s.setText('uc1', 'UDP: 2 datagrams already delivered'); s.show('uc1'); } },
    { text: 'TCP sends the final ACK, and only now can its data start. One full round trip has passed before any data left. UDP has finished sending.',
      async run(s, a) {
        await Promise.all([
          (async () => { await fly(s, 'ack', 'tc', 'ts', 1300, a); await fly(s, 'td', 'tc', 'ts', 1300, a); })(),
          fly(s, 'u3', 'uc', 'us', 1300, a),
        ]);
        s.setText('tc1', 'TCP: 1 round trip of setup before data'); s.show('tc1');
        s.setText('uc1', 'UDP: all 3 datagrams delivered, 0 setup'); } },
    { text: 'That is why UDP is called fast. It has no handshake, no waiting for acknowledgements, and a smaller header. The wire is not faster. UDP simply does less work, so there is <b>less delay</b> and <b>less overhead</b>.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'loss',
  title: 'A datagram is lost: TCP resends it and keeps order, UDP simply moves on',
  build(s) {
    s.area('ta', 400, 112, 760, 150, 'TCP lane', '');
    s.area('ua', 400, 300, 760, 150, 'UDP lane', '');
    s.node('tc', 85, 112, '💻', '', SM); s.node('ts', 715, 112, '🗄️', '', SM);
    s.node('uc', 85, 300, '💻', '', SM); s.node('us', 715, 300, '🗄️', '', SM);
    ['1', '2', '3'].forEach(n => { s.packet('t' + n, 'Seg ' + n, '#38bdf8'); s.packet('u' + n, 'Datagram ' + n, '#4ade80'); });
    s.packet('t2b', 'Seg 2 (resent)', '#38bdf8');
    s.tag('tx', 400, 80, '✖ lost', 'bad'); s.tag('ux', 400, 268, '✖ lost', 'bad');
    s.tag('tapp', 400, 145, '', 'plain');
    s.tag('uapp', 400, 333, '', 'plain');
    s.tag('tok', 400, 172, '', 'good');
    s.tag('uok', 400, 360, '', 'note');
    s.tag('big', 400, 400, 'UDP: no ACK, no resend, no ordering', 'big');
  },
  steps: [
    { text: 'Both lanes send three pieces of data, and in both lanes the <b>second piece is lost</b> on the way.',
      async run(s, a) { showAll(s, ['ta', 'ua', 'tc', 'ts', 'uc', 'us']);
        await Promise.all([
          (async () => { await fly(s, 't1', 'tc', 'ts', 1100, a); await fly(s, 't2', 'tc', [400, 112], 600, a); s.show('tx'); await fly(s, 't3', 'tc', 'ts', 1100, a); })(),
          (async () => { await fly(s, 'u1', 'uc', 'us', 1100, a); await fly(s, 'u2', 'uc', [400, 300], 600, a); s.show('ux'); await fly(s, 'u3', 'uc', 'us', 1100, a); })(),
        ]); } },
    { text: 'TCP numbers every byte, so the receiver sees the gap. It keeps segment 3 waiting, because TCP must deliver data <b>in order</b>. No acknowledgement arrives for segment 2, so the sender\'s timer runs out.',
      run(s) { s.setText('tapp', 'App has: 1 · (3 is held, waiting for 2)'); s.show('tapp'); s.hl('ts'); } },
    { text: 'The TCP sender <b>resends</b> segment 2. Now the receiver hands 1, 2 and 3 to the app, complete and in order. Reliable, but the app waited for the resend.',
      async run(s, a) { s.hide('tx'); await fly(s, 't2b', 'tc', 'ts', 1400, a); s.hl('ts', false);
        s.setText('tapp', 'App has: 1, 2, 3'); s.setText('tok', '✔ Resent and in order, after a delay'); s.show('tok'); } },
    { text: 'UDP has no sequence numbers and no acknowledgements. The receiver does not know anything is missing. The app gets datagrams 1 and 3 <b>at once</b>, and datagram 2 is simply gone.',
      run(s) { s.setText('uapp', 'App has: 1, 3 (2 is gone, nobody resends)'); s.show('uapp'); s.hl('us'); } },
    { text: 'UDP also does not reorder. If datagrams take different paths, they can arrive out of order, or even twice. The app must cope. In return, nothing ever waits, and that suits live data.',
      run(s) { s.hl('us', false); s.setText('uok', 'Lost, late or duplicate datagrams: the app decides'); s.show('uok'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'header',
  title: 'The 8-byte UDP header next to the TCP header, drawn to the same scale',
  build(s) {
    /* scale: one row = 32 bits = 4 bytes = 280 px wide, 34 px tall */
    s.tag('uT', 180, 45, 'UDP header: 8 bytes', 'title');
    s.tag('tT', 610, 45, 'TCP header: 20 to 60 bytes', 'title');
    const U = [['u1', 110, 90, 'Source port'], ['u2', 250, 90, 'Destination port'], ['u3', 110, 126, 'Length'], ['u4', 250, 126, 'Checksum']];
    U.forEach(([id, x, y, l]) => s.bar(id, x, y, 136, 32, l, '#15803d'));
    const T = [['v1', 540, 90, 136, 'Source port'], ['v2', 680, 90, 136, 'Destination port'], ['v3', 610, 126, 276, 'Sequence number'],
      ['v4', 610, 162, 276, 'Acknowledgment number'], ['v5', 540, 198, 136, 'Offset, flags'], ['v6', 680, 198, 136, 'Window'],
      ['v7', 540, 234, 136, 'Checksum'], ['v8', 680, 234, 136, 'Urgent pointer']];
    T.forEach(([id, x, y, w, l]) => s.bar(id, x, y, w, 32, l, '#1d4ed8'));
    s.bar('v9', 610, 278, 276, 46, 'Options: 0 to 40 bytes', '#334155');
    s.tag('ruler', 180, 162, '◀ 32 bits = 4 bytes per row ▶', 'plain');
    s.tag('u16', 180, 198, '4 fields × 16 bits = 8 bytes', 'good');
    s.tag('len', 180, 240, 'Length = header + data (at least 8)', 'plain');
    s.tag('ck', 180, 268, 'Checksum: optional in IPv4, required in IPv6', 'plain');
    s.tag('t20', 610, 322, '20 bytes minimum, up to 60 with options', 'note');
    s.tag('miss', 400, 362, 'UDP has no sequence number, no ACK number, no window', 'bad');
    s.tag('big', 400, 398, 'So: no ordering, no resend, no flow control', 'big');
  },
  steps: [
    { text: 'Every UDP datagram starts with a tiny <b>header</b>: just <b>4 fields</b>, each 16 bits, which is 2 bytes. So the UDP header is always <b>8 bytes</b>. Each row here is 4 bytes wide.',
      run(s) { showAll(s, ['uT', 'u1', 'u2', 'u3', 'u4', 'ruler', 'u16']); } },
    { text: 'The first two fields are the <b>source port</b> and the <b>destination port</b>. They take the data to the right app, as we saw in Lesson 15. Delivering to the right app by port is the multiplexing job of Lesson 25.',
      run(s) { s.hl('u1'); s.hl('u2'); } },
    { text: '<b>Length</b> is the size of the whole datagram, header plus data, so it is at least 8. <b>Checksum</b> detects errors. If the check fails, the datagram is dropped, not repaired. In IPv4 the checksum is optional. In IPv6 it is required.',
      run(s) { s.hl('u1', false); s.hl('u2', false); s.hl('u3'); s.hl('u4'); s.show('len'); s.show('ck'); } },
    { text: 'Now the <b>TCP header</b>, at the same scale. It is at least <b>20 bytes</b>, and up to <b>60 bytes</b> with options. It needs room for sequence and acknowledgement numbers, flags and a window, which Lesson 26 explains.',
      run(s) { s.hl('u3', false); s.hl('u4', false); showAll(s, ['tT', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 't20']); } },
    { text: 'The missing fields tell the story. UDP has no sequence number, no acknowledgement number and no window. So it cannot order data, resend lost data, or control the flow. Less work means less overhead.',
      run(s) { s.hl('v3'); s.hl('v4'); s.hl('v6'); s.show('miss'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'videocall',
  title: 'A live video call: a lost frame is skipped, the call stays live',
  build(s) {
    s.node('cam', 95, 170, '📹', 'Friend\'s phone', SM);
    s.node('scr', 705, 170, '📱', 'Your screen', SM);
    s.link('ln', 'cam', 'scr', { dashed: true });
    for (let i = 1; i <= 6; i++) s.packet('f' + i, 'Frame ' + i, '#4ade80');
    s.tag('x3', 400, 135, '✖ frame 3 lost', 'bad');
    s.tag('now', 705, 95, '', 'good');
    s.tag('udpres', 400, 270, '', 'good');
    s.tag('tcpres', 400, 315, '', 'bad');
    s.tag('vod', 400, 360, 'Recorded video (YouTube, Netflix) buffers ahead: it uses HTTP over TCP or QUIC', 'plain');
    s.tag('big', 400, 400, 'Live audio and video: late data is useless data', 'big');
  },
  steps: [
    { text: 'In a live video call, the camera sends many small frames every second. Real-time audio and video usually travel over <b>UDP</b>.',
      run(s) { showAll(s, ['cam', 'scr', 'ln']); } },
    { text: 'Frames 1 and 2 arrive, and your screen shows them right away.',
      async run(s, a) { await fly(s, 'f1', 'cam', 'scr', 1100, a); await fly(s, 'f2', 'cam', 'scr', 1100, a); s.setText('now', 'Showing: frame 2'); s.show('now'); } },
    { text: 'Frame 3 is <b>lost</b> on the way.',
      async run(s, a) { await fly(s, 'f3', 'cam', [400, 170], 700, a); s.show('x3'); } },
    { text: 'With UDP, frames 4, 5 and 6 keep coming, and are shown on time. One missing frame is only a tiny glitch. Resending frame 3 would be pointless, because by then it is already too old to show.',
      async run(s, a) { for (const f of ['f4', 'f5', 'f6']) await fly(s, f, 'cam', 'scr', 900, a);
        s.setText('now', 'Showing: frame 6'); s.setText('udpres', 'UDP: frames 1, 2, (skip), 4, 5, 6 · call stays live'); s.show('udpres'); } },
    { text: 'With TCP, frames 4, 5 and 6 would be held back until frame 3 is resent. The picture would <b>freeze</b>, then jump. That is why live calls and online games prefer UDP.',
      run(s) { s.setText('tcpres', 'TCP: 4, 5, 6 wait for the resend of 3 → freeze, then catch up'); s.show('tcpres'); } },
    { text: 'Careful: <b>recorded</b> video, like YouTube or Netflix, is different. The player downloads a few seconds ahead, so a resend is hidden. Such video is usually sent over HTTP, which runs on TCP, or on QUIC.',
      run(s) { s.show('vod'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'choose',
  title: 'Which protocol? Each app flies to TCP or UDP',
  build(s) {
    s.area('tb', 205, 318, 330, 170, 'TCP: every byte must arrive, in order', '');
    s.area('ub', 595, 318, 330, 170, 'UDP: on time matters more than perfect', '');
    const apps = [['chat', '💬 Chat message', 160, 60], ['pay', '💳 UPI payment', 400, 60], ['file', '📥 File download', 640, 60],
      ['call', '📹 Video call', 160, 110], ['game', '🎮 Multiplayer game', 400, 110], ['dns', '🔎 DNS lookup', 640, 110]];
    apps.forEach(([id, l]) => s.packet(id, l, '#e2e8f0'));
    s.tag('why', 400, 175, '', 'note');
  },
  steps: [
    { text: 'Interviewers love this question: which protocol would you choose? Here are six apps. Let us send each one to <b>TCP</b> or <b>UDP</b>, and say why.',
      run(s) { showAll(s, ['tb', 'ub']); [['chat', 160, 60], ['pay', 400, 60], ['file', 640, 60], ['call', 160, 110], ['game', 400, 110], ['dns', 640, 110]]
        .forEach(([id, x, y]) => { s.at(id, [x, y]); s.show(id); }); } },
    { text: 'A <b>chat message</b> and a <b>UPI payment</b> go to TCP. A missing, duplicated or jumbled message is not acceptable, and a payment must arrive exactly once and complete.',
      async run(s, a) { s.setText('why', 'Missing or jumbled data is not acceptable → TCP'); s.show('why');
        await Promise.all([s.move('chat', [[160, 60], [205, 290]], 1200, a), s.move('pay', [[400, 60], [205, 325]], 1200, a)]); } },
    { text: 'A <b>file download</b> goes to TCP too. If even one byte is lost, the file is corrupted. Web pages, email and file transfer all need this.',
      async run(s, a) { s.setText('why', 'One lost byte corrupts the file → TCP'); await s.move('file', [[640, 60], [205, 360]], 1300, a); } },
    { text: 'A <b>video call</b> and a <b>multiplayer game</b> go to UDP. Fresh data replaces old data every moment, so waiting for a resend would only add lag.',
      async run(s, a) { s.setText('why', 'Late data is useless, new data replaces it → UDP');
        await Promise.all([s.move('call', [[160, 110], [595, 290]], 1300, a), s.move('game', [[400, 110], [595, 325]], 1300, a)]); } },
    { text: 'A <b>DNS lookup</b> usually goes to UDP. It is one tiny question and one tiny answer. A handshake would add a whole round trip, and if the answer is lost, the app just asks again.',
      async run(s, a) { s.setText('why', 'One small question, one small answer → UDP'); await s.move('dns', [[640, 110], [595, 360]], 1300, a); } },
    { text: 'The rule to remember: need every byte, in order? Choose <b>TCP</b>. Need it <b>now</b>, and can live with a small loss? Choose <b>UDP</b>.',
      run(s) { s.setText('why', 'Every byte, in order → TCP · Right now, small loss is OK → UDP'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'quic',
  title: 'Reliability built on top of UDP: QUIC and HTTP/3',
  build(s) {
    s.tag('lT', 200, 45, 'Classic HTTPS', 'title');
    s.tag('rT', 600, 45, 'HTTP/3', 'title');
    [['l1', 'HTTP/1.1 or HTTP/2', '#7c3aed'], ['l2', 'TLS (encryption)', '#b45309'], ['l3', 'TCP (reliability)', '#1d4ed8'], ['l4', 'IP', '#334155']]
      .forEach(([id, t, c], i) => s.bar(id, 200, 90 + 46 * i, 270, 38, t, c));
    [['r1', 'HTTP/3', '#7c3aed'], ['r2', 'QUIC: reliability + TLS 1.3', '#0e7490'], ['r3', 'UDP', '#15803d'], ['r4', 'IP', '#334155']]
      .forEach(([id, t, c], i) => s.bar(id, 600, 90 + 46 * i, 270, 38, t, c));
    s.tag('qn', 600, 290, 'QUIC does the reliable part itself, above UDP', 'good');
    s.tag('use', 400, 335, 'Google: QUIC serves Chrome and the YouTube app (2017 paper)', 'plain');
    /* lane picture */
    s.node('br', 95, 240, '🌐', 'Browser', SM);
    s.node('sv', 705, 240, '🗄️', 'Web server', SM);
    s.link('lnq', 'br', 'sv', { dashed: true });
    ['1', '2', '3'].forEach(n => s.packet('q' + n, 'QUIC packet ' + n, '#22d3ee'));
    s.packet('q2b', 'QUIC packet 2 (resent)', '#22d3ee');
    s.tag('qx', 400, 205, '✖ lost', 'bad');
    s.tag('qm', 400, 160, '', 'note');
    s.tag('stk', 400, 330, 'HTTP/3  →  QUIC (ACKs, resends, TLS 1.3)  →  UDP  →  IP', 'plain');
    s.tag('big', 400, 395, 'UDP gives speed and freedom, the layer above adds reliability', 'big');
  },
  steps: [
    { text: 'If UDP is unreliable, can we still get reliable delivery over it? Yes. The layer <b>above</b> UDP can add it. The best known example is <b>QUIC</b>, the transport used by <b>HTTP/3</b>.',
      run(s) { showAll(s, ['lT', 'l1', 'l2', 'l3', 'l4']); } },
    { text: 'Classic HTTPS runs HTTP over TLS, over TCP. HTTP/3 runs over QUIC, and QUIC packets are carried inside <b>UDP datagrams</b>.',
      run(s) { showAll(s, ['rT', 'r1', 'r2', 'r3', 'r4']); s.hl('r3'); } },
    { text: 'QUIC itself provides what TCP used to: acknowledgements, resending, ordering within each stream, flow control, and built-in TLS encryption. UDP only carries the packets.',
      run(s) { s.hl('r3', false); s.hl('r2'); s.show('qn'); s.show('use'); } },
    { text: 'See it work. A browser sends three QUIC packets, and packet 2 is lost. UDP does nothing about it. But QUIC on the receiving side notices the gap and reports it.',
      async run(s, a) { hideAll(s, ['lT', 'l1', 'l2', 'l3', 'l4', 'rT', 'r1', 'r2', 'r3', 'r4', 'qn', 'use']); showAll(s, ['br', 'sv', 'lnq']);
        await fly(s, 'q1', 'br', 'sv', 1100, a); await fly(s, 'q2', 'br', [400, 240], 600, a); s.show('qx'); await fly(s, 'q3', 'br', 'sv', 1100, a);
        s.setText('qm', 'QUIC: got 1 and 3, packet 2 is missing'); s.show('qm'); } },
    { text: 'So QUIC <b>resends</b> the lost data, in a new packet. Reliability was added <b>on top of UDP</b>. Apps can do this too: a DNS app asks again, and games resend only what still matters.',
      async run(s, a) { s.hide('qx'); await fly(s, 'q2b', 'br', 'sv', 1400, a); s.setText('qm', '✔ QUIC resent the lost data: complete'); s.show('stk'); s.show('big'); } },
  ]
},

];
