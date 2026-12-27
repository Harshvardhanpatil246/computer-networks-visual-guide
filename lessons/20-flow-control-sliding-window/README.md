<!-- Folder: Lesson 20 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why flow control? A fast sender overflows a slow receiver's buffer | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#why) |
| 2. Stop-and-Wait: send one frame, wait for its ack; on a timeout, send it again | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait) |
| 3. Sliding window: several frames in flight; the window slides as acks return | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#window) |
| 4. Go-Back-N: frame 2 is lost, so frames 2, 3, 4 and 5 are all sent again | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn) |
| 5. Selective Repeat: only the lost frame 2 is sent again; the receiver buffers 3, 4, 5 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr) |
| 6. TCP flow control: the receiver advertises its free buffer space (rwnd) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp) |
| 📋 **Question bank: 65 questions** (interview, scenario, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 20: Flow Control: Stop-and-Wait, Sliding Window (Go-Back-N, Selective Repeat) 🟢 AWARENESS (🎯 GATE favourite)

## 0. In one line
**Flow control** stops a **fast sender** from flooding a **slow receiver**. **Stop-and-Wait** sends one frame and waits for its acknowledgement; a **sliding window** lets several frames be "in flight" at once. When a frame is lost, **Go-Back-N** resends it *and every frame after it*, while **Selective Repeat** resends *only the lost frame*.

> Connects to earlier lessons: Lesson 5 named **timing** (how fast to send) as one part of a protocol and showed a fast sender losing data. Lesson 6 put **error detection** in the **Data Link layer** (layer 2), named its LLC sublayer as the part doing **flow and error control**, and listed **flow control** as a TCP job. Lesson 19 showed how a receiver **detects** a damaged frame (CRC, checksum); this lesson shows how the frame gets **sent again**.

> 📌 **How important is this?** Honestly: **low for company technical interviews, high for GATE and MCQs.** We opened nine popular fresher lists (Guru99, Unstop, Simplilearn, GUVI, underratedcoder, SoftwareTestingHelp, Tecmint, PrepInsta, Masai School). None asks about Go-Back-N or Selective Repeat; only **piggybacking** (Simplilearn, SoftwareTestingHelp) and **flow control vs congestion control** (Masai School) appear. IndiaBIX's networking list has a run of short definitions (flow control, error control, ARQ, Stop-and-Wait, sequence numbers, sliding window, piggybacking), and GeeksforGeeks' interview list asks to **compare Stop-and-Wait, Go-Back-N and Selective Repeat**. In **GATE**, sliding-window numericals (efficiency, window size, sequence-number bits) come up again and again. So: learn the **ideas and the comparison** for interviews; practise the **formulas** only for GATE / govt exams.

> 📌 **Asked as:** "What is Flow Control?" (IndiaBIX Q64) · "What is Piggy Backing?" (IndiaBIX Q72) / "Explain piggybacking." (Simplilearn) / "Define Piggybacking?" (SoftwareTestingHelp Q35) · "What is the difference between flow control and congestion control?" (Masai School Q20; GeeksforGeeks Q69) · "What is Sliding Window?" (IndiaBIX Q71) · "What is the TCP Sliding Window? How Does It Improve Throughput?" (GeeksforGeeks Q67) · "What is Stop-and-Wait Protocol?" (IndiaBIX Q67) · "Compare Stop-and-Wait, Go-Back-N, and Selective Repeat protocols." (GeeksforGeeks Q18) · "What is Error Control?" / "What Automatic Repeat Request (ARQ)?" (IndiaBIX Q65, Q66) · "Why must the Selective Repeat window size be at most half the sequence number space?" (GeeksforGeeks Q19).

---

## 1. What is it? 🟡 (know the definition)

First, three words:
- **Buffer:** a small area of memory where the receiver keeps arriving data until its application reads it.
- **Acknowledgement (ACK):** a short reply from the receiver meaning "I got it".
- **Frame:** the unit of data at the Data Link layer (Lesson 6). TCP calls its units **segments**.

**Flow control** = a set of rules that limits how much data a sender may send before it must wait for an acknowledgement, so the **receiver's buffer never overflows**. The **receiver** is in control: it says "send more" or "wait".

It happens at two layers:
- **Data Link layer** (layer 2): between two directly connected devices (one hop).
- **Transport layer** in **TCP** (layer 4): between the two end computers (end to end).

---

## 2. Why do we need it? 🟡

Senders and receivers run at **different speeds**. A big server can send far faster than an old phone, or a busy app, can read. If the sender doesn't slow down:

```
Fast sender ── F1 F2 F3 F4 F5 F6 ──▶  Receiver buffer [F1][F2][F3][F4]   F5 ✖  F6 ✖  (dropped)
```

Frames 5 and 6 are **dropped**: they were sent for nothing and must be sent again. Flow control prevents this by letting the receiver say "room for 2 only".

**Real life:** pouring water from a big jug into a narrow bottle. Pour too fast and it spills; you watch the bottle and slow down.

---

## 3. How does it work?

### 3a. Flow control vs error control (ARQ) 🟢

The same protocols do **two jobs**:

| | Flow control | Error control |
|---|---|---|
| Problem | Sender **too fast** for the receiver | Frames **lost or damaged** (noise) |
| Question | "How much may I send now?" | "Which frames must I send again?" |
| Tools | Window size, "wait / send more" feedback | Error detection (CRC, Lesson 19) + ACKs + timers + retransmission |

- **Timeout:** the sender starts a timer for each frame. No ACK before it runs out → assume the frame was lost.
- **Retransmission:** sending the saved copy again.
- **ARQ (Automatic Repeat reQuest):** error control by "detect the error, then automatically send the frame again". Three methods: **Stop-and-Wait ARQ, Go-Back-N ARQ, Selective Repeat ARQ**. They also do flow control, which is why they are taught together.
- **Sequence numbers** 🟢: each frame carries a number so the receiver can tell frames apart, put them in order and spot **duplicates**. The numbers wrap around (… 6, 7, 0, 1 …).
- 🟢 **NAK** (negative acknowledgement): some protocols let the receiver say "frame 2 was bad, resend it" straight away instead of waiting for a timeout.

### 3b. Stop-and-Wait 🟡

Send **one** frame, then **stop and wait** for its ACK.

```
 Sender                      Receiver
   |──── F0 ─────────────────▶|
   |◀──────────────── ack 0 ──|      (sender idle while waiting)
   |──── F1 ──────── ✖ lost
   |  ⏱ timer runs out
   |──── F1 (copy) ──────────▶|
   |◀──────────────── ack 1 ──|
   ▼ time
```

1. Send frame 0, **keep a copy**, start a **timer**.
2. Receiver checks the frame; if good, sends an **ACK**.
3. ACK arrives → next frame. **Frame lost** → no ACK → **timeout** → resend the copy.
4. **ACK lost** → sender resends a frame the receiver already has. Frames are numbered **0, 1, 0, 1 …** (1-bit sequence number), so the receiver sees the repeat, **discards the duplicate**, and ACKs again.

**Weakness: waiting wastes the link.**
- **Transmission time (Tt):** time to push the frame's bits onto the wire = frame size ÷ bandwidth.
- **Propagation time (Tp):** time for a bit to travel the distance = distance ÷ signal speed.

The sender is busy for Tt, then idle for a round trip (2 × Tp). Fine on a short, slow LAN cable; terrible on long or very fast links. Example: 1000-bit frame, 1 Mbps, 2000 km → sent in 1 ms, round trip 20 ms → link busy only **1 ms out of 21 ≈ 4.8%**.

> Note on numbering: here "ack 0" means "frame 0 received". Some textbooks (for example Forouzan) number the ACK with the **next frame expected** ("ACK 1" after frame 0). Same idea; follow your textbook in exams.

### 3c. The sliding window idea 🟡

Let the sender send **several frames** before it needs an ACK. Sending new frames while earlier ones are still travelling = **pipelining**.

```
Frames:   [0][1][2][3][4][5][6][7][8][9]
           └── window = 4 ──┘                 send 0,1,2,3 without waiting
ack 0 →       └── window = 4 ──┘              window slides; send 4
ack 2 →             └── window = 4 ──┘        slides 2 more; send 5, 6
```

- **Window** = the range of sequence numbers the sender may send without waiting. Size **N** → up to N unacknowledged frames in flight.
- ACK for the oldest frame → the window **slides forward**.
- **Stop-and-Wait = sliding window of size 1.**
- Best window for 100% use ≈ **1 + 2a** frames, where a = Tp / Tt (section 8).
- The receiver has a window too (the numbers it will accept). Its size separates the two methods below.

### 3d. Go-Back-N 🟡

- Sender window **N**; receiver window **1** (accepts **only in order**).
- Out-of-order frames are **discarded**, even if they arrived safely.
- **Cumulative ACK:** "ACK 1" = "I have everything up to frame 1".
- **On a loss:** the timer for the oldest unacknowledged frame expires; the sender **goes back** and resends that frame **and all after it**.

```
Sender sends 0 1 2 3 4 5        2 is lost
Receiver:    0✔ 1✔  3✖ 4✖ 5✖   (discarded: out of order; keeps sending "ack 1")
Timeout →    resend 2 3 4 5
```

- Pros: simple receiver (no buffer). Cons: wastes bandwidth on noisy links.
- 🎯 k-bit sequence numbers → sender window **≤ 2^k − 1** (7 when k = 3).

### 3e. Selective Repeat 🟡

- Sender window **N**; receiver window **N**.
- Receiver **buffers** good out-of-order frames, delivers them upward **in order** once the gap is filled.
- **Individual ACKs**; a **timer per frame**.
- **On a loss:** only the **lost frame** is resent.

```
Sender sends 0 1 2 3 4 5        2 is lost
Receiver:    0✔ 1✔  3🗃 4🗃 5🗃   (buffered, each acked: ack 0, 1, 3, 4, 5)
Timeout of 2 → resend only 2 → deliver 2 3 4 5 in order
```

- Pros: least wasted bandwidth. Cons: buffer + sorting at the receiver, timer per frame at the sender.
- 🎯 k-bit sequence numbers → each window **≤ 2^(k−1)** (4 when k = 3). Why: if the window were bigger and all ACKs of a window were lost, the resent **old** frame 0 would fall inside the receiver's **new** window and be accepted as new data.

### 3f. TCP's receive window (rwnd) and piggybacking 🟡 (preview of Lesson 28)

- In every segment, the TCP receiver writes its **free buffer space**, the **receive window (rwnd)**, in the 16-bit Window field of the header. The sender keeps its unacknowledged data in flight within that limit.
- App reads slowly → buffer fills → rwnd shrinks. **rwnd = 0** → sender pauses and only sends small **probes** now and then.
- TCP counts **bytes** and its window **changes** all the time.
- 🟢 TCP is **a mix** of the two: cumulative ACKs (like Go-Back-N), but receivers keep out-of-order data and, with the **SACK** option, only missing data is resent (like Selective Repeat).

**Piggybacking** 🟡 (the most-seen question of this lesson): in two-way communication, instead of a separate ACK frame, the receiver **attaches the ACK (and window size) to its own outgoing data frame**.
- Advantage: fewer frames → better use of bandwidth.
- Disadvantage: more complex; if the ACK waits too long for data, the sender may time out and resend. So protocols wait briefly, then send a plain ACK.

---

## 4. Real-world example
- **Watching a video on an old phone:** the server could send much faster than the phone's busy app can read. The phone's TCP keeps lowering its receive window, so the server slows to the phone's pace. Nothing is dropped.
- **Satellite internet:** the signal takes about a quarter of a second each way. With 1000-bit frames at 1 Mbps, Stop-and-Wait would keep the link busy only about 0.2% of the time (section 8 formula), so large windows are essential.
- **Two friends talking on a walkie-talkie:** "Over" after each sentence = Stop-and-Wait. Saying several sentences and getting one "got all that" = sliding window with cumulative ACK.

---

## 5. Practical relevance (software engineering)
- **TCP** does all of this for your app: when a download or API response is slow because the client reads slowly, it is TCP flow control at work (receive window). Tools like Wireshark show "TCP ZeroWindow" when a receiver's buffer is full.
- **Message queues and streaming** use the same idea under the name **back-pressure**: a slow consumer tells a fast producer to slow down.
- **UDP has no flow control**: apps built on UDP (video calls, QUIC/HTTP-3) implement their own.

---

## 6. Important differences

**Stop-and-Wait vs Go-Back-N vs Selective Repeat** 🔴 (the one table to remember)

| | Stop-and-Wait | Go-Back-N | Selective Repeat |
|---|---|---|---|
| Frames in flight | 1 | Up to N | Up to N |
| Sender window | 1 | N (≤ 2^k − 1) | N (≤ 2^(k−1)) |
| Receiver window | 1 | **1** | **N** |
| Out-of-order frames | n/a | **Discarded** | **Buffered** |
| ACK type | One per frame | **Cumulative** | **Individual** |
| On a loss, resend | That frame | That frame **+ all after it** | **Only that frame** |
| Minimum sequence numbers | 2 (0, 1) | N + 1 | 2N |
| Efficiency (no errors) | 1/(1 + 2a) | N/(1 + 2a), max 100% | N/(1 + 2a), max 100% |
| Bandwidth wasted on errors | Link idle while waiting | High | Lowest |
| Complexity | Lowest | Medium | Highest |

**Flow control vs congestion control** 🟡

| | Flow control | Congestion control |
|---|---|---|
| Protects | The **receiver** (its buffer) | The **network** (routers, links) |
| Problem | Sender faster than the receiver | Too much traffic from many senders |
| Who signals | Receiver, directly (rwnd, ACKs) | Sender **infers** it from losses/delays |
| In TCP | Receive window **rwnd** | Congestion window **cwnd** (Lesson 28) |

TCP sends at most **min(rwnd, cwnd)**.

---

## 7. Interview preparation

### ✅ Interview definition (say it like this)
> "Flow control is a mechanism that stops a fast sender from overwhelming a slow receiver. The receiver controls how much data the sender may send before waiting for an acknowledgement, so the receiver's buffer does not overflow. It is done at the data link layer and in TCP at the transport layer."

### 🗣️ 30-second answer: "Explain Stop-and-Wait and sliding window protocols"
> "In Stop-and-Wait, the sender sends one frame and waits for its acknowledgement. If the ack doesn't arrive before a timeout, it resends the frame, and 0/1 sequence numbers catch duplicates. It's simple but wastes the link on long or fast connections. A sliding window lets the sender keep several unacknowledged frames in flight, up to the window size, and the window slides forward as acks arrive. In Go-Back-N the receiver accepts frames only in order with cumulative acks, so a loss makes the sender resend that frame and everything after it. In Selective Repeat the receiver buffers out-of-order frames and acks each one, so only the lost frame is resent; it saves bandwidth but needs more buffer and logic. TCP uses a sliding window with a receive window for flow control."

### ❓ Most asked questions (ranked by how many lists we found them in)
1. **What is piggybacking? Advantages and disadvantages?** (IndiaBIX, Simplilearn, SoftwareTestingHelp, igmguru) → The receiver attaches its ACK to its own outgoing data frame instead of a separate ACK. + saves bandwidth; − more complex, and a delayed ACK can cause a needless timeout.
2. **What is flow control? Why is it needed?** (IndiaBIX Q64 + IndiaBIX MCQ) → Limits how much the sender sends before waiting for an ACK, so a fast sender doesn't overflow a slow receiver's buffer.
3. **Flow control vs congestion control?** (Masai School Q20, GeeksforGeeks Q69) → Flow: protects the receiver (rwnd). Congestion: protects the network (cwnd). TCP sends min of both.
4. **What is a sliding window? How does it improve throughput?** (IndiaBIX Q71, GeeksforGeeks Q67) → Range of frames the sender may send without an ACK; several in flight; slides as ACKs arrive; link stays busy.
5. **What is Stop-and-Wait (ARQ)?** (IndiaBIX Q67, Q68) → One frame, wait for ACK; keep a copy + timer, resend on timeout; 0/1 numbers catch duplicates.
6. **Compare Stop-and-Wait, Go-Back-N, Selective Repeat.** (GeeksforGeeks Q18) → Windows 1/1, N/1, N/N; resend that frame / it and all after / only it; ACKs per frame / cumulative / individual.
7. **What is error control? What is ARQ?** (IndiaBIX Q65, Q66) → Detect lost/damaged frames and resend them using ACKs, timeouts and retransmission.

### 🔁 Follow-up questions
- Why are sequence numbers needed? (IndiaBIX Q69) → Detect duplicates, keep order, match ACKs to frames.
- Why must the Selective Repeat window be ≤ half the sequence space? (GeeksforGeeks Q19) → Otherwise resent old frames would be accepted as new after lost ACKs.
- When is Go-Back-N better than Selective Repeat? → Rare errors, simple/low-memory receiver.
- What is pipelining? (IndiaBIX Q70) → Sending new frames before earlier ones are acknowledged.
- What happens when TCP's receive window is 0? → Sender pauses and probes until space opens.
- Does UDP do flow control? → No.

### ⚠️ Common mistakes
- Mixing up **flow control** (protect the receiver) with **congestion control** (protect the network).
- Saying Go-Back-N resends the **whole window from the start**. It resends from the **lost frame onwards**.
- Saying the Go-Back-N receiver buffers out-of-order frames. It **discards** them.
- Thinking a lost ACK means lost data. The data arrived; the duplicate is caught by the **sequence number**.
- Forgetting that Stop-and-Wait is a sliding window of size 1.

---

## 8. GATE / Govt exam corner 🎯 (read once; practise if taking GATE)

| Quantity | Formula | Meaning |
|---|---|---|
| Transmission time | **Tt = L / B** | L = frame bits, B = bandwidth (bps) |
| Propagation time | **Tp = d / v** | v ≈ 2 × 10^8 m/s in cable/fibre |
| Ratio | **a = Tp / Tt** | |
| Stop-and-Wait efficiency | **η = Tt / (Tt + 2Tp) = 1 / (1 + 2a)** | ignoring ACK and processing time |
| Sliding window efficiency | **η = N / (1 + 2a)**, max 1 | GBN and SR, no errors |
| Window for 100% use | **N ≥ 1 + 2a** | |
| Throughput | **η × B** | |
| Go-Back-N window | **Ws ≤ 2^k − 1**, Wr = 1 | k = 3 → 7 |
| Selective Repeat window | **Ws = Wr ≤ 2^(k−1)** (generally Ws + Wr ≤ 2^k) | k = 3 → 4 |

**Worked example 1 (checked by script):** 1000-bit frames, 1 Mbps, 2000 km, v = 2 × 10^8 m/s.
- Tt = 1 ms; Tp = 10 ms; a = 10.
- Stop-and-Wait η = 1/21 ≈ **4.76%** (≈ 47.6 kbps).
- Window for 100% = 1 + 2a = **21** → Go-Back-N needs **5 bits** (2^5 − 1 = 31 ≥ 21); Selective Repeat needs **6 bits** (2^5 = 32 ≥ 21).
- With N = 7: η = 7/21 ≈ **33.3%**.

**Worked example 2 (GATE CSE 2014 Set 1, checked):** Selective Repeat, 1 KB frames, 1.5 Mbps, one-way latency 50 ms, 60% utilisation. Tt = 8192 / 1.5 × 10^6 ≈ 5.46 ms → N × 5.46 / 105.46 ≥ 0.6 → N ≥ 11.59 → N = 12 → 2N = 24 numbers → **5 bits** (official answer).

**Worked example 3:** Stop-and-Wait, 64 kbps, 20 ms one-way, ≥ 50% efficiency → Tt ≥ 2Tp = 40 ms → L ≥ **2560 bits = 320 bytes**.

**Exam tips:** check one-way vs round-trip delay; 1 KB = 1000 or 1024 bytes; whether to add ACK and processing time (full form: Tt / (Tt + 2Tp + Tproc + Tt(ack))).

**Formula sources:** University of Michigan EECS 489 lecture "Flow Control and ARQ" (sender utilisation = (L/R) / (2τ + L/R)); York University EECS 3213 "ARQ" slides (Go-Back-N maximum window 2^m − 1; Selective Repeat Ws + Wr = 2^m).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [TU Berlin: Selective Repeat / Go Back N (interactive)](https://www.tkn.tu-berlin.de/teaching/rn/animations/gbn_sr/) | Browser animation: switch between Go-Back-N and Selective Repeat, set window size, delay and timeout, and click packets to lose them. Exactly sections 3d and 3e. |
| [Wikipedia: Sliding window protocol](https://en.wikipedia.org/wiki/Sliding_window_protocol) | Text reference: window sizes, sequence numbers, TCP's 16-bit window field. |
| [YouTube search: Neso Academy "Stop and Wait protocol"](https://www.youtube.com/results?search_query=stop+and+wait+protocol+neso+academy) | Board-style explanation. ⚠️ **Search link**: a specific video was not verified. |
| [YouTube search: "Go-Back-N vs Selective Repeat animation"](https://www.youtube.com/results?search_query=go+back+n+vs+selective+repeat+animation) | Animated timelines. ⚠️ **Search link**: a specific video was not verified. |
| 🎬 [This lesson's animated version](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/) | Six voiced scenes: buffer overflow, Stop-and-Wait timeline, sliding window, Go-Back-N, Selective Repeat, TCP receive window. |

---

## 10. Quick revision
1. **Flow control** = receiver limits how much the sender sends, so its buffer doesn't overflow. Data Link layer + TCP.
2. **Error control (ARQ)** = ACK + timeout + retransmission; sequence numbers catch duplicates.
3. **Stop-and-Wait**: 1 frame, wait for ACK, 0/1 numbers. Simple but idle on long/fast links: η = 1/(1 + 2a).
4. **Sliding window**: N frames in flight. **Go-Back-N**: receiver window 1, cumulative ACK, resend lost + all after, W ≤ 2^k − 1. **Selective Repeat**: buffer, individual ACKs, resend only lost, W ≤ 2^(k−1).
5. **TCP**: receive window (rwnd); **piggybacking** = ACK rides on data; flow control ≠ congestion control (cwnd, Lesson 28).

---

## 11. Practice
👉 Go to [practice.md](practice.md) (or the [interactive practice quiz](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#practice)). Try every question yourself first; answers are not given there.
