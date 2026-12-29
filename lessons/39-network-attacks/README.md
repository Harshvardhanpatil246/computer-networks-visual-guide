<!-- Folder: Lesson 39 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. DoS vs DDoS: one attacker, a botnet, the three kinds, and the defences | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#dos) |
| 2. Public Wi-Fi: sniffing, an evil-twin hotspot (man-in-the-middle), HTTPS, HSTS, VPN | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#mitm) |
| 3. Phishing: a fake bank SMS, a look-alike link, a stolen OTP, and how to spot it | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#phishing) |
| 4. Spoofing: DNS cache poisoning, a forged answer wins the race | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#spoofing) |
| 5. Password attacks: brute force, credential stuffing, password spraying, MFA | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#passwords) |
| 6. SQL injection: input becomes part of the query, and the parameterised fix | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#sqli) |
| 7. XSS and CSRF: two web attacks that abuse the browser's trust | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#xss) |
| 📋 **Question bank: 65 questions** (interview, scenarios, MCQ and govt-exam, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 39: Common Attacks (DoS/DDoS, MITM, Phishing, Spoofing, and the web attacks freshers are asked about) 🟡 IMPORTANT

## 0. In one line
A **network attack** is an attempt to **block**, **read**, **change** or **misuse** data or services without permission. **DoS/DDoS** floods a service until real users can't reach it; **man-in-the-middle** secretly sits between two parties; **phishing** tricks a person into giving away secrets; **spoofing** fakes who sent something; **brute force** guesses passwords; and the web trio **SQL injection, XSS and CSRF** abuse how a web app handles input and how a browser trusts a site. Each has a clear defence, and that is what interviewers want to hear.

> Recap: Lesson 13 showed **ARP spoofing**, Lesson 24 the **ICMP attacks** (ping flood, ping of death, smurf), and Lesson 26 the **SYN flood**. Lesson 29 explains DNS caching, Lesson 32 HTTPS and certificates, Lesson 33 cookies and sessions, Lesson 37 encryption and hashing, and Lesson 38 firewalls, VPNs and proxies. This lesson puts the **attacks** together: what each one is, how it works, a real example where one is verified, and how to **defend**. It is part of **Module 7 · Security**.

> 📌 **Asked as:** "What is DoS?" (Guru99 Q29) · "Explain what is Denial of Service (DoS)?" (Edureka Q26) · "Explain how a distributed denial-of-service (DDoS) attack works and how to mitigate it." (Unstop Q90) · "What is a DDoS attack, and how does it work?" (Simplilearn, cyber security list) · "How would you handle a DDoS (Distributed Denial of Service) attack?" (GUVI, cyber security Q10) · "What is a Man-in-the-Middle (MitM) attack? How would you prevent it?" (GUVI, cyber security Q7) · "How to prevent MITM?" (GeeksforGeeks, cyber security Q27) · "What is Phishing? Provide an example." (Simplilearn, cyber security) · "Differentiate between spear phishing and phishing." (GeeksforGeeks, cyber security Q25) · "What are some common security threats in networking?" (PrepInsta, intermediate Q10) · "Explain the purpose of ARP spoofing." (Unstop Q77) · "What is DNS cache poisoning and how can it be prevented?" (GeeksforGeeks, networking Q45) · "What is Spoofing?" (GeeksforGeeks, cyber security Q30) · "What is network sniffing?" (Simplilearn, Edureka, Guru99 cyber security lists) · "What is a Brute Force Attack? How can you prevent it?" (Edureka, cyber security Q17) · "Describe SQL Injection and how you can prevent it." (GUVI, cyber security Q9) · "How do you protect a server from SQL injection attacks?" (Internshala web developer list, Q16) · "What is Cross-Site Scripting (XSS), and how can you prevent it?" (GUVI, cyber security Q13) · "Can you explain the difference between Cross-Site Request Forgery (CSRF) and XSS?" (Internshala, Q34) · "Can you explain the difference between a virus, a worm, and a Trojan?" (GUVI, cyber security Q2).

> **Why 🟡 overall, with 🔴 parts (honest importance):** attacks are **not** a standard topic in mass-recruiter CN rounds. Of 13 general networking lists and 5 company pages we opened, only 6 asked any attack question (Guru99 and Edureka: "What is DoS?"; Unstop: DDoS, ARP spoofing, MAC flooding; PrepInsta: common threats; GeeksforGeeks: DNS cache poisoning; underratedcoder: SYN flood, and "DDoS/SYN flood mitigation" for tier-1 product and cloud roles). The TCS, Wipro, Capgemini, Cognizant and Deloitte pages had none. But **all 5 cyber security interview lists** we opened (GUVI, GeeksforGeeks, Simplilearn, Edureka, Guru99) asked **DDoS, man-in-the-middle, phishing, SQL injection, XSS, brute force and virus vs worm**, and a web developer list (Internshala) asked SQL injection, XSS and CSRF. So the five most repeated attacks are 🔴 **if** security, web development or a follow-up after "HTTPS" / "firewall" comes up. GATE CS 2026 and 2027 syllabi have **no** network security; IBPS SO (IT) lists cyber security.

---

## 1. What is it? 🟡

- **Vulnerability** = a weakness (a bug, a weak password, a missing patch). **Threat** = someone or something that could use it. **Attack** = an actual attempt to use it.
- **What an attack breaks (the CIA triad):** **Confidentiality** (someone reads what they shouldn't: sniffing), **Integrity** (someone changes data: man-in-the-middle, SQL injection), **Availability** (real users can't use the service: DoS).
- **Passive vs active** (GeeksforGeeks cyber Q8): **passive** only listens (sniffing, eavesdropping), so it's hard to detect; **active** sends, changes or floods traffic (DoS, spoofing, a MITM that alters data).

| Where it happens | Attacks in this lesson |
|---|---|
| At the **person** (tricked into acting) | Phishing, smishing, vishing (3.3) |
| On the **local network / Wi-Fi** | Sniffing, evil twin, ARP spoofing, MAC flooding (3.2, 3.4) |
| On the **path across the internet** | IP spoofing, DNS cache poisoning, man-in-the-middle (3.2, 3.4) |
| At the **server** | DoS / DDoS, brute force, credential stuffing, SQL injection (3.1, 3.5, 3.6) |
| In the **browser**, using a trusted site | XSS, CSRF (3.7) |
| On the **device** itself | Malware: virus, worm, trojan, ransomware, spyware (3.8) |

> ⚖️ **Learn these to defend, never to attack.** Testing or breaking into a system you do not own or have written permission to test is a crime. In India it falls under the Information Technology Act, 2000 (Section 43 for damage and compensation, Section 66 for the criminal offence). This lesson has no step-by-step attack instructions.

---

## 2. Why do we need it? 🟡
- The core internet protocols were built to **deliver** data, not to prove **who** sent it:
  - ARP accepts replies nobody asked for (Lesson 13).
  - Routers forward by **destination** and don't check the **source** address (that is why RFC 2827 asks ISPs to filter fake ones).
  - Plain DNS answers and email "From" lines carry no proof of origin (DNSSEC and DMARC were added later).
  - Plain HTTP sends everything as readable text.
- Attackers use exactly these gaps. A software engineer who knows them writes code and configures systems that close them: parameterised queries, output encoding, CSRF tokens, HTTPS + HSTS, rate limits, MFA.

---

## 3. How does it work?

### 3.1 DoS vs DDoS, botnets 🔴 (most asked attack)

- **DoS (denial of service):** CISA: "A denial-of-service (DoS) attack occurs when legitimate users are unable to access information systems…" because of an attacker. Usually it floods the target "until the target cannot respond or simply crashes".
- **DDoS (distributed DoS):** CISA: it "occurs when multiple machines are operating together to attack one target."
- **Botnet:** Cloudflare: "a group of computers which have been infected by malware and have come under the control of a malicious actor." Each device is a **bot** (or **zombie**); the attacker ("bot herder") commands them through a **command-and-control (C&C) server**.
- **Symptoms** (CISA): unusually slow network, one site unavailable, no site reachable. They "can resemble non-malicious availability issues".

```
 DoS:   😈 ──flood──► 🗄️ server        (one source: block / rate-limit it)
 DDoS:  😈 ─commands─► 📷 📡 💻 📹 (botnet) ──flood together──► 🗄️   (thousands of sources)
 Defence: bots ──► 🛡️ CDN / scrubbing (absorbs, filters) ──clean traffic only──► 🗄️
```

| Kind (Cloudflare's grouping) | Exhausts | Measured in | Example |
|---|---|---|---|
| **Volumetric** | Bandwidth ("fill the pipe") | Bits per second | **Amplification**: small requests to open DNS / memcached servers with the **victim's IP faked as source**; big replies hit the victim |
| **Protocol** | Connection tables (servers, firewalls, load balancers) | Packets per second | **SYN flood** (Lesson 26) |
| **Application layer** (L7) | Server CPU / DB: costly requests | Requests per second | **HTTP flood** on a search or login page |

(Older ICMP floods, smurf and ping of death: Lesson 24. Sources group them differently.)

**Defences 🔴**
- **Rate limiting** per IP / user / API key; **filtering** at firewalls (Lesson 38).
- **SYN cookies** against SYN floods (RFC 4987, Lesson 26).
- **Ingress filtering** (BCP 38, RFC 2827): ISPs drop spoofed source addresses.
- **CDN / DDoS scrubbing services** (Cloudflare, Akamai…): huge capacity in front of the site; absorb the flood, pass clean traffic (Lesson 41).
- For application-layer floods: **WAF**, challenges (CAPTCHA), caching, autoscaling.
- Protect the devices that become bots: CISA's Mirai advice: "Ensure all default passwords are changed to strong passwords."

**Verified examples:** **Mirai (2016)**: CISA TA16-288A: IoT devices, "primarily home routers, network-enabled cameras, and digital video recorders", taken over with "a short list of 62 common default usernames and passwords"; attacks of "620 gigabits per second" and "at least 1.1 terabits per second". **GitHub (28 Feb 2018)**: memcached amplification "peaked at 1.35Tbps via 126.9 million packets per second"; unavailable 17:21–17:26 UTC, intermittently until 17:30; traffic moved to Akamai (GitHub incident report).

### 3.2 Man-in-the-middle (MITM) and packet sniffing 🔴

- **MITM** (NIST): "An attack in which an attacker is positioned between two communicating parties in order to intercept and/or alter data traveling between them." Cloudflare calls it an **on-path attack**. It is **active**: read **and** change.
- **Sniffing**: capturing and reading packets on a network (Simplilearn: "intercepting and analyzing network traffic to gather information"). It is **passive**. Wireshark / tcpdump are also normal admin tools on networks you may monitor.

```
 Normal:      💻 ──── 📶 real Cafe_WiFi ──── 🏦 bank
 Evil twin:   💻 ──── 😈 fake "Cafe_WiFi" (same name, stronger) ──── 🏦
              HTTP  → attacker reads "pass=…" and can change "pay to 1111 → 9999"
              HTTPS → attacker sees only ciphertext; a fake cert → browser warning
```

| How the attacker gets in the middle | Where taught |
|---|---|
| **Evil twin / fake hotspot**: rogue access point "that masquerades as a legitimate one" (TechTarget) | Scene `mitm` |
| **ARP spoofing**: fake ARP replies, local network only | Lesson 13 |
| **DNS spoofing**: forged DNS answer | 3.4 |
| 🟢 **MAC flooding** (to sniff on a switch): Unstop Q65: "overwhelms a switch's MAC address table by sending a flood of frames with different fake MAC addresses"; switch then floods frames to all ports. Defence: **port security** | Lesson 16 |

**Defences 🔴**
- **HTTPS (TLS) + certificate checking** (Lesson 32). **Never click past a certificate warning.**
- **HSTS** (MDN): "informs browsers that the host should only be accessed using HTTPS", and later "the browser will not allow the user to bypass secure connection errors". MDN's own example is a "rogue access point" at airport Wi-Fi. First-visit gap → **HSTS preload list**.
- **VPN on public Wi-Fi** (Lesson 38). underratedcoder: the café "does not see the sites inside the tunnel".
- **WPA2/WPA3** Wi-Fi with a strong password; SSH not Telnet, SFTP not FTP (Lesson 34); **MFA**.
- Follow-up (underratedcoder Q13): HTTPS hides content, but the site **name** can still leak through DNS and SNI.

### 3.3 Phishing (spear phishing, smishing, vishing) 🔴

- **Phishing** (NIST): "Tricking individuals into disclosing sensitive personal information through deceptive computer-based means." CISA: "Phishing is a form of social engineering". **Social engineering** = manipulating people instead of machines.
- **Spear phishing** (GeeksforGeeks cyber Q25): "A targeted phishing attack aimed at a specific individual or organization"; normal phishing is "a broad social engineering attack".
- **Smishing** = by SMS; **vishing** = by voice call (CISA). 🎯 **Pharming** = automatic redirect to a fake site (e.g. via DNS poisoning or malware).

**Indian examples (Office of RBI Ombudsman, Mumbai-II booklet "Modus Operandi and Precautions to be taken against Fraudulent Transactions", read via a public copy; RBI later published a similar booklet, BE(A)WARE, press release 7 March 2022):**

| Fraud | How it works | Precaution in the booklet |
|---|---|---|
| Phishing links | "Fraudsters create a third-party website which looks like existing genuine website, such as bank's website", sent "through SMS / social media / email / Instant Messenger" | "One should not click unknown links" |
| Vishing calls | Imposters call "as bankers / company executives / insurance agents / government officials" and push "urgently / immediately sharing confidential details" | Genuine entities "never ask customers to share confidential information such as username / password / card details / CVV / OTP." |
| UPI "request money" | A fake buyer sends a collect request and insists you approve it | "to receive money there is no need to enter your PIN / password anywhere." "If UPI or any other app asks you to enter your PIN… you will end up sending money instead of receiving it." |
| QR code scam | Victims are tricked "into scanning QR codes using payment apps" | "Be cautious while scanning any QR codes" |

**How to spot it** (CISA): "Urgent or emotionally appealing language…"; "Requests to send personal and financial information"; "Untrusted shortened URLs"; "Incorrect or misspelled email addresses or links". Read the real domain:

```
 https://netbanking.mybank.example/login       ✔ real domain = mybank.example   (the bank)
 https://mybank.example.login-check.test/kyc   ✖ real domain = login-check.test (bank name is a decoy)
 https://rnybank.example/login                 ✖ "rn" looks like "m": a look-alike domain
 Rule: the real owner is the name just before the first single "/", read from the right.
 (Made-up examples using reserved test domains.)
```

- **Padlock ≠ genuine.** FBI IC3 (2019): "Do not trust a website just because it has a lock icon or "https" in the browser address bar." (An older CISA tip says look for https/padlock; that only shows encryption.)
- **Defences:** don't click links in unexpected messages; use the official app or type the address; verify by calling the official number; never share OTP/PIN; MFA. **India:** report quickly on helpline **1930** (24 hours) or **cybercrime.gov.in**. Organisations: email filtering, SPF/DKIM/DMARC, training.

### 3.4 Spoofing: IP, ARP, DNS, email 🟡

**Spoofing** (GeeksforGeeks cyber Q30): "a type of cyberattack in which an attacker impersonates a legitimate user, device or system".

| Type | What is faked | Used for | Defence |
|---|---|---|---|
| **IP spoofing** (L3) | Source IP address | Hiding in floods, SYN floods, reflection / amplification | **Ingress filtering** (BCP 38, RFC 2827) |
| **ARP spoofing** (L2) | MAC that "owns" an IP | MITM on the LAN | Dynamic ARP Inspection, static ARP, encryption (Lesson 13) |
| **DNS spoofing / cache poisoning** (L7) | The DNS answer | Send everyone to a fake site (pharming) | Random query ID + random source port, **DNSSEC**, HTTPS |
| **Email spoofing** (L7) | The From address | Phishing "from" your bank or boss | **SPF, DKIM, DMARC** |

```
 DNS cache poisoning (scene "dnspoison"):
   resolver ── query id 4821: mybank? ──► mybank's DNS server
   😈 ── fake answers: id 1093? id 7710? id 4821 ✔ (faked sender) ──► resolver   (wins the race)
   cache: mybank.example → 198.51.100.66 ✖   → every user of this resolver goes to the fake site
   real answer arrives late → ignored
```

- CERT/CC VU#800113 (July 2008): "an attack technique that allows an attacker to introduce forged DNS information into the cache of a caching nameserver." Some servers used one fixed source port and weakly random IDs, so guessing the 16-bit ID was enough.
- **Defences:** random **source port** + random ID (2008 patches; CERT: greatly reduces, doesn't fully remove the risk); **DNSSEC** (ICANN: "strengthens DNS authentication using digital signatures"; verifies data "actually came from the zone" and "hasn't been modified in transit"; it does **not** encrypt); HTTPS certificate checks.
- **IP spoofing limit:** replies go to the faked address, so the attacker can't complete a TCP handshake (Lesson 26). Good for floods / reflection, not for logging in. RFC 2827 (BCP 38, May 2000) urges providers to drop traffic "which claims to have originated from outside" the customer's range.
- **Email:** SMTP lets a sender write any From (Lesson 34). RFC 7489 (DMARC): "SPF and DKIM provide domain-level authentication". SPF = which servers may send for a domain; DKIM = digital signature on each message; DMARC = the domain's published policy for failures (e.g. reject). (The RFC Editor now marks RFC 7489 as obsoleted by RFCs 9989–9991.)
- 🟢 **MAC spoofing**: changing a MAC in software (Lesson 13).

### 3.5 Password attacks: brute force, credential stuffing, password spraying 🟡

| Attack | OWASP's definition | Why it works |
|---|---|---|
| **Brute force** (incl. **dictionary attack**) | "Testing multiple passwords from dictionary or other source against a single account." | Weak passwords; unlimited tries |
| **Credential stuffing** | "Testing username/password pairs obtained from the breach of another site." | Password **reuse** |
| **Password spraying** | "Testing a single weak password against a large number of different accounts." | One try per account avoids lockout |

- **MFA**: OWASP: "by far the best defense against the majority of password-related attacks."
- **Limit tries**: rate limiting, delays, temporary lockout (GeeksforGeeks cyber Q64). OWASP: blocking IPs "should not be used as the sole or primary defense".
- **CAPTCHA** against automated, scripted attempts (ISRO CSE 2023); OWASP: CAPTCHAs "may slow down" these attacks but can often be broken.
- Long, **unique** passwords (password manager); block breached passwords; store passwords as **slow salted hashes** (bcrypt, Argon2; Lesson 37).

### 3.6 SQL injection 🔴 (most asked web attack)

- OWASP: "A SQL injection attack occurs when untrusted data (usually strings) becomes part of a query's SQL syntax". PortSwigger: it "allows an attacker to interfere with the queries" an app makes to its database.
- **Root cause:** building the query by **joining strings** with user input.
- OWASP Top 10:2025 **A05:2025 Injection** "includes a range of issues from Cross-site Scripting… to SQL Injection".

```
 ❌ Unsafe: query = "SELECT * FROM accounts WHERE name = '" + input + "'"
    input = asha           →  ... WHERE name = 'asha'               (1 row: fine)
    input = x' OR '1'='1   →  ... WHERE name = 'x' OR '1'='1'       (true for EVERY row)
 ✅ Safe:   stmt = db.prepare("SELECT * FROM accounts WHERE name = ?")
            stmt.execute([input])    ← sent separately; always data, never SQL
 (illustration only: pseudo-code)
```

**Defences (OWASP SQL Injection Prevention Cheat Sheet) 🔴**
1. **Parameterised queries / prepared statements** (primary). PortSwigger: "You can prevent most instances of SQL injection using parameterized queries".
2. **Allow-list input validation**: "complements parameter binding; it does not replace it."
3. **Least privilege**: "DO NOT ASSIGN DBA OR ADMIN TYPE ACCESS TO YOUR APPLICATION ACCOUNTS."
4. **Manual escaping**: "STRONGLY DISCOURAGED", "error-prone".
- 🟢 A normal firewall (L3/L4) can't see SQL injection inside allowed HTTPS; a **WAF** can block common patterns, but the fix is in the code.

### 3.7 XSS 🔴 and CSRF 🟡

**XSS (Cross-Site Scripting)**
- OWASP: "a type of injection, in which malicious scripts are injected into otherwise benign and trusted websites." It runs **in the victim's browser**: "the malicious script can access any cookies, session tokens, or other sensitive information retained by the browser."
- Types: **stored** ("permanently stored on the target servers"), **reflected** ("reflected off the web server", from a crafted link), 🟢 **DOM-based**.
- Defences (OWASP: "no single technique will solve XSS"): **output encoding** (`<` → `&lt;`), HTML **sanitising** (OWASP recommends DOMPurify), frameworks that escape by default (React; beware `dangerouslySetInnerHTML`), **CSP** "as an additional layer of defense", **HttpOnly** cookies to limit damage (Lesson 33).

**CSRF (Cross-Site Request Forgery)**
- OWASP: "an attack that forces an end user to execute unwanted actions on a web application in which they're currently authenticated." The browser attaches the site's cookie automatically to a request started by the attacker's page.
- OWASP: "CSRF attacks target state-changing requests", because "the attacker doesn't receive the response".
- Defences: **anti-CSRF token** (synchronizer token pattern; use the framework's built-in protection); **SameSite** cookies ("useful as a defense-in-depth control but it does not replace a proper CSRF defense"); re-authentication (OTP) for sensitive actions; "Do not use GET requests for state changing operations."
- Does NOT work (OWASP): a secret cookie, POST only, HTTPS ("HTTPS by itself does nothing to defend against CSRF"). And "XSS can defeat all CSRF mitigation techniques!"

```
 XSS:   😈 posts comment "<script>steal(cookie)</script>" → 🌐 site saves it
        → victim opens page → script runs in victim's browser → 🍪 sent to attacker
 CSRF:  victim logged in to 🏦 (cookie) → opens 🕸️ attacker's page → hidden form auto-submits
        "transfer ₹10,000" → browser adds 🍪 → bank sees a valid session → transfer done
```

### 3.8 Malware: virus, worm, trojan, ransomware, spyware 🟡 🎯

| Type | Definition (source) | Spreads / does |
|---|---|---|
| **Virus** | NIST: "A program that replicates itself by attaching to other programs or files, where it hides until activated." "A virus cannot run by itself" | Needs a host file + user action |
| **Worm** | NIST: "A self-replicating program that propagates itself through a network onto other computer systems", without "a host program or any user intervention" | Spreads by itself |
| **Trojan** | NIST: "A computer program that appears to have a useful function, but also has a hidden and potentially malicious function" | User installs it; no self-replication |
| **Ransomware** | CISA: "an ever-evolving form of malware designed to encrypt files on a device" | Encrypts files, demands payment |
| **Spyware** (keyloggers) | Guru99: "a malware that aims to steal data about the organization or person" | Secretly records activity |
| **Bot** | Infected device in a botnet (3.1) | DDoS, spam, fraud |

- **WannaCry** (CISA, 12 May 2017): ransomware that spread "via the MS17-010/EternalBlue SMBv1.0 exploit" (worm-like). Patch dated 14 March 2017. CISA: patch, keep tested backups separate from the network, block SMB (TCP 445) at the boundary if you can't patch.
- **Firewall vs antivirus** (SoftwareTestingHelp Q43): a firewall filters **traffic**; antivirus scans **files/programs**. "A Firewall cannot protect the system from viruses, spyware, adware, etc." Use both.
- **Where to install antivirus** (Guru99 Q76, Edureka Q40, Simplilearn): on **all** servers and workstations.

---

## 4. Real-world example

| Example | Attack type | Lesson |
|---|---|---|
| GitHub, 28 Feb 2018: memcached amplification, 1.35 Tbps; ~5 minutes down, then intermittent | Volumetric DDoS + IP spoofing | Close open amplifiers; use scrubbing |
| Mirai, 2016: IoT routers, cameras, DVRs with 62 default username/password pairs (CISA) | Botnet → DDoS | Change default passwords |
| 2008 DNS flaw in many DNS servers (CERT VU#800113) | DNS cache poisoning | Random ports; DNSSEC |
| WannaCry, May 2017 (CISA) | Ransomware spreading like a worm | Patch fast; backups |
| Fake bank links, vishing, UPI "request money" (RBI booklet) | Phishing / smishing / vishing | Never share OTP/PIN; PIN only to **send** money |
| Café Wi-Fi with two networks of the same name | Possible evil twin → MITM | HTTPS only, heed certificate warnings, VPN |

---

## 5. Practical relevance (for a software engineer)
- Use **parameterised queries** (or an ORM) for every database call.
- Use a framework that **escapes output**; add a **CSP**; mark session cookies **HttpOnly, Secure, SameSite** (Lesson 33).
- Keep the framework's **CSRF protection** on; never change state with GET.
- Serve everything over **HTTPS with HSTS**.
- **Rate-limit** logins and public APIs; put public sites behind a **CDN / DDoS protection**; underratedcoder lists "Design secure public API (TLS, WAF, rate limits)" as a tier-1 practice task.
- **MFA** for users and admins; **no default passwords**; store passwords as slow salted hashes.
- **Patch** dependencies and servers quickly; keep **backups** separate from the network.

---

## 6. Important differences

### 6.1 Attack → layer → what it breaks → defence 🔴 (answers "What are the common attacks?")

| Attack | Layer (approx.) | Breaks | Main defence |
|---|---|---|---|
| DoS / DDoS: volumetric, protocol (SYN flood) | 3–4 | Availability | Rate limiting, filtering, SYN cookies, BCP 38, CDN / scrubbing |
| DDoS: application layer (HTTP flood) | 7 | Availability | WAF, rate limits, challenges, caching, CDN |
| Sniffing | 1–2 (captures all above) | Confidentiality | Encryption (HTTPS, SSH, VPN), WPA2/WPA3, port security |
| Man-in-the-middle | 2 and up | Confidentiality, integrity | HTTPS + certificate check, HSTS, VPN |
| ARP spoofing | 2 | Confidentiality, integrity | DAI, static ARP, encryption |
| IP spoofing | 3 | Enables DoS / reflection | Ingress filtering (BCP 38) |
| DNS spoofing / cache poisoning | 7 (DNS) | Integrity | Random ID + port, DNSSEC, HTTPS |
| Email spoofing, phishing | 7 + the human | Confidentiality | SPF / DKIM / DMARC, check links, MFA, awareness |
| Brute force, credential stuffing | 7 (login) | Confidentiality | MFA, rate limits / lockout, unique passwords, slow hashes |
| SQL injection | 7 (app → DB) | Confidentiality, integrity | Parameterised queries, least privilege, allow-list validation |
| XSS | 7 (browser) | Confidentiality, integrity | Output encoding, sanitising, CSP, HttpOnly |
| CSRF | 7 (browser) | Integrity | Anti-CSRF tokens, SameSite, re-authentication |
| Malware | Host | All three | Patching, antivirus, least privilege, backups |

(The layer shows where the attack mainly works; many attacks touch several layers.)

### 6.2 DoS vs DDoS 🔴

| | DoS | DDoS |
|---|---|---|
| Sources | One machine | Many (botnet) |
| Size | Limited by one machine | Up to terabits per second |
| Block by | Blocking / rate-limiting one address | Filtering at scale (CDN / scrubbing) |
| Trace | Easier | Harder (infected innocent devices) |

### 6.3 XSS vs CSRF 🔴

| | XSS | CSRF |
|---|---|---|
| What happens | Attacker's **script runs** in your browser inside the trusted site | Your browser **sends a request** you didn't intend to a site you're logged in to |
| Abuses | User's trust in the site | Site's trust in the user's browser (cookie) |
| Can read data? | Yes (page, non-HttpOnly cookies, tokens) | No: only triggers actions |
| Main defence | Output encoding / sanitising, CSP, HttpOnly | Anti-CSRF tokens, SameSite, re-authentication |

### 6.4 Virus vs worm vs trojan 🟡

| | Virus | Worm | Trojan |
|---|---|---|---|
| Needs a host file? | Yes | No | No (it *is* the fake app) |
| Self-replicates? | Yes, when the host runs | Yes, over the network by itself | No |
| How it gets in | Infected file opened by the user | Unpatched network service | User installs "useful" software |

### 6.5 Sniffing vs man-in-the-middle 🟡
- **Sniffing:** passive, copies and reads traffic. Defeated by encryption.
- **MITM:** active, sits in the path, can read, change, block, impersonate. Defeated by encryption **plus** authentication (certificates, HSTS).

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"A network attack is any attempt to block, read, change or misuse data or services without permission. The common ones are denial of service and DDoS, which attack availability; man-in-the-middle and sniffing, which attack confidentiality and integrity; phishing, which tricks people; spoofing, which fakes an identity like an IP address, ARP reply, DNS answer or email sender; password attacks like brute force; and web attacks like SQL injection, XSS and CSRF. Each has a standard defence: rate limiting and CDNs for DDoS, HTTPS and HSTS for man-in-the-middle, MFA for passwords, parameterised queries for SQL injection, output encoding for XSS and tokens for CSRF."

### 🗣️ 30-second answer: "What is a DDoS attack, and how do you prevent it?"
"A denial-of-service attack tries to make a service unavailable to real users, usually by flooding it with traffic or requests. In a distributed DoS, the traffic comes from many machines at once, usually a botnet of infected devices like cameras and routers, so you can't just block one IP address. There are three kinds: volumetric attacks that fill the bandwidth, like amplification; protocol attacks that fill connection tables, like a SYN flood; and application-layer attacks like HTTP floods that make the server do expensive work. Defences are layered: rate limiting and filtering, SYN cookies, ISPs filtering spoofed addresses, and a CDN or DDoS scrubbing service in front that absorbs the traffic and passes only clean requests, plus a WAF for application-layer floods."

### ❓ Most asked questions (ordered by how many of the pages we opened asked them)
1. **What is DoS / DDoS? How does it work and how do you prevent it?** (9 pages: 4 networking + 5 cyber security) Unavailability by flooding; DDoS = botnet; volumetric / protocol / application; rate limits, filtering, SYN cookies, BCP 38, CDN / scrubbing, WAF.
2. **What is a man-in-the-middle attack? How do you prevent it?** (6) Attacker in the path reads and changes traffic (evil twin, ARP, DNS spoofing); HTTPS + certificate checks, HSTS, VPN, WPA2/3, MFA.
3. **What is phishing? Example? Prevention?** (6 + ISRO 2025) Tricking people with fake messages/sites; fake "KYC" SMS; check domain, distrust urgency, never share OTP/PIN, MFA, DMARC, training.
4. **What is SQL injection and how do you prevent it?** (6, incl. a web developer list) Input becomes SQL; parameterised queries, least privilege, allow-list validation; no manual escaping.
5. **What is XSS and how do you prevent it?** (6) Injected script runs in victims' browsers; output encoding, sanitising, CSP, HttpOnly.
6. **Virus vs worm vs trojan?** (5 cyber lists + UGC NET 2025) Host-dependent vs self-spreading vs disguised.
7. **What is a brute force attack? Prevention?** (5) Guessing passwords; MFA, rate limits / lockout, CAPTCHA, unique passwords, slow hashes.
8. **What is network sniffing?** (4) Passive capture; encrypt everything.
9. **What is ARP spoofing? How to avoid it?** (4) Fake ARP replies → MITM on LAN; DAI, static ARP, encryption (Lesson 13).
10. **What is a botnet?** (3) Infected devices controlled via C&C; DDoS, spam; Mirai.
11. **What is CSRF? CSRF vs XSS?** (3) Forged state-changing request using your cookie; tokens + SameSite.
12. **What is spoofing? Types?** (2) IP, ARP, DNS, email; ingress filtering, DAI, DNSSEC, SPF/DKIM/DMARC.
13. **What is DNS cache poisoning? Prevention?** (1, GeeksforGeeks networking) Forged answer cached; random ID + port, DNSSEC.
14. **Risks of public Wi-Fi?** (2) Sniffing, evil twin, MITM, session hijacking; HTTPS, VPN.

### 🔁 Follow-up questions
- **Why can't you stop a DDoS by blocking one IP?** Thousands of sources, often spoofed or reflected; need filtering at scale.
- **Does HTTPS stop phishing? Is the padlock proof?** No: it encrypts the connection to whatever site you opened (FBI IC3).
- **Does HTTPS stop CSRF or SQL injection?** No: both ride inside normal encrypted requests; fix the app.
- **Can a firewall stop SQL injection or phishing?** A network firewall can't see inside allowed HTTPS; a WAF helps; nothing on the network stops a user typing a password into a fake page.
- **Why does IP spoofing work for floods but not logins?** Replies go to the faked address; no handshake.
- **Spear phishing vs phishing?** Targeted vs broad.
- **Brute force vs credential stuffing?** Many guesses for one account vs leaked pairs from another site.
- **What is an evil twin?** Fake Wi-Fi with the same name.
- **What does HSTS do?** Forces HTTPS; no bypass of certificate errors; preload list.
- **Passive vs active?** Observe only vs modify / inject / flood.
- **How do SYN cookies help?** No state until the final ACK (Lesson 26).

### ⚠️ Common mistakes
- Saying DoS and DDoS are the same (DDoS = **many** sources).
- Saying a firewall protects against all attacks (not SQL injection, XSS, phishing, or a virus you open).
- Saying the padlock means the site is genuine (it means the **connection** is encrypted).
- Saying escaping / validation alone fixes SQL injection (use **parameterised queries**).
- Saying XSS attacks the server (it runs in the **victim's browser**).
- Mixing up XSS (runs code) and CSRF (forges a request, can't read the response).
- Saying a virus and a worm are the same (host + user action vs self-spreading).
- Saying ARP spoofing works across the internet (local network only).
- Calling all sniffing illegal (Wireshark on your own / permitted network is normal).
- Saying blocking an IP stops a DDoS.

---

## 8. GATE / Govt exam corner 🎯
- **GATE CS:** the official GATE 2026 Computer Networks syllabus (layering, switching, data link, routing, IPv4/CIDR/NAT, ARP/DHCP/ICMP, TCP/UDP, sockets, DNS, SMTP, HTTP, FTP, email) and the GATE 2027 syllabus have **no network security topic**.
- **IBPS SO (IT Officer):** Oliveboard (2026) lists **Cyber Security** in Mains professional knowledge (cryptography, malware, authentication, digital signatures, firewalls, information security). Bankersadda: "Malware, phishing, DDoS, encryption…, SSL/TLS, firewalls, digital signatures." Check the official notification.
- **Exam MCQs seen on GATE Overflow:**
  - ISRO CSE 2025 Q39: user "persuaded to reveal personal data" → **phishing**.
  - ISRO CSE 2023 Q38: CAPTCHA protects from → **automated scripted attack**.
  - ISRO CSE 2025 Q42: a firewall can protect against → **network scanning** (not dumpster diving, physical theft, shoulder surfing).
  - UGC NET CSE Jan 2025 Q33: independent self-propagating program → **worm**.
  - NIELIT 2021 Q101: many half-open / open TCP connections → **connection flooding** (Kurose & Ross's DoS categories: vulnerability attack, bandwidth flooding, connection flooding).
  - UGC NET CSE Dec 2022: match **phishing** (legit-looking email → fake site), **pharming** (redirect to a fake site), **spyware** (secretly gathers information, e.g. key presses).
  - ISRO CSE 2023 Q59 (Lesson 24): ping of death → **buffer overflow**.
- **One-liners:** DoS → availability; sniffing → confidentiality; MITM → confidentiality + integrity. Smurf = ICMP echo to broadcast with spoofed victim source. SYN flood = half-open connections. BCP 38 / RFC 2827 = ingress filtering. DNSSEC = signatures (authentication + integrity), not encryption. HSTS = force HTTPS. SPF / DKIM / DMARC = email sender authentication. Virus needs a host; worm self-replicates; trojan is disguised; ransomware encrypts and demands payment; botnet = compromised "zombie" devices.

---

## 9. Watch it visually
- **Cloudflare Learning: What is a DDoS attack?** https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/ : diagrams of botnets and the three attack kinds. Found by search (the site blocks automated readers).
- **Cloudflare Learning: What is an on-path attacker?** https://www.cloudflare.com/learning/security/threats/man-in-the-middle-attack/ : MITM, fake Wi-Fi, TLS as the defence. Found by search.
- **PortSwigger Web Security Academy: SQL injection** https://portswigger.net/web-security/sql-injection : free interactive lessons and legal practice labs (also CSRF: https://portswigger.net/web-security/csrf , and XSS).
- **Jigsaw (Google) Phishing Quiz** https://phishingquiz.withgoogle.com/ : 8 emails, spot the phish; each answer explains the signs. Found by search (news reports, January 2019).
- **OWASP Cheat Sheets**: SQL injection https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html · XSS https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html · CSRF https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- ⚠️ **Search links** (specific videos not verified): https://www.youtube.com/results?search_query=DDoS+attack+explained+animation · https://www.youtube.com/results?search_query=SQL+injection+XSS+CSRF+explained

---

## 10. Quick revision
1. **DoS** = make a service unavailable (one source); **DDoS** = many sources, usually a **botnet**. Volumetric (amplification), protocol (SYN flood), application (HTTP flood). Defend: rate limits, filtering, SYN cookies, BCP 38, CDN / scrubbing, WAF.
2. **MITM** = attacker between two parties, reads and changes (evil twin, ARP, DNS spoofing); **sniffing** = passive capture. Defend: HTTPS + certificate checks, HSTS, VPN, WPA2/WPA3.
3. **Phishing** = tricking people (spear = targeted; smishing = SMS; vishing = voice). Check the real domain; padlock ≠ genuine; never share OTP/PIN; UPI PIN only to **send** money; MFA; India: 1930 / cybercrime.gov.in.
4. **Spoofing**: IP (ingress filtering), ARP (DAI), DNS cache poisoning (random ID + port, DNSSEC), email (SPF/DKIM/DMARC). **Passwords**: brute force, credential stuffing, spraying → MFA, rate limits, unique passwords, slow hashes.
5. **Web trio:** SQL injection → parameterised queries; XSS → output encoding + CSP + HttpOnly; CSRF → anti-CSRF token + SameSite. **Malware:** virus needs a host, worm spreads itself, trojan is disguised, ransomware encrypts.

---

## 11. Practice
👉 Go to [practice.md](practice.md). Answers are not given there: try first, then compare with the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/39-network-attacks/questions.html) (65 questions).
