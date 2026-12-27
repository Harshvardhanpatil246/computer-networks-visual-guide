<!-- Folder: Lesson 27 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. UDP: put the message in a datagram and send it (no handshake, no ACK) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp) |
| 2. Side-by-side: TCP sets up a connection first, UDP sends at once | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#race) |
| 3. A datagram is lost: TCP resends and keeps order, UDP moves on | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss) |
| 4. The 8-byte UDP header next to the TCP header, to scale | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header) |
| 5. A live video call: a lost frame is skipped, the call stays live | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses) |
| 6. Which protocol? Each app flies to TCP or UDP | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose) |
| 7. Reliability built on top of UDP: QUIC and HTTP/3 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#quic) |
| 📋 **Question bank: 58 questions** (interview, scenarios, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#practice) |

📄 Text versions: [questions.md](questions.md) (all 58 questions, no answers) · [practice.md](practice.md)

---

# Lesson 27: UDP and TCP vs UDP 🔴 MUST LEARN

## 0. In one line
**UDP** (User Datagram Protocol) is the transport layer's **"just send it"** protocol: no connection, no acknowledgements, no resending, no ordering, and only an **8-byte header**. So it has **low delay and low overhead**, and is used where speed matters more than perfect delivery (DNS, live calls, games). **TCP** is used where every byte must arrive in order (web, email, files, payments).

> Recap: Lesson 5 previewed TCP vs UDP. Lesson 8 showed header sizes (TCP 20 B, UDP 8 B). Lesson 15 showed that ports live in the TCP/UDP header. Lesson 25 explained the transport layer's job (multiplexing by port, segmentation). Lesson 26 opened TCP (handshake, sequence and ACK numbers). This lesson covers **UDP itself** and the most asked comparison in CN: **TCP vs UDP**. It closes the core of **Module 5 · Transport Layer**.

> 📌 **Asked as (company pages we opened):**
> - **Capgemini:** "What is the difference between TCP and UDP?" (placementpreparation.io, Computer Networks topic)
> - **Deloitte:** "What is the difference between TCP and UDP protocols?" (placementpreparation.io, Networking and Security Q4)
> - **Cognizant GenC:** "Explain the difference between TCP and UDP and their use cases." (placementpreparation.io, Networking and Protocols Q1)
> - **Wipro:** "TCP or UDP: what is the difference, and where is each used?" (heynatively Wipro technical guide)
> - **TCS:** "What is the difference between TCP and UDP(TCP vs UDP)?" (PrepInsta, "TCS Computer Network Questions" Q4)
> - **TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture:** underratedcoder lists "TCP vs UDP" as an interview focus for these "mass service recruiters".
>
> General lists: underratedcoder Q2 · Tecmint Q7 · GUVI Q9 + FAQ · Unstop Q5 · Guru99 Q102 · Edureka Q21–22 · SoftwareTestingHelp Q11 · Masai School Q15 · PrepInsta fresher Q15 · GeeksforGeeks Q56, Q65. (These are third-party prep sites, not the companies themselves.)

---

## 1. What is it? 🔴

- **UDP = User Datagram Protocol.** A **transport layer (layer 4)** protocol, like TCP. It runs on top of IP (IP protocol number **17**; TCP is **6**).
- **Datagram** = one self-contained UDP message: an 8-byte header + data. (TCP's unit is a **segment**.)
- **Connectionless** = no connection is set up before sending, none is closed after. **No handshake.** Each datagram goes on its own and carries its own source and destination port.
- **Unreliable / best effort** = no acknowledgements, no resending, no ordering, no duplicate removal. RFC 768: *"delivery and duplicate protection are not guaranteed."* Unreliable means **"no guarantee, the app decides"**, not "bad".
- What UDP **does** add on top of IP: **ports** (data reaches the right app: the multiplexing of Lesson 25) and a **checksum** (corrupted datagrams are detected and dropped).

> **Picture it:** TCP is a phone call: dial, "hello", talk, "hmm, okay" (acknowledgements), repeat anything lost. UDP is dropping postcards in a postbox: each has its own address, you don't wait for a reply, and if one is lost nobody tells you.

## 2. Why do we need it? 🔴

TCP's reliability has a cost: a handshake before any data, acknowledgements, resends and waiting. Some apps don't want to pay it:

- A **DNS lookup** is one tiny question and one tiny answer. A handshake would add a whole round trip. If the reply is lost, the client just asks again.
- A **video call** wants the **newest** frame. An old frame resent a moment later is useless, and waiting for it would freeze the picture.
- A **DHCP** request comes from a device with no IP address yet. It must **broadcast**, and TCP can't.

These apps need a transport that just carries the message to the right port and gets out of the way. That is UDP.

## 3. How does it work?

### 3.1 Send and forget 🔴

```
 Laptop (port 51000)                          DNS server 8.8.8.8 (UDP port 53)
      | --- UDP datagram: "where is google.com?" --->  |    no handshake first
      | <--- UDP datagram: "here is the IP" ---------  |    no ACK, no close
 Lost? UDP does not notice. The DNS app waits a moment and asks again.
```

### 3.2 No handshake: why UDP is "fast" 🔴

UDP is **not faster on the wire**. It has **less delay and overhead** because it does less work:

| TCP has to… | UDP… |
|---|---|
| Do a 3-way handshake (SYN, SYN-ACK, ACK) first: one extra round trip (Lesson 26) | Sends data in the very first packet |
| Wait for acknowledgements, resend lost segments | Never waits, never resends |
| Hold later data until missing data arrives (in-order delivery) | Hands each datagram to the app as soon as it arrives |
| Slow down when the network is congested (Lesson 28) | Has no built-in rate control |
| Carry a 20–60 byte header, keep connection state | Carries 8 bytes, keeps no state |

### 3.3 What UDP does NOT do 🔴

| Feature | UDP | What the app sees |
|---|---|---|
| ACKs / retransmission | ❌ | A lost datagram is simply gone |
| Ordering | ❌ | Datagrams may arrive out of order |
| Duplicate protection | ❌ | Rarely, the same datagram arrives twice |
| Flow / congestion control | ❌ | A fast sender can overflow a slow receiver |
| Error **detection** | ✅ checksum | A corrupted datagram is **discarded**, not repaired |

```
 TCP:  Seg1 ✔   Seg2 ✖ lost   Seg3 ✔ (held)  → timer → Seg2 resent → app gets 1,2,3 (late, but complete, in order)
 UDP:  Dgm1 ✔   Dgm2 ✖ lost   Dgm3 ✔         → app gets 1,3 at once; 2 is gone, nobody resends
```

**Message-oriented vs byte-stream 🟡:** UDP **keeps message boundaries** (one send = one datagram = one read). TCP is a **byte stream** (RFC 9293: *"reliable, in-order, byte-stream service"*): it may split or join the app's writes, so the app must mark where each message ends.

### 3.4 The UDP header: 8 bytes, 4 fields 🔴

```
 0                  15 16                 31   ← bits
+---------------------+---------------------+
|     Source port     |  Destination port   |   2 + 2 bytes
+---------------------+---------------------+
|       Length        |      Checksum       |   2 + 2 bytes
+---------------------+---------------------+
|                  data ...                 |
+-------------------------------------------+   Header = 8 bytes, always
```

| Field (16 bits each) | What it does |
|---|---|
| **Source port** | Sender's port, so a reply can come back (often ephemeral, Lesson 15). Can be 0 if no reply is needed (RFC 768). |
| **Destination port** | Receiving app's port, e.g. 53 for DNS. |
| **Length** | Whole datagram, **header + data**, in bytes. Minimum **8**. |
| **Checksum** | Detects errors (also covers a pseudo-header with the IP addresses 🎯). **Optional in IPv4** (all zeros = not used, RFC 768), **mandatory in IPv6** (RFC 8200). |

- **TCP header = 20 bytes minimum, up to 60** with options: sequence number, ACK number, flags, window… (Lesson 26). GUVI's answer: TCP "variable header sizes between 20-60 bytes", UDP a "fixed 8-byte header".
- No sequence number, no ACK number, no window in UDP → that is **why** it can't order, resend or flow-control.

### 3.5 Why use an "unreliable" protocol? Benefits 🔴

1. **Low latency:** no handshake, no waiting for resends.
2. **Low overhead:** 8-byte header, no ACK traffic.
3. **No connection state:** one DNS server socket can answer a huge number of clients.
4. **Broadcast and multicast:** one datagram to many receivers. TCP is always one-to-one. (DHCP discovery is a broadcast, RFC 2131.)
5. **App control:** the app decides what to do with loss (skip a frame, send the latest position, ask again), and new protocols like **QUIC** can build their own reliability on UDP.

**Cost:** no guarantee of delivery or order, no congestion control. The app must handle loss and pace itself.

### 3.6 Reliability on top of UDP: QUIC and HTTP/3 🟡

- **QUIC** (said "quick"), RFC 9000 (2021): *"QUIC packets are carried in UDP datagrams."* It provides reliable, flow-controlled **streams**, fast connection setup and **built-in TLS 1.3 encryption**.
- **HTTP/3** (RFC 9114) = HTTP over QUIC. With HTTP/2 over TCP, one lost packet stalls **all** requests on the connection (head-of-line blocking). In QUIC, a loss stalls only its own stream.
- **Why on UDP?** RFC 9000: *"to better facilitate deployment in existing systems and networks"*. Networks already carry UDP.
- **Apps doing it themselves:** a DNS client resends its query after a timeout; games and call apps decide which data is worth resending.

```
 Classic HTTPS          HTTP/3
 HTTP/1.1 or HTTP/2     HTTP/3
 TLS                    QUIC  (reliability + TLS 1.3)
 TCP                    UDP
 IP                     IP
```

## 4. Real-world example: one minute on your phone

| What you do | Protocol underneath |
|---|---|
| Phone joins Wi-Fi, gets an IP address | **DHCP over UDP** (broadcast, ports 67/68) |
| You type a website name | **DNS over UDP** (port 53) |
| The page loads | HTTPS over **TCP** (443), or HTTP/3 over **QUIC/UDP** if both sides support it |
| You pay with UPI | HTTPS over **TCP**: must be complete and correct |
| You join a video call | Media usually over **UDP**: low delay matters more |
| You download a PDF | **TCP**: every byte must arrive |

## 5. Practical relevance (for a software engineer)

- You choose TCP or UDP when you create a socket: `SOCK_STREAM` vs `SOCK_DGRAM` (Lesson 15).
- Firewalls and cloud security groups open ports **per protocol**: allowing "TCP 53" does not allow "UDP 53".
- If a video call app or game fails behind a strict firewall, **blocked UDP** is a common cause (and HTTP/3 falls back to TCP when UDP is blocked; RFC 9114 notes that blocking UDP can stop a QUIC connection).
- **Where UDP is used:**

| Use | Port | Why UDP fits |
|---|---|---|
| **DNS** queries | UDP 53 | Tiny request/response; client retries. RFC 7766: "Most DNS transactions take place over UDP." DNS **also uses TCP** (large answers, zone transfers), and TCP support is required. |
| **DHCP** | UDP 67 (server), 68 (client) | Must **broadcast** (RFC 2131). |
| **Live voice/video calls** (VoIP, conferencing) | varies | Late audio is useless. RFC 3550: apps "typically run RTP on top of UDP" for "interactive audio and video". |
| **Online multiplayer games** | varies | Newest position matters, old resent data doesn't. |
| **Live streaming** (low-delay) | varies | Same reason as calls (see the warning below). |
| **SNMP** | UDP 161, 162 | Small status messages; UDP is the preferred mapping (RFC 3417). |
| **TFTP, NTP, RIP** 🟢 | 69, 123, 520 | Small, simple exchanges (MCQ favourites). |
| **QUIC / HTTP/3** | usually UDP 443 | Reliable, encrypted transport on top of UDP. |

> ⚠️ **"Video streaming = UDP" is an oversimplification.** **Live, interactive** media (calls, conferencing, games) prefers UDP. **Recorded video on demand** (YouTube, Netflix) is normally fetched in chunks over **HTTP**: that is TCP, or QUIC (which runs over UDP). The player buffers ahead, so a TCP resend is hidden. Google's QUIC paper says QUIC serves Chrome and "a popular mobile video streaming app (YouTube)"; Netflix streams over HTTPS from its Open Connect servers. Safe line: *"Live calls and games prefer UDP; video on demand usually uses HTTP over TCP, or QUIC over UDP."*

## 6. Important differences

### 6.1 TCP vs UDP 🔴 (the most asked question in CN)

| Feature | TCP | UDP |
|---|---|---|
| Connection | **Connection-oriented**: 3-way handshake, then close | **Connectionless**: no setup, no teardown |
| Reliability | **Reliable**: ACKs, retransmission | **Best effort**: no ACK, no retransmission |
| Ordering | **In order** (sequence numbers) | **No ordering** |
| Error checking | Checksum; bad segments resent | Checksum (optional in IPv4); bad datagrams discarded |
| Flow / congestion control | **Yes** (Lesson 28) | **No** |
| Speed / delay | Slower | **Faster**, lower delay |
| Header size | **20–60 bytes** | **8 bytes** |
| Data unit | **Segment**; byte stream | **Datagram**; messages (boundaries kept) |
| Connection state | Kept on both sides | None |
| Broadcast / multicast | **No** (one-to-one) | **Yes** |
| Socket type | `SOCK_STREAM` | `SOCK_DGRAM` |
| IP protocol number 🎯 | 6 | 17 |
| Use when | Every byte must arrive, in order | Low delay matters more than a little loss |
| Examples | Web (HTTP/1.1, HTTP/2, HTTPS), email (SMTP, IMAP, POP3), FTP, SSH, downloads, payments | DNS, DHCP, live voice/video, online games, SNMP, TFTP, QUIC/HTTP/3 |

### 6.2 "Which would you choose for X?" 🔴

| App | Choice | Reason |
|---|---|---|
| Chat messages | **TCP** | Every message, once, in order |
| Payment / UPI / banking | **TCP** | Complete and correct (TLS/HTTPS on top) |
| File download / email / web page | **TCP** | One missing byte corrupts it |
| Video / voice call | **UDP** | Lost frame is skipped, not waited for |
| Multiplayer game | **UDP** | Newest position matters |
| DNS lookup | **UDP** (TCP for big answers) | Tiny request/response, client retries |
| Recorded movie | **Usually TCP** (HTTP), or QUIC | Buffering hides resends |

**Two-question method:** (1) Must every byte arrive, in order? → TCP. (2) Is old data useless and low delay more important? → UDP. Then state the trade-off in one line.

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "UDP, the User Datagram Protocol, is a connectionless transport layer protocol. It sends independent datagrams with just an 8-byte header, without a handshake, acknowledgements, retransmission or ordering. So it's fast and lightweight but doesn't guarantee delivery. It's used for DNS, DHCP, live video calls and online games."

### 🗣️ 30-second answer: "What is the difference between TCP and UDP?"
> "Both are transport layer protocols. TCP is connection-oriented and reliable: it does a three-way handshake, numbers the data, acknowledges it, resends anything lost, delivers it in order, and controls flow and congestion. UDP is connectionless: it just sends datagrams with no guarantee of delivery or order, so it has less delay and only an 8-byte header compared with TCP's 20 to 60. TCP is for web, email, file transfer and payments; UDP is for DNS, live calls and games. And if you need reliability over UDP, the app or a protocol like QUIC adds it, which is how HTTP/3 works."

### ❓ Most asked questions (ordered by how often we found them)

1. **What is the difference between TCP and UDP?** (14 pages, incl. the Capgemini, Deloitte, Cognizant, Wipro and TCS pages above) → see 6.1: connection, reliability, ordering, flow/congestion control, header 20–60 vs 8, speed, examples.
2. **Where is each used / when would you pick each?** (Cognizant, Wipro, Masai School, GUVI FAQ) → TCP when every byte must arrive in order (web, email, files, payments); UDP when low delay matters more (DNS, calls, games).
3. **What is UDP?** (Edureka Q21, GUVI Q9, SoftwareTestingHelp Q11) → connectionless transport protocol, independent datagrams, 8-byte header, no ACK/retransmission/ordering.
4. **Why is UDP preferred for streaming and online gaming despite being unreliable?** (GeeksforGeeks Q56) → late data is useless; waiting for resends freezes/lags; UDP skips lost packets, no handshake, low overhead. (Video on demand usually uses HTTP over TCP or QUIC.)
5. **Why is UDP faster than TCP?** → no setup, no waiting for ACKs, no resend/reorder delays, no congestion slowdown, smaller header. Not faster on the wire.
6. **What fields are in the UDP header? How big is it?** → 8 bytes: source port, destination port, length, checksum.
7. **Does DNS use TCP or UDP?** → mostly UDP 53; TCP 53 for large answers and zone transfers (RFC 7766).
8. **How does QUIC help? What does HTTP/3 run on?** (underratedcoder Q30) → HTTP/3 → QUIC → UDP; QUIC adds reliability, per-stream ordering, TLS 1.3, faster setup, no cross-stream head-of-line blocking.

### 🔁 Follow-up questions
- **If UDP is unreliable, why does it have a checksum?** → Error **detection**: bad datagrams are discarded. No recovery.
- **Can UDP be made reliable?** → Yes, by the layer above: app-level ACKs/resends, or QUIC.
- **Why does DHCP use UDP?** → The client has no IP and must broadcast; TCP can't broadcast.
- **Does UDP support broadcast/multicast? TCP?** → UDP yes; TCP no (always two endpoints).
- **Which is better?** → Neither; it's a trade-off. Pick by the app's needs.
- **Is YouTube/Netflix UDP?** → Not simply: HTTP over TCP, or QUIC over UDP (YouTube app uses QUIC per Google). Live calls use UDP.
- **What happens if a UDP datagram is lost?** → Nothing at the UDP level; the app ignores it, asks again or resends by its own logic.
- **Can TCP and UDP use the same port number?** → Yes, separate port spaces (DNS: TCP 53 and UDP 53).

### ⚠️ Common mistakes
- "UDP has no error checking." → It has a **checksum** (detection only).
- "UDP is faster because packets travel faster." → **Less delay/overhead**, same wire speed.
- "All video streaming uses UDP." → Live calls usually do; **video on demand** usually uses HTTP over TCP or QUIC.
- "DNS uses only UDP." → **Both**.
- "Unreliable = bad / rarely used." → DNS, DHCP, calls, games, HTTP/3 rely on it.
- Calling a UDP unit a "segment". → **Datagram**.
- "The UDP header has a sequence number." → Only **ports, length, checksum**.
- "UDP guarantees order" or "TCP can broadcast." → Both wrong.

## 8. GATE / Govt exam corner 🎯

- **UDP header** = 8 bytes. Length (16 bits) counts header + data. Over IPv4 (20-byte header, 16-bit total length): max UDP data = **65,535 − 20 − 8 = 65,507 bytes**.
- **TCP header**: Data Offset (4 bits) counts 32-bit words → 5 to 15 → **20 to 60 bytes**. TCP needs a header-length field because of options; UDP's header is fixed.
- **Checksum** covers a **pseudo-header** (source IP, destination IP, protocol, length) + header + data. IPv4: optional (0 = not computed); IPv6: mandatory.
- **IP protocol numbers**: TCP = 6, UDP = 17.
- **Classic MCQ** (Testbook): transport for real-time multimedia, file transfer, DNS, e-mail → **UDP, TCP, UDP, TCP**.
- **UDP ports**: DNS 53, DHCP 67/68, TFTP 69, NTP 123, SNMP 161/162, RIP 520. **TCP ports**: FTP 20/21, SSH 22, SMTP 25, HTTP 80, BGP 179, HTTPS 443.
- **Overhead**: 100 B of data over IPv4 → UDP 100/128 ≈ 78%; TCP (no options) 100/140 ≈ 71%.

## 9. Watch it visually

| Resource | What you'll see |
|---|---|
| [▶ This lesson's animations](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/) | UDP send-and-forget, the TCP vs UDP race, a lost datagram, the 8-byte header to scale, a live video call, the "which protocol?" sorter, and QUIC. With voice. |
| [Cloudflare Learning: What is HTTP/3?](https://www.cloudflare.com/learning/performance/what-is-http3/) | An explainer: HTTP/3 runs over QUIC on UDP instead of TCP, and why that avoids head-of-line blocking. Found by search. |
| [Professor Messer: Introduction to IP (Network+ N10-007, 1.1)](https://www.professormesser.com/?p=43997) | Short video lesson on IP, TCP (connection-oriented) and UDP (connectionless). Found by search. |
| [RFC 768: User Datagram Protocol](https://www.rfc-editor.org/rfc/rfc768) | The original UDP standard, only 3 pages, with the 8-byte header diagram. |
| [YouTube search: Practical Networking "TCP vs UDP explaining facts and debunking myths"](https://www.youtube.com/results?search_query=practical+networking+TCP+vs+UDP+explaining+facts+and+debunking+myths) | Header comparison (UDP 4 fields, 8 bytes; TCP 20–60 bytes) and common myths, per its Class Central listing. ⚠️ **Search link**: exact video URL not verified. |
| [YouTube search: "TCP vs UDP explained animation"](https://www.youtube.com/results?search_query=TCP+vs+UDP+explained+animation) | Short animated comparisons. ⚠️ **Search link**. |

## 10. Quick revision

1. **UDP** = User Datagram Protocol: transport layer, **connectionless**, no handshake, no ACK, no retransmission, no ordering, no flow/congestion control. "Send and forget."
2. **Header 8 bytes**: source port, destination port, length, checksum (optional in IPv4, mandatory in IPv6). TCP: 20–60 bytes.
3. **Benefits**: low delay, low overhead, no connection state, **broadcast/multicast**. UDP keeps message boundaries; TCP is a byte stream.
4. **Uses**: DNS (53), DHCP (67/68), live calls, games, SNMP, QUIC/HTTP/3. Video on demand usually = HTTP over TCP or QUIC.
5. **Choose**: every byte in order → TCP (web, email, files, payments). Now matters more than perfect → UDP. Need both? Reliability on top of UDP (QUIC).

## 11. Practice

👉 Go to [practice.md](practice.md). Write your answers first. Answers are not given there.

📋 Full question bank (58 questions, with model answers that open after you write yours): [questions.html](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/questions.html)
