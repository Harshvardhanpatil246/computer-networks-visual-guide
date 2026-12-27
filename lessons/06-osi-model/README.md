<!-- Folder: Lesson 6 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The 7 layers (built bottom-up, with mnemonics) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#what) |
| 2. Data down and up the layers, with PDU names | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#journey) |
| 3. Layers 7, 6, 5 in action | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#upper) |
| 4. Layer 4 Transport: ports, segments, reliability | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#transport) |
| 5. Layer 3 Network: IP addresses and routing | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#network) |
| 6. Layers 2 and 1: MAC, frames, CRC, signals | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#datalink) |
| 7. Troubleshooting "website not loading" layer by layer | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#troubleshoot) |
| 📋 **Question bank: 66 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/#practice) |

📄 Text versions: [questions.md](questions.md) (all 66 questions, no answers) · [practice.md](practice.md)

---

# Lesson 6: OSI Model 🔴 MUST LEARN (one of the most asked CN topics)

## 0. In one line
The **OSI model** splits network communication into **7 layers**, each with one clear job, from the **cable (Physical)** up to the **app (Application)**.

> Connects to Lesson 5: protocols work in a **stack of layers**. The OSI model is the standard map of that stack.

> 📌 **Asked by:** Deloitte's interview list asks "What are the different layers in the OSI model?"; Capgemini's lists "Explain the OSI model and its layers"; a TCS interview guide asks "Walk through the OSI model, and where TCP and IP sit". Learn this lesson perfectly.

---

## 1. What is it? 🔴

**OSI = Open Systems Interconnection** reference model, created by **ISO** (International Organization for Standardization).
- It is a **conceptual / teaching model** with **7 layers**.
- The real Internet runs on the **TCP/IP model** (Lesson 7), but OSI is still used everywhere to **explain, design and troubleshoot** networks ("that's a layer-3 problem").

### The 7 layers (top → bottom)

| # | Layer | Job in one line | Data unit (PDU) | Examples |
|---|---|---|---|---|
| 7 | **Application** | Network services for apps | Data | HTTP, HTTPS, FTP, SMTP, DNS |
| 6 | **Presentation** | Translate, **encrypt**, compress | Data | Encryption/TLS*, JPEG, UTF-8 |
| 5 | **Session** | Start, manage, end sessions | Data | Login sessions, checkpoints |
| 4 | **Transport** | Process-to-process delivery, **ports**, reliability | **Segment** (TCP) / Datagram (UDP) | TCP, UDP |
| 3 | **Network** | **Logical (IP) addressing + routing** | **Packet** | IP, ICMP · **Router** |
| 2 | **Data Link** | **Framing + MAC addressing** + error detection | **Frame** | Ethernet, Wi-Fi · **Switch**, bridge |
| 1 | **Physical** | Send raw **bits** as signals | **Bits** | Cables, fibre, radio · **Hub**, repeater |

*PDU = Protocol Data Unit = the name of the data at that layer.

### Memory tricks 🔴
- **Top → bottom (7 → 1):** **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing
- **Bottom → top (1 → 7):** **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way
- **PDUs (1 → 4):** **B**its → **F**rames → **P**ackets → **S**egments ("**B**ig **F**at **P**izza **S**lices")

---

## 2. Why do we need it? 🟡
- **Standard language:** engineers everywhere say "layer 2 issue" and everyone understands.
- **Modularity:** each layer does one job; you can change Wi-Fi to Ethernet (layer 1/2) without changing HTTP (layer 7).
- **Interoperability:** products from different vendors work together if they follow the same layer rules.
- **Troubleshooting:** check layer by layer (cable? IP? port? app?) to find where a problem is.

---

## 3. How does it work?

### 3.1 Each layer explained simply

**7. Application layer** 🔴
- Gives **network services to applications**: web (HTTP/HTTPS), email (SMTP), files (FTP), names (DNS).
- ⚠️ Chrome itself is **not** the application layer. The **protocols Chrome uses** (HTTP) are.

**6. Presentation layer** 🔴
- Makes data **understandable** to both sides. Three jobs:
  - **Translation:** formats and encodings (ASCII/UTF-8, JPEG, MP4).
  - **Encryption / decryption:** protects data. *Interview answer: encryption happens at the presentation layer.* (In real systems TLS works between the transport and application layers, but the standard interview answer is "presentation".)
  - **Compression:** makes data smaller.

**5. Session layer** 🟡
- **Opens, maintains and closes** sessions (conversations) between two apps.
- **Checkpoints / synchronization:** if a big download breaks at 80%, it can resume from a checkpoint.
- **Dialog control:** who talks when (half-duplex or full-duplex, from Lesson 1).

**4. Transport layer** 🔴
- **Process-to-process** delivery: uses **port numbers** to deliver data to the right application (Lesson 5).
- **Segmentation:** splits data into **segments**, and the receiver reassembles them.
- **Reliability (TCP):** acknowledgements, resending lost segments, ordering. **Flow control** (don't overwhelm the receiver).
- Protocols: **TCP** (reliable), **UDP** (fast).

**3. Network layer** 🔴
- **Logical addressing:** **IP addresses** (source and destination).
- **Routing:** chooses the **best path** across networks; forwards **packets** hop by hop.
- Device: **Router**. Protocols: **IP**, ICMP (ping).

**2. Data Link layer** 🔴
- **Framing:** wraps packets into **frames**.
- **Physical addressing:** **MAC addresses** (the hardware address of a network card) to deliver **within the same local network**.
- **Error detection:** checks a frame for damage using **CRC** (a check value) and discards bad frames.
- **Access control:** decides who can use the shared medium.
- Devices: **Switch**, bridge, NIC (network card). Protocols: **Ethernet**, **Wi-Fi (802.11)**.

**1. Physical layer** 🔴
- Sends raw **bits (0s and 1s)** as **signals**: electrical (copper cable), **light** (fibre), **radio waves** (Wi-Fi).
- Defines cables, connectors, voltages and bit rate.
- Devices: **Hub**, **repeater**, cables.

### 3.2 How data moves through the layers 🔴
```
   SENDER                                         RECEIVER
 7 Application   "GET page"           ─ ─ ─ ─ ─►  7 Application   (reads request)
 6 Presentation  encrypt/compress     ─ ─ ─ ─ ─►  6 Presentation  (decrypt)
 5 Session       open session         ─ ─ ─ ─ ─►  5 Session
 4 Transport     [TCP hdr | data]      SEGMENT    4 Transport     (reassemble)
 3 Network       [IP | TCP | data]     PACKET     3 Network       (check IP)
 2 Data Link     [MAC | IP | TCP | data | CRC] FRAME  2 Data Link  (check MAC, CRC)
 1 Physical      0101101…              BITS ────► 1 Physical
   data goes DOWN: each layer ADDS a header          data goes UP: each layer REMOVES its header
```
- Going down = **encapsulation** (adding headers). Going up = **decapsulation** (removing headers). Lesson 8 covers this in detail.
- **Peer-to-peer process:** each layer **logically talks to the same layer** on the other machine (transport to transport, network to network), even though data physically goes down, across, and up. 🟡

### 3.3 Grouping the layers 🟢
- **Upper layers (5–7):** about the **application / user** (software).
- **Transport (4):** the bridge, end-to-end delivery.
- **Lower layers (1–3):** about **moving data across the network** (hardware + routing).

---

## 4. Real-world example: you open youtube.com
| Layer | What happens |
|---|---|
| 7 Application | Browser uses **HTTPS** to ask for the page (DNS found YouTube's IP) |
| 6 Presentation | Data is **encrypted** (TLS) and compressed; video uses MP4 format |
| 5 Session | A session with YouTube's server is kept open while you watch |
| 4 Transport | **TCP**, destination **port 443**; data split into segments |
| 3 Network | **IP** addresses added; **routers** forward packets to YouTube |
| 2 Data Link | Frame with your laptop's and Wi-Fi router's **MAC addresses** |
| 1 Physical | Bits sent as **radio waves** over Wi-Fi, then light in fibre cables |

---

## 5. Practical relevance (for a software engineer): troubleshooting by layer
"The website isn't loading." Check bottom-up:
1. **Physical:** Is Wi-Fi connected / cable plugged in?
2. **Data Link:** Connected to the router? (Wi-Fi shows connected)
3. **Network:** Do I have an IP? Can I `ping` the server? (routing problem)
4. **Transport:** Is port 443 blocked by a firewall? Is the server listening on the port?
5. **Application:** Does the server return **500** (server bug) or **404**? Is DNS resolving?

Engineers also say: "load balancer at **layer 4** (TCP) vs **layer 7** (HTTP)". Same OSI language.

---

## 6. Important differences

### 6.1 Devices and their layers 🔴
| Device | Layer | Works with |
|---|---|---|
| Hub, repeater | 1 Physical | Bits (just repeats signals to everyone) |
| Switch, bridge | 2 Data Link | **MAC addresses** (frames) |
| Router | 3 Network | **IP addresses** (packets) |
| Firewall / gateway / L7 load balancer | Can work up to 7 | Ports, applications 🟢 |

### 6.2 "Which layer does X?" (rapid-fire questions) 🔴
| Function | Layer |
|---|---|
| Encryption / decryption, compression, translation | 6 Presentation |
| Session setup, checkpoints | 5 Session |
| Port numbers, segmentation, TCP/UDP, flow control | 4 Transport |
| IP addressing, routing, best path | 3 Network |
| MAC addressing, framing, error detection (CRC) | 2 Data Link |
| Bits, signals, cables | 1 Physical |
| HTTP, FTP, SMTP, DNS | 7 Application |

### 6.3 MAC address vs IP address (first look) 🟡
| MAC | IP |
|---|---|
| Layer 2 | Layer 3 |
| Hardware address, burned into the network card | Logical address, can change by network |
| Used **inside** a local network | Used **across** networks (end to end) |
(Full lesson: 9 and 13.)

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "The OSI model, by ISO, is a 7-layer reference model that describes how data moves from one application to another over a network. From bottom to top the layers are Physical, Data Link, Network, Transport, Session, Presentation and Application. Each layer has a specific job and communicates with the same layer on the other device."

### 🗣️ 60-second answer: "Explain the OSI model" (how interviewers like it)
> "OSI has 7 layers. The Physical layer sends raw bits as electrical, light or radio signals. The Data Link layer puts data into frames and uses MAC addresses to deliver within a local network; switches work here. The Network layer handles IP addressing and routing between networks; routers work here. The Transport layer gives end-to-end delivery using port numbers, with TCP for reliability or UDP for speed. The Session layer manages sessions between applications. The Presentation layer handles translation, encryption and compression. And the Application layer provides services like HTTP, FTP, SMTP and DNS to applications. As data goes down the layers each adds a header, and the receiver removes them going up. In practice the Internet uses the TCP/IP model, but OSI is the standard way to explain and troubleshoot."

### ❓ Most asked questions
**Q1. What is the OSI model? Name the 7 layers.** Physical, Data Link, Network, Transport, Session, Presentation, Application.

**Q2. What is the role of the network layer?** Logical (IP) addressing, routing, packet forwarding, congestion control; routers work here.

**Q3. Which layer does a router / switch / hub work at?** 3 / 2 / 1.

**Q4. Where do TCP and IP sit?** TCP: Transport (4). IP: Network (3).

**Q5. Which layer handles encryption?** Presentation (6).

**Q6. PDU names?** Bits (1), Frames (2), Packets (3), Segments (4), Data (5–7).

**Q7. What is a peer-to-peer process?** Each layer on one machine communicates logically with the same layer on the other machine.

### 🔁 Follow-up questions
- "Why is OSI not used directly on the Internet?" → The Internet was built on TCP/IP, which is simpler (4 layers) and came first in practice; OSI remains the reference/teaching model.
- "Where does HTTPS / TLS fit?" → Interview answer: encryption is a presentation-layer job; HTTPS is application. In practice TLS sits between transport and application.
- "What happens at each layer when you open a website?" → walk through the YouTube table above.
- "Which layer is responsible for error detection?" → Data Link (CRC on frames); Transport also checks and resends for reliability (TCP).

### ⚠️ Common mistakes
- Saying the browser (Chrome) **is** layer 7. Layer 7 = the protocols (HTTP) apps use.
- Putting **routers at layer 2** or **switches at layer 3**. Router = 3, switch = 2 (basic switches).
- Mixing **MAC (layer 2)** and **IP (layer 3)**.
- Forgetting that **ports = transport layer**.
- Wrong order of layers. Use the mnemonic **Please Do Not Throw Sausage Pizza Away**.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- OSI was published by **ISO** (standard ISO 7498, 1984).
- **Data Link sublayers:** **LLC** (Logical Link Control: flow and error control) and **MAC** (Media Access Control: addressing, access to the shared medium).
- **Process-to-process** delivery = transport; **host-to-host** delivery = network; **hop-to-hop (node-to-node)** delivery = data link.
- **Network layer** also does fragmentation; **transport** does segmentation.
- Classic MCQ: "Which layer provides **dialog control**?" → Session. "**Token management** / synchronization?" → Session.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/) | Voiced animations: building the 7 layers, data going down and up, each layer's job, troubleshooting by layer |
| [Cloudflare: What is the OSI model?](https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/) | Clear diagrams of each layer with examples |
| [Practical Networking: Packet Traveling](https://www.practicalnetworking.net/series/packet-traveling/) | How packets move, explained by OSI layer (now you're ready for this series) |
| [YouTube search: PowerCert "OSI model"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+OSI+model) | Animated explainer. ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. **7 layers (1→7):** Physical, Data Link, Network, Transport, Session, Presentation, Application: **Please Do Not Throw Sausage Pizza Away**.
2. **PDUs:** bits → frames → packets → segments → data.
3. **Devices:** hub = 1, switch = 2, router = 3.
4. **Key jobs:** MAC = 2, IP + routing = 3, ports + TCP/UDP = 4, encryption = 6, HTTP/DNS = 7.
5. Down = add headers (encapsulation), up = remove (decapsulation). OSI = reference model; the Internet uses TCP/IP.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/06-osi-model/questions.html).
