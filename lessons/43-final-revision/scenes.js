/* Lesson 43: Final Revision: animated recap scenes
 * Nothing new is taught here: each scene recaps facts from the lessons named in its captions.
 * 198.51.100.20 is a documentation address (RFC 5737), used instead of a real server IP (same as Lesson 36).
 */
const C = { idle: '#334155', cur: '#2563eb', done: '#15803d', app: '#7c3aed', tr: '#0e7490', net: '#b45309', dl: '#15803d', ph: '#475569',
  tcp: '#4ade80', udp: '#38bdf8', data: '#fbbf24', ack: '#a3e635' };
const fillBar = (s, id, c) => s.items[id].g.querySelector('rect').setAttribute('fill', c);
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const NB = { w: 84, h: 62, iconSize: 28 };
async function fly(s, a, id, path, ms = 900) {
  s.at(id, path[0]); s.show(id);
  await s.move(id, path, ms, a);
  s.hide(id);
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'map',
  title: 'The whole course on one picture: five layers, 42 lessons',
  build(s) {
    const L = [['app', 'Application', C.app, 80], ['tr', 'Transport', C.tr, 140], ['net', 'Network', C.net, 200], ['dl', 'Data Link', C.dl, 260], ['ph', 'Physical', C.ph, 320]];
    L.forEach(([id, t, c, y]) => s.bar(id, 270, y, 260, 44, t, c));
    s.tag('tapp', 590, 80, 'DNS · DHCP · HTTP(S) · email · REST  (L29–36)', '');
    s.tag('ttr', 590, 140, 'TCP · UDP · ports  (L15, L25–28)', '');
    s.tag('tnet', 590, 200, 'IP · subnets · NAT · routing · ICMP  (L9–14, L22–24)', '');
    s.tag('tdl', 590, 260, 'MAC · ARP · Ethernet · Wi-Fi  (L13, L19–21)', '');
    s.tag('tph', 590, 320, 'cables · fibre · radio · hub  (L16–17)', '');
    s.tag('sum', 400, 385, 'Place any question on a layer first, then answer it', 'good');
    s.packet('pk', 'data', C.data);
  },
  steps: [
    { text: 'Here is the whole course on one picture: the five layers of the TCP/IP model. Almost every interview question is about one of these layers.',
      run(s) { showAll(s, ['app', 'tr', 'net', 'dl', 'ph']); } },
    { text: 'The <b>application layer</b> gives services to apps: DNS, DHCP, HTTP and HTTPS, email, and REST APIs. Those are lessons 29 to 36.',
      run(s) { s.hl('app'); s.show('tapp'); } },
    { text: 'The <b>transport layer</b> delivers data to the right program using port numbers. TCP is reliable, UDP is fast. Lessons 15 and 25 to 28.',
      run(s) { s.hl('app', false); s.hl('tr'); s.show('ttr'); } },
    { text: 'The <b>network layer</b> carries packets between networks using IP addresses: addressing, subnetting, NAT, routing and ICMP. Lessons 9 to 14 and 22 to 24.',
      run(s) { s.hl('tr', false); s.hl('net'); s.show('tnet'); } },
    { text: 'The <b>data link layer</b> moves frames inside one local network using MAC addresses, and the <b>physical layer</b> sends the bits as signals on cables, fibre or radio.',
      run(s) { s.hl('net', false); s.hl('dl'); s.hl('ph'); s.show('tdl'); s.show('tph'); } },
    { text: 'Sending data goes <b>down</b> the stack. Each layer adds its own header: a segment, then a packet, then a frame, then bits. The receiver goes back up. That is encapsulation, from lesson 8.',
      async run(s, a) {
        s.hl('dl', false); s.hl('ph', false);
        s.at('pk', [70, 80]); s.setText('pk', 'data'); s.show('pk');
        const stops = [[140, 'segment'], [200, 'packet'], [260, 'frame'], [320, 'bits']];
        for (const [y, t] of stops) { await s.move('pk', [[70, y]], 650, a); s.setText('pk', t); }
        s.show('sum');
      } },
  ],
},

/* ---------------------------------------------------------------- */
{
  id: 'answer',
  title: 'How to answer any CN question: define, why, how, example, stop',
  build(s) {
    const B = ['1 Define', '2 Why', '3 How', '4 Example', '5 Stop'];
    B.forEach((t, i) => s.bar('b' + i, 100 + i * 150, 110, 132, 46, t, C.idle));
    s.tag('q', 400, 45, 'Interviewer: "What is DNS?"', 'note');
    s.tag('say', 400, 215, '', '');
    s.tag('time', 400, 285, '', 'plain');
    s.tag('tip', 400, 355, 'Short and complete → they ask a follow-up → you show depth', 'good');
  },
  steps: [
    { text: 'Use one pattern for every question: <b>define, why, how, example, then stop</b>. It gives a complete answer in about thirty seconds.',
      run(s) { showAll(s, ['q', 'b0', 'b1', 'b2', 'b3', 'b4']); } },
    { text: '<b>Define</b> it in one line, and say which layer. For example: DNS is an application layer protocol that turns domain names into IP addresses.',
      run(s) { fillBar(s, 'b0', C.cur); s.show('say'); s.setText('say', '"DNS turns domain names into IP addresses."'); s.show('time'); s.setText('time', '⏱ about 5 seconds'); } },
    { text: '<b>Why</b> does it exist? People remember names, but computers find each other by IP address.',
      run(s) { fillBar(s, 'b0', C.done); fillBar(s, 'b1', C.cur); s.setText('say', '"People remember names; computers route by IP."'); s.setText('time', '⏱ about 10 seconds'); } },
    { text: '<b>How</b> does it work, in two or three steps? The resolver checks its cache, then asks the root, the dot com server and the domain\'s own name server.',
      run(s) { fillBar(s, 'b1', C.done); fillBar(s, 'b2', C.cur); s.setText('say', '"Cache → root → .com → the domain\'s name server"'); s.setText('time', '⏱ about 20 seconds'); } },
    { text: 'Give one real <b>example</b>. When I open google dot com, DNS runs before the connection starts, normally over UDP port 53.',
      run(s) { fillBar(s, 'b2', C.done); fillBar(s, 'b3', C.cur); s.setText('say', '"Opening google.com: DNS first, on UDP port 53"'); s.setText('time', '⏱ about 25 seconds'); } },
    { text: 'Then <b>stop</b>. A short, complete answer invites a follow-up question, and that is where you show depth.',
      run(s) { fillBar(s, 'b3', C.done); fillBar(s, 'b4', C.done); s.setText('say', 'Pause. Let the interviewer ask the next question.'); s.setText('time', '⏱ about 30 seconds in total'); s.show('tip'); } },
  ],
},

/* ---------------------------------------------------------------- */
{
  id: 'addresses',
  title: 'MAC, IP and port: which address changes on the way?',
  build(s) {
    const Y = 200;
    s.node('pc', 80, Y, '💻', 'Your PC', NB);
    s.node('r1', 290, Y, '📶', 'Home router', NB);
    s.node('r2', 510, Y, '🛰️', 'ISP router', NB);
    s.node('srv', 720, Y, '🖥️', 'Web server', NB);
    s.link('l1', 'pc', 'r1'); s.link('l2', 'r1', 'r2'); s.link('l3', 'r2', 'srv');
    s.tag('ip', 400, 70, 'Destination IP 198.51.100.20: the same on every hop', 'good');
    s.tag('mac', 400, 115, '', 'note');
    s.tag('port', 400, 300, 'Port 443 → the HTTPS server program  ·  IP + port = socket', 'good');
    s.tag('nat', 290, 345, 'NAT here changes the source IP (Lesson 14)', 'plain');
    s.packet('pkt', 'packet', C.data);
  },
  steps: [
    { text: 'Three addresses work together on every packet. Watch which ones change as the packet travels to a web server.',
      run(s) { showAll(s, ['pc', 'r1', 'r2', 'srv', 'l1', 'l2', 'l3']); } },
    { text: 'The destination <b>IP address</b> names the final computer. It stays the same on every hop, so each router can choose the next step.',
      run(s) { s.show('ip'); s.at('pkt', 'pc'); s.show('pkt'); } },
    { text: 'The <b>MAC address</b> only crosses one local link. For the first hop, the frame goes from your PC to the home router\'s MAC address, which ARP found.',
      async run(s, a) { s.show('mac'); s.setText('mac', 'MAC: your PC → home router'); s.hl('l1'); await s.move('pkt', ['r1'], 900, a); s.hl('l1', false); } },
    { text: 'The router builds a <b>new frame with new MAC addresses</b> for the next link. The destination IP inside does not change. The home router also does NAT on the source address.',
      async run(s, a) { s.at('pkt', 'r1'); s.setText('mac', 'MAC: home router → ISP router'); s.show('nat'); s.hl('l2'); await s.move('pkt', ['r2'], 900, a); s.hl('l2', false); } },
    { text: 'At the server, the <b>port number</b>, 443 for HTTPS, hands the data to the right program. An IP address plus a port is called a socket.',
      async run(s, a) { s.at('pkt', 'r2'); s.setText('mac', 'MAC: ISP router → web server'); s.hl('l3'); await s.move('pkt', ['srv'], 900, a); s.hl('l3', false); s.hide('pkt'); s.hl('srv'); s.show('port'); } },
  ],
},

/* ---------------------------------------------------------------- */
{
  id: 'tcpudp',
  title: 'TCP vs UDP: handshake, loss and what happens next',
  build(s) {
    s.tag('tt', 400, 40, 'TCP', 'title'); s.tag('ut', 400, 222, 'UDP', 'title');
    s.node('tc', 80, 100, '💻', 'Client', NB); s.node('ts', 720, 100, '🖥️', 'Server', NB);
    s.node('uc', 80, 282, '💻', 'Client', NB); s.node('us', 720, 282, '🖥️', 'Server', NB);
    s.link('tl', 'tc', 'ts', { dashed: true }); s.link('ul', 'uc', 'us', { dashed: true });
    ['SYN', 'SYN-ACK', 'ACK', 'Data 1', 'Data 2', 'Data 2 again', 'ACK 2'].forEach((t, i) => s.packet('tp' + i, t, i < 3 ? C.tcp : (i === 6 ? C.ack : C.data)));
    ['Datagram 1', 'Datagram 2', 'Datagram 3'].forEach((t, i) => s.packet('up' + i, t, C.udp));
    s.tag('tstate', 400, 145, '', 'plain');
    s.tag('tlost', 400, 128, '❌ Data 2 lost', 'bad');
    s.tag('ulost', 400, 312, '❌ Datagram 2 lost', 'bad');
    s.tag('tsum', 400, 178, 'Reliable · ordered · costs a round trip to start', 'good');
    s.tag('usum', 400, 360, 'Fast · no guarantees · 8-byte header', 'note');
  },
  steps: [
    { text: 'Two ways to send. At the top, <b>TCP</b>, which sets up a connection first. At the bottom, <b>UDP</b>, which simply sends.',
      run(s) { showAll(s, ['tt', 'ut', 'tc', 'ts', 'uc', 'us', 'tl', 'ul']); } },
    { text: 'TCP starts with the <b>three-way handshake</b>. The client sends SYN, the server replies SYN-ACK, and the client sends ACK. Now both sides are ready. That is lesson 26.',
      async run(s, a) {
        const R = [130, 100], L = [670, 100];
        await fly(s, a, 'tp0', [R, L]); await fly(s, a, 'tp1', [L, R]); await fly(s, a, 'tp2', [R, L]);
        s.show('tstate'); s.setText('tstate', 'Connection open');
      } },
    { text: 'UDP has <b>no handshake</b>. The first datagram leaves at once. That is why DNS lookups, games and live video like it.',
      async run(s, a) {
        const R = [130, 282], L = [670, 282];
        await fly(s, a, 'up0', [R, L], 800);
      } },
    { text: 'Now a packet is lost on the TCP path. The missing acknowledgement tells TCP, so it <b>sends the segment again</b>. The data arrives complete and in order.',
      async run(s, a) {
        s.hide('tstate');
        const R = [130, 100], L = [670, 100];
        await fly(s, a, 'tp3', [R, L]);
        await fly(s, a, 'tp4', [R, [400, 100]], 600); s.show('tlost');
        await s.wait(400, a);
        await fly(s, a, 'tp5', [R, L]); await fly(s, a, 'tp6', [L, R]);
      } },
    { text: 'UDP loses a datagram too, but it <b>does not resend</b>. The app carries on without that piece. For a video call, that is better than waiting for an old frame.',
      async run(s, a) {
        const R = [130, 282], L = [670, 282];
        await fly(s, a, 'up1', [R, [400, 282]], 500); s.show('ulost');
        await fly(s, a, 'up2', [R, L], 800);
      } },
    { text: 'So: TCP is reliable and ordered, but it costs time. UDP is fast and simple, but gives no guarantees. Pick the one that fits what the app needs. That is lesson 27.',
      run(s) { s.show('tsum'); s.show('usum'); } },
  ],
},

/* ---------------------------------------------------------------- */
{
  id: 'url',
  title: 'The capstone: from pressing Enter to a painted page',
  build(s) {
    const B = ['1 Parse URL', '2 DNS · L29', '3 ARP, NAT · L13–14', '4 TCP · L26', '5 TLS · L32', '6 HTTP · L31', '7 LB, CDN · L41', '8 Render · L36'];
    B.forEach((t, i) => s.bar('s' + i, 105 + (i % 4) * 195, i < 4 ? 120 : 210, 185, 46, t, C.idle));
    s.tag('enter', 400, 45, '⌨️  www.google.com  ⏎', 'note');
    s.tag('say', 400, 300, '', '');
    s.tag('end', 400, 365, 'Practise this story in 60 seconds (section 8)', 'good');
  },
  steps: [
    { text: 'The capstone question. Here are the steps from pressing Enter to seeing the page. Each one is a lesson you have already done.',
      run(s) { s.show('enter'); for (let i = 0; i < 8; i++) s.show('s' + i); } },
    { text: 'The browser <b>parses the URL</b>: HTTPS means port 443. Then <b>DNS</b> finds the server\'s IP address, checking the caches first.',
      run(s) { fillBar(s, 's0', C.done); fillBar(s, 's1', C.cur); s.show('say'); s.setText('say', 'Scheme https → port 443 · DNS: name → IP'); } },
    { text: 'Packets leave through the <b>default gateway</b>. ARP finds the router\'s MAC address, and the home router does NAT.',
      run(s) { fillBar(s, 's1', C.done); fillBar(s, 's2', C.cur); s.setText('say', 'ARP: gateway\'s MAC · NAT: private → public IP'); } },
    { text: '<b>TCP</b> opens a connection with the three-way handshake. Then <b>TLS</b> checks the server\'s certificate and sets up encryption.',
      run(s) { fillBar(s, 's2', C.done); fillBar(s, 's3', C.done); fillBar(s, 's4', C.cur); s.setText('say', 'SYN, SYN-ACK, ACK · certificate checked, keys agreed'); } },
    { text: 'The browser sends an <b>HTTP GET</b> request. A CDN or a load balancer passes it to an app server, which may ask a database.',
      run(s) { fillBar(s, 's4', C.done); fillBar(s, 's5', C.done); fillBar(s, 's6', C.cur); s.setText('say', 'GET / with Host and cookies · LB → app server → DB'); } },
    { text: 'The <b>response</b> comes back, for example 200 OK with the HTML. The browser fetches the CSS, JavaScript and images, and paints the page. Practise saying this whole story in sixty seconds.',
      run(s) { fillBar(s, 's6', C.done); fillBar(s, 's7', C.done); s.setText('say', '200 OK + HTML → DOM, CSS, JS, images → painted page'); s.show('end'); } },
  ],
},

];
