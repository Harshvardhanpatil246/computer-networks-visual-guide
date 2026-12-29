/* Lesson 29: DNS (Domain Name System): animated scenes
 * Facts used: RFC 1034 (tree name space, root = null label, "absolute" names end in a dot, recursive vs
 * non-recursive mode, referrals, TTL = seconds a record may be cached, CNAME rule, zone transfers need TCP),
 * RFC 1035 (port 53 on UDP and TCP, 512-byte UDP limit, TC bit, record types, IN-ADDR.ARPA written backwards),
 * RFC 3596 (AAAA), RFC 7766 (TCP for zone transfers and large messages), RFC 9499 (stub / recursive resolver),
 * RFC 2870 s2.5 and RFC 7720 (root servers are authoritative only, no recursion), IANA root zone database
 * (.com = generic, VeriSign; .in = country-code, NIXI).
 * The walk in scene 'walk' uses real replies captured on 29 Dec 2026 (Resolve-DnsName / nslookup): a.root-servers.net
 * referred .com to the gtld-servers; a.gtld-servers.net referred example.com to hera / elliott.ns.cloudflare.com;
 * elliott.ns.cloudflare.com answered A 104.20.23.154 with TTL 300. Addresses can change over time.
 * Records in scene 'records' are illustrative and use documentation addresses (192.0.2.x, 2001:db8::).
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const SN = { w: 58, h: 44, iconSize: 20 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why',
  title: 'Why DNS? People remember names, computers need IP addresses',
  build(s) {
    s.tag('t0', 400, 35, 'DNS = Domain Name System', 'title');
    s.node('pc', 95, 215, '💻', 'Your laptop\n(browser)', SM);
    s.node('res', 400, 100, '🗄️', 'DNS resolver\n(for example 8.8.8.8)', SM);
    s.node('web', 705, 215, '🌐', 'example.com web server', SM);
    s.link('l1', 'pc', 'res', { dashed: true });
    s.link('l3', 'pc', 'web', { dashed: true });
    s.packet('q', 'Where is example.com?', '#38bdf8');
    s.packet('a', 'example.com = 104.20.23.154', '#4ade80');
    s.packet('h', 'HTTPS to 104.20.23.154', '#a78bfa');
    s.tag('need', 400, 300, 'People remember: example.com  ·  Computers need: 104.20.23.154', 'note');
    s.tag('pb', 400, 331, 'Like a phonebook: name → number. But not one book in one place:', 'plain');
    s.tag('pb2', 400, 359, 'many servers worldwide share the job, each knows only its own part', 'plain');
    s.tag('big', 400, 395, 'DNS turns names into IP addresses', 'big');
  },
  steps: [
    { text: 'Every server on the Internet is reached by its <b>IP address</b>, a number, as Lesson 9 showed. But people remember <b>names</b>, like example.com. The <b>Domain Name System</b>, DNS, connects the two.',
      run(s) { showAll(s, ['t0', 'pc', 'web', 'need']); } },
    { text: 'Before your browser can open example.com, it needs that number. So it sends a question to a <b>DNS resolver</b>: where is example.com?',
      async run(s, a) { showAll(s, ['res', 'l1']); await fly(s, 'q', 'pc', 'res', 1500, a); s.hl('res'); } },
    { text: 'The resolver replies with the IP address. Turning a name into an IP address like this is called <b>name resolution</b>.',
      async run(s, a) { s.hl('res', false); await fly(s, 'a', 'res', 'pc', 1500, a); s.hl('pc'); } },
    { text: 'Only now can the browser connect to the web server, using the IP address. DNS was just the first step. The page itself comes next, over HTTPS.',
      async run(s, a) { s.hl('pc', false); s.show('l3'); await fly(s, 'h', 'pc', 'web', 1600, a); s.hl('web'); } },
    { text: 'People call DNS the <b>phonebook of the Internet</b>. That is a fair start. But it is not one book kept in one place. Many servers around the world share the job, and each one knows only its own part. The next scenes show how.',
      run(s) { s.hl('web', false); showAll(s, ['pb', 'pb2', 'big']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'names',
  title: 'A domain name is a path in an upside-down tree, read from right to left',
  build(s) {
    const N = [['root', 400, 55, '.  (root)'], ['com', 150, 150, 'com'], ['org', 360, 150, 'org'], ['in', 570, 150, 'in'],
      ['google', 80, 245, 'google'], ['example', 220, 245, 'example'], ['wiki', 360, 245, 'wikipedia'], ['gov', 570, 245, 'gov'],
      ['www', 45, 340, 'www'], ['mail', 120, 340, 'mail'], ['en', 360, 340, 'en'], ['india', 570, 340, 'india']];
    [['root', 'com'], ['root', 'org'], ['root', 'in'], ['com', 'google'], ['com', 'example'], ['org', 'wiki'], ['in', 'gov'],
      ['google', 'www'], ['google', 'mail'], ['wiki', 'en'], ['gov', 'india']]
      .forEach(([p, c]) => { const P = N.find(n => n[0] === p), C = N.find(n => n[0] === c); s.link('k' + c, [P[1], P[2]], [C[1], C[2]]); });
    N.forEach(([id, x, y, t]) => s.tag(id, x, y, t, ''));
    s.tag('L0', 700, 55, 'Root', 'plain');
    s.tag('L1', 700, 150, 'Top-level (TLD)', 'plain');
    s.tag('L2', 700, 245, 'Second-level', 'plain');
    s.tag('L3', 700, 340, 'Subdomains', 'plain');
    s.tag('info', 400, 390, '', 'note');
  },
  steps: [
    { text: 'Domain names form an <b>upside-down tree</b>. At the very top is the <b>root</b>. It has no name of its own, and it is written as a single dot.',
      run(s) { showAll(s, ['root', 'L0']); s.setText('info', 'The root: an empty name, written as a single dot'); s.show('info'); } },
    { text: 'Just below the root are the <b>top-level domains</b>. Dot com and dot org are generic ones. Dot in is India\'s country-code domain. Each one is run by a registry, with its own name servers.',
      run(s) { showAll(s, ['com', 'org', 'in', 'kcom', 'korg', 'kin', 'L1']); s.setText('info', 'com, org = generic TLDs  ·  in = India\'s country-code TLD'); } },
    { text: 'Under a top-level domain, organisations register their own names, like google under dot com, or wikipedia under dot org. This is the <b>second-level domain</b>, the part you rent from a registrar.',
      run(s) { showAll(s, ['google', 'example', 'wiki', 'gov', 'kgoogle', 'kexample', 'kwiki', 'kgov', 'L2']); s.setText('info', 'google.com  ·  example.com  ·  wikipedia.org  ·  gov.in'); } },
    { text: 'The owner can then add <b>subdomains</b> freely: www, mail, or en for English Wikipedia. Each part between the dots is called a <b>label</b>.',
      run(s) { showAll(s, ['www', 'mail', 'en', 'india', 'kwww', 'kmail', 'ken', 'kindia', 'L3']); s.setText('info', 'mail.google.com  ·  en.wikipedia.org  ·  india.gov.in'); } },
    { text: 'Now read a full name from <b>right to left</b>: the root, then com, then google, then www. Written with the final dot for the root, it is a <b>fully qualified domain name</b>. Browsers let you leave that last dot out.',
      run(s) { ['root', 'com', 'google', 'www'].forEach(n => s.hl(n)); s.setText('info', 'www.google.com.   ← the last dot is the root  ·  a fully qualified domain name (FQDN)'); } },
    { text: 'The tree also splits the work. The root only knows who runs each top-level domain. The dot com servers only know who runs each name under dot com. Google\'s own servers know Google\'s names. So no single server has to know everything.',
      run(s) { ['root', 'com', 'google', 'www'].forEach(n => s.hl(n, false)); s.hl('root'); s.hl('com'); s.hl('google');
        s.setText('info', 'Each level only knows the level below it → no central list to keep up to date'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'walk',
  title: 'The full lookup when nothing is cached: root → TLD → authoritative (real replies)',
  build(s) {
    s.node('pc', 85, 300, '💻', 'Your laptop\n(stub resolver)', SM);
    s.node('res', 300, 300, '🗄️', 'Recursive resolver\n(ISP, or 8.8.8.8)', SM);
    s.node('root', 570, 75, '🗄️', 'Root server\na.root-servers.net', SM);
    s.node('tld', 715, 195, '🗄️', '.com TLD server\na.gtld-servers.net', SM);
    s.node('auth', 570, 310, '🗄️', 'Authoritative server\nelliott.ns.cloudflare.com', SM);
    s.link('l0', 'pc', 'res'); s.link('l1', 'res', 'root', { dashed: true });
    s.link('l2', 'res', 'tld', { dashed: true }); s.link('l3', 'res', 'auth', { dashed: true });
    ['q1', 'q2', 'q3', 'q4'].forEach(id => s.packet(id, 'A? example.com', '#38bdf8'));
    s.packet('r1', 'Referral: .com servers', '#fbbf24');
    s.packet('r2', 'Referral: Cloudflare NS', '#fbbf24');
    s.packet('r3', 'A 104.20.23.154 · TTL 300', '#4ade80');
    s.packet('ans', 'A 104.20.23.154', '#4ade80');
    s.tag('msg', 205, 200, '', 'note');
    s.tag('cache', 195, 245, 'Cached 300 s: 104.20.23.154', 'good');
  },
  steps: [
    { text: 'You type example.com. Your laptop checks its own caches first and finds nothing. So its small built-in resolver, the <b>stub resolver</b>, sends one question to the <b>recursive resolver</b> set for your network. That is usually your ISP\'s, or a public one like 8.8.8.8.',
      async run(s, a) { showAll(s, ['pc', 'res', 'root', 'tld', 'auth', 'l0', 'l1', 'l2', 'l3']);
        s.setText('msg', 'Laptop → resolver: "A record of example.com?"'); s.show('msg');
        await fly(s, 'q1', 'pc', 'res', 1300, a); s.hl('res'); } },
    { text: 'The recursive resolver has nothing cached either, so it starts at the top of the tree and asks a <b>root server</b>. The root does not know example.com, but it knows who runs dot com. It replies with a <b>referral</b>: ask the dot com servers.',
      async run(s, a) { s.hl('res', false); s.setText('msg', 'Root: "I don\'t know. Ask the .com servers"');
        await fly(s, 'q2', 'res', 'root', 1300, a); s.hl('root'); await fly(s, 'r1', 'root', 'res', 1300, a); s.hl('root', false); } },
    { text: 'Next, the resolver asks a <b>top-level domain server</b> for dot com. Again, no final answer, only another referral: example.com is served by these name servers, here Cloudflare\'s.',
      async run(s, a) { s.setText('msg', '.com: "Ask example.com\'s own name servers"');
        await fly(s, 'q3', 'res', 'tld', 1300, a); s.hl('tld'); await fly(s, 'r2', 'tld', 'res', 1300, a); s.hl('tld', false); } },
    { text: 'Now the resolver asks the <b>authoritative server</b> for example.com. This server holds the domain\'s own records, so it gives the real answer: an <b>A record</b> with the IP address.',
      async run(s, a) { s.setText('msg', 'Authoritative: "A = 104.20.23.154"');
        await fly(s, 'q4', 'res', 'auth', 1300, a); s.hl('auth'); await fly(s, 'r3', 'auth', 'res', 1300, a); s.hl('auth', false); } },
    { text: 'The resolver keeps the answer in its <b>cache</b> for the record\'s TTL, here 300 seconds, and sends it back. Your laptop caches it too. The browser can now connect to that address.',
      async run(s, a) { s.show('cache'); s.setText('msg', 'Resolver → laptop: the final answer');
        await fly(s, 'ans', 'res', 'pc', 1300, a); s.hl('pc'); } },
    { text: 'Notice the split. Your laptop asked <b>one</b> question and got <b>one</b> final answer. The resolver did all the walking: root, then top-level domain, then authoritative. These were real replies, captured with lookup tools while building this lesson.',
      run(s) { s.hl('pc', false); s.hl('res'); s.setText('msg', 'Root → TLD → authoritative → answer'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'recursive',
  title: 'Recursive vs iterative queries: who does the walking?',
  build(s) {
    s.area('aL', 200, 200, 370, 320, 'Iterative: the resolver walks', '');
    s.area('aR', 600, 200, 370, 320, 'Recursive chain: each server asks the next', '');
    /* resolver label sits above its node, so the laptop link does not cross it; right-side servers zigzag */
    const side = (p, x0, xr, xt, xa) => {
      s.node(p + 'rs', x0, 150, '🗄️', '', SN); s.tag(p + 'rsT', x0, 112, 'Resolver', 'plain');
      s.node(p + 'cl', x0, 280, '💻', 'Laptop', SN);
      s.node(p + 'rt', xr, 90, '🗄️', 'Root', SN);
      s.node(p + 'td', xt, 185, '🗄️', 'TLD', SN);
      s.node(p + 'au', xa, 280, '🗄️', 'Authoritative', SN);
      s.link(p + 'k0', p + 'cl', p + 'rs');
    };
    side('L', 75, 300, 300, 300); side('R', 475, 655, 735, 655);
    s.link('Lk1', 'Lrs', 'Lrt', { dashed: true }); s.link('Lk2', 'Lrs', 'Ltd', { dashed: true }); s.link('Lk3', 'Lrs', 'Lau', { dashed: true });
    s.link('Rk1', 'Rrs', 'Rrt', { dashed: true }); s.link('Rk2', 'Rrt', 'Rtd', { dashed: true }); s.link('Rk3', 'Rtd', 'Rau', { dashed: true });
    ['Lq1', 'Lq2', 'Lq3', 'Lq0', 'Rq0', 'Rq1', 'Rq2', 'Rq3'].forEach(id => s.packet(id, '?', '#38bdf8'));
    ['Lr1', 'Lr2'].forEach(id => s.packet(id, 'referral', '#fbbf24'));
    ['La', 'La0', 'Ra3', 'Ra2', 'Ra1', 'Ra0'].forEach(id => s.packet(id, 'answer', '#4ade80'));
    s.tag('Ln', 200, 345, 'Resolver → servers: iterative (referrals)', 'plain');
    s.tag('Ln0', 125, 215, 'recursive', 'good');
    s.tag('Rn', 600, 345, 'Real root servers: no recursion', 'bad');
    s.tag('big', 400, 390, 'Iterative: the asker walks  ·  Recursive: the server walks for you', 'title');
  },
  steps: [
    { text: 'A DNS server can handle a question in two ways. In a <b>recursive</b> query, the asker says: give me the <b>final answer</b>, do whatever it takes. In an <b>iterative</b> query, the server may simply say: I don\'t know, but <b>ask that server</b>. That reply is called a referral.',
      run(s) { showAll(s, ['aL', 'aR', 'LrsT', 'RrsT', 'Lrs', 'Lcl', 'Lrt', 'Ltd', 'Lau', 'Lk0', 'Lk1', 'Lk2', 'Lk3', 'Rrs', 'Rcl', 'Rrt', 'Rtd', 'Rau', 'Rk0', 'Rk1', 'Rk2', 'Rk3']); } },
    { text: 'Left side, <b>iterative</b>. The resolver asks the root and gets a referral. It asks the top-level domain server and gets another referral. It asks the authoritative server and gets the answer. The resolver does the walking itself.',
      async run(s, a) {
        await fly(s, 'Lq1', 'Lrs', 'Lrt', 900, a); await fly(s, 'Lr1', 'Lrt', 'Lrs', 900, a);
        await fly(s, 'Lq2', 'Lrs', 'Ltd', 900, a); await fly(s, 'Lr2', 'Ltd', 'Lrs', 900, a);
        await fly(s, 'Lq3', 'Lrs', 'Lau', 900, a); await fly(s, 'La', 'Lau', 'Lrs', 900, a); s.show('Ln'); } },
    { text: 'And the very first question, from your laptop to the resolver, is <b>recursive</b>. The laptop wants only the final answer. This mix is what really happens: recursive from laptop to resolver, iterative from the resolver to the other servers.',
      async run(s, a) { await fly(s, 'Lq0', 'Lcl', 'Lrs', 800, a); await fly(s, 'La0', 'Lrs', 'Lcl', 800, a); s.show('Ln0'); s.hl('Lcl'); } },
    { text: 'Right side: the textbook\'s <b>fully recursive chain</b>. The resolver asks the root. The root asks the top-level domain server, and that server asks the authoritative server. The answer then travels back along the same chain.',
      async run(s, a) { s.hl('Lcl', false);
        await fly(s, 'Rq0', 'Rcl', 'Rrs', 700, a); await fly(s, 'Rq1', 'Rrs', 'Rrt', 800, a); await fly(s, 'Rq2', 'Rrt', 'Rtd', 700, a); await fly(s, 'Rq3', 'Rtd', 'Rau', 700, a);
        await fly(s, 'Ra3', 'Rau', 'Rtd', 700, a); await fly(s, 'Ra2', 'Rtd', 'Rrt', 700, a); await fly(s, 'Ra1', 'Rrt', 'Rrs', 800, a); await fly(s, 'Ra0', 'Rrs', 'Rcl', 700, a); } },
    { text: 'On the real Internet, root servers never do this. They answer only from their own zone and give referrals, which keeps them from being overloaded. So remember: in <b>iterative</b>, the asker does the walking. In <b>recursive</b>, the server walks for you.',
      run(s) { s.hl('Rrt'); showAll(s, ['Rn', 'big']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cache',
  title: 'Caching and TTL: the second lookup is almost free',
  build(s) {
    s.tag('t0', 400, 35, 'Caches: browser → operating system → resolver', 'title');
    s.node('pc', 90, 215, '💻', 'Your laptop', SM);
    s.node('fr', 90, 85, '📱', 'Friend\'s phone', SN);
    s.node('res', 420, 215, '🗄️', 'Recursive resolver', SM);
    s.node('tree', 715, 215, '🗄️', 'Root, TLD and\nauthoritative', SM);
    s.link('l0', 'pc', 'res'); s.link('l1', 'res', 'tree', { dashed: true }); s.link('lf', 'fr', 'res');
    s.tag('bc', 165, 300, 'Browser cache: empty', '');
    s.tag('oc', 165, 330, 'OS cache: empty', '');
    s.tag('rc', 440, 300, 'Resolver cache: empty', '');
    s.tag('ttl', 420, 140, 'TTL: 300 seconds', 'note');
    s.tag('msg', 400, 375, '', 'good');
    s.packet('q', 'A? example.com', '#38bdf8');
    s.packet('ar', 'A 104.20.23.154 · TTL 300', '#4ade80');
    s.packet('q2', 'A? example.com', '#38bdf8');
    s.packet('a2', 'A 104.20.23.154', '#4ade80');
  },
  steps: [
    { text: 'Walking the tree for every single lookup would be slow, and the top servers would be flooded. So every answer is <b>cached</b>, that is, saved for reuse. There are caches in your <b>browser</b>, in your <b>operating system</b>, and at the <b>resolver</b>.',
      run(s) { showAll(s, ['t0', 'pc', 'res', 'tree', 'l0', 'l1', 'bc', 'oc', 'rc']); } },
    { text: 'First visit. All caches are empty, so the question goes all the way: laptop, resolver, then the DNS tree. The answer comes back with a <b>TTL</b>, a time to live, here 300 seconds. Every cache on the way may keep it for at most that long.',
      async run(s, a) { s.at('q', 'pc'); s.show('q'); await s.move('q', ['pc', 'res', 'tree'], 1800, a); s.hide('q');
        s.at('ar', 'tree'); s.show('ar'); await s.move('ar', ['tree', 'res'], 1000, a); s.setText('rc', 'Resolver: example.com → 104.20.23.154');
        await s.move('ar', ['res', 'pc'], 1000, a); s.hide('ar');
        s.setText('bc', 'Browser: example.com (300 s)'); s.setText('oc', 'OS: example.com (300 s)'); s.show('ttl'); } },
    { text: 'You open the site again a minute later. The browser finds the answer in its own cache. Nothing leaves your laptop, so the lookup is almost instant.',
      run(s) { s.hl('bc'); s.setText('ttl', 'TTL: about 240 seconds left'); s.setText('msg', 'Answered from the browser cache: no network trip at all'); s.show('msg'); } },
    { text: 'Your friend on the same Wi-Fi opens the same site. Their phone has nothing cached, but the shared resolver does. It answers at once, without asking the root, top-level domain or authoritative servers.',
      async run(s, a) { s.hl('bc', false); showAll(s, ['fr', 'lf']); await fly(s, 'q2', 'fr', 'res', 1000, a); s.hl('rc');
        await fly(s, 'a2', 'res', 'fr', 1000, a); s.setText('msg', 'Answered from the resolver cache: one short trip, no tree walk'); } },
    { text: 'When the TTL runs out, the cached answer is thrown away, and the next lookup asks again. So if a site moves to a new IP address, some users keep getting the old one until their caches expire. That is why engineers lower the TTL well before a planned change.',
      run(s) { s.hl('rc', false); s.setText('ttl', 'TTL 0: expired → ask again'); s.setText('rc', 'Resolver cache: (expired)');
        s.setText('bc', 'Browser cache: (expired)'); s.setText('oc', 'OS cache: (expired)');
        s.setText('msg', 'Planned IP change? Lower the TTL at least one old TTL in advance'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'records',
  title: 'Record types: a query asks for a name and a type',
  build(s) {
    s.node('res', 85, 215, '🗄️', 'Resolver', SM);
    s.area('zone', 475, 215, 590, 340, 'Records on authoritative servers (illustrative)', '');
    const R = [['rA', 'A  ·  example.com → 192.0.2.10  ·  IPv4 address'],
      ['rQ', 'AAAA  ·  example.com → 2001:db8::10  ·  IPv6 address'],
      ['rC', 'CNAME  ·  www.example.com → example.com  ·  alias'],
      ['rM', 'MX  ·  example.com → 10 mail.example.com  ·  mail server'],
      ['rN', 'NS  ·  example.com → ns1.example.com  ·  name server'],
      ['rT', 'TXT  ·  example.com → "v=spf1 …"  ·  text, proofs'],
      ['rS', 'SOA  ·  primary server, admin, serial, timers'],
      ['rP', 'PTR  ·  10.2.0.192.in-addr.arpa → example.com  ·  reverse']];
    R.forEach(([id, t], i) => s.tag(id, 475, 100 + 35 * i, t, ''));
    s.packet('qA', 'A? example.com', '#38bdf8'); s.packet('aA', '192.0.2.10', '#4ade80');
    s.packet('qC', 'A? www.example.com', '#38bdf8'); s.packet('aC', 'alias → example.com → 192.0.2.10', '#4ade80');
    s.packet('qM', 'MX? example.com', '#38bdf8'); s.packet('qP', 'PTR? 192.0.2.10', '#38bdf8'); s.packet('aP', 'example.com', '#4ade80');
  },
  steps: [
    { text: 'An authoritative server stores a domain\'s data as <b>resource records</b>. Every record has a <b>type</b>. So a query always asks for a name <b>and</b> a type, for example: the A record of example.com.',
      run(s) { showAll(s, ['res', 'zone']); } },
    { text: 'The <b>A record</b> maps a name to an <b>IPv4</b> address. It is the most common lookup. Its partner, the <b>quad-A record</b>, maps a name to an <b>IPv6</b> address, as Lesson 12 showed.',
      async run(s, a) { showAll(s, ['rA', 'rQ']); await fly(s, 'qA', 'res', [255, 100], 1000, a); s.hl('rA'); await fly(s, 'aA', [255, 100], 'res', 1000, a); } },
    { text: 'A <b>C-NAME</b> record is an <b>alias</b>. It says: this name is really that other name, so look that one up. Here, www.example.com points to example.com, and the resolver follows it to the A record.',
      async run(s, a) { s.hl('rA', false); s.show('rC'); await fly(s, 'qC', 'res', [255, 170], 1000, a); s.hl('rC'); s.hl('rA');
        await fly(s, 'aC', [255, 170], 'res', 1100, a); } },
    { text: 'An <b>MX</b> record names the <b>mail server</b> that receives email for the domain. Its number is a preference: the lower one is tried first. An <b>NS</b> record names the domain\'s <b>authoritative name servers</b>, the ones the top-level domain servers point to.',
      async run(s, a) { s.hl('rC', false); s.hl('rA', false); showAll(s, ['rM', 'rN']); await fly(s, 'qM', 'res', [255, 205], 1000, a); s.hl('rM'); s.hl('rN'); } },
    { text: 'A <b>TXT</b> record holds text. It is often used to prove you own a domain, or to list which servers may send its email. The <b>start of authority</b> record holds the zone\'s settings: its primary server, a serial number and timers.',
      run(s) { s.hl('rM', false); s.hl('rN', false); showAll(s, ['rT', 'rS']); s.hl('rT'); s.hl('rS'); } },
    { text: 'Finally, the <b>PTR</b> record works the other way: from an IP address back to a name. It lives in a special reverse zone, where the address is written backwards. This is called <b>reverse DNS</b>.',
      async run(s, a) { s.hl('rT', false); s.hl('rS', false); s.show('rP'); await fly(s, 'qP', 'res', [255, 345], 1000, a); s.hl('rP');
        await fly(s, 'aP', [255, 345], 'res', 1000, a); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'transport',
  title: 'Port 53: UDP for normal lookups, TCP for big answers and zone transfers',
  build(s) {
    s.area('a1', 400, 80, 760, 100, 'Normal lookup: UDP, port 53', '');
    s.area('a2', 400, 195, 760, 110, 'Answer too big for UDP: ask again over TCP, port 53', '');
    s.area('a3', 400, 310, 760, 100, 'Zone transfer between name servers: TCP, port 53', '');
    s.node('c1', 70, 85, '💻', '', SN); s.node('s1', 730, 85, '🗄️', '', SN);
    s.node('c2', 70, 200, '💻', '', SN); s.node('s2', 730, 200, '🗄️', '', SN);
    s.node('p3', 70, 310, '🗄️', '', SN); s.node('x3', 730, 310, '🗄️', '', SN);
    s.tag('lc1', 70, 121, 'Client', 'plain'); s.tag('ls1', 730, 121, 'DNS server', 'plain');
    s.tag('lc2', 70, 235, 'Client', 'plain'); s.tag('ls2', 730, 235, 'DNS server', 'plain');
    s.tag('lp3', 70, 345, 'Primary', 'plain'); s.tag('lx3', 730, 345, 'Secondary', 'plain');
    s.packet('u1', 'UDP: A? example.com', '#38bdf8'); s.packet('u1r', 'UDP: small answer', '#4ade80');
    s.packet('u2', 'UDP: query', '#38bdf8'); s.packet('u2r', 'UDP: TC = 1 (truncated)', '#f87171');
    s.packet('sy', 'SYN', '#fbbf24'); s.packet('sa', 'SYN-ACK', '#fbbf24'); s.packet('ak', 'ACK', '#fbbf24');
    s.packet('t2', 'TCP: same query', '#38bdf8'); s.packet('t2r', 'TCP: full answer', '#4ade80');
    s.packet('zq', 'TCP: AXFR (send me the zone)', '#38bdf8'); s.packet('zr', 'TCP: every record of the zone', '#4ade80');
    s.tag('n1', 400, 112, '1 question, 1 answer · no handshake · no connection state', 'plain');
    s.tag('n2', 400, 230, '', 'plain');
    s.tag('n3', 400, 340, 'Every record must arrive → reliable TCP', 'plain');
    s.tag('big', 400, 390, 'UDP 53 by default · TCP 53 for big answers and zone transfers', 'big');
  },
  steps: [
    { text: 'DNS is an <b>application layer</b> protocol, and DNS servers listen on <b>port 53</b>. A normal lookup uses <b>UDP</b>: one small question in one datagram, and one small answer back.',
      async run(s, a) { showAll(s, ['a1', 'c1', 's1', 'lc1', 'ls1']); await fly(s, 'u1', 'c1', 's1', 1200, a); await fly(s, 'u1r', 's1', 'c1', 1200, a); } },
    { text: 'Why UDP? Most questions and answers are tiny. A TCP handshake would add a whole round trip to every lookup, and the server would have to keep a connection for every client. If a UDP reply is lost, the client simply asks again, as Lesson 27 showed.',
      run(s) { s.show('n1'); } },
    { text: 'Sometimes the answer is too big. The classic limit for a DNS message over UDP is <b>512 bytes</b>. A bigger answer is cut short, and the server sets the <b>truncation flag</b>, called TC.',
      async run(s, a) { showAll(s, ['a2', 'c2', 's2', 'lc2', 'ls2']); s.setText('n2', 'Answer bigger than the UDP limit → truncated, TC flag set'); s.show('n2');
        await fly(s, 'u2', 'c2', 's2', 1100, a); await fly(s, 'u2r', 's2', 'c2', 1100, a); } },
    { text: 'The client then asks the <b>same question again over TCP</b>, still on port 53. After the handshake, TCP can carry a much bigger message reliably, so the full answer arrives.',
      async run(s, a) { s.setText('n2', 'Retry over TCP: handshake, then the full answer');
        await fly(s, 'sy', 'c2', 's2', 700, a); await fly(s, 'sa', 's2', 'c2', 700, a); await fly(s, 'ak', 'c2', 's2', 700, a);
        await fly(s, 't2', 'c2', 's2', 900, a); await fly(s, 't2r', 's2', 'c2', 900, a); } },
    { text: '<b>Zone transfers</b> use TCP too. A secondary name server copies the whole zone from the primary, and every record must arrive correctly. So DNS uses <b>both</b>: UDP for most lookups, and TCP for big answers and zone transfers.',
      async run(s, a) { showAll(s, ['a3', 'p3', 'x3', 'lp3', 'lx3']); await fly(s, 'zq', 'x3', 'p3', 1100, a); await fly(s, 'zr', 'p3', 'x3', 1300, a);
        showAll(s, ['n3', 'big']); } },
  ]
},

];
