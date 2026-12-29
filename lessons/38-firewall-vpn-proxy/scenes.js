/* Lesson 38: Firewall, VPN, Proxy (forward and reverse): animated scenes
 * Facts: NIST SP 800-41 Rev. 1 (firewall types, rules checked in sequence, deny by default, DMZ),
 * NIST SP 800-77 Rev. 1 (remote-access and gateway-to-gateway VPNs, ESP tunnel/transport mode, IKE ports, split tunnelling),
 * RFC 4301 (tunnel mode required at security gateways), RFC 9110 (proxy, gateway a.k.a. reverse proxy, CONNECT),
 * MDN "Proxy servers and tunneling", OWASP (WAF), AWS security groups docs, Privacy Guides / EFF (what a VPN hides).
 * Addresses: 10.x private (RFC 1918); 198.51.100.x and 203.0.113.x are documentation ranges (RFC 5737).
 */
const COL = { ok: '#4ade80', bad: '#f87171', data: '#38bdf8', enc: '#22c55e', warn: '#fbbf24', plain: '#94a3b8' };
const fill = (s, id, c) => { s.items[id].g.querySelector('rect').setAttribute('fill', c); };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
// Fly a packet along a path; it stays where it stops unless `keep` is false (then it is hidden at the end)
async function fly(s, a, id, path, ms = 1300, keep = false) {
  s.at(id, path[0]); s.show(id);
  await s.move(id, path, ms, a);
  if (!keep) s.hide(id);
}
// One result line that changes text from step to step
const say = (s, id, text) => { s.setText(id, text); s.show(id); };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'firewall',
  title: 'A firewall checks every packet against its rules: first match wins, default deny',
  build(s) {
    s.node('net', 70, 200, '🌐', 'Internet', { w: 84, h: 64 });
    s.node('fw', 250, 200, '🧱', 'Firewall', { w: 84, h: 64 });
    s.node('srv', 410, 200, '🗄️', 'Web server\n10.0.0.5', { w: 84, h: 64 });
    s.link('l1', 'net', 'fw'); s.link('l2', 'fw', 'srv');
    s.tag('un', 70, 148, 'untrusted', 'plain');
    s.tag('tr', 410, 148, 'trusted', 'plain');
    s.tag('rT', 630, 68, 'Ruleset: checked from the top', 'plain');
    s.bar('r1', 630, 108, 310, 38, '1. ALLOW TCP 443 from any', '#334155');
    s.bar('r2', 630, 154, 310, 38, '2. ALLOW TCP 22 from 203.0.113.10', '#334155');
    s.bar('r3', 630, 200, 310, 38, '3. DENY everything else', '#334155');
    s.tag('xm', 250, 148, '✖', 'bad');
    s.packet('p1', 'TCP 443', COL.data);
    s.packet('p2', 'TCP 22 · stranger', COL.warn);
    s.packet('p3', 'TCP 3306', COL.warn);
    s.tag('res', 300, 318, '', 'good');
    s.tag('fields', 400, 362, 'Decides with headers: source IP · destination IP · protocol · port · direction', 'note');
    s.tag('drop', 400, 395, 'Drop = silent (sender sees a timeout) · Reject = error sent back (refused)', 'plain');
  },
  steps: [
    { text: 'A <b>firewall</b> sits between a trusted network, like this web server\'s, and an untrusted one, usually the Internet. Every packet has to pass through it. The firewall checks each packet against its list of <b>rules</b>, called the ruleset, and either allows it or blocks it.',
      run(s) { showAll(s, ['net', 'fw', 'srv', 'l1', 'l2', 'un', 'tr', 'rT', 'r1', 'r2', 'r3']); } },
    { text: 'A packet arrives for TCP port 443, which is HTTPS. The firewall reads the rules from the <b>top</b>. Rule one says: allow TCP 443 from anyone. It matches, so the packet is <b>allowed</b> through to the server.',
      async run(s, a) { s.hl('r1'); fill(s, 'r1', '#15803d'); await fly(s, a, 'p1', ['net', 'fw', 'srv']);
        say(s, 'res', '✔ Rule 1 matches: allowed'); } },
    { text: 'Next, a stranger tries SSH, on TCP port 22. Rule one does not match: wrong port. Rule two allows SSH only from the admin\'s own address. Wrong source. So the packet falls to rule three, and it is <b>dropped</b>. The first rule that matches always wins.',
      async run(s, a) { s.hl('r1', false); fill(s, 'r1', '#334155'); s.hide('res');
        await fly(s, a, 'p2', ['net', 'fw'], 1100, true);
        s.hl('r2'); await s.wait(500, a); s.hl('r2', false); s.hl('r3'); fill(s, 'r3', '#991b1b');
        s.hide('p2'); s.show('xm'); s.items.res.g.classList.replace('good', 'bad');
        say(s, 'res', '✖ Not rule 1, not rule 2 (wrong source) → rule 3: dropped'); } },
    { text: 'Now a packet for port 3306, a MySQL database. No rule allows it, so the last rule blocks it. This is <b>default deny</b>: anything not clearly allowed is blocked. It is the safe way to build a firewall, because you open only what the service needs.',
      async run(s, a) { s.hide('xm'); s.hide('res');
        await fly(s, a, 'p3', ['net', 'fw'], 1100, true);
        s.hl('r3'); fill(s, 'r3', '#991b1b'); s.hide('p3'); s.show('xm');
        s.items.res.g.classList.replace('good', 'bad');
        say(s, 'res', '✖ No allow rule for 3306 → default deny'); } },
    { text: 'A basic firewall decides using header fields: source and destination address, protocol, port, and direction, inbound or outbound. It filters outgoing traffic too. It can <b>drop</b> a packet silently, so the sender just sees a timeout, or <b>reject</b> it with an error, so the sender sees connection refused at once.',
      run(s) { s.show('xm'); s.show('res'); s.show('fields'); s.show('drop'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stateful',
  title: 'Stateless packet filter vs stateful firewall vs application-layer firewall',
  build(s) {
    s.node('pc', 80, 150, '💻', 'Your PC', { w: 84, h: 64 });
    s.node('fw', 300, 150, '🧱', 'Firewall', { w: 84, h: 64 });
    s.node('web', 660, 80, '🌍', 'Website', { w: 84, h: 64 });
    s.node('atk', 660, 260, '😈', 'Attacker', { w: 84, h: 64 });
    s.link('l1', 'pc', 'fw'); s.link('l2', 'fw', 'web'); s.link('l3', 'fw', 'atk');
    s.tag('mode', 400, 24, '', 'title');
    s.tag('wide', 300, 250, 'Wide rule: allow inbound from port 443 to ports 1024–65535', 'note');
    s.tag('stT', 300, 290, 'State table (remembered connections)', 'plain');
    s.bar('row', 300, 322, 440, 32, 'Your PC :50000 ↔ website :443 · ESTABLISHED', '#14532d');
    s.tag('xm', 300, 100, '✖', 'bad');
    s.packet('req', 'request → port 443', COL.data);
    s.packet('rep', 'reply → port 50000', COL.ok);
    s.packet('fake', 'fake reply → 50000', COL.bad);
    s.packet('exe', 'invoice.exe', COL.bad);
    s.tag('res', 400, 370, '', 'bad');
    s.tag('lay', 400, 399, 'Packet filter, stateful: layers 3–4 (headers) · application / next-gen: up to layer 7 (data)', 'plain');
  },
  steps: [
    { text: 'Your PC opens a website. The request goes out from a temporary port, say 50000, to the website\'s port 443. The <b>reply</b> must come back <b>in</b> through the firewall, to port 50000. How does the firewall know that this reply is wanted?',
      async run(s, a) { showAll(s, ['pc', 'fw', 'web', 'atk', 'l1', 'l2', 'l3']); say(s, 'mode', 'Your PC opens a website');
        await fly(s, a, 'req', ['pc', 'fw', 'web']); } },
    { text: 'A <b>stateless</b> packet filter has no memory. It judges every packet alone, using only its headers. To let replies in, the admin must open a wide rule: allow anything coming from port 443 to all the high ports. The real reply passes. But so does an attacker\'s packet that simply pretends to come from port 443.',
      async run(s, a) { say(s, 'mode', '1. Stateless packet filter: no memory'); s.show('wide');
        await fly(s, a, 'rep', ['web', 'fw', 'pc'], 1200);
        await fly(s, a, 'fake', ['atk', 'fw', 'pc'], 1300);
        say(s, 'res', '✖ The fake packet gets in: a stateless filter cannot tell'); } },
    { text: 'A <b>stateful</b> firewall remembers connections. When your request went out, it wrote a line in its <b>state table</b>: your PC, port 50000, talking to the website on port 443. The reply matches that line, so it is allowed in. No wide rule is needed.',
      async run(s, a) { say(s, 'mode', '2. Stateful firewall: remembers connections'); s.hide('wide'); s.hide('res');
        showAll(s, ['stT', 'row']);
        await fly(s, a, 'rep', ['web', 'fw', 'pc'], 1200);
        s.items.res.g.classList.replace('bad', 'good'); say(s, 'res', '✔ Reply matches a line in the state table: allowed'); } },
    { text: 'Now the attacker\'s fake reply arrives. There is no matching line in the table, because your PC never contacted the attacker. So the stateful firewall <b>blocks</b> it. This is why almost every modern firewall, from Windows Firewall to cloud security groups, is stateful.',
      async run(s, a) { s.hide('res'); await fly(s, a, 'fake', ['atk', 'fw'], 1200, true); s.hide('fake'); s.show('xm');
        s.items.res.g.classList.replace('good', 'bad'); say(s, 'res', '✖ No matching connection in the table: blocked'); } },
    { text: 'Both of these read only the <b>headers</b>: addresses, ports and flags. An <b>application layer</b> firewall also reads the <b>data</b> inside. A next-generation firewall goes further. It recognises the application itself, whatever port it uses, and it has intrusion prevention built in.',
      run(s) { s.hide('xm'); s.hide('res'); say(s, 'mode', '3. Application layer / next-generation firewall'); s.show('lay'); } },
    { text: 'For example, port 80 is allowed, and an email attachment called invoice dot exe arrives. A packet filter would let it in, because the port is allowed. An application layer firewall looks at the content, sees a program file the company does not permit, and blocks it.',
      async run(s, a) { s.show('lay'); await fly(s, a, 'exe', ['atk', 'fw'], 1200, true); s.hide('exe'); s.show('xm');
        say(s, 'res', '✖ Content check: executable attachment blocked, although the port was allowed'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dmz',
  title: 'A DMZ: public servers in their own zone, the internal LAN stays closed',
  build(s) {
    s.node('net', 70, 210, '🌐', 'Internet', { w: 84, h: 64 });
    s.node('fw', 260, 210, '🧱', 'Firewall', { w: 84, h: 64 });
    s.area('dmzA', 570, 105, 400, 150, 'DMZ: public-facing servers', '');
    s.area('lanA', 570, 315, 400, 150, 'Internal LAN: trusted', '');
    s.node('web', 480, 115, '🗄️', 'Web server', { w: 84, h: 56, iconSize: 28 });
    s.node('mail', 660, 115, '📧', 'Mail server', { w: 84, h: 56, iconSize: 28 });
    s.node('pcs', 480, 325, '💻', 'Staff PCs', { w: 84, h: 56, iconSize: 28 });
    s.node('db', 660, 325, '🛢️', 'Database', { w: 84, h: 56, iconSize: 28 });
    s.link('l1', 'net', 'fw'); s.link('l2', 'fw', [370, 115]); s.link('l3', 'fw', [370, 325]);
    s.tag('k1', 160, 292, '✔ Internet → web server :443', 'good');
    s.tag('k2', 160, 322, '✖ Internet → internal LAN', 'bad');
    s.tag('k3', 160, 352, '✔ Web server → database :5432 only', 'good');
    s.tag('k4', 160, 382, '✖ DMZ → staff PCs', 'bad');
    s.tag('xm', 260, 160, '✖', 'bad');
    s.tag('pwn', 480, 72, '😈 hacked', 'bad');
    s.tag('c1', 185, 54, 'Cloud: a public subnet for the load balancer', 'plain');
    s.tag('c2', 185, 84, '+ private subnets for apps/DB + security groups', 'plain');
    s.packet('p1', 'HTTPS :443', COL.data);
    s.packet('p2', 'to staff PC', COL.bad);
    s.packet('p3', 'SQL :5432', COL.ok);
    s.packet('p4', 'attack → PCs', COL.bad);
  },
  steps: [
    { text: 'A company has two kinds of machines. Public servers, like the website and the mail server, must accept connections from anyone on the Internet. Staff PCs and the database must not. So the firewall gets a third zone, the <b>DMZ</b>, short for demilitarized zone, just for the public-facing servers.',
      run(s) { showAll(s, ['net', 'fw', 'dmzA', 'lanA', 'web', 'mail', 'pcs', 'db', 'l1', 'l2', 'l3']); } },
    { text: 'Rule one: the Internet may reach the web server, on port 443. A visitor\'s HTTPS request goes through the firewall and into the DMZ.',
      async run(s, a) { s.show('k1'); await fly(s, a, 'p1', ['net', 'fw', [370, 115], 'web'], 1500); } },
    { text: 'Rule two: nothing from the Internet may start a connection into the internal LAN. A packet aimed at a staff PC is dropped at the firewall.',
      async run(s, a) { s.show('k2'); await fly(s, a, 'p2', ['net', 'fw'], 1100, true); s.hide('p2'); s.show('xm'); } },
    { text: 'Rule three: the web server may talk to the database, but only on the database port, 5432. Even this internal traffic goes through the firewall. Anything else from the DMZ into the LAN is blocked.',
      async run(s, a) { s.hide('xm'); s.show('k3'); s.show('k4');
        await fly(s, a, 'p3', ['web', [370, 115], 'fw', [370, 325], 'db'], 1800); } },
    { text: 'Why bother? Suppose an attacker breaks into the web server. They are still stuck in the DMZ. When they try to reach the staff PCs, the firewall blocks them. In the cloud, the same idea is a public subnet for the load balancer, and private subnets for app servers and databases, each guarded by a security group.',
      async run(s, a) { s.show('pwn'); await fly(s, a, 'p4', ['web', [370, 115], 'fw'], 1300, true); s.hide('p4'); s.show('xm');
        s.show('c1'); s.show('c2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'vpn',
  title: 'How a VPN works: an encrypted tunnel from a café to the office (and what others can see)',
  build(s) {
    s.bar('tun', 275, 210, 390, 26, '', '#14532d');
    s.node('lap', 80, 210, '💻', 'Laptop in a café', { w: 84, h: 60 });
    s.node('isp', 260, 210, '📶', 'Café Wi-Fi / ISP', { w: 84, h: 60 });
    s.node('gw', 470, 210, '🔐', 'VPN gateway', { w: 84, h: 60 });
    s.node('intra', 690, 110, '🗄️', 'Office server\n10.0.0.20', { w: 84, h: 60 });
    s.node('site', 690, 300, '🌍', 'A website', { w: 84, h: 60 });
    s.link('l1', 'lap', 'isp'); s.link('l2', 'isp', 'gw'); s.link('l3', 'gw', 'intra'); s.link('l4', 'gw', 'site');
    s.link('l5', [302, 240], [430, 320], { dashed: true }); s.link('l5b', [430, 320], 'site', { dashed: true });
    s.tag('tunT', 370, 160, '🔒 encrypted tunnel', 'note');
    s.tag('auth', 275, 115, 'log in + agree secret keys', 'note');
    s.tag('vip', 85, 290, 'virtual IP: 10.8.0.5', 'plain');
    s.tag('wrap', 300, 330, '🔒 inner packet (to 10.0.0.20) sealed inside an outer packet (to the gateway)', '');
    s.tag('sees', 300, 362, 'Café / ISP see only: you ↔ VPN gateway, when, how much', 'bad');
    s.tag('unwrap', 565, 160, 'decrypt + unwrap', 'note');
    s.tag('prov', 470, 120, 'VPN server sees every site you visit', 'note');
    s.tag('keep', 230, 392, 'Keep HTTPS on: the VPN ends at its server', 'note');
    s.tag('siteSees', 600, 392, 'Website sees the VPN server\'s IP, not yours', 'good');
    s.tag('split', 400, 392, 'Split tunnel: office traffic → tunnel · YouTube → straight out', 'good');
    s.packet('inner', 'to 10.0.0.20 · data', COL.data);
    s.packet('outer', '🔒 to VPN gateway', COL.enc);
    s.packet('back', '🔒 reply', COL.enc);
    s.packet('web1', 'to website', COL.data);
    s.packet('yt', 'YouTube', COL.warn);
  },
  steps: [
    { text: 'You are in a café, on Wi-Fi you do not control. You need an office server. It has a private address, so it cannot be reached from the Internet at all. The office has a <b>VPN gateway</b>, often built into its firewall.',
      run(s) { showAll(s, ['lap', 'isp', 'gw', 'intra', 'l1', 'l2', 'l3']); } },
    { text: 'Your <b>VPN client</b> contacts the gateway. You log in, with a password, a certificate or a one-time code, and both sides agree on secret keys. Your laptop gets a virtual network card with an office address. Now an encrypted <b>tunnel</b> exists between the two.',
      run(s) { showAll(s, ['auth', 'vip', 'tun', 'tunT']); } },
    { text: 'An app sends a packet to the office server. The VPN client <b>encrypts the whole packet</b>, and puts it inside a new outer packet addressed to the VPN gateway. This is encapsulation, the packet inside a packet from Lesson 8.',
      async run(s, a) { s.at('inner', [100, 150]); s.show('inner'); await s.wait(900, a);
        s.hide('inner'); s.at('outer', [100, 150]); s.show('outer'); s.show('wrap'); await s.wait(600, a); s.hide('outer'); } },
    { text: 'The outer packet crosses the café Wi-Fi and the Internet. Anyone on the way, even the café owner or your ISP, sees only that you are talking to the VPN gateway, when, and how much. They cannot read the inside, or see where it is really going.',
      async run(s, a) { await fly(s, a, 'outer', ['lap', 'isp', 'gw'], 1600); s.show('sees'); } },
    { text: 'The gateway checks and decrypts the packet, takes out the original, and delivers it to the office server on the private network. The reply travels back the same way, encrypted. To your apps, it feels as if the laptop were plugged in at the office.',
      async run(s, a) { s.show('unwrap'); await fly(s, a, 'inner', ['gw', 'intra'], 1000);
        await fly(s, a, 'back', ['gw', 'isp', 'lap'], 1400); } },
    { text: 'A consumer VPN app works the same way, but the tunnel ends at the VPN company\'s server, which then visits websites for you. The website sees the VPN server\'s address, not yours. But the VPN server sees every site you visit. A VPN moves your trust from the ISP to the VPN company. It does not make you anonymous, so keep using HTTPS.',
      async run(s, a) { hideAll(s, ['auth', 'wrap', 'sees', 'unwrap']); s.show('site'); s.show('l4');
        await fly(s, a, 'outer', ['lap', 'isp', 'gw'], 1200);
        await fly(s, a, 'web1', ['gw', 'site'], 900); showAll(s, ['prov', 'siteSees', 'keep']); } },
    { text: 'Some VPNs allow <b>split tunnelling</b>: only office traffic goes into the tunnel, and other traffic, like a YouTube video, goes straight to the Internet. It saves the office\'s bandwidth. But companies usually forbid it, because that traffic skips the company\'s firewall and proxy, and a hacked laptop could become a bridge into the office.',
      async run(s, a) { hideAll(s, ['prov', 'siteSees', 'keep']); s.show('l5'); s.show('l5b');
        await fly(s, a, 'yt', ['lap', 'isp', [430, 320], 'site'], 1500); s.show('split'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tunnelmode',
  title: 'Site-to-site VPN with IPsec: tunnel mode vs transport mode',
  build(s) {
    s.area('offA', 150, 105, 260, 150, 'Mumbai office', '');
    s.area('offB', 650, 105, 260, 150, 'Pune office', '');
    s.node('pcA', 75, 118, '💻', 'PC A', { w: 76, h: 54, iconSize: 26 });
    s.node('gwA', 220, 118, '🧱', 'Gateway 1', { w: 76, h: 54, iconSize: 26 });
    s.node('inet', 400, 118, '🌐', 'Internet', { w: 76, h: 54, iconSize: 26 });
    s.node('gwB', 580, 118, '🧱', 'Gateway 2', { w: 76, h: 54, iconSize: 26 });
    s.node('srvB', 725, 118, '🗄️', 'Server B', { w: 76, h: 54, iconSize: 26 });
    s.link('l1', 'pcA', 'gwA'); s.link('l2', 'gwA', 'inet'); s.link('l3', 'inet', 'gwB'); s.link('l4', 'gwB', 'srvB');
    // packet layouts
    s.tag('l0', 65, 225, 'Original', 'plain');
    s.bar('o1', 205, 225, 130, 34, 'IP: A → B', '#475569');
    s.bar('o2', 309, 225, 70, 34, 'TCP', '#475569');
    s.bar('o3', 408, 225, 120, 34, 'data', '#475569');
    s.tag('n0', 560, 225, 'what PC A sends', 'plain');
    s.tag('l1t', 65, 280, 'Transport', 'plain');
    s.bar('t1', 205, 280, 130, 34, 'IP: A → B', '#475569');
    s.bar('t2', 304, 280, 60, 34, 'ESP', '#b45309');
    s.bar('t3', 433, 280, 190, 34, '🔒 TCP + data', '#15803d');
    s.bar('t4', 572, 280, 80, 34, 'ESP tail', '#b45309');
    s.tag('n1', 700, 280, 'header visible', 'plain');
    s.tag('l2t', 65, 335, 'Tunnel', 'plain');
    s.bar('u0', 225, 335, 170, 34, 'NEW IP: GW1 → GW2', '#1d4ed8');
    s.bar('u1', 344, 335, 60, 34, 'ESP', '#b45309');
    s.bar('u2', 503, 335, 250, 34, '🔒 IP: A → B + TCP + data', '#15803d');
    s.bar('u3', 672, 335, 80, 34, 'ESP tail', '#b45309');
    s.tag('sum', 400, 386, '', 'good');
    s.packet('orig', 'A → B', COL.data);
    s.packet('enc', '🔒 GW1 → GW2', COL.enc);
    s.packet('orig2', 'A → B', COL.data);
  },
  steps: [
    { text: 'A <b>site-to-site VPN</b> joins two whole office networks over the Internet. The VPN runs on the two <b>gateways</b>, usually the offices\' firewalls or routers. The PCs and servers need no VPN software at all. Official guidance calls this kind of VPN transparent to users.',
      run(s) { showAll(s, ['offA', 'offB', 'pcA', 'gwA', 'inet', 'gwB', 'srvB', 'l1', 'l2', 'l3', 'l4']); } },
    { text: 'PC A in Mumbai sends a normal packet to server B in Pune. Its header says: from A, to B. PC A does not even know a VPN exists. The packet reaches gateway one.',
      async run(s, a) { showAll(s, ['l0', 'o1', 'o2', 'o3', 'n0']); await fly(s, a, 'orig', ['pcA', 'gwA'], 900, true); } },
    { text: 'Gateway one uses IPsec in <b>tunnel mode</b>. It encrypts the <b>entire</b> original packet, header and data, and adds an ESP header and trailer. Then it puts a brand new IP header in front: from gateway one, to gateway two. That is the answer to the Deloitte question: what is tunnel mode?',
      run(s) { s.hide('orig'); showAll(s, ['l2t', 'u0', 'u1', 'u2', 'u3']); s.hl('u2'); s.hl('u0'); } },
    { text: 'On the Internet, routers see only the new header, gateway to gateway. The real addresses of A and B, the ports and the data are hidden. Gateway two checks and decrypts it, removes the outer header, and delivers the original packet to server B.',
      async run(s, a) { s.hide('orig'); s.hl('u2', false); s.hl('u0', false);
        await fly(s, a, 'enc', ['gwA', 'inet', 'gwB'], 1500); await fly(s, a, 'orig2', ['gwB', 'srvB'], 800);
        say(s, 'sum', 'Tunnel mode: the Internet sees only Gateway 1 → Gateway 2'); } },
    { text: 'Compare <b>transport mode</b>. It keeps the original IP header, and protects only the payload: the TCP header and the data. There is less overhead, but the real addresses stay visible, and it does not work through NAT. It is used between two hosts. Between two gateways, IPsec uses tunnel mode.',
      run(s) { showAll(s, ['l1t', 't1', 't2', 't3', 't4', 'n1']); s.hl('t1');
        say(s, 'sum', 'Transport mode: host to host · tunnel mode: gateways and VPNs'); } },
    { text: 'IPsec has three main parts. <b>ESP</b> encrypts and protects integrity. <b>AH</b> checks integrity only, with no encryption, and is rarely used now. <b>IKE</b> sets up the keys, over UDP ports 500 and 4500. Other VPNs use TLS, often on port 443, or WireGuard, which runs over UDP.',
      run(s) { s.hl('t1', false); say(s, 'sum', 'ESP = encrypt + integrity · AH = integrity only · IKE = keys (UDP 500 / 4500)'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'forward',
  title: 'Forward proxy: acts for the clients (filter, cache, one exit)',
  build(s) {
    s.area('co', 150, 190, 260, 290, 'Company network', '');
    s.node('pc1', 95, 120, '💻', 'Asha\'s PC', { w: 80, h: 56, iconSize: 28 });
    s.node('pc2', 95, 255, '💻', 'Ravi\'s PC', { w: 80, h: 56, iconSize: 28 });
    s.node('px', 335, 190, '🔁', 'Forward proxy', { w: 90, h: 64 });
    s.node('net', 520, 190, '🌐', 'Internet', { w: 84, h: 60 });
    s.node('news', 700, 95, '📰', 'News site', { w: 84, h: 56, iconSize: 28 });
    s.node('bad', 700, 285, '🚫', 'Blocked site', { w: 84, h: 56, iconSize: 28 });
    s.link('l1', 'pc1', 'px'); s.link('l2', 'pc2', 'px'); s.link('l3', 'px', 'net'); s.link('l4', 'net', 'news'); s.link('l5', 'net', 'bad');
    s.bar('cache', 345, 290, 130, 30, 'cache: empty', '#334155');
    s.tag('conn', 520, 35, '2 connections: PC ↔ proxy, proxy ↔ site', 'plain');
    s.tag('ipT', 520, 365, 'The site sees the proxy\'s IP, not Asha\'s', 'note');
    s.tag('deny', 335, 120, '✖ Blocked: company policy (logged)', 'bad');
    s.tag('https', 400, 396, 'HTTPS: "CONNECT news:443", then the proxy relays encrypted bytes', 'good');
    s.packet('q1', 'GET news', COL.data);
    s.packet('a1', 'page', COL.ok);
    s.packet('q2', 'GET news', COL.data);
    s.packet('a2', 'page (cache)', COL.ok);
    s.packet('q3', 'GET blocked site', COL.bad);
    s.packet('q4', '🔒 encrypted', COL.enc);
  },
  steps: [
    { text: 'In this company, every browser is set to use a <b>forward proxy</b>. Asha\'s request for a news site goes to the proxy first. The proxy opens its own, second connection to the website, fetches the page, and passes it back. A forward proxy acts for the <b>clients</b>.',
      async run(s, a) { showAll(s, ['co', 'pc1', 'pc2', 'px', 'net', 'news', 'bad', 'l1', 'l2', 'l3', 'l4', 'l5', 'cache']);
        await fly(s, a, 'q1', ['pc1', 'px', 'net', 'news'], 1500); await fly(s, a, 'a1', ['news', 'net', 'px', 'pc1'], 1500); s.show('conn'); } },
    { text: 'The website sees the request coming from the proxy\'s address, not from Asha\'s PC. So a forward proxy <b>hides the clients</b>. It is not true anonymity, though: some proxies add a header that carries the client\'s address.',
      run(s) { s.show('ipT'); } },
    { text: 'The proxy can also <b>cache</b>: it keeps a copy of the page. When Ravi asks for the same page, the proxy answers from its cache, without going to the Internet. That is faster for Ravi, and it saves the company\'s bandwidth.',
      async run(s, a) { s.hide('ipT'); s.setText('cache', 'cache: news page ✔'); fill(s, 'cache', '#15803d');
        await fly(s, a, 'q2', ['pc2', 'px'], 900); await fly(s, a, 'a2', ['px', 'pc2'], 900); } },
    { text: 'And it can <b>filter</b>. The company has blocked some sites. When a request for one arrives, the proxy refuses it and logs who asked. Schools and offices use proxies exactly like this.',
      async run(s, a) { await fly(s, a, 'q3', ['pc1', 'px'], 1000, true); s.hide('q3'); s.show('deny'); } },
    { text: 'What about HTTPS? The browser asks the proxy to open a tunnel, with a method called CONNECT, giving only the site\'s name and port. The proxy then just relays the encrypted bytes. It knows which site you visit, but not what you read, unless the company installs its own certificate on your PC to inspect it.',
      async run(s, a) { s.hide('deny'); await fly(s, a, 'q4', ['pc1', 'px', 'net', 'news'], 1600); s.show('https'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'reverse',
  title: 'Reverse proxy: acts for the servers (TLS termination, load balancing, cache, WAF)',
  build(s) {
    s.area('priv', 630, 165, 300, 290, 'Private network', '');
    s.node('u1', 70, 85, '💻', 'User', { w: 76, h: 54, iconSize: 26 });
    s.node('atk', 70, 180, '😈', 'Attacker', { w: 76, h: 54, iconSize: 26 });
    s.node('u2', 70, 275, '📱', 'User', { w: 76, h: 54, iconSize: 26 });
    s.node('rp', 320, 180, '🛡️', 'Reverse proxy\n(e.g. Nginx)', { w: 100, h: 66 });
    s.node('a1', 630, 85, '🗄️', 'App server 1', { w: 100, h: 48, iconSize: 24 });
    s.node('a2', 630, 170, '🗄️', 'App server 2', { w: 100, h: 48, iconSize: 24 });
    s.node('a3', 630, 255, '🗄️', 'App server 3', { w: 100, h: 48, iconSize: 24 });
    s.link('l1', 'u1', 'rp'); s.link('l2', 'atk', 'rp'); s.link('l3', 'u2', 'rp');
    s.link('l4', 'rp', 'a1'); s.link('l5', 'rp', 'a2'); s.link('l6', 'rp', 'a3');
    s.tag('pubT', 320, 105, 'public: shop.example', 'plain');
    s.tag('xm', 240, 180, '✖', 'bad');
    s.tag('tls', 400, 338, '🔒 HTTPS ends at the proxy (TLS termination)', 'note');
    s.tag('lb', 400, 368, 'Requests spread across 3 servers: load balancing (Lesson 41)', 'good');
    s.tag('ca', 400, 368, 'Static files from the cache · servers\' addresses stay hidden', 'good');
    s.tag('waf', 400, 398, 'WAF: SQL injection in a login request → blocked', 'bad');
    s.tag('sum', 400, 398, 'Forward proxy → works for clients · Reverse proxy → works for servers', 'good');
    s.packet('r1', '🔒 GET /', COL.enc);
    s.packet('f1', 'GET /', COL.data);
    s.packet('r2', '🔒 GET /cart', COL.enc);
    s.packet('f2', 'GET /cart', COL.data);
    s.packet('r3', '🔒 GET /pay', COL.enc);
    s.packet('f3', 'GET /pay', COL.data);
    s.packet('img', 'logo.png (cache)', COL.ok);
    s.packet('evil', '\' OR 1=1 --', COL.bad);
  },
  steps: [
    { text: 'Now the opposite helper. A <b>reverse proxy</b> sits in front of a website\'s servers. Users connect to one public address, and think the proxy <b>is</b> the website. Behind it, three app servers sit in a private network. Nobody on the Internet can reach them directly.',
      run(s) { showAll(s, ['priv', 'u1', 'atk', 'u2', 'rp', 'a1', 'a2', 'a3', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'pubT']); } },
    { text: 'A user\'s HTTPS request arrives. The secure connection ends at the proxy. This is called <b>TLS termination</b>: the proxy holds the website\'s certificate and decrypts the request. Then it forwards the request to an app server, either as plain HTTP inside the private network, or encrypted again.',
      async run(s, a) { await fly(s, a, 'r1', ['u1', 'rp'], 1000); s.show('tls'); await fly(s, a, 'f1', ['rp', 'a1'], 900); } },
    { text: 'More requests arrive. The proxy spreads them across the three servers, so no single server is overloaded. This is <b>load balancing</b>. If one server fails, the proxy stops sending it requests. Lesson 41 covers how it chooses.',
      async run(s, a) { await fly(s, a, 'r2', ['u2', 'rp'], 900); await fly(s, a, 'f2', ['rp', 'a2'], 800);
        await fly(s, a, 'r3', ['u1', 'rp'], 900); await fly(s, a, 'f3', ['rp', 'a3'], 800); s.show('lb'); } },
    { text: 'It can also <b>cache</b> static files, like images and style sheets, and compress them, so the app servers do less work. And because only the proxy is public, the servers\' real addresses stay hidden.',
      async run(s, a) { s.hide('lb'); await fly(s, a, 'img', ['rp', 'u2'], 1000); s.show('ca'); } },
    { text: 'Many reverse proxies also run a <b>web application firewall</b>. This request hides a classic SQL injection trick in a login form. Port 443 is allowed, so a basic firewall would pass it. The web application firewall reads the request, spots the attack, and blocks it. It can also limit how fast one address may send requests.',
      async run(s, a) { await fly(s, a, 'evil', ['atk', 'rp'], 1100, true); s.hide('evil'); s.show('xm'); s.show('waf'); } },
    { text: 'So, a forward proxy acts for <b>clients</b>, like a company\'s web proxy. A reverse proxy acts for <b>servers</b>, like Nginx in front of app servers. Don\'t explain it by the direction of traffic, because requests go from client to server in both cases. Ask: who does it work for?',
      run(s) { s.hide('waf'); s.hide('xm'); s.show('sum'); s.show('tls'); s.show('ca'); } },
  ]
},
];
