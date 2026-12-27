<!-- Folder: Lesson 25 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. IP brings the packet to the right computer. Which app gets it? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#why) |
| 2. Layer 4 runs only in the two end computers: the end-to-end layer | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where) |
| 3. Multiplexing and demultiplexing: many apps share one link, ports sort them out | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux) |
| 4. Segmentation and reassembly: cut into numbered pieces, put back in order | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#segment) |
| 5. IP is best effort: what can go wrong, and which transport service fixes it | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems) |
| 6. Two main choices at layer 4: TCP (connection-oriented) and UDP (connectionless) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services) |
| 📋 **Question bank: 55 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#practice) |

📄 Text versions: [questions.md](questions.md) (all 55 questions, no answers) · [practice.md](practice.md)

---

# Lesson 25: Role of the Transport Layer 🔴 MUST LEARN

## 0. In one line
The network layer (IP) brings a packet to the **right computer**; the **transport layer** (layer 4) brings the data to the **right application** on that computer, using **port numbers**. It works **end to end** (only in the two end computers) and can add what IP does not give: **segmentation and reassembly**, **reliable delivery**, error detection, **flow control** and **congestion control**. Its two main protocols are **TCP** and **UDP**.

> Recap: Lesson 6 gave a short look at layer 4. Lesson 15 explained **ports and sockets**. Lessons 22 and 24 finished the network layer: routers move packets **host to host** using IP addresses. This lesson opens **Module 5 · Transport Layer** and answers one question: **if IP already delivers the packet, why do we need another layer?**

> 📌 **Asked as:** "What is the function of the Transport Layer?" (PrepInsta, *Infosys frequently asked questions* Q6) · "What are the responsibilities of Transport Layer?" (IndiaBIX technical Q35) · "What are the layers in the OSI Reference Model? Describe each layer briefly." (SoftwareTestingHelp Q6, and in almost every list: Guru99 Q2, Edureka Q9–10, GUVI Q5, Unstop Q3, Masai Q2, PrepInsta Q6, Tecmint Q2, Deloitte page) · MCQs: "Which layer is responsible for process-to-process delivery?" (MCQmate, Scaler quiz) · "Which OSI layer is also called the end-to-end layer?" (Scaler quiz) · "Which layer divides each message into packets at the source and re-assembles them at the destination?" (UGC NET Oct 2022, via Testbook) · GATE CS 2003 Q28.

**Honest note:** fresher lists rarely ask "what is the transport layer?" on its own. They ask it inside **"explain the OSI layers"** or as **"TCP vs UDP"** (Lesson 27). This lesson gives you the big picture so both answers sound confident.

---

## 1. What is it? 🔴

- **Transport layer** = **layer 4** of the OSI model (the "transport layer" of the TCP/IP model too). It sits between the application (above) and the network layer, IP (below).
- **Process** = a program that is running: your browser, WhatsApp, Spotify, a web server.
- Its core job: **process-to-process delivery**. It gets data from a process on one computer to the right process on another computer, using **port numbers** (Lesson 15).
- **End to end:** it runs only in the **two end hosts**, not in routers. So it is called the **end-to-end layer**.
- **Data unit:** **segment** (TCP) or **datagram** (UDP; RFC 768 calls it a "user datagram").
- **Protocols:** **TCP** and **UDP** (must know). 🟢 Also QUIC and SCTP.

```
   Your laptop                                        Server
 ┌─────────────┐                                 ┌─────────────┐
 │ Application │                                 │ Application │
 │ TRANSPORT 4 │ ◄─ ─ ─ ─ end to end (ports) ─ ─ ►│ TRANSPORT 4 │
 │ Network   3 │ ◄──► Router ◄──► Router ◄──────► │ Network   3 │
 │ Data link 2 │      (layers 1–3 only)           │ Data link 2 │
 │ Physical  1 │                                  │ Physical  1 │
 └─────────────┘                                 └─────────────┘
```

---

## 2. Why do we need it? 🔴

IP gets a packet to the right **computer**. Two gaps are left:

| Gap left by IP (network layer) | What the transport layer adds |
|---|---|
| **IP only finds the computer.** The IP header has IP addresses, nothing that says which app. | **Port numbers**, so data reaches the right process (**process-to-process** delivery). |
| **IP is "best effort".** Packets can be **lost**, **duplicated**, arrive **out of order** or **damaged**. RFC 791 (the IP standard): "The internet protocol does not provide a reliable communication facility." | **Optional services**: reliable delivery, ordering, error detection, flow control, congestion control. |

**Building and flat:** the IP address is the building; the port is the flat number. The postman (IP) reaches the building; the transport layer takes the letter to the right flat.

---

## 3. How does it work? 🔴

### 3.1 Three kinds of delivery
| Delivery | Layer | Address | From → to |
|---|---|---|---|
| **Hop-to-hop** (node-to-node) | Data link (2) | MAC | One device to the next on one link |
| **Host-to-host** | Network (3) | IP address | Source computer to destination computer |
| **Process-to-process** (end-to-end) | Transport (4) | Port | An app to the right app |

Memory trick: **MAC → next device · IP → right computer · port → right app.**

### 3.2 Multiplexing and demultiplexing 🔴
Your phone has **one** network connection and **one** IP address, but many apps use it at once.

- **Multiplexing** (sender, many → one): collect data from many sockets (apps), add a header with **source port + destination port**, send everything over the same connection.
- **Demultiplexing** (receiver, one → many): read each arriving segment's header, mainly the **destination port**, and deliver it to the matching socket.

```
  Browser  :52000 ─┐                       ┌─► YouTube server :443
  WhatsApp :50100 ─┼─► TRANSPORT ═ one link ═┼─► WhatsApp server :443
  Spotify  :51200 ─┘   (adds/reads ports)   └─► Spotify server :443
  replies: dst port 52000 → Browser, 50100 → WhatsApp, 51200 → Spotify
```
(Port numbers here are examples of ephemeral ports.)

| | UDP demultiplexing | TCP demultiplexing |
|---|---|---|
| Socket found by | Destination IP + **destination port** | The **4-tuple**: source IP, source port, destination IP, destination port (Lesson 15) |
| Result | Datagrams from different senders to one port → **same** socket | Every client connection gets its **own** socket, even on port 443 |

RFC 9293 (TCP): TCP "uses port numbers to identify application services and to multiplex distinct flows between hosts".

🟢 Not the same as physical-layer multiplexing (FDM/TDM/WDM: many signals on one cable).

### 3.3 Segmentation and reassembly 🔴
- **Segmentation** (sender): cut big data into pieces that fit in one packet; add a header (ports + **sequence number**) to each → **segments**.
- **Reassembly** (receiver): use sequence numbers to put pieces back in order, join them, hand the **complete** data to the app.
- **Why pieces?** Every link has a maximum packet size (MTU), and only a lost piece needs to be resent.

```
 photo.jpg ─► [1][2][3][4] ──network──► arrive 1,3,2,4 ─► sort ─► 1,2,3,4 ─► photo.jpg ✔
```

⚠️ **Be precise:** TCP does this (byte stream, every byte numbered). **UDP does not**: each app message = **one** datagram, no sequence number, delivered in whatever order it arrives. (A datagram too big for a link may be fragmented by IP, layer 3.)

### 3.4 What IP can't promise, and the fixes 🔴
| Problem with IP alone | Transport service | How (one line) | Taught in |
|---|---|---|---|
| Packet **lost** | **Reliable delivery** | ACKs + resend after timeout | Lesson 20 (ARQ), 26 |
| Packet **duplicated** | Duplicate detection | Sequence numbers → drop copy | Lesson 26 |
| **Out of order** | **In-order delivery** | Sequence numbers → reorder | 3.3, Lesson 26 |
| Bits **damaged** | **Error detection** | Checksum → discard bad segment | Lesson 19 |
| Sender **too fast** for receiver | **Flow control** | Receiver's window | Lesson 20 |
| Network **overloaded** | **Congestion control** | Sender slows down on loss/delay | Lesson 28 |

- **Best effort** = tries, promises nothing. RFC 791: IP has "no mechanisms to augment end-to-end data reliability, flow control, sequencing".
- **Flow control** protects the **receiver**; **congestion control** protects the **network**.
- These are **optional**. TCP gives all; UDP gives only ports + checksum.

### 3.5 All the functions (the "functions of the transport layer" answer) 🔴
1. **Process-to-process delivery** with ports (IndiaBIX: "service-point addressing")
2. **Multiplexing / demultiplexing**
3. **Segmentation and reassembly**
4. **Connection control**: connection-oriented or connectionless
5. **Error control**: checksum, ACKs, retransmission, duplicates, order
6. **Flow control**
7. **Congestion control**

IndiaBIX Q35 lists "Service-point Addressing, Segmentation and reassembly, Connection Control, Flow Control, Error Control"; GeeksforGeeks adds multiplexing/demultiplexing and congestion control. Saying all seven covers both.

### 3.6 Connection-oriented vs connectionless 🔴
| | Connection-oriented | Connectionless |
|---|---|---|
| Idea | Set up first, send, then close | Just send each message |
| Analogy | 📞 Phone call | ✉️ SMS / posted letter |
| State | Both ends remember the connection | Each message on its own |
| Example | **TCP** | **UDP** |

"Connection-oriented" ≠ "reliable": TCP happens to be both. How TCP connects (3-way handshake) → **Lesson 26**.

### 3.7 The protocols in one line 🔴
| Protocol | In one line | Details |
|---|---|---|
| **TCP** (Transmission Control Protocol) | Connection-oriented, reliable: "a reliable, in-order, byte-stream service" (RFC 9293), with flow + congestion control. Web, email, files. | Lesson 26 |
| **UDP** (User Datagram Protocol) | Connectionless, lightweight: messages "with a minimum of protocol mechanism" (RFC 768). DNS queries, live calls, games. | Lesson 27 |

Teaser: **TCP vs UDP** is one of the most asked CN questions. Full table → **Lesson 27**.

- 🟢 **QUIC** (RFC 9000): runs **on top of UDP**, adds its own reliability, ordering, congestion control and built-in encryption. **HTTP/3** runs over QUIC. (Asked in underratedcoder's list for product companies; in Tecmint's TCP vs UDP answer.)
- 🟢 **SCTP** (RFC 9260): reliable, message-based, several streams in one association; telecom signalling, WebRTC data channels. Name only.

---

## 4. Real-world example
You watch **YouTube** while **WhatsApp** and **Spotify** run:
1. All three apps send through one Wi-Fi link → **multiplexing** (ports added).
2. Replies arrive mixed → **demultiplexing** by destination port.
3. A big video chunk over TCP is cut into **segments**, lost ones are resent, and they are **reassembled in order**.
4. A WhatsApp video call often uses UDP-based media: a late packet is useless, so speed wins.

---

## 5. Practical relevance (software engineering)
- Your server "listens on port 8080" → a transport-layer port. "Address already in use" → port taken (Lesson 15).
- `netstat -an` (Windows/Linux) or `ss -tuln` (Linux) → list TCP/UDP sockets and ports.
- **Layer 4 vs layer 7 load balancer**: L4 decides by IP + port (e.g. AWS NLB); L7 reads HTTP (e.g. AWS ALB).
- Choosing a protocol for your app = choosing transport services: need every byte → TCP; need low delay → UDP (or QUIC).

---

## 6. Important differences

| | Network layer (3) | Transport layer (4) |
|---|---|---|
| Delivers | Host to host | Process to process |
| Address | IP address | Port number |
| Runs in | Every host **and router** | Only the **end hosts** |
| Data unit | Packet | Segment / datagram |
| Guarantees | None (best effort) | TCP reliable, UDP none |
| Protocols | IP, ICMP | TCP, UDP |

| | Multiplexing | Demultiplexing |
|---|---|---|
| Where | Sender | Receiver |
| Direction | Many apps → one link | One link → right app |
| Uses | Adds source + destination ports | Reads destination port (TCP: 4-tuple) |

| | Data link error/flow control | Transport error/flow control |
|---|---|---|
| Scope | One link (hop to hop) | End to end |
| Example | Ethernet CRC (Lesson 19) | TCP checksum, ACKs, window |

---

## 7. Interview preparation

### ✅ Interview definition (say it like this)
> "The transport layer is layer 4. It provides process-to-process, end-to-end delivery: IP gets the packet to the right computer, and the transport layer uses port numbers to get the data to the right application. It also does segmentation and reassembly, and depending on the protocol it adds reliability, ordering, error checking, flow control and congestion control. The two main protocols are TCP, which is connection-oriented and reliable, and UDP, which is connectionless and fast."

### 🗣️ 30-second answer: "Why do we need the transport layer if IP already delivers packets?"
> "IP only does host-to-host delivery, and it is best effort: packets can be lost, duplicated, reordered or corrupted, and IP doesn't fix that. Also, one computer runs many applications, and the IP header doesn't say which one the data is for. The transport layer solves both. It adds port numbers, so many apps can share one connection: that's multiplexing at the sender and demultiplexing at the receiver. And protocols like TCP add sequence numbers, acknowledgements, retransmission, a checksum, flow control and congestion control, so the app gets reliable, in-order data. Apps that prefer speed can use UDP, which gives just ports and a checksum."

### ❓ Most asked questions (ordered by how often we found them)
1. **What does the transport layer do in the OSI model?** (inside "explain the OSI layers", 12 pages) → end-to-end, process-to-process delivery with ports; segmentation/reassembly; with TCP reliability, ordering, flow and congestion control. Protocols TCP, UDP; PDU segment/datagram.
2. **Which protocols work at the transport layer?** (6 lists) → TCP and UDP (🟢 QUIC, SCTP). IP/ICMP = network; HTTP/DNS = application.
3. **What are the functions / responsibilities of the transport layer?** (PrepInsta Infosys FAQ, IndiaBIX) → the seven functions in 3.5.
4. **Which layer does process-to-process delivery? Which is the end-to-end layer?** (MCQmate, Scaler) → transport, for both.
5. **Role of port numbers in transport-layer communication?** (GeeksforGeeks Q66, Unstop Q59, Masai Q18) → identify the process; 16-bit source + destination ports in every TCP/UDP header; receiver demultiplexes by destination port (TCP: 4-tuple).
6. **What is multiplexing and demultiplexing?** (textbook / GATE) → section 3.2.
7. **Which layer segments and reassembles? Data unit at layer 4?** (UGC NET 2022, IndiaBIX Q99) → transport; segment / user datagram.
8. **Connection-oriented vs connectionless?** → set-up first (TCP, phone call) vs just send (UDP, SMS).

### 🔁 Follow-up questions
- *If IP delivers, why TCP/UDP?* → host-to-host + best effort; transport adds ports and (TCP) reliability.
- *Do routers run the transport layer?* → No, layers 1–3 only (NAT/firewalls may read ports for translation/filtering).
- *Is the transport layer always reliable?* → No. UDP isn't. Must-have = end-to-end connectivity (GATE 2003).
- *Data link already detects errors; why again?* → that's per link; transport checks end to end.
- *Flow vs congestion control?* → receiver vs network.
- *TCP/IP layer equal to OSI transport?* → transport (DoD model: host-to-host).
- 🟢 *What is QUIC?* → transport on top of UDP, used by HTTP/3.

### ⚠️ Common mistakes
- Transport delivers to the right **computer** ✖ → that's IP; transport → right **process**.
- "The transport layer is reliable" ✖ → only TCP.
- "IP is reliable because TCP/IP is reliable" ✖ → IP is best effort.
- "UDP segments and reorders" ✖ → one message = one datagram, no ordering.
- "Routers check ports to deliver data" ✖ → routers forward by IP.
- Mixing transport multiplexing (ports) with physical multiplexing (FDM/TDM).
- Calling the TCP data unit a "frame" ✖ → segment (TCP) / datagram (UDP).

---

## 8. GATE / Govt exam corner 🎯
- **GATE CS 2003 Q28:** what *must* a transport protocol implement over and above the network protocol? (a) recovery from losses (b) duplicate detection (c) in-order delivery (d) end to end connectivity → **(d)**, because UDP does none of (a)–(c).
- **Delivery levels:** data link = node-to-node; network = host-to-host; transport = process-to-process ("source-to-destination delivery of the entire message", IndiaBIX).
- **Addresses by layer (Forouzan):** physical (MAC) → data link; logical (IP) → network; port → transport; specific (URL, email) → application.
- **Port:** 16 bits → 65,536 values, 0–65535 (well-known 0–1023, registered 1024–49151, dynamic 49152–65535). Some MCQ sites say "65,535 ports": that is the highest number, not the count.
- **Socket address** = IP + port. UDP socket ↔ (dest IP, dest port); TCP connection ↔ 4-tuple.
- **UDP checksum:** optional over IPv4 (all zeros = "not computed", RFC 768), mandatory over IPv6. TCP checksum always required; both cover a pseudo-header with the IP addresses.
- **Classic MCQs:** process-to-process → transport · end-to-end layer → transport · segments/reassembles messages → transport (UGC NET Oct 2022) · DoD-model equivalent of OSI transport → host-to-host (IndiaBIX) · transport PDU → segment / user datagram.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Kurose & Ross: Chapter 3 video lectures](https://gaia.cs.umass.edu/kurose_ross/videos/3/) | The textbook authors' lectures: 3.1 Transport-layer services, 3.2 Multiplexing and demultiplexing. Found by search; the site did not load during our check, so try later if it is down. |
| [GeeksforGeeks: Multiplexing and Demultiplexing in Transport Layer](https://www.geeksforgeeks.org/?p=160750) | Diagrams of many apps sharing one connection (WhatsApp/Hike example). |
| [GeeksforGeeks: Transport Layer responsibilities](https://www.geeksforgeeks.org/?p=171513) | The list of jobs: process-to-process delivery, end-to-end connection, multiplexing, congestion, error and flow control. |
| [TechTarget: transport layer](https://www.techtarget.com/searchnetworking/definition/Transport-layer) | Short definition: ports, reordering, flow/congestion control, mentions QUIC and SCTP. |
| [YouTube search: "transport layer multiplexing demultiplexing explained"](https://www.youtube.com/results?search_query=transport+layer+multiplexing+demultiplexing+explained) | ⚠️ **Search link**: a specific video was not verified. |
| [YouTube search: "process to process delivery transport layer"](https://www.youtube.com/results?search_query=process+to+process+delivery+transport+layer) | ⚠️ **Search link**. |

---

## 10. Quick revision
1. **Network layer** = right computer (IP, host-to-host, best effort). **Transport layer** = right app (port, process-to-process, end to end).
2. Layer 4 runs only in **end hosts**, not routers. PDU: **segment** (TCP) / **datagram** (UDP).
3. **Multiplexing** at the sender (many apps → one link); **demultiplexing** at the receiver (destination port; TCP uses the 4-tuple).
4. **Segmentation and reassembly**: cut, number, reorder, join (TCP; UDP sends each message as one datagram).
5. Services a transport protocol **may** add: reliable delivery, ordering, error detection, flow control, congestion control. **TCP** = connection-oriented, all of them. **UDP** = connectionless, ports + checksum. Next: TCP (Lesson 26), UDP and TCP vs UDP (Lesson 27).

---

## 11. Practice
👉 Go to [practice.md](practice.md). Answer first; answers are not given there. For model answers and all 55 questions, use the [question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/questions.html).
