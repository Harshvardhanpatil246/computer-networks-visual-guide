<!-- Folder: Lesson 26 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The 3-way handshake: SYN, SYN-ACK, ACK with sequence numbers | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake) |
| 2. Why three steps? An old duplicate SYN is caught and rejected | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#why3) |
| 3. Sequence and ack numbers count bytes; one ack confirms many segments | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack) |
| 4. Reliable delivery: lost segment, duplicate acks, timeout, resend | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable) |
| 5. The TCP header: the fields that matter | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header) |
| 6. Closing: FIN, ACK, FIN, ACK, then TIME-WAIT | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close) |
| 7. SYN flood (awareness) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#synflood) |
| 📋 **Question bank: 62 questions** (interview, sequence/ack drills, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#practice) |

📄 Text versions: [questions.md](questions.md) (all 62 questions, no answers) · [practice.md](practice.md)

---

# Lesson 26: TCP and the 3-way Handshake (and Connection Termination) 🔴 MUST LEARN

## 0. In one line
**TCP** (Transmission Control Protocol) is the transport-layer protocol that gives apps a **reliable, ordered, connection-oriented** byte stream. It opens a connection with a **3-way handshake** (SYN → SYN-ACK → ACK), numbers every byte with **sequence numbers**, confirms them with **acknowledgements**, **resends** anything lost, and closes with a **FIN/ACK exchange** in each direction.

> Recap: Lesson 5 showed a quick preview of the handshake. Lesson 8 showed that TCP adds a header to the app's data. Lesson 15 showed that ports and sockets tell TCP **which app** the data is for, and that `connect()` is where the handshake happens. Lesson 20 showed acks, timeouts and sliding windows. Lesson 25 placed TCP in the transport layer. This lesson opens TCP itself: **how it starts, how it stays reliable, and how it ends**. It is part of **Module 5 · Transport Layer**.

> 📌 **Asked as:** "What is the TCP 3-way handshake?" (underratedcoder Q3) · "Explain the TCP three-Way Handshake." (Tecmint Q8) · "How does the TCP three-way handshake work?" (PrepInsta FAQ) · "What Is TCP Three-Way Handshake?" (Guru99 Q122) · "Explain the TCP three-way handshake." (Masai School Q16) · "Explain the TCP three-way handshake and why TCP uses three handshakes instead of two." (GeeksforGeeks Q9) · "What is TCP?" (Edureka Q20) / "What do you understand by TCP?" (Simplilearn Q4) · "How does TCP make delivery reliable?" (Masai School Q17) · "What are TCP sequence numbers and acknowledgment numbers?" (GeeksforGeeks Q11) · "Explain TCP connection termination, the TIME_WAIT state, and what happens if the final ACK is lost." (GeeksforGeeks Q10) · "What are TCP Flags and their types?" (PyNet Labs Q11) · "What is a SYN flood?" (underratedcoder, follow-up in Q3). underratedcoder lists "TCP vs UDP, 3-way handshake" as the interview focus of the mass service recruiters (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini). **TCP vs UDP** is asked even more often and has its own lesson (Lesson 27).

---

## 1. What is it? 🔴

- **TCP (Transmission Control Protocol)** = a **transport layer** (layer 4) protocol that gives two applications a **reliable, ordered, connection-oriented** way to exchange data.
- It runs only on the **two end computers**. Routers in the middle do not run TCP.
- **Segment** = TCP's unit of data: a TCP header + a piece of the app's bytes. It travels inside an IP packet (Lesson 8).
- The current TCP specification is **RFC 9293** (2022), which replaced the original RFC 793 (1981).

| Feature | In plain words | How TCP does it |
|---|---|---|
| **Connection-oriented** | Agree to talk **before** sending data, like dialling a call | 3-way handshake (3.1) |
| **Reliable** | Lost or damaged data is detected and **sent again** | Acks, timers, retransmission, checksum (3.4) |
| **Ordered** | The app gets bytes in the **same order** they were sent | Sequence numbers (3.3) |
| **Byte stream** | The app writes bytes; TCP numbers every **byte**, not every message | Sequence numbers count bytes |
| **Full-duplex** | Both sides can send **at the same time** | Each direction has its own numbers and closes on its own (3.6) |
| **Flow control** | A fast sender does not overflow a slow receiver | Window field (Lesson 20, details in Lesson 28) |
| **Congestion control** | Slow down when the network is overloaded | Congestion window (Lesson 28) |

---

## 2. Why do we need it? 🔴
- IP only **tries its best** to deliver packets. Packets can be **lost**, **duplicated**, **delayed** or arrive **out of order**.
- A web page, an email, a file or a bank payment cannot have missing or jumbled bytes.
- Someone must fix this **at the two end computers**, without the app doing the hard work. That is TCP.

---

## 3. How does it work?

### 3.1 The 3-way handshake 🔴 (most asked)

**Two words first:** a **flag** is a single on/off bit in the TCP header. The **initial sequence number (ISN)** is the random starting number each side picks for counting its bytes.

```
 Client (CLOSED)                                  Server (LISTEN on port 443)
   │ ── 1. SYN      seq = 100 ──────────────────────►│  client → SYN-SENT, server → SYN-RECEIVED
   │◄── 2. SYN-ACK  seq = 300, ack = 101 ────────────│
   │ ── 3. ACK      seq = 101, ack = 301 ───────────►│  both → ESTABLISHED
   │ ── data        seq = 101 ...       ────────────►│
 (numbers from RFC 9293, Figure 6)
```

1. **SYN** (synchronise): the client sends a segment with the **SYN flag** on and its ISN (here **100**). "I want to connect; I will count my bytes from 100."
2. **SYN-ACK**: the server sends **one** segment with **SYN and ACK** on. SYN part: its own ISN (**300**). ACK part: **ack = 101** (client ISN + 1): "I got your SYN; next I expect byte 101."
3. **ACK**: the client sends **ack = 301** (server ISN + 1). Both sides are **ESTABLISHED**; data can flow.

- **Why +1?** A SYN **uses up one sequence number**, even with no data. So the first data byte is ISN + 1.
- **Cost:** one round trip (RTT) before the first request. That is one reason HTTP reuses connections (Lesson 31).
- 🟢 The SYN and SYN-ACK can carry options, e.g. the **MSS** (maximum segment size).
- 🟢 If nothing is listening on the port, the server answers with **RST** and the client sees "connection refused".

### 3.2 Why three steps, not two? 🔴 (common follow-up)

1. **Both starting numbers must be sent AND confirmed.** The client's ISN is confirmed in step 2; the server's ISN only in step 3. With two steps, the server would never know the client got its number.
2. **Old duplicate SYNs.** The network can delay and duplicate packets (Lesson 18). A 2-step server would open a connection for a delayed old SYN. With 3 steps, the server only replies SYN-ACK; the client sees the ack number doesn't match its current SYN and sends **RST**.

```
 RFC 9293, Figure 8 (Recovery from Old Duplicate SYN), simplified:
   old SYN seq 90 (delayed)  ──►  server
   server ──► SYN-ACK seq 300, ack 91      (client: "I sent 100, not 90!")
   client ──► RST seq 91                    (server back to LISTEN)
   client ──► SYN seq 100   → SYN-ACK seq 400, ack 101 → ACK ack 401  ✔
```

> RFC 9293: "The principal reason for the three-way handshake is to prevent old duplicate connection initiations from causing confusion."

**Why random ISNs?** If every connection started at 0, delayed segments from an old connection on the same ports could look valid in a new one. RFC 9293 requires clock-based ISNs plus a secret, hard-to-guess function (RFC 6528), which also stops attackers from guessing numbers to inject fake segments.

### 3.3 Sequence numbers and acknowledgement numbers 🔴

- **Sequence number** (32 bits) = number of the **first byte** of data in this segment. TCP numbers **bytes**.
- **Acknowledgement number** (32 bits) = the **next byte expected** (RFC 9293: "the value of the next sequence number the sender of the segment is expecting to receive"). Valid only when the ACK flag is on.
- **Cumulative ack:** "ack 401" = "I have every byte up to 400". One ack can confirm many segments.
- **Each direction has its own numbers** (full-duplex).

```
 Rule 1:  ack  = seq + number of data bytes          (101 + 100 bytes → ack 201)
 Rule 2:  next seq = seq + number of data bytes      (next segment starts at 201)
 Rule 3:  SYN and FIN each use up ONE number          (SYN seq 100 → ack 101; FIN seq 501 → ack 502)
 Rule 4:  a pure ACK (no data, no SYN/FIN) uses no number
```

**Worked example:** client ISN 100. Segments of 100 bytes: seq **101, 201, 301**. After the first: **ack 201**. After the next two: one **ack 401** covers both.
- **Duplicates:** a segment whose bytes the receiver already has is thrown away (and acked again).
- **Order:** out-of-order segments are placed by sequence number before the app reads them.

### 3.4 How TCP makes delivery reliable 🔴

| Tool | What it does |
|---|---|
| Sequence numbers | Put bytes in order; spot duplicates and gaps |
| Cumulative acks | Tell the sender what arrived |
| Retransmission timer | Keep a copy of each unacked segment; resend on **timeout (RTO)** |
| Duplicate acks / fast retransmit 🟢 | Missing segment → receiver repeats the same ack; after **3 duplicate acks** the sender resends at once (RFC 5681) |
| Checksum | Detects damaged segments (Lesson 19); they are dropped and resent |
| Flow / congestion control | Avoid overload (Lessons 20, 28) |

```
 seq 101 ───────────────►   ack 201 ◄──
 seq 201 ──── ✖ lost
 seq 301 ───────────────►   (kept in buffer)   ack 201 ◄── again (duplicate ack)
 ⏰ timeout for 201 → resend seq 201 ──────────►   ack 401 ◄── (covers 201–400)
```

- The RTO adapts to the measured round-trip time (RFC 6298). Linux starts with 1 second.
- **Reliable ≠ always delivered:** if the path stays broken, TCP gives up after several retries and reports an error.

### 3.5 The TCP header (key fields) 🟡

```
 0                   15 16                  31   (bits)
├──────────────────────┼──────────────────────┤
│     Source port      │   Destination port   │  ← which apps (Lesson 15)
├──────────────────────┴──────────────────────┤
│              Sequence number                │  ← first byte in this segment
├─────────────────────────────────────────────┤
│           Acknowledgment number             │  ← next byte expected
├──────┬──────┬────────┬──────────────────────┤
│ Hlen │ Rsvd │ Flags  │        Window        │  ← flags: CWR ECE URG ACK PSH RST SYN FIN
├──────┴──────┴────────┼──────────────────────┤
│       Checksum       │    Urgent pointer    │
├──────────────────────┴──────────────────────┤
│        Options (0–40 bytes), then data      │
└─────────────────────────────────────────────┘
```

| Field | Size | Job |
|---|---|---|
| Source / destination port | 16 bits each | Which apps (no IP addresses here; those are in the IP header) |
| Sequence number | 32 bits | First data byte (or the ISN in a SYN) |
| Acknowledgment number | 32 bits | Next byte expected |
| Header length (data offset) | 4 bits | In 32-bit words: 5 → 20 bytes, 15 → 60 bytes |
| Window | 16 bits | Free receive space: flow control (Lesson 20) |
| Checksum | 16 bits | Error check over header + data + pseudo-header |

| Flag | Meaning (RFC 9293) |
|---|---|
| **SYN** | "Synchronize sequence numbers" (start) |
| **ACK** | "Acknowledgment field is significant" |
| **FIN** | "No more data from sender" (graceful close) |
| **RST** | "Reset the connection" (abort) |
| PSH 🟢 | "Push function": deliver to the app now |
| URG 🟢 | "Urgent pointer field is significant" |
| ECE, CWR 🟢 | Congestion signalling (Lesson 28) |

**Header size: 20–60 bytes** (20 with no options; 15 words × 4 = 60 max). UDP header: always **8 bytes** (GUVI; Lesson 8).

### 3.6 Closing: 4-way FIN/ACK, TIME-WAIT, RST 🔴

```
 Client (ESTABLISHED)                         Server (ESTABLISHED)
   │ ── FIN  seq = 501 ─────────────────────────►│  client → FIN-WAIT-1, server → CLOSE-WAIT
   │◄── ACK  ack = 502 ──────────────────────────│  client → FIN-WAIT-2   (half-close)
   │◄── (server may still send its last data) ───│
   │◄── FIN  seq = 801 ──────────────────────────│  server → LAST-ACK
   │ ── ACK  ack = 802 ─────────────────────────►│  server → CLOSED
 TIME-WAIT (2 × MSL) → CLOSED
```

- **FIN** = "I have no more data to send". It uses up **one** sequence number.
- **Why four, when opening needs three?** TCP is **full-duplex**: each direction closes separately. The server's ACK and FIN are often separate because its app may still have data (**half-close**). If not, they can be combined → 3 segments. Microsoft: "the termination of this reliable connection needs to transmit four packets."
- The side that closes first = **active closer**.

**TIME-WAIT 🔴:** the active closer waits **2 × MSL** after its final ACK. **MSL** (maximum segment lifetime) = how long a segment may survive in the network. RFC 9293 takes MSL = 2 minutes; Linux uses a fixed 60 seconds (`TCP_TIMEWAIT_LEN`).
1. If the **last ACK is lost**, the other side resends its FIN and it can be ACKed again.
2. **Old delayed segments die out**, so they can't confuse a new connection on the same ports.

**RST 🟡:** aborts at once, no FIN/ACK exchange; undelivered data may be lost. Sent when a segment arrives for a port where nothing listens ("connection refused"), when an app/OS aborts, or when a segment doesn't belong to any connection (like the old duplicate SYN in 3.2). **FIN = polite goodbye; RST = hang up.**

### 3.7 TCP states (simplified) 🟡 🎯

| Phase | Client (active) | Server (passive) |
|---|---|---|
| Before | CLOSED | **LISTEN** |
| Opening | **SYN-SENT** | **SYN-RECEIVED** |
| Open | **ESTABLISHED** | **ESTABLISHED** |
| Closing | **FIN-WAIT-1** → **FIN-WAIT-2** | **CLOSE-WAIT** → **LAST-ACK** |
| After | **TIME-WAIT** (2 × MSL) → CLOSED | CLOSED |

RFC 9293 also has **CLOSING** (both send FIN at the same time). `netstat` shows them as `ESTABLISHED`, `TIME_WAIT`, `CLOSE_WAIT`… Many TIME_WAIT = normal; many CLOSE_WAIT = the app never called `close()` (a bug) 🟢.

### 3.8 See a real handshake 🟡

A real capture, shortened, from Microsoft Learn "The three-way handshake via TCP/IP" (KB 172983):

```
 Frame  Direction          Flags      seq        ack
   1    client → server    ....S.     8221822    0           ← SYN
   2    server → client    .A..S.     1109645    8221823     ← SYN-ACK (8221822 + 1)
   3    client → server    .A....     8221823    1109646     ← ACK (1109645 + 1)
   4    client → server    .A...F     8221823    1109646     ← FIN from client
   5    server → client    .A....     1109646    8221824     ← ACK of that FIN (+1)
   6    server → client    .A...F     1109646    8221824     ← FIN from server
   7    client → server    .A....     8221824    1109647     ← final ACK (+1)
 (S = SYN, A = ACK, F = FIN)
```

ISNs are big random-looking numbers; every ack is the other side's number + 1 because SYN and FIN each use one number. Wireshark shows "relative" numbers from 0 by default. See states with `netstat -an` or `ss -tan`.

### 3.9 SYN flood 🟢

- After a SYN-ACK, the server keeps a **half-open** (SYN-RECEIVED) record until the final ACK; room is limited (the backlog).
- **SYN flood** = DoS attack: many SYNs, often from **spoofed** addresses, never completed → table full → real users' SYNs dropped. RFC 4987: it makes a host "retain enough state for bogus half-connections that there are no resources left".
- **Defences** (RFC 4987): **SYN cookies** (no state until the ACK; info encoded in the server's ISN), SYN caches, filtering, firewalls/proxies, rate limits. More in Lesson 39.

---

## 4. Real-world example
**Opening a website (HTTPS):**
1. Your browser finds the server's IP with DNS (Lesson 29).
2. It calls `connect()` to port 443 → the **3-way handshake** (SYN, SYN-ACK, ACK).
3. TLS and HTTP data flow over the connection; every byte is numbered and acked; anything lost is resent.
4. When done, one side sends **FIN**, the other ACKs and sends its own FIN, and the first side waits in **TIME-WAIT**.

**Phone call analogy:** dial → "hello?" → "hello!" (handshake) → talk, "sorry, say again?" (retransmission) → "bye" → "bye" (FIN/ACK each way).

---

## 5. Practical relevance (for a software engineer)
- **Every HTTP API call, DB query, SSH session** rides on TCP. "Connection refused" = RST (nothing listening); "connection timed out" = no reply to SYN (firewall, host down).
- **Handshake cost:** one RTT per new connection → use **connection pooling / keep-alive** (DB pools, HTTP clients).
- **TIME_WAIT / CLOSE_WAIT in `netstat`/`ss`:** TIME_WAIT piles up on machines that close many connections first (normal); CLOSE_WAIT piling up = your code is not closing sockets.
- **Byte stream:** TCP does not keep message boundaries; your protocol must (length prefixes, delimiters, HTTP Content-Length).
- **Security:** SYN floods, and why ISNs must be unpredictable.

| Use | Protocol and port (Lesson 15) |
|---|---|
| Web and APIs | HTTP 80, HTTPS 443 |
| Email | SMTP 25 / 587, IMAP 143, POP3 110 |
| Remote login | SSH 22 |
| File transfer | FTP 20/21, SFTP |
| Databases | MySQL 3306, PostgreSQL 5432 |

🟢 HTTP/3 uses **QUIC over UDP**, partly to avoid TCP's head-of-line blocking (Lessons 27, 31).

---

## 6. Important differences

### 6.1 Opening vs closing a connection 🔴

| | Opening (3-way handshake) | Closing (4-way) |
|---|---|---|
| Segments | 3: SYN, SYN-ACK, ACK | 4: FIN, ACK, FIN, ACK (3 if ACK+FIN combined) |
| Why that number | Server combines its ACK and SYN | Each direction closes separately; the server may still send data |
| Flags used | SYN, ACK | FIN, ACK |
| Special wait | none | Active closer waits in TIME-WAIT (2 × MSL) |

### 6.2 FIN vs RST 🟡

| FIN | RST |
|---|---|
| Graceful close: "no more data from me" | Abort immediately |
| All data delivered first; 4-way exchange | No exchange; undelivered data may be lost |
| Normal end of a connection | Closed port, crash, invalid/old segment |

### 6.3 Sequence number vs acknowledgement number 🔴

| Sequence number | Acknowledgement number |
|---|---|
| Number of the **first byte** in **this** segment | **Next byte expected** from the other side |
| About the sender's own data | About the data received from the other side |
| Always present | Valid only when the ACK flag is set |

> **TCP vs UDP** (the full comparison table) is **Lesson 27**. Flow control vs congestion control is **Lesson 28**.

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"TCP, the Transmission Control Protocol, is a connection-oriented, reliable transport-layer protocol. It sets up a connection with a three-way handshake, numbers every byte with sequence numbers, uses acknowledgements and retransmission to recover lost data, delivers bytes in order, and does flow and congestion control. Web, email, SSH and file transfer use TCP."

### 🗣️ 30-second answer: "Explain the TCP three-way handshake."
"The three-way handshake is how TCP opens a connection. First, the client sends a SYN segment with its random initial sequence number, say 100. Second, the server replies with a SYN-ACK: it sends its own initial sequence number, say 300, and acknowledges the client's with ack 101. Third, the client sends an ACK with ack 301. Now both sides know and have confirmed each other's starting numbers, both directions are proven to work, and data transfer can begin. Three steps are needed because two would leave the server's number unconfirmed and would let old duplicate SYNs open false connections. Closing uses FIN and ACK in each direction, so four messages, and the side that closes first waits in TIME-WAIT."

### ❓ Most asked questions (ordered by how many lists we found them in)
1. **Explain the TCP three-way handshake.** (8 lists) SYN (ISN 100) → SYN-ACK (ISN 300, ack 101) → ACK (ack 301); then ESTABLISHED. Purpose: agree on and confirm starting numbers; prove both directions work.
2. **What is TCP?** (6 lists) Connection-oriented, reliable, byte-stream transport protocol: handshake, seq/ack numbers, retransmission, ordering, checksum, full-duplex, flow and congestion control.
3. **How does TCP make delivery reliable? Seq/ack numbers? Retransmission?** (3 lists) Number bytes; cumulative acks (next byte expected); timer + resend; 3 duplicate acks → fast retransmit; checksum; reorder and drop duplicates.
4. **Explain termination and TIME-WAIT; what if the final ACK is lost?** (2 lists) FIN → ACK, FIN → ACK; active closer waits 2 × MSL to re-ACK a resent FIN and let old segments die out.
5. **What are TCP flags?** (2 lists) SYN, ACK, FIN, RST, PSH, URG (+ ECE, CWR). Setup: SYN → SYN+ACK → ACK.
6. **Why three steps, not two?** (1 list; the standard follow-up) Confirm both ISNs; reject old duplicate SYNs with RST.
7. **What is a TCP segment / header?** (1 list) Header + data; ports, seq, ack, length, flags, window, checksum, urgent pointer, options; 20–60 bytes.
8. **What is a SYN flood?** 🟢 (1 list) Spoofed SYNs fill the half-open table → DoS; SYN cookies.

> The single most asked transport question, **"What is the difference between TCP and UDP?"** (14+ lists), is answered in **Lesson 27**.

### 🔁 Follow-up questions
- **Why is the ISN random?** Old segments must not look valid in a new connection; attackers must not guess numbers.
- **Why is the ack ISN + 1 after a SYN?** The SYN uses one sequence number (so does FIN).
- **Lost SYN-ACK / lost final handshake ACK?** Timers resend the SYN / SYN-ACK; a data segment carrying the right ACK also completes the handshake.
- **Why does closing take four messages?** Each direction closes separately; ACK and FIN can be combined if the server has nothing left to send.
- **FIN vs RST?** Graceful vs abortive close.
- **Who enters TIME-WAIT and for how long?** The active closer; 2 × MSL (RFC: MSL 2 min; Linux: 60 s).
- **Does TCP keep message boundaries?** No, it is a byte stream.
- **Flow vs congestion control?** Receiver (window/rwnd) vs network (cwnd): Lesson 28.

### ⚠️ Common mistakes
- Saying the **server** sends the first SYN (the client does).
- Getting the order wrong, or forgetting that SYN-ACK is **one** segment.
- Saying the ack is the **last** byte received (it is the **next** expected).
- Saying TCP numbers **segments** (it numbers **bytes**).
- Saying both sides start at 0 (ISNs are random; Wireshark only *displays* relative numbers).
- Saying the server always waits in TIME-WAIT (the **active closer** does).
- Saying the header is always 20 bytes (**20–60**).
- Mixing up FIN and RST.

---

## 8. GATE / Govt exam corner 🎯
- **GATE CS 2021 (Shift 2):** P sends SYN = 1, SEQ = X, ACK bit = 0; Q accepts → Q sends **SYN = 1, SEQ = Y, ACK bit = 1, ACK no. = X + 1, FIN = 0**.
- **Arithmetic:** SYN and FIN consume one sequence number; data one per byte; pure ACK none.
- **States:** server LISTEN → SYN-RECEIVED → ESTABLISHED; client CLOSED → SYN-SENT → ESTABLISHED (SYN-SENT is client-side). Closing: FIN-WAIT-1 → FIN-WAIT-2 → TIME-WAIT (active); CLOSE-WAIT → LAST-ACK (passive).
- **TIME-WAIT = 2 × MSL**; RFC 9293 MSL = 2 minutes.
- **Header:** 20–60 bytes; HLEN in 32-bit words (5 → 20 B, 8 → 32 B, 15 → 60 B); ports 16 bits; seq/ack 32 bits; window 16 bits; checksum 16 bits over header + data + pseudo-header.
- **Wrap-around:** 32-bit sequence space = 2³² byte numbers; wrap-around time = 2³² bytes ÷ bandwidth (bytes/s).
- **Classic MCQs:** TCP is connection-oriented, reliable, full-duplex, byte stream; SYN starts a connection; SMTP, HTTP, FTP use TCP (DHCP, TFTP use UDP; IndiaBIX TCP/IP Q1).

---

## 9. Watch it visually
- **[Microsoft Learn: The three-way handshake via TCP/IP](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/three-way-handshake-via-tcpip)**: a real capture of a handshake and a 4-segment close, field by field. Section 3.8 is taken from it.
- **[RFC 9293: Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293.html)**: the official spec. See Figure 6 (handshake), Figure 8 (old duplicate SYN), Figure 12 (normal close) and the state diagram.
- **[Practical Networking: "TCP: 12 Simple Ideas to Explain the Transmission Control Protocol" (Class Central listing of the YouTube video)](https://classcentral.com/classroom/youtube-tcp-12-simple-ideas-to-explain-the-transmission-control-protocol-331955)**: ~44-minute video with diagrams; chapters include the three-way handshake, random ISNs and RST. The YouTube page itself was not opened during our check.
- **[Kurose & Ross interactive: TCP sequence and ACK numbers with segment loss](https://gaia.cs.umass.edu/kurose_ross/interactive/tcp_segloss.php)**: auto-generated ack-number drills. Found by search; the site timed out during our check.
- **[YouTube search: "tcp three way handshake and connection termination"](https://www.youtube.com/results?search_query=tcp+three+way+handshake+and+connection+termination)**: ⚠️ search link, no specific video verified.

---

## 10. Quick revision
1. **TCP** = connection-oriented, reliable, ordered, byte-stream, full-duplex transport protocol with flow and congestion control.
2. **Handshake:** SYN (seq x) → SYN-ACK (seq y, ack x+1) → ACK (ack y+1). Three steps so both ISNs are confirmed and old duplicate SYNs are rejected. ISNs are random.
3. **Seq** = first byte in the segment; **ack** = next byte expected (cumulative). SYN and FIN use one number each.
4. **Reliability:** acks + timer (RTO) + retransmission + checksum; 3 duplicate acks → fast retransmit.
5. **Close:** FIN → ACK, FIN → ACK; active closer waits **TIME-WAIT = 2 × MSL**. **RST** = abort. Header 20–60 bytes.

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
