# Lesson 24 Question Bank: ICMP, ping, traceroute

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** What is ICMP? What is it used for?  
<sub>✅ Seen in a prep list · Source: GUVI (Q14: "What is ICMP?"); Guru99 (Q59: "What is ICMP?"); PrepInsta (fresher Q13: "What is ICMP?"; intermediate Q9: "Explain what ICMP is used for?"); Edureka (Q36: "Briefly explain what is ICMP?"); Unstop (Q38: "What is the role of ICMP in networking?"); underratedcoder (Q18: "What is ICMP and how does the ping command work?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

**Q2.** What is ping? How does it work, and what is it used for?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q60: "What is Ping?"); Simplilearn (Q11: "Define ping."); Edureka (Q37: "What is a Ping?"); Unstop (Q29: "What is a ping command and its usage?"); underratedcoder (Q18: "…how does the ping command work?"); computernetworkingnotes fresher list (Q45: "What are ping and traceroute used for?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

**Q3.** A computer cannot reach the internet. How would you troubleshoot it with ping?  
<sub>✅ Seen in a prep list · Source: Tecmint (Q20: "A Server Can't Reach the Internet. Walk me Through your Troubleshooting."); PrepInsta (intermediate Q13: "What are some common troubleshooting steps for networking issues?"); computernetworkingnotes basic list (Q46: "A user's computer has no network connectivity. How would you troubleshoot it?"); underratedcoder (Q20 follow-up: "You can ping the gateway but not 8.8.8.8. What failed?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#debug)</sub>

**Q4.** What is traceroute (tracert)? How does it work?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q43: "What is tracert?"); Unstop (Q30: "What is a traceroute command?"); computernetworkingnotes fresher list (Q45: "What are ping and traceroute used for?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

**Q5.** What is round trip time (RTT)? How do you measure it?  
<sub>✅ Seen in a prep list · Source: IndiaBIX technical, page 5 (Q20: "What is Round Trip Time?"); GeeksforGeeks (Q54: "What is RTT (Round Trip Time)?"); computernetworkingnotes basic list (Q40: "What is round-trip time (RTT)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

**Q6.** What does ping 127.0.0.1 (localhost) test?  
<sub>✅ Seen in a prep list · Source: SoftwareTestingHelp (Q17: "What is meant by 127.0.0.1 and localhost?", answered with pinging); computernetworkingnotes basic list (Q41: "What is a loopback address, and what does it test?"); Cisco NetAcad ICMP quiz on itexamanswers (Q1: "A technician uses the ping 127.0.0.1 command. What is the technician testing?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#targets)</sub>

**Q7.** What port does ping use? Why doesn't ICMP use TCP or UDP?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes Top-100 list (Q56: "What port does ping use?"); GeeksforGeeks (Q49: "Why Does ICMP Not Use TCP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

**Q8.** A server does not answer ping, but its website opens. How is that possible?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q18 follow-up: why can ping fail while HTTPS works?) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#firewall)</sub>

**Q9.** What is the TTL field in an IP packet, and what happens when it reaches zero?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

**Q10.** What is ICMPv6? What does IPv6 use instead of ARP?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q35: "Explain IPv6 Neighbor Discovery and How It Replaces ARP") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmpv6)</sub>

## B. Read the output: what does this ping / tracert tell you?

Interviewers love "what does this output mean?". Outputs are real runs on Windows 11 unless marked "illustration".

**Q11.** Explain each part of: Reply from 8.8.8.8: bytes=32 time=59ms TTL=116  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

**Q12.** Summary: Sent = 4, Received = 4, Lost = 0 (0% loss) · Minimum = 35ms, Maximum = 62ms, Average = 48ms. Which statement is correct?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

- (a) The link speed is 48 Mbps
- (b) The host is reachable, with an average round trip time of 48 ms and no loss
- (c) The host is unreachable
- (d) Each packet took 48 ms one way

**Q13.** Your PC is 192.168.76.41. ping 192.168.76.250 prints Reply from 192.168.76.41: Destination host unreachable. and Lost = 0 (0% loss). What happened?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#output)</sub>

- (a) .250 answered normally
- (b) Your own PC could not reach .250 on the local network (no ARP answer) and reported it; 0% loss is misleading
- (c) DNS failed
- (d) A firewall on .250 blocked ICMP

**Q14.** Request timed out. (×4) and Lost = 4 (100% loss). Which conclusion is safe?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#output)</sub>

- (a) The host is definitely switched off
- (b) No echo reply came back in time: the host may be down, the path broken, or ICMP blocked
- (c) DNS is broken
- (d) The cable to your PC is unplugged

**Q15.** Ping request could not find host shop.example. Please check the name and try again. What is the problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#output)</sub>

- (a) The host is down
- (b) A router dropped the packet
- (c) The name could not be resolved to an IP address (DNS), so no packet was sent
- (d) TTL expired

**Q16.** What is the difference between "Request timed out" and "Destination host unreachable"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#output)</sub>

**Q17.** Real tracert row: 4     *       71 ms    23 ms  203.0.113.93 (address replaced). What does the * mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

- (a) The router is down
- (b) One of the three probes to this hop got no reply in time; the other two did
- (c) The packet looped
- (d) The destination was reached

**Q18.** tracert to 8.8.8.8 shows 9   386 ms    31 ms    37 ms  8.8.8.8 as the last row. How many hops are there, and is 386 ms a problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

**Q19.** Illustration: hops 1–6 answer, then rows 7 to 30 all show *  *  *. What does this suggest, and what would you check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

**Q20.** Illustration: hop 3 shows *  *  *, but hops 4 to 9 answer and the trace completes. Is there a problem at hop 3?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

**Q21.** Pinging your home router shows TTL=64; pinging 127.0.0.1 on your Windows PC shows TTL=128. Why the difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

- (a) The router is twice as far
- (b) Different systems start with different default TTLs (Linux-based devices commonly 64, Windows 128)
- (c) The router has an error
- (d) TTL shows the speed

## C. How it works and scenarios

Explain the mechanism, then apply it. Give the reason, not just the answer.

**Q22.** Why does IP need ICMP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

**Q23.** A router has no route for a packet (and no default route). What does it do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

**Q24.** Name the main ICMP message types with their type numbers.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#types)</sub>

**Q25.** Why does traceroute start with TTL = 1 and increase it by 1?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

**Q26.** How does traceroute know it has reached the destination?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

**Q27.** ping 8.8.8.8 works but ping google.com fails with "could not find host". What is wrong, and why ping an IP first?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#debug)</sub>

**Q28.** ping to the gateway works, ping 8.8.8.8 times out. Where is the problem likely to be, and what next?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#debug)</sub>

**Q29.** ping to your own default gateway fails. What do you check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#debug)</sub>

**Q30.** Every ping to your new cloud VM times out, but SSH works. Why, and how do you check that a web service on it is up?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#firewall)</sub>

**Q31.** ping to a server works, but the app on it does not respond. What does that tell you?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#firewall)</sub>

## D. Differences and interviewer follow-ups

Give at least two points for each difference.

**Q32.** What is the difference between ping and traceroute?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#comparison)</sub>

**Q33.** How is Windows tracert different from Linux traceroute?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

**Q34.** How is ICMP different from TCP and UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#comparison)</sub>

**Q35.** Destination unreachable vs time exceeded: when is each sent?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#types)</sub>

**Q36.** Does ICMP make IP reliable?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

**Q37.** Is an ICMP error message sent about another ICMP error message?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

**Q38.** Does ping measure internet speed?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

**Q39.** Should a company block all ICMP for security?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#attacks)</sub>

**Q40.** Why might the times in one traceroute row vary a lot (for example 582 ms, 44 ms, 30 ms)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

## E. MCQs and GATE practice

Placement tests, bank IT-officer papers and GATE use this pattern.

**Q41.** Which protocol is used by ping to test connectivity between network hosts?  
<sub>✅ Seen in a prep list · Source: Cisco NetAcad ICMP quiz on itexamanswers (Q6: "Which protocol is used by ping to test connectivity between network hosts?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

- (a) ARP
- (b) DHCP
- (c) TCP
- (d) ICMP

**Q42.** Which protocol provides feedback to the source host about errors in packet delivery?  
<sub>✅ Seen in a prep list · Source: Cisco NetAcad ICMP quiz on itexamanswers (Q4: "Which protocol provides feedback from the destination host to the source host about errors in packet delivery?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

- (a) ARP
- (b) BOOTP
- (c) DNS
- (d) ICMP

**Q43.** How does a router stop an IPv4 packet from travelling endlessly?  
<sub>✅ Seen in a prep list · Source: Cisco NetAcad ICMP quiz on itexamanswers (Q5: "What mechanism is used by a router to prevent a received IPv4 packet from traveling endlessly on a network?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

- (a) Checks TTL; if 0, sends Destination unreachable
- (b) Decrements TTL by 1; if it becomes 0, discards the packet and sends Time exceeded
- (c) Increments TTL; at 100 sends Parameter problem
- (d) Resets TTL at every hop

**Q44.** During a tracert, when does a router on the path stop forwarding a probe?  
<sub>✅ Seen in a prep list · Source: Cisco NetAcad ICMP quiz on itexamanswers (Q7: "A user is executing a tracert to a remote device. At what point would a router, which is in the path to the destination device, stop forwarding the packet?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

- (a) When it receives a Time exceeded message
- (b) When the RTT reaches zero
- (c) When the TTL field reaches zero
- (d) When the host sends an echo reply

**Q45.** In IPv6, which header field plays the role of TTL?  
<sub>✅ Seen in a prep list · Source: Cisco NetAcad ICMP quiz on itexamanswers (Q3: "What field content is used by ICMPv6 to determine that a packet has expired?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmpv6)</sub>

- (a) TTL
- (b) CRC
- (c) Hop Limit
- (d) Time exceeded

**Q46.** GATE IT 2005: Traceroute reports a possible route from host A to host B. Which technique does it use to identify the hosts?  
<sub>✅ Seen in a prep list · Source: GATE IT 2005 Q26 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#gate)</sub>

- (a) Progressively querying routers about the next router on the path, using ICMP packets
- (b) Requiring each router to append its address to the ICMP packet; B returns the list
- (c) Ensuring that an ICMP reply packet is returned to A by each router en-route to B, in ascending order of hop distance from A
- (d) Locally computing the shortest path from A to B

**Q47.** ISRO 2023: Which of the following is the cause of the ping of death issue related to ICMP packets?  
<sub>✅ Seen in a prep list · Source: ISRO CSE 2023 Q59 (GATE Overflow): "Which of the following is the cause of Ping of death issue related to ICMP packets?" · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#attacks)</sub>

- (a) Buffer overflow
- (b) Divide by zero
- (c) Missing input sanitisation
- (d) Privilege escalation

**Q48.** ICMP is carried inside:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

- (a) TCP segments
- (b) UDP datagrams
- (c) IP packets, with protocol number 1
- (d) Ethernet frames directly, without IP

**Q49.** The ICMP type numbers of echo request and echo reply are:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#types)</sub>

- (a) 0 and 8
- (b) 8 and 0
- (c) 3 and 11
- (d) 11 and 3

**Q50.** A router discards a packet because its TTL reached 0. Which ICMP message does it send?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#types)</sub>

- (a) Destination unreachable (type 3)
- (b) Redirect (type 5)
- (c) Time exceeded (type 11)
- (d) Echo reply (type 0)

**Q51.** By default, Linux traceroute sends probes as:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

- (a) ICMP echo requests
- (b) UDP datagrams to high ports (starting at 33434)
- (c) TCP SYN to port 80
- (d) ARP requests

**Q52.** In a smurf attack, the attacker sends ICMP echo requests:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#attacks)</sub>

- (a) To the victim directly from its real address
- (b) To a broadcast address, with the victim's IP spoofed as the source
- (c) Only over TCP
- (d) With TTL = 0

**Q53.** An ICMP "port unreachable" message is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#types)</sub>

- (a) Type 3, code 3
- (b) Type 11, code 0
- (c) Type 8, code 0
- (d) Type 5, code 1

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q54.** ICMP is a transport layer protocol like TCP and UDP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

- True / False

**Q55.** ping uses a TCP port.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp)</sub>

- True / False

**Q56.** If a host does not reply to ping, it must be down.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#firewall)</sub>

- True / False

**Q57.** "0% loss" in the ping summary always means the target replied.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#output)</sub>

- True / False

**Q58.** A successful ping 127.0.0.1 proves that the network cable and Wi-Fi work.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#targets)</sub>

- True / False

**Q59.** traceroute learns each router's address from the ICMP time exceeded message that router sends.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute)</sub>

- True / False

**Q60.** Windows tracert and Linux traceroute send the same kind of probe by default.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

- True / False

**Q61.** A row of stars in traceroute always means the path is broken at that hop.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#readtrace)</sub>

- True / False

**Q62.** ping measures the round trip time, not the bandwidth.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping)</sub>

- True / False

**Q63.** IPv6 still uses ARP to find MAC addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmpv6)</sub>

- True / False
