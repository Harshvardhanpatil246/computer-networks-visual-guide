<!-- Folder: Lesson 32 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Plain HTTP on café Wi-Fi: anyone on the path can read it, change it, or fake the bank | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#why) |
| 2. HTTPS = the same HTTP, inside TLS, on top of TCP (port 80 vs port 443) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#what) |
| 3. The TLS 1.3 handshake, simplified (after the TCP handshake) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#handshake) |
| 4. Why TLS uses both: asymmetric keys to start, a fast symmetric session key for the data | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#keys) |
| 5. Inside a certificate, and the chain of trust: root → intermediate → website | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#certificate) |
| 6. What the browser checks, and what the padlock does NOT mean | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#checks) |
| 7. From http:// to https://: the redirect, its weak spot, and HSTS | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#hsts) |
| 📋 **Question bank: 65 questions** (interview, scenarios, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 32: HTTPS, SSL/TLS 🔴 MUST LEARN

## 0. In one line
**HTTPS** is ordinary **HTTP sent inside a TLS connection** (default port **443**). **TLS** (Transport Layer Security, the successor of the old **SSL**) gives three guarantees: **confidentiality** (nobody on the path can read the data), **integrity** (any change is detected) and **authentication** (a **certificate** proves you are talking to the real site).

> Recap: Lesson 5 gave HTTPS port 443 and a two-row HTTP vs HTTPS table. Lesson 6 said encryption is a presentation-layer job. Lesson 26 showed the TCP handshake, which must finish before TLS can start. Lesson 27 showed QUIC, which has TLS 1.3 built in. Lesson 31 opened HTTP itself (methods, status codes, headers). This lesson adds the **S**. Encryption algorithms in depth are **Lesson 37**; attacks such as man-in-the-middle are **Lesson 39**. It is part of **Module 6 · Application Layer & Web**.

> 📌 **Asked as (pages we opened):**
> - **Capgemini:** "How does HTTP work? What is HTTPS?" (placementpreparation.io, Technical Round, Computer Networks sample questions)
> - **Infosys:** "What is the difference between HTTP and HTTPS?" (PrepInsta, Infosys section Q5)
> - **TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture:** underratedcoder lists **"HTTP vs HTTPS"** as an interview focus for these "mass service recruiters", and **"TLS chain of trust"** for mid-tier and backend firms (Zoho, Oracle, LTIMindtree, Persistent, Cisco).
> - **TCS:** heynatively's TCS guide asks "What happens when you type a website address into a browser?"; its strong answer covers "DNS lookup, a TCP connection, TLS, the HTTP request and the response, in order" (Lesson 36).
>
> General lists: GUVI Q12, Q28, FAQ Q4 · underratedcoder Q13, Q24 · Tecmint Q14 · Unstop Q32 · Masai School Q24, Q28 · Bosscoder Academy Q10, Q27 · Indeed Q6 · SoftwareTestingHelp Q10 · GeeksforGeeks Q47 · PrepInsta "What role does SSL play in networking?". (These are third-party prep sites, not the companies themselves.)

---

## 1. What is it? 🔴

- **HTTPS = HyperText Transfer Protocol Secure** = **HTTP over TLS**. Not a new language: RFC 2818 says *"Simply use HTTP over TLS precisely as you would use HTTP over TCP."* Methods, status codes and headers (Lesson 31) stay the same.
- **TLS = Transport Layer Security**: a protocol that builds a **secure channel** between two programs. RFC 8446: *"the only requirement from the underlying transport is a reliable, in-order data stream"*, which is why TLS runs on top of **TCP** (Lesson 26).
- **SSL = Secure Sockets Layer**: the old Netscape protocol that TLS replaced. All SSL versions are deprecated, but people still say "SSL".
- **Port 443:** RFC 9110: for https URLs, *"TCP port 443 (the reserved port for HTTP over TLS) is the default"*. Plain http uses **TCP port 80**.
- **Encryption** = scrambling data with a **key** so that only someone with the right key can read it (Lesson 37).

```
   HTTP                       HTTPS
 ┌──────────────┐          ┌──────────────┐
 │ HTTP         │          │ HTTP (same!) │
 ├──────────────┤          ├──────────────┤
 │ (nothing)    │          │ TLS 🔒       │  ← encrypt · check · prove
 ├──────────────┤          ├──────────────┤
 │ TCP port 80  │          │ TCP port 443 │
 ├──────────────┤          ├──────────────┤
 │ IP           │          │ IP           │
 └──────────────┘          └──────────────┘
 on the wire: "GET /account?id=42"     on the wire: "17 03 03 … scrambled"
```

- **HTTP/3** runs over QUIC on UDP (Lesson 27), and QUIC has TLS built in. RFC 9001: *"Clients MUST NOT offer TLS versions older than 1.3."* So HTTP/3 is always encrypted.

---

## 2. Why do we need it? 🔴

Your data passes through the Wi-Fi router, your ISP and several other routers (Lesson 22). Tecmint: *"HTTP sends data in plain text, so anyone intercepting the traffic could potentially read or modify it."*

| With plain HTTP, someone on the path can… | So we need… | TLS 1.3 (RFC 8446) says |
|---|---|---|
| **Read** it (password, card number, OTP) | **Confidentiality** (encryption) | "Data sent over the channel after establishment is only visible to the endpoints." |
| **Change** it (swap an account number, inject an ad) | **Integrity** | "…cannot be modified by attackers without detection." |
| **Pretend** to be the site (fake login page) | **Authentication** (certificate) | "The server side of the channel is always authenticated; the client side is optionally authenticated." |

GUVI: *"The S in HTTPS provides encryption, authentication, and data integrity protection."*

> **Picture it:** HTTP is a **postcard** that every postman can read and rewrite. HTTPS is a **sealed, tamper-evident envelope**, handed over only after the receiver shows a valid **ID card** (the certificate).

---

## 3. How does it work?

### 3.1 SSL vs TLS: names and versions 🔴

RFC 2246 (TLS 1.0, 1999): TLS is *"based on the SSL 3.0 Protocol Specification as published by Netscape"*; the differences *"are not dramatic, but they are significant enough that TLS 1.0 and SSL 3.0 do not interoperate"*.

| Version | Year | Standard | Status today |
|---|---|---|---|
| SSL 2.0 | mid-1990s | Netscape | ❌ Prohibited: RFC 6176 (2011), "never negotiate the use of" it |
| SSL 3.0 | 1996 | RFC 6101 (written up later, Historic) | ❌ RFC 7568 (2015): "SSLv3 MUST NOT be used." |
| TLS 1.0 | 1999 | RFC 2246 | ❌ RFC 8996 (2021): "TLS 1.0 MUST NOT be used." |
| TLS 1.1 | 2006 | RFC 4346 | ❌ RFC 8996: "TLS 1.1 MUST NOT be used." |
| TLS 1.2 | 2008 | RFC 5246 | ✅ Allowed and common. RFC 9325: "Implementations MUST support TLS 1.2". Frozen by RFC 9851 (2026): no changes "outside of urgent security fixes". |
| **TLS 1.3** | 2018 | RFC 8446; revised as **RFC 9846** (July 2026), "a minor update to TLS 1.3 that retains the same version number" | ✅ **Current, preferred.** RFC 9325: "MUST prefer to negotiate TLS 1.3" |

- Why "SSL certificate" is still said: habit. It is the same certificate TLS uses; Let's Encrypt calls them "free TLS certificates".
- 🟢 On the wire, TLS 1.0 calls itself version {3, 1}: "SSL 3.1" (RFC 2246).

### 3.2 The TLS 1.3 handshake, simplified 🔴

```
 Browser                                            Server (mybank.example)
   │ ── TCP handshake: SYN, SYN-ACK, ACK (Lesson 26) ──│   1 round trip
   │ ── ClientHello (+ key share, versions, ciphers) ─►│
   │◄── ServerHello (+ key share)                    ──│   TLS 1.3: 1 round trip
   │◄── 🔒 Certificate, CertificateVerify, Finished  ──│
   │ ── 🔒 Finished + 🔒 GET / (first request)       ─►│
   │◄── 🔒 HTTP/1.1 200 OK ...                       ──│
 (simplified from RFC 8446, Figure 1 "Message Flow for Full TLS Handshake")
```

1. **ClientHello:** supported TLS versions, **cipher suites** (a cipher suite = a named set of encryption methods, e.g. `TLS_AES_128_GCM_SHA256`), a random value, a **key share**, and the site name (**SNI**).
2. **ServerHello:** chosen version + cipher suite + the server's key share. Both sides can now compute the **same keys**. RFC 8446: *"All handshake messages after the ServerHello are now encrypted."*
3. Encrypted, same flight: **Certificate**; **CertificateVerify** = *"a signature over the entire handshake using the private key corresponding to the public key in the Certificate message"* (proof it owns the certificate); **Finished** (check value over the handshake).
4. The browser **checks the certificate** (3.5) and the signature, sends its **Finished**, then the first **encrypted HTTP request**.

| | TLS 1.2 | TLS 1.3 |
|---|---|---|
| Round trips (new handshake) | **2** | **1** ("the 1-RTT handshake") |
| Key exchange | RSA key transport or Diffie-Hellman | Diffie-Hellman key shares only ("Static RSA and Diffie-Hellman cipher suites have been removed") |
| Forward secrecy 🟡 | Only with ephemeral Diffie-Hellman | Always |
| Certificate on the wire | Sent before encryption starts | Encrypted |
| Returning visitor 🟢 | Resumption, 1 RTT | 0-RTT possible, "at the cost of certain security properties" (replay) |

- **Delay before the first byte** (DNS not counted): Cloudflare: *"New Connection: 3 RTT + DNS"* with TLS 1.3 vs *"4 RTT + DNS"* with TLS 1.2. **RTT** = round-trip time.
- underratedcoder: *"Do not send a session cookie until it has finished."*

### 3.3 Why both asymmetric and symmetric encryption? 🟡

| | Symmetric | Asymmetric (public-key) |
|---|---|---|
| Keys | One shared secret key | A pair: **public key** (anyone may see) + **private key** (kept secret) |
| Speed | **Fast** | **Much slower**: "TLS relies on symmetric-key encryption because public-key cryptosystems, like RSA, are significantly slower" (University of Toronto notes) |
| Job in TLS | Encrypts **all the data** (session keys) | Proves the server's **identity** (certificate + signature) and helps **agree on the key** |
| Names (Lesson 37) | AES, ChaCha20 | RSA, ECDSA (signatures); Diffie-Hellman (key exchange) |

- **Problem:** symmetric needs the **same key** on both sides, and sending it openly lets a watcher copy it.
- **TLS 1.3 key exchange:** each side sends a public **key share**, combines the other's share with its own secret number, and both get the **same session key**. The key never travels. (Toronto notes: *"the client and server perform the Diffie-Hellman key exchange algorithm to establish a shared secret key."*)
- **Older picture (TLS 1.2 and before, "RSA key exchange"):** the browser made a random secret, encrypted it with the server's **public key**, and only the **private key** could decrypt it. TLS 1.3 removed it.
- **Forward secrecy** 🟡 = fresh, throw-away keys per connection; if the private key leaks later, recorded old traffic stays safe. RFC 8446: *"all public-key based key exchange mechanisms now provide forward secrecy."*

### 3.4 Certificates, CAs and the chain of trust 🔴

A **certificate** = a website's **digital ID card** in **X.509** format (RFC 5280): it binds a **name** to a **public key** and is **signed** by a CA.

| Field (RFC 5280) | Holds |
|---|---|
| Subject + **Subject Alternative Name** | Names it is valid for (e.g. `github.io`, `*.github.io`) |
| Subject public key info | The site's **public key** |
| **Issuer** | "the entity that has signed and issued the certificate" |
| **Validity** (notBefore, notAfter) | Valid from / to |
| Serial number, extensions | Unique number; e.g. "TLS Web Server Authentication" |
| **Signature** | The issuer's signature over everything above |

**Not inside:** the **private key**. A certificate is public.

```
   🏛️ Root CA      ← pre-installed in OS/browser "trust store" (not sent)
        │ signs
   🏢 Intermediate CA   ← sent by the server
        │ signs
   📜 www.mybank.example ← sent by the server
   Browser verifies upward: intermediate's key checks the site cert, root's key checks the intermediate.
```

- **CA (Certificate Authority)** = trusted organisation that checks the applicant (at least domain control) and signs. Examples: Let's Encrypt, DigiCert, Sectigo, GlobalSign, Google Trust Services.
- RFC 5280: the *"subject of certificate x is the issuer of certificate x+1"*, and *"certificate 1 is issued by the trust anchor"*.
- **Why intermediates?** Root keys stay offline. Let's Encrypt: *"Our root key material is kept safely offline."*
- **Self-signed** = issuer = subject; nobody trusted vouches → browser warning. OK only for testing.
- 🟢 **DV / OV / EV** (DigiCert): DV checks domain control only; OV also checks the organisation; EV adds stricter legal and operational checks. Same encryption.
- 🟢 **Wildcard** `*.github.io` covers one label only. RFC 9525: *"A wildcard in a presented identifier can only match one label"*.
- 🟢 **mTLS** (mutual TLS): the client also shows a certificate ("the client side is optionally authenticated", RFC 8446).

### 3.5 What the browser checks; what the padlock means 🔴

| Check | Rule | Real error (curl on Linux, 29 Dec 2026) |
|---|---|---|
| 1. **Name** matches | RFC 9110: client "MUST verify that the service's identity is an acceptable match for the URI's origin server" | `no alternative certificate subject name matches target hostname 'wrong.host.badssl.com'` |
| 2. **Valid dates** | RFC 5280: "The certificate validity period includes the current time." | `certificate has expired (10)` (expired.badssl.com, 9 to 12 April 2015) |
| 3. **Chain to trusted root** | RFC 5280: "The signature on the certificate can be verified" | `self-signed certificate (18)` |
| 4. **Not revoked** | RFC 5280: "At the current time, the certificate is not revoked." | (browsers check in their own ways) |

Any failure → full-page warning, e.g. **"Your connection is not private"**. underratedcoder: *"A valid certificate for a different name is still the wrong server, so the browser shows a warning."*

| The lock icon DOES mean | It does NOT mean |
|---|---|
| The connection to **this domain name** is encrypted, untampered, and its certificate passed the checks | That the site is honest or safe. A phishing site at `mybank-secure-login.example` gets a free, valid certificate for its own name |

- Chromium blog (May 2023): *"we know that the lock icon does not indicate website trustworthiness"*; *"nearly all phishing sites use HTTPS, and therefore also display the lock icon"*; only 11% of study participants understood it correctly. Chrome began replacing it with a neutral **"tune"** icon (scheduled for Chrome 117, Sept 2023) and *"will continue to mark plaintext HTTP as insecure"*.
- **Developers:** never disable certificate checks in production (`curl -k` = "Allow insecure server connections").

### 3.6 Free certificates: Let's Encrypt 🟢
- *"a free, automated, and open Certificate Authority"* (non-profit ISRG); *"We do not charge a fee for our certificates."* More than 700 million websites (its home page). DV only; default **90 days**; renewed automatically with **ACME** (RFC 8555). This site (`*.github.io`) uses one.
- **Lifetimes are shrinking** (CA/Browser Forum ballot SC-081): max **200 days** from 15 Mar 2026, **100 days** from 15 Mar 2027, **47 days** from 15 Mar 2029 (DigiCert). Let's Encrypt: 64 days from 10 Feb 2027, 45 days from 16 Feb 2028; renew at "approximately two thirds of the way through" the lifetime.

### 3.7 Redirects and HSTS 🟢

```
 Browser ── GET http://mybank.example (port 80, plain) ──► Server     ← weak spot (SSL stripping, Lesson 39)
 Browser ◄── 301 → https://mybank.example ──────────────── Server
 Browser ── 🔒 HTTPS (port 443) ─────────────────────────► Server
 Browser ◄── 🔒 200 OK + Strict-Transport-Security: max-age=31536000
 Next visit: you type http:// → the browser itself sends https:// (no plain request)
```

- Real: `curl -I http://github.com` → `HTTP/1.1 301 Moved Permanently`, `Location: https://github.com/`; GitHub's HSTS: `max-age=31536000; includeSubdomains; preload` (31,536,000 s = 365 days).
- **HSTS** (RFC 6797) lets a site declare itself "accessible only via secure connections". The browser "MUST replace the URI scheme with "https""; certificate errors get "no user recourse"; a header received over plain HTTP is ignored.
- **First visit:** the **preload list** (hstspreload.org: "Chrome maintains a list of domains that have a strong HSTS policy and are HTTPS only").
- 🟢 Google announced (Oct 2025) that Chrome 154 (planned Oct 2026) would enable "Always Use Secure Connections" by default and "ask for the user's permission before the first access to any public site without HTTPS".

### 3.8 See it yourself 🟡
`curl -vI https://example.com` (Linux curl 8.18 + OpenSSL, 29 Dec 2026; trimmed; server address replaced with a documentation address):
```
*   Trying 203.0.113.10:443...                                  ← TCP to 443
* TLSv1.3 (OUT), TLS handshake, Client hello (1):
* TLSv1.3 (IN), TLS handshake, Server hello (2):
* TLSv1.3 (IN), TLS handshake, Encrypted Extensions (8):
* TLSv1.3 (IN), TLS handshake, Certificate (11):
* TLSv1.3 (IN), TLS handshake, CERT verify (15):               ← the proof
* TLSv1.3 (IN), TLS handshake, Finished (20):
* TLSv1.3 (OUT), TLS handshake, Finished (20):
* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384 / X25519MLKEM768 / id-ecPublicKey
*   subject: CN=example.com
*   expire date: Feb 22 23:53:08 2027 GMT
*   issuer: C=US; O=SSL Corporation; CN=Cloudflare TLS Issuing ECC CA 3
*   subjectAltName: "example.com" matches cert's "example.com"
* SSL certificate verified via OpenSSL.
> HEAD / HTTP/2
< HTTP/2 200
< alt-svc: h3=":443"; ma=86400                                   ← also offers HTTP/3
```
This site's certificate (`openssl s_client`): `CN=*.github.io`, issuer `Let's Encrypt, CN=YR2`, valid Nov 28 2026 → Feb 26 2027 (90 days), RSA 2048-bit key, TLS 1.3 with `TLS_AES_128_GCM_SHA256`. Chain sent: `*.github.io ← YR2 ← Root YR (copy signed by ISRG Root X1)`; ISRG Root X1 itself is in the trust store and not sent. Let's Encrypt says Root YR (2025) is "not yet widely trusted", hence the cross-signed copy.

---

## 4. Real-world example
**Paying from café Wi-Fi:** DNS finds the bank (Lesson 29) → TCP to 443 (Lesson 26) → TLS handshake, the bank's certificate is checked → login and payment travel as encrypted HTTP (Lesson 31).
- The Wi-Fi owner **sees:** your IP, the bank's IP, probably the bank's name (DNS and SNI), and how much data.
- They **cannot see:** password, OTP, account number, the pages or URL paths, form data, cookies. Changes are detected. A fake page fails the certificate check.

underratedcoder: *"Does HTTPS hide which site you opened from the network?"* → *"The name can still leak through DNS and through SNI during the handshake"*. 🟢 Encrypted Client Hello (RFC 9849, 2026) can hide SNI where supported.

---

## 5. Practical relevance (for a software engineer)
- Call every API with `https://`; never ship code that skips certificate checks.
- Automate certificate renewal (ACME, managed certificates); expired certificates are a real outage cause.
- TLS often ends at a load balancer or reverse proxy (underratedcoder: "TLS often ends at the reverse proxy"; Lesson 41).
- Service workers and other "secure context" features need HTTPS; `http://localhost` counts as secure for development (MDN), `http://192.168.1.5` from a phone does not.
- Company laptops may trust a company root certificate so a proxy can inspect HTTPS ("SSL/TLS inspection", PyNet Labs; Lesson 38).
- Use HSTS on your own sites; Google uses HTTPS as a "very lightweight" ranking signal (2014).

---

## 6. Important differences

### 6.1 HTTP vs HTTPS 🔴 (most asked)
| Point | HTTP | HTTPS |
|---|---|---|
| Full form | HyperText Transfer Protocol | HyperText Transfer Protocol **Secure** |
| URL | `http://` | `https://` |
| Default port | **80** (TCP) | **443** (TCP); HTTP/3 uses UDP 443 |
| Layers | HTTP → TCP → IP | HTTP → **TLS** → TCP → IP |
| Data on the network | Plain text: readable and changeable | Encrypted + integrity-protected |
| Server identity | Not checked | Certificate signed by a CA |
| Setup cost | TCP handshake | TCP + TLS handshake (1 RTT in TLS 1.3, 2 in TLS 1.2) |
| Certificate | Not needed | Needed (free from Let's Encrypt) |
| Browser shows | "Not secure" (Chrome 68+, July 2018) | Secure icon (lock; Chrome now "tune") |
| SEO 🟢 | - | "only a very lightweight" ranking signal (Google, 2014) |
| Use for | Nothing sensitive | Everything |

### 6.2 SSL vs TLS 🔴
| SSL | TLS |
|---|---|
| Secure Sockets Layer (Netscape, 1990s) | Transport Layer Security (IETF standard, from 1999) |
| SSL 2.0, 3.0: prohibited/deprecated | TLS 1.0, 1.1 deprecated; **1.2 and 1.3 in use** |
| Name still used out of habit ("SSL certificate") | What actually runs today |

### 6.3 TLS 1.2 vs TLS 1.3 🟡 → see 3.2.

### 6.4 TCP handshake vs TLS handshake 🟡
| TCP 3-way handshake | TLS handshake |
|---|---|
| SYN, SYN-ACK, ACK (Lesson 26) | ClientHello, ServerHello + certificate + proof, Finished |
| Sets up a reliable connection; no security | Authenticates the server, picks algorithms, agrees on keys |
| Happens first | Runs inside the TCP connection, after it |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"HTTPS is HTTP over TLS. The browser and server first run a TLS handshake on port 443, in which the server proves its identity with a certificate and both sides agree on session keys. After that every HTTP request and response is encrypted and integrity-protected, so nobody on the network can read or change it."

### 🗣️ 30-second answer: "What is the difference between HTTP and HTTPS?"
"HTTP sends data in plain text on port 80, so anyone on the path, for example on public Wi-Fi, can read or modify it, and you can't be sure who you are talking to. HTTPS is the same HTTP inside a TLS connection on port 443. TLS gives confidentiality through encryption, integrity so tampering is detected, and authentication through a certificate signed by a trusted Certificate Authority. It costs one extra handshake, a single round trip in TLS 1.3. That's why logins, payments and APIs all use HTTPS, and browsers show 'Not secure' for HTTP."

### 🗣️ 30-second answer: "Explain the TLS handshake."
"After the TCP handshake, the client sends a ClientHello with the TLS versions and cipher suites it supports and its key share. The server replies with a ServerHello choosing the version and cipher suite, sends its own key share, its certificate, and a signature proving it owns the certificate's private key. Both sides combine the key shares to get the same session keys, so the key itself never travels. The client checks the certificate against a trusted CA and the hostname, both send Finished messages, and from then on everything is encrypted with fast symmetric keys. TLS 1.3 takes one round trip; TLS 1.2 needed two."

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What is the difference between HTTP and HTTPS? / What is HTTPS?** (11 pages, incl. Capgemini and Infosys pages) Plain text, port 80, no identity check vs HTTP inside TLS, port 443, encrypted, integrity-protected, CA-signed certificate; costs a TLS handshake.
2. **What port does HTTPS use?** (SoftwareTestingHelp Q10; in 7 more pages' answers or port lists) TCP 443 (HTTP 80; HTTP/3 UDP 443).
3. **What happens in a TLS handshake?** (underratedcoder Q24, Masai School Q28, Bosscoder Q27) ClientHello → ServerHello + certificate + proof + Finished → verify → Finished → symmetric encryption. 1 RTT (TLS 1.3).
4. **What is SSL/TLS?** (GUVI Q28; PrepInsta) Protocols for encryption, integrity, authentication; SSL deprecated, TLS 1.2/1.3 used.
5. **Why is HTTPS more secure than HTTP?** (GUVI FAQ Q4; GeeksforGeeks Q47) TLS encrypts, detects tampering, authenticates the server.
6. **What is a certificate / CA / chain of trust?** (underratedcoder company table) Name + public key + CA signature; root → intermediate → site, verified upward.
7. **Why both asymmetric and symmetric?** (underratedcoder practice task) Asymmetric for identity and key agreement (slow, once); symmetric for data (fast).
8. **What fails if the certificate name does not match?** (underratedcoder Q24 follow-up) Browser warning; wrong server.

### 🔁 Follow-up questions
- **Does the padlock mean the site is safe?** No; only that the connection to that name is encrypted and the certificate is valid.
- **Does HTTPS hide which site you visit?** Not fully: IPs visible, name via DNS and SNI.
- **Is HTTPS slower?** Only at setup: 1 RTT (TLS 1.3); bulk encryption is fast.
- **Does the certificate encrypt the data?** No; it carries the public key for authentication. Session keys encrypt the data.
- **Self-signed certificate?** Issuer = subject; untrusted; testing only.
- **What is HSTS?** Header that forces HTTPS for max-age seconds; blocks downgrade and click-through.
- **Which layer?** Between TCP and HTTP; OSI interview answer: presentation; TCP/IP: application.
- **Can a company see HTTPS traffic?** Only if your device trusts its root certificate (TLS inspection proxy). Lessons 38, 39.
- **What is mTLS?** The client also presents a certificate.

### ⚠️ Common mistakes
- "HTTPS is a different protocol from HTTP." It is the **same HTTP inside TLS**.
- "HTTPS uses port 80 / 8080." Default is **443**.
- "We still use SSL." It is **TLS** today.
- "The padlock means the site is trustworthy." No.
- "Asymmetric encryption encrypts all the data." Only the handshake; data uses **symmetric** session keys.
- "The certificate contains the private key." Only the **public** key.
- "TLS replaces TCP." It runs **on top of** TCP (or inside QUIC).
- "HTTPS hides everything." IPs and usually the site name are visible.
- "HTTPS makes the server secure." It protects data **in transit** only.

---

## 8. GATE / Govt exam corner 🎯
- **Ports:** HTTPS **443** (TCP), HTTP 80. Testbook: "HTTPS (D): Hypertext Transfer Protocol Secure uses TCP port 443."
- **Full forms:** SSL = **Secure Sockets Layer** (keys often write "Secure Socket Layer"); TLS = **Transport Layer Security**; PKI = Public Key Infrastructure; CSR = Certificate Signing Request (IncludeHelp).
- **"Which protocol operates beneath HTTP in HTTPS to provide encryption, authentication, and integrity?"** → **TLS/SSL** (Testbook).
- **Layer of SSL: keys disagree.** UPPSC LT Grade (Computer) 2018 → **Presentation layer**. UPPCL 2019 → "**Secure Socket Layer; Transport**" (no presentation option). DSSSB TGT 2021: NOT a characteristic → "**It operates between the network and transport layer**". **Strategy:** presentation if offered among OSI layers; transport for TCP/IP options; never network layer (that is IPsec).
- **ISRO CSE 2017:** security at the **Internet layer** = **IPSec** (not SSL).
- **SSL uses both** symmetric and asymmetric; certificate format **X.509**; SSL sub-protocols: record, handshake, change cipher spec, alert (Testbook).
- **RFCs:** HTTPS = RFC 2818 (2000); TLS 1.3 = RFC 8446 (2018) → RFC 9846 (2026).
- **Round trips (numericals):** new page, no DNS: TCP 1 + TLS 1.3 1 + HTTP 1 = **3 RTT** (TLS 1.2: **4 RTT**). RTT 50 ms → 150 ms vs 200 ms. 0-RTT resumption: TCP 1 + HTTP 1 = 2 RTT.
- **GATE CS:** no GATE question on SSL/TLS itself found on the GATE Overflow network-security page we opened; GATE security questions there were mostly RSA and digital signatures (Lesson 37).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/32-https-tls/) | Voiced animations: HTTP on café Wi-Fi, the HTTPS stack, the TLS 1.3 handshake, keys, the chain of trust, certificate checks and the padlock, HSTS |
| [How HTTPS Works (DNSimple comic)](https://howhttps.works/) | Five illustrated chapters: why HTTPS, the keys, the handshake, HTTPS/SSL/TLS differences, Certificate Authorities |
| [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) | Every byte of a real TLS 1.3 connection explained ("sends "ping", receives "pong""). For depth. |
| [badssl.com](https://badssl.com/) | Safe test sites with broken certificates (expired, wrong.host, self-signed, untrusted-root) to see real warnings |
| [Cloudflare: What happens in a TLS handshake?](https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/) | TLS 1.2 and 1.3 handshake diagrams. Found by search (the site blocks our automated reader). |
| [Cloudflare: What is HTTPS?](https://www.cloudflare.com/learning/ssl/what-is-https/) | HTTP vs HTTPS explainer. Found by search. |
| [YouTube search: "ByteByteGo SSL, TLS, HTTPS Explained"](https://www.youtube.com/results?search_query=ByteByteGo+SSL+TLS+HTTPS+Explained) | ~6-minute animated explainer (Dec 2022, per a mirror listing). ⚠️ **Search link**: not verified. |
| [YouTube search: "PowerCert SSL, TLS, HTTP, HTTPS Explained"](https://www.youtube.com/results?search_query=PowerCert+SSL+TLS+HTTP+HTTPS+Explained) | Beginner animation (Dec 2018, per a TV-listing site). ⚠️ **Search link**: not verified. |

---

## 10. Quick revision
1. **HTTPS = HTTP over TLS**, port **443** (HTTP 80). Same HTTP inside; TLS sits between HTTP and TCP.
2. **Three guarantees:** confidentiality (encryption), integrity, authentication (certificate).
3. **SSL** = deprecated old name; use **TLS 1.2/1.3**. TLS 1.3 handshake = **1 RTT** (TLS 1.2: 2).
4. **Handshake:** ClientHello → ServerHello + certificate + proof → verify → Finished → **symmetric session keys**. Asymmetric only at the start.
5. **Certificate** = name + public key + issuer + dates + CA signature; root → intermediate → site; browser checks name, dates, chain, revocation. **Padlock ≠ honest site.** HSTS forces HTTPS; Let's Encrypt is free.

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
