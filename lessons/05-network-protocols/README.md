<!-- Folder: Lesson 5 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. A protocol in action: browser and server speak HTTP | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#what) |
| 2. Syntax, semantics, timing | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#elements) |
| 3. Protocol stack: data down and up the layers | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#stack) |
| 4. Port numbers: which application gets the data | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#ports) |
| 5. Email: SMTP sends, POP3 and IMAP receive | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#email) |
| 6. Connection-oriented (TCP) vs connectionless (UDP) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#tcp-udp) |
| 📋 **Question bank: 65 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 5: Network Protocols 🔴 MUST LEARN

## 0. In one line
A **protocol** is an agreed **set of rules** for communication. It decides the **format** of messages, what they **mean**, and **when** to send them. Every network task (web, email, file transfer) has its own protocol.

> Connects to earlier lessons: Lesson 1 introduced protocol as "rules of communication" (component #5). This lesson goes deeper: what is inside a protocol, how protocols work together in **layers**, and the **common protocols + port numbers** interviewers ask about.

---

## 1. What is it? 🔴

**Network protocol** = a set of rules that decides **how data is formatted, sent, received and understood** between devices.

Real-life analogy: when you call a customer-care number you follow rules: greet → give your account number → ask your question → say bye. If you skipped the rules, the agent couldn't help you. Computers need the same kind of agreement, but much stricter.

Example: your browser and a web server both follow **HTTP**:
```
 Browser ──►  GET /index.html HTTP/1.1      (request in the agreed format)
 Server  ──►  HTTP/1.1 200 OK  + the page   (response in the agreed format)

 Browser ──►  "gimme the page pls"          (not HTTP format)
 Server  ──►  400 Bad Request               (can't understand it)
```

---

## 2. Why do we need protocols? 🔴
- Devices are made by **different companies** and run **different software** (Windows phone, Linux server, Apple laptop). Protocols let them all **understand each other**.
- They make communication **reliable** (what to do if data is lost), **orderly** (who speaks when) and **secure** (HTTPS encrypts).
- Protocols are published as **open standards**, so anyone can build compatible software and hardware.
  - **IETF** publishes Internet protocols (HTTP, TCP, IP) as documents called **RFCs**.
  - **IEEE** publishes LAN standards (Ethernet 802.3, Wi-Fi 802.11), from Lesson 2. 🟢

---

## 3. How does it work?

### 3.1 The 3 key elements of a protocol 🟡 (common MCQ)
| Element | Question it answers | Example |
|---|---|---|
| **Syntax** | What is the **format / structure** of the data? | First field = destination, second = source, then the data |
| **Semantics** | What does each part **mean**, and what action should be taken? | Status 200 = OK, 404 = Not Found |
| **Timing** | **When** to send and **how fast**? | Don't send faster than the receiver can handle |

Memory trick: **S-S-T**: **S**tructure (syntax), **S**ense (semantics), **T**ime (timing).

### 3.2 Protocols work in layers (a "protocol stack") 🔴
One protocol can't do everything, so each protocol does **one job**, and they are stacked:
```
 SENDER                                         RECEIVER
 ┌──────────────────────────────┐               ┌──────────────────────────────┐
 │ HTTP  : what to ask for      │               │ HTTP  : read the request     │
 │ TCP   : reliable delivery    │               │ TCP   : put data in order    │
 │ IP    : addressing & routing │               │ IP    : check the address    │
 │ Wi-Fi/Ethernet: local link   │ ──signal───►  │ Wi-Fi/Ethernet: receive      │
 └──────────────────────────────┘               └──────────────────────────────┘
   data goes DOWN the stack                        data goes UP the stack
```
This layered idea is exactly what the **OSI model (Lesson 6)** and **TCP/IP model (Lesson 7)** describe.

### 3.3 What is a port? (first look) 🔴
A computer runs many applications at once (browser, email, WhatsApp). An **IP address** finds the **computer**; a **port number** finds the **application** on it.

Analogy: the IP address is the **building address**, and the port number is the **flat number**.
```
   Server at IP 142.250.x.x
   ┌───────────┬───────────┬───────────┬───────────┐
   │ Port 22   │ Port 25   │ Port 80   │ Port 443  │
   │ SSH       │ SMTP      │ HTTP      │ HTTPS     │
   └───────────┴───────────┴───────────┴───────────┘
   A packet for port 443 goes to the HTTPS (secure web) service
```
(Lesson 15 covers ports and sockets in depth.)

### 3.4 Common protocols + port numbers 🔴 (very commonly asked)

| Protocol | Full form | What it does (one line) | Port | Runs on |
|---|---|---|---|---|
| **HTTP** | HyperText Transfer Protocol | Loads web pages (not encrypted) | **80** | TCP |
| **HTTPS** | HTTP Secure | Loads web pages **encrypted** (TLS) | **443** | TCP |
| **FTP** | File Transfer Protocol | Transfers files | **20** (data), **21** (control) | TCP |
| **SSH** | Secure Shell | Secure remote login to servers | **22** | TCP |
| **Telnet** | — | Remote login, **not encrypted** (old, unsafe) | **23** | TCP |
| **SMTP** | Simple Mail Transfer Protocol | **Sends** email | **25** (server-to-server), **587** (from your mail app) | TCP |
| **POP3** | Post Office Protocol v3 | **Receives** email: downloads it to one device | **110** | TCP |
| **IMAP** | Internet Message Access Protocol | **Receives** email: keeps it on the server, syncs all devices | **143** | TCP |
| **DNS** | Domain Name System | Converts names (google.com) to IP addresses | **53** | UDP (TCP too) |
| **DHCP** | Dynamic Host Configuration Protocol | Gives devices an IP address automatically | **67** (server), **68** (client) | UDP |
| **TCP** | Transmission Control Protocol | Reliable, ordered delivery (connection-oriented) | — | — |
| **UDP** | User Datagram Protocol | Fast, no guarantee (connectionless) | — | — |
| **IP** | Internet Protocol | Addressing and routing of packets | — | — |

Memory tricks: **"20-21 FTP, 22 SSH, 23 Telnet, 25 SMTP"** (count up), **"53 DNS"**, **"80 web, 443 secure web"**.

### 3.5 Email protocols: SMTP vs POP3 vs IMAP 🟡
```
 You ──SMTP──► your mail server ──SMTP──► friend's mail server ──POP3/IMAP──► friend
        send                       send                              receive
```
- **SMTP** = **sends** (push). **POP3 / IMAP** = **receive** (pull).
- **POP3** downloads mail to one device (often removing it from the server).
- **IMAP** keeps mail on the server and **syncs** it across phone, laptop and web. That's how Gmail behaves on many devices.

### 3.6 Connection-oriented vs connectionless (preview of TCP vs UDP) 🔴
| Connection-oriented (TCP) | Connectionless (UDP) |
|---|---|
| Sets up a connection **first** (3-way handshake, Lesson 26) | Just sends, **no setup** |
| Confirms delivery (acknowledgements), resends lost data, keeps order | No confirmation, no resend, no order guarantee |
| Slower but **reliable** | Faster, **lightweight** |
| Like a **phone call**: connect, talk, hang up | Like **posting letters**: drop and hope |
| Web (HTTP/HTTPS), email, file transfer, SSH | DNS lookups, live video/voice calls, online gaming |

---

## 4. Real-world example: opening gmail.com
1. **DHCP** gave your laptop an IP address when it joined Wi-Fi.
2. **DNS** (port 53) turns `gmail.com` into an IP address.
3. **TCP** sets up a reliable connection to that IP.
4. **HTTPS** (port 443) loads the Gmail page securely.
5. When you send a mail, **SMTP** delivers it; your phone uses **IMAP** to show the same inbox.

Five protocols, each doing one job. (The complete "type a URL" flow is Lesson 36.)

---

## 5. Practical relevance (for a software engineer)
- Your backend runs on a **port**: `localhost:8080`, React dev server `:3000`, MySQL `:3306`, PostgreSQL `:5432`. "Port already in use" errors are common.
- You use **HTTP/HTTPS** for every API call; **SSH** to log into cloud servers; **SMTP** to send emails from apps (OTP, password reset).
- **Firewalls / cloud security groups** open or block **ports** (e.g. allow 443, block 23).
- Choosing **TCP vs UDP**: chat and payments need reliability (TCP); live streaming and games prefer speed (UDP).

---

## 6. Important differences

### 6.1 HTTP vs HTTPS 🔴 (quick view; full lesson later)
| HTTP | HTTPS |
|---|---|
| Port 80 | Port 443 |
| Not encrypted: anyone on the path can read it | Encrypted with TLS: safe for passwords and payments |

### 6.2 SSH vs Telnet 🟡
| SSH | Telnet |
|---|---|
| Port 22, **encrypted** | Port 23, **plain text** (passwords visible) |
| Used today | Obsolete / unsafe |

### 6.3 POP3 vs IMAP 🟡
| POP3 | IMAP |
|---|---|
| Downloads to one device | Keeps on server, syncs many devices |
| Port 110 | Port 143 |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "A network protocol is a set of rules that defines how data is formatted, transmitted, received and understood between devices. It has three key elements: syntax, semantics and timing. Examples are HTTP for web pages, SMTP for sending email, DNS for name resolution, and TCP and IP for reliable delivery and addressing."

### 🗣️ 30-second answer: "Name some common protocols and their ports"
> "HTTP on port 80 loads web pages, and HTTPS on 443 does the same securely with TLS. FTP uses 20 and 21 for file transfer, SSH uses 22 for secure remote login, and Telnet 23 is the old unencrypted version. SMTP on 25 sends email, while POP3 on 110 and IMAP on 143 receive it. DNS on 53 converts domain names to IP addresses, and DHCP on 67 and 68 assigns IP addresses automatically. Underneath, TCP gives reliable connection-oriented delivery and UDP gives fast connectionless delivery."

### ❓ Most asked questions
**Q1. What is a protocol?** Rules for formatting, sending, receiving and understanding data.

**Q2. What are the common network protocols?** HTTP/HTTPS, FTP, SSH, SMTP, POP3, IMAP, DNS, DHCP, TCP, UDP, IP.

**Q3. Which ports do HTTP, HTTPS, FTP, SSH, SMTP, DNS use?** 80, 443, 20/21, 22, 25 (587 from apps), 53.

**Q4. What are SMTP, POP3 and IMAP?** SMTP sends email; POP3 downloads it to one device; IMAP keeps it on the server and syncs devices.

**Q5. Connection-oriented vs connectionless?** TCP sets up a connection and guarantees delivery; UDP just sends, faster, no guarantee.

**Q6. What are the elements of a protocol?** Syntax (format), semantics (meaning), timing (when/how fast).

### 🔁 Follow-up questions
- "Why is Telnet not used anymore?" → sends everything, including passwords, in plain text; SSH encrypts.
- "Does DNS use TCP or UDP?" → mainly UDP for normal lookups (fast, small); TCP is also used, e.g. for large responses.
- "What is a port?" → a number that identifies the application/service on a device (IP = building, port = flat).
- "Why does email need two kinds of protocols?" → sending (push to servers) and reading (pull from your mailbox) are different jobs.

### ⚠️ Common mistakes
- Saying "SMTP receives email". It **sends**; POP3/IMAP receive.
- Mixing up FTP ports: **20 = data, 21 = control**.
- Thinking a protocol is software or hardware. It is a **set of rules**; software **implements** it.
- Saying HTTPS uses port 80. It uses **443**.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- More ports: **SNMP 161** (network management), **POP3S 995**, **IMAPS 993**, **SMTPS 465**.
- **Well-known ports** = 0–1023 (system services); **registered** = 1024–49151; **dynamic/ephemeral** = 49152–65535 (used by clients temporarily).
- Protocols are defined in **RFCs** published by the **IETF**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/) | Voiced animations: HTTP format, syntax/semantics/timing, protocol stack, ports as doors, email flow, TCP vs UDP |
| [Kurose & Ross interactive animations](https://gaia.cs.umass.edu/kurose_ross/animations.php) | University animations for networking protocols, by the authors of a popular textbook |
| [YouTube search: PowerCert "network protocols ports"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+network+ports+protocols) | Short animated explainers. ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. **Protocol = rules**: format (syntax), meaning (semantics), when/how fast (timing).
2. Protocols work in **layers**: HTTP (what) → TCP (reliable) → IP (where) → Wi-Fi/Ethernet (local link).
3. **Port** = which application (IP = building, port = flat).
4. Ports: **20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS**.
5. **TCP** = connection-oriented, reliable; **UDP** = connectionless, fast. **SMTP** sends, **POP3/IMAP** receive.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/05-network-protocols/questions.html).
