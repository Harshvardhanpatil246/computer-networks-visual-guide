# Lesson 20 Question Bank: Flow Control: Stop-and-Wait, Sliding Window (Go-Back-N, Selective Repeat)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Core questions: seen in prep lists

Ordered by how many lists we found them in. Piggybacking was the most common; then the definition of flow control, flow vs congestion control and the sliding window.

**Q1.** What is piggybacking?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 18, Q72: "What is Piggy Backing?"); Simplilearn (Advanced Q6: "Explain piggybacking."); SoftwareTestingHelp (Q35: "Define Piggybacking?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q2.** What are the advantages and disadvantages of piggybacking?  
<sub>✅ Seen in a prep list · Source: igmguru Networking interview questions (Experienced Q1: "What are the advantages and disadvantages of piggybacking?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q3.** What is flow control?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 16, Q64: "What is Flow Control?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#why)</sub>

**Q4.** What is the difference between flow control and congestion control?  
<sub>✅ Seen in a prep list · Source: Masai School Computer Networks interview questions (Q20: "What is the difference between flow control and congestion control?"); GeeksforGeeks "Networking Interview Questions and Answers" (updated 11 Aug 2026) (Q69: "Differentiate Between Flow Control and Congestion Control") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#congestion)</sub>

**Q5.** What is a sliding window?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 18, Q71: "What is Sliding Window?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#window)</sub>

**Q6.** What is the TCP sliding window? How does it improve throughput?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks "Networking Interview Questions and Answers" (updated 11 Aug 2026) (Q67: "What is the TCP Sliding Window? How Does It Improve Throughput?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q7.** What is the Stop-and-Wait protocol? What is Stop-and-Wait ARQ?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 17, Q67: "What is Stop-and-Wait Protocol?"; Q68: "What is Stop-and-Wait Automatic Repeat Request?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

**Q8.** Compare Stop-and-Wait, Go-Back-N and Selective Repeat.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks "Networking Interview Questions and Answers" (updated 11 Aug 2026) (Q18: "Compare Stop-and-Wait, Go-Back-N, and Selective Repeat protocols.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#differences)</sub>

**Q9.** What is error control? What is ARQ?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 17, Q65: "What is Error Control?"; Q66: "What Automatic Repeat Request (ARQ)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#arq)</sub>

**Q10.** What is the use of sequence numbers in reliable transmission?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 18, Q69: "What is usage of Sequence Number in Relaible Transmission?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#arq)</sub>

**Q11.** What is pipelining in data transmission?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking interview Q&A (page 18, Q70: "What is Pipelining ?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#window)</sub>

**Q12.** Why must the Selective Repeat window be at most half the sequence number space?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks "Networking Interview Questions and Answers" (updated 11 Aug 2026) (Q19: "Why must the Selective Repeat window size be at most half the sequence number space?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr)</sub>

**Q13.** What is the difference between the congestion window (cwnd) and the receive window (rwnd)?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks "Networking Interview Questions and Answers" (updated 11 Aug 2026) (Q13: "What is the difference between the congestion window (cwnd) and the receive window (rwnd)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#congestion)</sub>

## B. Why flow control, ARQ and Stop-and-Wait

The basic ideas behind every question in section A.

**Q14.** Why is flow control needed? What happens without it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#why)</sub>

**Q15.** What is the difference between flow control and error control?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#arq)</sub>

**Q16.** In Stop-and-Wait, what happens if a frame is lost? What if the ACK is lost?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

**Q17.** Why does Stop-and-Wait need only 1-bit sequence numbers?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

**Q18.** Why is Stop-and-Wait inefficient on long or high-speed links?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

**Q19.** How does a sliding window fix the weakness of Stop-and-Wait?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#window)</sub>

## C. Go-Back-N vs Selective Repeat

The comparison is the most likely deep question in an interview.

**Q20.** Explain Go-Back-N ARQ.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

**Q21.** Explain Selective Repeat ARQ.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr)</sub>

**Q22.** What is a cumulative acknowledgement?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

**Q23.** Why does the Go-Back-N receiver throw away frames that arrived without errors?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

**Q24.** When would you prefer Go-Back-N, and when Selective Repeat?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#differences)</sub>

**Q25.** What extra work does a Selective Repeat receiver and sender do compared with Go-Back-N?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr)</sub>

**Q26.** Stop-and-Wait is described as a special case of which protocols?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#window)</sub>

## D. TCP's receive window and scenarios

TCP is only previewed here; Lesson 28 goes deeper.

**Q27.** How does TCP do flow control?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q28.** What happens when TCP's receive window becomes zero?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q29.** Is TCP's error recovery Go-Back-N or Selective Repeat?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q30.** Scenario: a video server sends to an old phone whose app is busy and reads slowly. What stops the server from flooding the phone?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#why)</sub>

**Q31.** Scenario: your download slows because a router in the middle is overloaded, although your laptop has plenty of free memory. Is that flow control or congestion control?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#congestion)</sub>

**Q32.** Does UDP provide flow control? What does an app using UDP do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

**Q33.** Scenario: window size 4; frames 0–5 are sent and frame 2 is lost. List what the receiver does and what is resent under Go-Back-N and under Selective Repeat.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

## E. MCQs

Standard placement-test pattern.

**Q34.** What is the purpose of flow control?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking objective (Internetworking, Q7: "What is the purpose of flow control?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#why)</sub>

- (a) To ensure that data is retransmitted if an acknowledgement is not received
- (b) To reassemble segments in the correct order at the destination
- (c) To provide a means for the receiver to govern the amount of data sent by the sender
- (d) To regulate the size of each segment

**Q35.** In Go-Back-N, frame 3 is lost after frames 3–6 were sent. The sender retransmits:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

- (a) Only frame 3
- (b) Frames 3, 4, 5 and 6
- (c) Frames 0 to 6
- (d) Only frames 4, 5 and 6

**Q36.** In Selective Repeat, a lost frame causes retransmission of:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr)</sub>

- (a) The whole window
- (b) Only the lost frame
- (c) All frames after the lost one
- (d) No frames

**Q37.** The receiver window size in Go-Back-N is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

- (a) 1
- (b) N
- (c) 2N
- (d) 2^k

**Q38.** Which protocol uses cumulative acknowledgements?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#differences)</sub>

- (a) Selective Repeat
- (b) Go-Back-N
- (c) Simplex
- (d) None of these

**Q39.** Which protocol needs the receiver to buffer out-of-order frames?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr)</sub>

- (a) Stop-and-Wait
- (b) Go-Back-N
- (c) Selective Repeat
- (d) All of them

**Q40.** Stop-and-Wait ARQ uses sender and receiver windows of size:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

- (a) 1 and 1
- (b) N and 1
- (c) N and N
- (d) 2 and 2

**Q41.** In Stop-and-Wait ARQ, duplicate frames are detected using:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

- (a) The CRC
- (b) 1-bit sequence numbers
- (c) The window size
- (d) Piggybacking

**Q42.** Attaching an acknowledgement to an outgoing data frame is called:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

- (a) Pipelining
- (b) Piggybacking
- (c) Bit stuffing
- (d) Multiplexing

**Q43.** Flow control mainly protects the ______, while congestion control protects the ______.  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#congestion)</sub>

- (a) network, receiver
- (b) receiver, network
- (c) sender, router
- (d) router, sender

**Q44.** TCP's flow control uses:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

- (a) The congestion window (cwnd)
- (b) The receive window (rwnd) advertised by the receiver
- (c) The TTL field
- (d) The checksum

**Q45.** Which ARQ protocol is the most efficient on a noisy link?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#differences)</sub>

- (a) Stop-and-Wait
- (b) Go-Back-N
- (c) Selective Repeat
- (d) They are all equal

## F. GATE / Govt numericals

Every number here was checked with a script. Formulas: Tt = L/B, Tp = d/v, a = Tp/Tt, Stop-and-Wait η = 1/(1+2a), window η = N/(1+2a) (max 1), GBN window ≤ 2^k − 1, SR window ≤ 2^(k−1).

**Q46.** With 3-bit sequence numbers, the maximum sender window for Go-Back-N and Selective Repeat is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 8 and 8
- (b) 7 and 4
- (c) 7 and 7
- (d) 4 and 4

**Q47.** A 1000-bit frame is sent on a 1 Mbps link 2000 km long (signal speed 2 × 10^8 m/s) using Stop-and-Wait. The efficiency is about:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 50%
- (b) 9.1%
- (c) 4.76%
- (d) 1%

**Q48.** For the same link (Tt = 1 ms, Tp = 10 ms), the window size needed for 100% utilisation is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 10
- (b) 11
- (c) 20
- (d) 21

**Q49.** To use a window of 21 frames, the minimum sequence-number bits for Go-Back-N and for Selective Repeat are:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 5 and 5
- (b) 5 and 6
- (c) 6 and 6
- (d) 4 and 5

**Q50.** Same link (a = 10) with a sliding window of 7 frames and no errors. The efficiency is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 7%
- (b) 33.3%
- (c) 70%
- (d) 100%

**Q51.** GATE CSE 2014 (Set 1): A Selective Repeat protocol uses 1 KB frames on a 1.5 Mbps link with a one-way latency of 50 ms. For 60% link utilisation, what is the minimum number of bits for the sequence number field?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

**Q52.** Frames of 1000 bits are sent over a 10^6 bps link with a propagation time of 25 ms. To pack the link fully (frames in transit), the minimum bits i for distinct sequence numbers is: (ISRO CS 2016 Q75; also listed online as GATE CS 2009)  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) i = 2
- (b) i = 3
- (c) i = 4
- (d) i = 5

**Q53.** Stop-and-Wait on a 64 kbps link with 20 ms one-way propagation delay. What minimum frame size gives at least 50% efficiency? (Ignore ACK and processing time.)  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

**Q54.** Go-Back-N with window 10 on a link where a = 49.5 and bandwidth is 1000 bps (no errors). The throughput is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 1000 bps
- (b) 500 bps
- (c) 100 bps
- (d) 10 bps

**Q55.** Using Stop-and-Wait, 10 packets must be delivered and every 4th transmission is lost. How many transmissions are needed in total?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 10
- (b) 12
- (c) 13
- (d) 14

**Q56.** For a window of N frames, the minimum number of distinct sequence numbers needed is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) N for both GBN and SR
- (b) N + 1 for GBN, 2N for SR
- (c) 2N for GBN, N + 1 for SR
- (d) 2^N for both

**Q57.** A geostationary satellite link has Tp ≈ 270 ms. With 1000-bit frames at 1 Mbps (Tt = 1 ms), Stop-and-Wait efficiency is about:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gate)</sub>

- (a) 50%
- (b) 10%
- (c) 1.85%
- (d) 0.185%

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q58.** Flow control and congestion control are the same thing.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#congestion)</sub>

- True / False

**Q59.** In Go-Back-N, the receiver buffers out-of-order frames.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

- True / False

**Q60.** Selective Repeat retransmits only the frames that were lost or damaged.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#sr)</sub>

- True / False

**Q61.** Stop-and-Wait is a sliding window protocol with a window size of 1.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#window)</sub>

- True / False

**Q62.** If an ACK is lost in Stop-and-Wait, the receiver ends up with two copies of the data delivered to the app.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

- True / False

**Q63.** Go-Back-N resends the whole window starting from its first frame, even frames already acknowledged.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#gbn)</sub>

- True / False

**Q64.** In TCP, the receive window is fixed for the whole connection.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#tcp)</sub>

- True / False

**Q65.** Stop-and-Wait works well on short, low-speed links.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/#stopwait)</sub>

- True / False
