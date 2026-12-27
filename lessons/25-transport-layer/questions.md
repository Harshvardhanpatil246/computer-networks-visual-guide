# Lesson 25 Question Bank: Role of the Transport Layer

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 55 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** In the OSI model, what does the transport layer (layer 4) do? (This is the layer-4 part of "Explain the OSI layers".)  
<sub>✅ Seen in a prep list · Source: SoftwareTestingHelp (Q6: "What are the layers in the OSI Reference Model? Describe each layer briefly."; Q27: "Describe the layers of the OSI model."); Guru99 (Q2: "What are the layers of the OSI reference model?"); Edureka (Q9, Q10); GUVI (Q5); Unstop (Q3); Masai School (Q2); PrepInsta (fresher Q6, TCS section Q5); Tecmint (Q2); placementpreparation.io Deloitte page ("Transport Layer – TCP/UDP, port numbers, reliability") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

**Q2.** What are the functions (responsibilities) of the transport layer?  
<sub>✅ Seen in a prep list · Source: PrepInsta Top Computer Network Interview Questions (Infosys frequently asked questions, Q6: "What is the function of the Transport Layer?"); IndiaBIX technical interview Q35 ("What are the responsibilities of Transport Layer?", page 9) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services)</sub>

**Q3.** Which protocols work at the transport layer? Describe each in one line.  
<sub>✅ Seen in a prep list · Source: GUVI (Q9: "What is TCP and UDP?", answer: they "operate at the Transport Layer"); SoftwareTestingHelp (Q8, Q11); Tecmint (Q7); PrepInsta (fresher Q15); Scaler Transport Layer quiz (Q1: which protocols the transport layer uses) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#protocols)</sub>

**Q4.** What is the role of port numbers in transport-layer communication?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks CN interview questions (Q66: "What is the role of port numbers in transport-layer communication, and what are ephemeral ports?"); Unstop (Q59: "Explain port numbers and their significance in networking."); Masai School (Q18: "What is a port, and what is a socket?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

**Q5.** Why do we need a transport layer if IP already delivers packets to the destination computer?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#why)</sub>

**Q6.** What is the difference between connection-oriented and connectionless communication? Give a transport-layer example of each.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services)</sub>

**Q7.** What is multiplexing and demultiplexing at the transport layer?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

**Q8.** What is the difference between host-to-host and process-to-process delivery?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#delivery)</sub>

## B. Process-to-process delivery, ports and multiplexing

The first half of the transport layer's role: getting data to the right app.

**Q9.** Explain the "building and flat" analogy for IP addresses and port numbers.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#why)</sub>

**Q10.** What is a process? Why is the transport layer called process-to-process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#why)</sub>

**Q11.** Why is the transport layer called the end-to-end layer? Do routers run it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

**Q12.** Your phone runs YouTube, WhatsApp and Spotify over one Wi-Fi connection with one IP address. How does a reply from the WhatsApp server reach WhatsApp and not Spotify?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

**Q13.** How does UDP demultiplexing differ from TCP demultiplexing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

**Q14.** Where are the port numbers carried, and how big are they?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

**Q15.** Transport-layer multiplexing vs physical-layer multiplexing (FDM, TDM): what is the difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

## C. Segmentation, best effort, and the services that fix it

The second half of the role: what IP cannot promise, and how layer 4 fills the gap.

**Q16.** What is segmentation and reassembly? Why is it needed?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#segment)</sub>

**Q17.** Does UDP do segmentation and reassembly?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#segment)</sub>

**Q18.** What does "best effort" delivery mean? Which layer is best effort?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

**Q19.** List the problems IP alone can cause and the transport service that fixes each.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

**Q20.** The data link layer already has error detection (CRC) and flow control. Why does the transport layer do them again?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

**Q21.** Flow control vs congestion control: what does each protect?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

**Q22.** Is the transport layer always reliable?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services)</sub>

**Q23.** A file is sent with TCP. Segment 3 arrives before segment 2, and segment 5 is lost. What does the receiver's transport layer do before giving data to the app?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#segment)</sub>

## D. Differences and interviewer follow-ups

Short, sharp comparisons that interviewers use to test understanding.

**Q24.** Give four differences between the network layer and the transport layer.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#differences)</sub>

**Q25.** What is the data unit at the transport layer? Name the data unit at every layer.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

**Q26.** Which TCP/IP layer corresponds to the OSI transport layer?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

**Q27.** Hop-to-hop vs host-to-host vs process-to-process: match each with its layer and address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#delivery)</sub>

**Q28.** Connection-oriented and reliable: are they the same thing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services)</sub>

**Q29.** Your backend app "listens on port 8080". Which layer does that port belong to, and how can you see it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#example)</sub>

**Q30.** What is QUIC, and how does it relate to the transport layer? 🟢  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#protocols)</sub>

**Q31.** What is the difference between a layer 4 and a layer 7 load balancer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#example)</sub>

## E. MCQs and GATE practice

Placement-test and exam-style questions. The verified ones were seen on the source page.

**Q32.** Which layer is responsible for process-to-process delivery?  
<sub>✅ Seen in a prep list · Source: MCQmate ("Which layer is responsible for process-to- process delivery?"); Scaler Transport Layer quiz (Q8: primary function = process-to-process delivery); FatSkills process-to-process delivery quiz · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#why)</sub>

- (a) Physical layer
- (b) Network layer
- (c) Transport layer
- (d) Application layer

**Q33.** Which OSI layer is also called the end-to-end layer?  
<sub>✅ Seen in a prep list · Source: Scaler Transport Layer quiz (Q18: which OSI layer is also called the end-to-end layer) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

- (a) Network layer
- (b) Transport layer
- (c) Session layer
- (d) Data link layer

**Q34.** GATE CS 2003: Which of the following functionality must be implemented by a transport protocol over and above the network protocol?  
<sub>✅ Seen in a prep list · Source: gateoverflow: GATE CSE 2003 Question 28 · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#gate)</sub>

- (a) Recovery from packet losses
- (b) Detection of duplicate packets
- (c) Packet delivery in the correct order
- (d) End to end connectivity

**Q35.** UGC NET 2022: Which layer divides each message into packets at the source and re-assembles them at the destination?  
<sub>✅ Seen in a prep list · Source: UGC NET CS, 8 Oct 2022 (Testbook: "Which layer divides each message into packets at the source and re-assembles them at the destination?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#segment)</sub>

- (a) Network layer
- (b) Transport layer
- (c) Data link layer
- (d) Physical layer

**Q36.** What layer in the TCP/IP stack (DoD model) is equivalent to the Transport layer of the OSI model?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking MCQs, TCP/IP section (Q2: "What layer in the TCP/IP stack is equivalent to the Transport layer of the OSI model?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

- (a) Application
- (b) Host-to-Host
- (c) Internet
- (d) Network Access

**Q37.** The data unit created at the transport layer is called:  
<sub>✅ Seen in a prep list · Source: IndiaBIX technical interview Q99 ("What are the data units at different layers of the TCP / IP protocol suite?", page 25) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

- (a) Frame
- (b) Segment or user datagram
- (c) Bit
- (d) Packet (IP datagram)

**Q38.** Which pair of protocols works at the transport layer?  
<sub>✅ Seen in a prep list · Source: Scaler Transport Layer quiz (Q1: which protocols the transport layer uses) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#protocols)</sub>

- (a) IP and ICMP
- (b) TCP and UDP
- (c) HTTP and FTP
- (d) ARP and RARP

**Q39.** At the receiver, the transport layer hands each arriving segment to the correct application using the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

- (a) MAC address
- (b) Destination port number
- (c) TTL field
- (d) Default gateway

**Q40.** Gathering data from several application processes, adding transport headers and passing them to the network layer is called:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

- (a) Demultiplexing
- (b) Multiplexing
- (c) Encryption
- (d) Routing

**Q41.** Host-to-host delivery is the job of the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#delivery)</sub>

- (a) Data link layer
- (b) Network layer
- (c) Transport layer
- (d) Application layer

**Q42.** Which transport protocol is connectionless?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services)</sub>

- (a) TCP
- (b) UDP
- (c) Both
- (d) Neither

**Q43.** IP is described as a "best effort" service. This means IP:  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

- (a) Guarantees delivery but not order
- (b) Guarantees order but not delivery
- (c) Tries to deliver but guarantees neither delivery nor order
- (d) Resends lost packets automatically

**Q44.** Which transport mechanism lets a receiver both drop duplicate segments and put out-of-order segments back in order?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

- (a) Checksum
- (b) Sequence numbers
- (c) Port numbers
- (d) TTL

**Q45.** Match the address to its layer (Forouzan style): port address is used at the ____ layer.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#gate)</sub>

- (a) Data link
- (b) Network
- (c) Transport
- (d) Application

**Q46.** A port number field is 16 bits long. How many different port values exist?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#gate)</sub>

- (a) 1024
- (b) 49151
- (c) 65,535
- (d) 65,536

**Q47.** Over IPv4, a UDP datagram with an all-zero checksum field means:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#gate)</sub>

- (a) The data is corrupt
- (b) The sender did not compute a checksum
- (c) The datagram must be resent
- (d) The datagram is a duplicate

## F. True or False: common misconceptions

Each one is a mistake freshers actually make.

**Q48.** The transport layer delivers data to the right computer; the network layer delivers it to the right app.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#why)</sub>

- True / False

**Q49.** Routers normally run the transport layer to forward packets.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#where)</sub>

- True / False

**Q50.** Every transport protocol provides reliable delivery.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#services)</sub>

- True / False

**Q51.** UDP numbers its datagrams and reorders them at the receiver.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#segment)</sub>

- True / False

**Q52.** Many apps on one computer can share one IP address because of port numbers.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#mux)</sub>

- True / False

**Q53.** IP by itself can lose, duplicate and reorder packets.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

- True / False

**Q54.** Flow control protects the network, and congestion control protects the receiver.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#problems)</sub>

- True / False

**Q55.** QUIC runs on top of UDP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/25-transport-layer/#protocols)</sub>

- True / False
