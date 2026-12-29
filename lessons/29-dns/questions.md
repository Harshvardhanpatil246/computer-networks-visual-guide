# Lesson 29 Question Bank: DNS (Domain Name System)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. "What is DNS?" was on more pages than any other DNS question. Practise these out loud.

**Q1.** What is DNS? Why do we need it?  
<sub>✅ Seen in a prep list · Source: GUVI (Q8: "What is DNS?"); PrepInsta fresher list (Q8: "What is DNS?") and its TCS section (Q9: "What is DNS?"); SoftwareTestingHelp (Q13: "What is DNS?", Q48: "Explain DNS."); Simplilearn (Q3: "What do you understand by DNS?"); Edureka (Q31: "Explain what is DNS?"); Guru99 (Q62: "What is DNS?"); PyNet Labs (Q9: "What is DNS?"); underratedcoder (Q4: "What is DNS (Domain Name System)?"); Adaface freshers (Q15: "How do computers find each other on the internet? What's DNS?"); Testbook DNS MCQs (Q1: "What is the main purpose of DNS?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#why)</sub>

**Q2.** How does DNS resolve a domain name? Walk me through a DNS lookup.  
<sub>✅ Seen in a prep list · Source: Capgemini page, placementpreparation.io (Computer Networks: "What is DNS, and how does it resolve domain names?"); Tech Mahindra page, placementpreparation.io (Networking and Protocols: "What is DNS? How does it resolve domain names?"); Unstop (Q10: "What is DNS? How does it work?"); Masai School (Q22: "How does DNS work?"); Tecmint (Q3: "What is DNS, and What Happens During a DNS lookup?"); Adaface intermediate (Q7: "Describe the process of how a DNS server resolves a domain name to an IP address."); Final Round AI DNS list (Q4: "Describe the process of a DNS query from a client to a DNS server.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#walk)</sub>

**Q3.** What role does a DNS server play in a network? What kinds of DNS servers are there?  
<sub>✅ Seen in a prep list · Source: Accenture page, placementpreparation.io (Networking and Protocols: "What role does a DNS server play in a network?"); IBM page, placementpreparation.io (Networking and Protocols: "How does a DNS server work and what role does it play in networking?"); Adaface juniors (Q9: "What is the purpose of a 'DNS' server?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#servers)</sub>

**Q4.** What is DNS caching? What is TTL in DNS, and why does it matter?  
<sub>✅ Seen in a prep list · Source: Unstop (Q58: "What is the role of DNS caching?"); underratedcoder (Q27: "What is DNS TTL and why does it matter during deploys?"); Final Round AI DNS list (Q5: "What is DNS caching and why is it important?", Q18: "What is the TTL (Time to Live) in DNS records and how does it affect DNS resolution?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

**Q5.** Which port and protocol does DNS use? Why does DNS use UDP?  
<sub>✅ Seen in a prep list · Source: underratedcoder (company table, "Mass service recruiters" practice task: "explain why DNS uses UDP"); ISRO CSE Dec 2017 Q34 on GATE Overflow ("DNS which has to be reliable uses UDP because"); Masai School (Q22 answer: "It normally uses UDP on port 53.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

**Q6.** Name the common DNS record types and what each holds.  
<sub>✅ Seen in a prep list · Source: Masai School (Q23: "Name common DNS record types."); Final Round AI DNS list (Q2: "Explain the difference between A, AAAA, CNAME, and MX records."); Tecmint (Q3 answer lists A, AAAA, CNAME, MX, TXT, NS, PTR) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q7.** What is the difference between a recursive and an iterative DNS query?  
<sub>✅ Seen in a prep list · Source: EDUCBA DNS interview questions (Q11: "Explain the Query types of DNS", answered with recursive and iterative queries); Adaface intermediate (Q7 answer: "This entire process is recursive and iterative"); GATE CSE 2022 Q25 (uses "an iterative query mechanism") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#recursive)</sub>

**Q8.** What is the difference between a recursive resolver and an authoritative name server?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q4 follow-up: "What is the difference between a recursive and an authoritative server?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#servers)</sub>

**Q9.** Why is DNS hierarchical (distributed) instead of one central server?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks Networking Interview Questions (Q44: "Why Is DNS Hierarchical Instead of Centralized?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#names)</sub>

**Q10.** What is the difference between a forward and a reverse DNS lookup?  
<sub>✅ Seen in a prep list · Source: SoftwareTestingHelp (Q48 "Explain DNS." answer: "Translating the names into numbers or IP addresses is called a Forward lookup" / "Translating the IP address to names is called a Reverse lookup."); Final Round AI DNS list (Q14: "Explain the difference between forward and reverse DNS lookup.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

## B. Names and servers: the hierarchy

The building blocks. Get the vocabulary exact: label, TLD, FQDN, root, resolver, authoritative.

**Q11.** What are the parts of a domain name like mail.google.com?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#names)</sub>

**Q12.** What is a top-level domain? Give examples of generic and country-code TLDs.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#names)</sub>

**Q13.** What is an FQDN? What does the trailing dot in "www.google.com." mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#names)</sub>

**Q14.** What do root DNS servers do? How many are there?  
<sub>✅ Seen in a prep list · Source: Final Round AI DNS list (Q16: "Describe the role of root DNS servers in the DNS hierarchy.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#servers)</sub>

**Q15.** What is an authoritative name server?  
<sub>✅ Seen in a prep list · Source: EDUCBA DNS interview questions (Q2: "What Is an Authoritative Name Server?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#servers)</sub>

**Q16.** What is a recursive resolver? Give examples of public resolvers.  
<sub>✅ Seen in a prep list · Source: Final Round AI DNS list (Q3: "What is a DNS resolver and what role does it play in the DNS process?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#servers)</sub>

**Q17.** What is a stub resolver?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#walk)</sub>

**Q18.** What is DNS forwarding? What is a forwarder?  
<sub>✅ Seen in a prep list · Source: Unstop (Q71: "What is DNS forwarding?"); EDUCBA DNS interview questions (Q3: "What are a Forwarder and a secondary DNS Server?"); Final Round AI DNS list (Q21: "What is the purpose of a DNS forwarder?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#servers)</sub>

## C. How a lookup works: the walk, query modes and caching

The process questions. Draw the diagram while you answer.

**Q19.** Nothing is cached anywhere. List the DNS messages needed to resolve www.example.com.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#walk)</sub>

**Q20.** What is a referral? In a normal lookup, which queries are recursive and which are iterative?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#recursive)</sub>

**Q21.** Why don't root servers answer recursive queries?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#recursive)</sub>

**Q22.** Where is DNS data cached? In what order are the caches checked?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

**Q23.** What is "DNS propagation"? Why does a DNS change take time to be seen everywhere?  
<sub>✅ Seen in a prep list · Source: Final Round AI DNS list (Q8: "Explain the concept of DNS propagation.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

**Q24.** Short TTL or long TTL: what is the trade-off?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

**Q25.** What is negative caching in DNS?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

## D. Records, port 53, hosts file and tools

Know one example of each record and one command to see it.

**Q26.** What is the difference between an A record and an AAAA record?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q27.** What is a CNAME record? When would you use one, and what is its main restriction?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q28.** What does an MX record do? What does the number in it mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q29.** What are NS and SOA records? What is a TXT record used for?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q30.** What is a PTR record? Write the reverse-lookup name for 192.0.2.10.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q31.** When does DNS use TCP instead of UDP?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

**Q32.** What is a zone transfer? Why does it need TCP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

**Q33.** What is the hosts file? When is it checked?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#hosts)</sub>

**Q34.** Which commands do you use to query DNS or check a domain's records?  
<sub>✅ Seen in a prep list · Source: Final Round AI DNS list (Q6: "How can you check the DNS records for a domain?", Q25: "What are some common DNS-related commands used in network troubleshooting?"); Tecmint (Q3 answer: "I'd typically use commands like dig, nslookup, or host"); underratedcoder (Q28 answer: "dig shows DNS.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#tools)</sub>

**Q35.** nslookup printed "Non-authoritative answer". Is something wrong?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#tools)</sub>

## E. Scenarios and troubleshooting drills

Interviewers love "what would you check?" Answer step by step, nearest first.

**Q36.** ping 8.8.8.8 works, but ping google.com says "could not find host". What is wrong, and what do you check?  
<sub>✅ Seen in a prep list · Source: Tecmint (Q20 answer: "If I can ping 8.8.8.8 but DNS lookups fail, the issue is with DNS rather than network connectivity.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#troubleshoot)</sub>

**Q37.** How would you troubleshoot DNS problems on your own machine?  
<sub>✅ Seen in a prep list · Source: Final Round AI DNS list (Q19: "How can you troubleshoot DNS issues on a local machine?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#troubleshoot)</sub>

**Q38.** You moved your website to a new server IP tomorrow. How do you plan the DNS change so users are not stuck on the old server?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

**Q39.** You updated an A record. Your laptop shows the new IP after ipconfig /flushdns, but your friend still sees the old one. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

**Q40.** You want "myapp.test" to open the web server running on your own laptop, without buying a domain. How?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#hosts)</sub>

**Q41.** Your company website works, but emails sent to you@yourcompany.com bounce with "no mail server found". Which DNS record would you check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

**Q42.** Chrome shows DNS_PROBE_FINISHED_NXDOMAIN for a site. What does it mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#troubleshoot)</sub>

**Q43.** What are DNS over HTTPS (DoH) and DNS over TLS (DoT)? Why do they exist?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#secure)</sub>

## F. MCQ and GATE / Govt practice

Placement tests and exams ask these as one-line facts.

**Q44.** Which of the following protocols is responsible for translation between host names and IP addresses?  
<sub>✅ Seen in a prep list · Source: Testbook DNS MCQs (Q3: "Which of the following protocols is responsible for translation between host names and IP addresses?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#why)</sub>

- (a) DNS
- (b) FTP
- (c) RARP
- (d) ARP

**Q45.** Which is NOT an application layer protocol?  
<sub>✅ Seen in a prep list · Source: Testbook DNS MCQs (Q4: "Which is NOT an application layer protocol?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

- (a) SMTP
- (b) DNS
- (c) HTTP
- (d) TCP

**Q46.** Which one of the following protocols is NOT used to resolve one form of address to another one?  
<sub>✅ Seen in a prep list · Source: Testbook DNS MCQs (Q8: "Which one of the following protocols is NOT used to resolve one form of address to another one?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#why)</sub>

- (a) DNS
- (b) ARP
- (c) DHCP
- (d) RARP

**Q47.** A _______ is a domain name that has at least one IP address associated.  
<sub>✅ Seen in a prep list · Source: Testbook DNS MCQs (Q10: "A _______ is a domain name that has at least one IP address associated.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#names)</sub>

- (a) Top-level domain
- (b) Host name
- (c) Server name
- (d) System name

**Q48.** The well-known port number of DNS is:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

- (a) 25
- (b) 53
- (c) 67
- (d) 80

**Q49.** Which DNS record maps a host name to an IPv6 address?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

- (a) A
- (b) AAAA
- (c) PTR
- (d) MX

**Q50.** GATE CSE 2007: Which one of the following uses UDP as the transport protocol?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#gate)</sub>

- (a) HTTP
- (b) Telnet
- (c) DNS
- (d) SMTP

**Q51.** GATE CSE 2022 (Q25): www.gate.org.in is resolved by a DNS resolver. No records are cached anywhere and an iterative query mechanism is used. How many DNS query-response pairs are needed?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#gate)</sub>

- (a) 3
- (b) 4
- (c) 5
- (d) 6

**Q52.** ISRO 2017: Generally, TCP is reliable and UDP is not reliable. DNS, which has to be reliable, uses UDP because:  
<sub>🎯 GATE / Govt · Source: ISRO CSE Dec 2017 Q34 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

- (a) UDP is slower
- (b) DNS servers have to keep connections
- (c) DNS requests are generally very small and fit well within UDP segments
- (d) None of these

**Q53.** ISRO 2016: When a DNS server accepts and uses incorrect information from a host that has no authority giving that information, it is called:  
<sub>🎯 GATE / Govt · Source: ISRO CSE 2016 Q80 (GATE Overflow) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#secure)</sub>

- (a) DNS lookup
- (b) DNS hijacking
- (c) DNS spoofing
- (d) None of the mentioned

**Q54.** What are the maximum lengths of a DNS label and of a full domain name? What type of number is the TTL?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#gate)</sub>

**Q55.** Write the name used for a reverse lookup of 203.0.113.25.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#gate)</sub>

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q56.** DNS uses only UDP.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport)</sub>

- True / False

**Q57.** DNS maps IP addresses to MAC addresses.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#why)</sub>

- True / False

**Q58.** The "S" in DNS stands for "Server".  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#why)</sub>

- True / False

**Q59.** Root servers perform recursive lookups for clients.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#recursive)</sub>

- True / False

**Q60.** The TTL of a DNS record is measured in seconds.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

- True / False

**Q61.** A CNAME record can point directly to an IP address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records)</sub>

- True / False

**Q62.** Running ipconfig /flushdns on your laptop makes everyone on the Internet see your new DNS record.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache)</sub>

- True / False

**Q63.** By default, the hosts file is consulted before a DNS server is asked.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#hosts)</sub>

- True / False
