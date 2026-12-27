# Lesson 14 Question Bank: NAT (Network Address Translation)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Core questions: asked again and again

Practise these out loud. "What is NAT and why is it important?" and "types of NAT" are the favourites.

**Q1.** What is NAT (Network Address Translation), and why is it important?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io Cognizant GenC interview questions (Topic 5: Networking and Protocols, Q5: "What is NAT (Network Address Translation), and why is it important?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#why)</sub>

**Q2.** What are private IP addresses, and what is NAT?  
<sub>✅ Seen in a prep list · Source: Tecmint networking interview questions (Q6: "What are Private IP addresses, and What is NAT?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#why)</sub>

**Q3.** What is NAT? Explain how it works step by step.  
<sub>✅ Seen in a prep list · Source: GUVI Top 35 Networking Interview Questions (Q24: "What is NAT?"); Unstop Top 100 Networking Interview Questions (Q14: "What is NAT?"); underratedcoder Networks Q&A (Q9: "What is NAT (Network Address Translation)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

**Q4.** What are the different types of NAT? (Static, Dynamic, PAT)  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q56: "What are the different types of NAT? (Static, Dynamic, PAT)") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q5.** What is port forwarding? Why is it needed?  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q36: "What is port forwarding?"); underratedcoder Q9 answer mentions adding a port forward · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

**Q6.** Why does NAT break some peer-to-peer apps?  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks Q&A (follow-up under Q9: "Why does NAT break some peer-to-peer apps?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

**Q7.** Explain how NAT traversal works.  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q73: "Explain how NAT traversal works.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

**Q8.** What is the difference between a public and a private IP address, and how does NAT connect them?  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks Q&A (Q8: "What is the difference between Public and Private IP addresses?"); Unstop (Q7: "What are public and private IP addresses?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#why)</sub>

## B. How NAT works: the translation table

What changes, where, and why the server never sees your private IP.

**Q9.** What is a NAT translation table? What does one row contain?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

**Q10.** Which header fields does NAT change on the way out, and which on the way back?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

**Q11.** In Lesson 8 we said IP addresses stay the same across every hop. How does NAT fit with that?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

**Q12.** A web server logs the IP address of every visitor. You visit it from your laptop at home (192.168.1.10). Which IP does the server log, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

**Q13.** ipconfig shows 192.168.1.10, but a "what is my IP" website shows 203.0.113.7. Explain the difference.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#why)</sub>

**Q14.** Why are NAT table entries removed after some time?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

**Q15.** Where does NAT usually run? Give three examples.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

## C. Types of NAT and PAT

Static vs dynamic vs PAT, and why ports matter.

**Q16.** What is PAT (Port Address Translation)? What are its other names?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

**Q17.** With PAT, how does the router know which device a reply belongs to?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

**Q18.** Two devices at home both send from source port 50001 at the same time. Does PAT break? Why not?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

**Q19.** When would you use static NAT instead of PAT?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q20.** Why does dynamic NAT save fewer addresses than PAT?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q21.** Which type of NAT does a home Wi-Fi router use, and why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q22.** What are SNAT and DNAT? (Awareness)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q23.** About how many simultaneous conversations can PAT map onto one public IP, and what limits it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

## D. Read the NAT table

Look at the table and answer. These test whether you really understand translation.

**Q24.** NAT table:  
192.168.1.10 : 50001 → 203.0.113.7 : 40001  
192.168.1.11 : 50001 → 203.0.113.7 : 40002  
192.168.1.12 : 52000 → 203.0.113.7 : 40003  
A reply arrives for 203.0.113.7 : 40003. Where does the router send it, and what does it change?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

**Q25.** Using the same NAT table as before (public ports 40001–40003 in use), a packet arrives from the Internet for 203.0.113.7 : 45000. What happens, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

**Q26.** The phone at 192.168.1.11 opens a new connection from source port 50002. Write the new row the router would add if the next free public port is 40004.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

**Q27.** A table shows:  
192.168.1.50 ↔ 203.0.113.10 (permanent)  
192.168.1.51 ↔ 203.0.113.11 (permanent)  
Which type of NAT is this, and what does it allow?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q28.** A router has the pool 203.0.113.20–203.0.113.21 and no port translation. Hosts .11 and .12 are using both addresses. Host .13 starts browsing. What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

**Q29.** A router has this port-forwarding rule: public port 8080 → 192.168.1.60 : 80. A friend opens http://203.0.113.7:8080. Trace the packet.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

## E. Port forwarding, CGNAT, P2P, security and IPv6

Scenarios and follow-ups that interviewers build on the basic question.

**Q30.** Why can't a server on the Internet start a connection to your laptop behind NAT?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

**Q31.** What risks come with port forwarding?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

**Q32.** What is UPnP, and why do many people switch it off? (Awareness)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

**Q33.** What is carrier-grade NAT (CGNAT)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

**Q34.** Your port-forwarding rule is correct, but friends still can't reach your home server. Your router's WAN address is 100.64.12.34. What is going on?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

**Q35.** What is 100.64.0.0/10, and is it a private range?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

**Q36.** Give two problems that carrier-grade NAT causes for users.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

**Q37.** What do STUN and TURN do? (Awareness)  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

**Q38.** What is "hole punching" in NAT traversal?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

**Q39.** Why don't apps just use a TURN relay all the time?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

**Q40.** Is NAT a firewall? Explain.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#security)</sub>

**Q41.** What are the disadvantages / side effects of NAT?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#security)</sub>

**Q42.** What is an ALG (Application Layer Gateway) in NAT? (Awareness)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#security)</sub>

**Q43.** Does IPv6 need NAT? Then how are IPv6 devices protected?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#ipv6)</sub>

**Q44.** At home your phone, laptop and TV are all online at once using one connection from your ISP. Walk through what NAT does when the TV streams a video.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#example)</sub>

## F. MCQs (placement / govt-exam style)

Click an option; the answer is shown after you choose.

**Q45.** The main reason NAT was introduced is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#why)</sub>

- (a) To encrypt traffic
- (b) To conserve public IPv4 addresses
- (c) To translate domain names
- (d) To speed up routing

**Q46.** Which type of NAT maps many private addresses to one public address using port numbers?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

- (a) Static NAT
- (b) Dynamic NAT
- (c) PAT
- (d) NAT64

**Q47.** Static NAT provides:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

- (a) Many-to-one mapping
- (b) One-to-one fixed mapping
- (c) One-to-one mapping from a pool
- (d) Domain-to-IP mapping

**Q48.** For a packet going from a private host to the Internet, NAT changes the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

- (a) Destination IP
- (b) Source IP
- (c) TTL only
- (d) Destination MAC only

**Q49.** To host a web server on a PC behind a home router, you must configure:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding)</sub>

- (a) DNS forwarding
- (b) Port forwarding
- (c) ARP spoofing
- (d) Dynamic NAT

**Q50.** Which address block is reserved as shared address space for carrier-grade NAT?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

- (a) 10.0.0.0/8
- (b) 172.16.0.0/12
- (c) 100.64.0.0/10
- (d) 169.254.0.0/16

**Q51.** Which protocol helps a device behind NAT learn its public IP address and port?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

- (a) ARP
- (b) DHCP
- (c) STUN
- (d) ICMP

**Q52.** When two peers behind NAT cannot connect directly, traffic can be sent through:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p)</sub>

- (a) A DNS server
- (b) A TURN relay server
- (c) A DHCP server
- (d) A switch

**Q53.** NAT primarily operates at which OSI layer?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#gate)</sub>

- (a) Data link
- (b) Network
- (c) Session
- (d) Application

**Q54.** Another name for PAT is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

- (a) NAT overload
- (b) Static NAT
- (c) Reverse ARP
- (d) Subnetting

**Q55.** In Cisco NAT terms, the public address that an inside host is translated to is called the:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#gate)</sub>

- (a) Inside local
- (b) Inside global
- (c) Outside local
- (d) Outside global

**Q56.** After NAT changes an IP address, which must be recalculated?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#gate)</sub>

- (a) Only the MAC address
- (b) The IP header checksum and the TCP/UDP checksum
- (c) The subnet mask
- (d) Nothing

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q57.** NAT is a complete replacement for a firewall.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#security)</sub>

- True / False

**Q58.** A web server you visit from home sees your laptop's private IP address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

- True / False

**Q59.** Home routers usually use static NAT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types)</sub>

- True / False

**Q60.** PAT translates port numbers as well as IP addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat)</sub>

- True / False

**Q61.** Port forwarding on your home router works even if your ISP uses carrier-grade NAT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

- True / False

**Q62.** IPv6 removes the need for NAT to save addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#ipv6)</sub>

- True / False

**Q63.** IP addresses never change between source and destination, even with NAT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how)</sub>

- True / False

**Q64.** 100.64.0.0/10 is one of the RFC 1918 private ranges.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat)</sub>

- True / False
