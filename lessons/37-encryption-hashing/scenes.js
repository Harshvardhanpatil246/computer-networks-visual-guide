/* Lesson 37: Encryption & Hashing basics: animated scenes
 * Facts used: FIPS 197 (AES: 128-bit blocks, 128/192/256-bit keys), Microsoft Learn "Overview of encryption,
 * signatures, and hash algorithms in .NET" (symmetric "very fast", public-key "very slow ... not designed to encrypt
 * large amounts of data", sign with private / verify with public, hash: one bit changed -> ~50% of output differs),
 * UT Austin CS361 lecture 44 (n(n-1)/2 symmetric keys vs 2n asymmetric keys), RFC 8446 (TLS 1.3 key exchange is
 * (EC)DHE; server authenticated with a signature), RFC 4648 (Base64), RFC 6151 + NIST 2022 + SHAttered (MD5 and
 * SHA-1 collisions), OWASP Password Storage Cheat Sheet (salt, slow hashes: Argon2id, scrypt, bcrypt, PBKDF2),
 * FIPS 186-5 (digital signatures: detect modification, authenticate signer, non-repudiation).
 * Every hash, Base64 and AES value shown was computed with Node's crypto module and cross-checked (sha256sum,
 * certutil): SHA-256("hello") = 2cf24dba...938b9824, SHA-256("Hello") = 185f8db3...26381969 (125 of 256 bits differ),
 * SHA-256(1,000,000 x "a") = cdc76e5c...c7112cd0, Base64("hello") = aGVsbG8=, AES-128-CBC with demo key
 * 000102...0f and zero IV: "Pay Ravi Rs 500" -> 516afc79...88785f8c, "hello" -> 5d8749e2...e5daf012.
 * Password rows: scrypt(password123, salt, 32 bytes). Names are illustrative.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end, unless keep */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }
async function flyVia(s, id, pts, ms, a, keep) { s.at(id, pts[0]); s.show(id); await s.move(id, pts, ms, a); if (!keep) s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'symmetric',
  title: 'Symmetric encryption: one shared secret key locks and unlocks',
  build(s) {
    s.tag('t0', 400, 36, 'Symmetric encryption: the SAME key encrypts and decrypts', 'title');
    s.node('riya', 90, 170, '👩', 'Riya (sender)', SM);
    s.node('ravi', 710, 170, '👨', 'Ravi (receiver)', SM);
    s.node('att', 400, 300, '🕵️', 'Attacker on the café Wi-Fi', SM);
    s.link('ln', 'riya', 'ravi', { dashed: true });
    s.link('ln1', 'riya', [185, 170], { dashed: true });
    s.link('ln2', [305, 170], [495, 170], { dashed: true });
    s.link('ln3', [615, 170], 'ravi', { dashed: true });
    s.link('tap', [400, 172], 'att', { dashed: true });
    s.bar('enc', 245, 170, 120, 34, 'AES + key K', '#b45309');
    s.bar('dec', 555, 170, 120, 34, 'AES + key K', '#b45309');
    s.tag('aes', 400, 72, 'AES: 128-bit blocks · keys of 128, 192 or 256 bits · very fast', 'plain');
    s.tag('lockR', 245, 118, 'Plaintext + key → ciphertext', 'note');
    s.tag('unlockV', 555, 118, 'Same key K → plaintext again', 'good');
    s.packet('plain', 'Pay Ravi ₹500', '#fbbf24');
    s.packet('plain2', 'Pay Ravi ₹500', '#fbbf24');
    s.packet('ct', '516afc79…88785f8c', '#94a3b8');
    s.packet('key', '🔑 key K', '#fde68a');
    s.packet('keyc', '🔑 copy of key K', '#fca5a5');
    s.tag('sees', 400, 392, 'Attacker reads (and could change): Pay Ravi ₹500', 'bad');
    s.tag('sees2', 400, 392, 'Attacker sees only 516afc79… : useless without the key', 'note');
    s.tag('keyprob', 400, 228, 'Key sent in the open → the attacker has it too', 'bad');
    s.tag('count', 400, 392, 'Every pair needs its own key: n people → n(n−1)/2 keys · 10 → 45 · 1,000 → 499,500', 'note');
  },
  steps: [
    { text: 'Riya sends Ravi a message: pay 500 rupees. Sent as it is, this readable message is called <b>plaintext</b>. Anyone on the path, like an attacker on the same café Wi-Fi, can read it, and even change it.',
      async run(s, a) { showAll(s, ['t0', 'riya', 'ravi', 'att', 'ln', 'tap']);
        await fly(s, 'plain', 'riya', 'ravi', 1800, a); s.show('sees'); s.hl('att'); } },
    { text: '<b>Encryption</b> fixes this. A cipher, which is the algorithm, mixes the plaintext with a secret value called a <b>key</b>. The result, called <b>ciphertext</b>, looks like random noise.',
      async run(s, a) { s.hide('sees'); s.hl('att', false); s.hide('ln'); showAll(s, ['ln1', 'ln2', 'ln3', 'enc', 'lockR']);
        await fly(s, 'plain', 'riya', 'enc', 900, a); s.at('ct', [245, 205]); s.show('ct'); } },
    { text: 'In <b>symmetric</b> encryption, Ravi uses the <b>same key</b> to decrypt. The attacker still sees the message go past, but only as ciphertext, which is useless without the key.',
      async run(s, a) { showAll(s, ['dec', 'unlockV']); s.hide('ct');
        await flyVia(s, 'ct', [[245, 205], [400, 205], [555, 205]], 1500, a);
        s.show('sees2'); await fly(s, 'plain2', 'dec', 'ravi', 800, a); } },
    { text: 'Symmetric ciphers are <b>very fast</b>, so they are used for bulk data, like web traffic and files. The standard one is <b>AES</b>, the Advanced Encryption Standard, with keys of 128, 192 or 256 bits.',
      run(s) { s.show('aes'); s.hl('enc'); s.hl('dec'); } },
    { text: 'But there is a catch. How did Ravi get key K in the first place? If Riya sends it over the same network, the attacker copies it, and can now read everything. This is the <b>key-sharing problem</b>.',
      async run(s, a) { s.hl('enc', false); s.hl('dec', false); s.hide('plain2');
        await fly(s, 'key', [90, 140], [400, 140], 900, a);
        await Promise.all([fly(s, 'key', [400, 140], [710, 140], 900, a), fly(s, 'keyc', [400, 140], [510, 300], 900, a, true)]);
        s.show('keyprob'); s.hl('att'); } },
    { text: 'It also grows badly. Every pair of people needs its own secret key. Ten people need 45 keys, and a thousand people need almost half a million. Asymmetric encryption, next, solves both problems.',
      run(s) { s.hl('att', false); s.hide('sees2'); s.show('count'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'asymmetric',
  title: 'Asymmetric encryption: a public key to lock, a private key to unlock',
  build(s) {
    s.tag('t0', 400, 36, 'Asymmetric (public key) encryption: two keys, made as a pair', 'title');
    s.node('riya', 90, 175, '👩', 'Riya (sender)', SM);
    s.node('ravi', 710, 175, '👨', 'Ravi (receiver)', SM);
    s.node('att', 400, 305, '🕵️', 'Attacker', SM);
    s.link('ln', 'riya', 'ravi', { dashed: true });
    s.link('tap', [400, 177], 'att', { dashed: true });
    s.tag('pub', 620, 82, 'Public key 🔓: give it to everyone', 'good');
    s.tag('priv', 620, 115, 'Private key 🔑: Ravi keeps it secret', 'note');
    s.packet('lockp', '🔓 Ravi\'s public key', '#86efac');
    s.packet('lockc', '🔓 copy of public key', '#86efac');
    s.packet('box', '🔒 Pay Ravi ₹500', '#a5b4fc');
    s.tag('encR', 215, 88, 'Encrypt with Ravi\'s PUBLIC key', 'note');
    s.tag('decV', 610, 258, '✔ Private key decrypts → Pay Ravi ₹500', 'good');
    s.tag('attT', 400, 392, 'Attacker has the public key, but still cannot decrypt', 'note');
    s.tag('ex', 185, 262, 'Examples: RSA · ECC (elliptic curve)', 'plain');
    s.tag('cnt', 185, 292, 'n people → n key pairs (2n keys)', 'plain');
    s.tag('big', 400, 392, 'Solves key sharing, but much slower', 'big');
  },
  steps: [
    { text: '<b>Asymmetric</b> encryption, also called public key encryption, uses <b>two keys made as a pair</b>: a <b>public key</b> that anyone may have, and a <b>private key</b> that only the owner keeps.',
      run(s) { showAll(s, ['t0', 'riya', 'ravi', 'att', 'ln', 'tap', 'pub', 'priv']); s.hl('ravi'); } },
    { text: 'Think of the public key as an <b>open padlock</b>. Ravi hands out copies freely, even to the attacker. That is safe, because this padlock can only lock, not unlock.',
      async run(s, a) { s.hl('ravi', false);
        await Promise.all([fly(s, 'lockp', [710, 130], [100, 130], 1700, a, true), fly(s, 'lockc', [710, 130], [530, 305], 1500, a, true)]); } },
    { text: 'Riya puts her message in a box and snaps Ravi\'s padlock shut. In other words, she <b>encrypts with Ravi\'s public key</b>.',
      run(s) { s.at('lockc', [530, 305]); s.show('lockc'); s.hide('lockp'); s.show('encR'); s.at('box', [100, 130]); s.show('box'); s.hl('riya'); } },
    { text: 'The locked box crosses the network. The attacker has the same padlock, but a padlock cannot open a box. Only Ravi\'s <b>private key</b> can decrypt it.',
      async run(s, a) { s.hl('riya', false);
        await flyVia(s, 'box', [[100, 130], [400, 130], [710, 130]], 1800, a);
        s.show('decV'); s.show('attT'); s.hl('ravi'); } },
    { text: 'No secret key ever travelled, so the <b>key-sharing problem is gone</b>. And each person needs just one key pair. Common examples are <b>RSA</b> and <b>elliptic curve cryptography</b>.',
      run(s) { s.hl('ravi', false); s.show('ex'); s.show('cnt'); } },
    { text: 'The price is speed. Asymmetric maths is <b>much slower</b> than symmetric, and it is not meant for large data. So it protects small things, like keys and signatures, not whole files.',
      run(s) { s.hide('attT'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'keyexchange',
  title: 'Best of both: agree a key with Diffie-Hellman, then encrypt fast with AES',
  build(s) {
    s.tag('t0', 400, 36, 'Diffie-Hellman: agree on a shared secret without ever sending it', 'title');
    s.node('riya', 90, 110, '👩', 'Riya', SM);
    s.node('ravi', 710, 110, '👨', 'Ravi', SM);
    s.link('ln', 'riya', 'ravi', { dashed: true });
    s.area('pubA', 400, 258, 300, 150, 'Public network: the attacker sees this', '🕵️');
    s.packet('yL', '🟡 Yellow (public)', '#facc15');
    s.packet('yR', '🟡 Yellow (public)', '#facc15');
    s.packet('yP', '🟡 Yellow', '#facc15');
    s.packet('secL', 'Red: secret, never sent', '#f87171');
    s.packet('secR', 'Blue: secret, never sent', '#60a5fa');
    s.packet('mixL', 'Sends orange (yellow + red)', '#fb923c');
    s.packet('mixR', 'Sends green (yellow + blue)', '#4ade80');
    s.packet('oF', 'Orange', '#fb923c');
    s.packet('gF', 'Green', '#4ade80');
    s.packet('gotL', 'Got green', '#4ade80');
    s.packet('gotR', 'Got orange', '#fb923c');
    s.packet('finL', 'Green + red = SECRET', '#d6a46b');
    s.packet('finR', 'Orange + blue = SECRET', '#d6a46b');
    s.tag('attT', 400, 305, 'Sees all three colours: cannot unmix', 'note');
    s.packet('data', '🔒 AES-encrypted data', '#a5b4fc');
    s.tag('big', 400, 392, 'Public-key maths to agree the key, AES for the data', 'big');
  },
  steps: [
    { text: 'Real systems use both kinds. Symmetric is fast but needs a shared key. Asymmetric solves sharing but is slow. So first the two sides <b>agree on a shared key</b>, then switch to fast symmetric encryption. A classic way to agree is <b>Diffie-Hellman</b>.',
      run(s) { showAll(s, ['t0', 'riya', 'ravi', 'ln', 'pubA']); } },
    { text: 'Think of mixing paint. Riya and Ravi first agree, in public, on a common colour: yellow. Everyone can see it, including the attacker.',
      run(s) { s.at('yL', [130, 205]); s.at('yR', [670, 205]); s.at('yP', [400, 228]); showAll(s, ['yL', 'yR', 'yP']); } },
    { text: 'Each one then picks a <b>secret colour</b> that is never sent. Riya picks red, and Ravi picks blue.',
      run(s) { s.at('secL', [130, 240]); s.at('secR', [670, 240]); showAll(s, ['secL', 'secR']); } },
    { text: 'Each mixes their secret with yellow and sends the mixture. Riya sends orange, and Ravi sends green. Unmixing paint is practically impossible, so the attacker cannot get the secret colours back.',
      async run(s, a) { s.at('mixL', [130, 275]); s.at('mixR', [670, 275]); showAll(s, ['mixL', 'mixR']);
        await Promise.all([fly(s, 'oF', [230, 275], [570, 310], 1700, a), fly(s, 'gF', [570, 275], [230, 310], 1700, a)]);
        s.at('gotL', [130, 310]); s.at('gotR', [670, 310]); showAll(s, ['gotL', 'gotR', 'attT']); } },
    { text: 'Now each adds their own secret to the mixture they received. Riya adds red to green, and Ravi adds blue to orange. Both get <b>exactly the same final colour</b>, and it never crossed the network.',
      run(s) { s.at('finL', [130, 345]); s.at('finR', [670, 345]); showAll(s, ['finL', 'finR']); s.hl('riya'); s.hl('ravi'); } },
    { text: 'That shared secret becomes the key for fast symmetric encryption, like AES. HTTPS works this way: TLS 1.3 agrees keys with Diffie-Hellman, and the server proves who it is with a signed certificate. Lesson 32 shows the full handshake.',
      async run(s, a) { s.hl('riya', false); s.hl('ravi', false); s.show('big');
        await fly(s, 'data', 'riya', 'ravi', 1600, a); await fly(s, 'data', 'ravi', 'riya', 1600, a); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hashing',
  title: 'A hash function: any input in, a fixed-size fingerprint out, and no way back',
  build(s) {
    s.tag('t0', 400, 36, 'Hashing with SHA-256: any input → a fixed 256-bit fingerprint', 'title');
    s.bar('hf', 400, 162, 130, 170, 'SHA-256', '#0e7490');
    const IN = [['in1', 95, 'hello'], ['in2', 140, 'hello (again)'], ['in3', 185, 'Hello'], ['in4', 230, '1,000,000 × "a"']];
    IN.forEach(([id, y, t]) => s.tag(id, 160, y, t, ''));
    const OUT = [['out1', 95, '2cf24dba5fb0a30e…938b9824'], ['out2', 140, '2cf24dba5fb0a30e…938b9824'],
      ['out3', 185, '185f8db32271fe25…26381969'], ['out4', 230, 'cdc76e5c9914fb92…c7112cd0']];
    OUT.forEach(([id, y, t]) => s.tag(id, 625, y, t, ''));
    ['p1', 'p2', 'p3', 'p4'].forEach(id => s.packet(id, 'input', '#e2e8f0'));
    s.tag('same', 400, 295, 'Same input → same hash, every time', 'good');
    s.tag('aval', 400, 328, 'One letter changed → 125 of 256 output bits flipped (avalanche)', 'note');
    s.tag('size', 400, 361, '5 bytes or 1,000,000 bytes in → always 64 hex characters out', 'plain');
    s.tag('oneway', 400, 295, '✖ No key, no way back: the hash does not give you "hello"', 'bad');
    s.tag('vs', 400, 328, 'Encryption can be reversed with the key. A hash cannot.', 'plain');
    s.tag('coll', 400, 361, 'MD5 and SHA-1: collisions found → broken for security', 'bad');
    s.tag('use', 400, 394, 'Use SHA-256 (SHA-2 family) or SHA-3', 'good');
  },
  steps: [
    { text: 'A <b>hash function</b> turns any input into a short, fixed-size value called a <b>hash</b>, or digest. It works like a fingerprint of the data. SHA-256 always gives 256 bits, written as 64 hex characters.',
      async run(s, a) { showAll(s, ['t0', 'hf', 'in1']); s.setText('p1', 'hello'); await fly(s, 'p1', [235, 95], [400, 95], 1000, a); s.show('out1'); } },
    { text: 'Hash the same input again and you get the <b>same hash</b>, every time. So anyone can check data later: hash it again, and compare.',
      async run(s, a) { s.show('in2'); s.setText('p2', 'hello'); await fly(s, 'p2', [235, 140], [400, 140], 1000, a); showAll(s, ['out2', 'same']); } },
    { text: 'Now change just one letter: hello with a capital H. The hash changes completely. About half of the output bits flip. This is called the <b>avalanche effect</b>.',
      async run(s, a) { s.show('in3'); s.setText('p3', 'Hello'); await fly(s, 'p3', [235, 185], [400, 185], 1000, a); showAll(s, ['out3', 'aval']); s.hl('out3'); } },
    { text: 'The input size does not matter. A million letters give a hash of exactly the same size as five letters.',
      async run(s, a) { s.hl('out3', false); s.show('in4'); s.setText('p4', 'a a a a …'); await fly(s, 'p4', [235, 230], [400, 230], 1000, a); showAll(s, ['out4', 'size']); } },
    { text: 'And it is <b>one-way</b>. There is no key, and no way to run it backwards to get the input. That is the big difference from encryption.',
      run(s) { hideAll(s, ['same', 'aval', 'size']); showAll(s, ['oneway', 'vs']); s.hl('hf'); } },
    { text: 'A good hash is also <b>collision resistant</b>: nobody can find two different inputs with the same hash. MD5 and SHA-1 failed this test, so they are broken for security. Use SHA-256 or SHA-3.',
      run(s) { s.hl('hf', false); showAll(s, ['coll', 'use']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'passwords',
  title: 'Storing passwords: a random salt plus a slow hash, never the password itself',
  build(s) {
    s.tag('t0', 400, 36, 'How a website should store your password', 'title');
    s.node('user', 85, 110, '🧑', 'You', SM);
    s.node('srv', 400, 110, '🖥️', 'Website server', SM);
    s.area('db', 590, 300, 380, 150, 'Users table in the database', '');
    s.link('l1', 'user', 'srv', { dashed: true });
    s.link('l2', 'srv', [560, 225], { dashed: true });
    s.bar('slow', 185, 225, 270, 36, 'salt + password → slow hash', '#7c3aed');
    s.packet('pw', 'password123', '#fbbf24');
    s.packet('pw2', 'typed: password123', '#fbbf24');
    s.tag('plainrow', 590, 268, 'riya · password123   ✖ stored as plain text', 'bad');
    s.tag('row1', 590, 268, 'riya · salt x7Qp9L… · hash a364b8b3…', '');
    s.tag('row2', 590, 305, 'aman · salt K2mzB8… · hash 4c0e0252…', '');
    s.tag('rnote', 590, 342, 'Same password, new salt → different hash', 'good');
    s.tag('c1', 200, 300, 'Plain text: one leak exposes everyone', 'bad');
    s.tag('c2', 200, 335, 'Encrypted: steal the key too → all decrypted', 'bad');
    s.tag('ok', 200, 300, '✔ Hashes match → logged in', 'good');
    s.tag('c3', 400, 394, 'Fast hashes (MD5, SHA-256) ✖ for passwords · slow ones (bcrypt, Argon2id) ✔', 'note');
  },
  steps: [
    { text: 'A website must check your password at every login, but it should <b>never store the password itself</b>. If the database leaks, every account is exposed at once.',
      run(s) { showAll(s, ['t0', 'user', 'srv', 'db', 'l1', 'l2', 'plainrow', 'c1']); } },
    { text: 'Encrypting the passwords is not enough either. The key must live on the server too, so an attacker who steals both can decrypt them all. Instead, passwords are <b>hashed</b>, which cannot be reversed.',
      run(s) { s.show('c2'); } },
    { text: 'At sign up, the server makes a random <b>salt</b> just for you, adds it to your password, and runs a deliberately <b>slow hash</b>, like bcrypt or Argon2. It stores only the salt and the hash.',
      async run(s, a) { hideAll(s, ['plainrow', 'c1', 'c2']); s.show('slow');
        await flyVia(s, 'pw', [[85, 70], [400, 70], [185, 190]], 1800, a); s.hl('slow');
        s.show('row1'); s.hl('slow', false); } },
    { text: 'At login, the server takes your stored salt, hashes the password you just typed in the same way, and compares. The same hash means the right password. The real password is never stored.',
      async run(s, a) { await flyVia(s, 'pw2', [[85, 70], [400, 70], [185, 190]], 1800, a); s.show('ok'); s.hl('row1'); } },
    { text: 'Why the salt? Aman chose the same password. Without salts, both rows would hold the same hash, so cracking one cracks both. With different salts, the hashes look completely different. Salts also defeat ready-made tables of hashes, called rainbow tables.',
      run(s) { s.hl('row1', false); s.hide('ok'); showAll(s, ['row2', 'rnote']); } },
    { text: 'Why slow? Fast hashes like SHA-256 let an attacker test huge numbers of guesses quickly. Password hashes such as bcrypt and Argon2 are slow on purpose and tunable, so every guess is expensive.',
      run(s) { s.show('c3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compare',
  title: 'Encoding vs encryption vs hashing: the same word through three machines',
  build(s) {
    s.area('aE', 400, 103, 770, 92, 'Encoding (Base64)', '');
    s.area('aC', 400, 211, 770, 92, 'Encryption (AES with a key)', '');
    s.area('aH', 400, 319, 770, 92, 'Hashing (SHA-256)', '');
    [['iE', 117], ['iC', 225], ['iH', 333]].forEach(([id, y]) => s.tag(id, 70, y, 'hello', ''));
    s.bar('bE', 215, 117, 120, 32, 'Base64', '#334155');
    s.bar('bC', 215, 225, 120, 32, 'AES + 🔑', '#b45309');
    s.bar('bH', 215, 333, 120, 32, 'SHA-256', '#0e7490');
    s.packet('pE', 'hello', '#e2e8f0'); s.packet('pC', 'hello', '#e2e8f0'); s.packet('pH', 'hello', '#e2e8f0');
    s.tag('oE', 420, 117, 'aGVsbG8=', '');
    s.tag('oC', 420, 225, '5d8749e2…e5daf012', '');
    s.tag('oH', 420, 333, '2cf24dba…938b9824', '');
    s.tag('rE', 655, 117, '↩ anyone decodes it: no key', 'bad');
    s.tag('rC', 655, 225, '↩ back only with the key', 'good');
    s.tag('rH', 655, 333, '✖ cannot be reversed', 'note');
    s.tag('vE', 655, 75, 'Job: format', 'plain');
    s.tag('vC', 655, 183, 'Job: confidentiality', 'plain');
    s.tag('vH', 655, 291, 'Job: integrity', 'plain');
    s.tag('big', 400, 392, 'Base64 is NOT encryption. Hashing is NOT encryption.', 'big');
  },
  steps: [
    { text: 'Encoding, encryption and hashing are the three most confused words in security. Let us feed the same word, hello, into each one and compare.',
      run(s) { showAll(s, ['aE', 'aC', 'aH', 'iE', 'iC', 'iH']); } },
    { text: '<b>Encoding</b>, like <b>Base64</b>, only changes the format, so data can travel safely as plain text, for example in email attachments and web tokens. There is <b>no key</b>. Anyone can decode it straight back, so it hides nothing.',
      async run(s, a) { s.show('bE'); await fly(s, 'pE', [110, 117], [215, 117], 800, a); showAll(s, ['oE', 'rE', 'vE']); } },
    { text: '<b>Encryption</b> uses a <b>key</b>. The output looks random, and only someone with the right key can turn it back into hello. Its job is <b>confidentiality</b>: keeping data secret.',
      async run(s, a) { s.show('bC'); await fly(s, 'pC', [110, 225], [215, 225], 800, a); showAll(s, ['oC', 'rC', 'vC']); } },
    { text: '<b>Hashing</b> uses no key and <b>cannot be reversed</b>: you never get hello back. To check data, you hash it again and compare. Its job is <b>integrity</b>: proving the data did not change.',
      async run(s, a) { s.show('bH'); await fly(s, 'pH', [110, 333], [215, 333], 800, a); showAll(s, ['oH', 'rH', 'vH']); } },
    { text: 'So remember: encoding is about format, encryption is about secrecy, and hashing is about integrity. <b>Base64 is not encryption</b>, and <b>hashing is not encryption</b>.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'signature',
  title: 'Digital signature: sign with the private key, anyone verifies with the public key',
  build(s) {
    s.tag('t0', 400, 36, 'Digital signature: sign with the PRIVATE key, verify with the PUBLIC key', 'title');
    s.node('co', 90, 120, '🏢', 'App company (signer)', SM);
    s.node('ph', 710, 120, '📱', 'Your phone (checker)', SM);
    s.node('att', 400, 300, '🕵️', 'Attacker in the middle', SM);
    s.link('ln', 'co', 'ph', { dashed: true });
    s.link('ln1', 'co', [185, 120], { dashed: true });
    s.link('ln2b', [315, 120], 'ph', { dashed: true });
    s.link('ln2', [315, 120], [485, 120], { dashed: true });
    s.link('ln3', [615, 120], 'ph', { dashed: true });
    s.link('tap', [400, 122], 'att', { dashed: true });
    s.bar('sign', 250, 120, 130, 34, 'hash → sign', '#b45309');
    s.bar('ver', 550, 120, 130, 34, 'hash → verify', '#15803d');
    s.tag('sD', 250, 80, 'uses the private key', 'plain');
    s.tag('vD', 550, 80, 'uses the public key', 'plain');
    s.tag('privK', 120, 200, '🔑 private key (secret)', 'note');
    s.tag('pubK', 670, 200, '🔓 company\'s public key', 'good');
    s.packet('msg', '📦 Update v2.1', '#e2e8f0');
    s.packet('sig', '✍️ signature', '#fde68a');
    s.packet('bad', '📦 Update v2.1 + malware', '#fca5a5');
    s.tag('notsecret', 215, 262, 'Signing does NOT hide the update', 'plain');
    s.tag('ok', 640, 250, '✔ Valid: genuine and unchanged', 'good');
    s.tag('fail', 640, 250, '✖ Invalid → update rejected', 'bad');
    s.tag('attNo', 400, 392, 'No private key → cannot make a new valid signature', 'bad');
    s.tag('big', 400, 392, 'Authenticity + integrity + non-repudiation', 'big');
  },
  steps: [
    { text: 'Encryption keeps data secret. But how does your phone know an app update really came from the company, and was not changed on the way? That is the job of a <b>digital signature</b>.',
      run(s) { showAll(s, ['t0', 'co', 'ph', 'att', 'ln', 'tap']); } },
    { text: 'The company hashes the update, then uses its <b>private key</b> to turn that hash into a <b>signature</b>. Only the holder of the private key can make it.',
      async run(s, a) { s.hide('ln'); showAll(s, ['ln1', 'ln2b', 'sign', 'sD', 'privK']); s.hl('co');
        await fly(s, 'msg', 'co', 'sign', 900, a); s.hl('co', false); } },
    { text: 'It sends the update and the signature together. Notice that the update is <b>not hidden</b>. A signature proves who sent it, but it does not make it secret.',
      async run(s, a) { s.show('notsecret');
        await Promise.all([fly(s, 'msg', [250, 120], [550, 120], 1500, a), fly(s, 'sig', [250, 152], [550, 152], 1500, a)]); } },
    { text: 'Your phone hashes the update itself, and checks the signature with the company\'s <b>public key</b>. They match, so the update is genuine and unchanged.',
      run(s) { s.hide('ln2b'); showAll(s, ['ln2', 'ln3', 'ver', 'vD', 'pubK', 'ok']); s.hl('ph'); } },
    { text: 'Now an attacker swaps in a changed update. Its hash no longer matches the signature, so the check <b>fails</b> and the phone rejects it. Without the private key, the attacker cannot make a valid new signature.',
      async run(s, a) { s.hl('ph', false); s.hide('ok'); s.hl('att');
        await Promise.all([flyVia(s, 'bad', [[400, 262], [470, 140], [550, 120]], 1500, a), fly(s, 'sig', [250, 152], [550, 152], 1500, a)]);
        s.show('fail'); s.show('attNo'); } },
    { text: 'So a digital signature gives <b>authenticity</b>, <b>integrity</b> and <b>non-repudiation</b>: the signer cannot later deny signing. Website certificates, SSH keys and many login tokens all rely on signatures.',
      run(s) { s.hl('att', false); s.hide('attNo'); s.show('big'); } },
  ]
},

];
