# Lesson 36 Practice: What happens when you type a URL and press Enter

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/questions.html).

---

## Part A: Short answers

**Q1. (Process)** List the main steps from pressing Enter on `https://www.google.com` to seeing the page, in order. Name the protocol used at each step. Then say it out loud in about 60 seconds.

**Q2. (Why)** Why must DNS come before the TCP handshake? Why does the TLS handshake come after the TCP handshake? Which protocol combines the two handshakes?

**Q3. (Scenario)** You type `http://github.com` in Chrome. GitHub is on the HSTS preload list. What changes in the journey compared with an ordinary http site?

**Q4. (Scenario)** You open the same site again one minute later. Which steps are skipped or shortened, and why?

**Q5. (Difference)** During the journey, what is the difference between the DNS cache and the HTTP cache? Which address changes at every hop: the MAC address or the IP address?

---

## Part B: MCQs

**M1.** (GATE CSE 2024 style) All caches are empty and one TCP connection is used. In what order do these leave the computer: (i) HTTP GET for the index page, (ii) DNS request, (iii) HTTP GET for an image, (iv) TCP SYN?
- (a) (iv), (ii), (iii), (i)  (b) (ii), (iv), (iii), (i)  (c) (ii), (iv), (i), (iii)  (d) (iv), (ii), (i), (iii)

**M2.** Which part of `https://shop.example.com/cart?id=7#pay` is never sent to the server?
- (a) /cart  (b) #pay  (c) ?id=7  (d) shop.example.com

**M3.** To send the first packet to a web server on another network, the laptop uses ARP to find the MAC address of:
- (a) the web server  (b) the DNS root server  (c) the ISP's router  (d) its default gateway

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
