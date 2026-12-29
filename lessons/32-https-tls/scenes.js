/* Lesson 32: HTTPS, SSL/TLS: animated scenes
 * Facts: RFC 8446 / RFC 9846 (TLS 1.3: security properties, Figure 1 handshake, "1-RTT"), RFC 9110 (https default port 443),
 * RFC 5280 (certificate fields, path validation), RFC 9525 (a wildcard matches one label), RFC 6797 (HSTS),
 * Cloudflare blog "Introducing 0-RTT" (TLS 1.2 = two round trips, TLS 1.3 = one), Chromium blog "An Update on the Lock Icon" (2023).
 * The badssl.com certificate details (names and dates) were read with openssl on 29 Dec 2026.
 * mybank.example and mybank-secure-login.example are made-up names (.example is reserved for examples).
 */
const COL = { data: '#38bdf8', ok: '#4ade80', tls: '#c084fc', bad: '#f87171', key: '#fbbf24', gray: '#94a3b8' };
const paint = (s, id, c) => { s.items[id].g.style.stroke = c; };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));

// Two vertical timelines (browser on the left, server on the right), as in Lessons 26 and 27
const CX = 270, SX = 530, LC = 140, RC = 660;
function timeline(s, left, right, top, bottom) {
  s.tag('cT', CX, 24, left, 'title');
  s.tag('sT', SX, 24, right, 'title');
  s.link('cl', [CX, top], [CX, bottom]);
  s.link('sl', [SX, top], [SX, bottom]);
}
// One message arrow with a packet that flies along it. dir 'cs' = browser → server, 'sc' = server → browser.
function arrow(s, id, dir, y1, y2, pkt, color, label, o = {}) {
  const x1 = dir === 'cs' ? CX : SX, x2 = dir === 'cs' ? SX : CX;
  s.link(id, [x1, y1], [x2, y2]);
  paint(s, id, color);
  s.packet(id + 'P', pkt, color);
  if (label) s.tag(id + 'L', dir === 'cs' ? RC : LC, y2, label, o.cls || '');
  (s.ar || (s.ar = {}))[id] = [[x1, y1], [x2, y2]];
}
async function send(s, a, id, ms = 1300) {
  const [p, q] = s.ar[id];
  s.at(id + 'P', p); s.show(id + 'P');
  await s.move(id + 'P', [p, q], ms, a);
  s.hide(id + 'P'); s.show(id);
  if (s.items[id + 'L']) s.show(id + 'L');
}
// Fly a packet along a path of item ids / points, then hide it
async function fly(s, a, id, path, ms) {
  s.at(id, path[0]); s.show(id);
  await s.move(id, path, ms, a);
  s.hide(id);
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why',
  title: 'Plain HTTP on café Wi-Fi: anyone on the path can read it, change it, or fake the bank',
  build(s) {
    s.tag('mode', 400, 30, 'Plain HTTP: the data is readable text', 'title');
    const o = { w: 80, h: 60, iconSize: 28 };
    s.node('me', 105, 140, '💻', 'Your laptop\n(café Wi-Fi)', o);
    s.node('wifi', 285, 140, '📶', 'Café Wi-Fi router', o);
    s.node('isp', 475, 140, '🌐', 'ISP + other routers', o);
    s.node('bank', 690, 140, '🏦', 'mybank.example', o);
    s.node('eve', 285, 300, '😈', 'Someone on the same Wi-Fi', o);
    s.link('l1', 'me', 'wifi'); s.link('l2', 'wifi', 'isp'); s.link('l3', 'isp', 'bank');
    s.link('l4', [285, 172], [285, 268], { dashed: true });
    s.packet('req', 'POST /login pass=1234', COL.data);
    s.packet('cp', 'POST /login pass=1234', COL.data);
    s.packet('resp', 'Pay to: account 4521', COL.ok);
    s.packet('req2', 'GET /login', COL.data);
    s.packet('fake', 'Fake login page', COL.bad);
    s.packet('enc', '🔒 9f#Qa7…x2Lk', COL.tls);
    s.packet('cp2', '🔒 9f#Qa7…x2Lk', COL.tls);
    s.tag('p1', 590, 262, '✖ Reads it: pass=1234 (no confidentiality)', 'bad');
    s.tag('p2', 590, 300, '✖ Changes it: account 999 (no integrity)', 'bad');
    s.tag('p3', 590, 338, '✖ Fakes the bank (no authentication)', 'bad');
    s.tag('g1', 590, 262, '✔ Sees only scrambled bytes (confidentiality)', 'good');
    s.tag('g2', 590, 300, '✔ Any change is detected (integrity)', 'good');
    s.tag('g3', 590, 338, '✔ Fake has no valid certificate (authentication)', 'good');
    s.tag('sum', 400, 395, 'HTTPS = HTTP + TLS → confidentiality · integrity · authentication', 'good');
  },
  steps: [
    { text: 'With plain <b>HTTP</b>, your request travels as <b>readable text</b>. On café Wi-Fi, it passes the Wi-Fi router, your ISP and other routers before it reaches the bank. Anyone watching one of these hops can see it.',
      async run(s, a) { showAll(s, ['mode', 'me', 'wifi', 'isp', 'bank', 'l1', 'l2', 'l3']);
        await fly(s, a, 'req', ['me', 'wifi', 'isp', 'bank'], 2200); } },
    { text: 'Problem one: <b>anyone on the path can read it</b>. Someone on the same Wi-Fi quietly copies the login request and sees the password. Keeping data secret from everyone else is called <b>confidentiality</b>. Plain HTTP has none.',
      async run(s, a) { showAll(s, ['eve', 'l4']);
        await fly(s, a, 'req', ['me', 'wifi'], 800);
        await Promise.all([fly(s, a, 'req', ['wifi', 'isp', 'bank'], 1400), fly(s, a, 'cp', ['wifi', 'eve'], 900)]);
        s.show('p1'); } },
    { text: 'Problem two: <b>anyone on the path can change it</b>. The bank replies: pay to account 4521. On the way, the attacker swaps it to account 999, and your browser cannot tell. Making sure data is not changed on the way is called <b>integrity</b>.',
      async run(s, a) { showAll(s, ['eve', 'l4', 'p1']); s.setText('resp', 'Pay to: account 4521');
        await fly(s, a, 'resp', ['bank', 'isp', 'wifi', 'eve'], 1800);
        s.setText('resp', 'Pay to: account 999');
        await fly(s, a, 'resp', ['eve', 'wifi', 'me'], 1200);
        s.show('p2'); } },
    { text: 'Problem three: <b>someone can pretend to be the bank</b>. The attacker answers your request itself, with a fake login page. With plain HTTP, the browser has no way to check who is really answering. Checking who you are talking to is called <b>authentication</b>.',
      async run(s, a) { showAll(s, ['eve', 'l4', 'p1', 'p2']);
        await fly(s, a, 'req2', ['me', 'wifi', 'eve'], 1200);
        await fly(s, a, 'fake', ['eve', 'wifi', 'me'], 1200);
        s.show('p3'); } },
    { text: '<b>HTTPS</b> fixes all three. The same request now travels inside <b>TLS</b>. The attacker sees only scrambled bytes, any change is detected, and a fake server cannot prove that it is the bank. Confidentiality, integrity and authentication: remember these three words.',
      async run(s, a) { showAll(s, ['eve', 'l4']); hideAll(s, ['p1', 'p2', 'p3']);
        s.setText('mode', 'HTTPS: the same data, inside TLS 🔒');
        await fly(s, a, 'enc', ['me', 'wifi'], 800);
        await Promise.all([fly(s, a, 'enc', ['wifi', 'isp', 'bank'], 1400), fly(s, a, 'cp2', ['wifi', 'eve'], 900)]);
        showAll(s, ['g1', 'g2', 'g3', 'sum']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stack',
  title: 'HTTPS = the same HTTP, inside TLS, on top of TCP (port 80 vs port 443)',
  build(s) {
    s.tag('lT', 210, 40, 'HTTP', 'title');
    s.tag('rT', 590, 40, 'HTTPS', 'title');
    s.bar('lh', 210, 95, 250, 44, 'HTTP: GET, POST, status codes', '#1e3a8a');
    s.tag('lnone', 210, 150, '(no security layer)', 'plain');
    s.bar('lt', 210, 205, 250, 44, 'TCP · port 80', '#334155');
    s.bar('li', 210, 260, 250, 44, 'IP', '#334155');
    s.bar('rh', 590, 95, 250, 44, 'HTTP: exactly the same', '#1e3a8a');
    s.bar('rs', 590, 150, 250, 44, 'TLS: encrypt · check · prove', '#6b21a8');
    s.bar('rt', 590, 205, 250, 44, 'TCP · port 443', '#334155');
    s.bar('ri', 590, 260, 250, 44, 'IP', '#334155');
    s.packet('pl', 'GET /account?id=42', COL.data);
    s.packet('pr', 'GET /account?id=42', COL.data);
    s.tag('lw', 210, 325, 'On the wire: GET /account?id=42', 'bad');
    s.tag('rw', 590, 325, 'On the wire: 17 03 03 … scrambled', 'good');
    s.tag('osi', 400, 385, 'OSI interview answer: presentation layer (Lesson 6) · TCP/IP: application layer', 'note');
    s.tag('h3', 400, 385, 'HTTP/3: TLS 1.3 is built into QUIC, which runs over UDP port 443 (Lesson 27)', 'note');
  },
  steps: [
    { text: 'Plain <b>HTTP</b> sits directly on <b>TCP</b>. The browser connects to port 80, and the request goes out as readable text. Lesson 31 covered what is inside it: methods, status codes and headers.',
      async run(s, a) { showAll(s, ['lT', 'lh', 'lnone', 'lt', 'li']); s.hl('lh');
        await fly(s, a, 'pl', ['lh', 'lt', 'li', [210, 325]], 1600); s.show('lw'); } },
    { text: '<b>HTTPS</b> is not a new language. It is the <b>same HTTP</b>, carried inside a security layer called <b>TLS</b>, Transport Layer Security. TLS sits between HTTP and TCP. The default port changes from 80 to <b>443</b>.',
      run(s) { s.hl('lh', false); showAll(s, ['lw', 'rT', 'rh', 'rs', 'rt', 'ri']); s.hl('rs'); s.hl('rt'); } },
    { text: 'Watch the same request go down each stack. With HTTP, anyone on the path can read it. With HTTPS, TLS turns every request and response into scrambled <b>records</b> that only the browser and the server can read.',
      async run(s, a) { s.hl('rt', false); showAll(s, ['lw', 'rT', 'rh', 'rs', 'rt', 'ri']); s.hl('rs');
        s.setText('pr', 'GET /account?id=42');
        await fly(s, a, 'pr', ['rh', 'rs'], 800);
        s.setText('pr', '🔒 17 03 03 …');
        await fly(s, a, 'pr', ['rs', 'rt', 'ri', [590, 325]], 1300); s.show('rw'); } },
    { text: 'Which layer is TLS? It runs on top of TCP and below HTTP. In OSI interview answers, encryption is the <b>presentation layer\'s</b> job, as in Lesson 6. In the TCP/IP model, it is part of the application layer.',
      run(s) { showAll(s, ['rw', 'osi']); s.hl('rs'); } },
    { text: 'One special case. <b>HTTP/3</b> does not use TCP at all. It runs on QUIC over UDP, and TLS 1.3 is built into QUIC itself, as you saw in Lesson 27. So HTTP/3 is always encrypted.',
      run(s) { s.hide('osi'); showAll(s, ['rw', 'h3']); s.hl('rs', false); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'handshake',
  title: 'The TLS 1.3 handshake, simplified (it starts after the TCP handshake)',
  build(s) {
    timeline(s, '💻 Browser', '🗄️ mybank.example', 44, 378);
    s.bar('tcp', 400, 66, 250, 26, 'TCP handshake first (Lesson 26)', '#334155');
    s.tag('tcpT', LC, 66, '1 round trip', 'plain');
    arrow(s, 'ch', 'cs', 92, 132, 'ClientHello', COL.key, 'ClientHello');
    s.tag('c1', LC, 96, 'offers: TLS 1.3, 1.2', 'plain');
    s.tag('c2', LC, 116, '+ cipher suites', 'plain');
    s.tag('c3', LC, 136, '+ key share + site name', 'plain');
    arrow(s, 'sh', 'sc', 152, 196, 'ServerHello + 🔒…', COL.key, 'ServerHello + 🔒 …');
    s.tag('s1', RC, 160, 'picks TLS 1.3 + 1 cipher suite', 'plain');
    s.tag('s2', RC, 178, '+ its key share', 'plain');
    s.tag('s3', RC, 196, '🔒 Certificate', 'plain');
    s.tag('s4', RC, 214, '🔒 CertificateVerify (proof)', 'plain');
    s.tag('s5', RC, 232, '🔒 Finished', 'plain');
    s.tag('key', 400, 244, '🔑 both compute the same keys', 'note');
    s.tag('chk', LC, 262, '✔ checks the certificate', 'note');
    arrow(s, 'cf', 'cs', 278, 318, '🔒 Finished + GET /', COL.tls, '🔒 Finished + request');
    arrow(s, 'rs', 'sc', 332, 372, '🔒 200 OK', COL.tls, '🔒 encrypted reply');
    s.tag('sum', 400, 399, 'TLS 1.3: 1 round trip before the request (TLS 1.2 needed 2)', 'good');
  },
  steps: [
    { text: 'HTTPS runs over TCP, so first comes the TCP handshake from Lesson 26: SYN, SYN-ACK, ACK. That costs one round trip. Only then does TLS start its own handshake, to check the server and agree on keys.',
      run(s) { showAll(s, ['cT', 'sT', 'cl', 'sl', 'tcp', 'tcpT']); } },
    { text: 'The browser sends a <b>Client Hello</b>. It lists the TLS versions it supports, and its <b>cipher suites</b>. A cipher suite is a named set of encryption methods. It also sends its <b>key share</b> for the key exchange, and the name of the site it wants.',
      async run(s, a) { await send(s, a, 'ch'); showAll(s, ['c1', 'c2', 'c3']); } },
    { text: 'The server answers with a <b>Server Hello</b>. It picks TLS 1.3 and one cipher suite, and adds its own key share. Now both sides can compute the same secret keys. Everything after this is encrypted: the server\'s <b>certificate</b>, a <b>signature</b> proving it owns that certificate, and a Finished message.',
      async run(s, a) { await send(s, a, 'sh'); showAll(s, ['s1', 's2', 's3', 's4', 's5', 'key']); } },
    { text: 'The browser <b>checks the certificate</b>: the right name, not expired, signed by a trusted authority. It checks the signature too. Then it sends its own Finished message, and right behind it, the first encrypted HTTP request.',
      async run(s, a) { s.show('chk'); await s.wait(500, a); await send(s, a, 'cf'); } },
    { text: 'The server sends back the encrypted response. Count the cost: TLS 1.3 needs <b>one round trip</b> before the first request. The older TLS 1.2 needed <b>two</b>. A returning visitor can even send data with zero round trips, but that early data can be replayed, so servers use it with care.',
      async run(s, a) { await send(s, a, 'rs'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'keys',
  title: 'Why TLS uses both: asymmetric keys to start, a fast symmetric session key for the data',
  build(s) {
    s.tag('mode', 400, 30, 'The problem: both sides need the same key', 'title');
    const o = { w: 80, h: 60, iconSize: 28 };
    s.node('br', 110, 140, '💻', 'Browser', o);
    s.node('sv', 690, 140, '🗄️', 'Server', o);
    s.node('eye', 400, 300, '👀', 'Anyone watching', o);
    s.link('ln', 'br', 'sv');
    s.link('le', [400, 146], [400, 268], { dashed: true });
    s.packet('k', '🔑 the key', COL.key);
    s.packet('kc', '🔑 the key', COL.key);
    s.tag('stolen', 590, 300, '✖ copies the key → reads everything', 'bad');
    s.tag('pub', 670, 225, '🔓 public key: shown to all', '');
    s.tag('priv', 670, 258, '🔐 private key: never leaves', '');
    s.tag('slow', 670, 290, 'slow, so used only at the start', 'plain');
    s.packet('sa', 'key share A', COL.key);
    s.packet('sb', 'key share B', COL.key);
    s.packet('sac', 'share A', COL.key);
    s.packet('sbc', 'share B', COL.key);
    s.tag('kb', 110, 230, '🔑 session key', 'good');
    s.tag('ks', 670, 322, '🔑 same session key', 'good');
    s.tag('eyeT', 400, 385, '👀 sees both shares, still cannot get the key', 'note');
    ['d1', 'd2', 'd3'].forEach(d => s.packet(d, '🔒 data', COL.tls));
    s.tag('fast', 400, 100, 'Symmetric (e.g. AES) with the session key: fast', 'note');
    s.tag('old', 400, 62, 'Older TLS 1.2: browser locks a secret with the public key', 'plain');
    s.tag('fs', 400, 100, 'TLS 1.3 removed it: a key leaked later cannot unlock old traffic', 'note');
  },
  steps: [
    { text: 'Encrypting needs a key. The fast kind, <b>symmetric</b> encryption, uses <b>one shared key</b> to lock and unlock. But how do the browser and the server get the same key? If the browser just sends it, anyone watching copies it and can read everything.',
      async run(s, a) { showAll(s, ['mode', 'br', 'sv', 'eye', 'ln', 'le']);
        await Promise.all([fly(s, a, 'k', ['br', 'sv'], 1600), s.wait(650, a).then(() => fly(s, a, 'kc', [[400, 140], 'eye'], 900))]);
        s.show('stolen'); } },
    { text: '<b>Asymmetric</b> encryption uses a <b>key pair</b>. The <b>public key</b> can be shown to everyone; it sits inside the server\'s certificate. The <b>private key</b> never leaves the server. What one key does, only the other key can undo or check. This is how the server proves who it is. But it is much slower.',
      run(s) { s.hide('stolen'); s.setText('mode', 'Asymmetric: a public and private key pair'); showAll(s, ['pub', 'priv', 'slow']); } },
    { text: 'So TLS uses the slow kind only at the start. In TLS 1.3, each side sends a public <b>key share</b>. Each side combines the other\'s share with its own secret number, and both get the <b>same session key</b>. The key itself never travels, so someone who sees both shares still cannot work it out.',
      async run(s, a) { s.hide('stolen'); showAll(s, ['pub', 'priv', 'slow']); s.setText('mode', 'Key exchange: same key, never sent');
        await Promise.all([fly(s, a, 'sa', ['br', 'sv'], 1500), fly(s, a, 'sb', ['sv', 'br'], 1500),
          s.wait(600, a).then(() => fly(s, a, 'sac', [[400, 140], 'eye'], 800)), s.wait(600, a).then(() => fly(s, a, 'sbc', [[400, 140], 'eye'], 800))]);
        showAll(s, ['kb', 'ks', 'eyeT']); } },
    { text: 'From then on, all the HTTP data is encrypted with this fast, shared <b>session key</b>. Each connection gets fresh keys, and they are thrown away at the end. Asymmetric for trust and key agreement, symmetric for speed. Lesson 37 explains the algorithms.',
      async run(s, a) { showAll(s, ['pub', 'priv', 'slow', 'kb', 'ks', 'eyeT', 'fast']); s.setText('mode', 'Symmetric: the session key encrypts the data');
        await Promise.all([fly(s, a, 'd1', ['br', 'sv'], 1200), s.wait(300, a).then(() => fly(s, a, 'd2', ['sv', 'br'], 1200)),
          s.wait(600, a).then(() => fly(s, a, 'd3', ['br', 'sv'], 1200))]); } },
    { text: 'Many interview answers describe the older way, from TLS 1.2 and before. The browser made a random secret, locked it with the server\'s public key, and only the private key could unlock it. TLS 1.3 removed this, because if the private key leaked later, recorded old traffic could be unlocked.',
      run(s) { s.hide('fast'); s.setText('mode', 'The older way (TLS 1.2 and before)'); showAll(s, ['pub', 'priv', 'slow', 'kb', 'ks', 'eyeT', 'old', 'fs']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'certificate',
  title: 'Inside a certificate, and the chain of trust: root → intermediate → website',
  build(s) {
    s.area('card', 195, 215, 340, 310, '📜 Certificate (X.509 format)', '');
    s.tag('f1', 195, 115, 'Names: www.mybank.example', '');
    s.tag('f2', 195, 150, '🔓 Public key of the site', '');
    s.tag('f3', 195, 185, 'Issuer: Example Intermediate CA', '');
    s.tag('f4', 195, 220, 'Valid: 1 Dec 2026 to 28 Feb 2027', '');
    s.tag('f5', 195, 255, 'Serial number · use: web server', '');
    s.tag('f6', 195, 305, '✍ Signature of the issuer', 'note');
    s.tag('ts', 610, 40, 'In the trust store (pre-installed)', 'note');
    s.bar('root', 610, 95, 250, 44, '🏛️ Root CA', '#4c1d95');
    s.bar('inter', 610, 205, 250, 44, '🏢 Intermediate CA', '#1e3a8a');
    s.bar('leaf', 610, 315, 250, 44, '📜 www.mybank.example', '#14532d');
    s.link('c1', [610, 117], [610, 183]);
    s.link('c2', [610, 227], [610, 293]);
    s.tag('s1', 685, 150, 'signs ↓', 'plain');
    s.tag('s2', 685, 260, 'signs ↓', 'plain');
    s.tag('nr', 430, 95, 'not sent →', 'plain');
    s.tag('sent', 610, 362, 'Server sends: its cert + intermediate', 'plain');
    s.packet('v1', '✔ signature OK', COL.ok);
    s.packet('v2', '✔ signature OK', COL.ok);
    s.tag('verify', 400, 398, 'Checked upward, signature by signature, until a trusted root ✔', 'good');
  },
  steps: [
    { text: 'A <b>certificate</b> is a website\'s digital ID card. It is a small file in a standard format. It says which <b>names</b> it is valid for, holds the site\'s <b>public key</b>, names the <b>issuer</b>, and has <b>valid from and valid to</b> dates.',
      run(s) { showAll(s, ['card', 'f1', 'f2', 'f3', 'f4', 'f5']); } },
    { text: 'Who vouches for it? A <b>Certificate Authority</b>, or C A, is a trusted organisation. It first checks that the applicant really controls the domain, then <b>signs</b> the certificate. A signature is a mathematical stamp that only the issuer\'s private key can make, and anyone can check it with the issuer\'s public key.',
      run(s) { showAll(s, ['card', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6']); } },
    { text: 'Certificate authorities form a <b>chain of trust</b>. At the top is a <b>root</b> certificate. Roots come pre-installed in your operating system and browser, in a list called the <b>trust store</b>. A root signs an <b>intermediate</b> certificate, and the intermediate signs the website\'s certificate.',
      run(s) { showAll(s, ['ts', 'root', 'inter', 'leaf', 'c1', 'c2', 's1', 's2']); } },
    { text: 'During the handshake, the server sends its own certificate plus the intermediate. The root is not sent, because the browser already has it. Root private keys are kept safely offline, which is one reason roots do not sign websites directly.',
      run(s) { showAll(s, ['ts', 'root', 'inter', 'leaf', 'c1', 'c2', 's1', 's2', 'nr', 'sent']); s.hl('inter'); s.hl('leaf'); } },
    { text: 'Now the browser checks upward. The intermediate\'s public key verifies the signature on the website\'s certificate. The root\'s public key verifies the intermediate. The root is in the trust store, so the whole chain is trusted. If any link fails, the browser shows a warning.',
      async run(s, a) { s.hl('inter', false); s.hl('leaf', false);
        await fly(s, a, 'v1', ['leaf', 'inter'], 1100); s.hl('leaf');
        await fly(s, a, 'v2', ['inter', 'root'], 1100); s.hl('inter'); s.hl('root'); s.show('verify'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'checks',
  title: 'What the browser checks, and what the padlock does NOT mean',
  build(s) {
    s.tag('addr', 400, 32, '🔒 https://www.mybank.example', '');
    ['1. Name matches the site', '2. Within its valid dates', '3. Chains to a trusted root', '4. Not revoked (cancelled)']
      .forEach((t, i) => { s.tag('k' + i, 155, 110 + i * 40, t, ''); s.tag('ok' + i, 292, 110 + i * 40, '✔', 'good'); s.tag('no' + i, 292, 110 + i * 40, '✖', 'bad'); });
    s.tag('you', 585, 95, 'You opened: www.mybank.example', 'plain');
    s.tag('cn', 585, 130, '📜 Cert for: www.mybank.example', '');
    s.tag('cd', 585, 165, 'Valid: Dec 2026 to Feb 2027', '');
    s.tag('ci', 585, 200, 'Signed by: a trusted CA chain', '');
    s.tag('resOk', 585, 250, '✔ Secure connection', 'good');
    s.tag('resBad', 585, 250, '✖ "Your connection is not private"', 'bad');
    s.tag('pad1', 400, 305, 'Padlock / tune icon = encrypted connection to THIS name', 'good');
    s.tag('pad2', 400, 343, 'It does NOT mean the owner is honest. Read the domain!', 'bad');
    s.tag('pad3', 400, 381, 'Chrome, from 2023: the lock became a neutral "tune" icon', 'note');
  },
  steps: [
    { text: 'When a certificate arrives, the browser checks four things. One: the <b>name</b> matches the site you opened. Two: today is within its <b>valid dates</b>. Three: it <b>chains up to a trusted root</b>. Four: it has <b>not been revoked</b>, that is, cancelled early. All pass here, so the connection is marked secure.',
      run(s) { showAll(s, ['addr', 'k0', 'k1', 'k2', 'k3', 'you', 'cn', 'cd', 'ci']);
        for (let i = 0; i < 4; i++) { s.show('ok' + i); s.hide('no' + i); }
        s.hide('resBad'); s.show('resOk'); } },
    { text: 'Here, the certificate was issued for a different name than the site you opened. A star in a certificate name matches only one part of a name. Even a perfectly valid certificate for another name means the wrong server, so the browser stops with a full-page warning.',
      run(s) { s.setText('addr', '⚠️ https://wrong.host.badssl.com');
        s.setText('you', 'You opened: wrong.host.badssl.com'); s.setText('cn', '📜 Cert for: *.badssl.com, badssl.com');
        s.setText('cd', 'Valid: Dec 2026 to Mar 2027'); s.setText('ci', 'Signed by: a trusted CA chain');
        for (let i = 0; i < 4; i++) { s.hide('ok' + i); s.hide('no' + i); }
        s.show('no0'); s.hide('resOk'); s.show('resBad'); } },
    { text: 'This test certificate expired in April 2015. Expired certificates are rejected too. Since March 2026, a public certificate may be valid for at most 200 days, and that limit keeps shrinking. That is why renewal is automated.',
      run(s) { s.setText('addr', '⚠️ https://expired.badssl.com');
        s.setText('you', 'You opened: expired.badssl.com'); s.setText('cn', '📜 Cert for: *.badssl.com');
        s.setText('cd', 'Valid: 9 Apr 2015 to 12 Apr 2015'); s.setText('ci', 'Signed by: COMODO (a real CA)');
        for (let i = 0; i < 4; i++) { s.hide('ok' + i); s.hide('no' + i); }
        s.show('no1'); s.hide('resOk'); s.show('resBad'); } },
    { text: 'This certificate is <b>self-signed</b>: the site signed its own ID card. No trusted authority vouches for it, so anyone could have made it. That is exactly what an attacker in the middle would show you. Never click through this warning on a bank or login page.',
      run(s) { s.setText('addr', '⚠️ https://self-signed.badssl.com');
        s.setText('you', 'You opened: self-signed.badssl.com'); s.setText('cn', '📜 Cert for: *.badssl.com');
        s.setText('cd', 'Valid: Dec 2026 to Dec 2028'); s.setText('ci', 'Signed by: itself (issuer = subject)');
        for (let i = 0; i < 4; i++) { s.hide('ok' + i); s.hide('no' + i); }
        s.show('no2'); s.hide('resOk'); s.show('resBad'); } },
    { text: 'Now the trap. A phishing site on a look-alike name gets a free, valid certificate for <b>its own</b> name. Every check passes, and the browser shows the secure icon. The padlock only means the connection to <b>this name</b> is encrypted. It does not mean the site is honest. Always read the domain name.',
      run(s) { s.setText('addr', '🔒 https://mybank-secure-login.example');
        s.setText('you', 'You opened: mybank-secure-login.example'); s.setText('cn', '📜 Cert for: mybank-secure-login.example');
        s.setText('cd', 'Valid: Dec 2026 to Mar 2027'); s.setText('ci', 'Signed by: a trusted CA (free, automatic)');
        for (let i = 0; i < 4; i++) { s.show('ok' + i); s.hide('no' + i); }
        s.hide('resBad'); s.show('resOk'); showAll(s, ['pad1', 'pad2']); } },
    { text: 'Google says nearly all phishing sites use HTTPS, so they show the lock too. That is why, in 2023, Chrome began replacing the lock icon with a neutral <b>tune</b> icon, which does not suggest trust. Chrome still warns clearly when a connection is not secure.',
      run(s) { showAll(s, ['pad1', 'pad2', 'pad3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hsts',
  title: 'From http:// to https://: the redirect, its weak spot, and HSTS',
  build(s) {
    timeline(s, '💻 Browser', '🗄️ mybank.example', 44, 376);
    arrow(s, 'p1', 'cs', 60, 100, 'GET http://… (port 80)', COL.bad, 'plain HTTP, port 80', { cls: 'bad' });
    arrow(s, 'p2', 'sc', 108, 148, '301 → https://', COL.gray, '301: go to https://');
    arrow(s, 'p3', 'cs', 156, 196, '🔒 HTTPS (port 443)', COL.tls, '🔒 HTTPS, port 443');
    s.tag('atk', LC, 88, '😈 this step can be hijacked', 'bad');
    s.tag('strip', RC, 140, 'SSL stripping (Lesson 39)', 'note');
    arrow(s, 'p4', 'sc', 204, 244, '🔒 200 OK + HSTS', COL.tls, '🔒 reply + HSTS header');
    s.tag('hdr', 400, 270, 'Strict-Transport-Security: max-age=31536000', 'note');
    s.tag('mem', LC, 292, '🧠 remembers: HTTPS only', 'note');
    s.tag('yr', LC, 323, 'for 1 year (max-age)', 'plain');
    s.tag('later', 400, 300, 'later: next visit ↓', 'plain');
    arrow(s, 'p5', 'cs', 326, 366, '🔒 HTTPS directly', COL.tls, '🔒 straight to HTTPS');
    s.tag('ty1', LC, 349, 'you type http://', 'plain');
    s.tag('ty2', LC, 368, '→ browser sends https://', 'plain');
    s.tag('pre', 400, 398, 'First visit? Built-in HSTS preload list · browsers increasingly try HTTPS first', 'good');
  },
  steps: [
    { text: 'You type mybank dot example, without HTTPS in front. Traditionally the browser first tried plain HTTP on port 80. The server answers with a <b>redirect</b>, status 301, which says: use the HTTPS address instead. Then the real, encrypted connection starts. Lesson 31 covered redirects.',
      async run(s, a) { showAll(s, ['cT', 'sT', 'cl', 'sl']); await send(s, a, 'p1'); await send(s, a, 'p2'); await send(s, a, 'p3'); } },
    { text: 'But that first plain request is a weak spot. An attacker in the middle can answer it, hide the redirect and keep you on plain HTTP, while it talks HTTPS to the bank. This is called SSL stripping. Lesson 39 covers attacks like this.',
      run(s) { showAll(s, ['atk', 'strip']); s.hl('p1'); } },
    { text: 'The fix is <b>HSTS</b>, short for HTTP Strict Transport Security. The bank\'s HTTPS reply carries one header: Strict Transport Security, with a max age of one year. The browser remembers: for this site, HTTPS only. The header is ignored if it arrives over plain HTTP.',
      async run(s, a) { s.hl('p1', false); showAll(s, ['atk', 'strip']); await send(s, a, 'p4'); showAll(s, ['hdr', 'mem', 'yr']); } },
    { text: 'On the next visit, even if you type plain HTTP, the browser switches to HTTPS <b>before</b> sending anything. No plain request ever leaves. And if the certificate is bad, the browser refuses, with no button to click through.',
      async run(s, a) { showAll(s, ['hdr', 'mem', 'yr', 'later', 'ty1', 'ty2']); await send(s, a, 'p5'); } },
    { text: 'One gap is left: the very first visit. So browsers ship a built-in <b>preload list</b> of HTTPS-only sites. And browsers increasingly try HTTPS first by themselves. Plain HTTP is slowly disappearing from the public web.',
      run(s) { s.show('pre'); } },
  ]
},
];
