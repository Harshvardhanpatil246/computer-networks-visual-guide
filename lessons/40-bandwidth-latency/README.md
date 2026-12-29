<!-- Folder: Lesson 40 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Bandwidth, latency, throughput: a water pipe answers three different questions | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#three) |
| 2. Units: bits vs bytes. Why a 100 Mbps plan downloads at about 12 MB/s | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#units) |
| 3. Why throughput is lower than bandwidth: the slowest link, sharing, overhead and loss | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#throughput) |
| 4. One hop, four delays: processing, queuing, transmission, propagation | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#delays) |
| 5. Why a far game server lags: distance sets latency, more bandwidth does not fix it | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#latency) |
| 6. Jitter: packets leave evenly, arrive unevenly, and a jitter buffer smooths them out | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#jitter) |
| 7. QoS: when the link is congested, the router lets voice packets go first | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#qos) |
| 📋 **Question bank: 64 questions** (interview, numericals, scenarios, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 40: Bandwidth, Latency, Throughput, Jitter (and packet loss) 🟡 IMPORTANT (core definitions 🔴)

## 0. In one line
**Bandwidth** is the **maximum** data a link can carry per second; **throughput** is what **actually** gets through per second (at most the bandwidth, usually less); **latency** is the **delay** for data to arrive (in milliseconds); **jitter** is how much that delay **varies**; **packet loss** is the share of packets that never arrive. More bandwidth makes big downloads faster, but it does **not** remove latency, which is set mostly by distance and queues.

> Recap: Lesson 1 listed jitter among the characteristics of good data communication. Lesson 17 introduced bandwidth, throughput and latency in one table. Lesson 18 used transmission delay (L/R) and propagation delay (d/v) for store-and-forward. Lesson 20 used them again for sliding-window efficiency. Lesson 24 showed ping's round trip time (RTT), loss and min/max. Lesson 27 showed why live calls and games prefer UDP. This lesson opens **Module 8 · Performance & Practical** by putting all of these performance words in one place.

> 📌 **Asked as (pages we opened):**
> - **Infosys:** "What is Bandwidth?" and "What is Latency?" (PrepInsta, "Infosys Frequently Asked Questions" Q9 and Q10)
> - "What's the Difference Between Bandwidth, Throughput, and Latency?" (Tecmint Q17) · "What is bandwidth, latency and throughput?" (Masai School Q6) · "What is the difference between bandwidth and latency?" (hyring Q16; Adaface, freshers Q11) · "Define bandwidth and latency in networking terms?" (PrepInsta, fresher Q20)
> - "What is bandwidth?" (Unstop Q20; IndiaBIX Q93) · "What is latency in networking?" (Unstop Q34) · "What is network latency?" (GUVI Q36)
> - "What is QoS?" (GUVI Q33; Unstop Q46; PrepInsta Q4; PyNet Labs Q36) · "What is RTT (Round Trip Time)?" (GeeksforGeeks Q54; SoftwareTestingHelp Q39; Edureka Q34) · "Define the Term Jitter" (GeeksforGeeks Q64) · "What is the Bandwidth-Delay Product?" (GeeksforGeeks Q20)
>
> These are third-party prep sites, not the companies themselves. The Capgemini, Deloitte and Cognizant GenC pages (placementpreparation.io) and the TCS and Wipro guides (heynatively) had **no** performance question.

> 📌 **How important is this?** Honestly: the **definitions** are asked a lot. "What is bandwidth?" and "What is latency?" appeared on 8 different sites each, and 5 of them ask for the difference. Learn sections 1, 3.1 and 3.4 perfectly and say them with units. **QoS** appears as a one-line "what is it?" on 6 sites. **Jitter, RTT and the four delays** are follow-ups (1 to 3 sites each). The **formulas** (L/R, d/s, bandwidth-delay product) are mainly for **GATE and govt exams**.

---

## 1. What is it? 🔴

- **Bandwidth** = the **maximum** amount of data a link can carry per second. Unit: **bits per second** (bps, kbps, Mbps, Gbps). A **capacity**, a ceiling. (Unstop Q20: the maximum amount of data a connection can carry in a given time, paraphrased.)
- **Latency** = the **delay**: time for data to travel from sender to receiver. Unit: **milliseconds** (ms). High Performance Browser Networking (HPBN): *"The time from the source sending a packet to the destination receiving it."*
- **Throughput** = the amount of data that **actually** arrives per second. Same unit as bandwidth. A **measurement**, **at most** the bandwidth, usually less. (Masai School Q6: lower than bandwidth because of overhead and loss, paraphrased.)
- **Jitter** = the **variation** in delay from packet to packet (section 3.5).
- **Packet loss** = the share of packets sent but never received, as a % (section 3.5).

> **Picture it (the water pipe):** bandwidth = how **wide** the pipe is; latency = how **long** one drop takes to get through; throughput = how much water **actually comes out** each second. Use the analogy carefully: real latency also includes waiting in queues and pushing bits onto the wire (section 3.3), and "width" stands for bits per second.

| | Bandwidth | Throughput | Latency |
|---|---|---|---|
| Question it answers | How much **can** the link carry? | How much **does** arrive? | How **long** does it take? |
| Unit | bits/second (Mbps) | bits/second (Mbps) | milliseconds (ms) |
| Kind of number | Fixed maximum (capacity) | Measured, actual rate | A time (delay) |
| Example | "100 Mbps plan" | speed test: 92 Mbps download | ping 20 ms |
| Mostly set by | Link technology, your plan | Slowest link, sharing, overhead, loss, TCP | Distance, queues, number of hops |
| Better when | Higher | Higher | **Lower** |

> ⚠️ **Sources disagree on two small points; know both.** (1) **One-way or round trip?** Most sources (HPBN, MDN, Cisco) define latency as **one-way** delay; Tecmint Q17 and Unstop Q34 call it the time "to the destination and back", which is the **round trip time**. Say: "latency is the delay; we usually measure it as round trip time with ping." (2) **Bandwidth in hertz?** In signals, bandwidth also means a **range of frequencies** (Hz). Forouzan uses "bandwidth in two contexts": hertz for a signal, bits per second for a link. IndiaBIX Q93 gives only the hertz meaning. For networking interviews use **bits per second**; for MCQs 🎯 know both.

## 2. Why do we need it?

"My internet is slow" can mean three different problems: the link is too **narrow** (bandwidth), the data takes too **long** (latency), or you **get less** than you pay for (throughput). Calls and games add two more: the delay **jumps around** (jitter) or packets **vanish** (loss). Each has a different cause and a different fix, so each needs its own name and number.

## 3. How does it work?

### 3.1 Units: bits vs bytes 🟡 (a very common trap)

| Symbol | Means | Used for |
|---|---|---|
| **b** (small) | **bit** (a 0 or 1) | Network speeds: **Mbps** = megabits per second. ISPs, speed tests, Ethernet (Guru99 Q112: Ethernet speed is measured in Mbps). |
| **B** (capital) | **byte** = **8 bits** | File sizes and most download windows: **MB/s** |
| k, M, G | 1,000 · 1,000,000 · 1,000,000,000 | Data rates are decimal: 1 kbps = 1,000 bps (NIST: 1 kilobit = 1,000 bits) |
| KiB, MiB 🟢 | 1,024 · 1,048,576 bytes | NIST binary prefixes; some software and exam questions still write "KB" for 1,024 bytes |
| ms, µs | 1/1,000 s · 1/1,000,000 s | Latency, jitter, delays |

```
 Mbps → MB/s :  divide by 8        100 Mbps ÷ 8 = 12.5 MB/s   (at most)
 MB/s → Mbps :  multiply by 8      5 MB/s × 8  = 40 Mbps
 Download time (ideal) = file size in bits ÷ rate in bits per second
                       1 GB = 8,000 Mb  →  8,000 ÷ 100 Mbps = 80 s (at least)
```

- "My 100 Mbps plan downloads at only 11–12 MB/s. Am I cheated?" No: 100 ÷ 8 = 12.5 MB/s is the maximum; overhead takes a little more.
- Even good sources mix units: AWS's "throughput vs latency" comparison page lists bandwidth and throughput in **MBps** (bytes); ISPs and textbooks use **Mbps** (bits). Always check b or B.

### 3.2 Why throughput is lower than bandwidth 🟡

Tecmint's answer to Q17: throughput is usually lower because of congestion, overhead and retransmissions (paraphrased). The reasons:

1. **The bottleneck (slowest link).** End-to-end throughput can never exceed the slowest link on the path. Kurose & Ross: with links Rs and Rc, throughput = **min(Rs, Rc)**, the "bottleneck link".
2. **Sharing and congestion.** Links are shared (statistical multiplexing, Lesson 18). Too much traffic for one link → queues and drops = **congestion**.
3. **Overhead.** Headers (Lesson 8): in a 1500-byte IP packet, 40 bytes are IP + TCP headers → at most 1460/1500 ≈ **97%** is your data. TCP also sends ACKs.
4. **Loss and retransmission.** Lost packets are resent (Lesson 26) and TCP's congestion control slows the sender (Lesson 28).
5. **TCP window ÷ RTT.** TCP may have only one window of unacknowledged data in flight (Lesson 20), so throughput ≤ **window ÷ RTT**. The 16-bit window field allows at most 64 KiB (RFC 7323): over a 100 ms round trip that is 65,535 × 8 ÷ 0.1 ≈ **5.24 Mbps**, however fast the link. The **window scale** option (RFC 7323) allows up to 1 GiB.
6. **The ends 🟢:** busy server, slow disk, weak Wi-Fi, or deliberate **bandwidth throttling** (ISP or admin slowing some traffic on purpose; PrepInsta Q16).

```
 Laptop ──Wi-Fi 300 Mbps── Router ──Plan 100 Mbps── ISP ──Backbone 10 Gbps── Internet ──1 Gbps── Server
                                     ▲ bottleneck
 Throughput ≤ min(300, 100, 10000, 1000) = 100 Mbps, minus sharing, overhead and loss
```

**Bandwidth-delay product (BDP) 🟡 🎯**
- **BDP = bandwidth × delay** = bits that fit "in the pipe". Forouzan: cross-section = bandwidth, length = delay; *"The bandwidth-delay product defines the number of bits that can fill the link."*
- To keep the link busy until the first ACK returns, use **bandwidth × RTT** (GeeksforGeeks Q20: "BDP = Bandwidth × RTT"): the **window size** needed for full speed. Example: 100 Mbps × 50 ms = 5,000,000 bits = **625 KB**.
- RFC 7323 calls a large-BDP path a "long, fat network" (LFN), e.g. satellite or intercontinental links.

### 3.3 The four delays 🟡 🎯

At every hop, Kurose & Ross: **d_nodal = d_proc + d_queue + d_trans + d_prop**. Forouzan: latency = propagation + transmission + queuing + processing.

| Delay | What happens | Formula / size | Depends on |
|---|---|---|---|
| **Processing** | Router reads the header, checks bit errors, picks the output link | Kurose: "typically < msec" (usually µs) | Router speed |
| **Queuing** | Waits in the output buffer behind other packets | 0 to many ms; changes all the time | **Traffic / congestion** |
| **Transmission** (Cisco: serialization delay) | Pushing all the bits onto the link | **L / R** | Packet size and **bandwidth**, not distance |
| **Propagation** | Each bit travels the length of the link | **d / s**, s ≈ 2 × 10⁸ m/s in fibre/copper | **Distance**, not bandwidth |

```
 Sender ──► Router: [processing] → [queue: ▢▢ ours] → push bits 1 0 1 1 [transmission] → ~~~ travel ~~~ [propagation] ──► next router
```

> **Everyday picture (Kurose & Ross's caravan analogy, adapted):** a convoy of 10 cars (the bits of a packet) goes from one toll plaza to the next. Processing = the guard checks your ticket. Queuing = waiting behind other convoys. Transmission = the time for all 10 cars to pass the booth. Propagation = driving the 100 km to the next plaza.

- **Transmission vs propagation:** a 1500-byte packet on 100 Mbps: 12,000 ÷ 10⁸ = **120 µs** to push out; 2,000 km of fibre: 2 × 10⁶ ÷ 2 × 10⁸ = **10 ms** to travel.
- **Which dominates?** Forouzan over 12,000 km: 2.5 KB email on 1 Gbps → transmission 0.02 ms vs propagation 50 ms (**propagation dominates**); 5 MB image on 1 Mbps → transmission 40 s (**transmission dominates**).
- **Fixed vs variable:** processing, transmission, propagation ≈ fixed for a path; **queuing varies** → jitter; a full queue → loss.
- **Several hops:** transmission and propagation repeat on every link (Lesson 18, N × L/R).

### 3.4 RTT, distance, and why more bandwidth doesn't fix lag 🔴

- **RTT** = time to the other side **and back**. GeeksforGeeks Q54: in milliseconds, commonly with ping. `ping` shows `time=…ms` (Lesson 24). Symmetric path: RTT ≈ 2 × one-way latency.
- **Distance sets a floor.** Light in fibre ≈ **200,000 km/s** (HPBN: "around 200,000,000 meters per second") → every 1,000 km adds ≥ 5 ms one way, 10 ms round trip.

| From Mumbai to… | Straight-line distance | Minimum RTT in fibre |
|---|---|---|
| Delhi | ≈ 1,150 km | ≈ 11.5 ms |
| Singapore | ≈ 3,900 km | ≈ 39 ms |
| Frankfurt | ≈ 6,560 km | ≈ 66 ms |
| US East (Virginia) | ≈ 12,850 km | ≈ 128 ms |
| Via a geostationary satellite 🟢 | 35,786 km up (ESA) and down, both ways | ≈ 477 ms or more |

*Our own calculation: haversine great-circle distance ÷ 200,000 km/s × 2. Real cables are longer and routers add delay, so real pings are higher. HPBN's table gives 56 ms (New York–London) and 160 ms (New York–Sydney) as fibre minimums.*

**Why higher bandwidth doesn't fix latency:**
- Bandwidth only shortens **transmission** delay (L/R). A 100-byte game packet: 16 µs at 50 Mbps, 1.6 µs at 500 Mbps. Propagation and queuing don't change, so **ping hardly changes**.
- **Big transfers** do improve: 2 GB at 50 Mbps = 320 s, at 500 Mbps = 32 s. **Big downloads are bandwidth-bound; small, chatty traffic (games, calls, web and API requests) is latency-bound.**
- **Web data (HPBN, reporting Mike Belshe's study at Google):** 1 → 2 Mbps "nearly halves the page loading time", but 5 → 10 Mbps gives "a mere 5% improvement"; "for every 20 millisecond improvement in latency, we have a linear improvement in page loading times." HPBN: *"Latency, not bandwidth, is the performance bottleneck for most websites!"*
- **High bandwidth + high latency** is possible: a satellite link (hyring Q16 uses this example).
- **Gaming:** every action needs a round trip to the server. Riot Games put VALORANT servers around the world to "deliver 35ms ping to 70% of our player base". A closer server is the fix, not a bigger plan.

### 3.5 Jitter and packet loss 🟡

- **Jitter** = variation in delay from packet to packet. GeeksforGeeks Q64: affects voice and video quality, measured in ms. Cisco: *"Jitter is the variation of delay of received packets."* Standard name: **packet delay variation** (RFC 5481: "Some refer to this phenomenon as 'jitter'").
- **Latency vs jitter:** how long vs how steady. A constant 200 ms delay = high latency, **zero** jitter.
- **Cause:** mostly **changing queuing delay**; also Wi-Fi retries and route changes. MDN adds congestion, packet loss, packets taking different paths.
- **Why it hurts:** audio is a steady stream (RFC 3551: by default one packet every **20 ms**). Uneven arrival played at once = choppy voice; games stutter.
- **Jitter buffer** (de-jitter / playout buffer): holds packets briefly, reorders them, plays them at a steady pace. Costs **a little delay**. RFC 5481: *"The buffer must be big enough to accommodate the expected variation of delay, or packet loss will result."* Cisco: out-of-range packets "are discarded and dropouts are heard in the audio."
- **Simple measure:** average of consecutive differences. Delays 40, 42, 41, 70, 43 ms → 2, 1, 29, 27 → jitter ≈ **14.75 ms** (Cloudflare's speed test: the average variation between consecutive RTT measurements, paraphrased).

```
 Sent:     P1 . P2 . P3 . P4 . P5        (every 20 ms, steady)
 Delay:    40   42   41   70   43 ms     (queues change)
 Arrive:   P1  P2 P3      P5 P4          (uneven; P5 even overtakes P4)
 Buffer →  P1 . P2 . P3 . P4 . P5        (played every 20 ms, a little later)
```

**Packet loss 🟡**
- Packets sent but never received, as a % (ping: "Lost = 0 (0% loss)", Lesson 24).
- **Causes:** **full router buffer** (Kurose: "packet arriving to full queue dropped"); **corrupted** packets discarded by checksum/CRC (Lessons 19, 27); weak Wi-Fi; firewalls/rate limits.
- **Effects:** TCP resends and slows down (Lessons 26, 28) → **lower throughput, more delay**. UDP apps just lose the piece → glitch or frozen frame (Lesson 27).

| Cisco target | One-way delay | Jitter | Loss |
|---|---|---|---|
| Voice | < 150 ms | < 30 ms | < 1% |
| Video (interactive) | < 200–400 ms | < 30–50 ms | < 0.1–1% |

*From Cisco's CCNA ENSA Module 9 (QoS Concepts) slides; GUVI's QoS answer quotes the same voice numbers. Design guidelines, not hard rules.*

### 3.6 QoS (Quality of Service) 🟡 (know the definition)

- **QoS** = techniques that give **priority** to important or time-sensitive traffic (voice, video calls) when a link is **congested**, keeping its delay, jitter and loss low. GUVI Q33: *"Quality of Service prioritizes network traffic to ensure critical data receives appropriate treatment."*
- **Why:** the internet is **best effort**: it "provides no guarantees" and treats an emergency voice packet like an email attachment (Cisco ENSA).
- **How:** **classification** (what kind of traffic?) → **marking** (priority value in the IP header, the **DSCP** field 🟢) → **queuing** (priority queue served first) → **shaping / policing** (limit some traffic). Unstop Q46 lists classification, shaping and bandwidth allocation.
- **Only under congestion:** Cisco: *"A device implements QoS only when it is experiencing some type of congestion."* QoS **cannot create bandwidth**; it decides who waits.
- **Models 🟢:** best effort (no QoS) · **IntServ** (reserve per flow; does not scale) · **DiffServ** (mark into classes; scales). Voice: DSCP **EF (Expedited Forwarding) = 46** 🎯.

```
 No QoS:   [ voice | data | data | data | data ] → link     voice waits for all
 QoS:      priority [ voice voice ] → link first
           normal   [ data data data data ] → after
```

## 4. Real-world example: reading a speed test

| Number on the screen | Which idea | Meaning |
|---|---|---|
| **Download** (Mbps) | Throughput | How fast data came **from** the test server |
| **Upload** (Mbps) | Throughput | How fast data went **to** the server (matters for calls and uploads) |
| **Ping / latency** (ms) | RTT | Round trip to the test server; Cloudflare reports it **idle** and **loaded** |
| **Jitter** (ms) | Delay variation | How much those pings varied |
| **Packet loss** (%) | Loss | Share of test packets that never arrived |

- A speed test measures **throughput** (what you got, to that server, at that moment), not the raw line bandwidth.
- The test server is usually **near you**; a far game server or website will have a higher ping.
- **Loaded latency ≫ idle latency** → packets queue behind your own big transfer; very large router buffers make it worse = **bufferbloat** 🟢 (HPBN).
- "Fast download but a choppy video call" → look at **jitter, loss and upload**, not download.

## 5. Practical relevance (for a software engineer)

- **Round trips add up.** New HTTPS connection: DNS lookup (if not cached) + TCP handshake (1 RTT, Lesson 26) + TLS handshake (1 RTT for TLS 1.3, Lesson 32) + request/response (1 RTT). MDN: on a first request, "latency is longer because it includes a DNS lookup, a TCP handshake, the secure TLS negotiation." At 150 ms RTT, three round trips = 450 ms of waiting, whatever the bandwidth.
- **Reduce latency** (hyring Q46): servers/cached content **closer** (CDN, edge: Lesson 41); **reuse connections** (keep-alive, pools: Lesson 26); **fewer round trips** (fewer requests, batching); **cache**; **compress**; HTTP/2 and HTTP/3 (Lessons 27, 31).
- **Find where the time goes:** DevTools → Network tab: DNS, connecting, TLS, waiting, receiving per request; throttling (MDN: "Regular 3G" = 750 kbps down, 250 kbps up, 100 ms latency). `ping` (RTT), `traceroute` (where delay starts) (Lesson 24). Long "waiting" + fast download → the **server** is slow (underratedcoder Q28 follow-up: "On the server. The bytes are fine.").
- **p95 / p99 🟢:** averages hide slow requests. AWS CloudWatch: *"p95 is the 95th percentile and means that 95 percent of the data within the period is lower than this value."* p99 "tells you the worst customer experience, ignoring outliers." hyring: measure tail latency (p95/p99) rather than averages.

```
 100 API calls sorted by time:   p50 (median) = 80 ms   p95 = 300 ms   p99 = 2 s
 The average may look fine, but 1 in 100 users waits about 2 seconds.   (illustrative numbers)
```

## 6. Important differences

| | Bandwidth | Throughput |
|---|---|---|
| Meaning | Maximum possible rate | Actual achieved rate |
| Fixed or measured | Fixed by link/plan | Measured, changes |
| Relation | Ceiling | ≤ bandwidth of the slowest link |

| | Latency | Jitter |
|---|---|---|
| Meaning | How long packets take | How much that time varies |
| Hurts | Interactive apps (games, web, APIs) | Real-time media (calls, video) |
| Fix | Closer servers, fewer round trips, less queuing | Jitter buffer, QoS, less congestion |

| | Transmission delay | Propagation delay |
|---|---|---|
| Formula | L / R | d / s |
| Depends on | Packet size, bandwidth | Distance, medium |
| Faster link helps? | Yes | No |

| | Latency (one-way) | RTT |
|---|---|---|
| Meaning | Sender → receiver | There and back |
| Measured by | Needs synchronised clocks | ping, TCP |

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Bandwidth is the maximum amount of data a link can carry per second, measured in bits per second. Throughput is the amount of data that actually gets through per second, which is usually lower. Latency is the delay for data to travel from source to destination, measured in milliseconds, usually as round trip time with ping."

### 🗣️ 30-second answer: "What's the difference between bandwidth, throughput and latency?"
> "Think of a water pipe. Bandwidth is how wide the pipe is: the maximum capacity, like a 100 megabits per second plan. Throughput is how much water actually comes out per second, the real rate you measure, and it is lower than bandwidth because of the slowest link on the path, sharing and congestion, header overhead and packet loss. Latency is how long one drop takes to arrive, in milliseconds; it is set mostly by distance and queuing, and we measure it as round trip time with ping. They are independent: more bandwidth speeds up big downloads, but it does not reduce latency much, so a far game server still lags on a fast plan. Jitter is how much the latency varies, which hurts calls and games."

### ❓ Most asked questions (ordered by how many sites we found them on)

1. **What is bandwidth?** (8 sites: Unstop Q20, IndiaBIX Q93, PrepInsta Infosys Q9, wecreateproblems Q18, Adaface, + the comparison lists in Q3) → maximum data per second, bits per second; a capacity. (Hz meaning in signals.)
2. **What is latency?** (8 sites: GUVI Q36, Unstop Q31/Q34, PrepInsta Infosys Q10, wecreateproblems Q19, + Q3 lists) → delay from source to destination in ms; processing + queuing + transmission + propagation; measured as RTT with ping.
3. **Difference between bandwidth, throughput and latency?** (5: Tecmint Q17, Masai School Q6, hyring Q16, Adaface Q11, PrepInsta fresher Q20) → capacity vs actual rate vs delay; more bandwidth doesn't necessarily reduce latency.
4. **What is QoS?** (6: GUVI Q33, Unstop Q46, PrepInsta Q4, PyNet Labs Q36, Adaface, wecreateproblems Q25) → priority for time-sensitive traffic under congestion: classify, mark, priority queue, shape/police; no new bandwidth.
5. **What is RTT?** (3: GeeksforGeeks Q54, SoftwareTestingHelp Q39, Edureka Q34) → there and back, ms, ping.
6. **How do you reduce latency / find its cause?** (3: hyring Q46, PyNet Labs Q50, wecreateproblems) → ping/traceroute, idle vs loaded latency, loss and utilisation, server time; closer servers/CDN, reuse connections, fewer round trips, cache, compress.
7. **What is jitter?** (GeeksforGeeks Q64; Adaface's "minimal latency and jitter" design question) → delay variation; choppy calls; jitter buffer, QoS.
8. **Propagation vs transmission delay?** (GeeksforGeeks Q55) → L/R vs d/s.
9. **Bandwidth-delay product?** (GeeksforGeeks Q20; GATE CSE 2006) → bandwidth × RTT = data in flight = window needed.
10. **Packet loss troubleshooting?** (PyNet Labs Q51) → ping/mtr, interface errors, cables, Wi-Fi, congestion, firewall drops.

### 🔁 Follow-up questions
- **Does more bandwidth reduce latency?** → Only transmission delay; distance and queuing stay.
- **Can throughput exceed bandwidth?** → No.
- **Why does my 100 Mbps plan download at 12 MB/s?** → Mbps ÷ 8 = MB/s.
- **Which delay depends on distance / bandwidth / traffic?** → propagation / transmission / queuing.
- **Which delay varies most?** → queuing → jitter.
- **Latency vs RTT?** → one-way vs there and back.
- **Cost of a jitter buffer?** → extra delay; too small → dropped late packets.
- **Choppy call but 200 Mbps download?** → jitter, loss, upload, Wi-Fi, loaded latency.
- **Slow transfer India → US on a fast link?** → window ÷ RTT limit and loss; window scaling, parallel connections, closer server.

### ⚠️ Common mistakes
- "Bandwidth is speed." → It is **capacity**; what you get is **throughput**; how fast it feels depends a lot on **latency**.
- Mixing **Mbps** and **MB/s** → ×8 / ÷8.
- "Higher bandwidth = lower latency." → Mostly false.
- Confusing **transmission** (L/R) with **propagation** (d/s).
- Calling jitter "high latency". → Jitter = **variation**.
- "QoS makes the internet faster." → It **reorders who waits** under congestion.
- "Ping measures speed." → RTT and loss, not bandwidth (Lesson 24).

## 8. GATE / Govt exam corner 🎯

| Quantity | Formula | Note |
|---|---|---|
| Transmission delay | **L / R** | L bits, R bits/s |
| Propagation delay | **d / s** | s ≈ 2 × 10⁸ m/s unless given; sometimes given as µs per km |
| Delay at one node | d_proc + d_queue + d_trans + d_prop | Forouzan: latency = propagation + transmission + queuing + processing |
| N links, 1 packet | N × L/R + N × d/s (+ processing at each switch) | Lesson 18; P packets: (N + P − 1) × L/R + N × d/s |
| Throughput | data ÷ time; end-to-end ≤ min(R₁, R₂, …) | Bottleneck |
| BDP | R × one-way delay (bits that fill the link) or R × RTT (data in flight before the first ACK) | Window questions use RTT |
| TCP max throughput | window ÷ RTT | 64 KiB without window scaling (RFC 7323) |
| Traffic intensity 🟢 | **La / R** | Kurose: ≈ 0 small queuing; → 1 large; > 1 "average delay infinite!" |
| Units | 1 kbps = 1,000 bps; 1 byte = 8 bits | "1 KB" may be 1,000 or 1,024: follow the question |

**Worked examples (all re-checked with a script):**
1. **Forouzan Ex. 3.44:** 10 Mbps network, 12,000 frames/min × 10,000 bits → 12,000 × 10,000 ÷ 60 = **2 Mbps** (one-fifth of the bandwidth).
2. **Forouzan Ex. 3.45:** 12,000 km at 2.4 × 10⁸ m/s → **50 ms**.
3. **Forouzan Ex. 3.46 / 3.47:** 2.5 KB at 1 Gbps → **0.020 ms** (propagation 50 ms dominates); 5 MB at 1 Mbps → **40 s** (transmission dominates).
4. **UGC NET CS, Oct 2022 (Testbook):** 3000 km, 1.536 Mbps, 64-byte frames, 6 µs/km → Tt = 512 ÷ 1.536 × 10⁶ ≈ **333.33 µs**, Tp = **18,000 µs**.
5. **GATE CSE 2006 Q44 (GATE Overflow):** 32-byte packets, RTT 80 ms, 128 kbps → BDP = 10,240 bits ÷ 256 = **40 packets**.
6. **GATE CSE 2015 Set 3 Q36 (GATE Overflow):** switch, 10⁷ bps links, 20 µs propagation, 35 µs forwarding, 2 packets × 5,000 bits → 2 × 500 + 20 + 35 + 500 + 20 = **1575 µs**.
7. ⚠️ **UGC NET CS, Mar 2023 (Testbook):** 10 Mbps, 2500 m, "512 bytes", 2 × 10⁸ m/s. Marked answer 51.2 µs and 12.5 µs. Propagation 12.5 µs is right, but 51.2 µs is the time for **512 bits**; 512 bytes = 4,096 ÷ 10⁷ = **409.6 µs**.

**MCQ facts:**
- "The capacity of the telecommunication channel stated in megabyte or gigabits per second is called" → **Bandwidth** (KSET 2020, Testbook). Unit bps; in signal processing, Hz.
- Packet length + link rate → transmission · distance → propagation · congestion → queuing · header check → processing.
- **Jitter** = variation in packet delay (with delivery, accuracy and timeliness: characteristics of data communication, Lesson 1).
- Transmission delay = **serialization delay** (Cisco). Throughput ≤ bandwidth, always.
- More practice: Lesson 18 (store-and-forward), Lesson 20 (sliding-window efficiency), Lesson 21 (CSMA/CD minimum frame).

## 9. Watch it visually

| Resource | What you'll see |
|---|---|
| [▶ This lesson's animations](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/) | The water pipe, bits vs bytes, the bottleneck link, the four delays at a router, a far game server, jitter and the jitter buffer, and QoS priority queues. With voice. |
| [Kurose & Ross interactive: End-to-End Throughput](https://www-net.cs.umass.edu/kurose_ross/interactive/end-end-throughput-simple.php) | Fresh "which link is the bottleneck?" problems with solutions. |
| [Kurose & Ross interactive: End-to-End Delay](https://www-net.cs.umass.edu/kurose_ross/interactive/end-end-delay.php) | Transmission + propagation over several links (GATE practice). |
| [Kurose & Ross interactive: Queuing Delay](https://www-net.cs.umass.edu/kurose_ross/interactive/qdelay.php) | How queuing delay grows as a link gets busier. |
| [HPBN: Primer on Latency and Bandwidth](https://hpbn.co/primer-on-latency-and-bandwidth/) | Free chapter: the four delays, light in fibre, NY–London/Sydney table, last mile, bufferbloat. |
| [Cloudflare blog: How does Cloudflare's speed test really work?](https://blog.cloudflare.com/how-does-cloudflares-speed-test-really-work/) | What a speed test measures: download, upload, idle/loaded latency, jitter, loss. |
| [MDN: Understanding latency](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency) | Latency in the browser; request timings and throttling in DevTools. |
| [Interactive sim: bandwidth, latency, throughput](https://dmccreary.github.io/information-systems/sims/bandwidth-latency-throughput/) | Pipe-and-packets simulation with LAN-to-satellite presets. Concept sound; numbers not checked by us. |
| [YouTube search: "bandwidth vs latency vs throughput explained"](https://www.youtube.com/results?search_query=bandwidth+vs+latency+vs+throughput+explained) | ⚠️ **Search link**: a specific video was not verified. |
| [YouTube search: "network jitter explained jitter buffer"](https://www.youtube.com/results?search_query=network+jitter+explained+jitter+buffer) | ⚠️ **Search link**. |

## 10. Quick revision

1. **Bandwidth** = max capacity (bits/s). **Throughput** = actual rate (bits/s), ≤ bandwidth. **Latency** = delay (ms), usually measured as **RTT** with ping. **Jitter** = variation of delay. **Packet loss** = % of packets that never arrive.
2. **Mbps ÷ 8 = MB/s.** 100 Mbps → at most 12.5 MB/s.
3. Throughput < bandwidth: **bottleneck link**, sharing/congestion, header overhead, loss and resends, TCP's **window ÷ RTT**. BDP = bandwidth × RTT = data needed in flight.
4. Latency per hop = **processing + queuing + transmission (L/R) + propagation (d/s)**. Queuing varies → jitter; full queue → loss.
5. More bandwidth helps **big downloads**, not **lag**: ≈ 10 ms RTT per 1,000 km of fibre. Fix latency with closer servers (CDN), fewer round trips, reused connections. Calls need low jitter and loss (jitter buffer, QoS).

## 11. Practice

👉 Go to [practice.md](practice.md). Write your answers first. Answers are not given there.

📋 Full question bank (64 questions, with model answers that open after you write yours): [questions.html](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/40-bandwidth-latency/questions.html)
