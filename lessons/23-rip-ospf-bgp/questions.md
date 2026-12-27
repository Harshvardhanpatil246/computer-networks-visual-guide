# Lesson 23 Question Bank: Routing Protocols: RIP, OSPF, BGP (overview)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** What is RIP (Routing Information Protocol)?  
<sub>✅ Seen in a prep list · Source: Unstop (Q48: "What is RIP (Routing Information Protocol)?"); Guru99 (Q17: "What is RIP?"); Edureka (Q23: "What is RIP?"); IndiaBIX technical (Q135: "What is RIP (Routing Information Protocol)?"); lets-code (Protocols & IP Addressing Q1: "What is RIP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q2.** What is OSPF? What is its main purpose?  
<sub>✅ Seen in a prep list · Source: GUVI (Q31: "What is OSPF?"); Unstop (Q47: "What is OSPF (Open Shortest Path First)?"); Guru99 (Q36: "What is the main purpose of OSPF?"); Edureka (Q33: "What is OSPF?"); lets-code (Protocols & IP Addressing Q2: "What is the main purpose of OSPF?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

**Q3.** What is BGP (Border Gateway Protocol)?  
<sub>✅ Seen in a prep list · Source: GUVI (Q30: "What is BGP?"); Unstop (Q42: "What is BGP (Border Gateway Protocol)?"); lets-code (Advanced Networking Q15: "What is BGP (Border Gateway Protocol)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q4.** Explain BGP and why it is called a path vector protocol.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q25: "Explain BGP and Why It Is Called a Path-Vector Protocol.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q5.** What are the differences between RIP, OSPF and BGP?  
<sub>✅ Seen in a prep list · Source: underratedcoder (company table: "routing (RIP/OSPF/BGP differences)", listed for mid-tier and backend-focused companies) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#compare)</sub>

**Q6.** Compare OSPF and BGP routing protocols.  
<sub>✅ Seen in a prep list · Source: Skill-Lync (Computer Networks, Routing Protocols: "Compare OSPF and BGP routing protocols.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#compare)</sub>

**Q7.** Why does OSPF converge faster than RIP? Explain the Dijkstra algorithm used in OSPF.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q23: "Why Does OSPF Converge Faster Than RIP? Explain the Dijkstra Algorithm Used in OSPF.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

**Q8.** Compare distance vector and link state routing protocols.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q21: "Compare Distance Vector and Link-State Routing Protocols") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls)</sub>

**Q9.** Why does RIP suffer from the count-to-infinity problem, and how do split horizon and route poisoning help?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q22: "Why Does RIP Suffer from the Count-to-Infinity Problem, and How Do Split Horizon and Route Poisoning Solve It?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q10.** What is split horizon?  
<sub>✅ Seen in a prep list · Source: Unstop (Q66: "What is split-horizon in networking?"); IndiaBIX IP Routing MCQ (Q5: "What is split horizon?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q11.** Differentiate between interior and exterior gateway protocols, with examples.  
<sub>✅ Seen in a prep list · Source: Unstop (Q69: "Explain the difference between interior and exterior gateway protocols."); GeeksforGeeks Networking Interview Questions (Q27: "Differentiate Between Interior Gateway Protocols (IGPs) and Exterior Gateway Protocols (EGPs)") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as)</sub>

**Q12.** How does BGP prevent routing loops?  
<sub>✅ Seen in a prep list · Source: Unstop (Q83: "How does BGP prevent routing loops?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q13.** What is a BGP peer (neighbour)?  
<sub>✅ Seen in a prep list · Source: Unstop (Q85: "What is a BGP peer?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q14.** Explain what EIGRP is.  
<sub>✅ Seen in a prep list · Source: Unstop (Q87: "Explain what EIGRP (Enhanced Interior Gateway Routing Protocol) is.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#others)</sub>

## B. Autonomous systems, distance vector and RIP

Explain the idea first, then the numbers.

**Q15.** What is an autonomous system (AS)? What is an AS number?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as)</sub>

**Q16.** What is distance vector routing? Write the rule a router uses to update its table.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#dv)</sub>

**Q17.** Why is distance vector routing called "routing by rumour"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#dv)</sub>

**Q18.** What metric does RIP use, and what is its maximum? Why is the limit so small?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q19.** How often does RIP send updates, what does it send, and over which transport?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#dv)</sub>

**Q20.** What is the difference between RIPv1 and RIPv2?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q21.** Give three disadvantages of RIP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q22.** Besides split horizon, name and explain two other fixes for count to infinity.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

**Q23.** Line network: Net A – R1 – R2 – R3 – R4 – Net D, each link 1 hop, distance vector routing, all routers start knowing only their own networks. After round 2, what does R3 know about Net A?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#dv)</sub>

- (a) Nothing yet
- (b) A = 1 via R2
- (c) A = 2 via R2
- (d) A = 3 via R4

## C. Link state and OSPF

Hello → advertise → flood → same map → Dijkstra.

**Q24.** What is link state routing? Describe its steps.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls)</sub>

**Q25.** What is a link-state advertisement (LSA), and what is flooding?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls)</sub>

**Q26.** In OSPF, all routers in an area have the same map. Do they all have the same routing table?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls)</sub>

**Q27.** How is the OSPF cost of a link calculated? What is the cost of a 10 Mbps link and a 1 Gbps link on a Cisco router?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

**Q28.** What are OSPF areas? What is area 0?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

**Q29.** Links: R1–R2 cost 10, R1–R3 cost 1, R3–R4 cost 1, R4–R2 cost 1, R4–R5 cost 2, R2–R5 cost 10. Which path does OSPF use from R1 to R5, and which would RIP use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

**Q30.** Does OSPF use TCP or UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

**Q31.** Give the advantages and disadvantages of OSPF.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

## D. BGP, scenarios and interviewer follow-ups

Give a reason with every answer.

**Q32.** Why does BGP run over TCP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q33.** What is the difference between eBGP and iBGP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q34.** BGP is called "policy based". What does that mean? Give an example.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q35.** Explain how BGP convergence works.  
<sub>✅ Seen in a prep list · Source: Unstop (Q97: "Explain how BGP convergence works.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q36.** What happened in the Facebook outage of 4 October 2021, and what does it show about BGP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

**Q37.** Scenario: a company has 300 routers in 10 buildings with backup links, and connects to two ISPs. Which protocols would you use where?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#compare)</sub>

**Q38.** Does your home Wi-Fi router run RIP, OSPF or BGP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#example)</sub>

**Q39.** At which layer do RIP, OSPF and BGP work?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#compare)</sub>

**Q40.** Why is OSPF preferred over RIP in large networks?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#compare)</sub>

## E. MCQs and GATE practice

Placement tests and bank IT-officer papers use this pattern.

**Q41.** BGP stands for:  
<sub>✅ Seen in a prep list · Source: AffairsCloud Computer Networking Questions Set 14 (Q4: "BGP Stands for?"; page says it is for SBI Assistant Manager (System) and IBPS SO (IT Officer); 5 options trimmed to 4) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

- (a) Balanced Gateway Protocol
- (b) Border Gateway Protocol
- (c) Broadband Gateway Protocol
- (d) Balanced Goal Protocol

**Q42.** RIP and OSPF are two examples of ____.  
<sub>✅ Seen in a prep list · Source: IncludeHelp Computer Network MCQ (Q35: "RIP and OSPF are two examples of ____.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as)</sub>

- (a) Interior Routing Protocol
- (b) Exterior Routing Protocol

**Q43.** Which of the following is an example of an exterior routing protocol?  
<sub>✅ Seen in a prep list · Source: IncludeHelp Computer Network MCQ (Q36: "Which of the following is the example of exterior Routing Protocol?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as)</sub>

- (a) RIP
- (b) OSPF
- (c) BGP

**Q44.** Which of the following is an example of an Interior Gateway Protocol (IGP)?  
<sub>✅ Seen in a prep list · Source: AffairsCloud Computer Networking Questions Set 14 (Q8: "Which of the following is an example for Interior Gateway Protocol (IGP)?"; 5 options trimmed to 4) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as)</sub>

- (a) Open Shortest Path First (OSPF)
- (b) Routing Information Protocol (RIP)
- (c) Border Gateway Protocol (BGP)
- (d) Both OSPF and RIP

**Q45.** Which protocol uses link state routing?  
<sub>✅ Seen in a prep list · Source: AffairsCloud Computer Networking Questions Set 4 (Q8: "Which Protocol use link state routing?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls)</sub>

- (a) OSPF
- (b) IGRP
- (c) RIP
- (d) None

**Q46.** Which statements are true about classless routing protocols? (1) Discontiguous networks are not allowed. (2) Variable length subnet masks are permitted. (3) RIPv1 is a classless routing protocol. (4) IGRP supports classless routing within the same autonomous system. (5) RIPv2 supports classless routing.  
<sub>✅ Seen in a prep list · Source: IndiaBIX IP Routing MCQ (Q3: "Which statement is true regarding classless routing protocols?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

- (a) 1, 3 and 5
- (b) 3 and 4
- (c) 2 and 5
- (d) None of the above

**Q47.** Consider: I. RIP uses distance vector routing. II. RIP packets are sent using UDP. III. OSPF packets are sent using TCP. IV. OSPF operation is based on link-state routing. Which are correct?  
<sub>✅ Seen in a prep list · Source: GATE CSE 2017 Set 2 (Q9, on GATE Overflow: statements about RIP and OSPF in IPv4) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#gate)</sub>

- (a) I and IV only
- (b) I, II and III only
- (c) I, II and IV only
- (d) II, III and IV only

**Q48.** Which is TRUE about the interior gateway protocols RIP and OSPF? (based on GATE CSE 2014 Set 2; options reworded)  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#gate)</sub>

- (a) RIP uses link state routing and OSPF uses distance vector routing
- (b) RIP uses distance vector routing and OSPF uses link state routing
- (c) Both use link state routing
- (d) Both use distance vector routing

**Q49.** Match (based on GATE CSE 2025 Set 2): P. Distance vector routing, Q. Link state routing with 1. Dijkstra, 2. Bellman-Ford.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#gate)</sub>

- (a) P-1, Q-2
- (b) P-2, Q-1
- (c) P-1, Q-1
- (d) P-2, Q-2

**Q50.** RIP sends its routing updates using:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

- (a) TCP port 179
- (b) UDP port 520
- (c) IP protocol 89
- (d) TCP port 520

**Q51.** The backbone area in OSPF is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

- (a) Area 1
- (b) Area 0
- (c) Area 255
- (d) Any area the admin chooses

**Q52.** BGP is best described as a:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

- (a) Distance vector protocol
- (b) Link state protocol
- (c) Path vector protocol
- (d) Static routing method

**Q53.** A RIP router learns a route with hop count 15 and passes it to its neighbour. The neighbour records:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

- (a) 15, reachable
- (b) 16, unreachable
- (c) 14, reachable
- (d) 0, directly connected

**Q54.** Router X has neighbours A (link cost 2), B (cost 5) and C (cost 1). Their distance vectors give distances to Y of A: 6, B: 2, C: 9. Using distance vector routing, what is X's distance to Y and the next hop?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#gate)</sub>

**Q55.** Run Dijkstra from R1 on: R1–R2 10, R1–R3 1, R3–R4 1, R4–R2 1, R4–R5 2, R2–R5 10. Give the order in which routers are confirmed and the final distances.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q56.** OSPF sends its packets using TCP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

- True / False

**Q57.** The maximum hop count in RIP is 15.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

- True / False

**Q58.** BGP is a distance vector protocol.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp)</sub>

- True / False

**Q59.** In OSPF, all routers in an area hold the same link-state database.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls)</sub>

- True / False

**Q60.** RIP sends updates only when something changes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#dv)</sub>

- True / False

**Q61.** BGP is used between autonomous systems.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as)</sub>

- True / False

**Q62.** Split horizon removes every possible routing loop in RIP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip)</sub>

- True / False

**Q63.** OSPF always chooses the path with the fewest hops.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf)</sub>

- True / False
