<!-- Folder: Lesson 34 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. FTP: one session, two TCP connections (control on 21, data per file) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp) |
| 2. Active vs passive FTP: who opens the data connection, and why NAT blocks active mode | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes) |
| 3. The journey of one email: submit (587), MX lookup, relay (25), read (IMAP / POP3) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email) |
| 4. POP3 vs IMAP with two devices: download-and-delete vs keep-and-sync | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap) |
| 5. An SSH session: verify the server, encrypt everything, then work | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ssh) |
| 6. Key-based SSH login: the private key never leaves your laptop | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#keys) |
| 7. Café Wi-Fi: Telnet (and plain FTP) show your password, SSH does not | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#telnet) |
| 📋 **Question bank: 65 questions** (interview, scenarios, MCQ, GATE / govt, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 34: FTP, SMTP, POP3, IMAP, SSH (and Telnet) 🟡 IMPORTANT

## 0. In one line
These are the classic **application layer** protocols, all over **TCP** (except TFTP). **FTP** copies files with **two connections** (control on **21**, data on **20**); **SMTP** **pushes** email from your app to your server (**587**) and between servers (**25**); **POP3** (**110**) and **IMAP** (**143**) **pull** email from your mailbox (POP3 downloads it, IMAP keeps it on the server and syncs); **SSH** (**22**) gives an **encrypted** remote login, replacing **Telnet** (**23**), which sends everything in plain text.

> Recap: Lesson 5 gave the ports table, the first look at "SMTP sends, POP3/IMAP receive" and a two-row SSH vs Telnet table. Lesson 14 showed that NAT drops connections that start outside. Lesson 15 explained ports; Lesson 26 how a TCP connection opens. This lesson goes **deeper**: FTP's two connections and passive mode, the full journey of an email, POP3 vs IMAP in detail, the secure versions and their ports, and what SSH protects (including key-based login). It is part of **Module 6 · Application Layer & Web**.

> 📌 **Asked as:** "What are SMTP, POP3, and IMAP?" (Tecmint Q13) · "What is SMTP?" (GUVI Q15, Guru99 Q80) · "What is the SMTP protocol?" (lets-code Q7) · "Why Do We Need the POP3 Protocol for E-mail?" (GeeksforGeeks Q63) · "What is POP3, and how does it differ from IMAP and SMTP?" (computernetworkingnotes Q15) · "What is FTP?" (GUVI Q13) · "What is the FTP protocol?" (lets-code Q6) · "What is anonymous FTP?" (Simplilearn advanced Q2, Guru99 Q8; Edureka Q11) · "What is the difference between TFTP and FTP application layer protocols?" (IndiaBIX Q103; computernetworkingnotes Q16) · "What protocol can be applied when you want to transfer files between different platforms, such as UNIX systems and Windows servers?" (Guru99 Q51) · "What is SSH, and why is it preferred over Telnet?" (PyNet Labs Q34) · "What port does SSH use?" (Tecmint ports guide) · "Name well-known ports." (Masai School Q19). **TCS:** FACE Prep's TCS NQT page lists "common protocols such as HTTP, FTP, and DNS" as a CN topic; no company page we opened asked SMTP/POP3/IMAP/SSH directly. **Govt:** IBPS SO IT Officer Mains memory-based papers (Adda247): 2022 Q45 (SMTP's transport protocol), 2023 Q10 (default SMTP port between servers), 2024 Q28 (FTP compression mode) and Q32 (IMAP feature), 2025 Q55 (SMTP vs POP3). **GATE CS:** 2011, 2015 Set 1, 2016 Set 1, 2019. (Third-party prep sites and student-recalled papers, not official material.)

> 🧭 **Honest importance check:** in placement interviews these come up mainly as **definitions, port numbers and three comparisons** (SMTP vs POP3 vs IMAP, SSH vs Telnet, FTP vs SFTP vs FTPS). Deep FTP details are rare in interviews but **common in govt and GATE MCQs**. Learn the ideas, ports and full forms; don't memorise commands.

---

## 1. What is it?

### 1.1 FTP: one session, two TCP connections 🟡 (ports 🔴 for MCQs)
- **FTP = File Transfer Protocol**: application layer, client-server, over **TCP** (RFC 959). Guru99 Q51: for UNIX ↔ Windows transfers "Use FTP", because "FTP is platform-independent".
- **Control connection** → server **port 21**: commands and replies as text lines; **stays open** for the whole session.
- **Data connection** → carries the file or folder listing; **a new one for each file or listing**, closed after it (Kurose & Ross). In **active mode** the server uses **port 20** for it (RFC 959: server default data port "L-1").
- **Out-of-band:** "FTP is said to send its control information out-of-band"; HTTP is in-band (Lesson 31).
- **Stateful:** "the FTP server must maintain state about the user" (who you are, current folder); HTTP is stateless.

```
 Client → server (control connection, port 21)    Server → client   (reply texts from RFC 959)
 USER priya                                        331 User name okay, need password.
 PASS ********                                     230 User logged in, proceed.
 LIST           → data connection 1 opens          150 File status okay; about to open data connection.
                  (listing arrives on the data connection, which then closes)
                                                   226 Closing data connection.
 RETR report.pdf → data connection 2 opens         150 … (file arrives) … 226 Closing data connection.
 QUIT                                              221 Service closing control connection.
```

| Command | Meaning | Reply | Meaning (RFC 959) |
|---|---|---|---|
| USER, PASS | log in (plain text!) | 220 | Service ready for new user |
| LIST | list a folder | 230 | User logged in, proceed |
| RETR | download (retrieve) | 331 | User name okay, need password |
| STOR | upload (store) | 150 | About to open data connection |
| PORT / PASV | active / passive mode | 226 | Closing data connection |
| QUIT | end session | 425 | Can't open data connection |

### 1.2 SMTP, POP3, IMAP 🔴
- **SMTP = Simple Mail Transfer Protocol**: **sends / pushes** mail. App → own provider on **587** (submission, login required) or **465** (submission with TLS from the start); server → server on **25** (relay).
- **POP3 = Post Office Protocol version 3** (RFC 1939, port **110**): **pulls** mail and downloads it; "normally, mail is downloaded and then deleted".
- **IMAP = Internet Message Access Protocol** (RFC 9051, port **143**): **pulls** mail but keeps it **on the server**; folders and flags like `\Seen` and `\Deleted` live there, so every device syncs.

### 1.3 SSH and Telnet 🟡
- **SSH = Secure Shell** (RFC 4251: "a protocol for secure remote login and other secure network services over an insecure network"), TCP **port 22**.
- **Telnet** (RFC 854), TCP **port 23**: remote text terminal with **no encryption and no server authentication**.

---

## 2. Why do we need them?
- **Files** must move between machines (upload a website, fetch a dataset, Windows ↔ Linux) in one standard way → **FTP**, today its secure forms **SFTP / FTPS**.
- **Email** has two different jobs: **pushing** a message server by server towards a far-away mailbox (**SMTP**), and **pulling** mail from your own mailbox whenever you open the app (**POP3 / IMAP**).
- **Servers** in data centres and clouds have no screen you can reach; engineers log in over the network. Doing that over the Internet needs protection from eavesdroppers and fake servers → **SSH** (Telnet had no protection).

---

## 3. How does it work?

### 3.1 Active vs passive FTP: who opens the data connection? 🟡
The problem: in FTP's original design the **server** opens the data connection back to the client. Laptops behind a home router (NAT + firewall, Lesson 14) drop such connections. RFC 1579: the data channel requests "appear as incoming calls to unknown ports", and firewalls "cannot permit incoming calls to random port numbers".

```
 ACTIVE (PORT)                                    PASSIVE (PASV)
 client ── control → server:21                    client ── control → server:21
 client ── PORT 192,168,1,10,195,80 →             client ── PASV →
 server:20 ── data → client:50000   ✖ blocked     ← 227 Entering Passive Mode (203,0,113,10,199,56)
           (incoming to the client; private IP)   client ── data → server:51000   ✔ outgoing, allowed
```

| | Active (PORT) | Passive (PASV) |
|---|---|---|
| Who opens the data connection | **Server**, from port 20 | **Client**, to a port the server picks |
| Client sends | `PORT h1,h2,h3,h4,p1,p2` | `PASV` |
| Server replies | `200`, then connects | `227 Entering Passive Mode (h1,h2,h3,h4,p1,p2)` |
| Server ports | 21 + **20** | 21 + random high port |
| Client behind NAT/firewall | ❌ often fails | ✅ works |
| Server's firewall needs | 21 in, 20 out | 21 + a **range of passive ports** in (e.g. vsftpd `pasv_min_port`/`pasv_max_port`) |

- **Port = p1 × 256 + p2**: `195,80` → 195 × 256 + 80 = **50000**; `199,56` → **51000**.
- RFC 1579: with PASV "the data channel will be an outgoing call through the firewall"; it asked clients to "use PASV instead of PORT". FileZilla's docs say it uses passive by default (found by search).
- 🟢 Some routers run an FTP "ALG" that rewrites addresses inside PORT/PASV (RFC 3022: "FTP is the most popular ALG resident on NAT devices"); it only works for unencrypted FTP.
- Sources disagree on "the default mode": original RFC 959 behaviour is active; modern clients use passive. Say both.

### 3.2 Anonymous FTP and the plain-text problem 🟡
- **Anonymous FTP** = public server; log in as **"anonymous"** (RFC 1635: "a means by which archive sites allow general access to their archives of information"). Password: traditionally anything, often your email "as a courtesy". Usually **read-only**: anonymous users "can only retrieve files". vsftpd: "By default, anonymous users cannot upload files"; `anonymous_enable=NO` turns it off.
- **Plain text 🔴:** FTP sends "credentials in plaintext" (GUVI). USER, PASS and every file are readable on the network.
- ⚠️ IndiaBIX Q103 says FTP "is reliable and secure". Reliable (TCP), yes; **secure, no**.

### 3.3 FTPS vs SFTP vs SCP, and TFTP 🟡
```
 FTPS = FTP commands + TLS          (two connections; 21 with AUTH TLS, or 990 "implicit")
 SFTP = separate protocol inside SSH (one connection, port 22)
 SCP  = simple copy over SSH         (port 22)
 TFTP = tiny, no-login, UDP 69       (no encryption)
```

| | FTP | FTPS | SFTP | SCP | TFTP 🟢 |
|---|---|---|---|---|---|
| Full form | File Transfer Protocol | FTP Secure (over TLS) | SSH File Transfer Protocol | Secure Copy | Trivial File Transfer Protocol |
| Runs over | TCP | TCP + TLS | SSH | SSH | **UDP** |
| Port | 21 + 20 | 21 or 990 | **22** | **22** | **69** |
| Connections | 2 | 2 | 1 | 1 | — |
| Encrypted | ❌ | ✅ | ✅ | ✅ | ❌ |
| Login | user/password or anonymous | user/password | SSH login (password or key) | SSH login | **none** |

- **FTPS** (RFC 4217): `AUTH TLS` on port 21 ("explicit"); IANA lists **990** "ftp protocol, control, over TLS/SSL" ("implicit").
- **SFTP**: "a file transfer program, similar to ftp(1), which performs all operations over an encrypted ssh(1) transport" (OpenSSH). Adda247 MCQ: "SFTP uses port number 22".
- **SCP**: "uses the same authentication and provides the same security as a login session"; since OpenSSH 9.0 it uses the SFTP protocol underneath.
- **TFTP** (RFC 1350): UDP, request to port **69**, **512-byte blocks**, each "must be acknowledged … before the next packet can be sent" (stop-and-wait, Lesson 20), "cannot list directories", "no provisions for user authentication". Used for network boot (PXE fetches its boot file over TFTP) and device configs on trusted LANs.
- ⚠️ 🎯 IANA port **115** is named "sftp" but is the old "Simple File Transfer Protocol". Today's SFTP = port **22**.

### 3.4 The full journey of an email 🔴
```
  Priya's phone            Priya's mail server            Rahul's mail server          Rahul's laptop / phone
  (mail app = MUA)  ─①─►   (submission server)  ─③─►      (stores his mailbox)  ─④─►   (mail app = MUA)
                    SMTP          │             SMTP                              IMAP (143 / 993)
                  port 587        │②          port 25                            or POP3 (110 / 995)
                  login + TLS     ▼
                                 DNS: "MX record of example.org?" → mail.example.org
```
1. **Compose** in a **mail user agent (MUA)**: Gmail app, Outlook, Thunderbird (RFC 5598: it "works on behalf of User Actors and User applications").
2. **① Submission, SMTP 587:** "Port 587 is reserved for email message submission" (RFC 6409); the server must reject mail "if the session has not been authenticated". Encrypted with STARTTLS (or use 465, TLS from the start). Gmail client settings: smtp.gmail.com, 587 with TLS or 465 with SSL, authentication required.
3. **② MX lookup:** "The lookup first attempts to locate an MX record associated with the name"; with several MX records, "Lower numbers are more preferred" (RFC 5321). DNS itself: Lesson 29.
4. **③ Relay, SMTP 25:** server → server on "the SMTP port (specified by IANA as port 25)". A message "may pass through a number of intermediate relay or gateway hosts"; each stores and forwards it. 🎯 The sending server acts as the **SMTP client**.
5. **Delivery** into Rahul's **mailbox**. SMTP's job ends.
6. **④ Access:** his app **pulls** with IMAP (143/993) or POP3 (110/995). "The MUA accesses the MS either by a local mechanism or by using POP or IMAP" (RFC 5598). **Webmail** in a browser uses **HTTPS** (GATE 2011: checking email in a browser → HTTP).

**SMTP dialogue (🟢 awareness, RFC 5321 commands):**
```
 S: 220 mail.example.org ready          C: EHLO mail.gmail.com
 C: MAIL FROM:<priya@gmail.com>         S: 250 OK
 C: RCPT TO:<rahul@example.org>         S: 250 OK
 C: DATA                                S: 354 (start mail input)
 C: …message… then a line with only "." S: 250 OK
 C: QUIT                                S: 221 (closing)
```

### 3.5 POP3 vs IMAP in depth 🔴

| Feature | POP3 | IMAP |
|---|---|---|
| Where mail lives | Downloaded; usually deleted from server | Stays on the server (device keeps a copy) |
| Many devices | ❌ others miss mail or see it unread | ✅ same inbox everywhere |
| Read / deleted / folders | Not synced | Synced on the server (IBPS SO 2024: "manage server-side mailbox properties such as read status and folders") |
| Offline | ✅ everything is local | ✅ for synced mail; new changes need a connection |
| Server storage | Little | More |
| Complexity | Simple | Richer: folders, search, flags |
| Ports (plain / TLS) | 110 / **995** | 143 / **993** |

- **"Leave a copy on the server":** Gmail's POP options are "Keep Gmail's copy in the Inbox", "Mark Gmail's copy as read", "Archive Gmail's copy", "Delete Gmail's copy". Still no sync. Gmail: "It's easiest to use Gmail on multiple email clients using IMAP."
- Both are **read-only (pull)** protocols. Sending is always **SMTP**.
- 🎯 **POP3 is stateful** (GATE 2016): AUTHORIZATION → TRANSACTION → UPDATE; commands USER, PASS, STAT, LIST, RETR, DELE, QUIT.

### 3.6 Secure mail ports, STARTTLS, MIME 🟡 (ports 🎯)
- **STARTTLS:** start on the normal port in clear text, then switch to TLS (587, and 25 between servers).
- **Implicit TLS:** "a TLS handshake begins immediately" (RFC 8314): **465** (submission), **993** (IMAPS), **995** (POP3S). RFC 8314 prefers it to STARTTLS for submission and access.

| Job | Plain / STARTTLS | Implicit TLS |
|---|---|---|
| Server ↔ server relay (SMTP) | **25** (STARTTLS optional: RFC 3207 says a public server "MUST NOT require" it) | — |
| App → server submission | **587** | **465** |
| Read: IMAP | 143 | **993** |
| Read: POP3 | 110 | **995** |

- ⚠️ **Sources disagree on 465:** MCQ sites and Tecmint call it "SMTPS (legacy)". RFC 8314: it "was briefly registered as the "smtps" port"; IANA re-assigned it as "submissions" (2018). Exam answer: SMTPS = 465.
- **MIME = Multipurpose Internet Mail Extensions** (RFC 2045) 🟢: SMTP is "7-bit transport only", so MIME allows "textual message bodies in character sets other than US-ASCII", "non-textual message bodies" and "multi-part message bodies", via `MIME-Version`, `Content-Type`, `Content-Transfer-Encoding` (e.g. **base64**). MIME is a **format**, not a protocol (why "SMTP, MIME" is wrong in GATE 2019).

### 3.7 SSH: what it gives 🟡
- RFC 4253: "strong encryption, server authentication, and integrity protection", plus user authentication (password or key). PyNet Labs: SSH "provides encrypted remote access to network devices".
- Use: `ssh user@host` (e.g. `ssh priya@203.0.113.10`), `-p` for another port. OpenSSH: ssh "is a program for logging into a remote machine and for executing commands on a remote machine." On Windows 10/11, Microsoft's OpenSSH client is an optional feature; PuTTY is another client.
- **First connection:** "a fingerprint of the server's public key is presented to the user"; stored in `~/.ssh/known_hosts`; "If a host's identification ever changes, ssh warns about this." Accepting unchecked keys leaves you "vulnerable to active man-in-the-middle attacks" (RFC 4251).
- **Files over SSH:** `scp report.pdf priya@host:/tmp/`, `sftp priya@host` (port 22).
- 🟢 SSH tunnels / port forwarding: the connection protocol "multiplexes the encrypted tunnel into several logical channels".

### 3.8 Key-based SSH login (basic) 🟡
```
 Laptop: ssh-keygen -t ed25519  →  ~/.ssh/id_ed25519 (PRIVATE, secret)  +  id_ed25519.pub (PUBLIC)
 Copy only the .pub contents → server's ~/.ssh/authorized_keys
 Login: laptop signs data that includes the session ID with the private key ──signature──► server
        server checks the signature with the public key → match → logged in
```
- RFC 4252: "the possession of a private key serves as authentication"; the signature covers the **session identifier**; "The only REQUIRED authentication 'method name' is "publickey" authentication."
- On AWS, EC2 stores the public key on the instance and you keep the private key (AWS docs).

| | Password | Key pair |
|---|---|---|
| Crosses the network | The password (encrypted inside SSH) | Only a signature |
| Guessable | Yes (weak passwords) | No practical way |
| Server hacked / fake | Password can be captured and reused | Attacker gets only the useless public key |
| Protect | The password everywhere you use it | The private key file (+ passphrase) |

⚠️ The **public** key goes on the server; the **private** key never leaves you.

### 3.9 SSH vs Telnet, deeper 🟡
- Telnet = "a fairly general, bi-directional, eight-bit byte oriented communications facility" over TCP (RFC 854); PyNet Labs: Telnet "sends information in plain text".
- 🎯 IndiaBIX: "Telnet is also called as terminal emulation. It belongs to application layer." **NVT (Network Virtual Terminal)** = "an imaginary device which provides a standard, network-wide, intermediate representation of a canonical terminal" (RFC 854).
- 🟢 Harmless use today: `telnet mail.example.org 25` to test if a TCP port is open (Lesson 42).

---

## 4. Real-world example: a developer's day
| What you do | Protocol |
|---|---|
| Log in to the company's cloud VM | **SSH** 22, key pair |
| Download the error log | **SCP / SFTP** over SSH |
| App sends "verify your email" | **SMTP submission** 587 with login (Google Cloud blocks outbound 25 to external servers) |
| Provider delivers it | **DNS MX** → **SMTP** 25 relay |
| User reads on phone + laptop | **IMAP** 993 (or webmail over HTTPS) |
| Network engineer reconfigures a router | **SSH** (Telnet usually disabled); firmware may load via **TFTP** |

Analogy: **SMTP** = the postal service carrying a letter office to office; **POP3** = taking the letters home from your PO box; **IMAP** = a shared online folder everyone in the family sees the same way; **Telnet** = shouting your password across a café; **SSH** = a sealed, signed courier bag.

---

## 5. Practical relevance (for a software engineer)
- **Cloud security groups:** open **22** only to the IPs that need it; never Telnet 23.
- **Email from code** (OTP, password reset): **587 (STARTTLS) or 465 (TLS) with a username/password or token**; "timeout on port 25" from a cloud VM is a classic.
- **IMAP/SMTP settings** in apps: Gmail uses imap.gmail.com 993 SSL, smtp.gmail.com 587 TLS or 465 SSL, pop.gmail.com 995 SSL.
- **Deployments:** `ssh`, `scp`, `sftp`, Git over SSH all use port 22 and your key. **Never commit private keys.**
- **Legacy FTP** behind firewalls: use passive mode, and open the server's passive port range.

---

## 6. Important differences

### 6.1 SMTP vs POP3 vs IMAP 🔴
| | SMTP | POP3 | IMAP |
|---|---|---|---|
| Job | Send / relay (push) | Read: download (pull) | Read: sync on server (pull) |
| Port (plain / TLS) | 25 relay, 587 / 465 submit | 110 / 995 | 143 / 993 |
| Mail after reading | — | Usually deleted from server | Stays on server |
| Multi-device | — | Poor | Good |

### 6.2 Active vs passive FTP 🟡
| Active | Passive |
|---|---|
| Server opens data connection from port 20 | Client opens data connection to a server port |
| PORT command | PASV command, 227 reply |
| Blocked by NAT/firewalls on the client side | Works through NAT/firewalls |

### 6.3 FTP vs FTPS vs SFTP vs TFTP 🟡
See 3.3. Key line: **FTPS = FTP + TLS; SFTP = over SSH (22); TFTP = UDP 69, no login.**

### 6.4 SSH vs Telnet 🟡
| Feature | Telnet | SSH |
|---|---|---|
| Port | 23 | 22 |
| Encryption | ❌ | ✅ |
| Server authentication | ❌ | ✅ host key (known_hosts) |
| User auth | Password in plain text | Password (encrypted) or key |
| Integrity | ❌ | ✅ |
| File transfer | ❌ | ✅ SCP, SFTP |
| Today | Usually disabled; labs/old devices | Standard |

### 6.5 Which protocol for which job? 🔴
| Job | Use | Port |
|---|---|---|
| Log in to a server | SSH | 22 |
| Upload files securely | SFTP / SCP (or FTPS) | 22 (21/990) |
| Public downloads | Anonymous FTP (legacy) or HTTPS | 21 / 443 |
| LAN boot / router config | TFTP | UDP 69 |
| App sends emails | SMTP submission | 587 / 465 |
| Server-to-server mail | SMTP relay | 25 |
| Read mail on many devices | IMAP (TLS) | 993 |
| Read mail on one offline PC | POP3 (TLS) | 995 |
| Webmail | HTTPS | 443 |

Ports trick: **20-21 FTP, 22 SSH, 23 Telnet, 25 SMTP** (count up), **69 TFTP, 110 POP3, 143 IMAP**, secure **465/587, 993, 995**.

---

## 7. Interview preparation

### ✅ Interview definitions: say them like this
- **FTP:** "FTP, the File Transfer Protocol, is an application layer protocol for transferring files between a client and a server over TCP. It uses two connections: a control connection on port 21 for commands, and a data connection, port 20 in active mode, for the files. It sends everything in plain text, so SFTP or FTPS are used for security."
- **SMTP:** "SMTP, the Simple Mail Transfer Protocol, is the push protocol for sending email. Apps submit mail to their server on port 587, and servers relay it to each other on port 25 after finding the receiver's server through a DNS MX record. Reading mail is done with POP3 or IMAP."
- **SSH:** "SSH, Secure Shell, is a protocol for secure remote login and command execution over an untrusted network, on TCP port 22. It encrypts the session, authenticates the server with a host key, and supports password or public-key login. It replaced Telnet, which sends everything in plain text."

### 🗣️ 30-second answer: "What are SMTP, POP3 and IMAP?"
"All three are email protocols over TCP. SMTP sends email: your mail app submits the message to your provider on port 587, and that server looks up the receiver's MX record in DNS and relays the message on port 25 to the receiver's mail server, which stores it in the mailbox. POP3 and IMAP are used to read it. POP3, on port 110, downloads the mail to one device and usually deletes it from the server, so it's good offline but doesn't sync. IMAP, on port 143, keeps the mail on the server and syncs read status, folders and deletions across all devices, which is why phones and laptops use it. With TLS, the ports are 993 for IMAP and 995 for POP3."

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What are SMTP, POP3 and IMAP? Differences?** (7 interview lists + IBPS SO 2022, 2023, 2024, 2025 + GATE 2011, 2016, 2019) SMTP pushes (587 submit, 25 relay); POP3 110 downloads and usually deletes; IMAP 143 keeps on server and syncs. TLS: 465, 995, 993.
2. **What is FTP? Two connections, ports?** (GUVI Q13, lets-code Q6, IndiaBIX Q103, Guru99 Q51, PrepInsta; Testbook MCQs; TCS topic line) TCP; control 21 (persistent) + data per file (20 in active mode); out-of-band; stateful; plain text.
3. **What is anonymous FTP?** (Simplilearn, Guru99 Q8, Edureka Q11) Public access with user "anonymous", usually read-only; for distributing public files.
4. **FTP vs TFTP?** (IndiaBIX Q103, computernetworkingnotes Q16, Tecmint) TCP 21/20, login, listing vs UDP 69, no login, no listing, 512-byte lock-step blocks.
5. **What is SSH; why preferred over Telnet?** (PyNet Labs Q34, Tecmint, Masai Q19) Encrypted, server-authenticated, integrity, key login vs Telnet's plain text.
6. **FTP vs SFTP vs FTPS?** (inside GUVI Q13 / lets-code Q6 answers; PrepInsta; Adda247 MCQ) FTPS = FTP + TLS (21/990, two connections); SFTP = over SSH (22, one connection).
7. **Active vs passive FTP?** (inside GUVI Q13; Tecmint vsftpd Q11–12) Who opens the data connection; passive works behind NAT.
8. **Ports of these protocols?** (Masai Q19, Adda247, Testbook, IBPS SO 2023) 20/21, 22, 23, 25/587/465, UDP 69, 110/995, 143/993, 990.

### 🔁 Follow-up questions
- **Does SMTP receive mail?** Servers receive from servers by SMTP; users never fetch with SMTP (POP3/IMAP/webmail).
- **How does a server find where to send mail?** DNS MX record of the domain after @, lowest preference first, then port 25.
- **Why 587 and not 25 in apps?** 587 requires login (RFC 6409) and supports STARTTLS; 25 is relay and often blocked outbound.
- **What is MIME?** Format for attachments/non-ASCII/multi-part (Content-Type, base64); not a protocol.
- **Why does active FTP fail behind NAT?** Incoming connection to the client is dropped; PORT may carry a private IP.
- **Is SFTP FTP over SSL?** No; that's FTPS.
- **How does key login work; why safer?** Public key on server, signature with private key; no password to steal; key never leaves.
- **Host key changed warning?** Server rebuilt, or possible man-in-the-middle; verify first.
- **Phone + laptop: POP3 or IMAP?** IMAP over TLS (993).
- **Stateful or stateless?** FTP and POP3 stateful (GATE 2016); HTTP stateless.

### ⚠️ Common mistakes
- "SMTP receives email for the user." It **sends**; users read with **POP3/IMAP**.
- Swapping FTP ports: **21 control, 20 data** (20 only in active mode).
- "In passive mode the server opens the data connection." The **client** does.
- "SFTP = FTP + SSL." That's **FTPS**; SFTP is over **SSH, 22**.
- "FTP is secure because TCP." TCP = reliable, **not encrypted**.
- "POP3 can't keep mail on the server." It can leave a copy but **doesn't sync**.
- "MIME is a transfer protocol." It's a **format**.
- "The server holds my private key." It holds your **public** key.
- "TFTP uses TCP." **UDP 69**.
- "Telnet is just slower SSH." The difference is **security**.

---

## 8. GATE / Govt exam corner 🎯
| Protocol | Full form | Port | Secure version |
|---|---|---|---|
| FTP | File Transfer Protocol | 20 data, 21 control (TCP) | FTPS 990 / 21 + AUTH TLS; SFTP 22 |
| SSH | Secure Shell | 22 | carries SFTP, SCP |
| Telnet | TELNET (RFC 854) | 23 | replaced by SSH |
| SMTP | Simple Mail Transfer Protocol | 25 relay, 587 submission | 465 |
| TFTP | Trivial File Transfer Protocol | **UDP** 69 | none |
| POP3 | Post Office Protocol version 3 | 110 | 995 |
| IMAP | Internet Message Access Protocol | 143 | 993 |
| MIME | Multipurpose Internet Mail Extensions | no port (format) | — |

- **FTP:** two connections; control **persistent**, data **non-persistent**; data connection opened "as many times as needed"; **out-of-band**; **stateful**; transmission modes **stream, block, compressed** (IBPS SO 2024: compression mode reduces data size); control connection follows Telnet conventions (RFC 959).
- **PORT/PASV arithmetic:** port = p1 × 256 + p2 (e.g. 4,1 → 1025).
- **Reply codes:** 220 ready · 331 need password · 230 logged in · 150 opening data connection · 226 closing data connection · 221 closing control connection · 425 can't open data connection · 530 not logged in. First digit: 1 preliminary, 2 success, 3 more info needed, 4 temporary failure, 5 permanent failure.
- **SMTP:** push, over TCP (IBPS SO 2022 Q45); EHLO/HELO, MAIL FROM, RCPT TO, DATA, QUIT, VRFY; 220, 250, 354, 221; message ends with a line containing only "."; the sending server is the SMTP **client**.
- **Agents:** MUA (compose/send/read), MSA (submission), MTA (relays one hop), MDA (delivers to mailbox); MX = mail exchanger.
- **TFTP:** UDP 69, 512-byte blocks, stop-and-wait, no auth, no listing; NIELIT 2021: "minimal capability and minimal overhead" → TFTP.
- **Past GATE CS:** 2011 m1/m2/m3 → **SMTP, POP, HTTP**; 2015 Set 1 both can use multiple TCP connections → **HTTP, FTP**; 2016 Set 1 stateful → **FTP and POP3**; 2019 send and retrieve → **SMTP, POP3**; 2007 uses UDP → **DNS** (Telnet, SMTP are TCP); 2026 Set 2 may broadcast → **DHCP**.

---

## 9. Watch it visually
- **[Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/)**: 7 voiced animations: FTP's two connections, active vs passive through NAT, the email journey, POP3 vs IMAP on two devices, an SSH session, key-based login, and Telnet vs SSH on café Wi-Fi.
- **[YouTube search: PowerCert "FTP (File Transfer Protocol), SFTP, TFTP Explained"](https://www.youtube.com/results?search_query=PowerCert+FTP+%28File+Transfer+Protocol%29%2C+SFTP%2C+TFTP+Explained)**: short animated comparison. ⚠️ Search link; title from a TV-database listing of PowerCert's channel, URL not verified.
- **[YouTube search: PowerCert "POP3 vs IMAP - What's the difference?"](https://www.youtube.com/results?search_query=PowerCert+POP3+vs+IMAP+What%27s+the+difference)** · **[PowerCert "What is SMTP - Simple Mail Transfer Protocol"](https://www.youtube.com/results?search_query=PowerCert+What+is+SMTP+Simple+Mail+Transfer+Protocol)** · **[PowerCert "Telnet vs SSH Explained"](https://www.youtube.com/results?search_query=PowerCert+Telnet+vs+SSH+Explained)**: ⚠️ search links; titles confirmed from the same listing.
- **[Cloudflare Learning: What SMTP port should be used? Port 25, 587, or 465?](https://www.cloudflare.com/learning/email-security/smtp-port-25-587/)** and **[What is IMAP?](https://www.cloudflare.com/learning/email-security/what-is-imap/)**: clear explainers. Found by search (the site blocks our automated reader).
- **[Kurose & Ross interactive exercise: SMTP](https://gaia.cs.umass.edu/kurose_ross/interactive/smtp.php)**: generated SMTP exchanges to analyse. Found by search; the site often times out.
- **[RFC 959](https://www.rfc-editor.org/rfc/rfc959)** (sections 3.2 and 5.2 on data connections) · **[OpenSSH ssh manual](https://man.openbsd.org/ssh)** (known_hosts, authorized_keys).

---

## 10. Quick revision
1. **FTP**: TCP, **two connections**: control **21** (stays open) + data (new per file; server port **20** in active mode). Out-of-band, stateful, plain text. **Anonymous FTP** = public, user "anonymous", usually read-only.
2. **Active**: server connects back from 20 (PORT) → blocked by NAT/firewalls. **Passive**: client connects to a server port (PASV, 227) → works. Port = p1 × 256 + p2.
3. **FTPS** = FTP + TLS (21/990, two connections); **SFTP / SCP** = over SSH, port **22**. **TFTP** = UDP 69, no login, no encryption.
4. **Email**: app → **SMTP 587** (login + TLS, or 465) → **DNS MX** → **SMTP 25** relay → mailbox → **IMAP 143/993** (sync) or **POP3 110/995** (download, delete). SMTP pushes; IMAP/POP3 pull. **MIME** = attachment format.
5. **SSH 22**: encrypted login + commands + file copy, server verified by host key (known_hosts), key-based login (public key on server, private key stays). **Telnet 23**: plain text, no server check → replaced.

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there. Full question bank (65 questions): [questions on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/questions.html).
