/* Lesson 14: NAT (Network Address Translation): animated scenes
 * All addresses are examples. Public addresses come from the documentation ranges
 * 203.0.113.0/24 and 198.51.100.0/24 (RFC 5737); 100.64.0.0/10 is the shared address space for
 * carrier-grade NAT (RFC 6598). Port numbers are examples too: real routers may keep the original port if it is free.
 */
const SM = { w: 80, h: 60, iconSize: 28 };          // small node
const XS = { w: 60, h: 50, iconSize: 22 };          // extra-small node
const PUB = '203.0.113.7';
const SRV = '198.51.100.20';

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why',
  title: 'Why NAT exists: private addresses cannot go on the Internet',
  build(s) {
    s.tag('few', 400, 30, 'IPv4: only about 4.3 billion addresses for billions of devices', 'note');
    s.area('home', 175, 230, 290, 340, '🏠 Home network (private addresses)', '');
    s.node('lap', 120, 130, '💻', 'Laptop  192.168.1.10', SM);
    s.node('ph', 120, 230, '📱', 'Phone  192.168.1.11', SM);
    s.node('tv', 120, 330, '📺', 'Smart TV  192.168.1.12', SM);
    s.node('rt', 470, 230, '📡', 'Home router', SM);
    s.node('net', 610, 230, '☁️', 'Internet', SM);
    s.node('srv', 725, 230, '🗄️', 'Web server', { w: 70, h: 60, iconSize: 28 });
    s.link('k1', 'lap', 'rt'); s.link('k2', 'ph', 'rt'); s.link('k3', 'tv', 'rt'); s.link('k4', 'rt', 'net'); s.link('k5', 'net', 'srv');
    s.tag('reuse', 590, 385, 'Millions of homes reuse 192.168.1.x', 'plain');
    s.tag('x', 590, 150, '✖ Private source: not routed on the Internet', 'bad');
    s.tag('pub', 590, 310, 'ISP gives the router 1 public IP: ' + PUB, 'good');
    s.tag('nat', 590, 348, 'NAT: source 192.168.1.10  →  ' + PUB, 'note');
    s.packet('pk', 'src 192.168.1.10', '#38bdf8');
  },
  steps: [
    { text: 'IPv4 has only about <b>4.3 billion</b> addresses. That is far fewer than all the phones, laptops and TVs in the world. So <b>public addresses are scarce</b>.',
      run(s) { s.show('few'); } },
    { text: 'So a home gives each device a <b>private address</b> from Lesson 10, like 192.168.1.10. Private addresses are free to use, and millions of homes reuse the same ones.',
      run(s) { ['home', 'lap', 'ph', 'tv', 'rt', 'net', 'srv', 'k1', 'k2', 'k3', 'k4', 'k5', 'reuse'].forEach(n => s.show(n)); } },
    { text: 'But a private address <b>cannot be used on the Internet</b>. Internet routers do not route private addresses, and a reply would not know which of those millions of homes to return to.',
      async run(s, a) { s.setText('pk', 'src 192.168.1.10'); s.at('pk', 'lap'); s.show('pk');
        await s.move('pk', ['lap', 'rt', 'net'], 1800, a); s.show('x'); s.hl('pk'); } },
    { text: 'The fix: the ISP gives the home router <b>one public address</b>. The router uses <b>NAT</b>, Network Address Translation, to swap the private source address for its public one. Now one public address serves the whole home.',
      async run(s, a) { s.hide('x'); s.hl('pk', false); s.show('pub'); s.show('nat');
        s.setText('pk', 'src 192.168.1.10'); s.at('pk', 'lap'); await s.move('pk', ['lap', 'rt'], 1200, a);
        s.setText('pk', 'src ' + PUB); s.hl('rt'); await s.wait(500, a);
        await s.move('pk', ['rt', 'net', 'srv'], 1500, a); s.hide('pk'); s.hl('rt', false); s.hl('srv'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'how',
  title: 'How NAT works: rewrite on the way out, look up the table on the way back',
  build(s) {
    s.tag('in', 200, 40, 'Inside: private addresses', 'plain');
    s.tag('out', 600, 40, 'Outside: public Internet', 'plain');
    s.node('lap', 90, 130, '💻', 'Laptop\n192.168.1.10', SM);
    s.node('rt', 400, 130, '📡', 'Home router (NAT)\npublic IP ' + PUB, SM);
    s.node('srv', 710, 130, '🗄️', 'Web server\n' + SRV, SM);
    s.link('k1', 'lap', 'rt'); s.link('k2', 'rt', 'srv');
    s.tag('hdr', 400, 250, 'Packet: source 192.168.1.10  →  destination ' + SRV, 'note');
    s.tag('sees', 650, 220, '👀 It sees only ' + PUB, 'plain');
    s.tag('tT', 400, 290, 'NAT translation table', 'title');
    s.tag('th', 400, 320, 'Private (inside)    ↔    Public (outside)    ·    Talking to', 'plain');
    s.tag('r1', 400, 352, '192.168.1.10    ↔    ' + PUB + '    ·    ' + SRV, '');
    s.tag('l8', 400, 392, 'Lesson 8: IPs stay the same across hops, EXCEPT where NAT rewrites them', 'good');
    s.packet('pk', 'src 192.168.1.10 · dst ' + SRV, '#38bdf8');
  },
  steps: [
    { text: 'Your laptop opens a website. It builds a packet with <b>its private address as the source</b>, and the web server\'s address as the destination. The packet goes to the home router.',
      async run(s, a) { ['in', 'out', 'lap', 'rt', 'srv', 'k1', 'k2', 'hdr'].forEach(n => s.show(n));
        s.setText('hdr', 'Packet: source 192.168.1.10  →  destination ' + SRV);
        s.setText('pk', 'src 192.168.1.10 · dst ' + SRV); s.at('pk', 'lap'); s.show('pk'); await s.move('pk', ['lap', 'rt'], 1500, a); } },
    { text: 'The router <b>rewrites the source</b> to its own public address, 203.0.113.7. It writes this in its <b>NAT translation table</b>, so it remembers who sent it.',
      run(s) { s.at('pk', 'rt'); s.setText('pk', 'src ' + PUB + ' · dst ' + SRV);
        s.setText('hdr', 'Rewritten: source ' + PUB + '  →  destination ' + SRV);
        ['tT', 'th', 'r1'].forEach(n => s.show(n)); s.hl('r1'); } },
    { text: 'The packet goes out. The web server sees <b>only the router\'s public address</b>. It has no idea that the laptop exists.',
      async run(s, a) { s.hl('r1', false); await s.move('pk', ['rt', [630, 130]], 1500, a); s.show('sees'); s.hl('srv'); } },
    { text: 'The reply comes back to the public address. The router <b>looks it up in the table</b>, rewrites the destination back to 192.168.1.10, and delivers it to the laptop.',
      async run(s, a) { s.hide('sees'); s.hl('srv', false); s.setText('pk', 'src ' + SRV + ' · dst ' + PUB); s.at('pk', [630, 130]); s.show('pk');
        s.setText('hdr', 'Reply: source ' + SRV + '  →  destination ' + PUB);
        await s.move('pk', [[630, 130], 'rt'], 1500, a); s.hl('r1'); await s.wait(500, a);
        s.setText('pk', 'src ' + SRV + ' · dst 192.168.1.10'); s.setText('hdr', 'Translated back: destination 192.168.1.10');
        await s.move('pk', ['rt', 'lap'], 1500, a); s.hl('lap'); } },
    { text: 'Remember Lesson 8: IP addresses stay the same across every hop. The one exception is <b>NAT</b>, which rewrites them at the router. Table entries are removed when the conversation goes quiet.',
      run(s) { s.hl('r1', false); s.hl('lap', false); s.hide('pk'); s.show('l8'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pat',
  title: 'PAT (NAT overload): many devices share one public IP using ports',
  build(s) {
    s.node('lap', 80, 90, '💻', 'Laptop\n192.168.1.10', SM);
    s.node('ph', 80, 205, '📱', 'Phone\n192.168.1.11', SM);
    s.node('tv', 80, 320, '📺', 'Smart TV\n192.168.1.12', SM);
    s.node('rt', 290, 205, '📡', 'Home router\n' + PUB, SM);
    s.node('srv', 720, 100, '🗄️', 'Web server', SM);
    s.link('k1', 'lap', 'rt'); s.link('k2', 'ph', 'rt'); s.link('k3', 'tv', 'rt'); s.link('k4', 'rt', 'srv');
    s.tag('q', 450, 30, 'One public IP, three devices: whose reply is this?', 'note');
    s.tag('tT', 560, 200, 'NAT table with ports (PAT)', 'title');
    s.tag('th', 560, 232, 'Private IP : port     →     Public IP : port', 'plain');
    s.tag('r1', 560, 264, '192.168.1.10 : 50001   →   ' + PUB + ' : 40001', '');
    s.tag('r2', 560, 296, '192.168.1.11 : 50001   →   ' + PUB + ' : 40002', '');
    s.tag('r3', 560, 328, '192.168.1.12 : 52000   →   ' + PUB + ' : 40003', '');
    s.tag('names', 560, 372, 'Also called NAPT or "NAT overload": what home routers do', 'good');
    s.packet('pL', 'from .10 : 50001', '#38bdf8');
    s.packet('pP', 'from .11 : 50001', '#a78bfa');
    s.packet('pT', 'from .12 : 52000', '#fbbf24');
    s.packet('rp', 'to ' + PUB + ' : 40002', '#4ade80');
  },
  steps: [
    { text: 'Now three devices share <b>one public address</b>. Every reply comes back to that same address. So how does the router know which device a reply is for? The answer is <b>ports</b>. A port is a number that marks one conversation on a device. Ports get their own lesson, Lesson 15.',
      run(s) { ['lap', 'ph', 'tv', 'rt', 'srv', 'k1', 'k2', 'k3', 'k4', 'q'].forEach(n => s.show(n)); } },
    { text: 'The laptop sends a packet from port 50001. The router changes the source to its public address and picks a <b>public port</b>, here 40001. It records both in the table.',
      async run(s, a) { s.hide('q'); s.setText('pL', 'from .10 : 50001'); s.at('pL', 'lap'); s.show('pL');
        await s.move('pL', ['lap', 'rt'], 1200, a); s.setText('pL', 'from ' + PUB + ' : 40001');
        ['tT', 'th', 'r1'].forEach(n => s.show(n)); s.hl('r1');
        await s.move('pL', ['rt', [640, 120]], 1300, a); s.hide('pL'); } },
    { text: 'Now the phone sends, and by chance it also uses port 50001. The router gives it a <b>different public port</b>, 40002. So the two conversations never get mixed up.',
      async run(s, a) { s.hide('pL'); s.hl('r1', false); s.setText('pP', 'from .11 : 50001'); s.at('pP', 'ph'); s.show('pP');
        await s.move('pP', ['ph', 'rt'], 1200, a); s.setText('pP', 'from ' + PUB + ' : 40002'); s.show('r2'); s.hl('r2');
        await s.move('pP', ['rt', [640, 120]], 1300, a); s.hide('pP'); } },
    { text: 'The TV sends too, and gets public port 40003. Three devices, <b>one public address</b>, three different ports.',
      async run(s, a) { s.hide('pP'); s.hl('r2', false); s.setText('pT', 'from .12 : 52000'); s.at('pT', 'tv'); s.show('pT');
        await s.move('pT', ['tv', 'rt'], 1200, a); s.setText('pT', 'from ' + PUB + ' : 40003'); s.show('r3'); s.hl('r3');
        await s.move('pT', ['rt', [640, 120]], 1300, a); s.hide('pT'); } },
    { text: 'A reply arrives for public port 40002. The router reads the table, finds the <b>phone</b>, rewrites the destination, and delivers the reply to the phone only.',
      async run(s, a) { s.hide('pT'); s.hl('r3', false); s.setText('rp', 'to ' + PUB + ' : 40002'); s.at('rp', [640, 120]); s.show('rp');
        await s.move('rp', [[640, 120], 'rt'], 1300, a); s.hl('r2'); s.setText('rp', 'to .11 : 50001'); await s.wait(500, a);
        await s.move('rp', ['rt', 'ph'], 1200, a); s.hl('ph'); } },
    { text: 'This is <b>Port Address Translation</b>, also called N A P T, or <b>NAT overload</b>. It is what your home router and your phone\'s hotspot do.',
      run(s) { s.hide('rp'); s.hl('r2', false); s.hl('ph', false); s.show('names'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'types',
  title: 'Three types: static NAT, dynamic NAT and PAT',
  build(s) {
    s.tag('sT', 140, 40, 'Static NAT', 'title');
    s.tag('dT', 400, 40, 'Dynamic NAT', 'title');
    s.tag('pT', 660, 40, 'PAT (NAT overload)', 'title');
    // static
    s.node('sv', 140, 115, '🗄️', 'Server 192.168.1.50', SM);
    s.bar('sb', 140, 240, 180, 34, '203.0.113.10', '#0e7490');
    s.link('sl', [140, 178], [140, 223]);
    s.tag('s1', 140, 290, '1 private ↔ 1 public, fixed', 'plain');
    s.tag('s2', 140, 325, 'Use: a public-facing server', 'note');
    // dynamic
    [['d1', 330, '.11'], ['d2', 400, '.12'], ['d3', 470, '.13']].forEach(([id, x, lb]) => s.node(id, x, 110, '💻', lb, XS));
    s.tag('pool', 400, 278, 'Pool of 2 public IPs', 'plain');
    s.bar('p1', 345, 240, 104, 34, '203.0.113.20', '#6d28d9');
    s.bar('p2', 455, 240, 104, 34, '203.0.113.21', '#6d28d9');
    s.link('dl1', [330, 172], [345, 223], { dashed: true }); s.link('dl2', [400, 172], [455, 223], { dashed: true });
    s.tag('full', 400, 310, '✖ .13 waits: the pool is empty', 'bad');
    s.tag('d4', 400, 343, '1 to 1, only while in use', 'plain');
    // PAT
    [['q1', 590, '.10'], ['q2', 660, '.11'], ['q3', 730, '.12']].forEach(([id, x, lb]) => s.node(id, x, 110, '📱', lb, XS));
    s.bar('qb', 660, 240, 180, 34, PUB, '#15803d');
    ['q1', 'q2', 'q3'].forEach((id, i) => s.link('ql' + i, [590 + i * 70, 172], [600 + i * 60, 223]));
    s.tag('q4', 660, 290, 'Many ↔ 1, told apart by ports', 'plain');
    s.tag('q5', 660, 325, 'Use: home and office routers', 'note');
    s.tag('sum', 400, 390, 'Static = 1:1 fixed  ·  Dynamic = 1:1 from a pool  ·  PAT = many:1 using ports', 'good');
  },
  steps: [
    { text: '<b>Static NAT</b> maps one private address to one public address, <b>permanently</b>. An admin sets it once. It is used when a server inside must always be reachable at the same public address.',
      run(s) { ['sT', 'sv', 'sb', 'sl', 's1', 's2'].forEach(n => s.show(n)); } },
    { text: '<b>Dynamic NAT</b> has a <b>pool</b> of public addresses. A device gets a free one from the pool when it starts talking, and the address goes back to the pool when it is done.',
      run(s) { ['dT', 'd1', 'd2', 'd3', 'pool', 'p1', 'p2', 'dl1', 'dl2', 'd4'].forEach(n => s.show(n)); s.hl('p1'); s.hl('p2'); } },
    { text: 'But it is still <b>one to one</b>. With only two public addresses, the third device must wait until one is free. So dynamic NAT alone does not save many addresses.',
      run(s) { s.hl('p1', false); s.hl('p2', false); s.show('full'); s.hl('d3'); } },
    { text: '<b>Port Address Translation</b> maps <b>many</b> private addresses to <b>one</b> public address, and tells them apart by port numbers. This is the type your home router uses.',
      run(s) { s.hl('d3', false); ['pT', 'q1', 'q2', 'q3', 'qb', 'ql0', 'ql1', 'ql2', 'q4', 'q5'].forEach(n => s.show(n)); s.hl('qb'); } },
    { text: 'In short: static is one to one and fixed. Dynamic is one to one, from a pool. Port Address Translation is many to one, using ports.',
      run(s) { s.hl('qb', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'forwarding',
  title: 'Inbound connections fail by default; port forwarding fixes it',
  build(s) {
    s.node('gs', 110, 120, '🖥️', 'Your game server\n192.168.1.50', SM);
    s.node('lap', 110, 300, '💻', 'Laptop\n192.168.1.10', SM);
    s.node('rt', 420, 200, '📡', 'Home router\n' + PUB, SM);
    s.node('fr', 720, 120, '🧑‍💻', 'Friend on the\nInternet', SM);
    s.link('k1', 'gs', 'rt'); s.link('k2', 'lap', 'rt'); s.link('k3', 'rt', 'fr');
    s.packet('pk', 'to ' + PUB + ' : 7777', '#fbbf24');
    s.tag('drop', 420, 110, '✖ No table row: drop it', 'bad');
    s.tag('why', 590, 290, 'NAT rows are created only by traffic going OUT', 'plain');
    s.tag('rule', 590, 325, '📌 Forward port 7777  →  192.168.1.50 : 7777', 'good');
    s.tag('warn', 400, 392, '⚠ Forward only the ports you need  ·  does not work behind carrier-grade NAT', 'note');
  },
  steps: [
    { text: 'You run a game server on a PC at home, and a friend on the Internet wants to join. The friend can see only your <b>public address</b>, so they send a packet to it, on the game\'s port.',
      async run(s, a) { ['gs', 'lap', 'rt', 'fr', 'k1', 'k2', 'k3'].forEach(n => s.show(n));
        s.at('pk', 'fr'); s.show('pk'); await s.move('pk', ['fr', 'rt'], 1600, a); } },
    { text: 'The router checks its NAT table. There is <b>no row</b> for this packet, because nobody inside started this conversation. The router does not know which device should get it, so it <b>drops</b> it.',
      run(s) { s.at('pk', 'rt'); s.hl('pk'); s.show('drop'); s.show('why'); } },
    { text: 'The fix is <b>port forwarding</b>. You add a fixed rule on the router: anything arriving on port 7777 goes to the game server, at 192.168.1.50.',
      run(s) { s.hide('pk'); s.hl('pk', false); s.show('rule'); s.hl('rule'); } },
    { text: 'Now the same packet arrives, matches the rule, and is <b>forwarded to the game server</b>. Replies go back out through the router as usual.',
      async run(s, a) { s.hide('drop'); s.hl('rule', false); s.at('pk', 'fr'); s.show('pk');
        await s.move('pk', ['fr', 'rt'], 1300, a); s.hl('rt'); s.setText('pk', 'to 192.168.1.50 : 7777'); await s.wait(400, a);
        await s.move('pk', ['rt', 'gs'], 1300, a); s.hl('rt', false); s.hl('gs'); } },
    { text: 'Be careful. Each forwarded port is an <b>open door</b> from the Internet, so forward only what you need. And if your ISP uses carrier grade NAT, a rule on your own router is not enough.',
      run(s) { s.hide('pk'); s.setText('pk', 'to ' + PUB + ' : 7777'); s.hl('gs', false); s.show('warn'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cgnat',
  title: 'Carrier-grade NAT: the ISP adds a second NAT',
  build(s) {
    s.area('hA', 130, 120, 220, 160, '🏠 Home A', '');
    s.area('hB', 130, 310, 220, 150, '🏠 Home B', '');
    s.node('dA', 75, 125, '💻', '192.168.1.10', XS);
    s.node('rA', 185, 125, '📡', 'Router\n100.64.0.21', XS);
    s.node('dB', 75, 315, '📱', '192.168.1.10', XS);
    s.node('rB', 185, 315, '📡', 'Router\n100.64.0.22', XS);
    s.node('cg', 450, 215, '🏢', 'ISP carrier-grade NAT\n203.0.113.50', { w: 90, h: 64, iconSize: 30 });
    s.node('srv', 710, 215, '🗄️', 'Web server', SM);
    s.link('a1', 'dA', 'rA'); s.link('b1', 'dB', 'rB'); s.link('a2', 'rA', 'cg'); s.link('b2', 'rB', 'cg'); s.link('c1', 'cg', 'srv');
    s.tag('isp', 450, 110, 'ISP network: 100.64.0.0/10', 'note');
    s.tag('share', 590, 320, 'Both homes share 203.0.113.50', 'good');
    s.tag('mob', 590, 352, 'Very common on mobile data', 'plain');
    s.tag('two', 450, 30, 'Two NATs in a row = "double NAT"', '');
    s.tag('rfc', 500, 395, '100.64.0.0/10 = shared address space (RFC 6598), not RFC 1918 private', 'plain');
    s.packet('pA', 'src 192.168.1.10', '#38bdf8');
    s.packet('pB', 'src 192.168.1.10', '#a78bfa');
  },
  steps: [
    { text: 'Even ISPs do not have enough public IPv4 addresses for every customer. So many ISPs add <b>one more NAT inside their own network</b>. This is called <b>carrier grade NAT</b>.',
      run(s) { ['hA', 'hB', 'dA', 'rA', 'dB', 'rB', 'cg', 'srv', 'a1', 'b1', 'a2', 'b2', 'c1'].forEach(n => s.show(n)); } },
    { text: 'Home A\'s packet is <b>translated twice</b>. First, the home router changes the private address to an address given by the ISP. Then the ISP\'s big NAT changes it to a real public address.',
      async run(s, a) { s.setText('pA', 'src 192.168.1.10'); s.at('pA', 'dA'); s.show('pA');
        await s.move('pA', ['dA', 'rA'], 900, a); s.setText('pA', 'src 100.64.0.21'); await s.wait(400, a);
        await s.move('pA', ['rA', 'cg'], 1100, a); s.setText('pA', 'src 203.0.113.50'); await s.wait(400, a);
        await s.move('pA', ['cg', 'srv'], 1100, a); s.hide('pA'); } },
    { text: 'Home B does the same, and ends up with the <b>same public address</b>. So many customers share one public IP address, told apart by ports.',
      async run(s, a) { s.hide('pA'); s.setText('pB', 'src 192.168.1.10'); s.at('pB', 'dB'); s.show('pB');
        await s.move('pB', ['dB', 'rB'], 900, a); s.setText('pB', 'src 100.64.0.22'); await s.wait(400, a);
        await s.move('pB', ['rB', 'cg'], 1100, a); s.setText('pB', 'src 203.0.113.50'); await s.wait(400, a);
        await s.move('pB', ['cg', 'srv'], 1100, a); s.hide('pB'); s.show('share'); s.hl('cg'); } },
    { text: 'The ISP side uses a special range, 100.64.0.0 slash 10, called <b>shared address space</b>. It is not one of the private ranges from Lesson 10, and it is not reachable from the Internet either.',
      run(s) { s.hide('pB'); s.hl('cg', false); s.show('isp'); s.show('rfc'); } },
    { text: 'Two NAT devices in a row is called <b>double NAT</b>. Behind carrier grade NAT, port forwarding on your own router does not help, and a what is my IP website shows an address shared with others. It is very common on mobile data.',
      run(s) { s.show('two'); s.show('mob'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'p2p',
  title: 'Why NAT breaks peer-to-peer apps, and how STUN and TURN help',
  build(s) {
    s.node('as', 80, 200, '👩', 'Asha\n192.168.1.10', SM);
    s.node('nA', 230, 200, '📡', 'NAT A\n' + PUB, SM);
    s.node('nB', 570, 200, '📡', 'NAT B\n198.51.100.9', SM);
    s.node('rv', 720, 200, '👨', 'Ravi\n10.0.0.5', SM);
    s.node('st', 400, 80, '🛰️', 'STUN server', SM);
    s.node('tu', 400, 330, '🔁', 'TURN relay server', SM);
    s.link('l1', 'as', 'nA'); s.link('l2', 'nA', 'nB'); s.link('l3', 'nB', 'rv');
    s.link('s1', 'nA', 'st', { dashed: true }); s.link('s2', 'nB', 'st', { dashed: true });
    s.link('t1', 'nA', 'tu', { dashed: true }); s.link('t2', 'nB', 'tu', { dashed: true });
    s.tag('goal', 400, 200, 'Direct call?', 'note');
    s.tag('drop', 570, 130, '✖ No row: dropped', 'bad');
    s.tag('punch', 400, 165, '"Hole punching": both send at once', 'good');
    s.tag('apps', 400, 22, 'Video calls · online games · VoIP use STUN / TURN', 'good');
    s.packet('p1', 'Call?', '#fbbf24');
    s.packet('sA', 'you are ' + PUB + ' : 40001', '#4ade80');
    s.packet('sB', 'you are 198.51.100.9 : 61000', '#4ade80');
    s.packet('pa', 'Hi Ravi', '#38bdf8');
    s.packet('pb', 'Hi Asha', '#a78bfa');
    s.packet('rl', 'via relay', '#f472b6');
  },
  steps: [
    { text: 'Asha and Ravi want a <b>direct video call</b>. Each one sits behind a router that does NAT. Each knows only its own private address, not the public address that the world sees.',
      run(s) { ['as', 'nA', 'nB', 'rv', 'l1', 'l2', 'l3', 'goal'].forEach(n => s.show(n)); } },
    { text: 'Asha sends a packet to Ravi\'s public address. But NAT B has <b>no table row</b> for it, because Ravi never started this conversation. So it is dropped. This is why NAT breaks many <b>peer to peer</b> apps.',
      async run(s, a) { s.at('p1', 'as'); s.show('p1'); await s.move('p1', ['as', 'nA', 'nB'], 1800, a); s.hl('p1'); s.show('drop'); } },
    { text: 'The fix starts with <b>STUN</b>. Each side asks a STUN server on the Internet: what public address and port do you see for me? Then the app swaps these addresses between the two.',
      async run(s, a) { s.hide('p1'); s.hl('p1', false); s.hide('drop'); s.hide('goal'); ['st', 's1', 's2'].forEach(n => s.show(n));
        s.at('sA', 'st'); s.at('sB', 'st'); s.show('sA'); s.show('sB');
        await Promise.all([s.move('sA', ['st', 'nA', 'as'], 1800, a), s.move('sB', ['st', 'nB', 'rv'], 1800, a)]);
        s.hide('sA'); s.hide('sB'); } },
    { text: 'Now both send to each other <b>at the same moment</b>. Each outgoing packet creates a row in its own NAT, so the other side\'s packet is let in. This trick is called <b>hole punching</b>, and it often works.',
      async run(s, a) { s.hide('sA'); s.hide('sB'); s.show('punch'); s.at('pa', 'as'); s.at('pb', 'rv'); s.show('pa'); s.show('pb');
        await Promise.all([s.move('pa', ['as', 'nA', 'nB', 'rv'], 2200, a), s.move('pb', ['rv', 'nB', 'nA', 'as'], 2200, a)]);
        s.hide('pa'); s.hide('pb'); s.hl('as'); s.hl('rv'); } },
    { text: 'When it fails, for example with some strict NAT devices, a <b>TURN relay server</b> in the middle forwards all the traffic. It always works, but it is slower, and the relay costs money to run.',
      async run(s, a) { s.hide('pa'); s.hide('pb'); s.hl('as', false); s.hl('rv', false); s.hide('punch'); ['tu', 't1', 't2'].forEach(n => s.show(n));
        s.at('rl', 'as'); s.show('rl'); await s.move('rl', ['as', 'nA', 'tu', 'nB', 'rv'], 2600, a); s.hide('rl'); s.hl('tu'); } },
    { text: 'Video calls, online games and voice over IP apps use these tricks every day. With IPv6, devices can have their own public addresses, so much less of this is needed. A firewall still protects them.',
      run(s) { s.hide('rl'); s.hl('tu', false); s.show('apps'); } },
  ]
},

];
