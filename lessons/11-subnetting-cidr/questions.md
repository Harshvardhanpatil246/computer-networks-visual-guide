# Lesson 11 Question Bank: Subnetting, Subnet Mask, CIDR

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Core questions: asked again and again

These were all found in fresher interview lists. Practise them out loud.

**Q1.** What is a subnet mask, and what does /24 mean?  
<sub>✅ Seen in a prep list · Source: Tecmint networking interview questions (Q5: "What is a Subnet Mask, and What Does /24 Mean?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

**Q2.** What does a subnet mask do?  
<sub>✅ Seen in a prep list · Source: heynatively Wipro technical interview page ("What does a subnet mask do?"); GUVI FAQ ("What is the purpose of a subnet mask?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway)</sub>

**Q3.** Explain the concept of subnetting and its use in networking.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io Cognizant GenC interview questions (Networking and Protocols, Q7: "Explain the concept of subnetting and its use in networking.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#why)</sub>

**Q4.** What is subnetting?  
<sub>✅ Seen in a prep list · Source: GUVI Top 35 Networking Interview Questions (Q25: "What is subnetting?"); underratedcoder Networks Q&A (Q10: "What is Subnetting?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#why)</sub>

**Q5.** What is a subnet mask? Give an example.  
<sub>✅ Seen in a prep list · Source: GUVI Top 35 Networking Interview Questions (Q26: "What is a subnet mask?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

**Q6.** What is a default gateway?  
<sub>✅ Seen in a prep list · Source: GUVI Top 35 Networking Interview Questions (Q7: "What is a default gateway?"); Masai School fresher CN questions (Q14: "What is the default gateway?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway)</sub>

**Q7.** What is CIDR notation?  
<sub>✅ Seen in a prep list · Source: Masai School fresher CN questions (Q10: "What is a subnet mask and CIDR notation?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cidr)</sub>

**Q8.** How many usable hosts are in a /26?  
<sub>✅ Seen in a prep list · Source: Masai School fresher CN questions (Q11: "How many usable hosts are in a /26?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

**Q9.** How do you split 192.168.10.0/24 into four subnets?  
<sub>✅ Seen in a prep list · Source: Masai School fresher CN questions (Q12: "How do you split 192.168.10.0/24 into four subnets?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

**Q10.** How many /26 subnets fit in a /24?  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks Q&A (follow-up under Q10: "How many /26 subnets fit in a /24?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

**Q11.** Subnet 192.168.1.0/24 into two /25 networks.  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks Q&A (comparison table, practice item "Subnet a /24 into two /25 networks", listed for Zoho, Oracle, LTIMindtree, Persistent, Cisco and product SaaS firms) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

## B. Mask, prefix and CIDR basics

Know how to convert between /n and dotted masks.

**Q12.** Convert /26 into a dotted subnet mask. Show how.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

**Q13.** Convert 255.255.240.0 into a prefix length.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

**Q14.** Which numbers can appear in a subnet mask octet, and why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

**Q15.** What is the formula for usable hosts in a subnet? Why subtract 2?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

**Q16.** What is the difference between classful addressing and CIDR?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cidr)</sub>

**Q17.** Why did CIDR replace classful addressing?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cidr)</sub>

**Q18.** If the prefix gets longer (say /24 → /27), does the network get bigger or smaller?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

## C. Worked calculations

Use the block-size method: block = 256 − mask octet.

**Q19.** For 192.168.1.130/26, find the network address, broadcast address, first and last usable host, and usable host count.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

**Q20.** Show the bitwise AND that gives the network address of 192.168.1.130 with mask 255.255.255.192.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#and)</sub>

**Q21.** For 200.10.5.77/27, find the network, broadcast and usable range.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

**Q22.** For 192.168.10.200/28, find the network, broadcast and usable range.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

**Q23.** You need a subnet for 50 hosts. Which prefix and mask do you choose?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cheat)</sub>

**Q24.** How many bits must you borrow from a /24 to make 8 subnets? What is the new mask and hosts per subnet?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

**Q25.** Find the network and broadcast address of 172.16.45.14/20.  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gate)</sub>

**Q26.** A Class B network must be divided into 64 subnets. What subnet mask is needed, and how many hosts does each subnet get?  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gate)</sub>

**Q27.** Is 192.168.1.255/23 a valid host address? What about 192.168.0.255/23?  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gate)</sub>

## D. Scenarios and real-world use

Apply subnetting to offices, laptops and the cloud.

**Q28.** Laptop 192.168.1.130/26 with gateway 192.168.1.129 sends data to 192.168.1.150 and to 192.168.1.70. Which goes directly and which via the gateway?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway)</sub>

**Q29.** Your PC can reach the printer on the same subnet but not any website. ipconfig shows no default gateway. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway)</sub>

**Q30.** An office of 250 devices in one flat network is slow and guests can reach the payroll server. How does subnetting help?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#why)</sub>

**Q31.** In AWS, what is the difference between a public subnet and a private subnet?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#realworld)</sub>

**Q32.** Why does an AWS subnet of size /24 give only 251 usable IP addresses?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#realworld)</sub>

**Q33.** In a firewall or security-group rule, what do 0.0.0.0/0 and 203.0.113.5/32 mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#realworld)</sub>

**Q34.** An office has 192.168.1.0/24 and 4 floors. Give each floor a subnet and say what the router's gateway address on each floor could be.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

## E. Follow-ups and deeper points

What interviewers ask after your first answer.

**Q35.** What is the difference between a subnet mask and a default gateway?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#differences)</sub>

**Q36.** Why is a /30 commonly used on a link between two routers? What about /31?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#p2p)</sub>

**Q37.** What is VLSM? Give a simple example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#vlsm)</sub>

**Q38.** What is supernetting (route aggregation)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#vlsm)</sub>

**Q39.** Subnetting vs supernetting: what is the difference?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#differences)</sub>

**Q40.** What happens to the number of subnets and their size each time you borrow one more bit?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

**Q41.** What is the difference between block size and usable hosts?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cheat)</sub>

## F. MCQs (placement / govt-exam style)

Click an option; the answer is shown after you choose.

**Q42.** /26 is the same as which subnet mask?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

- (a) 255.255.255.0
- (b) 255.255.255.128
- (c) 255.255.255.192
- (d) 255.255.255.224

**Q43.** How many usable hosts does a /28 subnet have?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cheat)</sub>

- (a) 14
- (b) 16
- (c) 30
- (d) 6

**Q44.** 192.168.1.0/24 is divided into 4 equal subnets. The network address of the 3rd subnet is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

- (a) 192.168.1.64
- (b) 192.168.1.96
- (c) 192.168.1.128
- (d) 192.168.1.192

**Q45.** The broadcast address of 192.168.1.130/26 is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

- (a) 192.168.1.127
- (b) 192.168.1.191
- (c) 192.168.1.255
- (d) 192.168.1.192

**Q46.** The network address of 10.10.10.10/29 is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#and)</sub>

- (a) 10.10.10.0
- (b) 10.10.10.8
- (c) 10.10.10.10
- (d) 10.10.10.16

**Q47.** Which of these is NOT a valid subnet mask?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

- (a) 255.255.255.248
- (b) 255.255.254.0
- (c) 255.255.255.100
- (d) 255.255.255.252

**Q48.** The prefix length of mask 255.255.255.224 is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

- (a) /26
- (b) /27
- (c) /28
- (d) /29

**Q49.** A host sends a packet to an IP address on a different subnet. The packet is first sent to the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway)</sub>

- (a) DNS server
- (b) Default gateway
- (c) Broadcast address
- (d) Switch only, which delivers it

**Q50.** CIDR stands for:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cidr)</sub>

- (a) Classful Internet Domain Routing
- (b) Classless Inter-Domain Routing
- (c) Common IP Domain Registry
- (d) Classless Internal Data Routing

**Q51.** Which address can be assigned to a host in 192.168.5.0/25?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

- (a) 192.168.5.0
- (b) 192.168.5.127
- (c) 192.168.5.100
- (d) 192.168.5.128

**Q52.** Which prefix is the smallest that still gives at least 25 usable hosts?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cheat)</sub>

- (a) /26
- (b) /27
- (c) /28
- (d) /25

**Q53.** A Class C network uses mask 255.255.255.248. How many subnets and usable hosts per subnet?  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gate)</sub>

- (a) 8 subnets, 30 hosts
- (b) 16 subnets, 14 hosts
- (c) 32 subnets, 6 hosts
- (d) 64 subnets, 2 hosts

**Q54.** How many usable hosts does a /20 network have?  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gate)</sub>

- (a) 4096
- (b) 4094
- (c) 2046
- (d) 1022

**Q55.** The networks 200.1.0.0/24, 200.1.1.0/24, 200.1.2.0/24 and 200.1.3.0/24 can be summarised as:  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gate)</sub>

- (a) 200.1.0.0/23
- (b) 200.1.0.0/22
- (c) 200.1.0.0/21
- (d) 200.1.0.0/16

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q56.** A /24 network has 256 usable host addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cheat)</sub>

- True / False

**Q57.** Two hosts whose IPs both start with 192.168.1 are always on the same subnet.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway)</sub>

- True / False

**Q58.** In a subnet mask, the 1s mark the network part and the 0s mark the host part.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

- True / False

**Q59.** A longer prefix (for example /28) means a bigger network than a shorter prefix (/24).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask)</sub>

- True / False

**Q60.** Subnetting reduces broadcast traffic because each subnet is a separate broadcast domain.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#why)</sub>

- True / False

**Q61.** Borrowing 3 bits from the host part creates 8 subnets.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide)</sub>

- True / False

**Q62.** Classful addressing is still how IP addresses are allocated on the Internet today.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cidr)</sub>

- True / False

**Q63.** The network address of a subnet can be assigned to a server.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc)</sub>

- True / False
