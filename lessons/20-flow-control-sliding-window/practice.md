# Lesson 20 Practice: Flow Control: Stop-and-Wait, Sliding Window (Go-Back-N, Selective Repeat)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/20-flow-control-sliding-window/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What is flow control, and at which layers is it done?

**Q2. (Why)** Why is Stop-and-Wait inefficient on a satellite link but fine on a short LAN cable?

**Q3. (Scenario)** A sender using a window of 4 sends frames 0, 1, 2, 3, 4, 5. Frame 2 is lost; the rest arrive. Which frames are resent with Go-Back-N, and which with Selective Repeat? What does each receiver do with frames 3, 4 and 5?

**Q4. (Difference)** Flow control vs congestion control: what does each protect, and how does TCP do each?

**Q5. (Concept)** What is piggybacking? Give one advantage and one disadvantage.

---

## Part B: MCQs

**M1.** In Go-Back-N, when frame 2 is lost and frames 3–5 have also been sent, the sender retransmits:
- (a) Only frame 2  (b) Frames 2, 3, 4 and 5  (c) Frames 0 to 5  (d) Nothing; the receiver repairs it

**M2.** With a 3-bit sequence number, the maximum sender window in Selective Repeat is:
- (a) 8  (b) 7  (c) 4  (d) 1

**M3.** The main purpose of flow control is to:
- (a) Let the receiver govern how much data the sender sends  (b) Find the best route through the network  (c) Encrypt the data  (d) Detect bit errors with a CRC

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
