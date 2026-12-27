# Lesson 10 Question Bank: IPv4 Classes, Public vs Private IP (+ special addresses)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Core questions: asked again and again

Learn the class ranges and the private ranges perfectly; these come up in almost every CN round.

**Q1.** What are IP classes, and how can you identify the class of a given IP address?  
<sub>✅ Seen in a prep list · Source: Software Testing Help networking interview questions (Q #16: "What are IP classes and how can you identify the IP class of a given IP address?"); underratedcoder lists "IP classes/subnetting basics" as an interview focus for TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

**Q2.** What is the difference between public and private IP addresses?  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks Q&A ("What is the difference between Public and Private IP addresses?"); computernetworkingnotes fresher list (Q14: "What is the difference between private and public IP addresses?"); Unstop (Q7: "What are public and private IP addresses?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q3.** What are private IP addresses? Which ranges are private?  
<sub>✅ Seen in a prep list · Source: Tecmint networking interview questions (Q6: "What are Private IP addresses, and What is NAT?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q4.** What is meant by 127.0.0.1 and localhost?  
<sub>✅ Seen in a prep list · Source: Software Testing Help networking interview questions (Q #17: "What is meant by 127.0.0.1 and localhost?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q5.** A Windows computer has an address beginning with 169.254. What does it mean?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes fresher list (Q47: "A Windows computer has an address beginning with 169.254. What does it mean?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q6.** How many usable hosts are there in a Class A, B and C network? Why do we subtract 2?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts)</sub>

**Q7.** What are Class D and Class E addresses used for?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

## B. Classes in detail

Ranges, leading bits, default masks and counts.

**Q8.** What is classful addressing?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

**Q9.** What are the leading bits of each class?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

**Q10.** What are the default masks of Classes A, B and C?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

**Q11.** How many networks are there in Class A, B and C?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts)</sub>

**Q12.** Why is 127 not counted in the usable Class A range?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

**Q13.** What share of the whole IPv4 address space does each class take?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

## C. Drills: identify the class, public or private?

Do these fast; interviewers and MCQ papers love them.

**Q14.** Identify the class: 10.1.2.3, 150.10.20.30, 200.1.1.1, 230.0.0.5, 245.1.1.1.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

**Q15.** Public or private: 10.5.5.5, 172.20.1.1, 172.32.1.1, 192.168.10.10, 192.169.1.1, 8.8.8.8?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q16.** Find the class, network address and broadcast address of 192.168.1.25.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast)</sub>

**Q17.** Find the class, network address and broadcast address of 172.16.5.4.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast)</sub>

**Q18.** Find the class, network address and broadcast address of 10.25.3.7.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast)</sub>

**Q19.** A classful network has 12 host bits. How many usable hosts does it have?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts)</sub>

**Q20.** Convert 191 and 192 to binary and say why they belong to different classes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

## D. Scenarios and practical use

Apply the ideas to real devices and code.

**Q21.** ipconfig shows 192.168.1.5 but a "what is my IP" website shows another address. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q22.** Your laptop and your neighbour's laptop both have 192.168.1.5. Is that a problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q23.** Your web server works at localhost:8080 on your laptop, but a phone on the same Wi-Fi cannot open it. What could be the reason?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q24.** What does ping 127.0.0.1 test, and what does it NOT test?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q25.** Your laptop says "connected, no Internet" and ipconfig shows 169.254.23.41. What do you check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q26.** A company needs 300 host addresses. Which class would it get in classful addressing, and what is the problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#waste)</sub>

**Q27.** Why do cloud servers and Docker containers usually get private IP addresses?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#practical)</sub>

## E. Follow-ups and deeper differences

What interviewers ask after your first answer.

**Q28.** Why do private IP addresses exist?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q29.** Who assigns public IP addresses?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q30.** Why was classful addressing replaced? By what?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#waste)</sub>

**Q31.** What is 0.0.0.0?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q32.** What is the difference between 255.255.255.255 and 192.168.1.255?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

**Q33.** What is the difference between a network address and a broadcast address?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast)</sub>

**Q34.** Is a private IP address more secure than a public one?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q35.** Is 100.64.0.1 a private RFC 1918 address?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

**Q36.** Which address range does a device pick from for APIPA, according to RFC 3927?  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#gate)</sub>

**Q37.** How many total addresses does each class contain?  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#gate)</sub>

## F. MCQs (placement / govt-exam style)

Click an option; the answer is shown after you choose.

**Q38.** 200.10.5.1 belongs to which class?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

- (a) A
- (b) B
- (c) C
- (d) D

**Q39.** 130.45.2.1 belongs to which class?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

- (a) A
- (b) B
- (c) C
- (d) E

**Q40.** Which class is used for multicast?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

- (a) A
- (b) B
- (c) D
- (d) E

**Q41.** The first octet of a Class C address starts with the bits:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

- (a) 0
- (b) 10
- (c) 110
- (d) 1110

**Q42.** Which of these is a private IP address?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

- (a) 172.32.1.1
- (b) 172.20.1.1
- (c) 192.169.1.1
- (d) 11.0.0.1

**Q43.** Which of these is NOT a private range?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

- (a) 10.0.0.0 – 10.255.255.255
- (b) 172.16.0.0 – 172.31.255.255
- (c) 192.168.0.0 – 192.168.255.255
- (d) 169.254.0.0 – 169.254.255.255

**Q44.** 127.0.0.1 is called the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

- (a) Broadcast address
- (b) Loopback address
- (c) APIPA address
- (d) Default gateway

**Q45.** Number of usable hosts in a Class C network:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts)</sub>

- (a) 256
- (b) 255
- (c) 254
- (d) 65,534

**Q46.** Number of usable hosts in a Class B network:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts)</sub>

- (a) 65,536
- (b) 65,534
- (c) 16,384
- (d) 254

**Q47.** The default mask of a Class B network is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

- (a) 255.0.0.0
- (b) 255.255.0.0
- (c) 255.255.255.0
- (d) 255.255.255.255

**Q48.** The broadcast address of the Class C network 192.168.5.0 is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast)</sub>

- (a) 192.168.5.0
- (b) 192.168.5.1
- (c) 192.168.5.254
- (d) 192.168.5.255

**Q49.** A host that gets no reply from a DHCP server assigns itself an address from:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

- (a) 127.0.0.0/8
- (b) 10.0.0.0/8
- (c) 169.254.0.0/16
- (d) 192.168.0.0/16

**Q50.** The limited broadcast address is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

- (a) 0.0.0.0
- (b) 127.0.0.1
- (c) 255.255.255.255
- (d) 255.255.255.0

**Q51.** Which organisation sits at the top of public IP address allocation?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

- (a) IEEE
- (b) IANA
- (c) W3C
- (d) ISO

**Q52.** The number of Class A networks usable for hosts in classful addressing is:  
<sub>🎯 GATE / Govt · [📖 GATE corner](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#gate)</sub>

- (a) 128
- (b) 127
- (c) 126
- (d) 256

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q53.** All addresses from 172.0.0.0 to 172.255.255.255 are private.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

- True / False

**Q54.** 127.0.0.1 is a normal Class A host address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify)</sub>

- True / False

**Q55.** Two different homes can use the same private IP address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

- True / False

**Q56.** Internet routers forward packets addressed to 192.168.x.x.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public)</sub>

- True / False

**Q57.** A Class C network has 256 usable host addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts)</sub>

- True / False

**Q58.** A 169.254.x.x address means the device has working Internet access.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

- True / False

**Q59.** A packet sent to 127.0.0.1 never leaves the computer.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special)</sub>

- True / False

**Q60.** Classful addressing is still the way addresses are allocated on today's Internet.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#waste)</sub>

- True / False

**Q61.** Class E addresses are given to normal hosts on the Internet.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes)</sub>

- True / False

**Q62.** The network address of a network has all host bits set to 0.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast)</sub>

- True / False
