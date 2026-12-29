/* Lesson 39: Common Attacks (DoS/DDoS, MITM, phishing, spoofing, password attacks, SQL injection, XSS, CSRF)
 * Educational and defensive only: every scene shows the idea of an attack and then its defence.
 * Domains use the reserved ".example" / ".test" names (RFC 2606) and IPs use documentation ranges
 * (203.0.113.x, 198.51.100.x, RFC 5737). Names, passwords and amounts are made up.
 * Facts shown in tags come from: CISA (DoS, Mirai TA16-288A), GitHub's 2018 incident report, Cloudflare Learning,
 * NIST glossary, MDN (HSTS), RBI Ombudsman fraud booklet, FBI IC3 PSA 2019, CERT VU#800113, ICANN (DNSSEC),
 * RFC 2827 (BCP 38), OWASP cheat sheets and OWASP Top 10:2025.
 */
const RED = '#f87171', GRN = '#4ade80', YEL = '#fbbf24', BLU = '#38bdf8', PUR = '#c084fc', GRY = '#94a3b8';
const SM = { w: 70, h: 56, iconSize: 26 };
const MD = { w: 84, h: 62, iconSize: 28 };
const BOT = { w: 56, h: 46, iconSize: 22 };
const fill = (s, id, c) => { s.items[id].g.querySelector('rect').setAttribute('fill', c); };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
// Fly a packet along a path; hide it at the end unless keep = true
async function fly(s, a, id, path, ms = 1200, keep = false) {
  s.at(id, path[0]); s.show(id);
  await s.move(id, path, ms, a);
  if (!keep) s.hide(id);
}
// Fly several packets, each starting `gap` ms after the previous one
const stagger = (s, a, list, gap = 180) =>
  Promise.all(list.map(([id, path, ms], i) => s.wait(i * gap, a).then(() => fly(s, a, id, path, ms || 1000))));

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'ddos',
  title: 'DoS vs DDoS: one attacker, then a botnet, the three kinds, and the defences',
  build(s) {
    s.node('srv', 640, 200, '🗄️', 'Website server', { w: 90, h: 70, iconSize: 30 });
    s.bar('load', 640, 300, 190, 30, 'load: normal', '#15803d');
    s.node('atk', 100, 205, '😈', 'Attacker', SM);
    s.node('usr', 455, 345, '🙂', 'Real user', SM);
    s.link('lA', [136, 205], [595, 200]);
    s.link('lU', [490, 330], [598, 232]);
    const B = [[70, '📷', 'camera'], [150, '📡', 'home router'], [245, '💻', 'old PC'], [330, '📹', 'video recorder']];
    B.forEach(([y, ic, lb], i) => {
      s.node('b' + i, 260, y, ic, lb, BOT);
      s.link('lc' + i, [136, 205], [232, y], { dashed: true });
      s.link('lb' + i, [288, y], [595, 200]);
      s.link('lk' + i, [288, y], [400, 200 + (y - 200) * 0.6]);
      s.packet('c' + i, 'attack!', YEL);
    });
    for (let i = 0; i < 8; i++) s.packet('p' + i, 'GET /', RED);
    s.packet('u', 'my request', GRN);
    s.area('cdn', 455, 160, 110, 240, 'CDN / scrubbing', '🛡️');
    s.link('lU2', [455, 317], [455, 280]);
    s.link('lcs', [510, 205], [595, 205]);
    s.tag('t1', 400, 22, 'DoS: ONE source floods the server', '');
    s.tag('t2', 400, 22, 'DDoS: MANY sources (a botnet) attack together', '');
    s.tag('t3', 400, 22, 'Three kinds of DoS / DDoS attack', '');
    s.tag('blk', 190, 160, '✖ blocked: too many requests from one IP', 'good');
    s.tag('noans', 360, 345, '✖ no reply', 'bad');
    s.tag('ok', 360, 345, '✔ reply', 'good');
    s.tag('mir1', 460, 110, 'Mirai (2016, CISA): infected cameras,', 'note');
    s.tag('mir2', 460, 136, 'routers, recorders with default passwords', 'note');
    s.tag('cant', 460, 120, 'thousands of addresses: blocking one does nothing', 'bad');
    s.bar('v1', 280, 95, 440, 44, 'Volumetric: fill the pipe (bits per second)', '#7f1d1d');
    s.bar('v2', 280, 195, 440, 44, 'Protocol: fill connection tables (packets/s)', '#7c2d12');
    s.bar('v3', 280, 295, 440, 44, 'Application: costly requests (requests/s)', '#713f12');
    s.tag('e1', 280, 133, 'e.g. amplification · GitHub 2018: 1.35 Tbps', 'plain');
    s.tag('e2', 280, 233, 'e.g. SYN flood: half-open connections (Lesson 26)', 'plain');
    s.tag('e3', 280, 333, 'e.g. HTTP flood: a search page, again and again', 'plain');
    s.tag('def', 400, 22, '🛡️ Rate limits · filtering · SYN cookies · CDN / scrubbing (Lesson 41)', 'good');
  },
  steps: [
    { text: 'A <b>denial of service</b> attack, or DoS, tries to make a service <b>unavailable</b> to its real users. Here, one attacker\'s computer sends a flood of requests. The server spends all its capacity on them, so the real user\'s request gets no reply.',
      async run(s, a) {
        showAll(s, ['srv', 'load', 'atk', 'usr', 'lA', 'lU', 't1']);
        s.setText('load', 'load: normal'); fill(s, 'load', '#15803d');
        await stagger(s, a, [0, 1, 2, 3, 4, 5].map(i => ['p' + i, [[136, 205], [595, 200]], 900]), 170);
        s.setText('load', 'load: 100% ✖ overloaded'); fill(s, 'load', '#b91c1c');
        await fly(s, a, 'u', [[490, 330], [540, 290]], 700); s.show('noans');
      } },
    { text: 'A flood from <b>one source</b> is the easy case. The server, or the firewall in front of it, sees far too many requests from one IP address, and blocks or <b>rate-limits</b> that address. The real user gets a reply again.',
      async run(s, a) {
        hideAll(s, ['noans']); s.show('blk'); s.hl('atk');
        s.setText('load', 'load: normal'); fill(s, 'load', '#15803d');
        await fly(s, a, 'u', [[490, 330], [598, 232]], 900); s.show('ok');
      } },
    { text: 'So attackers use many machines at once. This is a <b>distributed</b> denial of service, or D-DoS. First, the attacker infects thousands of weak devices, like cameras and home routers, with malware. Together they form a <b>botnet</b>. Each infected device is a <b>bot</b>, waiting for the attacker\'s command.',
      async run(s, a) {
        s.hl('atk', false); hideAll(s, ['t1', 'blk', 'ok', 'noans', 'lA']);
        showAll(s, ['t2', 'b0', 'b1', 'b2', 'b3', 'lc0', 'lc1', 'lc2', 'lc3']);
        await Promise.all([0, 1, 2, 3].map(i => fly(s, a, 'c' + i, [[136, 205], [232, [70, 150, 245, 330][i]]], 900)));
        s.show('mir1'); s.show('mir2');
      } },
    { text: 'On command, every bot sends traffic at the same moment. It comes from thousands of different addresses, and each request looks normal. Blocking one address does nothing. The server is overloaded, and the real user is locked out.',
      async run(s, a) {
        hideAll(s, ['mir1', 'mir2', 'ok']); showAll(s, ['lb0', 'lb1', 'lb2', 'lb3']);
        const Y = [70, 150, 245, 330];
        await stagger(s, a, [0, 1, 2, 3, 4, 5, 6, 7].map(i => ['p' + i, [[288, Y[i % 4]], [595, 200]], 900]), 120);
        s.setText('load', 'load: 100% ✖ down'); fill(s, 'load', '#b91c1c'); s.show('cant');
        await fly(s, a, 'u', [[490, 330], [540, 290]], 700); s.show('noans');
      } },
    { text: 'These attacks come in three main kinds. <b>Volumetric</b> attacks fill the network pipe with raw traffic. <b>Protocol</b> attacks use up connection tables, like the SYN flood from Lesson 26. <b>Application layer</b> attacks send requests that are costly to answer, like loading a search page again and again.',
      run(s) {
        hideAll(s, ['b0', 'b1', 'b2', 'b3', 'lc0', 'lc1', 'lc2', 'lc3', 'lb0', 'lb1', 'lb2', 'lb3', 'atk', 'usr', 'lU', 'noans', 'cant', 't2']);
        showAll(s, ['t3', 'v1', 'v2', 'v3', 'e1', 'e2', 'e3']);
      } },
    { text: 'Defences work in layers. <b>Rate limiting</b> and filtering drop obvious floods. <b>SYN cookies</b> protect the connection table. Big sites also put a <b>CDN or scrubbing network</b> in front. It has huge capacity in many places, soaks up the flood, and passes only clean traffic to the server. Lesson 41 explains how a CDN works.',
      async run(s, a) {
        hideAll(s, ['t3', 'v1', 'v2', 'v3', 'e1', 'e2', 'e3', 'noans', 'cant']);
        hideAll(s, ['lb0', 'lb1', 'lb2', 'lb3', 'lU', 'def']);
        showAll(s, ['t2', 'b0', 'b1', 'b2', 'b3', 'lk0', 'lk1', 'lk2', 'lk3', 'usr', 'lU2', 'lcs', 'cdn']);
        s.setText('load', 'load: normal ✔'); fill(s, 'load', '#15803d');
        const Y = [70, 150, 245, 330];
        await stagger(s, a, [0, 1, 2, 3, 4, 5, 6, 7].map(i => ['p' + i, [[288, Y[i % 4]], [400, 200 + (Y[i % 4] - 200) * 0.6]], 800]), 110);
        await fly(s, a, 'u', [[455, 317], [455, 205], [510, 205], [595, 205]], 1300); s.show('ok'); s.hide('t2'); s.show('def');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mitm',
  title: 'Public Wi-Fi: sniffing, a fake hotspot (man-in-the-middle), and why HTTPS, HSTS and VPNs help',
  build(s) {
    s.node('you', 100, 210, '💻', 'Your laptop', MD);
    s.node('ap', 330, 95, '📶', 'Cafe_WiFi (real)', MD);
    s.node('eve', 330, 320, '😈', 'Attacker nearby', MD);
    s.node('bank', 690, 210, '🏦', 'Bank website', MD);
    s.link('lYA', [142, 200], [288, 105]);
    s.link('lAB', [372, 105], [648, 200]);
    s.link('lYE', [142, 220], [288, 312], { dashed: true });
    s.link('lYE2', [142, 220], [288, 312]);
    s.link('lEB', [372, 312], [648, 220]);
    s.packet('pk', '📨 user=asha pass=Asha@123', BLU);
    s.packet('cp', '📋 copy', RED);
    s.packet('pay', 'pay to: 1111', BLU);
    s.packet('enc', '🔒 x9#fQ2…', GRN);
    s.tag('tS', 400, 22, 'Sniffing: anyone nearby can capture Wi-Fi packets (passive)', '');
    s.tag('tE', 400, 22, 'Evil twin: same name, stronger signal → you join the attacker', '');
    s.tag('tM', 400, 22, 'Man-in-the-middle (active): read AND change', '');
    s.tag('tH', 400, 22, 'HTTPS: encrypted end to end, certificate checked', '');
    s.tag('tV', 400, 22, 'VPN: encrypts everything to the VPN server (Lesson 38)', '');
    s.tag('read', 560, 345, '👀 reads: pass=Asha@123', 'bad');
    s.tag('evT', 330, 260, '📶 fake "Cafe_WiFi"', 'bad');
    s.tag('alt', 560, 345, '✏️ changes: pay to 1111 → 9999', 'bad');
    s.tag('cant', 560, 345, '👀 sees only scrambled bytes', 'good');
    s.tag('warn', 150, 62, '⚠ fake certificate → browser warning', 'note');
    s.tag('hs', 400, 397, '🛡️ HSTS: browser always uses HTTPS, no clicking past certificate errors', 'good');
    s.tag('ways', 580, 345, 'Other ways in: ARP spoofing (L13), DNS spoofing', 'note');
  },
  steps: [
    { text: 'Public Wi-Fi is a shared radio channel. Anyone nearby can capture the packets in the air. This is called <b>sniffing</b>. If you log in over plain HTTP, the attacker can read your password, because HTTP is plain text. Sniffing is a <b>passive</b> attack: the attacker only listens.',
      async run(s, a) {
        showAll(s, ['you', 'ap', 'bank', 'eve', 'lYA', 'lAB', 'lYE', 'tS']);
        await Promise.all([fly(s, a, 'pk', ['you', 'ap', 'bank'], 1800), fly(s, a, 'cp', [[142, 220], [288, 312]], 1000)]);
        s.show('read');
      } },
    { text: 'Now the attacker goes further. It starts a <b>fake hotspot</b> with the same name as the café\'s, and a stronger signal. This is called an <b>evil twin</b>. Your laptop joins it, so all your traffic now passes through the attacker\'s machine. The attacker is in the middle.',
      async run(s, a) {
        hideAll(s, ['read', 'tS', 'lYA', 'lYE']); showAll(s, ['tE', 'evT', 'lYE2', 'lEB']);
        await fly(s, a, 'pk', ['you', 'eve', 'bank'], 1800);
      } },
    { text: 'This is a <b>man in the middle</b> attack, and it is <b>active</b>. Over plain HTTP the attacker can read everything, and also <b>change</b> it before passing it on, for example the account number in a payment. Neither side notices.',
      async run(s, a) {
        hideAll(s, ['tE', 'read']); s.show('tM');
        s.setText('pay', 'pay to: 1111'); fill(s, 'pay', BLU);
        await fly(s, a, 'pay', ['you', 'eve'], 1000, true);
        s.setText('pay', 'pay to: 9999'); fill(s, 'pay', RED); s.show('alt');
        await fly(s, a, 'pay', ['eve', 'bank'], 1000);
      } },
    { text: '<b>HTTPS</b> stops this. With TLS, your browser and the real bank encrypt everything, so the attacker in the middle sees only scrambled bytes. And if the attacker pretends to be the bank, it cannot show the bank\'s valid <b>certificate</b>, so the browser shows a warning. Lesson 32 explains certificates.',
      async run(s, a) {
        hideAll(s, ['tM', 'alt']); s.show('tH');
        await fly(s, a, 'enc', ['you', 'eve', 'bank'], 1800);
        s.show('cant'); s.show('warn');
      } },
    { text: 'One gap remains. If you type the address without HTTPS, the first request goes out as plain HTTP, and the attacker could keep you on HTTP. <b>Strict transport security</b> closes this gap: the site tells your browser to always use HTTPS, and never to let you click past a certificate error. A <b>VPN</b> also helps on public Wi-Fi, by encrypting all your traffic.',
      run(s) { hideAll(s, ['tH']); showAll(s, ['tV', 'hs', 'cant']); } },
    { text: 'There are other ways into the middle: <b>ARP spoofing</b> on the local network, from Lesson 13, and <b>DNS spoofing</b>, coming up next. The defence is the same idea every time: encrypt the data, and check who you are really talking to.',
      run(s) { s.hide('cant'); s.show('ways'); s.hl('hs'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'phishing',
  title: 'Phishing: a fake bank SMS, a look-alike link, stolen OTP, and how to spot it',
  build(s) {
    s.area('ph', 150, 215, 260, 330, '📱 SMS from an unknown number', '');
    s.tag('m1', 150, 105, 'Dear customer, your account', 'plain');
    s.tag('m2', 150, 135, 'will be BLOCKED TODAY.', '');
    s.tag('m3', 150, 165, 'Update KYC now:', 'plain');
    s.tag('m4', 150, 195, 'mybank.example.login-check.test', '');
    s.tag('sg1', 150, 240, '⚠ urgency + threat', 'bad');
    s.tag('sg2', 150, 272, '⚠ link domain is not the bank', 'bad');
    s.tag('sg3', 150, 304, '⚠ asks for your OTP', 'bad');
    s.tag('uA', 545, 40, 'Real domain = the part just before the first /', 'note');
    s.tag('uB', 545, 72, 'login-check.test ✖ (the attacker owns it)', 'bad');
    s.tag('uC', 545, 104, 'mybank.example ✔ (the real bank)', 'good');
    s.tag('v1', 545, 40, 'Spear phishing: aimed at one person, uses their details', 'note');
    s.tag('v2', 545, 72, 'Smishing = by SMS · Vishing = by voice call', 'note');
    s.tag('v3', 545, 104, 'Padlock / HTTPS ≠ honest site (FBI IC3, 2019)', 'bad');
    s.node('fake', 420, 225, '🎣', 'Fake login page', MD);
    s.node('atk', 600, 330, '😈', 'Attacker', SM);
    s.node('bank', 715, 215, '🏦', 'Real bank', MD);
    s.link('lPF', [280, 205], [378, 225]);
    s.link('lFA', [448, 255], [570, 310]);
    s.link('lAB', [632, 305], [700, 250]);
    s.packet('cred', 'ID + password', RED);
    s.packet('otp', 'OTP', RED);
    s.packet('login', 'ID + pass + OTP', RED);
    s.tag('took', 690, 150, '✖ account taken over', 'bad');
    s.tag('rbi', 430, 397, 'RBI: no bank asks for your OTP or PIN · to RECEIVE money you never enter a UPI PIN', 'note');
    s.tag('d1', 430, 397, '🛡️ Check the domain · ignore urgency · never share OTP/PIN · 2FA · report: 1930', 'good');
  },
  steps: [
    { text: '<b>Phishing</b> means tricking a person into giving away secrets, like a password or an OTP, by pretending to be someone they trust. It usually starts with a message. This SMS creates panic: your account will be blocked today. <b>Urgency</b> is the first warning sign.',
      run(s) { showAll(s, ['ph', 'm1', 'm2', 'm3', 'm4', 'sg1']); s.hl('m2'); } },
    { text: 'The link looks like the bank\'s, but read it carefully. The real owner of a link is the <b>domain just before the first single slash</b>, read from the right. Here that is <b>login-check.test</b>, not mybank. The bank\'s name at the start is only a decoy.',
      run(s) { s.hl('m2', false); s.hl('m4'); showAll(s, ['uA', 'uB', 'uC', 'sg2']); } },
    { text: 'The victim taps the link and sees a perfect copy of the bank\'s login page. Whatever is typed, the user ID and password, goes straight to the attacker.',
      async run(s, a) {
        s.hl('m4', false); showAll(s, ['fake', 'atk', 'lPF', 'lFA']);
        await fly(s, a, 'cred', [[280, 205], 'fake', 'atk'], 1600);
      } },
    { text: 'Then the fake page asks for the <b>OTP</b>. The attacker types the stolen details and the OTP into the real bank at the same moment, and takes over the account. That is why banks say: never share an OTP or PIN with anyone. And with UPI, you never enter your PIN to <b>receive</b> money. If an app asks for your PIN, you are <b>sending</b> money.',
      async run(s, a) {
        showAll(s, ['bank', 'lAB', 'sg3']);
        await fly(s, a, 'otp', [[280, 205], 'fake', 'atk'], 1300);
        await fly(s, a, 'login', ['atk', 'bank'], 1000);
        s.show('took'); s.show('rbi');
      } },
    { text: 'Phishing has relatives. <b>Spear phishing</b> is aimed at one person or one company, using their name and details. <b>Smishing</b> uses SMS, and <b>vishing</b> uses voice calls, often from fake bank staff. And a padlock icon does not prove a site is genuine: phishing sites use HTTPS too.',
      run(s) { hideAll(s, ['uA', 'uB', 'uC']); showAll(s, ['v1', 'v2', 'v3']); s.hl('v3'); } },
    { text: 'To defend yourself: check the real domain, distrust urgency, and never share an OTP or PIN. Open the bank\'s app, or type its address yourself, instead of tapping links. Turn on two-factor login. If you are cheated in India, call one, nine, three, zero, or report on the national cyber crime portal, quickly.',
      run(s) { s.hl('v3', false); s.hide('rbi'); s.show('d1'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dnspoison',
  title: 'Spoofing: DNS cache poisoning, where a forged answer wins the race',
  build(s) {
    [120, 215, 310].forEach((y, i) => {
      s.node('u' + i, 80, y, '💻', 'user', BOT);
      s.link('lu' + i, [108, y], [258, 200 + (y - 215) * 0.2]);
      s.packet('g' + i, 'mybank?', BLU);
    });
    s.node('res', 300, 215, '🗄️', 'Resolver (cache)', MD);
    s.node('auth', 650, 90, '🏛️', 'mybank\'s DNS server', MD);
    s.node('atk', 650, 315, '😈', 'Attacker\nfake site 198.51.100.66', SM);
    s.link('lRA', [342, 200], [608, 100]);
    s.link('lAR', [615, 305], [342, 230], { dashed: true });
    s.tag('cache', 320, 140, 'cache: mybank.example → ?', '');
    s.packet('q', 'query id 4821: mybank?', BLU);
    s.packet('r', 'id 4821: 203.0.113.10', GRN);
    ['id 1093?', 'id 7710?', 'id 4821 ✔', 'id 2564?'].forEach((t, i) => s.packet('f' + i, t, RED));
    s.tag('kinds', 400, 22, 'Spoofing = faking WHO sent it: IP · ARP (Lesson 13) · DNS · email', '');
    s.tag('won', 300, 305, '✖ fake answer matched first → accepted', 'bad');
    s.tag('late', 650, 190, 'real answer: too late, ignored', 'plain');
    s.tag('pharm', 400, 22, 'Poisoned cache: users silently sent to a fake site (pharming)', '');
    s.tag('d1', 330, 22, '🛡️ Random query ID + random source port (2008 fix)', 'good');
    s.tag('d2', 330, 52, '🛡️ DNSSEC: signed answers, fakes fail the check', 'good');
    s.tag('d3', 330, 82, '🛡️ HTTPS: fake site has no valid certificate', 'good');
    s.tag('o1', 330, 22, 'IP spoofing → ingress filtering (BCP 38)', 'good');
    s.tag('o2', 330, 52, 'Email spoofing → SPF · DKIM · DMARC checks', 'good');
    s.tag('o3', 330, 82, 'ARP spoofing → Dynamic ARP Inspection (L13)', 'good');
  },
  steps: [
    { text: '<b>Spoofing</b> means faking an identity, so that a message seems to come from someone trusted. Attackers fake the source IP address of packets, the MAC address in ARP replies, the sender of an email, or the answer to a DNS question. Let\'s watch the DNS case, called <b>DNS cache poisoning</b>.',
      run(s) {
        showAll(s, ['u0', 'u1', 'u2', 'lu0', 'lu1', 'lu2', 'res', 'auth', 'atk', 'lRA', 'kinds', 'cache']);
        s.setText('cache', 'cache: mybank.example → ?');
      } },
    { text: 'Normally, the resolver asks the domain\'s own DNS server for the address, and gives the question a random <b>query ID</b>. The reply must carry the same ID. The resolver stores the answer in its <b>cache</b>, so later users get it instantly, as Lesson 29 explains.',
      async run(s, a) {
        await fly(s, a, 'q', ['res', 'auth'], 1100);
        await fly(s, a, 'r', ['auth', 'res'], 1100);
        s.setText('cache', 'cache: mybank.example → 203.0.113.10 ✔');
      } },
    { text: 'Later the entry expires, and the resolver asks again. Now the attacker races the real server. It sends many fake answers, with a faked sender address and guessed ID numbers. If one guess matches before the real answer arrives, the resolver accepts it.',
      async run(s, a) {
        s.setText('cache', 'cache: mybank.example → ?'); s.show('lAR');
        await Promise.all([
          fly(s, a, 'q', ['res', 'auth'], 1500),
          stagger(s, a, [0, 1, 2, 3].map(i => ['f' + i, [[615, 305], [342, 230]], 1000]), 260),
        ]);
        s.setText('cache', 'cache: mybank.example → 198.51.100.66 ✖'); s.show('won');
        await fly(s, a, 'r', ['auth', 'res'], 900); s.show('late');
      } },
    { text: 'Now the cache is <b>poisoned</b>. Every user of this resolver who asks for mybank is sent to the attacker\'s server, until the entry expires. Sending people to a fake site like this is also called <b>pharming</b>.',
      async run(s, a) {
        hideAll(s, ['won', 'late', 'kinds']); s.show('pharm');
        s.setText('cache', 'cache: mybank.example → 198.51.100.66 ✖');
        await Promise.all([120, 215, 310].map((y, i) => s.wait(i * 200, a).then(() =>
          fly(s, a, 'g' + i, [[108, y], 'res', [615, 305]], 1500))));
      } },
    { text: 'Defences. Resolvers now pick a <b>random source port</b> as well as a random ID, so guessing is far harder. This fix was rolled out in 2008. <b>DNS security extensions</b> go further: answers are digitally signed, so a fake answer fails the check. And HTTPS still protects you, because the fake server has no valid certificate.',
      run(s) { hideAll(s, ['pharm', 'kinds']); showAll(s, ['d1', 'd2', 'd3']); } },
    { text: 'The other kinds have their own defences. Internet providers drop packets whose source address could not have come from their customer\'s network. This is called <b>ingress filtering</b>. Mail servers check records that a domain publishes, to catch email that fakes a company\'s address. And switches can inspect ARP replies.',
      run(s) { hideAll(s, ['d1', 'd2', 'd3', 'pharm']); showAll(s, ['o1', 'o2', 'o3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'passwords',
  title: 'Password attacks: brute force, credential stuffing, password spraying, and the defences',
  build(s) {
    s.node('bot', 110, 200, '🤖', 'Attacker\'s script', MD);
    s.node('srv', 650, 200, '🔐', 'Login page', MD);
    s.link('lBS', [152, 200], [608, 200]);
    s.packet('try', 'try', RED);
    s.packet('ok', 'ravi : Ravi@1990', RED);
    s.tag('cnt', 650, 110, 'failed tries: 0', 'note');
    s.tag('tB', 400, 22, 'Brute force: many passwords → ONE account', '');
    s.tag('tC', 400, 22, 'Credential stuffing: leaked pairs from ANOTHER site', '');
    s.tag('tP', 400, 22, 'Password spraying: ONE common password → many accounts', '');
    s.tag('tM', 400, 22, 'Multi-factor authentication: a password alone is not enough', '');
    ['asha : 123456 ✖', 'asha : password ✖', 'asha : qwerty ✖', 'asha : asha123 ✖', 'asha : iloveyou ✖']
      .forEach((t, i) => s.tag('a' + i, 380, 58 + i * 29, t, 'plain'));
    s.tag('lock', 600, 300, '🔒 too many fails → delay / CAPTCHA / lock', 'good');
    s.tag('leak', 125, 80, '📄 leaked list (other site)', 'note');
    ['neha : Neha@2001 ✖', 'ravi : Ravi@1990 ✔ reused!', 'arun : Arun!555 ✖']
      .forEach((t, i) => s.tag('k' + i, 380, 80 + i * 40, t, i === 1 ? 'bad' : 'plain'));
    ['asha : Welcome@123 ✖', 'ravi : Welcome@123 ✖', 'neha : Welcome@123 ✔', 'arun : Welcome@123 ✖']
      .forEach((t, i) => s.tag('sp' + i, 380, 62 + i * 34, t, i === 2 ? 'bad' : 'plain'));
    s.tag('slow', 380, 300, 'one try per account, slowly → no lockout', 'note');
    s.tag('mfa', 600, 300, '📱 + code from the phone → attacker stopped ✔', 'good');
    s.tag('def', 400, 397, '🛡️ MFA · rate limits · unique passwords · block leaked passwords · slow hashes (L37)', 'good');
  },
  steps: [
    { text: 'A <b>brute force</b> attack guesses a password by trying again and again. A script tries thousands of common passwords against one account. When the guesses come from a list of common words, it is called a <b>dictionary attack</b>. With no limit on tries, a weak password falls quickly.',
      async run(s, a) {
        showAll(s, ['bot', 'srv', 'lBS', 'tB', 'cnt']); s.setText('cnt', 'failed tries: 0');
        for (let i = 0; i < 5; i++) {
          await fly(s, a, 'try', ['bot', 'srv'], 450);
          s.show('a' + i); s.setText('cnt', 'failed tries: ' + (i + 1));
        }
      } },
    { text: 'Defence one: <b>limit the tries</b>. After a few failures, the login slows down, asks for a captcha, or locks the account for a while. A script that can try only a few passwords an hour gets nowhere.',
      run(s) { showAll(s, ['a0', 'a1', 'a2', 'a3', 'a4', 'lock']); s.setText('cnt', 'failed tries: 5 → blocked'); } },
    { text: '<b>Credential stuffing</b> is smarter. Attackers take user names and passwords <b>leaked</b> from another website\'s breach, and try those exact pairs here. It works because many people <b>reuse</b> the same password everywhere.',
      async run(s, a) {
        hideAll(s, ['a0', 'a1', 'a2', 'a3', 'a4', 'lock', 'tB', 'cnt']); showAll(s, ['tC', 'leak']);
        for (let i = 0; i < 3; i++) { await fly(s, a, 'try', ['bot', 'srv'], 600); s.show('k' + i); }
      } },
    { text: '<b>Password spraying</b> turns brute force around. One common password is tried on <b>many different accounts</b>, slowly, so no single account gets locked.',
      async run(s, a) {
        hideAll(s, ['k0', 'k1', 'k2', 'leak', 'tC']); s.show('tP');
        for (let i = 0; i < 4; i++) { await fly(s, a, 'try', ['bot', 'srv'], 500); s.show('sp' + i); }
        s.show('slow');
      } },
    { text: 'The strongest defence is <b>multi-factor authentication</b>. Even with the right password, the attacker also needs the code from your phone. Add unique passwords from a password manager, blocking of known leaked passwords, and storing passwords as slow, salted hashes, from Lesson 37.',
      async run(s, a) {
        hideAll(s, ['sp0', 'sp1', 'sp2', 'sp3', 'slow', 'tP', 'cnt']); s.show('tM');
        await fly(s, a, 'ok', ['bot', 'srv'], 1100);
        s.show('mfa'); s.show('def');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sqli',
  title: 'SQL injection: when the user\'s input becomes part of the query, and the parameterised fix',
  build(s) {
    s.area('form', 140, 140, 230, 150, '🌐 Search an account', '');
    s.tag('lab', 140, 118, 'Name:', 'plain');
    s.tag('inp', 140, 152, '…', '');
    s.node('app', 420, 140, '⚙️', 'Web app', MD);
    s.node('db', 680, 140, '🗄️', 'Database', MD);
    s.link('lFA', [255, 140], [378, 140]);
    s.link('lAD', [462, 140], [638, 140]);
    s.packet('pi', 'input', BLU);
    s.packet('pq', 'query', YEL);
    s.packet('pr', 'rows', GRN);
    s.tag('tpl', 400, 245, 'query = "SELECT * FROM accounts WHERE name = \'" + input + "\'"', 'note');
    s.tag('fix', 400, 245, 'query = "SELECT * FROM accounts WHERE name = ?"   + data: [input]', 'good');
    s.tag('qry', 400, 290, 'SELECT * FROM accounts WHERE name = \'asha\'', '');
    s.tag('res', 400, 335, '✔ 1 row: asha', 'good');
    s.tag('resB', 400, 335, '✖ ALL rows: every customer\'s data', 'bad');
    s.tag('why', 400, 380, 'The input changed the command: data became code', 'bad');
    s.tag('def', 400, 380, '🛡️ Parameterised queries · least-privilege DB account · allow-list input · OWASP A05', 'good');
  },
  steps: [
    { text: '<b>SQL injection</b> happens when an app builds a database query by pasting the user\'s input straight into the query text. Here, a search box puts whatever you type between quote marks inside the query.',
      run(s) { showAll(s, ['form', 'lab', 'inp', 'app', 'db', 'lFA', 'lAD', 'tpl']); s.setText('inp', '…'); } },
    { text: 'With normal input, like the name asha, the query asks for one name, and the database returns one row.',
      async run(s, a) {
        s.setText('inp', 'asha');
        await fly(s, a, 'pi', [[255, 140], 'app'], 800);
        s.setText('qry', 'SELECT * FROM accounts WHERE name = \'asha\''); s.show('qry');
        await fly(s, a, 'pq', ['app', 'db'], 800);
        await fly(s, a, 'pr', ['db', 'app', [255, 140]], 1000);
        s.hide('resB'); s.setText('res', '✔ 1 row: asha'); s.show('res');
      } },
    { text: 'Now an attacker types text that contains SQL symbols: a quote mark, followed by the words or one equals one. Pasted in, the quote ends the name early, and the rest becomes part of the command. The condition is now true for every row, so the database returns everyone\'s data. The input has become <b>code</b>.',
      async run(s, a) {
        s.setText('inp', 'x\' OR \'1\'=\'1');
        await fly(s, a, 'pi', [[255, 140], 'app'], 800);
        s.setText('qry', 'SELECT * FROM accounts WHERE name = \'x\' OR \'1\'=\'1\''); s.show('qry'); s.hl('qry');
        await fly(s, a, 'pq', ['app', 'db'], 800);
        await fly(s, a, 'pr', ['db', 'app', [255, 140]], 1000);
        s.hide('res'); s.show('resB'); s.show('why');
      } },
    { text: 'The fix is a <b>parameterised query</b>, also called a prepared statement. The query is sent with a placeholder, and the input is sent separately, as data only. The database never treats it as SQL, so the strange text is just a name that matches nobody.',
      async run(s, a) {
        s.hl('qry', false); hideAll(s, ['tpl', 'why']); s.show('fix');
        s.setText('inp', 'x\' OR \'1\'=\'1');
        s.setText('qry', 'WHERE name = ?   with name = "x\' OR \'1\'=\'1"');
        await fly(s, a, 'pq', ['app', 'db'], 900);
        s.hide('resB'); s.setText('res', '✔ 0 rows: just a strange name'); s.show('res');
      } },
    { text: 'Add more layers. Give the app\'s database account only the rights it needs, check input against an allowed pattern, and never build queries by joining strings. Injection is on the best-known top ten list of web security risks.',
      run(s) { s.hide('why'); s.show('def'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'xss',
  title: 'XSS and CSRF: two web attacks that abuse the browser\'s trust',
  build(s) {
    s.node('atk', 100, 95, '😈', 'Attacker', SM);
    s.node('site', 400, 95, '🌐', 'Trusted site\n(forum or bank)', MD);
    s.node('vic', 400, 300, '💻', 'Victim\'s browser', MD);
    s.node('evil', 690, 300, '🕸️', 'Attacker\'s page', MD);
    s.link('lAS', [136, 95], [358, 95]);
    s.link('lSV', [400, 176], [400, 269]);
    s.link('lVA', [358, 290], [136, 112], { dashed: true });
    s.link('lEV', [648, 300], [442, 300]);
    s.tag('cm', 250, 40, 'comment: <script>steal(cookie)</script>', 'bad');
    s.tag('stored', 560, 95, '💾 saved as-is', 'plain');
    s.packet('pcm', 'comment + script', RED);
    s.packet('pg', 'page + script', RED);
    s.packet('pc', '🍪 cookie', YEL);
    s.tag('imp', 180, 300, '✖ attacker logs in as the victim', 'bad');
    s.tag('enc', 595, 205, '✔ encoded: &lt;script&gt; shows as text', 'good');
    s.tag('csp', 595, 240, '+ CSP header · HttpOnly cookies (Lesson 33)', 'good');
    s.tag('ck2', 400, 385, '🍪 bank cookie (logged in)', 'note');
    s.tag('frm', 660, 230, 'hidden form: transfer ₹10,000', 'bad');
    s.packet('pf', 'hidden form', RED);
    s.packet('pt', 'transfer + 🍪', RED);
    s.tag('done', 200, 300, '✖ valid session → transfer done', 'bad');
    s.tag('tok', 595, 205, '🛡️ secret CSRF token in the bank\'s own forms', 'good');
    s.tag('ss', 595, 240, '🛡️ SameSite: no cookie on cross-site posts', 'good');
    s.tag('diff', 400, 22, 'XSS: attacker\'s code runs IN the site · CSRF: your browser sends a forged request', '');
  },
  steps: [
    { text: '<b>Cross-site scripting</b>, or XSS, is an injection attack on web pages. The attacker posts a comment that contains a <b>script</b> instead of plain text, and the site saves it without cleaning it. This is called stored XSS.',
      async run(s, a) {
        showAll(s, ['atk', 'site', 'lAS', 'cm']);
        await fly(s, a, 'pcm', ['atk', 'site'], 1100); s.show('stored');
      } },
    { text: 'When the victim opens the page, the site sends that comment along with its own content. The victim\'s browser cannot tell it apart from the site\'s real code, so it <b>runs the script</b>. The script can read the site\'s cookies or session token and send them to the attacker, who can then act as the victim.',
      async run(s, a) {
        showAll(s, ['vic', 'lSV']);
        await fly(s, a, 'pg', ['site', 'vic'], 1100);
        s.show('lVA'); await fly(s, a, 'pc', [[358, 290], [136, 112]], 1100); s.show('imp');
      } },
    { text: 'The main defence is <b>output encoding</b>. Before putting user text into a page, the site turns special characters, like the less-than sign, into harmless codes. The browser then shows the script as text instead of running it. Extra layers: a content security policy, and HttpOnly cookies that scripts cannot read, from Lesson 33.',
      run(s) { s.hide('imp'); showAll(s, ['enc', 'csp']); s.hl('cm'); } },
    { text: '<b>Cross-site request forgery</b> is different. The victim is logged in to the bank, so the browser holds the bank\'s cookie. The victim then opens the attacker\'s page. Hidden in it is a form that sends a transfer request to the bank, automatically.',
      async run(s, a) {
        s.hl('cm', false); hideAll(s, ['cm', 'stored', 'enc', 'csp', 'imp', 'lVA', 'lAS', 'atk']);
        showAll(s, ['site', 'vic', 'lSV', 'evil', 'lEV', 'ck2', 'frm']);
        await fly(s, a, 'pf', ['evil', 'vic'], 1100);
      } },
    { text: 'The browser attaches the bank\'s cookie to that request on its own. So the bank sees a valid session, and makes the transfer. The attacker never saw the cookie. It only made the victim\'s browser send a request the victim did not intend.',
      async run(s, a) { await fly(s, a, 'pt', ['vic', 'site'], 1100); s.show('done'); } },
    { text: 'Defences. The bank puts a secret, random <b>token</b> in its own forms, and rejects any request without it. The attacker\'s page cannot know the token. <b>SameSite</b> cookies stop the browser from attaching the cookie to a form posted from another site. In short: cross-site scripting runs the attacker\'s code inside the trusted site, while request forgery borrows your logged-in browser.',
      run(s) { hideAll(s, ['frm', 'done']); showAll(s, ['tok', 'ss', 'diff']); } },
  ]
},
];
