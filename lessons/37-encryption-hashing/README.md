<!-- Folder: Lesson 37 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Symmetric encryption: one shared key, and the key-sharing problem | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric) |
| 2. Asymmetric encryption: public padlock, private key | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#asymmetric) |
| 3. Using both: Diffie-Hellman key agreement (paint mixing), then AES | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid) |
| 4. Hashing: fixed-size fingerprint, avalanche effect, one-way, MD5/SHA-1 broken | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing) |
| 5. Storing passwords: salt + slow hash | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords) |
| 6. Encoding vs encryption vs hashing (Base64, AES, SHA-256) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare) |
| 7. Digital signature: sign with the private key, verify with the public key | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures) |
| 📋 **Question bank: 62 questions** (interview, scenarios, MCQ, GATE/Govt, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#practice) |

📄 Text versions: [questions.md](questions.md) (all 62 questions, no answers) · [practice.md](practice.md)

---

# Lesson 37: Encryption & Hashing basics 🟡 IMPORTANT

## 0. In one line
**Encryption** hides data with a **key** and can be reversed: **symmetric** = one shared key, fast (AES); **asymmetric** = a public/private key pair, slower (RSA, ECC), and it solves key sharing. **Hashing** makes a fixed-size, **one-way** fingerprint (SHA-256) for integrity checks and password storage. **Encoding** (Base64) only changes the format and hides nothing. A **digital signature** (sign with the private key, verify with the public key) proves who sent data and that it was not changed.

> Recap: Lesson 5 said HTTPS is "HTTP, encrypted with TLS" and that Telnet sends passwords in plain text. Lesson 19 showed checksums and CRC, which catch **accidental** bit errors. Lesson 27 noted that QUIC has encryption built in. This lesson opens **Module 7 · Security** and gives the toolbox used by HTTPS and certificates (Lesson 32), login tokens like JWT (Lesson 33) and SSH keys (Lesson 34).

> 📌 **Asked as:** "Explain the differences between symmetric and asymmetric encryption algorithms." (**Cognizant GenC**, placementpreparation.io, Topic 8 Q1) · "What are Symmetric and Asymmetric Encryption?" (GeeksforGeeks Q58) · "What is the importance of Encryption on a network?" (Guru99 Q82) · "What is the RSA algorithm?" (Guru99 Q98) · "Explain the RSA algorithm briefly." (Edureka Q46) · "What is the use of encryption and decryption?" (SoftwareTestingHelp Q50) · "How is Encryption different from Hashing?" and "What are salted hashes?" (Edureka Cybersecurity) · "Explain the concept of a digital signature." (Simplilearn Cyber Security) · "Explain the main difference between Diffie-Hellman and RSA." (Guru99 Cyber Q50) · "How are hashing and encrypting different? What about hashing and salting?" (The Forage). **IBPS SO (IT Officer)** Mains syllabus lists "Cryptography" and "Digital Signatures" (Oliveboard), and Bankersadda lists "encryption (symmetric vs asymmetric), SSL/TLS, firewalls, digital signatures". These are third-party prep sites, not the companies themselves.

> ⚖️ **How important is this? (honest picture)** The big fresher **CN** lists (GUVI, underratedcoder, Unstop, Tecmint, Masai School, PrepInsta, Simplilearn) ask about **HTTPS/TLS** (Lesson 32), not crypto basics. Crypto basics come as **follow-ups** and are asked a lot in **security and back-end** interviews. Of the company pages opened, only Cognizant GenC lists one. IBPS SO (IT): in the syllabus. GATE CS: **not** in the 2026 syllabus (older papers had RSA and Diffie-Hellman numericals). So: **symmetric vs asymmetric** and **hashing vs encryption vs encoding** 🔴; the rest 🟡.

---

## 1. What is it? 🔴

**Why it exists:** data crosses networks you do not control (café Wi-Fi, your ISP, many routers). Microsoft's cryptography guide: such communication "is susceptible to being read or even modified by unauthorized third parties". Someone could **read** it, **change** it, or **pretend** to be someone else.

| Term | Meaning |
|---|---|
| **Plaintext** | Normal readable data ("Pay Ravi ₹500") |
| **Ciphertext** | Scrambled output that looks random |
| **Cipher** | The algorithm that encrypts/decrypts (e.g. AES) |
| **Key** | A secret value (long random number) the cipher uses |
| **Encryption / decryption** | Plaintext → ciphertext / ciphertext → plaintext (needs the right key) |
| **Cryptography** | The study and use of these techniques |

```
 "Pay Ravi ₹500" ──► [cipher + KEY] ──► 516afc79...88785f8c ──► [cipher + KEY] ──► "Pay Ravi ₹500"
    plaintext          encrypt            ciphertext              decrypt           plaintext
                                   (AES-128, demo key, computed with Node)
```

**The algorithm is public; the key is the secret.** FIPS 46-3 (DES): the algorithms "are commonly known", and "the cryptographic security of the data depends on the security provided for the key".

| Goal (Microsoft Learn) | Meaning | Tool |
|---|---|---|
| **Confidentiality** | Protect data "from being read" | Encryption |
| **Integrity** | Protect data "from being changed" (detect it) | Hash, MAC/HMAC, digital signature |
| **Authentication** | "Ensure that data originates from a particular party" | MAC/HMAC, signature, certificate |
| **Non-repudiation** | Stop a party "from denying that they sent a message" | Digital signature only |

🟢 **CIA triad** (Edureka, Guru99) = Confidentiality, Integrity, **Availability**. Availability (keeping services up, e.g. against DDoS, Lesson 39) is not given by encryption.

---

## 2. Why do we need it? 🔴
- Without encryption, anyone on the path can read passwords, OTPs, messages (that is why Telnet and plain HTTP are unsafe, Lesson 5).
- Without integrity checks, an attacker can change "₹500" to "₹900" and nobody notices. Checksums and CRC (Lesson 19) do **not** stop this: an attacker simply recomputes them.
- Without authentication, you could be talking to a fake bank server.
- Passwords must be checkable at login **without** being stored (hashing).

---

## 3. How does it work?

### 3.1 Symmetric encryption 🔴
- **Same key** encrypts and decrypts. Also called **secret-key** or **conventional** encryption (UT Austin CS361; Testbook).
- **AES** (FIPS 197): **128-bit blocks**, keys of **128, 192 or 256 bits**, 10/12/14 rounds. Others: **ChaCha20** (TLS 1.3); old (MCQs): **DES** (56-bit key; NIST withdrew it in 2005 because it "no longer provides the security that is needed"), **3DES**, Blowfish, RC4.
- **Fast:** Microsoft Learn: "very fast (compared with public-key algorithms) and are well suited for … large streams of data."
- **Problem 1, key sharing:** both need the same key first; sending it over the network lets an attacker copy it.
- **Problem 2, key count:** every pair needs its own key → **n(n−1)/2** (10 people → 45; 1,000 → 499,500).
- 🟢 **Block cipher** (fixed blocks: AES 16 bytes, DES 8 bytes) vs **stream cipher** (key stream combined bit/byte by bit: ChaCha20, RC4). Both symmetric.

### 3.2 Asymmetric (public key) encryption 🔴
- Two keys made as a **pair**: **public** (give to anyone) and **private** (owner only). Microsoft Learn: "data that is encrypted with the public key can be decrypted only with the private key, and data that is signed with the private key can be verified only with the public key."
- **To send Ravi a secret:** encrypt with **Ravi's public key**; only **Ravi's private key** decrypts.
- **Examples:** **RSA** (from two large primes; safety rests on factoring being hard), **ECC** (elliptic curves; smaller keys), **Diffie-Hellman** (key agreement), ECDSA/EdDSA (signatures).
- **Solves key sharing**; only **2n** keys for n people.
- **Slow:** "very slow compared with secret-key algorithms, and are not designed to encrypt large amounts of data" (Microsoft Learn).
- **Key sizes not comparable:** AES-128 ≈ RSA-3072 ≈ ECC-256 (NIST SP 800-57 table via keylength.com). RSA-2048 is the common minimum.

**Padlock picture (used carefully):** the public key is an **open padlock** Ravi hands out; anyone can snap it shut on a box, only Ravi's private key opens it. Fits **encryption**, not signatures. And you must be sure the padlock is really Ravi's, or a man-in-the-middle can swap it: **certificates** fix that (3.6, Lesson 32).

```
 Riya                         network (attacker sees all)                    Ravi
  │  ◄──────────── Ravi's PUBLIC key (open padlock, copies for anyone) ────────│
  │  encrypt with Ravi's public key                                            │
  │ ─────────────── 🔒 ciphertext ────────────────────────────────────────────►│ decrypt with Ravi's PRIVATE key
  attacker: has the public key too, but cannot decrypt
```

### 3.3 Using both: hybrid encryption and Diffie-Hellman 🟡
Microsoft Learn: "Typically, public-key encryption is used to encrypt a key and IV to be used by a secret-key algorithm. After the key and IV are transferred, secret-key encryption is used for the remainder of the session."

| Way | How | Where |
|---|---|---|
| Key transport | Encrypt a random AES key with the other side's RSA public key | Older TLS 1.2 "RSA key exchange" (removed in TLS 1.3) |
| Key agreement (Diffie-Hellman) | Both compute the same secret; it is **never sent** | TLS 1.3 ("(EC)DHE", RFC 8446), SSH (RFC 4253 §8) |

**Diffie-Hellman (paint picture → maths):**
1. Agree publicly on a prime **p** and base **g** ("yellow paint").
2. Riya picks secret **a**, Ravi picks secret **b** (secret colours, never sent).
3. Riya sends **gᵃ mod p**, Ravi sends **gᵇ mod p** (the mixtures). Working back to a or b is the hard "discrete logarithm" problem.
4. Both compute **gᵃᵇ mod p** = the shared secret → becomes the AES key.

- **DH vs RSA** (Guru99 Q50): DH only agrees a key ("only for key generation", Microsoft Learn); RSA can encrypt small data and sign.
- **DH alone doesn't prove identity** → TLS adds a **signature** from the server's certificate key (RSA, ECDSA or EdDSA, RFC 8446). Lesson 32.
- 🟢 **Forward secrecy** (Guru99 Q52): fresh (ephemeral) DH keys per session, so a later-stolen server key can't decrypt old recordings. RFC 8446: "all public-key based key exchange mechanisms now provide forward secrecy."
- ⚠️ GUVI says HTTPS "encrypts communications through public and private keys". Precisely: public-key crypto **agrees the keys and proves identity**; the data is encrypted with **symmetric** session keys (every TLS 1.3 cipher suite is symmetric; TLS_AES_128_GCM_SHA256 is mandatory, RFC 8446).

### 3.4 Hashing 🔴
- A hash function "maps data from any length to a fixed-length byte sequence" (Microsoft Learn). NIST: "it is impossible to reconstruct the original message from the hash alone." Output = **hash** or **digest**.

| Property | Meaning |
|---|---|
| Fixed-size output | Any input → same size (SHA-256: 256 bits = 64 hex chars) |
| Deterministic | Same input → same hash, always |
| One-way | No key, no decryption |
| Avalanche effect | Tiny change → totally different hash (NIST: "alters the resulting hash dramatically"; Microsoft: ~50% of bits) |
| Collision resistant | Infeasible to find two inputs with the same hash |

**Real outputs (computed with Node, checked with sha256sum and certutil):**
```
 "hello"           SHA-256  2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
 "Hello"           SHA-256  185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969   (125 of 256 bits differ)
 1,000,000 × "a"   SHA-256  cdc76e5c9914fb9281a1c7e284d73e67f1809a48a497200e046d39ccc7112cd0
 "hello"           MD5      5d41402abc4b2a76b9719d911017c592            (128 bits)
 "hello"           SHA-1    aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d    (160 bits)
```

| Algorithm | Output | Status |
|---|---|---|
| **MD5** | 128 bits | ❌ Broken: RFC 6151, "no longer acceptable where collision resistance is required such as digital signatures"; collisions "in about one minute on a standard notebook PC" |
| **SHA-1** | 160 bits | ❌ Broken: first real collision 23 Feb 2017 (SHAttered, CWI + Google); NIST retired it Dec 2022, phase out by 31 Dec 2030 |
| **SHA-256** (SHA-2) | 256 bits | ✅ Standard choice (FIPS 180-4) |
| **SHA-3** | e.g. 256 bits | ✅ Newer standard (FIPS 202) |

🟢 Cryptographic hashes ≠ hash-table hash functions (data structures), which aim for speed, not security.

### 3.5 Uses of hashing: passwords and file checks 🔴
**Password storage (OWASP Password Storage Cheat Sheet):**
- Never plain text, **not encrypted** (encryption is two-way, so an attacker with the data and key "can retrieve the original plaintext").
- **Salt** = "a unique, randomly generated string that is added to each password as part of the hashing process"; one per user, stored with the hash, **not secret**. Defeats **rainbow tables** (precomputed hash tables) and makes equal passwords hash differently.
- **Slow hash:** "Fast hashing algorithms such as SHA-256 are not suitable for password storage" because "they allow attackers to perform large numbers of guesses quickly." OWASP order: **Argon2id** → **scrypt** → **bcrypt** (legacy; work factor ≥ 10; 72-byte limit) → **PBKDF2** (FIPS; ≥ 600,000 iterations, HMAC-SHA-256).
- 🟢 **Work factor** = number of iterations; 🟢 **pepper** = extra shared secret kept outside the DB.

```
 SIGN UP: salt = random();  hash = slowHash(salt + password);  store  user | salt | hash
 LOGIN:   read salt + hash;  h = slowHash(salt + typed);  h == hash ? → log in   (nothing is decrypted)

 Demo (Node scrypt, 32 bytes):
   scrypt('password123', 'x7Qp9LmA2vRt') → a364b8b336b164732c78d9fe6dbfbdf1d441205cb9732eb72298aa38869f322b
   scrypt('password123', 'K2mzB8wQe4Yn') → 4c0e02521c481974cc2f9b08575c52d32ba335af7f9fe0b1ad3b1cf8d8d875e5
```
⚠️ Guru99 and Tutorialspoint call salting "adding special characters"; wrong. A salt is random data **the system** adds before hashing.

**File integrity:** compare the published SHA-256 with your own:
```
 Windows:  certutil -hashfile hello.txt SHA256     (PowerShell: Get-FileHash hello.txt)
 Linux:    sha256sum hello.txt
 Output (file contains just: hello):
   SHA256 hash of hello.txt:
   2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
   CertUtil: -hashfile command completed successfully.
```
Catch: the published hash must come from a trusted place (HTTPS page or signed). A plain hash "does not establish the authenticity of the sender" (Microsoft Learn) → HMAC / signatures.

### 3.6 Digital signatures 🔴
1. **Sign:** hash the message, create the signature from the hash with the **sender's private key** (classic RSA view: the digest is "encrypted" with the private key, Microsoft Learn).
2. **Send** message + signature (message **not** hidden).
3. **Verify:** receiver hashes the message and checks the signature with the **sender's public key**. Match → genuine and unchanged.

- Gives **integrity, authenticity, non-repudiation** (FIPS 186-5: "detect unauthorized modifications… authenticate the identity of the signatory… non-repudiation"). **Not confidentiality** (Testbook; Microsoft: "for the message to be secret, it must also be encrypted").
- FIPS 186-5 (2023) algorithms: **RSA, ECDSA, EdDSA** (DSA only to verify old signatures).

| I want to… | Key |
|---|---|
| Send Ravi a secret | Ravi's **public** key |
| Read a secret sent to me | My **private** key |
| Sign | My **private** key |
| Check Riya's signature | Riya's **public** key |

**Memory line:** encrypt with **THEIR public** key; sign with **YOUR private** key.

**Where used:** **certificates** (X.509; RFC 5280: certificates "bind public key values to subjects", asserted "by having a trusted CA digitally sign each certificate", Lesson 32) · **SSH key login** (RFC 4252: "the possession of a private key serves as authentication", Lesson 34) · **JWT** RS256/ES256 (RFC 7518, Lesson 33) · **code signing** of app updates.

| Digital signature | Digital certificate |
|---|---|
| A value computed over data with a private key | A document (X.509) holding a public key + owner name |
| Proves the data came from the key owner, unchanged | Proves which public key belongs to whom |
| Made by the sender | Issued and signed by a CA |

### 3.7 MAC / HMAC and the integrity ladder 🟢
**MAC** = check value from data + **shared secret key**. **HMAC** (RFC 2104) = H(K ⊕ opad, H(K ⊕ ipad, message)). Example (Node): HMAC-SHA256(key "my-secret-key", "Pay Ravi Rs 500") = 5d8c5409b0a70e39…e8bf1c.

| Check | Key? | Catches | Fakeable? | Used in |
|---|---|---|---|---|
| Parity/checksum/CRC (L19) | No | Accidental errors | Yes (recompute) | Ethernet FCS, TCP/UDP |
| Hash (SHA-256) | No | Any change, if the hash is trusted | Yes, if hash replaced too | Downloads, inside signatures |
| **HMAC** | Shared secret | Change + from a key holder | No | JWT HS256, GitHub webhooks (HMAC-SHA256) |
| **Signature** | Private (verify public) | Change + who + non-repudiation | No | Certificates, SSH, updates |

HMAC has no non-repudiation (both sides hold the key). GitHub: "Never use a plain == operator" to compare; use constant-time comparison.

---

## 4. Real-world example: logging in to your bank website
| What happens | Tool |
|---|---|
| Browser checks the site's certificate | Digital signature by a CA (X.509), Lesson 32 |
| Browser and server agree session keys | Diffie-Hellman (ECDHE, TLS 1.3): asymmetric |
| Password and pages travel | AES-GCM / ChaCha20: symmetric |
| Server checks your password | Salted slow hash (Argon2id / bcrypt) |
| Server issues a login token | JWT: Base64url-encoded (readable!) + signed (HMAC or RSA/ECDSA), Lesson 33 |
| App update downloads | Code signature; optional SHA-256 comparison |
| Bank developer runs `git push` over SSH | SSH key pair signature, Lesson 34 |

---

## 5. Practical relevance (for a software engineer)
- **Never write your own crypto**; use TLS and well-known libraries.
- Passwords: **Argon2id or bcrypt** via a library. Never MD5/SHA-256 alone, never encrypted, never plain.
- **Base64 is not protection**: an API key "hidden" in Base64 in a config file is exposed.
- **SHA-256** for integrity; **HMAC** when two services share a secret (webhooks); **signatures** when anyone must verify.
- Keep **private keys** out of Git and logs.

---

## 6. Important differences

### 6.1 Symmetric vs asymmetric 🔴 (most asked)
| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | One shared secret | Public + private pair |
| Also called | Secret-key, conventional | Public-key |
| Speed | Very fast | Much slower |
| Good for | Bulk data | Keys, signatures (small data) |
| Key sharing | The problem | Solved (public key shared openly) |
| Keys for n users 🎯 | n(n−1)/2 | 2n |
| Key size | 128/256 bits (AES) | 2048–3072 bits (RSA); 256 (ECC) |
| Examples | AES, ChaCha20; old DES, 3DES, RC4, Blowfish | RSA, ECC (ECDH, ECDSA), Diffie-Hellman |
| Gives | Confidentiality | Confidentiality, key exchange, signatures |
| In HTTPS | Encrypts the data | Agrees keys + proves server identity |

⚠️ "Asymmetric is more secure" (GeeksforGeeks Q58 says so) is too simple: AES-128 ≈ RSA-3072; key sizes "are not directly comparable" (UT Austin). The advantage is key distribution and signatures.

### 6.2 Encoding vs encryption vs hashing 🔴 (most confused)
Encoding: Auth0, "Encoding has no security purpose." Base64 (RFC 4648): 3 bytes → 4 characters (A–Z, a–z, 0–9, +, /; "=" padding); it "does not provide any computational confidentiality."
```
 Base64("hello")               = aGVsbG8=
 Base64("Aladdin:open sesame") = QWxhZGRpbjpvcGVuIHNlc2FtZQ==   (RFC 7617 Basic-auth example)
```
| | Encoding (Base64) | Encryption (AES, RSA) | Hashing (SHA-256) |
|---|---|---|---|
| Purpose | Format / compatibility | Confidentiality | Integrity, passwords |
| Key? | No | **Yes** | No |
| Reversible? | Yes, by anyone | Only with the key | **No** |
| Output size | Grows (~4/3) | ~ input size | **Fixed** |
| Security? | **None** | Yes | Against change, not reading |
| Examples | Base64, URL encoding, ASCII, UTF-8 | AES, ChaCha20, RSA | SHA-256, SHA-3 (MD5, SHA-1 broken) |
| Where | Email attachments (MIME), data URLs, Basic auth, JWT parts | HTTPS, Wi-Fi, disk encryption | Passwords, download checks, signatures |

- HTTP Basic auth: RFC 7617, user-id and password "are passed over the network as cleartext" unless TLS.
- A signed **JWT** is Base64url-encoded, so anyone can read its payload (Auth0; Lesson 33).
- 🟢 "Encoding" also means line coding (Manchester) and encoder circuits (Edureka Q47–48): different topic.

### 6.3 Digital signature vs HMAC 🟢
Signature: private key signs, public key verifies, non-repudiation. HMAC: one shared key, no non-repudiation, faster.

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"Encryption converts readable plaintext into unreadable ciphertext using a key, so only someone with the right key can read it. In symmetric encryption, like AES, one shared key encrypts and decrypts; it is fast. In asymmetric encryption, like RSA, a public key encrypts and only the matching private key decrypts; it is slower but solves key sharing. Hashing is different: it is a one-way function that gives a fixed-size fingerprint, like SHA-256, used for integrity and password storage."

### 🗣️ 30-second answer: "What is the difference between symmetric and asymmetric encryption?"
"Symmetric encryption uses a single shared secret key for both encryption and decryption. It is very fast, so it is used for bulk data; AES is the standard. Its problem is getting the key to the other side safely, and every pair of users needs its own key. Asymmetric encryption uses a key pair: a public key that anyone can use to encrypt, and a private key that only the owner uses to decrypt or to sign. RSA and elliptic-curve cryptography are examples. It solves key distribution and enables digital signatures, but it is much slower. That's why HTTPS uses both: public-key cryptography to agree the session key and authenticate the server, then AES for the data."

### ❓ Most asked questions (ordered by how many opened pages asked them)
1. **Symmetric vs asymmetric encryption?** (11 pages incl. Cognizant GenC; IBPS SO syllabus) One shared key, fast, AES, key-sharing problem, n(n−1)/2 keys vs key pair, slow, RSA/ECC, solves sharing, 2n keys, signatures. Both used in HTTPS.
2. **What are encryption/decryption; why important?** (9 distinct pages: 5 ask about encryption/decryption, 6 ask "What is cryptography?") Plaintext ↔ ciphertext with a key; data crosses untrusted networks; confidentiality.
3. **What is salting / how to store passwords?** (6 pages) Unique random salt + slow hash (Argon2id, scrypt, bcrypt, PBKDF2); never plain or encrypted; defeats rainbow tables.
4. **Hashing vs encryption (vs encoding)?** (5 pages) Two-way with key vs one-way no key vs format only.
5. **What is RSA?** (3 pages) Public-key algorithm from two large primes; factoring is hard; slow; keys and signatures; 2048+ bits.
6. **What is a digital signature?** (3 pages + IBPS/Testbook MCQs) Hash + private key → signature; verify with public key; integrity, authenticity, non-repudiation; not confidentiality.
7. **Common hash algorithms; MD5/SHA-1 safe?** (2 pages) SHA-256/SHA-3 safe; MD5 and SHA-1 broken (collisions).
8. **What is Diffie-Hellman; vs RSA?** (2 pages) Key agreement without sending the key; RSA encrypts/signs; DH needs a signature for identity.

### 🔁 Follow-up questions
- **Why does HTTPS use both?** Asymmetric agrees keys + proves identity; symmetric encrypts the data fast (underratedcoder: "compare symmetric vs asymmetric in TLS handshake aloud").
- **Which key to encrypt for Ravi / to sign?** Ravi's public / my private.
- **Is asymmetric more secure?** Not by itself; AES-128 ≈ RSA-3072.
- **Can you decrypt a hash?** No; only guess and compare.
- **Why not encrypt passwords?** Reversible; the key is on the server.
- **Avalanche effect?** "hello" vs "Hello": 125 of 256 bits differ.
- **Hash collision?** Two inputs, same hash; found for MD5, SHA-1.
- **Checksum/CRC vs hash vs HMAC vs signature?** Accidental only → any change (if trusted) → shared key → private key + non-repudiation.
- **Is a JWT encrypted?** Usually not; Base64url-encoded and signed.

### ⚠️ Common mistakes
- "Base64 is encryption." It is **encoding**.
- "We decrypt the hash at login." **Hash again and compare.**
- "Sign with the public key." Sign with **your private** key; encrypt with the **receiver's public** key.
- "A signature keeps the message secret." **No confidentiality.**
- "HTTPS encrypts the data with RSA." Data = **symmetric**; public-key = key agreement + identity.
- "MD5/SHA-256 is fine for passwords." Use **Argon2id/bcrypt/scrypt/PBKDF2** + salt.
- "Salting = adding special characters." Salt = **random data the system adds**.
- "Keep the algorithm secret." The **key** is the secret.

---

## 8. GATE / Govt exam corner 🎯
> GATE CS 2026 syllabus (Section 10) has no network security; GATE Overflow tags these questions "out-of-gatecse-syllabus". Still useful for **IBPS SO (IT)** and old papers.
- **Keys for n users:** symmetric n(n−1)/2; asymmetric 2n (UT Austin). n = 10 → 45 vs 20; n = 100 → 4,950 vs 200.
- **Key space:** n-bit key → 2ⁿ keys (Testbook). DES 2⁵⁶; AES-128 2¹²⁸.
- **DES** (FIPS 46-3): 64-bit block, 56 of 64 key bits used (8 parity), 16 rounds, withdrawn 2005. **3DES**: E-D-E with 3 keys. **AES** (FIPS 197): 128-bit block, 128/192/256-bit keys, 10/12/14 rounds.
- Symmetric = secret-key = conventional; asymmetric = public-key. **No key:** message digest (hash).
- Encrypt: receiver's public; decrypt: receiver's private; sign: sender's private; verify: sender's public. Signature → integrity, authentication, **non-repudiation**, not confidentiality. Certificates: **X.509**.
- Hash sizes: MD5 128, SHA-1 160, SHA-256 256, SHA-512 512 bits.
- Substitution cipher (Caesar shift 3: HELLO → KHOOR) vs transposition (reorder). Block vs stream.
- Base64: 3 bytes → 4 characters.

**RSA (GATE CSE 2017 Set 1 Q44; Testbook):**
```
 n = p·q, φ = (p−1)(q−1), gcd(e, φ) = 1, d = e⁻¹ mod φ;  C = Mᵉ mod n,  M = Cᵈ mod n
 p = 13, q = 17, e = 35:  n = 221, φ = 192, 35·11 = 385 = 2·192 + 1 → d = 11
 p = 3, q = 11, e = 3: n = 33, φ = 20, d = 7;  M = 4 → C = 64 mod 33 = 31 → 31⁷ mod 33 = 4 ✔
 Testbook: p = 11, q = 13, d = 7 → φ = 120, e = 103 (103·7 = 721 = 6·120 + 1)
 (all checked with a script)
```
**Diffie-Hellman (GATE IT 2005 Q79 per GATE Overflow; examside lists it as GATE CSE 2005):** p = 7, g = 3, a = 2, b = 5 → A sends 2, B sends 5 → key = 5² mod 7 = 2⁵ mod 7 = **4**.

**Memory-based IBPS SO IT Mains 2025 (Adda247, not official):** asymmetric encrypt key → receiver's public key · certificate standard → X.509 · non-repudiation → digital signature.

---

## 9. Watch it visually
- **[MIT Blockchain demo: Hash](https://blockchain.mit.edu/hash/)**: interactive: type text, see its SHA-256 change with every letter (avalanche effect). Opened and checked.
- **[CyberChef (GCHQ)](https://gchq.github.io/CyberChef/)**: try Base64, AES and hashes in your browser. Found by search.
- **[Cloudflare Learning: How does public key cryptography work?](https://www.cloudflare.com/learning/ssl/how-does-public-key-encryption-work/)**: public/private keys and how TLS uses them to agree session keys. Found by search (site blocks automated readers).
- **[OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)**: the reference for salts, Argon2id, bcrypt. Opened and checked.
- **[YouTube search: "Computerphile Secret Key Exchange (Diffie-Hellman)"](https://www.youtube.com/results?search_query=Computerphile+Secret+Key+Exchange+Diffie-Hellman)**: Dr Mike Pound, paint analogy (~9 min per listing sites). ⚠️ Search link; youtube.com page not opened.
- **[YouTube search: "Computerphile Hashing Algorithms and Security"](https://www.youtube.com/results?search_query=Computerphile+Hashing+Algorithms+and+Security)**: Tom Scott on hashes. ⚠️ Search link.

---

## 10. Quick revision
1. **Encryption** = plaintext → ciphertext with a key; reversible with the key; **confidentiality**. Algorithm public, key secret.
2. **Symmetric** = one shared key, fast, AES; key-sharing problem, n(n−1)/2 keys. **Asymmetric** = public/private pair, slow, RSA/ECC; solves sharing, 2n keys, signatures.
3. **Both together** in HTTPS: Diffie-Hellman + certificate signature to agree keys and prove identity, AES for data (Lesson 32).
4. **Hashing** = one-way, no key, fixed size, deterministic, avalanche, collision resistant; SHA-256 ✅, MD5/SHA-1 ❌. Passwords: **salt + slow hash**. **Encoding** (Base64) = no security.
5. **Digital signature** = sender's private key signs, public key verifies → integrity, authenticity, non-repudiation (not secrecy). Certificates, SSH, JWT use it. HMAC = hash + shared key.

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
