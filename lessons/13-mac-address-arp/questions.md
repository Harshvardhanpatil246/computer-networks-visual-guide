# Lesson 13 Question Bank: MAC Address and ARP

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 61 questions.

## A. Core questions: asked again and again

Practise these out loud. "IP vs MAC" and "What is ARP?" are the favourites.

**Q1.** What is a MAC address?  
<sub>✅ Seen in a prep list · Source: GUVI Top 35 Networking Interview Questions (Q4: "What is a MAC address?"); Tecmint (Q18: "What is a MAC Address?"); Unstop Top 100 Networking Interview Questions (Q12: "What is a MAC address?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

**Q2.** What is ARP? How does it work?  
<sub>✅ Seen in a prep list · Source: GUVI (Q11: "What is ARP?"); Tecmint (Q12: "What is ARP?"); underratedcoder (Q11: "What is ARP (Address Resolution Protocol)?"); Unstop (Q13: "What is ARP? How does it work?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q3.** What is the difference between an IP address and a MAC address?  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks Q&A (Q6: "What is the difference between an IP address and a MAC address?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#differences)</sub>

**Q4.** What is the difference between ARP and RARP?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking technical interview questions (Q100: "What is difference between ARP and RARP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

**Q5.** What is ARP spoofing (ARP poisoning)? Why is it possible?  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q77: "Explain the purpose of ARP spoofing.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing)</sub>

**Q6.** Why do we need ARP if a device already knows the destination IP address?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

## B. MAC address details

Structure, hex, OUI, types and randomisation.

**Q7.** How many bits are in a MAC address, and how is it written? Explain why 6 pairs of hex digits make 48 bits.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

**Q8.** What is hexadecimal? Convert the hex pair 3C to binary.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

**Q9.** What is an OUI? What do the two halves of a MAC address mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#oui)</sub>

**Q10.** What is a NIC, and how is it related to a MAC address?  
<sub>✅ Seen in a prep list · Source: SoftwareTestingHelp networking interview questions (Q18: "What is NIC?"; its answer says "Each NIC has a MAC address") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

**Q11.** Is a MAC address permanent? Can it be changed?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#oui)</sub>

**Q12.** Why do modern phones use a random MAC address on Wi-Fi?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#oui)</sub>

**Q13.** What is the broadcast MAC address? Who receives a broadcast frame?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#types)</sub>

**Q14.** Explain unicast, broadcast and multicast MAC addresses.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#types)</sub>

**Q15.** How do you find the MAC address of your computer?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#find)</sub>

**Q16.** Write the MAC address 3C:52:82:1A:9F:04 in Windows style and in Cisco style.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

## C. ARP in detail

The step-by-step flow, the cache, and ARP across networks.

**Q17.** Is the ARP request broadcast or unicast? What about the ARP reply? Why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q18.** What is the ARP cache (ARP table)? Why does it have a timeout?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q19.** Which command shows the ARP table?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q20.** Your laptop wants to reach a server on the internet. Whose MAC address does it find with ARP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gateway)</sub>

**Q21.** How does a host decide whether to ARP for the destination itself or for the default gateway?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gateway)</sub>

**Q22.** When PC A sends an ARP request for PC B, what does PC B learn, even before replying?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q23.** Does ARP work across routers? Why or why not?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q24.** At which layer does ARP work?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q25.** Connect ARP to the rule "MAC changes at every hop, IP stays the same".  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gateway)</sub>

## D. Scenarios, variations and follow-ups

Interviewers often turn the basic question into a situation.

**Q26.** You carry your laptop from home to college Wi-Fi. What happens to its IP address and its MAC address?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#differences)</sub>

**Q27.** Why do we need both MAC addresses and IP addresses? Why not just one?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#differences)</sub>

**Q28.** What is gratuitous ARP? Give one use.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

**Q29.** What is proxy ARP?  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q79: "How does proxy ARP work?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

**Q30.** Does IPv6 use ARP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

**Q31.** How can ARP spoofing be prevented or reduced?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing)</sub>

**Q32.** Can an attacker in another city ARP-spoof your home laptop? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing)</sub>

**Q33.** Read this ARP table: "192.168.1.1 → 5c-a6-e6-11-22-33 dynamic; 192.168.1.255 → ff-ff-ff-ff-ff-ff static". What are the two entries?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

**Q34.** In your ARP table, two different IPs (192.168.1.1 and 192.168.1.50) show the same MAC address. What might this mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing)</sub>

**Q35.** Walk through what ARP does when you open YouTube on college Wi-Fi.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#example)</sub>

**Q36.** An app stores the phone's Wi-Fi MAC address as a permanent device ID. What is the problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#find)</sub>

## E. MCQs (placement / govt-exam style)

Click an option; the answer is shown after you choose.

**Q37.** How many bits are there in a MAC address?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

- (a) 32
- (b) 48
- (c) 64
- (d) 128

**Q38.** ARP is used to find:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

- (a) IP address from a domain name
- (b) MAC address from an IP address
- (c) IP address from a MAC address
- (d) Port number of a service

**Q39.** RARP is used to find:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

- (a) MAC address from an IP address
- (b) IP address from a MAC address
- (c) Domain name from an IP
- (d) Gateway address

**Q40.** Which is the broadcast MAC address?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#types)</sub>

- (a) 00:00:00:00:00:00
- (b) FF:FF:FF:FF:FF:FF
- (c) 01:00:5E:00:00:01
- (d) 127.0.0.1

**Q41.** The first 24 bits of a MAC address identify the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#oui)</sub>

- (a) Network
- (b) Host
- (c) Manufacturer (OUI)
- (d) Country

**Q42.** An ARP reply is sent as:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

- (a) Broadcast
- (b) Unicast
- (c) Multicast
- (d) Anycast

**Q43.** A MAC address works at which OSI layer?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#differences)</sub>

- (a) Physical
- (b) Data Link
- (c) Network
- (d) Transport

**Q44.** Which Windows command shows the "Physical Address" of each adapter?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#find)</sub>

- (a) ping
- (b) ipconfig /all
- (c) tracert
- (d) nslookup

**Q45.** Which command displays the ARP cache?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

- (a) arp -a
- (b) netstat -r
- (c) ping -a
- (d) route print

**Q46.** A host sends data to a server on another network. The destination MAC in its frame is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gateway)</sub>

- (a) The server's MAC
- (b) The default gateway's MAC
- (c) FF:FF:FF:FF:FF:FF
- (d) Its own MAC

**Q47.** In IPv6, the job of ARP is done by:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

- (a) RARP
- (b) DHCPv6
- (c) Neighbor Discovery Protocol
- (d) DNS

**Q48.** ARP spoofing is mainly used to perform a:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing)</sub>

- (a) Man-in-the-middle attack
- (b) Brute-force password attack
- (c) SQL injection
- (d) Buffer overflow

**Q49.** In an ARP packet, the opcode for an ARP reply is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gate)</sub>

- (a) 0
- (b) 1
- (c) 2
- (d) 3

**Q50.** The EtherType value that identifies ARP in an Ethernet frame is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gate)</sub>

- (a) 0x0800
- (b) 0x0806
- (c) 0x86DD
- (d) 0x8035

**Q51.** ARP maps a ___-bit IPv4 address to a ___-bit MAC address.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gate)</sub>

- (a) 32, 48
- (b) 48, 32
- (c) 32, 64
- (d) 128, 48

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q52.** A MAC address is 32 bits long.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac)</sub>

- True / False

**Q53.** The ARP reply is broadcast to all devices.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

- True / False

**Q54.** A MAC address can never be changed.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#oui)</sub>

- True / False

**Q55.** Routers forward ARP broadcasts to other networks.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#types)</sub>

- True / False

**Q56.** When you move to a different network, your IP address usually changes but your MAC address does not.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#differences)</sub>

- True / False

**Q57.** To send to a server on the internet, your laptop ARPs for the server's MAC address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gateway)</sub>

- True / False

**Q58.** IPv6 uses ARP to find MAC addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

- True / False

**Q59.** ARP spoofing works because ARP has no authentication.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing)</sub>

- True / False

**Q60.** Entries in the ARP cache stay forever.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp)</sub>

- True / False

**Q61.** RARP is the protocol modern devices use to get an IP address at boot.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#more)</sub>

- True / False
