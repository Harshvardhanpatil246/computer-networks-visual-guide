# Lesson 28 Practice: Flow Control vs Congestion Control (TCP)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/28-flow-vs-congestion-control/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What is congestion control? How is it different from flow control?

**Q2. (Process)** cwnd starts at 1 segment and ssthresh = 8. Write cwnd for RTTs 1 to 6. In RTT 6, three duplicate ACKs arrive. What is cwnd in RTTs 7 and 8 with TCP Reno, and with TCP Tahoe?

**Q3. (Why)** Why does TCP cut its window much more after a timeout than after three duplicate ACKs?

**Q4. (Scenario)** A receiver's buffer is 32 KB and 20 KB is still unread. The sender's cwnd is 16 KB and 4 KB is in flight. How much more can it send now, and which control is the limit?

**Q5. (Difference)** Compare TCP Tahoe and TCP Reno.

---

## Part B: MCQs

**M1.** In the slow start phase of TCP congestion control, the congestion window:
- (a) does not increase  (b) increases linearly  (c) increases quadratically  (d) increases exponentially

**M2.** A receiver advertises rwnd = 6 KB and the sender's cwnd is 10 KB. The most unacknowledged data the sender may have in flight is:
- (a) 4 KB  (b) 6 KB  (c) 10 KB  (d) 16 KB

**M3.** A timeout occurs when cwnd = 24 MSS. The new ssthresh and cwnd are:
- (a) ssthresh 12, cwnd 12  (b) ssthresh 12, cwnd 1  (c) ssthresh 24, cwnd 1  (d) ssthresh 6, cwnd 1

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
