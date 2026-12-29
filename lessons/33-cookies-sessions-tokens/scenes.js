/* Lesson 33: Cookies, Sessions and Tokens (JWT): animated scenes
 * Facts used: RFC 9110 (HTTP is "a stateless application-level protocol"; 401 vs 403),
 * RFC 6265 (Set-Cookie / Cookie; example cookie SID=31d4d96e407aad42; Max-Age wins over Expires;
 * no Expires/Max-Age = session cookie; "ambient authority" = CSRF), MDN Set-Cookie (Domain: host-only when omitted,
 * subdomains when set; Secure = https only; HttpOnly = no document.cookie; SameSite Strict/Lax/None, None needs Secure),
 * OWASP Session Management Cheat Sheet (random meaningless IDs, invalidate on logout), roadmap.sh (Redis store,
 * sticky sessions vs shared store), RFC 7519 / RFC 7515 (JWT = Base64URL header.payload.signature),
 * OWASP JWT Cheat Sheet ("only base64url encoded, not encrypted"), RFC 6750 (Authorization: Bearer, TLS, short-lived),
 * RFC 6749 (refresh tokens), MDN Web Storage + storage quotas (5 MiB each per origin), OWASP HTML5 Cheat Sheet,
 * OWASP CSRF Cheat Sheet (SameSite = defence in depth, CSRF tokens).
 * The JWT shown is a real HS256 token computed for this lesson with a demo secret.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'stateless',
  title: 'HTTP forgets every request. A cookie lets the server recognise you',
  build(s) {
    s.tag('t0', 400, 40, 'HTTP is stateless: every request starts fresh', 'title');
    s.node('br', 110, 200, '🌐', 'Asha\'s browser', SM);
    s.node('sv', 690, 200, '🗄️', 'Server: shop.example', SM);
    s.link('ln', 'br', 'sv', { dashed: true });
    s.packet('p1', 'POST /login (username, password)', '#38bdf8');
    s.packet('p2', 'GET /cart', '#fbbf24');
    s.packet('p3', 'Set-Cookie: SID=31d4d96e407aad42', '#4ade80');
    s.packet('p4', 'GET /cart + Cookie: SID=31d4…', '#38bdf8');
    s.tag('ok1', 650, 115, '✔ Password OK, logged in', 'good');
    s.tag('who', 640, 115, '❓ Who are you? I don\'t remember', 'bad');
    s.tag('st', 400, 290, 'Request 2 has no link to request 1 (Lesson 31)', 'plain');
    s.tag('jar', 120, 300, '🍪 jar: SID=31d4…', 'note');
    s.tag('auto', 400, 290, 'The browser attaches the cookie by itself, every time', 'plain');
    s.tag('rec', 620, 115, '✔ SID 31d4… = Asha: 2 items in cart', 'good');
    s.tag('big', 400, 390, 'A cookie turns "who are you?" into "welcome back"', 'big');
  },
  steps: [
    { text: 'Asha logs in to a shopping site. Her browser sends her username and password, and the server checks them. Login successful.',
      async run(s, a) { showAll(s, ['t0', 'br', 'sv', 'ln']); await fly(s, 'p1', 'br', 'sv', 1600, a); s.show('ok1'); } },
    { text: 'Now she opens her cart. This is a brand new request. HTTP is <b>stateless</b>, so the server does not remember the login at all. It asks: who are you?',
      async run(s, a) { s.hide('ok1'); await fly(s, 'p2', 'br', 'sv', 1400, a); s.show('who'); s.show('st'); } },
    { text: 'The fix. When the login succeeds, the server adds a <b>Set-Cookie</b> header to its response. It means: please keep this session ID, and show it to me every time.',
      async run(s, a) { hideAll(s, ['who', 'st']); await fly(s, 'p3', 'sv', 'br', 1700, a); s.show('jar'); } },
    { text: 'The browser saves it in its cookie jar for this site. On every later request to the site, it adds a <b>Cookie</b> header automatically. The server reads the ID and knows it is Asha.',
      async run(s, a) { s.show('auto'); await fly(s, 'p4', 'br', 'sv', 1700, a); s.show('rec'); } },
    { text: 'So a <b>cookie</b> is a small piece of data that the server asks the browser to keep, and send back with later requests. It adds memory on top of stateless HTTP.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'attributes',
  title: 'Cookie attributes: how long it lives, where it goes, who can read it',
  build(s) {
    s.tag('t0', 400, 30, 'Set-Cookie: name=value, then attributes for the browser', 'title');
    s.bar('a0', 115, 72, 110, 32, 'SID=31d4…', '#7c3aed');
    s.bar('a1', 216, 72, 76, 32, 'Path=/', '#334155');
    s.bar('a2', 304, 72, 84, 32, 'Secure', '#b45309');
    s.bar('a3', 402, 72, 96, 32, 'HttpOnly', '#0e7490');
    s.bar('a4', 522, 72, 128, 32, 'SameSite=Lax', '#be185d');
    s.tag('r1', 690, 72, '← login cookie', 'plain');
    s.bar('b0', 115, 114, 110, 32, 'theme=dark', '#7c3aed');
    s.bar('b1', 258, 114, 160, 32, 'Max-Age=31536000', '#15803d');
    s.bar('b2', 384, 114, 76, 32, 'Path=/', '#334155');
    s.tag('r2', 600, 114, '← preference cookie (1 year)', 'plain');
    /* lifetime demo */
    s.area('jarA', 230, 290, 330, 150, 'After closing and reopening the browser', '');
    s.tag('jS', 230, 280, '🍪 SID=31d4… (session cookie)', '');
    s.tag('jSx', 230, 280, '✖ SID deleted: it was a session cookie', 'bad');
    s.tag('jT', 230, 325, '🍪 theme=dark (Max-Age: 1 year) ✔ kept', 'good');
    s.tag('L1', 600, 250, 'No Expires or Max-Age → session cookie', 'plain');
    s.tag('L2', 600, 285, 'Expires or Max-Age → persistent cookie', 'plain');
    s.tag('L3', 600, 320, 'Both set? Max-Age wins', 'plain');
    /* browser and server for scope / Secure / HttpOnly */
    s.node('br', 110, 285, '🌐', 'Browser', SM);
    s.node('sv', 690, 285, '🗄️', 'shop.example', SM);
    s.link('ln', 'br', 'sv', { dashed: true });
    s.link('k1', 'br', [495, 215], { dashed: true });
    s.link('k2', 'br', [440, 285], { dashed: true });
    s.link('k3', 'br', [465, 355], { dashed: true });
    s.packet('ck', 'Cookie: SID=31d4…', '#4ade80');
    s.tag('scN', 400, 170, 'Domain not set → host-only · Path=/ → every page of the site', 'note');
    s.tag('sc1', 600, 215, 'shop.example → ✔ gets SID', 'good');
    s.tag('sc2', 600, 285, 'api.shop.example → ✖ (host-only cookie)', 'bad');
    s.tag('sc3', 600, 355, 'news.example → ✖ never (another site)', 'bad');
    s.packet('pS', 'HTTPS request + Cookie: SID=31d4…', '#4ade80');
    s.packet('pH', 'http:// request (no cookie)', '#fbbf24');
    s.tag('secT', 400, 200, 'Secure: sent only over HTTPS (Lesson 32)', 'good');
    s.tag('secX', 400, 360, 'Over plain HTTP the browser leaves the cookie out', 'bad');
    s.tag('jsT', 400, 200, '📜 A script on the page reads document.cookie', 'note');
    s.tag('jsR', 400, 240, '→ "theme=dark" only. SID is HttpOnly, so it is hidden', 'good');
    s.packet('pS2', 'Request still carries SID ✔', '#4ade80');
    s.tag('ss1', 400, 210, 'Strict: only requests from the same site', '');
    s.tag('ss2', 400, 250, 'Lax: also when you click a link from another site', '');
    s.tag('ss3', 400, 290, 'None: every cross-site request (must also be Secure)', '');
    s.tag('ss4', 400, 335, 'Missing SameSite? Chrome treats it as Lax. Scene 7 shows why it matters', 'note');
    s.tag('big', 400, 395, 'Attributes = when, where and to whom it is sent', 'big');
  },
  steps: [
    { text: 'A <b>Set-Cookie</b> header has a name and value, then <b>attributes</b>. Attributes are instructions for the browser: how long to keep the cookie, where to send it, and who may read it.',
      run(s) { showAll(s, ['t0', 'a0', 'a1', 'a2', 'a3', 'a4', 'r1', 'b0', 'b1', 'b2', 'r2']); } },
    { text: 'Lifetime. The login cookie has no Expires and no Max-Age, so it is a <b>session cookie</b>. Close the browser and it is gone. The theme cookie has Max-Age of one year, so it is a <b>persistent cookie</b>. It survives.',
      async run(s, a) { s.hl('b1'); showAll(s, ['jarA', 'jS', 'jT', 'L1', 'L2', 'L3']); await s.wait(1400, a); s.hide('jS'); s.show('jSx'); } },
    { text: 'Scope. <b>Domain</b> and <b>Path</b> decide where the cookie goes. With no Domain, only the exact host that set it gets it. Set a Domain, and its subdomains get it too. Another site never gets it.',
      async run(s, a) { s.hl('b1', false); hideAll(s, ['jarA', 'jS', 'jSx', 'jT', 'L1', 'L2', 'L3']); s.hl('a1');
        showAll(s, ['br', 'k1', 'k2', 'k3', 'scN', 'sc1', 'sc2', 'sc3']); await fly(s, 'ck', 'br', [420, 229], 1500, a, true); } },
    { text: '<b>Secure</b> means the cookie is sent only over HTTPS, which Lesson 32 explained. On a plain HTTP request, the browser leaves it out, so it never travels as readable text.',
      async run(s, a) { s.hl('a1', false); hideAll(s, ['k1', 'k2', 'k3', 'ck', 'scN', 'sc1', 'sc2', 'sc3']); s.hl('a2'); showAll(s, ['sv', 'ln', 'secT']);
        await fly(s, 'pS', 'br', 'sv', 1500, a); await fly(s, 'pH', 'br', 'sv', 1500, a); s.show('secX'); } },
    { text: '<b>HttpOnly</b> hides the cookie from JavaScript. A script on the page sees only the theme cookie. The session ID is still sent with every request, but no script can read it and steal it.',
      async run(s, a) { s.hl('a2', false); hideAll(s, ['secT', 'secX']); s.hl('a3'); showAll(s, ['jsT', 'jsR']);
        await fly(s, 'pS2', 'br', 'sv', 1500, a); } },
    { text: '<b>SameSite</b> controls requests that come from other sites. Strict sends the cookie only for same-site requests. Lax also allows clicking a link from another site. None sends it everywhere, and must also be Secure.',
      run(s) { s.hl('a3', false); hideAll(s, ['jsT', 'jsR', 'br', 'sv', 'ln']); s.hl('a4'); showAll(s, ['ss1', 'ss2', 'ss3', 'ss4', 'big']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'session',
  title: 'A server-side session: the data stays on the server, the cookie holds only the ID',
  build(s) {
    s.node('br', 95, 200, '🌐', 'Browser', SM);
    s.node('sv', 400, 200, '🖥️', 'Web server', SM);
    s.node('db', 690, 200, '🗃️', 'Session store\n(e.g. Redis)', SM);
    s.link('l1', 'br', 'sv', { dashed: true });
    s.link('l2', 'sv', 'db', { dashed: true });
    s.packet('login', 'POST /login', '#38bdf8');
    s.packet('mk', 'create session', '#c4b5fd');
    s.packet('setc', 'Set-Cookie: SID=31d4…', '#4ade80');
    s.packet('req', 'GET /cart + Cookie: SID=31d4…', '#38bdf8');
    s.packet('look', 'look up 31d4…', '#c4b5fd');
    s.packet('ans', 'Asha, cart: 2', '#c4b5fd');
    s.packet('out', 'POST /logout', '#fbbf24');
    s.packet('del', 'delete 31d4…', '#f87171');
    s.packet('old', 'Cookie: SID=31d4… (copied)', '#fbbf24');
    s.packet('look2', 'look up 31d4…', '#c4b5fd');
    s.tag('st1', 690, 300, '31d4… → Asha, cart: 2', 'good');
    s.tag('st1x', 690, 300, '✖ 31d4… deleted', 'bad');
    s.tag('jar', 95, 300, '🍪 SID=31d4…', 'note');
    s.tag('msg', 400, 105, '', 'note');
    s.tag('t1', 400, 60, 'Session ID = long, random, meaningless key', 'plain');
    s.node('sv2', 250, 305, '🖥️', 'Web server 2', SM);
    s.link('l3', 'sv2', 'db', { dashed: true });
    s.tag('lb', 560, 350, 'Many servers? Share one store, or use sticky sessions', 'plain');
    s.tag('big', 400, 390, 'Session = data on the server, only the ID in the cookie', 'big');
  },
  steps: [
    { text: 'Asha logs in. The server checks her password, then creates a <b>session</b>: a record of who she is, kept on the server side. Here it is stored in a session store, such as Redis.',
      async run(s, a) { showAll(s, ['br', 'sv', 'db', 'l1', 'l2']); await fly(s, 'login', 'br', 'sv', 1300, a); await fly(s, 'mk', 'sv', 'db', 1100, a);
        s.show('st1'); s.setText('msg', 'Server stores: 31d4… → Asha'); s.show('msg'); } },
    { text: 'The session gets a long, random ID. Only this <b>session ID</b> goes to the browser, inside a cookie. The ID means nothing by itself. It is just a key to find the data.',
      async run(s, a) { await fly(s, 'setc', 'sv', 'br', 1400, a); s.show('jar'); s.show('t1'); s.setText('msg', 'Browser gets only the ID, in a cookie'); } },
    { text: 'On every request, the browser sends the cookie. The server takes the ID, looks it up in the store, and finds Asha and her cart. The server keeps the state, so this is called <b>stateful</b>.',
      async run(s, a) { await fly(s, 'req', 'br', 'sv', 1400, a); await fly(s, 'look', 'sv', 'db', 1000, a); await fly(s, 'ans', 'db', 'sv', 1000, a);
        s.setText('msg', 'Every request = one lookup in the store'); } },
    { text: 'Logout is easy and immediate. The server simply deletes the session from the store, and clears the cookie.',
      async run(s, a) { await fly(s, 'out', 'br', 'sv', 1300, a); await fly(s, 'del', 'sv', 'db', 1000, a); s.hide('st1'); s.show('st1x');
        s.setText('msg', 'Logout = delete the session on the server'); } },
    { text: 'If someone replays a copied cookie, the lookup finds nothing, so they are not logged in. That is why logout must delete the session on the server, not just the cookie in the browser.',
      async run(s, a) { await fly(s, 'old', 'br', 'sv', 1300, a); await fly(s, 'look2', 'sv', 'db', 1000, a);
        s.setText('msg', '✖ 31d4… not found → 401, please log in'); } },
    { text: 'One catch. With many web servers, every server must find the same session. So they share one store, like Redis, or the load balancer keeps each user on one server, called sticky sessions. Lesson 41 covers load balancers.',
      run(s) { showAll(s, ['sv2', 'l3', 'lb', 'big']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'jwt',
  title: 'A JWT: header.payload.signature. Readable by anyone, but tamper-proof',
  build(s) {
    s.tag('t0', 400, 30, 'A JWT = three Base64URL parts joined by dots', 'title');
    s.bar('hb', 140, 80, 220, 36, 'eyJhbGciOiJIUzI1NiIs…', '#be123c');
    s.bar('pb', 400, 80, 240, 36, 'eyJzdWIiOiJ1c2VyNDIi…', '#7c3aed');
    s.bar('sb', 660, 80, 220, 36, 'y-DyZVZTSX7NbXAU…', '#0e7490');
    s.tag('d1', 265, 84, '.', 'title');
    s.tag('d2', 535, 84, '.', 'title');
    s.tag('hl', 140, 120, 'Header', 'plain');
    s.tag('pl', 400, 120, 'Payload (the claims)', 'plain');
    s.tag('sl', 660, 120, 'Signature', 'plain');
    s.tag('hd', 140, 168, '{"alg":"HS256","typ":"JWT"}', '');
    s.tag('pd1', 400, 162, '{"sub":"user42", "name":"Asha",', '');
    s.tag('pd2', 400, 192, '"role":"student",', '');
    s.tag('pd2x', 400, 192, '"role":"admin"  ✎ edited!', 'bad');
    s.tag('pd3', 400, 222, '"iat":1767225600, "exp":1767226500}', '');
    s.tag('sd', 660, 168, 'HMAC(header.payload, secret)', '');
    s.tag('sk', 660, 205, '🔑 secret known only to the server', 'plain');
    s.tag('read', 400, 262, 'Base64URL is an encoding, not encryption: anyone can read it', 'note');
    s.node('sv', 700, 310, '🗄️', 'API server', SM);
    s.tag('chk', 360, 305, 'Server recomputes the signature with its secret', 'plain');
    s.tag('mis', 360, 340, '✖ Signature does not match → token rejected', 'bad');
    s.tag('big', 400, 390, 'Signed, not encrypted: readable but tamper-proof', 'big');
  },
  steps: [
    { text: 'After login, the server can give you a token instead of a session. A <b>JWT</b>, or JSON Web Token, is one string with three parts joined by dots: the header, the payload and the signature.',
      run(s) { showAll(s, ['t0', 'hb', 'pb', 'sb', 'd1', 'd2', 'hl', 'pl', 'sl']); } },
    { text: 'Each part is <b>Base64 URL</b> encoded. Decode the header, and you get plain JSON: which algorithm signed the token, and the type, JWT.',
      run(s) { s.hl('hb'); s.show('hd'); } },
    { text: 'Decode the payload, and you can read the <b>claims</b>: the user ID, the name Asha, the role student, when it was issued, and when it expires. No key was needed. So never put a password in a JWT.',
      run(s) { s.hl('hb', false); s.hl('pb'); showAll(s, ['pd1', 'pd2', 'pd3', 'read']); } },
    { text: 'The third part is the <b>signature</b>. The server computes it from the header and the payload, using a secret key that only the server knows. This is what makes the token trustworthy.',
      run(s) { s.hl('pb', false); s.hl('sb'); s.show('sd'); s.show('sk'); } },
    { text: 'Now an attacker edits the payload, and changes the role from student to admin. Encoding the new payload is easy. But without the secret key, the attacker cannot make a matching signature.',
      run(s) { s.hl('sb', false); s.hide('pd2'); s.show('pd2x'); s.hl('pb'); } },
    { text: 'The server recomputes the signature and compares. It does not match, so the token is rejected. A JWT is <b>signed, not encrypted</b>. Anyone can read it, but nobody can change it unnoticed.',
      run(s) { s.hl('pb', false); s.hide('read'); showAll(s, ['sv', 'chk', 'mis', 'big']); s.hl('sv'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'token',
  title: 'Token login: Bearer header, a stateless check, and a refresh token',
  build(s) {
    s.tag('t0', 330, 40, 'Log in once, then send the token with every request', 'title');
    s.node('app', 95, 210, '📱', 'App or browser', SM);
    s.node('auth', 690, 105, '🔐', 'Auth server', SM);
    s.node('api', 690, 300, '🗄️', 'API server', SM);
    s.link('la', 'app', 'auth', { dashed: true });
    s.link('lp', 'app', 'api', { dashed: true });
    s.packet('login', 'POST /login', '#38bdf8');
    s.packet('toks', 'access token (15 min) + refresh token', '#4ade80');
    s.packet('bear', 'Authorization: Bearer eyJhbGci…', '#38bdf8');
    s.packet('data', '200 OK: your orders', '#4ade80');
    s.packet('bear2', 'Bearer eyJhbGci… (expired)', '#fbbf24');
    s.packet('e401', '401 Unauthorized', '#f87171');
    s.packet('ref', 'POST /refresh + refresh token', '#c4b5fd');
    s.packet('newt', 'new access token', '#4ade80');
    s.tag('holds', 95, 300, '🎟️ access + 🔁 refresh', 'note');
    s.tag('tls', 450, 207, 'Bearer: whoever holds it can use it → HTTPS only', 'note');
    s.tag('chk', 400, 310, '✔ signature ✔ not expired → no database lookup', 'good');
    s.tag('warn', 400, 350, 'Stolen, or after logout? Still valid until it expires', 'bad');
    s.tag('big', 400, 390, 'Stateless: the token itself proves who you are', 'big');
  },
  steps: [
    { text: 'With tokens, the app logs in once. The auth server checks the password and returns two tokens: a short-lived <b>access token</b>, here a JWT valid for 15 minutes, and a longer-lived <b>refresh token</b>.',
      async run(s, a) { showAll(s, ['t0', 'app', 'auth', 'api', 'la', 'lp']); await fly(s, 'login', 'app', 'auth', 1300, a); await fly(s, 'toks', 'auth', 'app', 1500, a); s.show('holds'); } },
    { text: 'To call the API, the app puts the access token in a header: <b>Authorization, Bearer</b>, and then the token. Bearer means whoever holds the token can use it, so it must only travel over HTTPS.',
      async run(s, a) { s.show('tls'); await fly(s, 'bear', 'app', 'api', 1600, a); } },
    { text: 'The API server does not look anything up. It checks the signature and the expiry time with its key, and replies. The server keeps no session. This is called <b>stateless</b>, and it is easy to scale.',
      async run(s, a) { s.show('chk'); s.hl('api'); await fly(s, 'data', 'api', 'app', 1400, a); s.hl('api', false); } },
    { text: 'Fifteen minutes later, the access token has expired. The API rejects it with <b>401 Unauthorized</b>.',
      async run(s, a) { s.hide('chk'); await fly(s, 'bear2', 'app', 'api', 1500, a); await fly(s, 'e401', 'api', 'app', 1300, a); } },
    { text: 'So the app quietly sends its <b>refresh token</b> to the auth server, and gets a new access token. The user does not have to log in again.',
      async run(s, a) { await fly(s, 'ref', 'app', 'auth', 1500, a); await fly(s, 'newt', 'auth', 'app', 1300, a); } },
    { text: 'The drawback: a token stays valid until it expires, even after logout or theft. So access tokens are kept short, and the server can revoke the refresh token, or keep a deny list.',
      run(s) { s.show('warn'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'storage',
  title: 'Cookies vs localStorage vs sessionStorage: size, lifetime, travel, safety',
  build(s) {
    s.tag('t0', 400, 30, 'Three places to keep data in the browser (one site)', 'title');
    s.area('ca', 140, 195, 240, 240, '🍪 Cookies', '');
    s.area('la', 400, 195, 240, 240, '🗄️ localStorage', '');
    s.area('sa', 660, 195, 240, 240, '🗂️ sessionStorage (this tab)', '');
    s.tag('c1', 140, 120, 'SID=31d4… (HttpOnly)', '');
    s.tag('c2', 140, 152, 'theme=dark', '');
    s.tag('l1', 400, 120, 'theme: "dark"', '');
    s.tag('l2', 400, 152, 'token: "eyJhbGci…"', '');
    s.tag('s1', 660, 120, 'formStep: 2', '');
    s.tag('s1x', 660, 120, '✖ cleared: tab closed', 'bad');
    s.tag('s2', 660, 152, 'draft: "Dear sir…"', '');
    s.tag('s2x', 660, 152, '✖ cleared', 'bad');
    s.tag('c3', 140, 190, '~4 KB each', 'plain');
    s.tag('l3', 400, 190, '~5 MiB per origin', 'plain');
    s.tag('s3', 660, 190, '~5 MiB, one tab only', 'plain');
    s.tag('c4', 140, 225, 'Until expiry / session end', 'note');
    s.tag('l4', 400, 225, 'Stays until deleted', 'note');
    s.tag('s4', 660, 225, 'Gone when the tab closes', 'note');
    s.tag('c5', 140, 262, '✔ sent automatically', 'good');
    s.tag('l5', 400, 262, '✖ never sent automatically', 'bad');
    s.tag('s5', 660, 262, '✖ never sent automatically', 'bad');
    s.packet('go', 'GET /page + Cookie: SID, theme', '#4ade80');
    s.tag('srv', 720, 340, '🗄️ server', '');
    s.tag('tn', 400, 380, 'Only cookies travel by themselves. Storage needs your JS to send it', 'plain');
    s.tag('xss', 140, 340, '😈 injected script (XSS)', 'bad');
    s.packet('steal', 'read!', '#f87171');
    s.tag('c6', 140, 290, '🔒 SID hidden from JS', 'good');
    s.tag('l6', 400, 290, '⚠ token readable → stolen', 'bad');
    s.tag('s6', 660, 290, '⚠ readable by any script', 'bad');
    s.tag('big', 400, 385, 'Session ID → HttpOnly cookie · theme → localStorage', 'big');
  },
  steps: [
    { text: 'A browser has three common places to keep data for a site: <b>cookies</b>, <b>local storage</b> and <b>session storage</b>. Let us compare them on size, lifetime, travel and safety.',
      run(s) { showAll(s, ['t0', 'ca', 'la', 'sa', 'c1', 'c2', 'l1', 'l2', 's1', 's2']); } },
    { text: 'Size. A cookie holds only about 4 kilobytes. Local storage and session storage hold about 5 megabytes each, per site. So cookies are for small values, like an ID.',
      run(s) { showAll(s, ['c3', 'l3', 's3']); } },
    { text: 'Lifetime. Local storage stays until it is deleted, even after a restart. Session storage belongs to one tab, and is wiped when that tab closes. Cookies live until their expiry time, or until the browser session ends.',
      async run(s, a) { showAll(s, ['c4', 'l4', 's4']); await s.wait(1400, a); hideAll(s, ['s1', 's2']); showAll(s, ['s1x', 's2x']); } },
    { text: 'Travel. Only cookies are sent to the server automatically, with every request. Local and session storage stay in the browser, unless your own JavaScript reads them and sends them.',
      async run(s, a) { showAll(s, ['c5', 'l5', 's5', 'srv', 'tn']); await fly(s, 'go', [140, 340], [640, 340], 1700, a); } },
    { text: 'Safety. If an attacker manages to run a script on the page, which is called <b>XSS</b>, it can read local storage, session storage and normal cookies. It cannot read an <b>HttpOnly</b> cookie.',
      async run(s, a) { hideAll(s, ['c5', 'l5', 's5', 'srv', 'tn']); s.show('xss');
        await fly(s, 'steal', [140, 340], [400, 152], 1200, a); s.show('l6'); s.show('s6'); s.show('c6'); s.hl('c1'); } },
    { text: 'The rule of thumb. A session ID belongs in an HttpOnly cookie. Harmless preferences, like dark mode, can go in local storage. One-tab temporary data fits session storage. Never keep secrets where any script can read them.',
      run(s) { s.hl('c1', false); s.hide('xss'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'csrf',
  title: 'CSRF: another site makes your browser use your cookies. SameSite stops it',
  build(s) {
    s.area('brA', 180, 215, 320, 250, 'Your browser', '');
    s.tag('jar', 180, 140, '🍪 bank cookie: SID=… (you are logged in)', 'note');
    s.tag('ev', 180, 205, '😈 Another tab: an evil website', 'bad');
    s.tag('form', 180, 250, 'hidden form → POST bank /transfer', '');
    s.tag('ss', 180, 300, '', 'plain');
    s.node('bank', 680, 215, '🏦', 'bank.example', SM);
    s.link('ln', [340, 215], 'bank', { dashed: true });
    s.packet('atk', 'POST /transfer + Cookie: SID', '#f87171');
    s.packet('atk2', 'POST /transfer (no cookie)', '#fbbf24');
    s.tag('res1', 650, 125, '💸 Transfer done! Looked like you', 'bad');
    s.tag('res2', 650, 125, '✔ Rejected: not logged in', 'good');
    s.tag('mBad', 560, 348, 'Cookie had SameSite=None → attached', 'bad');
    s.tag('mGood', 560, 348, 'Cookie has SameSite=Lax → left out', 'good');
    s.tag('tok', 400, 30, 'Also: a CSRF token in every real form, which the evil site cannot know', 'note');
    s.tag('big', 400, 390, 'SameSite + CSRF tokens. And prevent XSS (Lesson 39)', 'big');
  },
  steps: [
    { text: 'You are logged in to your bank, so its session cookie sits in your browser. Now, in another tab, you open an evil website.',
      run(s) { showAll(s, ['brA', 'jar', 'ev', 'bank', 'ln']); } },
    { text: 'That page hides a form that sends a money transfer request to the bank. The page submits it by itself, without asking you.',
      run(s) { s.show('form'); } },
    { text: 'The browser attaches the bank cookie automatically, because the request goes to the bank. The bank sees a valid session, and makes the transfer. This attack is called <b>cross-site request forgery</b>, or CSRF.',
      async run(s, a) { s.setText('ss', 'Request goes to the bank → attach its cookie'); s.show('ss'); await fly(s, 'atk', [340, 215], 'bank', 1600, a); s.show('res1'); s.show('mBad'); } },
    { text: 'The fix: the bank sets its cookie with <b>SameSite</b> Lax or Strict. Now the browser does not attach it to a cross-site POST. The forged request arrives with no session, and is rejected.',
      async run(s, a) { hideAll(s, ['res1', 'mBad']); s.setText('ss', 'Cross-site POST → leave the cookie out');
        await fly(s, 'atk2', [340, 215], 'bank', 1600, a); s.show('res2'); s.show('mGood'); } },
    { text: 'Banks also add a <b>CSRF token</b>, a secret value in each real form that the evil site cannot know. But if an attacker runs script on the bank page itself, that is XSS, and it beats these defences. Lesson 39 covers both attacks.',
      run(s) { s.show('tok'); s.show('big'); } },
  ]
},

];
