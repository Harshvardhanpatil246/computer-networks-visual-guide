<!-- Folder: Lesson 21 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The multiple-access problem: many PCs on one cable, and a collision | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#access) |
| 2. Ethernet (IEEE 802.3): the frame fields light up one by one | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet) |
| 3. CSMA/CD: listen, send, detect, jam, random backoff, retry (and why 64 bytes) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd) |
| 4. Switched full-duplex Ethernet: no collisions, so no CSMA/CD | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex) |
| 5. Wi-Fi (IEEE 802.11): why no collision detection, and the hidden node problem | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi) |
| 6. CSMA/CA: DIFS, random backoff countdown, DATA, SIFS, ACK | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca) |
| 7. Optional RTS/CTS: the access point silences the hidden node | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca) |
| 📋 **Question bank: 64 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 21: Ethernet, Wi-Fi, CSMA/CD vs CSMA/CA 🟡 IMPORTANT

## 0. In one line
**Ethernet (IEEE 802.3)** is the wired LAN and **Wi-Fi (IEEE 802.11)** is the wireless LAN. When many devices share one medium they need rules to take turns: classic shared Ethernet used **CSMA/CD** (listen, send, **detect** a collision, jam, back off, retry), and Wi-Fi uses **CSMA/CA** (listen, wait, random backoff, send, get an **ACK**: **avoid** collisions). Modern switched, full-duplex Ethernet has no collisions, so it needs neither.

> Connects to Lessons 4, 8, 13, 16 and 17: a bus cable and a hub make one shared medium where frames collide (4, 16); a switch gives each port its own full-duplex link (16); frames carry MAC addresses (13) and an FCS error check (8); Wi-Fi uses the 2.4 / 5 / 6 GHz bands (17).

> 📌 **Asked as:** "What is the difference between CSMA/CD and CSMA/CA in Computer Networks?" (**Deloitte** sample question on placementpreparation.io; also Guru99 Q79, Edureka Q43, lets-code) · "What is the role of the IEEE in computer networking?" (**Deloitte** sample question; Guru99 Q93; lets-code) / "What is IEEE?" (Edureka Q28; SoftwareTestingHelp Q49) · "Describe Ethernet" (Guru99 Q77; SoftwareTestingHelp Q51; Edureka Q41) · "Which mechanism does Ethernet use to handle collisions?" and "Which access method does an IEEE 802.11b wireless LAN use?" (computernetworkingnotes) · "Explain half-duplex and full-duplex communication." (Unstop Q33).

**Priority for this lesson (from the research):**
| Topic | Tag | Why |
|---|---|---|
| CSMA/CD vs CSMA/CA | 🔴 for Deloitte, 🟡 otherwise | Deloitte sample question + 3 other lists |
| Role of the IEEE (802.3, 802.11) | 🟡 | 6 lists, including Deloitte |
| What is Ethernet / Wi-Fi, half vs full duplex | 🟡 | 3 lists for Ethernet; duplex in Unstop and IndiaBIX MCQs |
| Ethernet frame fields and sizes | 🟡 | IndiaBIX MCQ; needed for the "why 64 bytes" follow-up |
| Hidden node, RTS/CTS, Wi-Fi generations | 🟢 | Not found in any interview list; asked as follow-ups / MCQs |
| ALOHA, minimum frame size numericals | 🎯 | GATE (e.g. GATE IT 2005 Q71) |

---

## 1. What is it?

### 1.1 The multiple-access problem 🟡
- A **medium** is the thing that carries the signal: a cable or the air (Lesson 17).
- A **shared medium** is used by many devices together: an old **bus** cable (Lesson 4), a **hub** (Lesson 16), or a **Wi-Fi** radio channel.
- Only **one** device can send at a time. If two send together, their signals overlap and both frames are destroyed: a **collision**.
- A **multiple access protocol** = the rules that decide **who may send and when**. These rules live in the **MAC (Media Access Control) sublayer** of the **data link layer** (layer 2). That is where the "MAC" in "MAC address" comes from.

```
   PC A        PC B        PC C        PC D
    │           │           │           │
 ═══╧═══════════╧═══════════╧═══════════╧═══  one shared cable (bus)
    A sends ──────►   💥   ◄────── D sends      → collision, both frames lost
```

### 1.2 IEEE 802: who writes the rules 🟡
- **IEEE** ("I triple E") = **Institute of Electrical and Electronics Engineers**, a professional organisation that writes **standards** (shared official rule books) for electrical and electronic technology.
- Its **IEEE 802** committee writes the standards for **LANs and MANs**, covering OSI layers **1 (physical)** and **2 (data link)**, so devices from different companies work together.

| Standard | What it covers | Example |
|---|---|---|
| **802.3** | **Ethernet** (wired LAN) | Office PC cable to a switch |
| **802.11** | **Wi-Fi** (wireless LAN) | Home / college Wi-Fi |
| 802.15 🟢 | Wireless PAN | 802.15.1 was based on Bluetooth; 802.15.4 is used by Zigbee |
| 802.1Q 🟢 | VLAN tagging (Lesson 16) | Tags between office switches |

- **Don't mix them up:** ISO → OSI model (Lesson 6); IEEE → LAN standards; IETF → internet protocols in RFCs (Lesson 5); W3C → web standards (HTML). The **Wi-Fi Alliance** is an industry group that certifies 802.11 devices and owns the name "Wi-Fi".
- 🟢 **"Why 802?"** Guru99 and SoftwareTestingHelp say "80 = 1980, 2 = February". Wikipedia's IEEE 802 article says the number has **no special meaning**: it was just the next IEEE project number. Also, their question says "OSI model", but 802 is a family of LAN standards, not the OSI model.

### 1.3 Ethernet 🟡
- **Ethernet** = the most widely used **wired LAN** technology, standardised as **IEEE 802.3**. It defines cables and signals (layer 1) and the frame format and MAC addresses (layer 2).
- Speeds are measured in **bits per second**: 10 Mbps (original) → 100 Mbps (Fast Ethernet) → **1 Gbps** (most PCs today) → 10 Gbps and more (servers, data centres).

### 1.4 Wi-Fi 🟡
- **Wi-Fi** = the **wireless LAN**, based on the **IEEE 802.11** standards. Devices talk by radio to an **access point** (Lesson 16) on the 2.4, 5 or 6 GHz bands (Lesson 17). All devices on one channel **share the air**.

### 1.5 CSMA/CD and CSMA/CA (definitions) 🟡
- **CSMA** = **Carrier Sense Multiple Access**: "listen before you talk". Send only when the medium is idle.
- **CSMA/CD** = CSMA with **Collision Detection**: keep listening while sending; if a collision happens, stop, jam, back off, retry. Used by classic **shared, half-duplex Ethernet**.
- **CSMA/CA** = CSMA with **Collision Avoidance**: wait a fixed gap plus a random backoff before sending, and confirm each frame with an **ACK**. Used by **Wi-Fi**.

---

## 2. Why do we need it?
- **Shared medium = collisions.** Without rules, devices would keep talking over each other and nothing would get through.
- **Listening first is not enough.** A signal takes time to travel (**propagation delay**), so a far station may still hear "idle" and start sending. So we also need a way to **recover** (CD) or to **spread devices out** (CA).
- **Wired and wireless are different.** On a cable a station can hear a collision while sending; a radio cannot. So Ethernet and Wi-Fi need different methods.
- **Standards** (IEEE 802.3, 802.11) make sure every vendor's devices follow the same rules.

---

## 3. How does it work?

### 3.1 The Ethernet frame 🟡
```
 ┌──────────┬─────┬──────────┬──────────┬──────┬──────────────────┬─────┐
 │ Preamble │ SFD │ Dest MAC │  Src MAC │ Type │     Payload      │ FCS │
 │   7 B    │ 1 B │   6 B    │   6 B    │ 2 B  │   46 – 1500 B    │ 4 B │
 └──────────┴─────┴──────────┴──────────┴──────┴──────────────────┴─────┘
 └ sent first, not counted ┘ └──────── header 14 B ─────┘                └ trailer
```
| Field | Size | Job |
|---|---|---|
| Preamble + SFD | 7 + 1 B | 1010… pattern that syncs the receiver's clock; SFD (Start Frame Delimiter) = "the frame starts now" |
| Destination MAC | 6 B | Who it is for (Lesson 13). First, so a switch can read it early |
| Source MAC | 6 B | Who sent it (a switch learns from it, Lesson 16) |
| Type (EtherType) | 2 B | Protocol inside: `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP |
| Payload | 46–1500 B | The data, usually an IP packet; padded if shorter than 46 B. 1500 B = Ethernet **MTU** |
| FCS | 4 B | Frame Check Sequence (CRC). Mismatch → frame **dropped** (detects errors, does not fix them) |

**Sizes:** not counting the preamble, **minimum 64 bytes** (14 + 46 + 4) and **maximum 1518 bytes** (14 + 1500 + 4); 1522 with an optional 802.1Q VLAN tag.

### 3.2 CSMA/CD step by step 🟡
```
        ┌─────────────┐
        │ Listen      │◄───────────────────────────────┐
        └──────┬──────┘                                │
         idle? │ no → keep waiting                     │
               ▼ yes                                   │
        ┌─────────────────────────┐                    │
        │ Send + keep listening   │                    │
        └──────┬──────────────────┘                    │
   collision?  │                                       │
       no ─────┴──── yes                               │
       ▼              ▼                                │
   ✔ success    Stop → send JAM (32 bits)              │
                      ▼                                │
                Wait K slots, K random in 0 … 2ⁿ − 1 ──┘
                (n = collisions so far; range capped at 0–1023; give up after 16 tries)
```
1. **Sense:** listen; wait while the cable is busy.
2. **Send and listen:** send the frame and keep listening.
3. **Detect:** if the signal on the cable is not its own → collision → stop at once.
4. **Jam:** send a short **jam signal** (32 bits) so every station notices.
5. **Binary exponential backoff:** after the n-th collision, wait K slot times, K random from 0 to 2ⁿ − 1 (0–1, then 0–3, 0–7 …; the range stops growing at 0–1023). Random → the two stations are unlikely to retry together; doubling → adapts to heavy traffic.
6. **Retry** from step 1; after **16** failed attempts, give up and report an error.

**Why a minimum frame size (64 bytes)?** The sender must still be sending when news of a collision from the far end comes back. So **transmission time ≥ 2 × propagation delay**. Classic Ethernet fixed this "slot time" at **512 bit times = 64 bytes**; shorter frames are padded.

### 3.3 Switched full-duplex Ethernet: no CSMA/CD 🟡 (say this precisely)
- Today each device has its **own cable** to its own **switch port**. Twisted-pair cables have separate wire pairs for each direction.
- So the link is **full duplex** (send and receive at the same time). Nothing is shared → **no collisions** → **CSMA/CD is not used**.
- If two frames go to the same port at once, the switch **buffers** one: that is queuing, not a collision.
- CSMA/CD stays in the standard only for **half duplex** (hubs, old links) and backward compatibility. **10 Gigabit Ethernet and faster define only full-duplex links**, so they have no CSMA/CD at all.

```
 Classic (half duplex)                  Modern (full duplex)
 PC─┐                                   PC ══╗
 PC─┼── HUB  one collision domain        PC ══╬══ SWITCH   each link private,
 PC─┘        → CSMA/CD needed            PC ══╝            both directions at once → no CSMA/CD
```

### 3.4 Why Wi-Fi can't use collision detection 🟡
1. A radio's own signal is **far stronger** than anything it receives, so it **cannot hear a collision while sending**.
2. The **hidden node problem**: laptops A and C both reach the access point but **cannot hear each other** (too far apart, or a wall). Both sense "idle", both send, and the frames **collide at the access point**. Neither knows.
```
   ( A's range )         ( C's range )
     💻 A ───────► 📶 AP ◄─────── 💻 C
     A can't hear C, C can't hear A → both send → 💥 at the AP
```

### 3.5 CSMA/CA step by step 🟡
| Step | What the Wi-Fi device does |
|---|---|
| 1. Sense | Listen to the channel; if busy, wait |
| 2. Wait DIFS | When idle, wait a fixed short gap: **DIFS** (DCF Inter-Frame Space) |
| 3. Random backoff | Pick a random number of slots; count down **only while idle**; if busy, **freeze** the counter (fair: resume later) |
| 4. Send | At zero, send the whole frame |
| 5. ACK | The receiver waits a shorter gap, **SIFS** (Short Inter-Frame Space), and sends an **ACK** |
| 6. No ACK? | Assume a collision; double the backoff range; retry |

```
 channel: [ busy ][DIFS][ backoff 2,1,0 ][   A's DATA   ][SIFS][ACK]
                                          B: busy → freeze at 3, resume later
```
- **Why "avoidance":** the random wait after every busy period spreads devices out **before** they send. It doesn't remove all collisions; ACKs catch the rest. (DCF = Distributed Coordination Function, the basic 802.11 method.)
- **Optional RTS/CTS** 🟢: before a big frame, the sender sends a tiny **RTS (Request To Send)** with the time it needs; the AP replies **CTS (Clear To Send)**, which everyone in the AP's range hears, **including hidden nodes**, so they stay quiet. Then DATA → ACK. It adds overhead, so it is optional (often used only for big frames).

### 3.6 Wi-Fi generation names 🟢
In October 2018 the **Wi-Fi Alliance** introduced generation numbers:

| Name | IEEE standard | Bands |
|---|---|---|
| Wi-Fi 4 | 802.11n | 2.4 + 5 GHz |
| Wi-Fi 5 | 802.11ac | 5 GHz |
| **Wi-Fi 6** | **802.11ax** | 2.4 + 5 GHz |
| Wi-Fi 6E | 802.11ax extended to **6 GHz** | adds 6 GHz |
| Wi-Fi 7 | 802.11be | 2.4 + 5 + 6 GHz (Wi-Fi CERTIFIED 7 launched January 2024) |

Older 802.11a/b/g got no number (802.11b/g: 2.4 GHz; 802.11a: 5 GHz). "Wi-Fi 5" is a generation, not "5 GHz". All of them use CSMA/CA.

---

## 4. Real-world example
**A classroom discussion = CSMA/CD.** Everyone listens before speaking (carrier sense). If two students start at the same moment, both hear it (collision detection), both stop, and each waits a random moment before trying again (backoff).

**A walkie-talkie group in a big building = CSMA/CA.** You can't hear others while you are pressing the button, and two people on different floors may not hear each other (hidden nodes). So everyone waits a moment after the channel goes quiet, and the receiver says "received" (ACK). Optionally the base station announces "channel reserved for Raj" (RTS/CTS).

**Your laptop today:** at your desk it is plugged into a switch: full-duplex Ethernet, no collisions. In the cafeteria it uses Wi-Fi: CSMA/CA with ACKs, sharing the channel with everyone nearby.

---

## 5. Practical relevance (for a software engineer)
- **Wired vs Wi-Fi for servers, CI machines, video calls, online exams:** switched Ethernet gives stable speed and delay; Wi-Fi shares the air, waits, retries and gets interference, so delay can jump (**jitter**). This is why data centres are wired.
- **Ethernet MTU = 1500 bytes** affects packet sizes: TCP's MSS over Ethernet is 1460 bytes. VPN tunnels add headers, which is why MTU problems show up in VPN debugging.
- `ipconfig /all` (Windows) or `ip link` (Linux) shows your Ethernet and Wi-Fi adapters, their MAC addresses and the MTU. On Windows, `netsh wlan show interfaces` shows the Wi-Fi radio type (for example 802.11ax) and channel.
- **Crowded Wi-Fi** (conference halls, hostels) is slow mainly because many devices take turns on the same channel with CSMA/CA.

---

## 6. Important differences

### 6.1 CSMA/CD vs CSMA/CA 🔴 (the Deloitte question)
| Feature | CSMA/CD | CSMA/CA |
|---|---|---|
| Full form | Carrier Sense Multiple Access with **Collision Detection** | Carrier Sense Multiple Access with **Collision Avoidance** |
| Main idea | Detect a collision **after** it happens; recover fast | Try to **prevent** collisions **before** they happen |
| Used in | **Wired** Ethernet, IEEE **802.3** (shared / half duplex) | **Wireless** LAN, IEEE **802.11** (Wi-Fi) |
| Listens while sending? | **Yes** (that is how it detects) | **No** (a radio can't) |
| On a collision | Stop, **jam signal**, binary exponential backoff, retry | Sender doesn't see it; **no ACK** → back off (bigger range), retry |
| Before sending | Send as soon as the medium is idle | **DIFS + random backoff** even when idle; optional **RTS/CTS** |
| Acknowledgement | No link-layer ACK | **ACK for every frame** |
| Hidden node problem | Not an issue on a cable | Exists; RTS/CTS helps |
| Today | Mostly historical: switched **full-duplex** Ethernet doesn't use it | Used in **every** Wi-Fi network |

### 6.2 Ethernet vs Wi-Fi 🟡
| | Ethernet | Wi-Fi |
|---|---|---|
| IEEE standard | 802.3 | 802.11 |
| Medium | Cable (twisted pair, fibre) | Radio (2.4 / 5 / 6 GHz) |
| Duplex | Full duplex to a switch | Half duplex: one sender at a time per channel |
| Access method | CSMA/CD only on old shared links; none needed when switched | CSMA/CA |
| Link-layer ACK | No | Yes |
| Strengths | Stable speed, low delay, more secure | Mobility, no cables |

### 6.3 Half duplex vs full duplex 🟡
| | Half duplex | Full duplex |
|---|---|---|
| Meaning | Both directions, one at a time (walkie-talkie) | Both at the same time (phone call) |
| Collisions | Possible (shared collision domain) | None (private link) |
| Access rule | CSMA/CD (hub Ethernet) / CSMA/CA (Wi-Fi) | Not needed |
| Example | PCs on a hub; Wi-Fi | PC ↔ switch port |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "CSMA/CD and CSMA/CA are access methods that let many devices share one medium. Both listen before sending. CSMA/CD, used by classic wired Ethernet, keeps listening while sending; if it detects a collision it stops, sends a jam signal and retries after a random backoff. CSMA/CA, used by Wi-Fi, can't detect collisions, so it tries to avoid them with a random backoff before sending, and it relies on an ACK to confirm delivery."

### 🗣️ 30-second answer: "CSMA/CD vs CSMA/CA?"
> "Both are carrier sense multiple access methods: listen first, send only if the medium is idle. CSMA/CD means collision detection. It's from IEEE 802.3 Ethernet. A station listens while it sends; if it detects a collision, it stops, sends a jam signal, and waits a random time using binary exponential backoff before retrying. CSMA/CA means collision avoidance, used in 802.11 Wi-Fi. A radio can't hear a collision while transmitting, and hidden nodes make it worse, so a station waits a fixed gap plus a random backoff before sending, and the receiver sends back an ACK. No ACK means retry. It can optionally use RTS/CTS to reserve the channel. One important point: modern switched Ethernet is full duplex, so it has no collisions and doesn't use CSMA/CD any more."

### 🗣️ 20-second answer: "What is the role of the IEEE?"
> "The IEEE is a professional body that writes technical standards. In networking, its 802 committee defines LAN standards at the physical and data link layers, so equipment from different vendors works together. The best-known ones are 802.3 for Ethernet, 802.11 for Wi-Fi and 802.15 for wireless personal area networks."

### ❓ Most asked questions (ordered by how many lists we found them in)
**Q1. What is the role of the IEEE in networking?** (6 lists: Deloitte page, Guru99, lets-code, Edureka, SoftwareTestingHelp, computernetworkingnotes) Writes standards; IEEE 802 = LAN/MAN standards for layers 1–2: 802.3 Ethernet, 802.11 Wi-Fi, 802.15 wireless PAN, 802.1Q VLAN.

**Q2. Difference between CSMA/CD and CSMA/CA?** (4 lists: Deloitte page, Guru99, Edureka, lets-code) CD = detect after (wired 802.3, listens while sending, jam + backoff, no ACK). CA = avoid before (802.11, DIFS + random backoff, ACK per frame, optional RTS/CTS).

**Q3. What is Ethernet?** (3 lists: Guru99, SoftwareTestingHelp, Edureka) The standard wired LAN (IEEE 802.3), layers 1–2, frames with MAC addresses and FCS; 100 Mbps / 1 Gbps / 10 Gbps+; today switched and full duplex.

**Q4. Why is it called 802.xx?** (2 lists: Guru99, SoftwareTestingHelp) It is the IEEE 802 family of LAN standards (not the OSI model). Popular answer "Feb 1980"; Wikipedia says the number was just the next project number.

**Q5. Which mechanism does Ethernet use to handle collisions? Which access method does 802.11 use?** (computernetworkingnotes) Ethernet (shared): CSMA/CD. Wi-Fi: CSMA/CA.

**Q6. Half duplex vs full duplex?** (Unstop Q33; IndiaBIX MCQs) Half: one direction at a time, shared, collisions, CSMA/CD. Full: both at once, switched link, no collisions.

**Q7. What is the hidden node problem?** Two stations reach the AP but can't hear each other; both send; collision at the AP. RTS/CTS helps.

**Q8. Minimum / maximum Ethernet frame size and why a minimum?** 64 / 1518 bytes; transmission time ≥ 2 × propagation delay.

### 🔁 Follow-up questions interviewers may ask
- Does your office switched Ethernet use CSMA/CD? → No: full duplex, no collisions.
- Why can't Wi-Fi use collision detection? → Own signal drowns others; hidden nodes collide at the AP.
- What is the jam signal? → 32-bit signal so all stations notice the collision.
- What is binary exponential backoff? → After the n-th collision wait K slots, K random in 0…2ⁿ−1 (max 1023), give up after 16 tries.
- Are RTS/CTS always used? → No, optional.
- What are Wi-Fi 6 and 7? → 802.11ax (6E adds 6 GHz) and 802.11be.
- Does CSMA/CA remove all collisions? → No, it makes them less likely; ACK + retry handle the rest.

### ⚠️ Common mistakes / misunderstandings
- "All Ethernet uses CSMA/CD today." → Only **classic shared, half-duplex** Ethernet. Switched full duplex doesn't; 10 Gbps+ has no half duplex at all.
- "Wi-Fi uses CSMA/CD" or "Wi-Fi is 802.3." → Wi-Fi is **802.11** and uses **CSMA/CA**.
- "CSMA/CA has no collisions." → It reduces them.
- "CSMA/CA = RTS/CTS." → RTS/CTS is an optional add-on; the core is DIFS + random backoff + ACK.
- Mixing payload size (46–1500 B) with frame size (64–1518 B).
- "FCS corrects errors." → It only detects; the frame is dropped.
- "Wi-Fi 5 = 5 GHz." → Wi-Fi 5 = 802.11ac.

---

## 8. GATE / Govt exam corner 🎯 (short, optional reading)
- **ALOHA** (University of Hawaii, operational 1971): send whenever you have data; no ACK → wait a random time and resend. No carrier sense.
  - **Pure ALOHA:** vulnerable period **2T**; S = G·e^(−2G); maximum **1/(2e) ≈ 18.4%** at G = 0.5.
  - **Slotted ALOHA:** send only at slot starts; vulnerable period **T**; S = G·e^(−G); maximum **1/e ≈ 36.8%** at G = 1.
  - G = offered load (attempts per frame time); S = throughput (successful frames per frame time).
- **CSMA/CD minimum frame:** L_min = 2 × B × d / v (B = bandwidth, d = length, v = signal speed).
  - **GATE IT 2005 Q71:** 1 Gbps, 1 km, v = 2×10⁸ m/s → Tp = 5 µs → L_min = 2 × 5 µs × 10⁹ = **10000 bits**.
  - Classic 10 Mbps Ethernet: slot time 512 bit times = **51.2 µs** → 64 bytes.
  - Fixed minimum frame + 10× bandwidth → maximum length about 10× shorter.
- **Backoff:** after the n-th collision K ∈ {0 … 2ⁿ − 1}, capped at 1023 (n ≥ 10); abort after 16 attempts.
- 🟢 **Persistence (MCQ names):** 1-persistent (send as soon as idle; classic Ethernet), non-persistent (if busy, wait a random time before sensing again), p-persistent (if idle, send with probability p; slotted channels).

---

## 9. Watch it visually
| Resource | What you will see / why it helps |
|---|---|
| [TU Berlin: interactive CSMA/CA animation](https://www.tkn.tu-berlin.de/teaching/rn/animations/csma/) | Stations A, B, C and an AP with backoff counters, RTS/CTS/DATA/ACK frames, and a "hidden terminal" mode. Click a station to send. Checked: the page is an interactive CSMA/CA animation. |
| [Wikipedia: CSMA/CD](https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_detection) | The procedure, the jam signal, and the note that modern switched Ethernet doesn't need CSMA/CD. |
| [YouTube search: "CSMA/CD vs CSMA/CA animation"](https://www.youtube.com/results?search_query=CSMA%2FCD+vs+CSMA%2FCA+animation) | ⚠️ **Search link** (a specific video was not verified). Animated comparisons. |
| [YouTube search: "hidden node problem RTS CTS"](https://www.youtube.com/results?search_query=hidden+node+problem+RTS+CTS+explained) | ⚠️ **Search link**. Hidden terminal diagrams. |
| [YouTube search: "pure ALOHA vs slotted ALOHA efficiency"](https://www.youtube.com/results?search_query=pure+aloha+vs+slotted+aloha+efficiency) | ⚠️ **Search link**. For GATE derivations. |
| 🎬 [Animated lesson on our site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/) | 7 voiced scenes: shared-cable collision, Ethernet frame, CSMA/CD, full duplex, hidden node, CSMA/CA, RTS/CTS. |

(The Kurose & Ross animation site at gaia.cs.umass.edu could not be reached during research, so no link from it is given.)

---

## 10. Quick revision
1. **Shared medium → collisions → rules needed** (multiple access, MAC sublayer of layer 2).
2. **IEEE 802** writes LAN standards: **802.3 = Ethernet**, **802.11 = Wi-Fi**, 802.15 = wireless PAN.
3. **Ethernet frame:** preamble+SFD · dest MAC · src MAC · type · payload 46–1500 · FCS. Frame **64–1518 B**.
4. **CSMA/CD** (wired, shared, half duplex): listen → send while listening → detect → jam → binary exponential backoff → retry. **Not used on switched full-duplex links.**
5. **CSMA/CA** (Wi-Fi): sense → DIFS → random backoff (freeze when busy) → send → ACK; optional RTS/CTS for hidden nodes. Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be.

---

## 11. Practice
👉 Go to [practice.md](practice.md). Answers are not given. Try first, then check with the [question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/questions.html) (64 questions).
