<!-- Folder: Lesson 28 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Two overloads: the receiver's buffer vs a router's queue | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#two) |
| 2. Congestion collapse: more traffic, less useful data | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#congestion) |
| 3. The sender's real limit: min(rwnd, cwnd) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window) |
| 4. Slow start: cwnd doubles every round trip | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#slowstart) |
| 5. The cwnd sawtooth: slow start, ssthresh, AIMD, loss (Reno) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases) |
| 6. Two loss signals: 3 duplicate ACKs vs a timeout | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss) |
| 📋 **Question bank: 63 questions** (interview, cwnd drills, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

---

# Lesson 28: Flow Control vs Congestion Control (TCP) 🟡 IMPORTANT · 🎯 GATE favourite

## 0. In one line
**Flow control** stops a sender from overflowing the **receiver** (the receiver advertises its free buffer space, the **receive window, rwnd**), while **congestion control** stops senders from overloading the **network** (each sender keeps a **congestion window, cwnd**, and changes it with **slow start, congestion avoidance and AIMD** when it sees loss). A TCP sender may have at most **min(rwnd, cwnd)** bytes in flight.

> Recap: Lesson 20 built the **sliding window**, showed TCP's receive window shrinking to zero, and gave a one-row preview of flow vs congestion control. Lesson 25 listed both as transport-layer services. Lesson 26 showed the **Window** field, the ECE/CWR flags, duplicate ACKs and **fast retransmit**. Lesson 27 showed that UDP has neither. This lesson finishes the story: **why the network needs its own control, and exactly how TCP's congestion window grows and shrinks**. It is part of **Module 5 · Transport Layer**.

> 📌 **How important is this?** Honestly: **medium for company interviews, high for GATE.** None of the company pages we opened (placementpreparation.io for Capgemini, Deloitte and Cognizant GenC; heynatively's TCS guide) asks it, and the big fresher lists (GUVI, underratedcoder, Tecmint, Simplilearn, SoftwareTestingHelp, Unstop, Guru99, Edureka) only mention flow or congestion control inside TCP vs UDP answers. The deeper lists do ask it: Masai School, GeeksforGeeks (six questions), PrepInsta's FAQ, PyNet Labs and Final Round AI. In **GATE CSE**, a cwnd question appeared in 2008, 2012, 2014, 2018, 2020, 2024 and twice in 2026, plus token-bucket numericals in 2008 and 2016. So: for interviews, learn **the difference (section 6)** and **the phases in words (section 3)**; practise the **numericals (section 8)** if you take GATE.

> 📌 **Asked as:** "What is the difference between flow control and congestion control?" (Masai School Q20) · "Differentiate Between Flow Control and Congestion Control" (GeeksforGeeks Q69) · "Explain TCP congestion control, including Slow Start, Congestion Avoidance, and AIMD." (GeeksforGeeks Q14) · "Explain how congestion control works in TCP." (PrepInsta FAQ) · "Explain how does TCP try to avoid network meltdown?" (PyNet Labs Q15) · "What is the difference between the congestion window (cwnd) and the receive window (rwnd)?" (GeeksforGeeks Q13) · "Explain the concept of flow control in TCP." (Final Round AI Q21) · "Explain TCP retransmission, Retransmission Timeout (RTO), Fast Retransmit, and Fast Recovery." (GeeksforGeeks Q12) · "Compare Tahoe, Reno, New Reno, and Cubic TCP" (GeeksforGeeks Q16) · "What is Explicit Congestion Notification (ECN)?" (GeeksforGeeks Q15) · "When a switch is said to be congested?" (IndiaBIX Q18). These are third-party prep sites, not the companies themselves.

---

## 1. What is it? 🔴

Two words first:
- **Buffer** = a small area of memory that holds data until it can be used. A receiver keeps arriving bytes in its **receive buffer** until the app reads them (Lesson 20).
- **Queue** = a router's buffer for packets waiting to go out on a link. A router can only send as fast as its outgoing link allows.

| | Flow control | Congestion control |
|---|---|---|
| Protects | The **receiver** (its buffer) | The **network** (router queues, links) |
| TCP variable | **rwnd** (receive window) | **cwnd** (congestion window) |
| Set by | The receiver, and **sent** in every segment (Window field) | The sender, **kept privately** (never sent) |
| How the sender knows | The receiver tells it exactly | The sender **guesses** from loss, delay or ECN marks |

- **Flow control** = the receiver limits how much the sender may send before waiting for an acknowledgement, so the receiver's buffer never overflows.
- **Congestion control** = each sender limits how much it puts into the network, so router queues don't overflow and the network doesn't collapse.
- RFC 5681: "The minimum of cwnd and rwnd governs data transmission."

---

## 2. Why do we need it? 🔴

A sender can be "too fast" in **two different ways**:

```
 Problem 1: RECEIVER too slow               Problem 2: NETWORK too busy
                                             💻 ─┐
 🗄️ fast server ──► 📱 phone                  📱 ─┼──► 🔀 router ══ one link ══► 🗄️
                    [■][■][■][■] buffer full  🖥️ ─┘    [■■■■■] queue full
                    → new data dropped                  → packets dropped
 Fix: receiver says "room left" (rwnd)       Fix: senders sense loss and slow down (cwnd)
```

- **Problem 1** is easy: the receiver knows its own buffer and can say the number.
- **Problem 2** is hard: the routers are shared by many unrelated connections, and nobody tells each sender the right speed. Each TCP sender must work it out by itself.

### What is congestion? 🟡
- **Congestion** = more traffic arrives at a router or switch than its outgoing link can carry. The extra waits in the queue (**delay grows**); when the queue is full, new packets are **dropped**. IndiaBIX (Q18, "When a switch is said to be congested?"): it "will eventually run out of buffer space, and some packets will have to be dropped".
- A Testbook MCQ asks why congestion happens at all: because routers and switches have **queues**.
- **Congestion collapse** = the network is fully busy but very little *useful* data gets through: dropped packets are resent, resends add load, more packets drop. Princeton COS 461: an "increase in load that results in a decrease in useful work done".
- **It really happened:** "In October of '86, the Internet had the first of what became a series of 'congestion collapses'", and throughput between LBL and UC Berkeley "dropped from 32 Kbps to 40 bps" (Jacobson and Karels, *Congestion Avoidance and Control*, 1988). Their fixes, including slow start, became TCP congestion control. RFC 2914: "It is these TCP congestion avoidance algorithms that prevent the congestion collapse of today's Internet."
- 🟢 **Bufferbloat:** with very large router buffers, loss-based TCP keeps them full, so delay becomes huge (Google's BBR paper).

```
 goodput (useful data)
   ▲            ___________________  with congestion control: stays near capacity
   │          /‾ ‾ ‾ ‾ ‾ ‾ ‾ ‾ ‾ ‾ ‾  link capacity
   │        /    ╲
   │      /        ╲___  without it: congestion collapse
   │    /               ╲___
   └───────────────────────────► offered load (shape only, not measured data)
```

---

## 3. How does it work?

### 3.1 Flow control in TCP: the receive window 🟡 (recap + what is new)
Lesson 20 animated this (buffer fills → rwnd shrinks → rwnd = 0 → sender pauses). The exact rules:
- **rwnd = free space in the receive buffer** = buffer size − bytes received but not yet read by the app. Carried in the 16-bit **Window** field of **every** segment the receiver sends (usually on an ACK: piggybacking).
- **Zero window:** the sender stops sending data but keeps the connection open, and sends small **zero-window probes** (RFC 9293 MUST-36: "Probing of zero (offered) windows MUST be supported"), first after about one RTO, then with exponentially growing gaps. When space frees up, sending resumes.
- 🟢 **Window scaling:** 16 bits → at most 65,535 bytes (RFC 7323: "2^16 = 64 KiB"). The Window Scale option (only in SYN segments) multiplies by up to 2^14 → about 1 GiB.
- 🟢 **Silly window syndrome:** RFC 9293: "a stable pattern of small incremental window movements resulting in extremely poor TCP performance". Both sides avoid it; Nagle's algorithm helps the sender.

### 3.2 rwnd vs cwnd: the real limit 🔴

| | rwnd | cwnd |
|---|---|---|
| Protects | Receiver's buffer | The network |
| Decided by | **Receiver** (free buffer space) | **Sender** (estimate of network capacity) |
| In the TCP header? | **Yes** (Window field) | **No** (sender's memory only) |
| Changes when | App reads (grows) / data piles up (shrinks) | ACKs arrive (grows) / loss detected (shrinks) |
| RFC 5681 | "a receiver-side limit on the amount of outstanding data" | "a sender-side limit on the amount of data the sender can transmit into the network" |

```
 limit              = min(rwnd, cwnd)
 can send right now = min(rwnd, cwnd) − bytes already in flight

 Testbook MCQ: buffer 20,000 B, 6,000 B unread → rwnd 14,000; cwnd 12,000
               → limit 12,000; 3,000 in flight → 9,000 more bytes
```

- 🟡 Throughput ≈ window ÷ RTT. A 65,535-byte window on a 100 ms path allows at most about 5.24 Mbps. (Bandwidth-delay product: Lesson 40.)

### 3.3 Slow start 🔴
- **MSS** (maximum segment size, Lesson 26) = most data bytes in one segment. cwnd is often counted in MSS ("segments").
- **Why:** RFC 5681: "Beginning transmission into a network with unknown conditions requires TCP to slowly probe the network to determine the available capacity."
- **Rule:** for every ACK of new data, **cwnd += 1 MSS** (RFC 5681: "cwnd += min (N, SMSS)"). One ACK per segment → cwnd **doubles every RTT**: 1, 2, 4, 8… (**exponential**; GATE 2008).
- **Why "slow"?** It starts small instead of sending a whole receive window at once, which is what TCP did before congestion control (Princeton COS 461: "Led to congestion collapse!"). The same slides call it "really 'fast start'".
- **Starting value:** textbooks/GATE use **1 MSS**. RFC 5681 allows 2–4 segments (depending on segment size); RFC 6928 (experimental) allows up to **10**. A Windows 11 PC we checked uses 10.
- **Runs:** at the start of a connection, after a **timeout**, and (in some implementations 🟢) after an idle period. **Stops** at **ssthresh** or on loss.

```
 RTT 1:  ─1 seg─►      1 ACK  → cwnd 1 + 1 = 2
 RTT 2:  ─2 segs─►     2 ACKs → cwnd 2 + 2 = 4
 RTT 3:  ─4 segs─►     4 ACKs → cwnd 4 + 4 = 8
 RTT 4:  ─8 segs─►     ... until cwnd reaches ssthresh
```

### 3.4 ssthresh, congestion avoidance and AIMD 🔴 (most asked mechanism)
- **ssthresh (slow start threshold)**: RFC 5681: "The slow start algorithm is used when cwnd < ssthresh, while the congestion avoidance algorithm is used when cwnd > ssthresh" (either when equal). First value "SHOULD be set arbitrarily high"; exams give one.
- **Congestion avoidance:** about **+1 MSS per RTT** (RFC 5681: "cwnd += SMSS*SMSS/cwnd" per ACK ≈ "roughly 1 full-sized segment per round-trip time"). Linear.
- **On loss:** ssthresh = about half of what was in flight (RFC 5681: "ssthresh = max (FlightSize / 2, 2*SMSS)"); cwnd → ssthresh after 3 duplicate ACKs (Reno), → 1 MSS after a timeout.
- **AIMD = Additive Increase, Multiplicative Decrease**: +1 MSS per RTT, halve on loss. Princeton COS 461: "AIMD: A necessary condition for stability of TCP". Gives the **sawtooth** and fair sharing.

```
 TCP Reno, cwnd in segments, one value per RTT (checked by script)

 RTT     1  2  3  4  5 |  6  7  8  9 | 10 11 12 | 13 14 15 16 | 17 18
 cwnd    1  2  4  8 16 | 17 18 19 20 | 10 11 12 |  1  2  4  6 |  7  8
 phase   slow start     | cong. avoid.| cong. av.| slow start  | cong. av.
 ssthresh 16 ...........................|10 ......| 6 ..................
                        3 dup ACKs in RTT 9 ↑    timeout in RTT 12 ↑
 (RTT 16: doubling 4 would give 8, but ssthresh = 6, so cwnd stops at 6)
```

- RFC 5681's four algorithms: **slow start, congestion avoidance, fast retransmit, fast recovery**. RFC 9293 says a TCP endpoint "MUST implement the basic congestion control algorithms slow start, congestion avoidance". ("Data fragmentation" is **not** one; Testbook MCQ trap.)

### 3.5 Reacting to loss: 3 duplicate ACKs vs timeout 🔴

| Signal | What it tells TCP | TCP Reno | TCP Tahoe |
|---|---|---|---|
| **3 duplicate ACKs** | One segment missing, later ones still arrive → **mild** | **Fast retransmit**; ssthresh = cwnd/2; cwnd = ssthresh (**fast recovery**); congestion avoidance | Fast retransmit; ssthresh = cwnd/2; **cwnd = 1**; slow start |
| **Timeout** (RTO expires) | Nothing came back → **severe** | ssthresh = cwnd/2; **cwnd = 1**; slow start | Same |

- **Duplicate ACK** = an ACK repeating the same number because a segment is missing (Lesson 26). RFC 5681: the receiver "SHOULD send an immediate duplicate ACK when an out-of-order segment arrives". TCP waits for **three** because one or two can come from reordering.
- **Fast retransmit** "uses the arrival of 3 duplicate ACKs" to resend at once, without waiting for the timer.
- **Fast recovery:** no slow start, because duplicate ACKs show "that segments are most likely leaving the network" (RFC 5681). In detail: cwnd = ssthresh + 3 MSS, +1 MSS per further duplicate ACK, then "deflate" to ssthresh when new data is ACKed. Exams simplify this to "cwnd halves".
- **Timeout:** RFC 5681: cwnd "MUST be set to no more than the loss window, LW, which equals 1 full-sized segment". Princeton COS 461: timeout → "start over with a low CWND"; triple duplicate ACK → "react less aggressively (halve CWND)".
- 🟡 **Wireless caveat** (GeeksforGeeks Q17): classic TCP treats every loss as congestion, even a Wi-Fi radio error. Wi-Fi's own retransmissions, SACK, ECN and algorithms like BBR that do not rely on loss reduce this.

### 3.6 Tahoe, Reno, NewReno, CUBIC, BBR, ECN 🟡 Tahoe/Reno · 🟢 the rest

| Algorithm | Key idea | Where you meet it |
|---|---|---|
| **Tahoe** 🟡 | Slow start + congestion avoidance + fast retransmit; on **any** loss, cwnd = 1 | Textbooks, exams |
| **Reno** 🟡 | Tahoe + **fast recovery** (3 dup ACKs → halve; timeout → 1) | The behaviour RFC 5681 standardises (the RFC does not use the name); "reno" is always available in Linux |
| **NewReno** 🟢 | Better fast recovery when several segments of one window are lost ("partial acknowledgments") | RFC 6582 |
| **CUBIC** 🟢 | cwnd grows as a **cubic function of time** since the last loss; cuts to **70%** (β = 0.7); built for fast, long-distance links | RFC 9438 (2023): default "in the Linux, Windows, and Apple stacks"; Linux default since 2.6.19 (Wikipedia) |
| **BBR** 🟢 | "Bottleneck Bandwidth and Round-trip propagation time": **not loss-based**; measures delivery rate and RTT and paces to that | Google: "powers TCP traffic from google.com", improved YouTube throughput "by 4 percent on average globally"; in Linux since 4.9 |
| **ECN** 🟢 (helper) | Router **marks** instead of dropping; receiver echoes with **ECE**; sender cuts cwnd and replies **CWR** | RFC 3168: treat the mark "just as a congestion loss"; both ends must support it |

> Sources disagree on Windows: Wikipedia's congestion-control page still names Compound TCP, while RFC 9438 and Microsoft's networking blog ("Windows Transport converges on two Congestion Providers: Cubic and LEDBAT", November 2018) say CUBIC is the default on updated Windows 10 and Windows Server 2019; the Windows 11 PC we checked reports "cubic".

---

## 4. Real-world example

| Situation | What TCP is doing |
|---|---|
| A big download starts slowly, then speeds up | **Slow start**: cwnd doubles each RTT from its initial window |
| Your download slows when roommates start streaming 4K | **Congestion control**: the shared home link is full; losses or delay cut cwnd (AIMD) |
| A server sends to a phone whose app has frozen | **Flow control**: rwnd falls to 0, the sender pauses and probes |
| Many small API calls feel slow on new connections | Each new connection starts in slow start; reuse connections (keep-alive, Lesson 31) and put servers close to users (CDN, Lesson 41) |
| A video call over UDP lowers quality on a bad network | Not TCP: the app's own rate control does the congestion job (Lesson 27) |

**Everyday picture:** filling a bottle through a funnel. If the **bottle** is nearly full you slow down (flow control). If the **funnel's** narrow neck can't drain fast enough, water overflows the funnel even though the bottle has room (congestion).

---

## 5. Practical relevance (software engineering)

Real output from a Windows 11 PC (December 2026):

```
 C:\> netsh int tcp show supplemental
 Minimum RTO (msec)                  : 300
 Initial Congestion Window (MSS)     : 10        ← starts slow start at 10 segments
 Congestion Control Provider         : cubic     ← the algorithm
 C:\> netsh int tcp show global      (relevant lines)
 Receive Window Auto-Tuning Level    : normal    ← rwnd size tuned automatically
 ECN Capability                      : disabled
```

- **Linux** (from the docs; not run here): `ss -ti` shows per-connection TCP info: algorithm name (ss man page: "the default congestion algorithm is "cubic""), `cwnd:`, `ssthresh:`, `rtt:`. `sysctl net.ipv4.tcp_congestion_control` shows the algorithm for new connections; "reno" is always available (kernel docs).
- **Why it matters:** short transfers spend most of their time in slow start, so connection reuse and nearby servers matter; a slow consumer (app not reading its socket) shows up as a zero window, not as "network slowness"; UDP-based apps must do their own congestion control (QUIC has its own).

---

## 6. Important differences 🔴 (most asked)

| Point | Flow control | Congestion control |
|---|---|---|
| Protects | The **receiver** (its buffer) | The **network** (routers, links) |
| Problem | Sender faster than the receiver can read | Too much total traffic on shared links |
| Scope | One sender ↔ one receiver | Whole path, shared by many connections |
| Who signals | Receiver, **explicitly** (states free space) | Nobody directly: sender **infers** from loss, delay, ECN |
| TCP variable | **rwnd**, in the Window field of every segment | **cwnd**, kept only in the sender |
| TCP mechanisms | Sliding window, zero-window probes, window scaling | Slow start, congestion avoidance (AIMD), fast retransmit, fast recovery; Reno, CUBIC, BBR |
| Layer | Data link (neighbours, Lesson 20) and transport (TCP, end to end) | Transport (TCP at end hosts), helped by the network layer (queues, drops, ECN) |
| If missing | Receiver buffer overflows; data dropped and resent | Router queues overflow; at worst **congestion collapse** |
| Together | Sender may have at most **min(rwnd, cwnd)** in flight | |

> Sources differ on details. GeeksforGeeks' comparison says flow control is "typically used in data link layer" and congestion control "is applied in network and transport layer"; for TCP, both run at the transport layer. A Cisco-style IndiaBIX MCQ lists "congestion avoidance" as a *type of flow control* (with buffering and windowing). In TCP they are separate mechanisms with separate windows: answer the MCQ as it expects, but explain the TCP view in interviews.

**Slow start vs congestion avoidance:** cwnd < ssthresh vs ≥ ssthresh; +1 MSS per ACK (doubles per RTT) vs +1 MSS per RTT; exponential vs linear.

**Tahoe vs Reno:** same on timeout (cwnd = 1); on 3 duplicate ACKs Tahoe → cwnd = 1, Reno → halve (fast recovery).

---

## 7. Interview preparation

### ✅ Interview definitions (say them like this)
> "Flow control is a mechanism that stops a fast sender from overwhelming a slow receiver. In TCP the receiver advertises its free buffer space as the receive window, and the sender never sends more than that without an acknowledgement."

> "Congestion control is a mechanism that stops senders from overloading the network. In TCP each sender keeps a congestion window, grows it with slow start and congestion avoidance, and cuts it when it detects loss."

### 🗣️ 30-second answer: "Flow control vs congestion control?"
> "Flow control protects the receiver; congestion control protects the network. In flow control, the receiver tells the sender how much free buffer space it has, using the receive window in every TCP segment, so a fast sender cannot overflow a slow receiver. Congestion control is about the routers in between, which are shared by many senders. Nobody tells the sender the right speed, so TCP keeps its own congestion window: it starts with slow start, doubling every round trip up to a threshold, then grows by one segment per round trip, and halves on loss. That's AIMD. The sender always sends at most the smaller of the two windows."

### 🗣️ 30-second answer: "Explain how TCP congestion control works."
> "TCP keeps a congestion window at the sender, which limits how much unacknowledged data it can have in the network. A new connection starts with a small window in slow start: it adds one segment for every acknowledgement, so the window doubles every round trip. When it reaches the slow start threshold, it switches to congestion avoidance and adds just one segment per round trip. If three duplicate acknowledgements arrive, TCP Reno does a fast retransmit, halves the window and continues, which is fast recovery. If a timeout happens, it sets the threshold to half, drops the window to one segment and starts slow start again. This additive-increase, multiplicative-decrease pattern, AIMD, gives the sawtooth shape and keeps the network stable. And the sender always sends the minimum of the congestion window and the receiver's window."

### ❓ Most asked questions (ordered by how many lists we found them in)
1. **What is the difference between flow control and congestion control?** (Masai School Q20, GeeksforGeeks Q69 + a dedicated GeeksforGeeks article) → Flow: protects receiver, rwnd stated by the receiver. Congestion: protects network, cwnd guessed by the sender from loss/delay. Sender limit = min(rwnd, cwnd).
2. **Explain TCP congestion control: slow start, congestion avoidance, AIMD.** (GeeksforGeeks Q14, PrepInsta FAQ, PyNet Labs Q15) → Slow start: +1 MSS per ACK, doubles per RTT until ssthresh. Congestion avoidance: +1 MSS per RTT. 3 dup ACKs → halve (Reno); timeout → ssthresh = cwnd/2, cwnd = 1, slow start. AIMD → sawtooth.
3. **cwnd vs rwnd?** (GeeksforGeeks Q13) → rwnd: receiver, free buffer, in the Window field. cwnd: sender only, network estimate, not in the header. Use min.
4. **Explain flow control in TCP.** (Final Round AI Q21; IndiaBIX Q64) → rwnd in every segment; unacked data ≤ rwnd; zero window → pause + probes.
5. **Fast retransmit and fast recovery?** (GeeksforGeeks Q12) → 3 dup ACKs → resend at once; then Reno halves cwnd and continues without slow start.
6. **Tahoe vs Reno vs NewReno vs CUBIC?** (GeeksforGeeks Q16) → Tahoe: any loss → 1. Reno: fast recovery. NewReno: several losses per window. CUBIC: cubic growth, 0.7 cut, default in Linux/Windows/Apple.
7. **What is congestion? When is a switch congested?** (IndiaBIX Q18) → arrivals exceed link capacity long enough → buffer runs out → drops.
8. 🟢 **What is ECN?** (GeeksforGeeks Q15) → routers mark instead of drop; ECE/CWR flags; congestion signalled without loss.

### 🔁 Follow-up questions
- **Why is it called "slow" start if it doubles?** → It starts small instead of blasting a whole window; growth is exponential.
- **What is ssthresh?** → The switch point between slow start and congestion avoidance; starts very high, set to ~half the flight size on loss.
- **Why does a timeout cut more than 3 dup ACKs?** → Dup ACKs prove later segments arrive (mild); timeout = nothing arrives (severe).
- **Why three duplicate ACKs, not one?** → One or two can be reordering.
- **Is cwnd in the TCP header?** → No. Only rwnd (Window field).
- **rwnd = 0?** → Sender pauses, keeps the connection, sends zero-window probes with growing gaps.
- **Does UDP do congestion control?** → No; the app (or QUIC) must.
- 🟢 **What is BBR?** → Google's model-based control (bandwidth + RTT, not loss); used for google.com and YouTube; Linux since 4.9.
- **Congestion loss vs Wi-Fi loss?** (GeeksforGeeks Q17) → Classic TCP can't tell; Wi-Fi retransmissions, SACK, ECN, BBR help.

### ⚠️ Common mistakes
- Swapping the two: **receiver → flow; network → congestion.**
- "Slow start grows slowly/linearly." It grows **exponentially**; linear is congestion avoidance.
- "cwnd is sent in the header / set by the receiver." It is the **sender's** private variable.
- "On any loss, cwnd goes to 1." True for Tahoe and timeouts; **Reno halves** on 3 duplicate ACKs.
- Using the **larger** of rwnd and cwnd, or their sum. It is the **minimum**.
- "Routers run TCP congestion control." TCP runs in the end hosts; routers queue, drop or mark (ECN).
- Forgetting the **ssthresh cap** in numericals: slow start stops **at** ssthresh.
- "AIMD = add and multiply." It is additive **increase**, multiplicative **decrease**.

---

## 8. GATE / Govt exam corner 🎯 (read once; practise if taking GATE)

**Exam model (units = MSS, one value per RTT; all answers below re-checked by script):**

| Rule | Value |
|---|---|
| Slow start (cwnd < ssthresh) | doubles each RTT, but **stops at ssthresh** (4 → 6, not 8, if ssthresh = 6) |
| Congestion avoidance | +1 each RTT |
| Timeout | ssthresh = cwnd/2; cwnd = 1 MSS (or the start window given); slow start |
| 3 dup ACKs (Reno) | ssthresh = cwnd/2; cwnd = ssthresh. (Tahoe: cwnd = 1) |
| Bytes | cwnd × MSS; sender limit = min(rwnd, cwnd) |

- **Read the wording:** window *during* vs *after* an RTT; transmission number vs RTTs elapsed; the starting window; KB = 2^10 if stated. Official keys sometimes accept a range.
- **GATE CSE 2008:** in slow start, cwnd "increases exponentially".
- **GATE CS 2018:** only "cwnd approximately doubles every round trip time" is true (it grows 1 MSS per ACK).
- **GATE CS 2012:** start 2 MSS, threshold 8, timeout in the 5th transmission: 2, 4, 8, 9, 10 → threshold 5, back to 2 → 2, 4, 5, 6, 7 → **7 MSS** at the 10th transmission.
- **GATE CSE 2014 (Set 1):** cwnd 32 KB at timeout, RTT 100 ms, MSS 2 KB → threshold 16 KB; 2→4→8→16 KB (3 RTTs) + 16→32 KB at +2 KB per RTT (8 RTTs) = 11 RTTs = **1100 ms** (key 1100–1300).
- **GATE CSE 2020:** RTT 6 ms, rwnd 50 KB, ssthresh 32 KB, MSS 2 KB → 1, 2, 4, 8, 16 MSS by 24 ms, +1 per 6 ms → 22 MSS at 60 ms = **44 KB**.
- **GATE CSE 2024 (Set 2):** cwnd 12 MSS, timeout → ssthresh 6; RTTs use 1, 2, 4 → **4 MSS** during the third RTT.
- **GATE CSE 2026 (Set 1):** ssthresh 10,000 segments, RTT 1 ms: round at k ms sends 2^k segments; rounds 0–9 send 1023; the round at 10 ms sends 1024–2047 → segment 2000 at **10 ≤ t < 11**.
- **GATE CSE 2026 (Set 2):** MSS 2 KB, ssthresh 16 KB, rwnd 48 KB: 2, 4, 8, 16 KB → official key **4** rounds (some solvers argue 3).
- **Window limits:** 16-bit field → max **65,535 bytes**; Window Scale shift ≤ 14 → 2^30 bytes (1 GiB). Max throughput ≈ window ÷ RTT (65,535 B ÷ 0.1 s ≈ 5.24 Mbps).
- **Leaky bucket vs token bucket** (traffic shaping, taught under congestion control): leaky bucket → **constant output rate**, bursts smoothed, overflow dropped; token bucket → tokens at rate r up to capacity C, **bursts allowed** (Rutgers CS 352: "burst-tolerant version of a leaky bucket"). Max burst time with a full bucket: **S = C / (M − r)**.
- **GATE CSE 2008 (token bucket):** 10 Mbps, tokens 2 Mbps, bucket 16 Mb → 16 / 8 = **2 s**.
- **GATE CSE 2016 (Set 1):** bucket 1 MB, output 20 MB/s, tokens 10 MB/s, send 12 MB → burst 0.1 s (2 MB) + 10 MB at 10 MB/s (1 s) = **1.1 s** (key 1.10–1.19).
- **Classic MCQs (Testbook):** congestion occurs because routers have **queues**; "slow start" is a congestion control algorithm; congestion avoidance grows cwnd **additively**; "data fragmentation" is not a congestion control phase.

---

## 9. Watch it visually

| Resource | What you'll see / why it helps |
|---|---|
| [TU Berlin: Flow Control (interactive)](https://www.tkn.tu-berlin.de/teaching/rn/animations/flow/) | Sender and receiver with apps and buffers; the receiver reports free space in every ACK. Set file size, buffer size and delay and watch the sender pause and resume. |
| [TU Berlin: Queuing and Loss (interactive)](https://www.tkn.tu-berlin.de/teaching/rn/animations/queue/) | Three senders feed one queue; set the emission rate above the transmission rate and watch the queue overflow and drop packets. The congestion half of section 2. |
| [Kurose & Ross interactive: "TCP in Action: slow start, congestion avoidance, and fast retransmit"](https://www-net.cs.umass.edu/kurose_ross/interactive/tcp_evolution.php) | Auto-generated exercise: read a cwnd graph and work out which round ended in ACKs, a timeout or a triple duplicate ACK. Perfect GATE drill. |
| [witestlab.poly.edu blog: TCP congestion control basics](https://witestlab.poly.edu/blog/tcp-congestion-control-basics/) | cwnd-vs-time plots from a real TCP Reno experiment over a 1 Mbps bottleneck, with slow start, congestion avoidance, timeouts and fast recovery marked. |
| [RFC 5681: TCP Congestion Control](https://www.rfc-editor.org/rfc/rfc5681.html) | The standard itself; short sections with the exact formulas quoted here. |
| [Google Cloud blog: TCP BBR comes to GCP](https://cloud.google.com/blog/products/networking/tcp-bbr-congestion-control-comes-to-gcp-your-internet-just-got-faster) | Google's own explanation of BBR vs CUBIC, with the YouTube and google.com numbers. |
| [YouTube search: "TCP congestion control slow start AIMD animation"](https://www.youtube.com/results?search_query=TCP+congestion+control+slow+start+AIMD+animation) | ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **Flow control** protects the **receiver**: rwnd = free buffer space, in the Window field; rwnd = 0 → pause and probe. **Congestion control** protects the **network**: cwnd, kept by the sender, inferred from loss/delay/ECN.
2. Sender may have **min(rwnd, cwnd)** in flight; can send now = min − in flight.
3. **Slow start:** +1 MSS per ACK → doubles per RTT, until **ssthresh**. **Congestion avoidance:** +1 MSS per RTT. **AIMD** → sawtooth.
4. **3 duplicate ACKs** → fast retransmit; Reno: ssthresh = cwnd/2, cwnd = ssthresh (fast recovery). **Timeout** → ssthresh = cwnd/2, cwnd = 1, slow start. Tahoe: cwnd = 1 on both.
5. **Congestion collapse** = more load, less useful work (1986). Defaults today: **CUBIC** (Linux, Windows, Apple); **BBR** (Google). ECN marks instead of drops.

---

## 11. Practice
👉 Go to [practice.md](practice.md) or the [interactive practice quiz](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#practice). Write your answers first; answers are not given there. For the 63-question bank (with model answers) open the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/questions.html).
