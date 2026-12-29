# Lesson 34 Question Bank: FTP, SMTP, POP3, IMAP, SSH (and Telnet)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Core questions: asked again and again

Ordered by how many pages we found them on. The email trio (SMTP, POP3, IMAP) was the most common, in interview lists and in govt and GATE papers. Practise these out loud.

**Q1.** What are SMTP, POP3 and IMAP? How are they different?  
<sub>✅ Seen in a prep list · Source: Tecmint (Q13: "What are SMTP, POP3, and IMAP?"); computernetworkingnotes (Q15: "What is POP3, and how does it differ from IMAP and SMTP?"); PrepInsta (intermediate Q6: "What are common network protocols?", answer lists SMTP and POP3/IMAP) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

**Q2.** What is SMTP? Which ports does it use?  
<sub>✅ Seen in a prep list · Source: GUVI (Q15: "What is SMTP?"); Guru99 (Q80: "What is SMTP?"); lets-code (Protocols Q7: "What is the SMTP protocol?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

**Q3.** Why do we need POP3? How is it different from IMAP?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q63: "Why Do We Need the POP3 Protocol for E-mail?"); computernetworkingnotes (Q15) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

**Q4.** What is FTP? Explain its two connections and ports.  
<sub>✅ Seen in a prep list · Source: GUVI (Q13: "What is FTP?"); lets-code (Protocols Q6: "What is the FTP protocol?"); FACE Prep TCS NQT page (topic line: "common protocols such as HTTP, FTP, and DNS") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

**Q5.** What is anonymous FTP?  
<sub>✅ Seen in a prep list · Source: Simplilearn (Advanced Q2: "What is an anonymous FTP?"); Guru99 (Q8: "What is anonymous FTP?"); Edureka (Q11: "What do you mean by anonymous FTP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#anon)</sub>

**Q6.** What is the difference between TFTP and FTP?  
<sub>✅ Seen in a prep list · Source: IndiaBIX technical Q103 ("What is the difference between TFTP and FTP application layer protocols?"); computernetworkingnotes (Q16: "What are the differences between TFTP and FTP?"); Tecmint vsftpd list (Q1: "What is the difference between TFTP and FTP Server?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#secureftp)</sub>

**Q7.** What is SSH, and why is it preferred over Telnet?  
<sub>✅ Seen in a prep list · Source: PyNet Labs (Q34: "What is SSH, and why is it preferred over Telnet?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#telnet)</sub>

**Q8.** Name the well-known ports of FTP, SSH, Telnet, SMTP, POP3 and IMAP.  
<sub>✅ Seen in a prep list · Source: Masai School (Q19: "Name well-known ports.", answer includes "SSH 22, FTP 21, SMTP 25 and Telnet 23"); Tecmint ports guide ("What port does SSH use?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#choose)</sub>

**Q9.** Which protocol would you use to transfer files between different platforms, such as a UNIX system and a Windows server?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q51: "What protocol can be applied when you want to transfer files between different platforms, such as UNIX systems and Windows servers?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

## B. FTP in depth: connections, modes, security

The follow-ups behind "What is FTP?".

**Q10.** Why does FTP use a separate control connection? What does "out-of-band" mean here?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

**Q11.** Is FTP stateful or stateless? Why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

**Q12.** Explain active and passive FTP. Who opens the data connection in each?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes)</sub>

**Q13.** Why does active-mode FTP often fail for a client behind NAT or a firewall?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes)</sub>

**Q14.** Why is plain FTP considered insecure?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#anon)</sub>

**Q15.** What is the difference between FTPS and SFTP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#secureftp)</sub>

**Q16.** What is SCP? How is it related to SSH and SFTP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ssh)</sub>

**Q17.** Why does TFTP use UDP, and where is it used?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#secureftp)</sub>

## C. Email in depth: the journey, MX, ports, MIME

Know the hop-by-hop path; most follow-ups come from it.

**Q18.** Describe the full journey of an email from the sender's app to the receiver's screen.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

**Q19.** What is an MX record, and how does SMTP use it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

**Q20.** Is SMTP a push or a pull protocol? Can SMTP receive mail?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

**Q21.** Why do email apps use port 587 (or 465) instead of port 25?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#mailports)</sub>

**Q22.** What is the difference between STARTTLS and implicit TLS? Give the ports.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#mailports)</sub>

**Q23.** What is MIME? Why is it needed for attachments?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#mailports)</sub>

**Q24.** A user reads mail on a phone and a laptop. Should you set up POP3 or IMAP? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

**Q25.** With POP3 set to "leave a copy on the server", is it the same as IMAP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

## D. SSH and Telnet

What SSH protects, and why Telnet is gone.

**Q26.** What does SSH provide? What are its main uses?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ssh)</sub>

**Q27.** What port does SSH use, and how do you connect to a server with it?  
<sub>✅ Seen in a prep list · Source: Tecmint ports interview guide ("What port does SSH use?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ssh)</sub>

**Q28.** How does key-based SSH login work, and why is it safer than a password?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#keys)</sub>

**Q29.** What is the known_hosts file? What does a "host key changed" warning mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ssh)</sub>

**Q30.** What is Telnet? Why is it not used for remote login anymore?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#telnet)</sub>

**Q31.** What is terminal emulation? What is the NVT (Network Virtual Terminal)?  
<sub>✅ Seen in a prep list · Source: IndiaBIX technical Q80 ("What is terminal emulation, in which layer it comes?"); IndiaBIX Q129 ("What is NVT (Network Virtual Terminal)?"); Guru99 (Q109: "What is NVT (Network Virtual Terminal)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#telnet)</sub>

## E. Scenarios and drills

Pick the protocol, compute the port, debug the failure.

**Q32.** Pick the protocol and port: (a) log in to a cloud VM (b) upload website files securely (c) an app sends OTP emails (d) read mail on three devices (e) a router loads a config file at boot on the LAN.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#choose)</sub>

**Q33.** An FTP client sends PORT 192,168,1,10,195,80. Which IP address and port should the server connect to? Will it work if the client is behind a home router?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes)</sub>

**Q34.** A server replies "227 Entering Passive Mode (203,0,113,10,199,56)". Where does the client connect?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes)</sub>

**Q35.** Your app on a cloud VM times out when sending email to port 25 of an external mail server. Why, and what should you do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#mailports)</sub>

**Q36.** A user says: "Emails I read on my laptop disappear from my phone, and the phone never shows old mail." Which protocol is probably configured, and what would you change?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

**Q37.** You SSH to a server you use daily and see a warning that the host key has changed. What do you do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ssh)</sub>

## F. MCQs

Placement and govt-exam style. Most are taken from pages we opened (Testbook, Adda247 IBPS SO papers, GATE, Oliveboard).

**Q38.** FTP differs from other client-server applications because it establishes ___ connections between hosts.  
<sub>✅ Seen in a prep list · Source: Testbook FTP MCQs ("FTP differs from other client-server applications because it establishes ___ connections between hosts.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

- (a) only one
- (b) two
- (c) three
- (d) four

**Q39.** What is the port number for FTP data?  
<sub>✅ Seen in a prep list · Source: Testbook FTP MCQs ("What is the port number for (File Transfer Protocol – Data) FTP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

- (a) 21
- (b) 20
- (c) 22
- (d) 25

**Q40.** FTP uses ___ for the control connection and ___ for the data connection.  
<sub>✅ Seen in a prep list · Source: Testbook FTP MCQs ("File Transfer Protocol (FTP) uses ___ for control connection and ___ for data connection.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

- (a) Stateless connection; non-persistent TCP connection
- (b) Persistent TCP connection; non-persistent TCP connection
- (c) Non-persistent TCP connection; persistent TCP connection
- (d) FTP is a connectionless protocol

**Q41.** During an FTP session, the data connection may be opened:  
<sub>✅ Seen in a prep list · Source: Testbook FTP MCQs ("During an FTP session the data connection may be opened ___") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#ftp)</sub>

- (a) only once
- (b) only two times
- (c) as many times as needed
- (d) none of these

**Q42.** Which of the following protocol pairs can be used to send and retrieve e-mails (in that order)?  
<sub>✅ Seen in a prep list · Source: GATE CS 2019 ("Which of the following protocol pairs can be used to send and retrieve e-mails (in that order)?"), as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

- (a) IMAP, POP3
- (b) SMTP, POP3
- (c) SMTP, MIME
- (d) IMAP, SMTP

**Q43.** Which TCP port is traditionally assigned as the standard default port for unencrypted SMTP communication between mail servers?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2023 memory-based paper, Adda247 (Q10: "Which TCP port is traditionally assigned as the standard default port for unencrypted SMTP communication between mail servers?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

- (a) 80
- (b) 25
- (c) 110
- (d) 143

**Q44.** Which transport layer protocol is used by SMTP?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2022 memory-based paper, Adda247 (Q45: "Which transport layer protocol is used by SMTP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

- (a) TCP
- (b) UDP
- (c) ICMP
- (d) ARP

**Q45.** Which of the following correctly describes a feature of IMAP?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2024 memory-based paper, Adda247 (Q32: "Which of the following correctly describes a feature of IMAP in email communication systems?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

- (a) Emails are automatically deleted from the server after downloading
- (b) Users can manage server-side mailbox properties such as read status and folders
- (c) Emails can be transferred only within local networks
- (d) IMAP allows email synchronization without user authentication

**Q46.** In email communication, how are SMTP and POP3 different from each other?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2025 memory-based paper, Adda247 (Q55: "In email communication, how are SMTP and POP3 different from each other?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

- (a) SMTP is used to get emails; POP3 is used to send emails
- (b) SMTP secures the message; POP3 stores it permanently
- (c) SMTP is used to send emails; POP3 is used to download them
- (d) SMTP manages file transfers; POP3 manages attachments

**Q47.** Which statement is true about the port number used by SFTP?  
<sub>✅ Seen in a prep list · Source: Adda247 question bank ("Which of the following statements is true about the port number used by SFTP (Secure File Transfer Protocol)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#secureftp)</sub>

- (a) SFTP uses port number 21
- (b) SFTP uses port number 22
- (c) SFTP uses port number 23
- (d) SFTP uses port number 25

**Q48.** What is the status of a mail server when it transmits mail to other mail servers?  
<sub>✅ Seen in a prep list · Source: Testbook SMTP MCQs (mail server status when it transmits mail to other mail servers) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

- (a) SMTP client
- (b) SMTP server
- (c) Peer
- (d) Master

**Q49.** In an e-mail system, a Mail User Agent (MUA) primarily allows a user to:  
<sub>✅ Seen in a prep list · Source: Oliveboard IBPS SO "Internet and Web" quiz (Q1: "In an e-mail system, a Mail User Agent (MUA) primarily allows a user to:"); answer from RFC 5598 · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

- (a) Route mail between autonomous systems
- (b) Compose, send, organize, and read messages
- (c) Resolve DNS MX records
- (d) Assign IP addresses

**Q50.** Which port is used by IMAP over TLS (IMAPS)?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#mailports)</sub>

- (a) 143
- (b) 993
- (c) 995
- (d) 465

## G. GATE / Govt: past questions and facts

Read once. Mainly for GATE / IBPS SO / NIELIT-type papers.

**Q51.** m1: send an email from a mail client to a mail server; m2: download an email from the mailbox server to a mail client; m3: check email in a web browser. Which application-level protocol is used in each?  
<sub>✅ Seen in a prep list · Source: GATE CS 2011 ("Consider different activities related to email: m1, m2, m3 … Which is the application level protocol used in each activity?"), as published on ExamSIDE · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) m1: HTTP, m2: SMTP, m3: POP
- (b) m1: SMTP, m2: FTP, m3: HTTP
- (c) m1: SMTP, m2: POP, m3: HTTP
- (d) m1: POP, m2: SMTP, m3: IMAP

**Q52.** Which is/are examples of stateful application layer protocols? (i) HTTP (ii) FTP (iii) TCP (iv) POP3  
<sub>✅ Seen in a prep list · Source: GATE CS 2016 Set 1 ("Which of the following is/are example(s) of stateful application layer protocols?"), as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) (i) and (ii) only
- (b) (ii) and (iii) only
- (c) (ii) and (iv) only
- (d) (iv) only

**Q53.** In which pair can both protocols use multiple TCP connections between the same client and server?  
<sub>✅ Seen in a prep list · Source: GATE CS 2015 Set 1 ("In one of the pairs of protocols given below, both the protocols can use multiple TCP connections between the same client and the server. Which one is that?"), as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) HTTP, FTP
- (b) HTTP, TELNET
- (c) FTP, SMTP
- (d) HTTP, SMTP

**Q54.** Which FTP transfer mode reduces data size during transmission to improve bandwidth efficiency?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2024 memory-based paper, Adda247 (Q28: "Which FTP transfer mode reduces data size during transmission to improve bandwidth efficiency?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) Stream mode
- (b) Compression mode
- (c) Encapsulation mode
- (d) Multiplexing mode

**Q55.** Which TCP/IP protocol is used for file transfer with minimal capability and minimal overhead?  
<sub>✅ Seen in a prep list · Source: NIELIT Scientist B Dec 2021 Section B Q28 ("Which TCP/IP protocol is used for file transfer with minimal capability and minimal overhead?"), as published on GATE Overflow · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) RARP
- (b) FTP
- (c) TFTP
- (d) TELNET

**Q56.** In an FTP session, which reply code means "user logged in, proceed"?  
<sub>✅ Seen in a prep list · Source: Testbook FTP MCQs (Q15, image from the UPPCL AE CS 2016 paper: which code represents the server response "user log-in is OK"?) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) 220
- (b) 230
- (c) 250
- (d) 331

**Q57.** An FTP server replies 227 Entering Passive Mode (198,51,100,7,4,1). Which port should the client connect to?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#gate)</sub>

- (a) 41
- (b) 401
- (c) 1025
- (d) 1281

## H. True or False: common misconceptions

These catch the most common mistakes.

**Q58.** SMTP is used to download email from the mail server to your phone.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#email)</sub>

- True / False

**Q59.** In passive-mode FTP, the server opens the data connection to the client.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes)</sub>

- True / False

**Q60.** SFTP is simply FTP running over TLS/SSL.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#secureftp)</sub>

- True / False

**Q61.** FTP uses port 20 in both active and passive mode.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#modes)</sub>

- True / False

**Q62.** IMAP keeps mail on the server and syncs read status across devices.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#popimap)</sub>

- True / False

**Q63.** In key-based SSH login, the private key is sent to the server to prove who you are.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#keys)</sub>

- True / False

**Q64.** Telnet encrypts the password but not the commands.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#telnet)</sub>

- True / False

**Q65.** TFTP runs on UDP port 69 and has no user login.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/34-ftp-smtp-ssh/#secureftp)</sub>

- True / False
