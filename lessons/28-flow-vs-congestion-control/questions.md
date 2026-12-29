# Lesson 28 Question Bank: Flow Control vs Congestion Control (TCP)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Core questions: the ones prep lists actually ask

Ordered by how many lists we found them in. Practise these out loud.

**Q1.** What is the difference between flow control and congestion control?  
<sub>✅ Seen in a prep list · Source: Masai School (Q20: "What is the difference between flow control and congestion control?"); GeeksforGeeks Networking Interview Questions (Q69: "Differentiate Between Flow Control and Congestion Control"); GeeksforGeeks article "Difference between Flow Control and Congestion Control" · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#comparison)</sub>

**Q2.** Explain how TCP congestion control works: slow start, congestion avoidance and AIMD.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q14: "Explain TCP congestion control, including Slow Start, Congestion Avoidance, and AIMD."); PrepInsta (FAQ: "Explain how congestion control works in TCP."); PyNet Labs TCP/IP Interview Questions (Q15: "Explain how does TCP try to avoid network meltdown?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q3.** What is the difference between the congestion window (cwnd) and the receive window (rwnd)? How do they combine?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q13: "What is the difference between the congestion window (cwnd) and the receive window (rwnd)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

**Q4.** Explain flow control in TCP. How does the receiver control the sender?  
<sub>✅ Seen in a prep list · Source: Final Round AI TCP/IP Interview Questions (Q21: "Explain the concept of flow control in TCP."); IndiaBIX (Q64: "What is Flow Control?", see Lesson 20) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

**Q5.** What are fast retransmit and fast recovery?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q12: "Explain TCP retransmission, Retransmission Timeout (RTO), Fast Retransmit, and Fast Recovery."); PrepInsta FAQ answer ("slow start, congestion avoidance, and fast recovery") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

**Q6.** Compare TCP Tahoe, Reno, NewReno and CUBIC.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q16: "Compare Tahoe, Reno, New Reno, and Cubic TCP") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#variants)</sub>

**Q7.** What is network congestion? When is a switch or router said to be congested?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking technical questions (Q18: "When a switch is said to be congested?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#two)</sub>

**Q8.** What is ECN (Explicit Congestion Notification)? How does it help?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q15: "What is Explicit Congestion Notification (ECN)? How does it improve network performance?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#variants)</sub>

**Q9.** A loss on Wi-Fi may be caused by radio errors, not congestion. How does TCP tell the difference?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q17: "How does TCP distinguish between packet loss caused by congestion and wireless transmission errors?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

## B. How it works: the concepts behind the answers

Standard concepts that interviews and exams build on.

**Q10.** What is slow start? How fast does cwnd grow in it, and why is it called "slow"?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#slowstart)</sub>

**Q11.** What is ssthresh (the slow start threshold)? What is its initial value and when does it change?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q12.** What happens in the congestion avoidance phase?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q13.** What is AIMD? Why is the decrease multiplicative but the increase only additive?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q14.** What is congestion collapse?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#congestion)</sub>

**Q15.** What does a TCP sender do when the receiver advertises a window of zero?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

**Q16.** Who decides rwnd and who decides cwnd? Which one appears in the TCP header?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

**Q17.** What is a duplicate ACK? Why does TCP wait for three of them before fast retransmit?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

**Q18.** Why does TCP cut cwnd much more on a timeout than on 3 duplicate ACKs?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

**Q19.** Name the four TCP congestion control algorithms standardised in RFC 5681.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q20.** The Window field is 16 bits. What is the largest window without options, and how do high-speed links get bigger windows?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

## C. Drills and scenarios

cwnd drills use the lesson's per-RTT model (answers re-checked by a script). Scenarios test whether you can pick the right mechanism.

**Q21.** cwnd starts at 1 segment and ssthresh = 16 segments. No losses. Write cwnd for RTTs 1 to 8.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q22.** Continuing: in RTT 9 cwnd = 20 and three duplicate ACKs arrive. Using TCP Reno, what are ssthresh and cwnd in RTTs 10, 11 and 12?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

**Q23.** Same start, but in RTT 9 (cwnd = 20) a timeout happens instead. What are ssthresh and cwnd in RTTs 10 to 14?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

**Q24.** cwnd is 14 segments when three duplicate ACKs arrive. What happens to cwnd over the next 4 RTTs with TCP Tahoe, and with TCP Reno?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#variants)</sub>

**Q25.** A receiver's buffer is 64 KB and 40 KB of it is still unread by the app. The sender's cwnd is 30 KB and 10 KB is already in flight. How much more can the sender send right now?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

**Q26.** A powerful server sends a big file to an old phone whose app processes data slowly. The Wi-Fi and the internet are almost empty. Which mechanism limits the transfer, and which window is smaller?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

**Q27.** Your download is fast until your roommates start streaming 4K video on the same home connection; then your download slows down, although your laptop is not busy. Which mechanism is acting?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#two)</sub>

**Q28.** A phone app freezes and stops reading from its socket, but the server keeps having data to send. Describe what happens at the TCP level.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

**Q29.** A video-call app sends its media over UDP. Does TCP congestion control protect the network from it? What should the app do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#comparison)</sub>

**Q30.** On Windows, which command shows the congestion control algorithm and initial congestion window? On Linux, how can you see cwnd and ssthresh of live connections?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#real)</sub>

## D. Differences and interviewer follow-ups

Short questions an interviewer asks after your main answer.

**Q31.** Slow start vs congestion avoidance: how do they differ?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

**Q32.** Timeout vs three duplicate ACKs: what does each tell TCP, and how does Reno react to each?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

**Q33.** What is BBR, and how is it different from Reno and CUBIC?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#variants)</sub>

**Q34.** At which layers do flow control and congestion control happen? Is it only TCP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#comparison)</sub>

**Q35.** Why can't the receiver simply tell the sender about congestion, as it does for flow control?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#two)</sub>

**Q36.** Does congestion control run inside routers?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#comparison)</sub>

**Q37.** What is the silly window syndrome? 🟢  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

**Q38.** Leaky bucket vs token bucket: what is the difference?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

## E. MCQs and GATE / Govt numericals

Placement-test and exam pattern. GATE items are previous-year questions as shown on GATE Overflow.

**Q39.** Congestion in a network occurs because routers and switches have:  
<sub>✅ Seen in a prep list · Source: Testbook Congestion Control MCQs (Q7) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#two)</sub>

- (a) Tables
- (b) Queues
- (c) Cross-points
- (d) None of these

**Q40.** Which of these is a TCP congestion control algorithm?  
<sub>✅ Seen in a prep list · Source: Testbook Congestion Control MCQs (Q8) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#slowstart)</sub>

- (a) Sliding window protocol
- (b) Token Ring
- (c) Stop-and-Wait protocol
- (d) Slow start

**Q41.** In the congestion avoidance phase, the congestion window grows:  
<sub>✅ Seen in a prep list · Source: Testbook Congestion Control MCQs (Q10) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

- (a) Exponentially
- (b) Additively (linearly)
- (c) Multiplicatively
- (d) Suddenly

**Q42.** Which of the following is NOT a phase of TCP congestion control?  
<sub>✅ Seen in a prep list · Source: Testbook Congestion Control MCQs (Q4) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#phases)</sub>

- (a) Slow start
- (b) Data fragmentation
- (c) Fast retransmit
- (d) Congestion avoidance

**Q43.** What is the purpose of flow control?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking MCQs, Internetworking (Q7: "What is the purpose of flow control?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

- (a) To ensure data is retransmitted if an acknowledgement is not received
- (b) To reassemble segments in the correct order at the destination
- (c) To provide a means for the receiver to govern the amount of data sent by the sender
- (d) To regulate the size of each segment

**Q44.** A receiver has a 20,000-byte buffer holding 6,000 unread bytes and advertises all its free space. cwnd = 12,000 bytes and 3,000 bytes are unacknowledged. How many more bytes can the sender send now?  
<sub>✅ Seen in a prep list · Source: Testbook TCP/UDP and Sockets Congestion Control MCQs (Q5) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

- (a) 3,000
- (b) 5,000
- (c) 9,000
- (d) 12,000

**Q45.** In the slow start phase of the TCP congestion control algorithm, the size of the congestion window:  
<sub>🎯 GATE / Govt · Source: GATE CSE 2008 Q56 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#slowstart)</sub>

- (a) does not increase
- (b) increases linearly
- (c) increases quadratically
- (d) increases exponentially

**Q46.** Slow start: (i) cwnd increases by 2 MSS on every successful ACK; (ii) cwnd approximately doubles on every successful ACK; (iii) cwnd increases by 1 MSS every RTT; (iv) cwnd approximately doubles every RTT. Which are true?  
<sub>🎯 GATE / Govt · Source: GATE CS 2018 (as published on Testbook) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#slowstart)</sub>

- (a) Only (ii) and (iii)
- (b) Only (i) and (iii)
- (c) Only (iv)
- (d) Only (i) and (iv)

**Q47.** TCP AIMD: the window at the start of slow start is 2 MSS and the threshold at the start of the first transmission is 8 MSS. A timeout occurs during the fifth transmission. The congestion window size at the end of the tenth transmission is:  
<sub>🎯 GATE / Govt · Source: GATE CS 2012 Q65 (Testbook, GATE CS 2012 official paper) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

- (a) 8 MSS
- (b) 14 MSS
- (c) 7 MSS
- (d) 12 MSS

**Q48.** The congestion window of a TCP connection is 32 KB when a timeout occurs. RTT = 100 ms and MSS = 2 KB. How long (in ms) does it take to get back to a 32 KB window?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2014 Set 1 (GATE Overflow / ExamSIDE) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

**Q49.** RTT = 6 ms, receiver advertised window = 50 KB, slow-start threshold = 32 KB, MSS = 2 KB, connection established at t = 0, no timeouts or errors. What is the congestion window (in KB) at t + 60 ms, after all ACKs are processed?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2020 Q55 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

**Q50.** A TCP connection has cwnd = 12 MSS when a timeout occurs. All segments in the next two RTTs are acknowledged. What is the congestion window (in MSS) during the third RTT?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2024 Set 2 Q44 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

**Q51.** Slow-start threshold = 10,000 segments, RTT fixed at 1 ms, the sender always has data, segments numbered from 1, no loss. At time t (ms) the transmission of segment 2000 starts. Then:  
<sub>🎯 GATE / Govt · Source: GATE CSE 2026 Set 1 Q34 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

- (a) 9 ≤ t < 10
- (b) 10 ≤ t < 11
- (c) 11 ≤ t < 12
- (d) 12 ≤ t < 13

**Q52.** New TCP connection: receiver window constant at 48 KB, MSS = 2 KB, slow start threshold = 16 KB, no timeouts or duplicate ACKs. How many rounds of transmission does it take to reach the congestion avoidance phase?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2026 Set 2 Q48 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

**Q53.** A computer on a 10 Mbps network is regulated by a token bucket filled at 2 Mbps and initially full with 16 megabits. For how long can it transmit at the full 10 Mbps?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2008 Q58 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

- (a) 1.6 seconds
- (b) 2 seconds
- (c) 5 seconds
- (d) 8 seconds

**Q54.** A token bucket has a capacity of 1 megabyte, maximum output rate 20 megabytes per second and token arrival rate 10 megabytes per second. It is full, and the host must send 12 megabytes. What is the minimum time to send the data?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2016 Set 1 Q54 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#gate)</sub>

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q55.** Flow control and congestion control are two names for the same thing.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#comparison)</sub>

- True / False

**Q56.** The congestion window is sent to the other side in the TCP header.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

- True / False

**Q57.** A TCP sender may have at most min(rwnd, cwnd) unacknowledged bytes in flight.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#window)</sub>

- True / False

**Q58.** In slow start, cwnd grows slowly, by one segment per round trip.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#slowstart)</sub>

- True / False

**Q59.** In TCP Reno, three duplicate ACKs make cwnd go back to 1 segment.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

- True / False

**Q60.** After a timeout, both Tahoe and Reno set cwnd to 1 segment and use slow start.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#loss)</sub>

- True / False

**Q61.** When the receive window is 0, the sender closes the connection.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#flow)</sub>

- True / False

**Q62.** CUBIC is the default congestion control algorithm in Linux, Windows and Apple's systems.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#variants)</sub>

- True / False

**Q63.** UDP has built-in congestion control, like TCP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/#comparison)</sub>

- True / False
