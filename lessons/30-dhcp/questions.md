# Lesson 30 Question Bank: DHCP (Dynamic Host Configuration Protocol)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** What is DHCP? Why is it used?  
<sub>✅ Seen in a prep list · Source: GUVI (Q10: "What is DHCP?"); Simplilearn ("What do you understand by DHCP?"); Unstop (Q11: "What is DHCP and why is it used?"); Guru99 (Q47: "What is DHCP?"); Masai School (Q30: "What is DHCP?"); Edureka (Q35: "What is DHCP?"); PrepInsta (fresher Q9: "What is DHCP?"; Infosys section Q3: "What is the use of DHCP?"); SoftwareTestingHelp (Q23: "Explain DHCP briefly."); Final Round AI hardware and networking list (Q9: "What is DHCP?"); placementpreparation.io fresher list (Basic Q11: "What is DHCP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#what)</sub>

**Q2.** How does DHCP work? Explain the DORA process.  
<sub>✅ Seen in a prep list · Source: Tecmint (Q9: "What is DHCP, and How does it Work?", answer: "a four-step process called DORA"); GeeksforGeeks (Q32: "What is DHCP and explain the DORA process."); underratedcoder (Q5, answer: "The client broadcasts Discover. A server offers an address. The client requests it, and the server acknowledges the lease."; company table: "DHCP DORA" for mid-tier and backend-focused companies); SoftwareTestingHelp (Q46: "Expand DHCP and describe how it works."); Final Round AI DHCP list (Q1: "What is DHCP and how does it work?"; Q2: "Explain the DHCP lease process."); PyNet Labs (Q2: "How do DHCP works?"); EDUCBA (Q4: "How does DHCP work?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

**Q3.** Why does the first DHCP message have to be a broadcast?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q5 follow-up: "Why does the first message have to be a broadcast?", answer: "The client has no IP yet, so it cannot unicast to a server it does not know.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

**Q4.** What information does a DHCP server give a client besides the IP address?  
<sub>✅ Seen in a prep list · Source: PyNet Labs DHCP list (Q4: "What is a DHCP server and what information it provide to the host?"; Q12: "What information can DHCP provide besides an IP address?"); Final Round AI DHCP list (Q6: "Describe the role of DHCP options and give examples of commonly used options."); IndiaBIX TCP/IP (Q4: "…automates the IP configuration, including IP address, subnet mask, default gateway, and DNS information…") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#what)</sub>

**Q5.** Which ports does DHCP use, and over which transport protocol?  
<sub>✅ Seen in a prep list · Source: EDUCBA (Q5: "Which port does DHCP use?"); GUVI (Q10 answer: "The server listens on UDP port 67, while clients listen on port 68.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

**Q6.** How does DHCP help in network administration? What is a DHCP scope?  
<sub>✅ Seen in a prep list · Source: Simplilearn (Basic Q13: "How does dynamic host configuration protocol help in network administration?"); Guru99 (Q90: "How does dynamic host configuration protocol aid in network administration?"); EDUCBA (Q2: "What is a DHCP scope?"); PyNet Labs (Q9: "What is a DHCP scope and its different types?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#why)</sub>

**Q7.** What is a DHCP lease?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q8: "What is an IP lease?"; Q11: "What is a DHCP lease?"); EduRev "Test: DHCP Application Layer" (Q4: "IP assigned for a client by DHCP server is …") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q8.** What is APIPA? What does a 169.254.x.x address mean?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q33: "What is APIPA and why is it important?"); PyNet Labs (Q21: "What do you mean by APIPA IP address?"); EDUCBA (Q15: "What do you mean by an APIPA IP address?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa)</sub>

**Q9.** What is a DHCP relay agent, and why is it needed?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q5: "What is a DHCP relay agent and explain its purpose?"); Final Round AI DHCP list (Q8: "What is the purpose of the DHCP relay agent?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#relay)</sub>

**Q10.** What is the difference between a dynamic, a reserved and a static IP address?  
<sub>✅ Seen in a prep list · Source: Final Round AI DHCP list (Q5: "What is the difference between dynamic, static, and reserved IP addresses in DHCP?"); PyNet Labs (Q15: "What is the difference between DHCP and static IP addressing?"); placementpreparation.io fresher list (Intermediate Q5: "Compare static IP and dynamic IP addresses."); SoftwareTestingHelp (Q41: "Define Static IP and Dynamic IP."); Unstop (Q27: "What is a static IP address?", Q28: "What is a dynamic IP address?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#reserve)</sub>

**Q11.** What is a DHCP reservation? Why would a printer use one instead of a dynamic address?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q18: "Why would a printer use a reservation instead of a dynamic address?"; Q23: "What exactly is IP Reservation?"; Q13: "What is an exclusion range and reservation in DHCP?"); underratedcoder (Q5 answer: "A reservation pins one MAC to one address.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#reserve)</sub>

**Q12.** Which Windows commands release and renew a DHCP address, and how do you see the lease details?  
<sub>✅ Seen in a prep list · Source: EDUCBA (Q13: "What is the command for releasing an IP address?"; Q14: "What command renews an IP address?"); SoftwareTestingHelp (Q22: "What are Ipconfig and Ifconfig?", answer: ipconfig "also helps to modify the DHCP protocol and DNS settings") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa)</sub>

## B. How DORA works: the details

Who sends what, to which address, and why. These are the usual follow-ups after "explain DORA".

**Q13.** What source and destination IP and MAC addresses does a DHCP Discover use? Why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

**Q14.** Why is the DHCP Request broadcast, even though the client already knows which server it chose?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

**Q15.** What does a DHCP Offer contain?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

**Q16.** What is the purpose of the DHCP ACK message?  
<sub>✅ Seen in a prep list · Source: Final Round AI DHCP list (Q18: "What is the purpose of the DHCP ACK message?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

**Q17.** What happens if two DHCP servers answer the same Discover?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

**Q18.** UDP does not resend lost packets. What happens if a DHCP Discover or Offer is lost?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

**Q19.** Most clients use a random (ephemeral) source port. Why does a DHCP client use the fixed port 68?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

**Q20.** Are the DHCP Offer and ACK sent as broadcast or unicast?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

**Q21.** After receiving the ACK, how does the client make sure the address is not already in use? What if it is? (DHCPDECLINE)  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q6: "What is the DHCP decline message?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q22.** How does DHCP prevent or handle IP address conflicts?  
<sub>✅ Seen in a prep list · Source: Final Round AI DHCP list (Q10: "How does DHCP handle IP address conflicts?"); SoftwareTestingHelp (Q23 answer: DHCP cannot detect manually configured devices using an address from its pool, which causes an IP conflict error) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#why)</sub>

## C. Lease, relay, reservation, APIPA and troubleshooting scenarios

Interviewers like "what happens if…?" Name the mechanism, then the effect.

**Q23.** When does a DHCP client renew its lease? What are T1 and T2?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q24.** What happens when a DHCP lease expires without being renewed?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q25.** What is a DHCPNAK, and when is it sent?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q22: "What is the DHCPNAK message?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q26.** What is DHCPINFORM?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q19: "What Is DHCPInform?"); EDUCBA (Q7: "What Is DHCPInform?"); Final Round AI DHCP list (Q22: "Explain the significance of the DHCP INFORM message.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q27.** What is the default lease duration on a Windows DHCP server? When would you make leases shorter?  
<sub>✅ Seen in a prep list · Source: EDUCBA (Q10: "What is the default time for assigning a new IP address to a client?", answer "8 Days") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q28.** When a request arrives through a relay agent, how does the DHCP server know which subnet's pool to use?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#relay)</sub>

**Q29.** Scenario: users on one subnet suddenly stop getting addresses, while other subnets are fine. What could be wrong?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q34: "Users suddenly stop getting addresses in one subnet. What could be wrong?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#relay)</sub>

**Q30.** Scenario: the DHCP server fails. What happens to existing clients, and to new clients?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q29: "If a DHCP server fails. What will happen to the existing clients and new clients trying to obtain an IP Address?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q31.** Scenario: a user gets a valid IP address from DHCP but still cannot open websites. Why?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q35: "A user gets an IP address but still cannot browse websites. Why?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa)</sub>

**Q32.** Scenario: a user's system shows "Limited Connectivity". How would you approach it?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io fresher list (Conceptual Q1: "A user reports that their system shows 'Limited Connectivity.' How would you approach the issue?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa)</sub>

**Q33.** Scenario: the DHCP pool is exhausted, and new devices get no address. What would you do?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q31: "What steps will you take if the DHCP pool is exhausted?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa)</sub>

**Q34.** Scenario: you close your laptop at home and open it on the college Wi-Fi. It asks to keep its home address. What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

**Q35.** Scenario: your Raspberry Pi test server gets a different IP after every reboot, so your scripts break. How do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#reserve)</sub>

**Q36.** Can DHCP support statically defined (fixed) addresses?  
<sub>✅ Seen in a prep list · Source: EDUCBA (Q9: "Can DHCP Support Statically Defined Addresses?"); PyNet Labs (Q20: "Can DHCP Support Statically Defined Addresses?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#reserve)</sub>

## D. Differences and interviewer follow-ups

Short, precise answers. Each one checks that you really understood.

**Q37.** What is the difference between DHCP and DNS? People often mix them up.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#compare)</sub>

**Q38.** DHCP, DNS, ARP and RARP all involve addresses. Which of them does NOT translate one address form into another?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#compare)</sub>

**Q39.** What is the difference between renewing and rebinding a lease?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#compare)</sub>

**Q40.** At which layer does DHCP work, and why do some books put it in the network layer chapter?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#what)</sub>

**Q41.** What are the risks of DHCP? What is a rogue DHCP server, and what is DHCP snooping?  
<sub>✅ Seen in a prep list · Source: Unstop (Q78: "What is DHCP snooping?"); Final Round AI DHCP list (Q15: "Explain the concept of DHCP snooping and its importance."; Q24: "What are the potential risks of using DHCP in a network?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#security)</sub>

**Q42.** What is a DHCP starvation attack? How is it stopped?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#security)</sub>

**Q43.** Does DHCP work with IPv6? How else can an IPv6 device get an address?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q16: "Can DHCP work with both IPv4 and IPv6?"); EduRev "Test: DHCP Application Layer" (Q2: "DHCP is used for …") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#security)</sub>

## E. MCQs and GATE practice

Placement tests, GATE, ISRO and bank IT-officer papers use this pattern.

**Q44.** Which network protocol allows hosts to dynamically get a unique IP number on each bootup?  
<sub>✅ Seen in a prep list · Source: ISRO Scientist CS 2016 (Q30), as published on Testbook and EduRev · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#what)</sub>

- (a) DHCP
- (b) BOOTP
- (c) RARP
- (d) ARP

**Q45.** Which one of the following protocols is NOT used to resolve one form of address to another one?  
<sub>✅ Seen in a prep list · Source: GATE CSE 2016 Set 1, as published on examside and EduRev · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#compare)</sub>

- (a) DNS
- (b) ARP
- (c) DHCP
- (d) RARP

**Q46.** Which one of the following protocols may need to broadcast some of its messages?  
<sub>✅ Seen in a prep list · Source: GATE CSE 2026 Set 2, as published on examside · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

- (a) SMTP
- (b) FTP
- (c) DHCP
- (d) HTTP

**Q47.** Which protocol does DHCP use at the Transport layer?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking Basics (Q11: "Which protocol does DHCP use at the Transport layer?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

- (a) IP
- (b) TCP
- (c) UDP
- (d) ARP

**Q48.** Which statements describe the DHCP Discover message? 1. It uses FF:FF:FF:FF:FF:FF as a layer 2 broadcast. 2. It uses UDP as the Transport layer protocol. 3. It uses TCP as the Transport layer protocol. 4. It does not use a layer 2 destination address.  
<sub>✅ Seen in a prep list · Source: IndiaBIX TCP/IP (Q3: "Which of the following describe the DHCP Discover message?" with statements 1–4; answer "1 and 2"). The answer options here are reworded. · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

- (a) 1 and 2
- (b) 2 and 3
- (c) 3 and 4
- (d) 1 and 4

**Q49.** You want to automate the IP configuration of hosts, including IP address, subnet mask, default gateway and DNS information. Which protocol will you use?  
<sub>✅ Seen in a prep list · Source: IndiaBIX TCP/IP (Q4: "You want to implement a mechanism that automates the IP configuration, including IP address, subnet mask, default gateway, and DNS information. Which protocol will you use to accomplish this?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#what)</sub>

- (a) SMTP
- (b) SNMP
- (c) DHCP
- (d) ARP

**Q50.** Which of the following protocols dynamically allocates IP addresses to hosts?  
<sub>✅ Seen in a prep list · Source: Testbook: BSPHCL JE 2019 official paper ("Which of the following protocols dynamically allocates IP addresses to hosts?"); similar: OSSSC 2024 paper ("Which protocol is responsible for the dynamic allocation of IP addresses in a network?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#what)</sub>

- (a) DHCP
- (b) UDP
- (c) TCP
- (d) ARP

**Q51.** DHCP uses UDP port ______ for sending data to the server.  
<sub>✅ Seen in a prep list · Source: EduRev "Test: DHCP Application Layer" (Q5: "DHCP uses UDP port _________ for sending data to the server.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

- (a) 66
- (b) 67
- (c) 68
- (d) 69

**Q52.** DHCP clients and servers on the same subnet communicate via:  
<sub>✅ Seen in a prep list · Source: EduRev "Test: DHCP Application Layer" (Q7: "DHCP client and servers on the same subnet communicate via") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

- (a) UDP broadcast
- (b) UDP unicast
- (c) TCP broadcast
- (d) TCP unicast

**Q53.** After obtaining the IP address, to prevent an IP conflict the client may use:  
<sub>✅ Seen in a prep list · Source: EduRev "Test: DHCP Application Layer" (Q8: "After obtaining the IP address, to prevent the IP conflict the client may use") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

- (a) Internet relay chat
- (b) Border gateway protocol
- (c) Address resolution protocol
- (d) None of these

**Q54.** Which DHCP message does a client send to give up its address before the lease ends?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

- (a) DHCPDECLINE
- (b) DHCPNAK
- (c) DHCPRELEASE
- (d) DHCPINFORM

**Q55.** A DHCP lease is 24 hours long and the default timers are used. At what times does the client enter the RENEWING and REBINDING states?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#gate)</sub>

- (a) 6 h and 12 h
- (b) 12 h and 18 h
- (c) 12 h and 21 h
- (d) 18 h and 21 h

**Q56.** A DHCP server serves the subnet 192.168.5.0/26. The router (default gateway) uses one host address, and every other usable host address is in the pool. How many addresses can the server lease?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#gate)</sub>

- (a) 64
- (b) 62
- (c) 61
- (d) 60

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q57.** DHCP uses TCP port 67 so that address assignment is reliable.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

- True / False

**Q58.** In DORA, the DHCP server sends the first message.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora)</sub>

- True / False

**Q59.** The DHCP Request is broadcast even though the client has already chosen a server.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast)</sub>

- True / False

**Q60.** A Windows PC with the address 169.254.12.5 can browse the Internet normally.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa)</sub>

- True / False

**Q61.** Routers forward DHCP broadcasts to other subnets by default.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#relay)</sub>

- True / False

**Q62.** A device with a DHCP reservation is still a DHCP client.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#reserve)</sub>

- True / False

**Q63.** An address can only be given to another device after its client sends a DHCPRELEASE.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

- True / False

**Q64.** With default timers, a client first tries to renew its lease at half the lease time, by unicast to the same server.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease)</sub>

- True / False
