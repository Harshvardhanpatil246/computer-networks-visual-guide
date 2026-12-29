# Lesson 26 Practice: TCP and the 3-way Handshake (and Connection Termination)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What is TCP? List five of its key features.

**Q2. (Process)** Explain the three-way handshake. The client's ISN is 4000 and the server's ISN is 7000: write the flags, sequence number and ack number of all three segments.

**Q3. (Why)** Why does TCP need three steps to open a connection, not two? Why does the side that closes first wait in TIME-WAIT?

**Q4. (Scenario)** A sender sends three 500-byte segments with seq 1001, 1501 and 2001. The segment with seq 1501 is lost; the others arrive. What ack numbers does the receiver send, and what happens next?

**Q5. (Difference)** Compare opening and closing a TCP connection, and FIN vs RST.

---

## Part B: MCQs

**M1.** In the second step of the handshake, the client's ISN was X and the server picks Y. The server's segment carries:
- (a) SYN, seq X + 1, ack Y  (b) ACK only, seq Y, ack X  (c) SYN + ACK, seq Y, ack X + 1  (d) FIN + ACK, seq Y, ack X + 1

**M2.** A TCP segment has sequence number 3001 and carries 400 bytes of data. The receiver's acknowledgement number for it will be:
- (a) 3400  (b) 3401  (c) 3002  (d) 4001

**M3.** Which TCP state does the side that closes the connection first wait in for 2 × MSL?
- (a) CLOSE-WAIT  (b) LAST-ACK  (c) FIN-WAIT-2  (d) TIME-WAIT

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
