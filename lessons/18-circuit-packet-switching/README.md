<!-- Folder: Lesson 18 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is switching? Devices share links through switches | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#switching) |
| 2. Circuit switching: setup, transfer, teardown (idle line, blocked call) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#circuit) |
| 3. Packet switching: shared links, queues, different paths, reordering | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#packet) |
| 4. Store-and-forward: transmission time per link, and pipelining | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#storeforward) |
| 5. Why the Internet uses packet switching: bursty data, 10 vs 35 users, failures | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#whyinternet) |
| 6. Datagram vs virtual circuit | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#vcdatagram) |
| 📋 **Question bank: 61 questions** (interview, scenario, MCQ, true/false, GATE) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/#practice) |

📄 Text versions: [questions.md](questions.md) (all 61 questions, no answers) · [practice.md](practice.md)

---

# Lesson 18: Circuit Switching vs Packet Switching 🟡 IMPORTANT

## 0. In one line
**Circuit switching** reserves a **dedicated path** for the whole conversation before any data flows (the classic telephone network). **Packet switching** cuts data into **packets** that **share** the links and are forwarded hop by hop with no reservation (the Internet).

> Connects to earlier lessons: Lesson 1 showed that data travels in small **packets**. Lessons 6–8 and 16 showed that **routers** read the destination IP address and forward each packet to the next hop. That forwarding **is** packet switching.

> 📌 **How important is this?** Honestly: **medium**. Of 15 interview lists opened, only a few ask it (PrepInsta, PlacementPreparation, an older SlideShare list). The big fresher lists (GUVI, Unstop, Guru99, SoftwareTestingHelp, Simplilearn, Tecmint, underratedcoder, Masai, Edureka) have **no** switching question. But it **is** a regular **MCQ** topic and a **GATE numerical** topic (store-and-forward delay). Learn the **comparison table** and the **"why does the Internet use packet switching?"** answer perfectly.

> 📌 **Asked as:** "What is the difference between Circuit Switching and Packet Switching?" (PrepInsta, FAQ section) · "What is Packet Switching?" (PrepInsta, **Infosys** frequently asked questions Q7; PlacementPreparation Q18) · "What is switching?" / "What are the switching methods?" (SlideShare "Computer Network Interview Questions with Answers", Q16, Q38) · "What is virtual channel?" (= virtual circuit; IndiaBIX Q113) · MCQs: "A local telephone network is an example of a ___ network", "Most packet switches use this principle", "Resources are reserved for the session in ___" (Sanfoundry-style MCQ set).

---

## 1. What is it?

### 1.1 What is switching? 🟡
- We cannot run a cable from every device to every other device (n devices need n(n−1)/2 cables: the full mesh of Lesson 4).
- So each device connects to a nearby **switch**, and switches are joined to each other. The links in the middle are **shared**.
- **Switch** (general sense) = a box that receives data on one link and sends it out on another. Telephone **exchanges** and Internet **routers** are both switches in this sense.
- **Switching** = how data is passed from link to link, through these switches, from sender to receiver.
- **Three methods:** circuit switching, packet switching, message switching (old).

```
 Laptop ──┐                         ┌── Server
          [S1]──[S2]──[S4]──────────┤
 Phone ───┘  \        /             └── Phone
              └─[S3]─┘     S = switch (exchange or router)
```

> ⚠️ Don't confuse: this "switching" is a **method**. The **layer 2 switch** of Lesson 16 is a **device** inside a LAN. The Internet's packet switch is the **router**.

### 1.2 Circuit switching 🟡 (core)
Before any data is sent, the network sets up a **dedicated path** (a **circuit**) and **reserves** a fixed share of capacity on every link of that path, for this one conversation.

| Phase | What happens |
|---|---|
| **1. Setup** (connection establishment) | Caller dials; each exchange reserves a channel on the next link; receiver answers |
| **2. Data transfer** | Voice/data flows as a steady stream on the same path, in order, with a small **constant** delay |
| **3. Teardown** (release) | Someone hangs up; the channels are freed for other calls |

```
 A ══[EX1]══[EX2]══[EX3]══ B     ══ reserved for A↔B only (even during silence)
 C ──[EX1] ✖ "all lines busy"    C's call is BLOCKED while the trunk is reserved
```
- **Good:** guaranteed bandwidth ("guaranteed constant rate"), no queuing, in order, constant delay → great for live voice.
- **Bad:** capacity **wasted during silence**; setup delay; new calls **blocked** when no channel is free; call drops if a link fails.
- **Example:** classic telephone network, **PSTN** (Public Switched Telephone Network); leased lines.
- 🎯 Links are shared between circuits by **FDM** (frequency bands) or **TDM** (time slots). A classic digital voice channel = **64 kbps**.

### 1.3 Packet switching 🟡 (core)
Data is cut into small **packets**. Each packet = **header** (destination address, source address, sequence number) + **payload** (piece of data). **No setup, no reservation.** Each router forwards each packet to the next hop.

```
 A: [hdr|1][hdr|2][hdr|3] ──► R1 ──► R2 ──► R4 ──► B     packets 1, 3
                               └──► R3 ──┘              packet 2 (different path)
 C's packets share the same links at the same time.
 B receives 2, 1, 3 → puts them back in order using sequence numbers.
```
- **Store-and-forward** (section 3.1).
- **Links shared** by everyone, used only when there is data = **statistical multiplexing**.
- **Queues:** if packets arrive faster than the link can send, they wait in the router's **buffer** → **variable delay**. Buffer full → packets **dropped**.
- **Different paths, out of order** (in datagram networks like the Internet). TCP reorders and resends (Lesson 26).
- **Example:** the **Internet**: web, email, WhatsApp messages and calls, video.

---

## 2. Why do we need it? / Why does the Internet use packet switching? 🟡 (core)
1. **Data is bursty.** You click, a page loads in a burst, then you read for a long time. A reserved circuit would sit **empty** most of the time.
2. **More users on the same links.** Textbook example (Kurose & Ross): 1 Mbps link; each user needs 100 kbps when active and is active 10% of the time.
   - Circuit switching: only **10 users** (10 × 100 kbps).
   - Packet switching: about **35 users**; the chance that more than 10 are active at once ≈ **0.0004** (0.04%) (checked with a script: 0.000424).
3. **Robust:** if a link fails, routers send the following packets another way. A circuit through that link would drop.
4. **No setup delay** before the first data; **cheaper**, because expensive links are shared.

**The price:** delay is not guaranteed (it varies = **jitter**), and packets can be **lost** or **out of order** under congestion. The ends fix this: TCP resends and reorders (Lesson 26); voice/video apps use small buffers. (Latency and jitter: Lesson 40.)

---

## 3. How does it work?

### 3.1 Store-and-forward and why packets are small 🟡 (🎯 numericals)
- A packet switch receives the **entire packet** before it starts sending it on the next link (it can check it and decide where it goes).
- **Transmission time** = packet size ÷ link rate = **L/R**. Example: 1,500 bytes = 12,000 bits on 10 Mbps = **1.2 ms**.
- One packet pays L/R on **every** link: 3 links → **3 × L/R**.
- Many packets are **pipelined**:
```
 time block →   1    2    3    4    5
 Link 1        P1   P2   P3
 Link 2             P1   P2   P3
 Link 3                  P1   P2   P3
 3 packets over 3 links = 3 + 3 − 1 = 5 blocks, not 9
```
- That is why big data is cut into **small packets**. (Lesson 16 used "store-and-forward" for a switch handling whole frames: same idea.)

### 3.2 Datagram vs virtual circuit (two kinds of packet switching) 🟡 follow-up / 🎯
| | Datagram | Virtual circuit (VC) |
|---|---|---|
| Setup before data? | No | Yes: setup → data → teardown |
| Each packet carries | Full destination address | Short **VC number** (label) |
| Path | Each packet routed on its own; may differ | All packets on the **same** path chosen at setup |
| Order | May arrive out of order | In order |
| State in routers | None per connection | A table entry per VC |
| Router fails | Packets routed around it | VCs through it break; set up again |
| Examples | **The Internet (IP)** | X.25, Frame Relay, ATM |

- **Virtual circuit ≠ circuit switching:** a VC fixes the **path**, but links are still shared and packets can queue. It **may** reserve resources but does not have to.
- **Trap:** TCP is connection-oriented, but the connection exists only in the two end hosts. Routers forward TCP segments as ordinary **IP datagrams** and keep no TCP state.
- IndiaBIX: "virtual channel" = another name for virtual circuit.

### 3.3 Message switching 🟢 (MCQs)
- The **whole message** is sent as one unit; each switch **stores the entire message**, then forwards it. No dedicated path.
- Needs lots of storage; long delay at every hop; not for live traffic.
- Used by old telegraph relay networks; replaced by packet switching. Email's server-to-server store-and-forward is a similar idea.

---

## 4. Real-world example: landline call vs WhatsApp call
| | Classic landline call | WhatsApp / Google Meet call |
|---|---|---|
| Switching | Circuit switching (PSTN) | Packet switching: voice becomes IP packets (VoIP) |
| Before talking | Dial → path set up → ring | App signals the other side; nothing reserved in the network |
| During silence | Circuit stays reserved (wasted) | Few/no packets; links carry other people's data |
| Bad network | Clear line, or "all lines busy" | Voice breaks up or lags (lost/late packets) |

- **Mobile:** 2G (GSM) voice used circuit switching; GPRS added packet data. **4G LTE** was designed **all-IP**, with no circuit-switched part, so 4G voice is packets: **VoLTE**. (Sources: Raj Jain's VoLTE overview, Washington University; Wikipedia "GPRS".)
- **Landlines are moving to IP too:** e.g. the UK is switching off its analogue PSTN at the end of January 2027 and moving calls to voice over IP (BT, Ofcom). In exams, "telephone network" still = circuit switching.

---

## 5. Practical relevance (software engineering)
- Every API call, web page and app message you build travels by **packet switching**. That's why network calls can be **slow sometimes, fast other times**, can **time out**, and why apps need **retries** and **timeouts**.
- Real-time apps (voice, video, games) must handle **jitter and loss** with buffers, and often prefer UDP (Lesson 27).
- Understanding **transmission time** helps you see why big payloads are slow and why splitting/streaming helps.

---

## 6. Important differences: circuit vs packet switching 🟡 (learn this table)
| | Circuit switching | Packet switching |
|---|---|---|
| Path | Dedicated, set up **before** data | None; each packet forwarded hop by hop |
| Phases | Setup → transfer → teardown | Just send (datagram) |
| Resources | **Reserved** for the whole call | **Shared**, on demand |
| Capacity use | Wasted when idle | Efficient |
| Delay | Setup delay, then small and **constant** | No setup; **variable** (queuing) |
| Store-and-forward | No | Yes |
| Order | Always in order | Datagram: may be out of order |
| When busy | New calls **blocked** | Packets queue, delay grows, some dropped |
| Link failure | Call drops | Packets rerouted |
| Headers on data | Not needed (path fixed) | Every packet has a header |
| Best for | Constant-rate live voice | Bursty data |
| Example | Classic telephone network (PSTN) | The Internet |

**Memory trick:** circuit = "reserve the road first, then drive"; packet = "everyone shares the road, each car finds its own way".

---

## 7. Interview preparation

### ✅ Interview definition (say it like this)
> "Circuit switching sets up a dedicated path between the two ends before communication and reserves its bandwidth for the whole session, like a telephone call. Packet switching breaks data into packets that carry their own headers and are forwarded independently over shared links using store-and-forward, like the Internet."

### 🗣️ 30-second answer: "Circuit switching vs packet switching?"
> "In circuit switching, the network first sets up a dedicated path and reserves capacity on every link, then data flows, and finally the circuit is torn down. Delay is constant and bandwidth is guaranteed, which suits voice, but the capacity is wasted during silence and new calls can be blocked. The old telephone network works like this. In packet switching, data is cut into packets with headers. There is no reservation; routers store and forward each packet over shared links. It uses bandwidth efficiently and survives link failures, but delay varies and packets can be lost or reordered. The Internet uses packet switching because data traffic is bursty, so sharing links serves many more users."

### ❓ Most asked questions (in order of how often we found them)
**Q1. What is the difference between circuit switching and packet switching?** *(PrepInsta FAQ)*
Circuit: dedicated path set up first, reserved resources, constant delay, no store-and-forward, wasted when idle, calls blocked (telephone network). Packet: packets with headers, no reservation, shared links, store-and-forward, variable delay, loss/reordering possible, efficient for bursty data (Internet).

**Q2. What is packet switching?** *(PrepInsta Infosys Q7; PlacementPreparation Q18)*
Data divided into packets, each with a header (source, destination, sequence number); sent independently over shared links; routers store and forward; may take different paths; reassembled in order at the destination. Used by the Internet.

**Q3. What is switching? What are the switching methods?** *(SlideShare Q16, Q37, Q38)*
Passing data from link to link through intermediate switches (exchanges, routers) because not every pair can be wired directly. Methods: circuit, packet (datagram / virtual circuit), message.

**Q4. What is circuit switching? Example?**
Dedicated end-to-end path set up before communication, capacity reserved until the end; setup → transfer → teardown. Example: classic telephone network (PSTN).

**Q5. Why does the Internet use packet switching?**
Bursty traffic → reserved circuits would sit idle; sharing serves many more users (statistical multiplexing); no setup delay; cheaper; survives failures by rerouting.

**Q6. What is store-and-forward?** *(MCQ: "most packet switches use…")*
Receive the whole packet, store (and check) it, then forward. Used by packet and message switching, not circuit switching.

**Q7. Datagram vs virtual circuit?** *(IndiaBIX Q113 asks "What is virtual channel?")*
Datagram: no setup, full address, independent routing, maybe out of order, no state (IP). VC: setup, short VC number, same path, in order, router state (X.25, Frame Relay, ATM).

**Q8. What is message switching?**
Whole message stored at each node before forwarding; no dedicated path; large storage and delay; replaced by packet switching.

### 🔁 Follow-up questions
- **Which is better for voice? Then why do WhatsApp calls work?** Circuits give constant delay, but today's networks are fast enough for VoIP with small buffers; 4G VoLTE also carries voice as packets.
- **Is TCP circuit switching because it is connection-oriented?** No. The connection is only in the end hosts; IP underneath is datagram; routers keep no TCP state.
- **What happens when a router's buffer is full?** New packets are dropped; TCP detects and resends.
- **Why are packets kept small?** Pipelining over store-and-forward links; cheaper to resend one lost packet.
- **Is a virtual circuit the same as circuit switching?** No: fixed path, but shared links; may or may not reserve bandwidth.
- **What does a router do in packet switching?** It is the packet switch: reads the destination IP, looks up its table, sends on the next link (Lesson 16).

### ⚠️ Common mistakes
- Calling the Internet a virtual-circuit network because TCP is connection-oriented. IP is **datagram**.
- Saying a virtual circuit reserves a dedicated physical path. It fixes the path; links are still shared.
- Saying packet switching always delivers in order. Datagrams can arrive out of order.
- Calling circuit switching "connectionless". It sets up a connection (circuit) first.
- Mixing up switching (method) with the layer 2 switch (device).
- Saying circuit switching uses store-and-forward. Only packet and message switching do.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **Transmission delay** = L/R. **Propagation delay** = d/v. (Full delay lesson: Lesson 40.)
- **1 packet, N links** (store-and-forward; ignore queuing/processing): **N × L/R + N × d/v**.
- **P packets, N links** (pipelined): **(N + P − 1) × L/R + N × d/v**.
- **Circuit switching:** setup time + message size ÷ circuit rate + propagation (no per-hop store-and-forward).
- **Message switching:** N × M/R (whole message M stored at every hop).
- **Worked example (own numbers):** 10⁶-bit file, 3 links of 1 Mbps, ignore propagation. Circuit (0.5 s setup): 0.5 + 1 = **1.5 s**. One message: 3 × 1 = **3 s**. 1,000 packets × 1,000 bits: (3 + 999) × 1 ms = **1.002 s**.
- **GATE CS 2012:** 10⁶-bit file, 2 routers (3 links), 100 km per link at 10⁸ m/s, 1 Mbps, 1,000 packets of 1,000 bits → (3 + 999) × 1 ms + 3 × 1 ms = **1005 ms**.
- **GATE CS 2014 (Set 2):** 1,000-byte file, 100-byte header per packet, 3 links of 10⁶ B/s. One packet: 3 × 1.1 = 3.3 ms. 10 packets (200 B): (3 + 9) × 0.2 = 2.4 ms. 20 packets (150 B): (3 + 19) × 0.15 = 3.3 ms → **T1 = T3 > T2** (too-small packets waste time on headers).
- MCQ facts: telephone network → circuit switched · "most packet switches use" → store and forward · "resources reserved for the session" → circuit switching · "allocated on demand" → packet switching · circuit gives a "guaranteed constant rate" · whole message stored at each node → message switching.

All numbers above were recalculated with a script.

---

## 9. Watch it visually
| Resource | What you'll see / why it helps |
|---|---|
| ▶️ **[Interactive animated lesson (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/)** | 6 scenes: switching, a circuit reserved hop by hop (idle + blocked call), packets sharing links and queuing, store-and-forward timing, why the Internet uses packets, datagram vs virtual circuit. |
| [Cloudflare: What is a packet?](https://www.cloudflare.com/learning/network-layer/what-is-a-packet/) | Simple article: packets, headers, and why the Internet is a packet-switching network. |
| [Kurose & Ross interactive: packet switching vs circuit switching](https://www-net.cs.umass.edu/kurose_ross/interactive/ps_versus_cs.php) | Fresh "how many users can share this link?" problems with solutions (same idea as scene 5). |
| [Kurose & Ross interactive: end-to-end delay](https://www-net.cs.umass.edu/kurose_ross/interactive/end-end-delay.php) | Practise transmission + propagation delay over several links (GATE corner). |
| [YouTube: "Circuit Switching vs. Packet Switching"](https://www.youtube.com/watch?v=B1tElYnFqL8) | Short comparison video (embedded on learnlearn.uk's A-level page on this topic). |
| [YouTube search: "datagram vs virtual circuit"](https://www.youtube.com/results?search_query=datagram+vs+virtual+circuit+packet+switching) | ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **Switching** = passing data from link to link through switches. Methods: circuit, packet (datagram / VC), message.
2. **Circuit:** setup → transfer → teardown; dedicated reserved path; constant delay; wasted when idle; calls blocked. Telephone network.
3. **Packet:** packets with headers; no reservation; shared links; store-and-forward; variable delay; loss/reordering possible. The Internet.
4. **Why the Internet uses packets:** bursty data → sharing serves far more users; robust; no setup; cheaper.
5. **Datagram** (IP) vs **virtual circuit** (X.25, Frame Relay, ATM). GATE: N links → N × L/R; P packets → (N + P − 1) × L/R.

---

## 11. Practice
👉 Go to [`practice.md`](practice.md). Write your answers first; answers are not given there.
For more: [question bank (61 questions)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/18-circuit-packet-switching/questions.html).
