/* Lesson 24: ICMP, ping, traceroute: animated scenes
 * Router icon 📡 (as in Lessons 16 and 22). Home addresses are private examples (192.168.1.x).
 * 203.0.113.x and 198.51.100.x are documentation ranges, used here in place of real ISP routers.
 * 8.8.8.8 is Google's well-known public DNS server. Ping times are taken from a real run on a
 * Windows 11 PC (Dec 2026); the traceroute rows are simplified from a real run (see index.html).
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
const RED = '#fb923c', BLUE = '#38bdf8', GREEN = '#4ade80';

/* Terminal: a dark box plus left-aligned monospace lines (plain tags) */
function terminal(s, id, x, y, w, h) { s.bar(id, x, y, w, h, '', '#0b1220'); }
function term(s, id, x, y, text = '') {
  s.tag(id, x, y, text, 'plain');
  const t = s.items[id].g.querySelector('text');
  t.style.textAnchor = 'start'; t.style.whiteSpace = 'pre';
  t.style.fontFamily = 'Consolas, "Courier New", monospace'; t.style.fill = '#a7f3d0'; t.style.fontSize = '13px';
}
function line(s, id, text) { s.setText(id, text); s.show(id); }
function linkRed(s, id, on) { const g = s.items[id].g; g.style.stroke = on ? '#ef4444' : ''; }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'icmp',
  title: 'Why ICMP exists: a router cannot deliver a packet, and tells the sender',
  build(s) {
    s.node('pc', 90, 180, '💻', 'Laptop', SM);
    s.node('r1', 290, 180, '📡', 'Router 1', SM);
    s.node('r2', 490, 180, '📡', 'Router 2', SM);
    s.node('dst', 690, 180, '❓', 'Network 10.9.0.0/16\n(no route to it)', SM);
    s.link('l1', 'pc', 'r1'); s.link('l2', 'r1', 'r2'); s.link('l3', 'r2', 'dst', { dashed: true });
    s.packet('pk', 'to 10.9.1.1', BLUE);
    s.packet('err', 'ICMP: unreachable', RED);
    s.tag('ip', 400, 55, 'IP is "best effort": it tries to deliver, but has no way to report a problem', 'note');
    s.tag('look', 490, 100, '🔍 No route to 10.9.0.0 → drop', 'bad');
    s.tag('wait', 130, 100, '⌛ No answer… but why?', 'note');
    s.tag('ok', 130, 100, '✔ Now the laptop knows why', 'good');
    s.tag('e0', 400, 290, 'An ICMP message travels inside an IP packet', 'title');
    s.bar('e1', 270, 335, 250, 44, 'IP header · Protocol = 1', '#1d4ed8');
    s.bar('e2', 530, 335, 250, 44, 'ICMP message: type 3', '#c2410c');
    s.tag('e3', 400, 385, 'No port numbers: ICMP is not TCP or UDP. It works at the network layer.', 'plain');
    s.tag('ty0', 400, 280, 'The ICMP messages you must know', 'title');
    s.tag('ty1', 400, 312, 'Echo request (type 8) and Echo reply (type 0) → used by ping');
    s.tag('ty2', 400, 346, 'Destination unreachable (type 3) → the packet could not be delivered');
    s.tag('ty3', 400, 380, 'Time exceeded (type 11) → TTL reached 0 (traceroute uses this)');
  },
  steps: [
    { text: 'IP, from Lesson 7, carries packets from network to network. But IP is <b>best effort</b>. It tries to deliver a packet, and it has <b>no way of its own to report a problem</b>.',
      run(s) { showAll(s, ['pc', 'r1', 'r2', 'dst', 'l1', 'l2', 'l3', 'ip']); } },
    { text: 'Your laptop sends a packet to 10.9.1.1. It goes to Router 1, and then to Router 2.',
      async run(s, a) { s.at('pk', 'pc'); s.show('pk'); s.hl('l1'); s.hl('l2'); await s.move('pk', ['pc', 'r1', 'r2'], 1800, a); s.hl('r2'); } },
    { text: 'Router 2 looks in its routing table, as in Lesson 22. There is no route to that network, and no default route. So Router 2 has to <b>drop</b> the packet.',
      run(s) { s.at('pk', 'r2'); s.show('look'); s.hide('pk'); } },
    { text: 'If nobody tells the laptop, it just waits. It does not know if the packet was lost, if the server is slow, or if the address is wrong.',
      run(s) { s.hl('r2', false); s.show('wait'); } },
    { text: 'This is why <b>ICMP</b> exists. ICMP stands for Internet Control Message Protocol. Router 2 sends an ICMP <b>Destination unreachable</b> message back to the sender. Now the laptop knows what went wrong.',
      async run(s, a) { s.hide('wait'); s.at('err', 'r2'); s.show('err'); await s.move('err', ['r2', 'r1', 'pc'], 2000, a); s.hl('pc'); s.show('ok'); } },
    { text: 'An ICMP message travels <b>inside an IP packet</b>. The IP header says protocol number <b>1</b>, which means ICMP. There are <b>no port numbers</b>, because ICMP is not TCP or UDP. It belongs to the network layer, as a helper of IP.',
      run(s) { s.hide('err'); s.hl('pc', false); hideAll(s, ['ip']); showAll(s, ['e0', 'e1', 'e2', 'e3']); } },
    { text: 'Three ICMP messages matter most. <b>Echo request</b> and <b>echo reply</b>, used by ping. <b>Destination unreachable</b>, when a packet cannot be delivered. And <b>time exceeded</b>, when the TTL reaches zero, which trace route uses.',
      run(s) { hideAll(s, ['e0', 'e1', 'e2', 'e3']); showAll(s, ['ty0', 'ty1', 'ty2', 'ty3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ping',
  title: 'ping: an echo request goes out, an echo reply comes back, and the round trip is timed',
  build(s) {
    s.node('pc', 90, 125, '💻', 'Your laptop', SM);
    s.node('r1', 290, 125, '📡', 'Router', SM);
    s.node('r2', 490, 125, '📡', 'Router', SM);
    s.node('sv', 690, 125, '🗄️', 'Server 8.8.8.8', SM);
    s.link('l1', 'pc', 'r1'); s.link('l2', 'r1', 'r2'); s.link('l3', 'r2', 'sv');
    s.packet('req', 'Echo request (type 8)', BLUE);
    s.packet('rep', 'Echo reply (type 0)', GREEN);
    s.tag('clk', 400, 45, '⏱ 0 ms', 'note');
    s.tag('ex', 400, 210, 'time = round trip time (RTT)  ·  TTL = hops left in the reply  ·  bytes = data sent', 'note');
    s.tag('ok', 400, 210, '✔ Reachable  ·  RTT about 48 ms  ·  0% packet loss', 'good');
    terminal(s, 'tm', 400, 322, 740, 170);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6'].forEach((id, i) => term(s, id, 45, 254 + 22 * i));
  },
  steps: [
    { text: '<b>ping</b> is the simplest network test. It answers one question: can I reach this host, and how long does the trip take? You type ping, then an address or a name.',
      run(s) { showAll(s, ['pc', 'r1', 'r2', 'sv', 'l1', 'l2', 'l3', 'tm']); line(s, 'L0', 'C:\\> ping 8.8.8.8'); } },
    { text: 'ping sends an ICMP <b>Echo request</b> to the server, and starts a timer. The request crosses every router on the way, like any other packet.',
      async run(s, a) { line(s, 'L1', 'Pinging 8.8.8.8 with 32 bytes of data:'); s.show('clk'); s.setText('clk', '⏱ timer running…');
        ['l1', 'l2', 'l3'].forEach(l => s.hl(l)); s.at('req', 'pc'); s.show('req'); await s.move('req', ['pc', 'r1', 'r2', 'sv'], 2000, a); s.hide('req'); s.hl('sv'); } },
    { text: 'The server answers with an ICMP <b>Echo reply</b>. When it arrives, ping stops the timer. The time for the full trip, there and back, is the <b>round trip time</b>. Here it is 59 milliseconds.',
      async run(s, a) { s.hide('req'); s.at('rep', 'sv'); s.show('rep'); await s.move('rep', ['sv', 'r2', 'r1', 'pc'], 2000, a); s.hide('rep'); s.hl('sv', false); s.hl('pc');
        s.setText('clk', '⏱ 59 ms round trip'); line(s, 'L2', 'Reply from 8.8.8.8: bytes=32 time=59ms TTL=116'); } },
    { text: 'Read each reply line like this. <b>bytes</b> is the size of the test data. <b>time</b> is the round trip time. <b>TTL</b> is the time to live left in the reply when it reached you. Every router on the way took one off, as in Lesson 8.',
      run(s) { s.hl('pc', false); s.show('ex'); } },
    { text: 'On Windows, ping sends <b>four</b> requests by default. On Linux it keeps going until you press Control C. At the end you get a summary: how many were sent, how many came back, the <b>packet loss</b>, and the minimum, maximum and average time.',
      run(s) { line(s, 'L3', 'Reply from 8.8.8.8: bytes=32 time=35ms TTL=116'); line(s, 'L4', 'Reply from 8.8.8.8: bytes=32 time=38ms TTL=116');
        line(s, 'L5', 'Reply from 8.8.8.8: bytes=32 time=62ms TTL=116'); line(s, 'L6', 'Sent = 4, Received = 4, Lost = 0 (0% loss)   Minimum = 35ms, Maximum = 62ms, Average = 48ms'); s.setText('clk', '⏱ 4 replies'); } },
    { text: 'So ping tells you three things: the host is <b>reachable</b> at the IP level, the <b>delay</b>, and the <b>loss</b>. It does not prove that a website or an app on that host is working. That needs its own port, as we will see.',
      run(s) { s.hide('ex'); s.show('ok'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'output',
  title: 'Reading ping errors: "Destination host unreachable", "Request timed out", "could not find host"',
  build(s) {
    s.node('pc', 90, 120, '💻', 'Your PC\n192.168.1.20', SM);
    s.node('gw', 320, 120, '📡', 'Home router\n192.168.1.1', SM);
    s.node('net', 540, 120, '☁️', 'Internet', SM);
    s.node('sv', 720, 120, '🗄️', 'Far host', SM);
    s.link('l1', 'pc', 'gw'); s.link('l2', 'gw', 'net'); s.link('l3', 'net', 'sv');
    s.packet('arp', 'ARP: who has 192.168.1.50?', '#a78bfa');
    s.packet('req', 'Echo request', BLUE);
    s.tag('q', 205, 40, '❓ 192.168.1.50: no device has this address', 'note');
    s.tag('lost', 600, 40, '… no reply comes back', 'bad');
    s.tag('warn', 400, 213, '⚠ Counted as "received", but the host was NOT reached', 'bad');
    s.tag('dns', 400, 213, '✖ The name could not be turned into an IP: no packet was sent', 'bad');
    terminal(s, 'tm', 400, 322, 740, 170);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5'].forEach((id, i) => term(s, id, 45, 256 + 26 * i));
  },
  steps: [
    { text: 'When ping fails, the <b>message</b> it prints tells you where to look. Let us see the three common failure messages.',
      run(s) { showAll(s, ['pc', 'gw', 'net', 'sv', 'l1', 'l2', 'l3', 'tm']); } },
    { text: 'First, you ping 192.168.1.50, an address on your own network. To send to a local address, your PC first needs its MAC address, so it asks with ARP, from Lesson 13. Nobody answers, because no device has that address.',
      async run(s, a) { line(s, 'L0', 'C:\\> ping -n 2 192.168.1.50'); s.show('q'); s.at('arp', 'pc'); s.show('arp'); await s.move('arp', ['pc', [205, 75]], 1300, a); await s.wait(400, a); s.hide('arp'); } },
    { text: 'So ping prints <b>Destination host unreachable</b>. Look closely: the reply comes from <b>your own PC</b>. When the target is on another network, the reply can come from a router instead. Either way, the message names who gave up.',
      run(s) { s.hide('arp'); line(s, 'L1', 'Reply from 192.168.1.20: Destination host unreachable.'); line(s, 'L2', 'Reply from 192.168.1.20: Destination host unreachable.'); s.hl('pc'); } },
    { text: 'A trap: the summary says <b>zero percent loss</b>, because these error replies are counted as received. So never trust the loss number alone. Always read the reply lines.',
      run(s) { line(s, 'L3', 'Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)'); s.show('warn'); } },
    { text: 'Second, you ping a far host. The request leaves, but <b>nothing comes back</b>. After waiting about four seconds, Windows prints <b>Request timed out</b>. The host may be down, the path may be broken, or a <b>firewall</b> may be silently dropping ping.',
      async run(s, a) { s.hl('pc', false); hideAll(s, ['q', 'warn', 'L4', 'L5']); line(s, 'L0', 'C:\\> ping -n 2 203.0.113.99'); line(s, 'L1', 'Request timed out.'); line(s, 'L2', 'Request timed out.');
        line(s, 'L3', 'Packets: Sent = 2, Received = 0, Lost = 2 (100% loss)'); ['l1', 'l2', 'l3'].forEach(l => s.hl(l));
        s.at('req', 'pc'); s.show('req'); await s.move('req', ['pc', 'gw', 'net', 'sv'], 2000, a); s.hide('req'); s.show('lost'); } },
    { text: 'Third, you ping a name, and get <b>could not find host</b>. This is not a network path problem. DNS could not turn the name into an IP address, so not a single ping packet was sent. DNS is Lesson 29.',
      run(s) { hideAll(s, ['req', 'lost', 'L4', 'L5']); ['l1', 'l2', 'l3'].forEach(l => s.hl(l, false)); line(s, 'L0', 'C:\\> ping no-such-host-xyz.invalid');
        line(s, 'L1', 'Ping request could not find host no-such-host-xyz.invalid.'); line(s, 'L2', 'Please check the name and try again.'); s.hide('L3'); s.show('dns'); } },
    { text: 'Summary. Host unreachable: a device on the way, often your own PC or a router, said it could not deliver. Timed out: silence, no answer at all. Could not find host: a DNS problem, nothing was sent.',
      run(s) { s.hide('dns'); line(s, 'L0', 'Destination host unreachable  →  someone on the path said "I cannot deliver"');
        line(s, 'L1', 'Request timed out             →  silence: host down, path broken, or ping blocked'); line(s, 'L2', 'Could not find host           →  DNS failed: no packet was sent');
        line(s, 'L3', 'Reply from … time=… TTL=…     →  success'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'traceroute',
  title: 'traceroute: TTL = 1, 2, 3… makes each router reveal itself with "time exceeded"',
  build(s) {
    s.node('pc', 70, 110, '💻', 'You', SM);
    s.node('r1', 228, 110, '📡', 'Router 1\n192.168.1.1', SM);
    s.node('r2', 386, 110, '📡', 'Router 2\n203.0.113.1', SM);
    s.node('r3', 544, 110, '📡', 'Router 3\n198.51.100.9', SM);
    s.node('sv', 712, 110, '🗄️', 'Server\n8.8.8.8', SM);
    s.link('l1', 'pc', 'r1'); s.link('l2', 'r1', 'r2'); s.link('l3', 'r2', 'r3'); s.link('l4', 'r3', 'sv');
    s.packet('pr', 'TTL=1', BLUE);
    s.packet('te', 'Time exceeded', RED);
    s.packet('er', 'Echo reply', GREEN);
    s.tag('dec', 228, 40, 'TTL 1 → 0: drop', 'bad');
    s.tag('lin', 400, 204, 'Windows tracert: ICMP echo probes · Linux traceroute: UDP probes by default', 'note');
    s.tag('star', 400, 204, '* = no reply from this hop in time. Later hops answer, so the path still works.', 'note');
    terminal(s, 'tm', 400, 316, 760, 176);
    ['T0', 'T1', 'T2', 'T3', 'T4', 'T5'].forEach((id, i) => term(s, id, 40, 246 + 28 * i));
  },
  steps: [
    { text: '<b>Trace route</b> answers a different question: <b>which routers</b> does my packet pass through? On Windows the command is called trace route, spelled t r a c e r t. It uses the TTL field from Lesson 8.',
      run(s) { showAll(s, ['pc', 'r1', 'r2', 'r3', 'sv', 'l1', 'l2', 'l3', 'l4', 'tm']); line(s, 'T0', 'C:\\> tracert 8.8.8.8'); } },
    { text: 'It sends the first probe with <b>TTL set to 1</b>. Router 1 takes one off, so TTL becomes zero. The router drops the packet and sends back an ICMP <b>Time exceeded</b> message. That message carries Router 1\'s address. Hop 1 found!',
      async run(s, a) { s.setText('pr', 'TTL=1'); s.at('pr', 'pc'); s.show('pr'); await s.move('pr', ['pc', 'r1'], 1000, a); s.hide('pr');
        s.at('dec', [228, 40]); s.setText('dec', 'TTL 1 → 0: drop'); s.show('dec'); s.hl('r1');
        s.at('te', 'r1'); s.show('te'); await s.move('te', ['r1', 'pc'], 1000, a); s.hide('te');
        line(s, 'T1', '  1     3 ms     4 ms     3 ms  192.168.1.1'); } },
    { text: 'Next probe: <b>TTL 2</b>. Router 1 lowers it to 1 and forwards it. Router 2 lowers it to zero, drops it, and replies Time exceeded. Hop 2 found.',
      async run(s, a) { s.hl('r1', false); s.hide('dec'); s.setText('pr', 'TTL=2'); s.at('pr', 'pc'); s.show('pr'); await s.move('pr', ['pc', 'r1', 'r2'], 1500, a); s.hide('pr');
        s.at('dec', [386, 40]); s.setText('dec', 'TTL 1 → 0: drop'); s.show('dec'); s.hl('r2');
        s.at('te', 'r2'); s.show('te'); await s.move('te', ['r2', 'r1', 'pc'], 1500, a); s.hide('te');
        line(s, 'T2', '  2    12 ms    11 ms    13 ms  203.0.113.1'); } },
    { text: '<b>TTL 3</b> dies at Router 3, which reveals itself the same way. Each probe goes one hop further than the last one.',
      async run(s, a) { s.hl('r2', false); s.hide('dec'); s.setText('pr', 'TTL=3'); s.at('pr', 'pc'); s.show('pr'); await s.move('pr', ['pc', 'r1', 'r2', 'r3'], 1800, a); s.hide('pr');
        s.at('dec', [544, 40]); s.setText('dec', 'TTL 1 → 0: drop'); s.show('dec'); s.hl('r3');
        s.at('te', 'r3'); s.show('te'); await s.move('te', ['r3', 'r2', 'r1', 'pc'], 1800, a); s.hide('te');
        line(s, 'T3', '  3    25 ms    24 ms    26 ms  198.51.100.9'); } },
    { text: '<b>TTL 4</b> is enough to reach the server itself. Windows trace route sends echo requests, so the server answers with an <b>Echo reply</b>. Now the trace is complete: we have the whole list of hops.',
      async run(s, a) { s.hl('r3', false); s.hide('dec'); s.setText('pr', 'TTL=4'); s.at('pr', 'pc'); s.show('pr'); await s.move('pr', ['pc', 'r1', 'r2', 'r3', 'sv'], 2100, a); s.hide('pr'); s.hl('sv');
        s.at('er', 'sv'); s.show('er'); await s.move('er', ['sv', 'r3', 'r2', 'r1', 'pc'], 2100, a); s.hide('er');
        line(s, 'T4', '  4    35 ms    33 ms    37 ms  8.8.8.8'); line(s, 'T5', 'Trace complete.'); } },
    { text: 'Each row is one hop. Three probes are sent per hop, so you see <b>three times</b>. On Windows the probes are ICMP echo requests. Linux trace route sends <b>UDP</b> probes by default, and the destination answers with port unreachable. Both depend on time exceeded from the routers.',
      run(s) { s.hl('sv', false); s.show('lin'); } },
    { text: 'Sometimes a row shows <b>stars</b>. A star means no reply came back in time for that probe. Many routers do not send time exceeded, or limit it. If later hops still answer, the path is fine. Stars only to the very end mean the trail is lost there.',
      run(s) { s.hide('lin'); line(s, 'T3', '  3     *        *        *     (this router did not answer)'); s.show('star'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'firewall',
  title: 'No reply is not the same as down: a firewall silently drops ping',
  build(s) {
    s.node('pc', 90, 125, '💻', 'Your laptop', SM);
    s.node('net', 290, 125, '☁️', 'Internet', SM);
    s.node('fw', 490, 125, '🧱', 'Firewall', SM);
    s.node('sv', 690, 125, '🗄️', 'Web server\n(working fine)', SM);
    s.link('l1', 'pc', 'net'); s.link('l2', 'net', 'fw'); s.link('l3', 'fw', 'sv');
    s.packet('req', 'Echo request', BLUE);
    s.packet('web', 'HTTPS, TCP port 443', '#a78bfa');
    s.packet('page', 'web page', GREEN);
    s.tag('blk', 490, 45, '✖ ICMP echo: dropped, no answer', 'bad');
    s.tag('pass', 560, 45, '✔ TCP port 443: allowed', 'good');
    s.tag('rule', 400, 212, 'No ping reply ≠ host down. Test the port the app really uses.', 'note');
    terminal(s, 'tm', 400, 322, 740, 170);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5'].forEach((id, i) => term(s, id, 45, 256 + 26 * i));
  },
  steps: [
    { text: 'You ping a company web server. Your echo request crosses the internet and reaches the server\'s <b>firewall</b>. A firewall decides which traffic may pass.',
      async run(s, a) { showAll(s, ['pc', 'net', 'fw', 'sv', 'l1', 'l2', 'l3', 'tm']); line(s, 'L0', 'C:\\> ping www.example-shop.test');
        s.hl('l1'); s.hl('l2'); s.at('req', 'pc'); s.show('req'); await s.move('req', ['pc', 'net', 'fw'], 1600, a); } },
    { text: 'This firewall is set to <b>drop ICMP echo requests</b>. It does not send any error back. It just stays silent.',
      run(s) { s.hide('req'); s.show('blk'); s.hl('fw'); linkRed(s, 'l3', true); } },
    { text: 'Your laptop waits, and gets nothing. So ping prints <b>Request timed out</b> again and again, with one hundred percent loss.',
      run(s) { line(s, 'L1', 'Request timed out.'); line(s, 'L2', 'Request timed out.'); line(s, 'L3', 'Request timed out.'); line(s, 'L4', 'Request timed out.');
        line(s, 'L5', 'Packets: Sent = 4, Received = 0, Lost = 4 (100% loss)'); } },
    { text: 'Now open the same site in a browser. The browser uses <b>HTTPS</b>, which runs over TCP port 443. The firewall allows that port, so the page loads normally. The server was never down.',
      async run(s, a) { s.hl('fw', false); s.hide('blk'); linkRed(s, 'l3', false); s.show('pass'); s.hl('l3');
        s.at('web', 'pc'); s.show('web'); await s.move('web', ['pc', 'net', 'fw', 'sv'], 2000, a); s.hide('web');
        s.at('page', 'sv'); s.show('page'); await s.move('page', ['sv', 'fw', 'net', 'pc'], 1800, a); s.hide('page'); s.hl('pc'); } },
    { text: 'The lesson: <b>no ping reply does not mean the host is down</b>. Many firewalls, servers and cloud setups block ping. Routers may also skip or limit ICMP replies, which is why trace route shows stars.',
      run(s) { s.hide('web'); s.hide('page'); s.show('rule'); } },
    { text: 'So test what the app really uses: its <b>port</b>. For example, curl the website, or on Windows PowerShell run Test Net Connection with the port number. If the port answers, the service is up, even when ping is blocked.',
      run(s) { s.hl('pc', false); line(s, 'L0', 'PS> Test-NetConnection www.example-shop.test -Port 443'); line(s, 'L1', 'TcpTestSucceeded : True      ← the web port answers');
        line(s, 'L2', '$ curl -I https://www.example-shop.test'); line(s, 'L3', 'HTTP/1.1 200 OK               ← the website works'); hideAll(s, ['L4', 'L5']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'debug',
  title: 'Debugging "no internet": climb the ping ladder from near to far',
  build(s) {
    s.node('pc', 80, 90, '💻', 'Laptop', SM);
    s.node('gw', 290, 90, '📡', 'Gateway\n192.168.1.1', SM);
    s.node('isp', 500, 90, '☁️', 'ISP, internet', SM);
    s.node('g', 710, 90, '🗄️', 'Google DNS\n8.8.8.8', SM);
    s.link('l1', 'pc', 'gw'); s.link('l2', 'gw', 'isp'); s.link('l3', 'isp', 'g');
    s.packet('pk', 'ping', BLUE);
    const R = [['1.  ping 127.0.0.1', 'Own TCP/IP stack works'], ['2.  ping 192.168.1.1  (gateway)', 'Wi-Fi / LAN link works'], ['3.  ping 8.8.8.8', 'Internet routing works'],
      ['4.  ping google.com', 'DNS works (name → IP)'], ['5.  curl https://…  or open the app', 'The service itself works']];
    R.forEach(([c, r], i) => { s.tag('c' + i, 215, 195 + 38 * i, c, ''); s.tag('r' + i, 590, 195 + 38 * i, '✔ ' + r, 'good'); });
    s.tag('f3', 590, 309, '✖ could not find host → DNS problem', 'bad');
    s.tag('pat', 400, 347, 'Gateway fails → local problem  ·  8.8.8.8 fails → router / ISP: run tracert', 'note');
    s.tag('tip', 400, 390, 'Stop at the first rung that fails: the problem is in the part that rung adds', 'note');
  },
  steps: [
    { text: 'Your app says: no internet. Do not guess. Test <b>step by step, from near to far</b>, like climbing a ladder. This works layer by layer, as in Lesson 6. First rung: ping 127.0.0.1, the loopback address. It never leaves your PC, and checks that your own TCP/IP software works.',
      async run(s, a) { showAll(s, ['pc', 'gw', 'isp', 'g', 'l1', 'l2', 'l3', 'c0']); s.at('pk', 'pc'); s.show('pk');
        await s.move('pk', ['pc', [80, 30], [130, 30], 'pc'], 1300, a); s.hide('pk'); s.show('r0'); } },
    { text: 'Second rung: ping your <b>default gateway</b>, the home router. A reply means your Wi-Fi or cable link and your IP settings work. If this fails, check Wi-Fi, the cable, and ipconfig.',
      async run(s, a) { s.show('c1'); s.hl('l1'); s.at('pk', 'pc'); s.show('pk'); await s.move('pk', ['pc', 'gw', 'pc'], 1500, a); s.hide('pk'); s.show('r1'); } },
    { text: 'Third rung: ping a public IP address, like 8.8.8.8. Using an IP, not a name, keeps DNS out of the test. A reply means the gateway, your ISP and routing all work.',
      async run(s, a) { s.show('c2'); ['l1', 'l2', 'l3'].forEach(l => s.hl(l)); s.at('pk', 'pc'); s.show('pk'); await s.move('pk', ['pc', 'gw', 'isp', 'g', 'isp', 'gw', 'pc'], 2400, a); s.hide('pk'); s.show('r2'); } },
    { text: 'Fourth rung: ping a <b>name</b>, like google.com. Here it fails with could not find host, while 8.8.8.8 worked. So the internet is fine, but <b>DNS</b> is broken. Check your DNS server settings. DNS is Lesson 29.',
      run(s) { s.show('c3'); s.show('f3'); } },
    { text: 'Other patterns. Gateway fails: a local problem, like Wi-Fi, cable or IP settings. Gateway works but 8.8.8.8 fails: the router or ISP. Run trace route to 8.8.8.8 to see the <b>last hop that answers</b>.',
      run(s) { s.show('pat'); } },
    { text: 'Last rung: even when every ping works, test the <b>service itself</b>, with curl, a browser, or a port test, because ping does not use ports. Stop at the first rung that fails. The problem is in the part of the path that this rung adds to the one before it.',
      run(s) { hideAll(s, ['f3', 'pat']); s.show('r3'); s.show('c4'); s.show('r4'); s.show('tip'); } },
  ]
},

];
