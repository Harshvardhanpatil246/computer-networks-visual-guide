# Lesson 26 Question Bank: TCP and the 3-way Handshake (and Connection Termination)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** Explain the TCP three-way handshake. What is its purpose?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q3: "What is the TCP 3-way handshake?"); Tecmint (Q8: "Explain the TCP three-Way Handshake."); PrepInsta (FAQ: "How does the TCP three-way handshake work?"); Guru99 (Q122: "What Is TCP Three-Way Handshake?"); Masai School (Q16: "Explain the TCP three-way handshake."); GeeksforGeeks (Q9); Final Round AI (Q8: "Explain the concept of a three-way handshake in TCP."); PyNet Labs (Q4: "What is the purpose of the TCP/IP handshake?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

**Q2.** What is TCP? What are its main features?  
<sub>✅ Seen in a prep list · Source: Edureka (Q20: "What is TCP?"); Simplilearn (Q4: "What do you understand by TCP?", answer: "a connection-oriented protocol"); Tutorialspoint ("What is the TCP Protocol?"); Final Round AI (Q7: "What is the role of the Transmission Control Protocol (TCP) in data transmission?"); GUVI (Q9: "What is TCP and UDP?"); SoftwareTestingHelp (Q11: "What are TCP and UDP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#tcp)</sub>

**Q3.** Why does TCP use a three-way handshake instead of a two-way handshake?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q9: "Explain the TCP three-way handshake and why TCP uses three handshakes instead of two.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#why3)</sub>

**Q4.** How does TCP make delivery reliable?  
<sub>✅ Seen in a prep list · Source: Masai School (Q17: "How does TCP make delivery reliable?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable)</sub>

**Q5.** What are TCP sequence numbers and acknowledgement numbers? How do they prevent duplicate packets?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q11: "What are TCP sequence numbers and acknowledgment numbers? How do they prevent duplicate packets?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

**Q6.** Explain TCP connection termination and the TIME-WAIT state. What happens if the final ACK is lost?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q10: "Explain TCP connection termination, the TIME_WAIT state, and what happens if the final ACK is lost."); underratedcoder (company table, mid-tier practice task: "explain TIME_WAIT") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

**Q7.** Explain TCP retransmission, the retransmission timeout (RTO) and fast retransmit.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks (Q12: "Explain TCP retransmission, Retransmission Timeout (RTO), Fast Retransmit, and Fast Recovery.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable)</sub>

**Q8.** What are TCP flags? Which flags are used to open and close a connection?  
<sub>✅ Seen in a prep list · Source: PyNet Labs TCP/IP Interview Questions (Q11: "What are TCP Flags and their types?"); underratedcoder (company table, mass-recruiter practice task: "predict TCP flag sequence for connection setup") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

**Q9.** What is a TCP segment and what are its key components? How big is the TCP header?  
<sub>✅ Seen in a prep list · Source: Final Round AI TCP/IP Interview Questions (Q20: "What is a TCP segment and what are its key components?"); GUVI (Q9 answer: "TCP uses variable header sizes between 20-60 bytes, while UDP maintains a fixed 8-byte header.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

**Q10.** What is a SYN flood?  
<sub>✅ Seen in a prep list · Source: underratedcoder (follow-up inside Q3: "What is a SYN flood?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#synflood)</sub>

**Q11.** What is the difference between TCP and UDP? (Short version: the full comparison is in Lesson 27.)  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q2); Tecmint (Q7); GUVI (FAQ Q1); Unstop (Q5); PrepInsta (fresher Q15, TCS section Q4); Guru99 (Q102); SoftwareTestingHelp (Q11); Edureka (Q22); Masai School (Q15); GeeksforGeeks (Q65); placementpreparation.io Cognizant GenC and Wipro pages · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#uses)</sub>

## B. Sequence and ack number drills

Rules: ack = next byte expected = seq + data bytes; SYN and FIN use one number each; a pure ACK uses none; acks are cumulative. Every answer here was re-checked by a script.

**Q12.** A client sends a SYN with sequence number 100. What acknowledgement number does the server put in its SYN-ACK? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

**Q13.** The server's SYN-ACK carries sequence number 300. What acknowledgement number does the client send in step 3?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

**Q14.** Client ISN = 5000, server ISN = 9000. Write the flags, sequence number and ack number of all three handshake segments.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

**Q15.** P and Q choose random 32-bit starting sequence numbers X and Y. P sends SYN = 1, SEQ = X, ACK bit = 0. Q accepts. Which segment header does Q send to P?  
<sub>✅ Seen in a prep list · Source: GATE CS 2021 (Shift 2), as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

- (a) SYN = 0, SEQ = X + 1, ACK bit = 0, ACK no. = Y, FIN = 1
- (b) SYN = 1, SEQ = X + 1, ACK bit = 0, ACK no. = Y, FIN = 0
- (c) SYN = 1, SEQ = Y, ACK bit = 1, ACK no. = X, FIN = 0
- (d) SYN = 1, SEQ = Y, ACK bit = 1, ACK no. = X + 1, FIN = 0

**Q16.** A segment has sequence number 101 and carries 100 bytes. Which bytes does it carry, what ack number comes back, and what is the sequence number of the next segment?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

**Q17.** A segment with sequence number 2001 carries 500 bytes and arrives safely. The acknowledgement number is:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

- (a) 2500
- (b) 2501
- (c) 2002
- (d) 2001

**Q18.** A sender sends three 1000-byte segments starting at sequence number 5000. The first one is lost; the other two arrive. What acknowledgement behaviour is most likely?  
<sub>✅ Seen in a prep list · Source: Testbook TCP MCQ page (Q3) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable)</sub>

- (a) The receiver acknowledges byte 8,000 immediately
- (b) The receiver repeatedly acknowledges byte 5,000
- (c) The receiver acknowledges byte 7,000 immediately
- (d) The receiver resets the connection after one loss

**Q19.** Segments 101, 201 and 301 (100 bytes each) are sent. Segment 201 is lost. What ack does the receiver send after segment 301 arrives? And after 201 is resent and arrives?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable)</sub>

**Q20.** The receiver gets segments 101, 201 and 301 (100 bytes each) in order and sends only one acknowledgement at the end. What is its number, and what kind of ack is this?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

**Q21.** A FIN segment carries sequence number 501 and no data. The ACK for it carries acknowledgement number:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

- (a) 501
- (b) 502
- (c) 500
- (d) 0

**Q22.** The client's third handshake segment (the ACK) has sequence number 101 and carries no data. What sequence number does its first data segment carry? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

**Q23.** A sender receives "ack 801". What exactly does this tell it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

## C. Reliability, header, closing and scenarios

Interviewers like "what happens if…?" Name the mechanism, then the effect.

**Q24.** Why does closing a TCP connection take four messages, when opening takes only three?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

**Q25.** What is RST? How is it different from FIN?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

**Q26.** Scenario: your program tries to connect to port 8080 on a server, but no program is listening on that port. What does the server's TCP send back, and what error does your program see?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

**Q27.** Scenario: during the handshake, the final ACK from the client is lost. What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

**Q28.** Scenario: the client's SYN is lost. What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable)</sub>

**Q29.** What is the window field in the TCP header used for?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

**Q30.** What does the TCP checksum cover, and what happens if a segment fails the check?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

**Q31.** What does "TCP is a byte stream" mean? What does "full-duplex" mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#tcp)</sub>

**Q32.** Name five applications or protocols that use TCP, with their usual ports, and say why they need TCP.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#uses)</sub>

**Q33.** Scenario: netstat on a busy web server shows thousands of connections in TIME_WAIT, and a few hundred in CLOSE_WAIT. Which is normal, and which suggests a bug?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#states)</sub>

## D. Differences and interviewer follow-ups

Short, precise answers. Each one checks that you really understood.

**Q34.** Why is the initial sequence number random instead of starting at 0?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#why3)</sub>

**Q35.** Is the acknowledgement number the last byte received or the next byte expected? Give an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

**Q36.** Which side enters TIME-WAIT, and how long does it last?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

**Q37.** Name the TCP states a client and a server pass through during the handshake.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#states)</sub>

**Q38.** What does the handshake cost, and how do applications reduce that cost?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

**Q39.** What is a half-open connection in the context of a SYN flood? How do SYN cookies help?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#synflood)</sub>

**Q40.** Does "reliable" mean TCP always delivers the data, even if the network is down?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#reliable)</sub>

**Q41.** In one line each: what is flow control and what is congestion control in TCP? (Full answer: Lesson 28.)  
<sub>✅ Seen in a prep list · Source: Masai School (Q20: "What is the difference between flow control and congestion control?"); GeeksforGeeks (Q69: "Differentiate Between Flow Control and Congestion Control") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#uses)</sub>

## E. MCQs and GATE practice

Placement tests and bank IT-officer papers use this pattern.

**Q42.** Which TCP flag is normally used to initiate a connection in the three-way handshake?  
<sub>✅ Seen in a prep list · Source: Testbook TCP MCQ page (Q5) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

- (a) FIN flag
- (b) RST flag
- (c) ACK flag
- (d) SYN flag

**Q43.** In which terms does TCP send and receive data?  
<sub>✅ Seen in a prep list · Source: Testbook TCP MCQ page (Q9) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

- (a) Stream of bytes
- (b) Sequence of characters
- (c) Lines of data
- (d) Packets

**Q44.** Consider: I. TCP connections are full duplex. II. TCP has no option for selective acknowledgement. III. TCP connections are message streams. Which is correct?  
<sub>✅ Seen in a prep list · Source: Testbook TCP MCQ page (Q6) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#tcp)</sub>

- (a) Only I is correct
- (b) Only I and III are correct
- (c) Only II and III are correct
- (d) All of I, II and III are correct

**Q45.** What is the size of the source port field in a TCP header?  
<sub>✅ Seen in a prep list · Source: Testbook TCP MCQ page (Q14) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

- (a) 16 bytes
- (b) 32 bytes
- (c) 16 bits
- (d) 32 bits

**Q46.** The checksum field in the TCP header is:  
<sub>✅ Seen in a prep list · Source: Testbook TCP MCQ page (Q13; its solution image is from a GATE CS paper) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

- (a) ones' complement of the sum of header and data in bytes
- (b) ones' complement of the sum of header, data and pseudo-header in 16-bit words
- (c) dropped from the IPv6 header format
- (d) better than MD5 or SHA-1 methods

**Q47.** Which of the following services use TCP? 1. DHCP 2. SMTP 3. HTTP 4. TFTP 5. FTP  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking, TCP/IP section (Q1: "Which of the following services use TCP?" 1. DHCP 2. SMTP 3. HTTP 4. TFTP 5. FTP) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#uses)</sub>

- (a) 1 and 2
- (b) 2, 3 and 5
- (c) 1, 2 and 4
- (d) 1, 3 and 4

**Q48.** The minimum and maximum size of a TCP header are:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

- (a) 8 and 20 bytes
- (b) 20 and 40 bytes
- (c) 20 and 60 bytes
- (d) 40 and 60 bytes

**Q49.** How many segments are exchanged in a normal (graceful) TCP connection termination when each side sends its ACK and FIN separately?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

- (a) 2
- (b) 3
- (c) 4
- (d) 5

**Q50.** After its FIN has been acknowledged, the client is waiting for the server's FIN. Which state is the client in?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

- (a) LAST-ACK
- (b) TIME-WAIT
- (c) FIN-WAIT-1
- (d) FIN-WAIT-2

**Q51.** With no packet loss, a TCP server moves through which sequence of states during connection setup?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#gate)</sub>

- (a) LISTEN → SYN-SENT → ESTABLISHED
- (b) LISTEN → SYN-RECEIVED → ESTABLISHED
- (c) LISTEN → SYN-RECEIVED → SYN-SENT → ESTABLISHED
- (d) CLOSED → SYN-SENT → ESTABLISHED

**Q52.** The data offset (header length) field of a TCP segment contains 8. How long is the TCP header?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#gate)</sub>

- (a) 8 bytes
- (b) 20 bytes
- (c) 32 bytes
- (d) 64 bytes

**Q53.** Using the MSL value given in RFC 9293, how long does a connection stay in TIME-WAIT?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#gate)</sub>

- (a) 30 seconds
- (b) 1 minute
- (c) 2 minutes
- (d) 4 minutes

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q54.** In the 3-way handshake, the server sends the first SYN.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

- True / False

**Q55.** The second step of the handshake is a single segment with both the SYN and ACK flags set.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#handshake)</sub>

- True / False

**Q56.** The acknowledgement number is the number of the last byte received.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

- True / False

**Q57.** TCP sequence numbers count segments, not bytes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#seqack)</sub>

- True / False

**Q58.** Both sides always start their sequence numbers at 0.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#why3)</sub>

- True / False

**Q59.** The side that closes the connection first is the one that waits in TIME-WAIT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

- True / False

**Q60.** RST closes a connection gracefully after all data has been delivered.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#close)</sub>

- True / False

**Q61.** The TCP header is always exactly 20 bytes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#header)</sub>

- True / False

**Q62.** A SYN flood works by filling the server's table of half-open connections.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/26-tcp-handshake/#synflood)</sub>

- True / False
