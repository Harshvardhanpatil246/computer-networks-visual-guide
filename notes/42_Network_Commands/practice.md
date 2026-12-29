# Lesson 42 Practice: Practical Network Commands

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What are ipconfig and ifconfig? Name three things `ipconfig /all` shows that plain `ipconfig` does not.

**Q2. (Why)** Why is a successful `ping` not enough to prove that a website works, and which two commands would you use next?

**Q3. (Read the output)** `netstat -ano | findstr :8080` prints `TCP 0.0.0.0:8080 0.0.0.0:0 LISTENING 4120`. Your new server fails with "address already in use". What does the line tell you, and what do you do next?

**Q4. (Scenario)** A user says "the internet is down". `ipconfig` shows 192.168.1.23 with gateway 192.168.1.1. `ping 192.168.1.1` and `ping 8.8.8.8` work, but `nslookup google.com` says "timed out". Where is the problem, and what would you try?

**Q5. (Difference)** Compare `tracert` and `pathping`, and `netstat` and `ss`.

---

## Part B: MCQs

**M1.** Which command shows the IP address, subnet mask and default gateway on a Windows PC?
- (a) ifconfig  (b) ipconfig  (c) nslookup  (d) tracert

**M2.** You can open a site by its IP address but not by its name. Which command checks the most likely cause?
- (a) netstat -ano  (b) arp -a  (c) nslookup  (d) route print

**M3.** On Linux, which command lists listening TCP and UDP ports with the process that owns each?
- (a) ss -tulpn  (b) ip route  (c) dig +short  (d) ping -c 4

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
