# Lesson 24 Practice: ICMP, ping, traceroute

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What is ICMP? At which layer does it work, and does it use port numbers?

**Q2. (Why)** Why does IP need a helper protocol like ICMP? Give two ICMP messages a router can send back to the sender, and when it sends each one.

**Q3. (Read the output)** You run `ping 10.0.0.5` and see `Reply from 10.0.0.20: Destination host unreachable.` four times, and the summary says `Lost = 0 (0% loss)`. Your PC's address is 10.0.0.20. Did the ping succeed? Who sent the message, and why does the summary say 0% loss?

**Q4. (How it works)** Explain step by step how traceroute finds the routers on a path. What does a row of `*  *  *` mean?

**Q5. (Scenario)** A user says "the internet is not working". `ping 192.168.1.1` (the gateway) works, `ping 8.8.8.8` works, but `ping google.com` says "could not find host". What is the problem, and what would you check? What would you do if `ping 8.8.8.8` had failed instead?

---

## Part B: MCQs

**M1.** Which ICMP message does traceroute depend on to learn the address of each router on the path?
- (a) Echo reply  (b) Redirect  (c) Time exceeded  (d) Source quench

**M2.** `ping 127.0.0.1` succeeds. What has been tested?
- (a) The Wi-Fi link to the router  (b) The local TCP/IP software of the PC  (c) Internet access  (d) The DNS server

**M3.** A web server does not reply to ping, but its website opens normally in a browser. The most likely reason is:
- (a) The server is down  (b) DNS is broken  (c) A firewall blocks ICMP echo requests but allows HTTPS  (d) The TTL is too high

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
