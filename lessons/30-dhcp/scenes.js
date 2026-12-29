/* Lesson 30: DHCP: animated scenes
 * Facts used: RFC 2131 (DORA message meanings, Table 2; client broadcasts use source IP 0;
 * client -> server port 67, server -> client port 68; Offer/ACK broadcast or unicast by the broadcast flag;
 * DHCPREQUEST is broadcast with a server identifier; T1 = 0.5 and T2 = 0.875 of the lease, renew = unicast,
 * rebind = broadcast; expiry -> INIT; DHCPRELEASE optional; DHCPNAK / DHCPDECLINE meanings;
 * giaddr chooses the subnet; manual allocation = reservation),
 * Microsoft Learn "DHCP Basics" (capture: Discover and Request 0.0.0.0 -> 255.255.255.255; why the Request is broadcast),
 * Microsoft Learn "Determining Lease Duration" (new scope default = 8 days),
 * Microsoft Learn "Troubleshooting guide for DHCP" (renew at 50%, rebind at 87.5%, relay agent / IP Helper, APIPA),
 * Cisco IOS DHCP relay agent guide (routers don't forward broadcasts; relay sets giaddr and unicasts via ip helper-address),
 * Microsoft Learn ipconfig reference (/all, /release sends DHCPRELEASE, /renew), RFC 3927 (169.254/16).
 * All addresses are private example addresses.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const XS = { w: 56, h: 46, iconSize: 22 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }
/* send along a path of points */
async function flyPath(s, id, path, ms, a, keep) { s.at(id, path[0]); s.show(id); await s.move(id, path, ms, a); if (!keep) s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'manual',
  title: 'Without DHCP: typing settings by hand on every device (and the IP conflict it causes)',
  build(s) {
    s.tag('t0', 400, 38, 'Every device needs 4 settings: IP address · subnet mask · gateway · DNS', 'title');
    const D = [['d1', 200, '💻'], ['d2', 300, '💻'], ['d3', 400, '📱'], ['d4', 500, '💻'], ['d5', 600, '🖨️'], ['d6', 700, '📱']];
    D.forEach(([id, x, ic]) => s.node(id, x, 190, ic, '', XS));
    s.node('adm', 80, 190, '⌨️', 'Admin, by hand', XS);
    s.node('srv', 80, 190, '🗄️', 'DHCP server', XS);
    const MAN = ['.21', '.22', '.23', '.24', '.22', '.26'];
    D.forEach(([id, x], i) => {
      s.tag('m' + (i + 1), x, 245, MAN[i], 'plain');
      s.tag('g' + (i + 1), x, 245, '.' + (21 + i), 'good');
      s.packet('k' + (i + 1), 'typing…', '#fde68a');
      s.packet('p' + (i + 1), 'IP + mask + gw + DNS', '#86efac');
    });
    s.tag('x2', 300, 245, '.22 ✖', 'bad');
    s.tag('x5', 600, 245, '.22 ✖', 'bad');
    s.tag('net', 450, 285, 'All addresses here are 192.168.1.x (network 192.168.1.0/24)', 'plain');
    s.tag('pool', 95, 285, 'Pool: .21 – .199', 'note');
    s.tag('slow', 400, 322, '300 devices × 4 settings = 1,200 entries to type by hand', 'note');
    s.tag('conf', 400, 356, 'Laptop 2 and the printer both use 192.168.1.22 → IP conflict', 'bad');
    s.tag('tbl', 400, 356, 'Lease table: each address → exactly one device (by its MAC)', 'good');
    s.tag('big', 400, 390, 'DHCP: automatic · correct · no duplicate addresses', 'big');
  },
  steps: [
    { text: 'Before a device can use a network, it needs four settings: an <b>IP address</b>, a <b>subnet mask</b>, a <b>default gateway</b> and a <b>DNS server</b>. Lessons 9, 11 and 29 explain each one.',
      run(s) { showAll(s, ['t0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'net']); } },
    { text: 'Without DHCP, an admin types these by hand on every device. That is fine for three computers. For an office of three hundred, or for phones that join and leave all day, it is slow and full of mistakes.',
      async run(s, a) { s.show('adm');
        for (let i = 1; i <= 6; i++) { const x = 100 + 100 * i;
          await flyPath(s, 'k' + i, [[80, 190], [x, 140], [x, 190]], 420, a); s.show('m' + i); }
        s.show('slow'); } },
    { text: 'One small typo, and two devices get the same address. This is an <b>IP address conflict</b>. One or both of them lose their connection, and the cause is hard to find.',
      run(s) { s.hl('d2'); s.hl('d5'); s.hide('m2'); s.hide('m5'); s.show('x2'); s.show('x5'); s.show('conf'); } },
    { text: 'DHCP fixes this. One server keeps a <b>pool</b> of free addresses. Each device simply asks, and automatically gets a complete and correct set of settings.',
      async run(s, a) { hideAll(s, ['adm', 'slow', 'conf', 'x2', 'x5', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6']); s.hl('d2', false); s.hl('d5', false);
        s.show('srv'); s.show('pool');
        await Promise.all([1, 2, 3, 4, 5, 6].map(i => { const x = 100 + 100 * i; return flyPath(s, 'p' + i, [[80, 190], [x, 140], [x, 190]], 1300, a); }));
        showAll(s, ['g1', 'g2', 'g3', 'g4', 'g5', 'g6']); } },
    { text: 'The server remembers which device has which address, so it never gives the same address twice. When a device leaves, its address goes back to the pool. That is why almost every network uses DHCP.',
      run(s) { s.show('tbl'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dora',
  title: 'DORA: Discover, Offer, Request, Acknowledge. How a new laptop gets its address',
  build(s) {
    s.node('cl', 100, 190, '💻', 'New laptop', SM);
    s.node('sv', 700, 190, '📶', 'Router = DHCP server\n192.168.1.1', SM);
    s.node('ph', 330, 90, '📱', 'Phone', XS);
    s.node('tv', 470, 90, '📺', 'Smart TV', XS);
    s.link('ln', 'cl', 'sv', { dashed: true });
    s.tag('stp', 400, 28, '', 'title');
    s.tag('cip', 100, 272, 'IP: none (0.0.0.0)', 'bad');
    s.tag('cip2', 100, 272, 'IP: 192.168.1.23 ✔', 'good');
    s.tag('ig1', 330, 160, 'ignores', 'plain');
    s.tag('ig2', 470, 160, 'ignores', 'plain');
    s.tag('lt', 690, 282, 'Lease: .23 → laptop MAC', 'good');
    s.tag('f1', 400, 292, '', 'plain');
    s.tag('f2', 400, 320, '', 'plain');
    s.tag('f3', 400, 350, '', 'note');
    s.packet('d1', 'DISCOVER', '#fbbf24'); s.packet('d2', 'DISCOVER', '#fbbf24'); s.packet('d3', 'DISCOVER', '#fbbf24');
    s.packet('of', 'OFFER: 192.168.1.23', '#4ade80');
    s.packet('r1', 'REQUEST: .23 please', '#38bdf8'); s.packet('r2', 'REQUEST', '#38bdf8'); s.packet('r3', 'REQUEST', '#38bdf8');
    s.packet('ak', 'ACK: .23 is yours, 1 day', '#c4b5fd');
    s.tag('big', 400, 390, 'D → O → R → A  ·  client, server, client, server', 'big');
  },
  steps: [
    { text: 'A laptop joins your home Wi-Fi. It is connected, but it has <b>no IP address yet</b>. It will get one in four messages: Discover, Offer, Request and Acknowledge. Take the first letters, and you get <b>DORA</b>.',
      run(s) { showAll(s, ['cl', 'sv', 'ph', 'tv', 'ln', 'cip']); s.setText('stp', 'DORA = Discover · Offer · Request · Acknowledge'); s.show('stp'); } },
    { text: '<b>Discover.</b> The laptop asks everyone: is there a DHCP server here? It has no address, so its source is 0.0.0.0. It sends to the <b>broadcast</b> address, which every device on the local network receives. It goes from UDP port 68 to port 67.',
      async run(s, a) { s.setText('stp', '1 · DISCOVER: client → everyone (broadcast)');
        s.setText('f1', 'From 0.0.0.0 : 68   →   To 255.255.255.255 : 67'); s.show('f1');
        s.setText('f2', 'Destination MAC FF:FF:FF:FF:FF:FF · UDP · carries the laptop\'s MAC'); s.show('f2');
        await Promise.all([fly(s, 'd1', 'cl', 'sv', 1500, a), fly(s, 'd2', 'cl', 'ph', 1100, a), fly(s, 'd3', 'cl', 'tv', 1300, a)]);
        s.show('ig1'); s.show('ig2'); s.hl('sv'); } },
    { text: 'The phone and the TV are not DHCP servers, so they ignore it. The router is. It picks a free address from its pool, here 192.168.1.23, and sends an <b>Offer</b>: the address, the subnet mask, the gateway, the DNS server and the lease time.',
      async run(s, a) { s.hide('ig1'); s.hide('ig2'); s.setText('stp', '2 · OFFER: server → client');
        s.setText('f1', 'From 192.168.1.1 : 67   →   To the laptop : 68');
        s.setText('f2', 'Offer: IP .23 · mask /24 · gateway .1 · DNS .1 · lease 1 day (example)');
        s.setText('f3', 'Sent as a broadcast, or unicast to the laptop\'s MAC address'); s.show('f3');
        await fly(s, 'of', 'sv', 'cl', 1600, a); s.hl('sv', false); s.hl('cl'); } },
    { text: '<b>Request.</b> The laptop answers: yes, I want 192.168.1.23, from this server. It still has no address of its own, so this is a broadcast too. That way, every DHCP server on the network learns which offer was accepted.',
      async run(s, a) { s.hl('cl', false); s.setText('stp', '3 · REQUEST: client → everyone (broadcast)');
        s.setText('f1', 'From 0.0.0.0 : 68   →   To 255.255.255.255 : 67');
        s.setText('f2', 'Request: I accept 192.168.1.23 from server 192.168.1.1');
        s.setText('f3', 'Still broadcast: the client has no IP address yet');
        await Promise.all([fly(s, 'r1', 'cl', 'sv', 1500, a), fly(s, 'r2', 'cl', 'ph', 1100, a), fly(s, 'r3', 'cl', 'tv', 1300, a)]); s.hl('sv'); } },
    { text: '<b>Acknowledge.</b> The router confirms: the address is yours for one day. It records the lease against the laptop\'s MAC address. Now the laptop sets its IP address, mask, gateway and DNS, and it is online.',
      async run(s, a) { s.setText('stp', '4 · ACK: server → client');
        s.setText('f1', 'From 192.168.1.1 : 67   →   To the laptop : 68');
        s.setText('f2', 'ACK: 192.168.1.23 is yours for 1 day · the lease starts now');
        s.setText('f3', 'The laptop configures IP, mask, gateway, DNS → online');
        await fly(s, 'ak', 'sv', 'cl', 1600, a); s.hl('sv', false);
        s.hide('cip'); s.show('cip2'); s.show('lt'); s.hl('cl'); } },
    { text: 'Remember the order: Discover, Offer, Request, Acknowledge. Client, server, client, server. All four travel over <b>UDP</b>, between port 68 on the client and port 67 on the server.',
      run(s) { s.hl('cl', false); s.setText('stp', 'DORA done: 4 UDP messages, client port 68 ⇄ server port 67'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'broadcast',
  title: 'Why broadcast? Why UDP? And what happens when two DHCP servers answer',
  build(s) {
    s.node('cl', 110, 175, '💻', 'New laptop', SM);
    s.node('sA', 690, 95, '🗄️', 'DHCP server A', SM);
    s.node('sB', 690, 245, '🗄️', 'DHCP server B', SM);
    s.link('la', 'cl', 'sA', { dashed: true }); s.link('lb', 'cl', 'sB', { dashed: true });
    s.tag('q', 165, 268, 'No IP yet · server address unknown', 'note');
    s.tag('pt', 400, 175, 'UDP · client port 68 ⇄ server port 67', 'plain');
    s.tag('lx', 400, 108, '✖ lost', 'bad');
    s.tag('hA', 690, 172, '', 'note');
    s.tag('hB', 690, 322, '', 'note');
    s.tag('r1', 380, 352, '', 'bad');
    s.tag('rn', 380, 352, '', 'note');
    s.tag('r2', 380, 390, 'UDP: one datagram to everyone, no connection needed ✔', 'good');
    s.packet('dA', 'DISCOVER', '#fbbf24'); s.packet('dB', 'DISCOVER', '#fbbf24');
    s.packet('dl', 'DISCOVER', '#fbbf24');
    s.packet('dA2', 'DISCOVER (again)', '#fbbf24'); s.packet('dB2', 'DISCOVER (again)', '#fbbf24');
    s.packet('oA', 'OFFER .23 (from A)', '#4ade80'); s.packet('oB', 'OFFER .57 (from B)', '#4ade80');
    s.packet('rA', 'REQUEST: A\'s .23', '#38bdf8'); s.packet('rB', 'REQUEST: A\'s .23', '#38bdf8');
    s.packet('aA', 'ACK .23 ✔', '#c4b5fd');
    s.tag('big', 400, 390, 'Broadcast: no IP, server unknown · UDP: TCP can\'t broadcast', 'big');
  },
  steps: [
    { text: 'Why must the first message be a <b>broadcast</b>? The laptop has no IP address, and it does not know where any DHCP server is. You cannot post a letter to someone whose address you don\'t know. So it calls out to everyone on the local network.',
      async run(s, a) { showAll(s, ['cl', 'sA', 'sB', 'la', 'lb', 'q']);
        await Promise.all([fly(s, 'dA', 'cl', 'sA', 1500, a), fly(s, 'dB', 'cl', 'sB', 1500, a)]); } },
    { text: 'Why <b>UDP</b> and not TCP? TCP needs a connection between two known addresses, set up with a handshake, as in Lesson 26. The laptop has neither. UDP can send one datagram to everyone, with no connection at all. Servers listen on port 67, and clients on port 68.',
      run(s) { s.show('pt'); s.setText('r1', 'TCP: needs two known endpoints and a handshake ✖ cannot broadcast'); s.show('r1'); s.show('r2'); } },
    { text: 'UDP does not resend lost messages. So DHCP handles loss itself. If no offer comes back, the laptop waits a little and sends the Discover again.',
      async run(s, a) { s.hide('r2'); s.hide('r1'); s.setText('rn', 'Lost? UDP won\'t resend, so the DHCP client times out and sends Discover again'); s.show('rn');
        await fly(s, 'dl', 'cl', [400, 135], 800, a); s.show('lx'); await s.wait(600, a);
        await Promise.all([fly(s, 'dA2', 'cl', 'sA', 1400, a), fly(s, 'dB2', 'cl', 'sB', 1400, a)]); } },
    { text: 'Now suppose the network has <b>two DHCP servers</b>, for backup. Both hear the Discover, and both send an Offer. Each one holds its offered address for this laptop.',
      async run(s, a) { s.hide('lx'); s.setText('rn', 'Two servers → two offers. The client accepts only one.');
        await Promise.all([fly(s, 'oA', 'sA', 'cl', 1500, a), fly(s, 'oB', 'sB', 'cl', 1700, a)]);
        s.setText('hA', 'holding .23 for laptop'); s.show('hA'); s.setText('hB', 'holding .57 for laptop'); s.show('hB'); } },
    { text: 'The laptop accepts server A\'s offer and <b>broadcasts</b> its Request, naming server A. Server A sends the ACK. Server B sees that it was not chosen, and puts its address back in the pool. That is why the Request is a broadcast too.',
      async run(s, a) { s.setText('rn', 'The Request is broadcast and names server A, so B knows it was not chosen');
        await Promise.all([fly(s, 'rA', 'cl', 'sA', 1400, a), fly(s, 'rB', 'cl', 'sB', 1400, a)]);
        s.setText('hB', 'not chosen → .57 freed'); s.hl('sA');
        await fly(s, 'aA', 'sA', 'cl', 1400, a); s.setText('hA', 'chosen → sent ACK ✔'); s.hl('sA', false); } },
    { text: 'So: broadcast, because the client has no IP address and does not know the server. UDP, because TCP cannot broadcast. And the broadcast Request tells every server which offer won.',
      run(s) { s.hide('r2'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'lease',
  title: 'The lease: renew at 50%, rebind at 87.5%, expire at 100%, or release early',
  build(s) {
    s.bar('tl', 400, 95, 640, 30, 'Lease: 8 days (Windows Server default)', '#1e40af');
    s.packet('now', 'now ▼', '#f472b6');
    s.tag('m0', 80, 130, 'day 0: ACK', 'plain');
    s.tag('m1', 400, 130, 'day 4 · T1 = 50%', 'note');
    s.tag('m2', 640, 130, 'day 7 · T2 = 87.5%', 'note');
    s.tag('m3', 715, 28, 'day 8: lease ends', 'bad');
    s.node('cl', 150, 265, '💻', 'Laptop (192.168.1.23)', SM);
    s.node('sv', 630, 215, '🗄️', 'DHCP server', SM);
    s.node('sv2', 630, 310, '🗄️', 'Another DHCP server', SM);
    s.link('l1', 'cl', 'sv', { dashed: true }); s.link('l2', 'cl', 'sv2', { dashed: true });
    s.tag('x1', 728, 215, '✖ down', 'bad'); s.tag('x2', 728, 310, '✖ down', 'bad');
    s.tag('msg', 360, 160, '', 'note');
    s.tag('dec', 360, 192, 'DECLINE: client says no (ARP: address already in use)', 'plain');
    s.tag('exp', 150, 348, '✖ lease expired', 'bad');
    s.packet('rq', 'REQUEST (unicast)', '#38bdf8'); s.packet('ak', 'ACK ✔', '#c4b5fd');
    s.packet('rqF', 'REQUEST (unicast)', '#38bdf8');
    s.packet('rb1', 'REQUEST (broadcast)', '#38bdf8'); s.packet('rb2', 'REQUEST (broadcast)', '#38bdf8');
    s.packet('ak2', 'ACK ✔', '#c4b5fd');
    s.packet('rel', 'RELEASE .23', '#cbd5e1');
    s.tag('big', 400, 390, 'Renew 50% (unicast) · Rebind 87.5% (broadcast) · Expire 100%', 'big');
  },
  steps: [
    { text: 'The address is not given forever. It is a <b>lease</b>, a loan for a fixed time. Here the lease is 8 days, which is the default for a new scope on a Windows DHCP server. The admin can make it shorter or longer.',
      run(s) { showAll(s, ['tl', 'm0', 'm3', 'cl', 'sv', 'sv2', 'l1', 'l2']); s.at('now', [80, 60]); s.show('now');
        s.setText('msg', 'Lease = a loan of the address for a fixed time'); s.show('msg'); } },
    { text: 'At half the lease, a time called T1, the laptop <b>renews</b>. It already has an address, so it sends a Request straight to the same server, as <b>unicast</b>. The server replies with an ACK, and the 8-day clock starts again. This happens silently. You never notice it.',
      async run(s, a) { await s.move('now', [[80, 60], [400, 60]], 1200, a); s.show('m1');
        s.setText('msg', 'Renew at T1: unicast Request → ACK → a fresh 8 days');
        await fly(s, 'rq', 'cl', 'sv', 1200, a); await fly(s, 'ak', 'sv', 'cl', 1200, a);
        await s.move('now', [[400, 60], [80, 60]], 700, a); } },
    { text: 'Now suppose that server has gone down. The renewal gets no answer, and the laptop keeps trying. At 87.5 percent of the lease, called T2, it gives up on that server and <b>broadcasts</b> its Request to any DHCP server. This is called <b>rebinding</b>. Here another server answers.',
      async run(s, a) { s.show('x1'); s.setText('msg', 'Renew fails: the original server does not answer');
        await s.move('now', [[80, 60], [400, 60]], 900, a);
        await fly(s, 'rqF', 'cl', 'sv', 1000, a);
        await s.move('now', [[400, 60], [640, 60]], 900, a); s.show('m2');
        s.setText('msg', 'Rebind at T2: broadcast Request → any server may answer');
        await Promise.all([fly(s, 'rb1', 'cl', 'sv', 1200, a), fly(s, 'rb2', 'cl', 'sv2', 1200, a)]);
        await fly(s, 'ak2', 'sv2', 'cl', 1200, a); } },
    { text: 'And if no server answers at all? When the lease ends, the laptop must stop using the address, and start again from the beginning, with a Discover.',
      async run(s, a) { s.show('x2'); s.at('now', [640, 60]); s.setText('msg', 'Lease ends: stop using .23 → start DORA again (Discover)');
        await s.move('now', [[640, 60], [720, 60]], 900, a); s.show('exp'); } },
    { text: 'A device can also give its address back early, with a <b>Release</b>. Typing ipconfig slash release on Windows does exactly this. Release is optional. If a phone just walks away, its lease simply runs out, and the address returns to the pool.',
      async run(s, a) { hideAll(s, ['x1', 'x2', 'exp']); s.at('now', [240, 60]);
        s.setText('msg', 'Release: give the address back early (ipconfig /release)');
        await fly(s, 'rel', 'cl', 'sv', 1400, a); } },
    { text: 'Two more replies to know. A <b>NAK</b> is the server saying no. For example, your laptop asks to keep its home address while it is on college Wi-Fi. A <b>DECLINE</b> is the client saying no, because it found, using ARP, that the offered address is already in use.',
      run(s) { s.setText('msg', 'NAK: server says no (e.g. you ask for your home address on college Wi-Fi)'); s.show('dec'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'relay',
  title: 'DHCP relay agent: one DHCP server for many subnets',
  build(s) {
    s.area('aA', 165, 200, 290, 216, 'Floor 1 · 10.1.1.0/24', '');
    s.area('aS', 640, 200, 280, 216, 'Server room · 10.9.9.0/24', '');
    s.node('cl', 110, 200, '💻', 'Laptop (no IP yet)', SM);
    s.node('rt', 405, 200, '🔀', 'Router = relay agent\n10.1.1.1 | 10.9.9.1', SM);
    s.node('sv', 660, 200, '🗄️', 'DHCP server\n10.9.9.10', SM);
    s.link('l1', 'cl', 'rt'); s.link('l2', 'rt', 'sv');
    s.tag('help', 405, 60, 'Cisco: ip helper-address 10.9.9.10', 'plain');
    s.tag('pool', 640, 289, '10.1.1.0/24 pool → 10.1.1.50', 'good');
    s.tag('stop', 400, 323, '✖ Routers don\'t forward broadcasts: the Discover stops here', 'bad');
    s.tag('r1', 400, 323, '', 'note');
    s.tag('r2', 400, 354, '', 'note');
    s.packet('d1', 'DISCOVER (broadcast)', '#fbbf24');
    s.packet('d2', 'DISCOVER · giaddr 10.1.1.1', '#fbbf24');
    s.packet('o1', 'OFFER 10.1.1.50', '#4ade80'); s.packet('o2', 'OFFER 10.1.1.50', '#4ade80');
    s.tag('big', 400, 390, 'Relay agent: broadcast in → unicast to the server', 'big');
  },
  steps: [
    { text: 'In a company, the DHCP server usually sits in one central place, not on every floor. But a Discover is a broadcast, and <b>routers do not forward broadcasts</b>. So without help, the laptop\'s call stops at the router.',
      async run(s, a) { showAll(s, ['aA', 'aS', 'cl', 'rt', 'sv', 'l1', 'l2']);
        await fly(s, 'd1', 'cl', [362, 200], 1400, a, true);
        s.show('stop'); } },
    { text: 'The fix is a <b>DHCP relay agent</b>, usually a feature of the router on each floor. On Cisco routers, you turn it on with the IP helper address command, and give it the DHCP server\'s address.',
      run(s) { s.hl('rt'); s.show('help'); s.hide('stop'); s.setText('r1', 'Relay agent = a router feature that forwards DHCP to a server on another subnet'); s.show('r1'); } },
    { text: 'The relay catches the broadcast. It writes its own address on this floor, 10.1.1.1, into a field called the <b>gateway address</b>. Then it sends the message to the server as a normal <b>unicast</b>.',
      async run(s, a) { s.hide('d1'); s.setText('r2', 'giaddr = 10.1.1.1 · sent by unicast to 10.9.9.10'); s.show('r2');
        await fly(s, 'd2', 'rt', 'sv', 1500, a); s.hl('rt', false); s.hl('sv'); } },
    { text: 'The gateway address tells the server which floor the request came from. So it picks an address from that floor\'s pool, here 10.1.1.50, not from the server room\'s own network.',
      run(s) { s.show('pool'); s.setText('r2', 'Server: giaddr is on 10.1.1.0/24 → offer an address from that pool'); } },
    { text: 'The Offer goes back to the relay, and the relay delivers it to the laptop. The Request and the ACK travel the same way. Now one DHCP server can serve every floor and every subnet.',
      async run(s, a) { s.hl('sv', false); await fly(s, 'o1', 'sv', 'rt', 1200, a); await fly(s, 'o2', 'rt', 'cl', 1200, a);
        s.setText('r1', 'Offer, Request and ACK all pass through the relay'); s.setText('r2', 'One central DHCP server, many subnets'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'reserve',
  title: 'Dynamic address, DHCP reservation, or static IP?',
  build(s) {
    s.node('sv', 400, 80, '🗄️', 'DHCP server', SM);
    s.tag('pool', 190, 80, 'Pool: .20 – .199', 'note');
    s.tag('res', 620, 80, 'Reservation: printer\'s MAC → .50', 'good');
    s.node('lp', 130, 235, '💻', 'Laptop', SM);
    s.node('ph', 300, 235, '📱', 'Phone', SM);
    s.node('pr', 490, 235, '🖨️', 'Printer', SM);
    s.node('fs', 670, 235, '🗄️', 'File server', SM);
    s.tag('lpT', 130, 318, '.23 → next week .31', 'plain');
    s.tag('phT', 300, 318, '.24 → maybe .40', 'plain');
    s.tag('prT', 490, 318, '.50 every time', 'good');
    s.tag('fsT', 670, 318, '.10 typed on it', 'note');
    s.packet('pl', 'any free IP', '#86efac'); s.packet('pp', 'any free IP', '#86efac');
    s.packet('pr1', '.50 (reserved)', '#4ade80');
    s.tag('r1', 400, 357, '', 'note');
    s.tag('big', 400, 390, 'Dynamic · Reservation (MAC → IP) · Static (by hand)', 'big');
  },
  steps: [
    { text: 'Most devices take whatever address is free in the pool. This is <b>dynamic</b> allocation. A laptop might get an address ending in 23 today, and one ending in 31 next week. For phones and laptops, that is perfectly fine.',
      async run(s, a) { showAll(s, ['sv', 'pool', 'lp', 'ph']);
        await Promise.all([fly(s, 'pl', 'sv', 'lp', 1300, a), fly(s, 'pp', 'sv', 'ph', 1200, a)]); s.show('lpT'); s.show('phT'); } },
    { text: 'But some devices must always be found at the same address. A printer is a good example. Every computer in the office sends its print jobs to the printer\'s address.',
      run(s) { s.show('pr'); s.hl('pr'); s.setText('r1', 'Printer at a new address = nobody can print'); s.show('r1'); } },
    { text: 'One answer is a <b>DHCP reservation</b>. On the DHCP server you say: this MAC address always gets this IP address. The printer is still a normal DHCP client, but it receives the address ending in 50 every time.',
      async run(s, a) { s.show('res'); await fly(s, 'pr1', 'sv', 'pr', 1400, a); s.show('prT'); s.hl('pr', false);
        s.setText('r1', 'Reservation (RFC 2131 calls it manual allocation): fixed IP, still given by DHCP'); } },
    { text: 'The other answer is a <b>static IP</b>, typed by hand on the device itself, with no DHCP at all. Routers and servers often use one. Keep static addresses outside the DHCP pool, or the server may hand the same address to another device.',
      run(s) { s.show('fs'); s.show('fsT'); s.setText('r1', 'Static: typed on the device · keep it outside the pool → no conflict'); } },
    { text: 'Why do many admins prefer a reservation for a printer? Everything is managed in one place, the server never gives that address to anyone else, and if the gateway or DNS changes, the printer picks up the new settings at its next renewal.',
      run(s) { s.setText('r1', 'Reservation = fixed address, still managed centrally by DHCP'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fail',
  title: 'When DHCP fails: a 169.254 address (APIPA), and how to check and retry with ipconfig',
  build(s) {
    s.node('cl', 110, 110, '💻', 'Laptop', SM);
    s.node('rt', 690, 110, '📶', 'Wi-Fi router', SM);
    s.link('ln', 'cl', 'rt', { dashed: true });
    s.tag('xr', 690, 186, 'DHCP not answering ✖', 'bad');
    s.tag('on', 690, 186, 'DHCP back on ✔', 'good');
    s.tag('nr', 400, 70, 'Discover… Discover… no Offer comes back', 'note');
    s.tag('ip', 175, 192, 'IP: 169.254.23.41 (APIPA)', 'bad');
    s.tag('ip2', 175, 192, 'IP: 192.168.1.23 ✔', 'good');
    s.area('term', 400, 291, 700, 154, 'Command Prompt (Windows)', '');
    s.tag('k1', 400, 256, 'C:\\> ipconfig /all', 'plain');
    s.tag('k2', 400, 286, 'Result: 169.254.23.41 · no default gateway · DHCP Enabled: Yes', 'note');
    s.tag('k2b', 400, 286, 'Result: 192.168.1.23 · gateway 192.168.1.1 · DHCP Server 192.168.1.1', 'good');
    s.tag('k3', 400, 316, 'C:\\> ipconfig /release   → sends DHCPRELEASE, drops the address', 'plain');
    s.tag('k4', 400, 346, 'C:\\> ipconfig /renew   → asks DHCP again: Discover, Offer, Request, ACK', 'plain');
    s.packet('d1', 'DISCOVER', '#fbbf24'); s.packet('d2', 'DISCOVER', '#fbbf24');
    s.packet('D', 'DISCOVER', '#fbbf24'); s.packet('O', 'OFFER', '#4ade80'); s.packet('R', 'REQUEST', '#38bdf8'); s.packet('A', 'ACK', '#c4b5fd');
    s.tag('big', 400, 390, '169.254.x.x = DHCP failed · ipconfig /all · /release · /renew', 'big');
  },
  steps: [
    { text: 'What if no DHCP server answers? Maybe the router\'s DHCP service is switched off, or the Wi-Fi or cable link is bad. The laptop sends a Discover, waits, and tries again. Nothing comes back.',
      async run(s, a) { showAll(s, ['cl', 'rt', 'ln', 'xr']);
        await fly(s, 'd1', 'cl', 'rt', 1300, a); await s.wait(400, a); await fly(s, 'd2', 'cl', 'rt', 1300, a); s.show('nr'); } },
    { text: 'After a while, Windows gives itself an address from the 169 dot 254 block. This is <b>APIPA</b>, as we saw in Lesson 10. It works only with devices on the same link. There is no gateway, so there is <b>no Internet</b>. If you see 169 dot 254, think: DHCP failed.',
      run(s) { s.show('ip'); s.hl('cl'); } },
    { text: 'To check, open Command Prompt and type <b>ipconfig slash all</b>. Normally it shows whether DHCP is enabled, which DHCP server gave you the address, and when your lease was obtained and when it expires. Here it shows the 169 dot 254 address, with no gateway.',
      run(s) { s.hl('cl', false); s.show('term'); s.show('k1'); s.show('k2'); } },
    { text: 'Fix the cause first, for example turn the router\'s DHCP back on. Then <b>ipconfig slash release</b> sends a Release and drops the current address, and <b>ipconfig slash renew</b> asks DHCP again. Watch DORA run.',
      async run(s, a) { s.hide('xr'); s.hide('nr'); s.show('on'); s.show('k3'); s.show('k4');
        await fly(s, 'D', 'cl', 'rt', 900, a); await fly(s, 'O', 'rt', 'cl', 900, a);
        await fly(s, 'R', 'cl', 'rt', 900, a); await fly(s, 'A', 'rt', 'cl', 900, a); } },
    { text: 'This time DORA completes, and the laptop gets a real address, with a gateway and a DNS server. Remember: 169 dot 254 means DHCP failed. Check with ipconfig slash all, and retry with release and renew.',
      run(s) { s.hide('ip'); s.show('ip2'); s.hide('k2'); s.show('k2b'); s.show('big'); } },
  ]
},

];
