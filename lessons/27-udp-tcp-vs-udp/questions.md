# Lesson 27 Question Bank: UDP and TCP vs UDP

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 58 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. "TCP vs UDP" was on more pages than any other question in this module. Practise these out loud.

**Q1.** What is the difference between TCP and UDP?  
<sub>✅ Seen in a prep list · Source: Capgemini page, placementpreparation.io ("What is the difference between TCP and UDP?"); Deloitte page, placementpreparation.io (Networking and Security Q4: "What is the difference between TCP and UDP protocols?"); PrepInsta TCS Computer Network Questions (Q4: "What is the difference between TCP and UDP(TCP vs UDP)?"); underratedcoder (Q2); Tecmint (Q7); Unstop (Q5); Guru99 (Q102); Edureka (Q22: "Differentiate between TCP and UDP."); PrepInsta fresher (Q15: "Differentiate between TCP and UDP protocols?"); GUVI (FAQ Q1); GeeksforGeeks (Q65) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#comparison)</sub>

**Q2.** TCP or UDP: where is each used, and when would you pick each?  
<sub>✅ Seen in a prep list · Source: Cognizant GenC page, placementpreparation.io (Networking and Protocols Q1: "Explain the difference between TCP and UDP and their use cases."); Wipro technical guide, heynatively ("TCP or UDP: what is the difference, and where is each used?"); Masai School (Q15: "TCP or UDP, and when would you pick each?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

**Q3.** What is UDP? Explain it briefly.  
<sub>✅ Seen in a prep list · Source: Edureka (Q21: "Give a brief explanation about UDP?"); GUVI (Q9: "What is TCP and UDP?"); SoftwareTestingHelp (Q11: "What are TCP and UDP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp)</sub>

**Q4.** Why is UDP preferred for streaming and online gaming despite being unreliable?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q56: "Why Is UDP Preferred for Streaming and Online Gaming Despite Being Unreliable?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

**Q5.** How does QUIC help chat and streaming apps? What does HTTP/3 run on?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q30: "How does QUIC help AI chat and streaming apps?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#quic)</sub>

**Q6.** Why is UDP faster than TCP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#race)</sub>

**Q7.** What fields are in the UDP header, and how big is it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

**Q8.** Does DNS use TCP or UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

## B. UDP basics: connectionless, unreliable, the header

Know these definitions exactly; the follow-ups build on them.

**Q9.** What does "connectionless" mean for UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp)</sub>

**Q10.** UDP is called "unreliable". What exactly does it not do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss)</sub>

**Q11.** What is a datagram? How is it different from a TCP segment?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp)</sub>

**Q12.** What does "message-oriented" (UDP) vs "byte-stream" (TCP) mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss)</sub>

**Q13.** If UDP is unreliable, why does it have a checksum?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

**Q14.** What does the UDP Length field contain? What is its minimum value?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

**Q15.** Is the UDP checksum mandatory?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

**Q16.** Why is the TCP header bigger than the UDP header?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

**Q17.** What are the advantages of UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#why)</sub>

**Q18.** What are the disadvantages of UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#why)</sub>

## C. Scenarios: "Which would you choose for X?"

Give the choice and one reason. Interviewers care more about the reason than the label.

**Q19.** Which protocol for a chat app's messages, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

**Q20.** Which protocol for an online payment or UPI transfer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

**Q21.** Which protocol for downloading a large file?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

**Q22.** Which protocol for a video call, and what happens when a packet is lost?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

**Q23.** Which protocol for a fast multiplayer game?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

**Q24.** Why does a DNS lookup normally use UDP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

**Q25.** Why does DHCP use UDP and not TCP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

**Q26.** Is YouTube or Netflix video sent over UDP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

**Q27.** You are building a live cricket-score push service and a live video-conferencing app. Which transport for each?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

## D. Follow-up questions interviewers ask

These come right after "TCP vs UDP". Short, confident answers.

**Q28.** Can UDP be made reliable?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#quic)</sub>

**Q29.** Does UDP support broadcast and multicast? Does TCP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#why)</sub>

**Q30.** Which is better, TCP or UDP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#comparison)</sub>

**Q31.** What happens to a UDP datagram that is lost or corrupted?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss)</sub>

**Q32.** Why was QUIC built on top of UDP instead of changing TCP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#quic)</sub>

**Q33.** Can TCP and UDP use the same port number at the same time?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp)</sub>

**Q34.** What socket types do TCP and UDP use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#comparison)</sub>

**Q35.** Can UDP datagrams arrive out of order or twice? What should the app do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss)</sub>

## E. MCQs

Placement-test style. Several are taken from Testbook's UDP MCQ page.

**Q36.** Which of the following is NOT a field in the UDP header?  
<sub>✅ Seen in a prep list · Source: Testbook UDP MCQs ("Which of the following is NOT a field in the UDP header?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

- (a) Checksum
- (b) Sequence number
- (c) Source port
- (d) Length

**Q37.** Which transport layer protocol sends datagrams without establishing a connection?  
<sub>✅ Seen in a prep list · Source: Testbook UDP MCQs ("Which transport layer protocol sends datagrams without establishing a connection?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp)</sub>

- (a) TCP
- (b) UDP
- (c) FTP
- (d) HTTP

**Q38.** The transport layer protocols used for real-time multimedia, file transfer, DNS and e-mail, respectively, are:  
<sub>✅ Seen in a prep list · Source: Testbook UDP MCQs ("The transport layer protocol used for real time multimedia, file transfer, DNS and e-mail respectively are") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#choose)</sub>

- (a) TCP, UDP, UDP and TCP
- (b) UDP, TCP, UDP and TCP
- (c) UDP, TCP, TCP and UDP
- (d) TCP, UDP, TCP and UDP

**Q39.** Which of the following is incorrect about UDP?  
<sub>✅ Seen in a prep list · Source: Testbook UDP MCQs ("Which of the following is incorrect about User Datagram Protocol?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss)</sub>

- (a) UDP is an unreliable transport protocol
- (b) There is no window mechanism in UDP
- (c) There is a robust error control mechanism in UDP
- (d) The receiver may overflow with incoming messages

**Q40.** Which is true for UDP? A: it is called Uniform Data Protocol. B: it is called User Datagram Protocol. C: it belongs to the transport layer. D: it belongs to the network layer.  
<sub>✅ Seen in a prep list · Source: Testbook UDP MCQs ("Which of the following is/are true for UDP protocol?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#udp)</sub>

- (a) A and C only
- (b) B and C only
- (c) A and D only
- (d) B and D only

**Q41.** What is the size of the UDP header?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

- (a) 20 bytes
- (b) 16 bytes
- (c) 8 bytes
- (d) 20 to 60 bytes

**Q42.** Which of these normally uses UDP?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

- (a) SMTP
- (b) SSH
- (c) DHCP
- (d) FTP

**Q43.** Which feature does UDP provide?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#comparison)</sub>

- (a) Retransmission of lost data
- (b) In-order delivery
- (c) Broadcast and multicast
- (d) Congestion control

**Q44.** HTTP/3 runs over which protocol?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#quic)</sub>

- (a) TCP
- (b) QUIC over UDP
- (c) SCTP
- (d) Raw IP

**Q45.** The unit of data at the UDP layer is called a:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#comparison)</sub>

- (a) Frame
- (b) Segment
- (c) Datagram
- (d) Bit

## F. GATE / Govt numericals and facts

Read once. Mainly for GATE / IBPS SO.

**Q46.** Over IPv4 (20-byte header, no options), what is the maximum amount of application data in one UDP datagram?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#gate)</sub>

- (a) 65,535 bytes
- (b) 65,515 bytes
- (c) 65,507 bytes
- (d) 1,472 bytes

**Q47.** A UDP datagram carries 100 bytes of data over IPv4 (20-byte header). What fraction of the IP packet is application data?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#gate)</sub>

- (a) About 71%
- (b) About 78%
- (c) About 83%
- (d) About 93%

**Q48.** What is the IP protocol number of UDP?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#gate)</sub>

- (a) 6
- (b) 17
- (c) 1
- (d) 89

**Q49.** Why does the TCP header have a header-length (Data Offset) field while UDP has none?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#gate)</sub>

**Q50.** What does the UDP checksum cover?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#gate)</sub>

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q51.** UDP has no error checking at all.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

- True / False

**Q52.** UDP is faster because its packets travel faster on the wire.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#race)</sub>

- True / False

**Q53.** DNS uses only UDP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

- True / False

**Q54.** All video streaming uses UDP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#uses)</sub>

- True / False

**Q55.** TCP can send one segment to many receivers using broadcast.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#why)</sub>

- True / False

**Q56.** The UDP header is always 8 bytes long.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#header)</sub>

- True / False

**Q57.** HTTP/3 is reliable even though it runs over UDP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#quic)</sub>

- True / False

**Q58.** UDP keeps the boundaries of each message the app sends.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/27-udp-tcp-vs-udp/#loss)</sub>

- True / False
