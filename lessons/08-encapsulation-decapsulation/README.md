<!-- Folder: Lesson 8 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Courier analogy: wrapping a letter | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#what) |
| 2. Encapsulation: headers added layer by layer | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#encap) |
| 3. Decapsulation: headers removed at the receiver | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#decap) |
| 4. At every router: MAC changes, IP stays, TTL − 1 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#hops) |
| 5. MTU and fragmentation | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#mtu) |
| 6. VPN tunnel (IPsec tunnel mode): a packet inside a packet | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#relevance) |
| 📋 **Question bank: 50 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/#practice) |

📄 Text versions: [questions.md](questions.md) (all 50 questions, no answers) · [practice.md](practice.md)

---

# Lesson 8: Encapsulation & Decapsulation 🟡 IMPORTANT

## 0. In one line
**Encapsulation** = as data goes **down** the layers, each layer **wraps** it with its own **header** (and sometimes a **trailer**). **Decapsulation** = as data goes **up** at the receiver, each layer **unwraps** (removes) its header.

> Connects to Lessons 6 and 7: you saw data "go down and up the layers". This lesson zooms in: **what exactly is added at each layer, why, and what changes at every router**.

> 📌 **Asked as:** "What is Data Encapsulation?" (Softwaretestinghelp networking interview questions). A related harder question: "What is MTU and fragmentation?" (underratedcoder). ⚠️ "Data encapsulation" also has a different meaning in OOP, so if unsure, ask: "In networking or in object-oriented programming?"

---

## 1. What is it? 🔴

**Header** = extra control information added **in front** of the data (addresses, port numbers, sequence numbers…).
**Trailer** = extra information added **at the end** (only the **data link** layer adds one: an error-check value).
**Payload** = the data being carried inside.

```
 Application   [                 DATA                  ]            → data / message
 Transport     [TCP hdr][         DATA                 ]            → SEGMENT
 Internet      [IP hdr][TCP hdr][      DATA            ]            → PACKET
 Network Acc.  [ETH hdr][IP hdr][TCP hdr][  DATA  ][FCS]            → FRAME
 Physical      0110100101011101001010110100101…                     → BITS
```
- Each layer treats everything it receives from above as its **payload** and adds its own wrapper.
- At the receiver, each layer **reads its own header, acts on it, removes it**, and passes the rest **up**.

### Courier analogy 📦
| Networking | Courier |
|---|---|
| Data | Your letter |
| TCP header (port number) | Envelope with the **person's name** (which app) |
| IP header (IP address) | Parcel label with the **full address** (which computer, anywhere in the world) |
| Ethernet header (MAC address) | Local **delivery van's route slip** (only for this short trip) |
| Bits | The van actually driving on the road |
At the destination, the parcel is opened in **reverse order**: van → parcel → envelope → letter.

---

## 2. Why do we need it? 🔴
- **Each layer needs its own information.** Transport needs **ports** (which app), Internet needs **IP addresses** (which computer, routing), Data Link needs **MAC addresses** (which device on this local link) plus an **error check**.
- **Layers stay independent.** HTTP doesn't care whether the bits travel over Wi-Fi or fibre, because the lower layers wrap and unwrap it.
- **Routers only touch the outer layers.** They unwrap the frame, read the IP header, and re-wrap a new frame. Your data inside is untouched.

---

## 3. How does it work?

### 3.1 What each header contains 🔴
| Layer | Adds | Key fields (simple) | Result |
|---|---|---|---|
| Transport (TCP) | **TCP header** | Source port, destination port, sequence number, acknowledgement number | **Segment** |
| Transport (UDP) | **UDP header** | Source port, destination port, length, checksum | **Datagram** |
| Internet (IP) | **IP header** | Source IP, destination IP, TTL (hop limit), protocol (TCP/UDP) | **Packet** |
| Data Link (Ethernet) | **Ethernet header + trailer** | Header: destination MAC, source MAC, type · Trailer: **FCS** (frame check sequence, a CRC error check) | **Frame** |
| Physical | — | Converts the frame into signals | **Bits** |

### 3.2 Decapsulation at the receiver 🔴
1. **Physical:** turns signals back into bits → frame.
2. **Data Link:** checks the **FCS** (damaged? drop it). Is the destination MAC mine? Remove Ethernet header and trailer → packet.
3. **Internet:** is the destination IP mine? Remove IP header → segment.
4. **Transport:** read the **destination port** (e.g. 443) → hand to the right app; put segments in order; remove TCP header → data.
5. **Application:** the web server reads "GET /index.html".

### 3.3 What changes at every router? 🔴 (great interview insight)
A router does **decapsulation up to the Internet layer**, then **encapsulation again**:
```
 Frame arrives → remove Ethernet header (MAC) → read IP header → choose next hop
 → wrap in a NEW Ethernet header with NEW MAC addresses → send
```
| Field | Changes at each hop? |
|---|---|
| **MAC addresses** (frame) | ✅ **Yes**: new source/destination MAC for every hop |
| **IP addresses** (packet) | ❌ **No**: stay the same from source to destination* |
| **TTL** in the IP header | ✅ Decreases by 1 at each router (stops packets looping forever) 🟡 |
| TCP header & data | ❌ No: routers don't touch them |

*Except when **NAT** rewrites addresses (Lesson 14).

**Memory line:** "**MAC is for the next hop; IP is for the final destination.**"

### 3.4 MTU and fragmentation 🟡
- **MTU (Maximum Transmission Unit)** = the largest packet a link can carry. **Ethernet MTU is usually 1500 bytes.**
- If a packet is bigger than the next link's MTU, IPv4 can **fragment** it: split it into smaller pieces, each with its own IP header, and the **destination reassembles** them.
- If **one fragment is lost, the whole original packet is discarded** and must be resent. That's why systems try to **avoid** fragmentation.
- With MTU 1500, the maximum TCP data per packet is usually **1500 − 20 (IP) − 20 (TCP) = 1460 bytes** (called the MSS). 🎯

### 3.5 Overhead 🟡
Headers are **extra bytes** that are not your data. Typical minimum sizes: **Ethernet 14 bytes + 4-byte FCS trailer, IPv4 20 bytes, TCP 20 bytes, UDP 8 bytes.** (GUVI notes: TCP header 20–60 bytes, UDP a fixed 8 bytes.) Sending tiny messages means a large share of every packet is headers. That's one reason UDP is lighter.

---

## 4. Real-world example: you search on Google
1. Browser creates `GET /search?q=network` (**data**).
2. TCP adds ports **52000 → 443** + sequence number (**segment**).
3. IP adds **your IP → Google's IP**, TTL 64 (**packet**).
4. Ethernet/Wi-Fi adds **your laptop's MAC → your router's MAC** + FCS (**frame**).
5. Sent as **radio waves** (bits).
6. Your home router strips the frame, reads Google's IP, puts it in a **new frame** for the ISP link… This repeats at every router.
7. Google's server **decapsulates** up to HTTP and reads your search.

---

## 5. Practical relevance (for a software engineer)
- **Wireshark** (free packet-capture tool) shows every packet as nested layers: *Frame → Ethernet II → Internet Protocol → TCP → HTTP*. That's encapsulation on your screen. 🟢
- **VPNs and tunnels** literally encapsulate a whole packet inside another packet. In **IPsec tunnel mode**, the entire original IP packet is encrypted and wrapped inside a **new IP header** between two gateways. (A Deloitte sample-question list asks "What do you mean by tunnel mode?") 🟢
- **Docker/Kubernetes overlay networks** and cloud VPCs also wrap packets inside other packets to connect containers across machines. 🟢
- "Packet too big" / MTU problems show up with VPNs (the extra headers make packets larger than 1500 bytes).

---

## 6. Important differences

### 6.1 Encapsulation vs decapsulation 🔴
| Encapsulation | Decapsulation |
|---|---|
| At the **sender** | At the **receiver** (and partly at routers/switches) |
| Data goes **down** the layers | Data goes **up** the layers |
| **Adds** headers (and the trailer) | **Removes** headers (and the trailer) |
| Data → segment → packet → frame → bits | Bits → frame → packet → segment → data |

### 6.2 Header vs trailer 🟡
| Header | Trailer |
|---|---|
| Added at the **front** | Added at the **end** |
| Added by transport, internet and data link layers | Added only by the **data link** layer |
| Addresses, ports, sequence numbers, TTL | **FCS / CRC** error check |

### 6.3 Networking encapsulation vs OOP encapsulation ⚠️
| Networking | OOP (Java/C++) |
|---|---|
| Wrapping data with protocol headers layer by layer | Bundling data and methods in a class and hiding internal details (private fields + getters/setters) |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Encapsulation is the process where, as data moves down the network layers at the sender, each layer adds its own header, and the data link layer also adds a trailer. Data becomes a segment with the TCP header, a packet with the IP header, and a frame with the Ethernet header and FCS trailer, then it's sent as bits. Decapsulation is the reverse at the receiver: each layer reads and removes its header and passes the rest up."

### 🗣️ 30-second answer (with the router insight)
> "When I open a website, my browser's HTTP request gets a TCP header with source and destination ports, then an IP header with source and destination IP addresses, then an Ethernet header with MAC addresses and an FCS trailer for error checking. At every router, the frame is removed, the router reads the destination IP, and puts the packet in a new frame with new MAC addresses. So MAC addresses change at each hop, but IP addresses stay the same end to end. The server finally decapsulates up to HTTP."

### ❓ Most asked questions
**Q1. What is data encapsulation?** Each layer adds its header (and the data link adds a trailer) as data goes down.

**Q2. What is decapsulation?** The receiver's layers remove their headers going up.

**Q3. What does each layer add?** TCP: ports + sequence no. · IP: source/destination IP + TTL · Ethernet: MAC addresses + FCS trailer.

**Q4. Which layer adds a trailer?** Data link (FCS / CRC).

**Q5. What changes at each router: MAC or IP?** MAC changes every hop; IP stays the same (unless NAT).

**Q6. What is MTU and fragmentation?** MTU = largest packet a link carries (Ethernet ≈ 1500 bytes); bigger packets may be fragmented and reassembled at the destination.

### 🔁 Follow-up questions
- "Why doesn't the IP address change at each hop?" → it identifies the **final** destination; MAC only identifies the **next** device on the local link.
- "What is TTL and why is it decreased?" → hop limit; each router subtracts 1; at 0 the packet is dropped, so it can't loop forever.
- "What happens if one fragment is lost?" → the whole original packet is discarded and must be resent.
- "Where else is encapsulation used?" → VPN tunnels (IPsec tunnel mode), overlay networks.

### ⚠️ Common mistakes
- Saying every layer adds a **trailer**. Only **data link** does.
- Saying the **IP address changes** at every router. It's the **MAC**.
- Mixing up the order: segment (TCP) → packet (IP) → frame (Ethernet).
- Answering with the OOP meaning when the question is about networking (or vice versa).

---

## 8. 🎯 GATE / Govt exam corner (read once)
- Header sizes: Ethernet header **14 B** + FCS **4 B**; IPv4 **20–60 B**; TCP **20–60 B**; UDP **8 B**. Ethernet payload: **46–1500 B**.
- **MSS** (maximum segment size) = MTU − IP header − TCP header = 1500 − 20 − 20 = **1460 B**.
- **IPv4** routers may fragment; **IPv6** routers do **not**: only the source fragments (after path-MTU discovery).
- Fragment offset is measured in **8-byte units** (GATE numericals).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/) | Voiced animations: courier analogy, headers added one by one, decapsulation, MAC changing at each hop, fragmentation, VPN tunnel |
| [Practical Networking: Packet Traveling](https://www.practicalnetworking.net/series/packet-traveling/) | Detailed walk-through of how headers change (and don't change) hop by hop |
| [Wireshark (free download)](https://www.wireshark.org/) | See real packets as nested layers on your own laptop |
| [YouTube search: "encapsulation decapsulation animation"](https://www.youtube.com/results?search_query=encapsulation+and+decapsulation+networking+animation) | ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. **Encapsulation** (sender, down): add headers. **Decapsulation** (receiver, up): remove headers.
2. Data → **segment** (TCP hdr) → **packet** (IP hdr) → **frame** (Ethernet hdr + FCS trailer) → **bits**.
3. Only the **data link** layer adds a **trailer** (FCS/CRC).
4. At each router: **MAC changes, IP stays**, TTL − 1. "MAC = next hop, IP = final destination."
5. **MTU** ≈ 1500 bytes on Ethernet; bigger packets get fragmented (lose one fragment → lose all).

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/08-encapsulation-decapsulation/questions.html).
