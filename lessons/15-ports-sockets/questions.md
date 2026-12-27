# Lesson 15 Question Bank: Ports and Sockets

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Core questions: asked again and again

Practise these out loud. "What is a socket?" and "port vs socket" are the favourites.

**Q1.** What is a port, and what is a socket?  
<sub>✅ Seen in a prep list · Source: Masai School CN interview questions for freshers (Q18: "What is a port, and what is a socket?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#socket)</sub>

**Q2.** What is a socket in networking?  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q26: "What is a socket in networking?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#socket)</sub>

**Q3.** Explain port numbers and their significance in networking.  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q59: "Explain port numbers and their significance in networking.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

**Q4.** What are ephemeral ports?  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q60: "What are ephemeral ports?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

**Q5.** Name some well-known ports.  
<sub>✅ Seen in a prep list · Source: Masai School CN interview questions for freshers (Q19: "Name well-known ports.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q6.** What port does HTTP use? And HTTPS?  
<sub>✅ Seen in a prep list · Source: SoftwareTestingHelp networking interview questions (Q9: "What is HTTP, and what port does it use?"; Q10: "What is HTTPs and what port does it use?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q7.** What port does SSH use?  
<sub>✅ Seen in a prep list · Source: Tecmint: Top 25 Network Ports You Must Know for Interviews ("What port does SSH use?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q8.** Can you explain the difference between ports 80 and 443?  
<sub>✅ Seen in a prep list · Source: Tecmint: Top 25 Network Ports You Must Know for Interviews ("Can you explain the difference between ports 80 and 443?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q9.** How do you check for open (listening) ports in Linux? And on Windows?  
<sub>✅ Seen in a prep list · Source: Tecmint: Top 25 Network Ports You Must Know for Interviews ("How do you check for open ports in Linux?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#inuse)</sub>

## B. Port basics and ranges

Size, layer, the three ranges and TCP vs UDP ports.

**Q10.** How many bits is a port number, and what is its range? Why that range?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

**Q11.** At which layer do port numbers work, and where are they carried?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

**Q12.** What are the three port ranges? Give an example from each.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

**Q13.** What is IANA's role for ports?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

**Q14.** Can TCP and UDP use the same port number at the same time on one computer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

**Q15.** Why do well-known ports exist? Why can't a server just pick a random port like the client does?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

**Q16.** An interviewer says "ephemeral ports are 49152 to 65535". Is that always true on real machines?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

**Q17.** Does ping (ICMP) use a port number?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

**Q18.** Why does a Linux server need root (admin) rights to listen on port 80 but not on port 8080?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

## C. Sockets, the 4-tuple and the socket API

How one server port serves thousands of clients. Includes "identify the 4-tuple" drills.

**Q19.** What is the difference between a port and a socket? Give 4 points.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#differences)</sub>

**Q20.** What is the 4-tuple of a TCP connection? What is the 5-tuple?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

**Q21.** A web server listens only on port 443. How does it serve thousands of clients at the same time?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

**Q22.** Identify the 4-tuple: your laptop 192.168.1.10 opens https://example.com, whose server is 203.0.113.10. The OS gives the browser port 52814. Write the request's 4-tuple and the reply's.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

**Q23.** Identify the difference: tab 1 has 192.168.1.10:52814 → 203.0.113.10:443 and tab 2 has 192.168.1.10:52815 → 203.0.113.10:443. Same connection or different? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

**Q24.** Two different phones both happen to use source port 52000 to reach the same server on 443. Is there a clash?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

**Q25.** What is the difference between a listening socket and a connected socket?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

**Q26.** Write the order of socket API calls for a TCP server and a TCP client.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#api)</sub>

**Q27.** Why does the server call bind() but the client usually does not?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#api)</sub>

**Q28.** What does accept() return?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#api)</sub>

**Q29.** How is a UDP socket program different from a TCP one?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#udp)</sub>

**Q30.** Is a "socket" the same as a "WebSocket"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#udp)</sub>

## D. Practical and developer scenarios

"Which port?" drills and the errors you will meet when coding.

**Q31.** Which port? Match the default: React dev server (Create React App / Next.js), Vite, Spring Boot, MySQL, PostgreSQL, Redis, MongoDB.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q32.** Which port? DNS, DHCP (server and client), SMTP, FTP (both), Telnet, POP3, IMAP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q33.** What does http://localhost:3000 mean, part by part? And which port does https://example.com use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

**Q34.** You start your Node.js server and get "EADDRINUSE: address already in use :::3000". What happened and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#inuse)</sub>

**Q35.** Your Flask/Express app works at localhost:5000 on your laptop, but your phone on the same Wi-Fi cannot open it. Why? How do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding)</sub>

**Q36.** What is the difference between binding a server to 127.0.0.1 and to 0.0.0.0?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding)</sub>

**Q37.** You deploy a backend in the cloud on port 8080 and a PostgreSQL database. Which ports should the security group open to the internet?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding)</sub>

**Q38.** Why do PostgreSQL and Redis listen only on localhost by default?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding)</sub>

**Q39.** On one laptop you run a React app, a Spring Boot API and PostgreSQL. They share one IP address. How does each message reach the right program?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#example)</sub>

## E. MCQ practice (placement-test style)

Choose one option. The answer is shown with a short reason.

**Q40.** A port number is how many bits long?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

- (a) 8
- (b) 16
- (c) 32
- (d) 48

**Q41.** The highest possible port number is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

- (a) 1023
- (b) 49151
- (c) 65535
- (d) 65536

**Q42.** A socket is identified by:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#socket)</sub>

- (a) MAC address + port
- (b) Port number only
- (c) IP address + port number
- (d) Domain name + IP address

**Q43.** Well-known ports lie in the range:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

- (a) 0–1023
- (b) 1024–49151
- (c) 49152–65535
- (d) 0–255

**Q44.** Which port is most likely an ephemeral (client) port?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

- (a) 22
- (b) 443
- (c) 3306
- (d) 52814

**Q45.** Port numbers belong to which layer?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

- (a) Data link
- (b) Network
- (c) Transport
- (d) Physical

**Q46.** The default port of HTTPS is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

- (a) 80
- (b) 443
- (c) 8080
- (d) 22

**Q47.** Which service uses port 3306 by default?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#common)</sub>

- (a) PostgreSQL
- (b) MongoDB
- (c) MySQL
- (d) Redis

**Q48.** Which call is used by a TCP server but NOT by a TCP client?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#api)</sub>

- (a) socket()
- (b) connect()
- (c) accept()
- (d) send()

**Q49.** A UDP server does NOT call:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#udp)</sub>

- (a) socket()
- (b) bind()
- (c) recvfrom()
- (d) listen()

**Q50.** Which set uniquely identifies a TCP connection?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

- (a) Destination IP + destination port
- (b) Source IP + destination IP
- (c) Source IP, source port, destination IP, destination port
- (d) Source MAC + destination MAC

**Q51.** A server bound to 127.0.0.1 can be reached from:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding)</sub>

- (a) Any device on the internet
- (b) Any device on the same Wi-Fi
- (c) Only the same computer
- (d) Only the router

**Q52.** In both the TCP and UDP headers, the source and destination port fields together take:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#gate)</sub>

- (a) 2 bytes
- (b) 4 bytes
- (c) 8 bytes
- (d) 16 bytes

**Q53.** How many port numbers are available per transport protocol?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#gate)</sub>

- (a) 1024
- (b) 49152
- (c) 65535
- (d) 65536

**Q54.** IANA's name for the range 1024–49151 is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#gate)</sub>

- (a) System ports
- (b) User (registered) ports
- (c) Dynamic ports
- (d) Private ports

## F. True or False: common misconceptions

These catch the most common mistakes.

**Q55.** A port and a socket are the same thing.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#differences)</sub>

- True / False

**Q56.** A web server opens a new port for every client that connects.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple)</sub>

- True / False

**Q57.** When your browser connects to a website, your side of the connection also uses port 443.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#socket)</sub>

- True / False

**Q58.** TCP port 53 and UDP port 53 are separate.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

- True / False

**Q59.** Port numbers work at the network layer.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap)</sub>

- True / False

**Q60.** Every operating system uses exactly 49152–65535 for ephemeral ports.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges)</sub>

- True / False

**Q61.** Two programs can listen on the same TCP port on the same IP address at the same time (without special options).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#inuse)</sub>

- True / False

**Q62.** A TCP client must call bind() before connect().  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#api)</sub>

- True / False

**Q63.** Binding a server to 0.0.0.0 makes it reachable on all of the computer's IPv4 interfaces.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding)</sub>

- True / False

**Q64.** A WebSocket is just another name for a TCP socket.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#udp)</sub>

- True / False
