# Lesson 22 Question Bank: Routing Basics, Static vs Dynamic Routing

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 61 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** What is a router? What does it do with a packet?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q6: "What are routers?"); SoftwareTestingHelp (Q4: "What are routers?"); Edureka (Q7: "What are Routers?"); GUVI (Q16: "What is a router?"); PrepInsta (TCS section Q8: "What is a router?"); IndiaBIX technical Q4 ("What is a gateway or Router?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

**Q2.** What is routing? How does routing work in a network?  
<sub>✅ Seen in a prep list · Source: PrepInsta Top Computer Network Interview Questions (fresher Q18: "What is routing?"); Unstop Top 100 Networking Interview Questions (Q41: "How does routing work in a network?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

**Q3.** What is a default gateway? How is it related to the default route?  
<sub>✅ Seen in a prep list · Source: GUVI (Q7: "What is a default gateway?"); Unstop (Q9: "What is a default gateway?"); Guru99 (Q52: "What is the use of a default gateway?"); underratedcoder (Q20: "What is a Default Gateway?"); Masai School (Q14: "What is the default gateway?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

**Q4.** What is a routing table, and how do you read one?  
<sub>✅ Seen in a prep list · Source: Unstop (Q68: "What is a routing table?"); Tecmint (Q11: "What is a Default Gateway, and How do you Read a Routing Table?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#table)</sub>

**Q5.** How does dynamic routing differ from static routing?  
<sub>✅ Seen in a prep list · Source: Unstop (Q70: "How does dynamic routing differ from static routing?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#comparison)</sub>

**Q6.** Explain the difference between interior and exterior gateway protocols.  
<sub>✅ Seen in a prep list · Source: Unstop (Q69: "Explain the difference between interior and exterior gateway protocols.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#types)</sub>

**Q7.** Explain EGP.  
<sub>✅ Seen in a prep list · Source: Guru99 (Q118: "Explain EGP") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#types)</sub>

**Q8.** What is the job of the network layer? Where does routing fit in?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q15: "What is the job of the Network Layer under the OSI reference model?"); Simplilearn (Q8: "What is the role of the network layer in the OSI reference model?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

**Q9.** What is a floating static route?  
<sub>✅ Seen in a prep list · Source: Unstop (Q61: "What is a floating static route?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#metric)</sub>

**Q10.** Name some routing protocols and say what kind each one is.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic)</sub>

## B. Read the routing table: where does the packet go?

Rule: longest prefix match first; default route only if nothing else matches; no match and no default = drop. Every answer here was re-checked by a script.

**Q11.** Router 1 has: 192.168.1.0/24 → eth0 (LAN) · 10.0.0.0/8 → Router 2 · 10.1.0.0/16 → Router 3 · 0.0.0.0/0 → ISP. A packet for 10.2.3.4 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#table)</sub>

- (a) eth0 (LAN)
- (b) Router 2
- (c) Router 3
- (d) ISP

**Q12.** Same table (192.168.1.0/24 → eth0 · 10.0.0.0/8 → Router 2 · 10.1.0.0/16 → Router 3 · 0.0.0.0/0 → ISP). A packet for 10.1.5.9 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

- (a) eth0 (LAN)
- (b) Router 2
- (c) Router 3
- (d) ISP

**Q13.** Same table. A packet for 8.8.8.8 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

- (a) eth0 (LAN)
- (b) Router 2
- (c) Router 3
- (d) ISP

**Q14.** Same table. A packet for 192.168.1.77 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#table)</sub>

- (a) eth0 (LAN), delivered directly
- (b) Router 2
- (c) Router 3
- (d) ISP

**Q15.** Table: 10.0.0.0/8 → Router A · 10.20.0.0/16 → Router B · 10.20.30.0/24 → Router C · 0.0.0.0/0 → ISP. A packet for 10.20.30.7 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

- (a) Router A
- (b) Router B
- (c) Router C
- (d) ISP

**Q16.** Same table (10.0.0.0/8 → A · 10.20.0.0/16 → B · 10.20.30.0/24 → C · default → ISP). A packet for 10.20.99.1 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

- (a) Router A
- (b) Router B
- (c) Router C
- (d) ISP

**Q17.** Same table. A packet for 172.16.0.1 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

- (a) Router A
- (b) Router B
- (c) Router C
- (d) ISP

**Q18.** A router has only two routes: 10.0.0.0/8 → Router A and 10.20.0.0/16 → Router B (no default route). A packet for 172.16.0.1 is:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#table)</sub>

- (a) sent to Router A
- (b) sent to Router B
- (c) dropped (an ICMP destination unreachable can be sent back)
- (d) flooded out of all interfaces

**Q19.** Table: 192.168.0.0/16 → Router A · 192.168.10.0/24 → Router B · 192.168.10.128/25 → Router C. A packet for 192.168.10.200 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

- (a) Router A
- (b) Router B
- (c) Router C
- (d) Dropped

**Q20.** Same table (192.168.0.0/16 → A · 192.168.10.0/24 → B · 192.168.10.128/25 → C). A packet for 192.168.10.50 goes to:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

- (a) Router A
- (b) Router B
- (c) Router C
- (d) Dropped

**Q21.** A routing table has two routes for overlapping networks: 10.0.0.0/8 with metric 1, and 10.1.0.0/16 with metric 5. Which one is used for 10.1.2.3, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

**Q22.** You run "ip route" on a Linux laptop and see: "default via 192.168.1.1 dev wlan0" and "192.168.1.0/24 dev wlan0 … src 192.168.1.23". Explain both lines. Where does a packet to 142.250.1.1 go?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#commands)</sub>

## C. Static routing, dynamic routing and scenarios

Interviewers like "which would you use, and why?" Give the choice and two reasons.

**Q23.** What is static routing? Give its advantages and disadvantages.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static)</sub>

**Q24.** What is dynamic routing? Give its advantages and disadvantages.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic)</sub>

**Q25.** When would you prefer static routing over dynamic routing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static)</sub>

**Q26.** In a static-routing network, the link used by a route fails. What happens, and what must be done?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static)</sub>

**Q27.** With dynamic routing, a link fails. Describe what the routers do.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic)</sub>

**Q28.** Scenario: a small shop has one router and one internet connection. Which routing would you configure?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#comparison)</sub>

**Q29.** Scenario: a company has 40 branch offices, each with two links to the head office. Static or dynamic routing? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#comparison)</sub>

**Q30.** Can static and dynamic routing be used together in one network? Give an example.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic)</sub>

**Q31.** What is convergence in routing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic)</sub>

**Q32.** Your cloud server in a public subnet cannot reach the internet. Which routing-related things would you check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#example)</sub>

## D. Differences and interviewer follow-ups

Give at least three points for each difference.

**Q33.** What is the difference between routing and forwarding?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#planes)</sub>

**Q34.** What is the difference between metric and administrative distance?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#metric)</sub>

**Q35.** What is the difference between distance vector and link state routing?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#types)</sub>

**Q36.** What is the difference between the default route and the default gateway?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

**Q37.** What is a metric? Give two examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#metric)</sub>

**Q38.** Does a router know the complete path to the destination?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

**Q39.** As a packet crosses several routers, which addresses change and which stay the same?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

**Q40.** Which commands show the routing table on Windows, Linux and a Cisco router?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#commands)</sub>

**Q41.** What are the three ways a route can get into a router's routing table?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#table)</sub>

## E. MCQs and GATE practice

Placement tests and bank IT-officer papers use this pattern.

**Q42.** Routing is a function of which OSI layer?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

- (a) Data link
- (b) Network
- (c) Transport
- (d) Session

**Q43.** In CIDR notation, the IPv4 default route is written as:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

- (a) 255.255.255.255/32
- (b) 127.0.0.1/8
- (c) 0.0.0.0/0
- (d) 192.168.0.0/16

**Q44.** Static routing is also known as:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static)</sub>

- (a) Adaptive routing
- (b) Non-adaptive routing
- (c) Flooding
- (d) Link state routing

**Q45.** When networks have a single exit point, ____ routing is employed.  
<sub>✅ Seen in a prep list · Source: IncludeHelp Computer Network MCQ ("When networks have a single exit point, ____ routing is employed?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

- (a) Static
- (b) Default
- (c) Dynamic
- (d) Flooding

**Q46.** Which of these is an exterior gateway protocol used between autonomous systems on the internet?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#types)</sub>

- (a) RIP
- (b) OSPF
- (c) BGP
- (d) EIGRP

**Q47.** OSPF is an example of a:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#types)</sub>

- (a) Distance vector protocol
- (b) Link state protocol
- (c) Path vector protocol
- (d) Static routing method

**Q48.** Which statements are true about the command "ip route 172.16.4.0 255.255.255.0 192.168.4.2"? (1) It sets up a static route. (2) The default administrative distance is used. (3) It configures the default route. (4) The mask is the source address's subnet mask.  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking MCQ, IP Routing (Q1: "Which of the following statements are true regarding the command ip route 172.16.4.0 255.255.255.0 192.168.4.2?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static)</sub>

- (a) 1 and 2
- (b) 2 and 4
- (c) 3 and 4
- (d) All of the above

**Q49.** On a Cisco router, which route source has the lowest (most trusted) default administrative distance after directly connected networks?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#metric)</sub>

- (a) OSPF
- (b) RIP
- (c) Static route
- (d) iBGP

**Q50.** In RIP, a hop count of 16 means:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#gate)</sub>

- (a) 16 routers away
- (b) The best possible route
- (c) Unreachable (infinity)
- (d) The default route

**Q51.** Forwarding table: 128.96.170.0/23 → Interface 0 · 128.96.170.0/24 → Interface 1 · 128.96.168.0/22 → Interface 2 · default → Default router. Where does 128.96.171.92 go?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#gate)</sub>

- (a) Interface 0
- (b) Interface 1
- (c) Interface 2
- (d) Default router

**Q52.** Same table (128.96.170.0/23 → 0 · 128.96.170.0/24 → 1 · 128.96.168.0/22 → 2 · default). Where does 128.96.169.1 go?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#gate)</sub>

- (a) Interface 0
- (b) Interface 1
- (c) Interface 2
- (d) Default router

**Q53.** Write the distance vector (Bellman-Ford) update rule and name one problem of distance vector routing.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#gate)</sub>

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q54.** If two routes match a destination, the router always uses the one with the lower metric.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm)</sub>

- True / False

**Q55.** Each router knows the full path to the destination.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing)</sub>

- True / False

**Q56.** The default route matches every destination address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default)</sub>

- True / False

**Q57.** Static routes automatically switch to a backup path when a link fails.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static)</sub>

- True / False

**Q58.** Dynamic routing uses some network bandwidth for routing updates.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic)</sub>

- True / False

**Q59.** OSPF is an exterior gateway protocol.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#types)</sub>

- True / False

**Q60.** Only routers have routing tables; PCs do not.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#commands)</sub>

- True / False

**Q61.** Forwarding uses the routing table that routing has built.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#planes)</sub>

- True / False
