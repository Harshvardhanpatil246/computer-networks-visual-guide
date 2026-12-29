# Lesson 43 Question Bank: Final Revision (75 questions)

> Open the interactive version: [questions.html](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/43-final-revision/questions.html)

Every question below is copied from the lesson that teaches it (link after each one). Tags: ✅ seen in a prep list (with source) · 📚 core · 📝 MCQ · ✨ new practice · 🎯 GATE/Govt.

## A. The Big 10: asked on company interview pages

_Say each answer out loud in about 30 seconds, then open the lesson link if any part feels shaky._

**Q1.** ✅ What is the difference between TCP and UDP?  
_Source: Capgemini page, placementpreparation.io ("What is the difference between TCP and UDP?"); Deloitte page, placementpreparation.io (Networking and Security Q4: "What is the difference between TCP and UDP protocols?"); PrepInsta TCS Computer Network Questions (Q4: "What is the difference between TCP and UDP(TCP vs UDP)?"); underratedcoder (Q2); Tecmint (Q7); Unstop (Q5); Guru99 (Q102); Edureka (Q22: "Differentiate between TCP and UDP."); PrepInsta fresher (Q15: "Differentiate between TCP and UDP protocols?"); GUVI (FAQ Q1); GeeksforGeeks (Q65)_  
<details><summary>Answer</summary>

Both are transport layer protocols. TCP: connection-oriented (3-way handshake), reliable (acknowledgements, retransmission), delivers in order (sequence numbers), has flow and congestion control, header 20–60 bytes, slower; used for web, email, file transfer, payments. UDP: connectionless, no acknowledgements, no retransmission, no ordering, no flow/congestion control, header 8 bytes, faster with lower delay, supports broadcast/multicast; used for DNS, DHCP, live voice/video, online games.

</details>

📖 [Lesson 27](../27-udp-tcp-vs-udp/index.html#comparison)

**Q2.** ✅ What is DNS? Why do we need it?  
_Source: GUVI (Q8: "What is DNS?"); PrepInsta fresher list (Q8: "What is DNS?") and its TCS section (Q9: "What is DNS?"); SoftwareTestingHelp (Q13: "What is DNS?", Q48: "Explain DNS."); Simplilearn (Q3: "What do you understand by DNS?"); Edureka (Q31: "Explain what is DNS?"); Guru99 (Q62: "What is DNS?"); PyNet Labs (Q9: "What is DNS?"); underratedcoder (Q4: "What is DNS (Domain Name System)?"); Adaface freshers (Q15: "How do computers find each other on the internet? What's DNS?"); Testbook DNS MCQs (Q1: "What is the main purpose of DNS?")_  
<details><summary>Answer</summary>

DNS (Domain Name System) is the Internet's distributed, hierarchical naming system that translates human-readable domain names like example.com into the IP addresses computers use to connect (and also stores other data such as mail servers). We need it because people remember names, not numbers, and because a server's IP can change while its name stays the same. It is an application-layer protocol that uses port 53. Often called "the phonebook of the Internet", but it is not one central book: the data is spread over many servers arranged as a tree, and answers are cached.

</details>

📖 [Lesson 29](../29-dns/index.html#why)

**Q3.** ✅ What are the main functions of a firewall? How does it work and protect a network?  
_Source: Cognizant GenC page and Accenture page, placementpreparation.io (Networking and Protocols Q2: "What are the main functions of a firewall in network security?"); IBM page, placementpreparation.io (Topic 5 Q7: "What is a firewall and how does it protect a network?"); Tech Mahindra page, placementpreparation.io (T5 Q7: "What is a firewall and how does it work?")_  
<details><summary>Answer</summary>

Functions: 1) filter traffic in both directions (ingress and egress) by rules on IP addresses, protocols and ports; 2) default deny: block everything not explicitly allowed, so only needed services are reachable; 3) track connections (stateful), so replies to inside requests get in but unsolicited packets do not; 4) separate zones (Internet, DMZ, internal LAN); 5) log and alert; 6) in advanced firewalls: inspect application content, block apps, prevent intrusions, and terminate VPNs. How it works: each packet is compared with the rules from the top; the first matching rule decides allow or deny; if nothing matches, the default (deny) applies.

</details>

📖 [Lesson 38](../38-firewall-vpn-proxy/index.html#firewall)

**Q4.** ✅ What is the OSI model? Explain its layers.  
_Source: Capgemini technical round sample questions (placementpreparation.io): "Explain the OSI model and its layers."; GUVI Q5 "What is the OSI model?"; underratedcoder Q1_  
<details><summary>Answer</summary>

Open Systems Interconnection: a 7-layer reference model by ISO that describes how data moves between applications over a network. Bottom to top: Physical, Data Link, Network, Transport, Session, Presentation, Application. Each layer has one job and talks to the same layer on the other side.

</details>

📖 [Lesson 6](../06-osi-model/index.html#what)

**Q5.** ✅ What is the difference between HTTP and HTTPS?  
_Source: PrepInsta, Infosys section (Q5: "What is the difference between HTTP and HTTPS?"); underratedcoder (Q13, same wording; its company table lists "HTTP vs HTTPS" as interview focus for TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture); Tecmint (Q14: "What's the Difference Between HTTP and HTTPS?"); Masai School (Q24); Unstop (Q32: "What is HTTP and HTTPS? Explain the difference."); Bosscoder Academy (Q10: "What is HTTP vs HTTPS?"); Indeed India (Q6: "Explain the difference between HTTP and HTTPS."); GUVI (Q12: "What is HTTP and HTTPS?")_  
<details><summary>Answer</summary>

HTTP sends requests and responses as plain text over TCP port 80: anyone on the path can read or change them, and the server's identity is not checked. HTTPS is the same HTTP sent inside a TLS connection, on TCP port 443 by default. TLS adds confidentiality (encryption), integrity (tampering is detected) and authentication (the server shows a certificate signed by a trusted CA). Cost: a TLS handshake at the start (1 round trip in TLS 1.3, 2 in TLS 1.2). URLs start with https://; browsers mark HTTP pages "Not secure".

</details>

📖 [Lesson 32](../32-https-tls/index.html#compare)

**Q6.** ✅ What happens when you type a URL (for example www.google.com) in the browser and press Enter?  
_Source: PrepInsta, TCS Computer Network Questions (Q6: "What happens when you type www.google.com in a browser?"); heynatively TCS technical interview guide ("What happens when you type a website address into a browser?"); underratedcoder (Q17: "What exactly happens when you type a URL in a browser?"); Masai School (Q21: "What happens when you type a URL and press Enter?"); GeeksforGeeks Networking Interview Questions (Q46: "Explain What Happens When You Enter a URL in a Browser"); Hyring (Q23: "What happens when you type a URL into a browser and press enter?"); AlgoMaster (Q1); Bosscoder Academy (Q6: "What happens when you type a URL in the browser?"); freshershunt Accenture interview experiences (candidate-reported: "What happens when you type a URL in the browser?")_  
<details><summary>Answer</summary>

1) The browser parses the URL (scheme https → port 443, host www.google.com, path /) and checks its HSTS list. 2) It checks caches for the IP address (browser DNS cache, OS cache, hosts file). 3) On a miss it asks a DNS resolver (UDP 53), which finds the IP via root → .com → Google's authoritative servers. 4) The packet leaves via the default gateway: ARP gives the router's MAC, and the home router does NAT. 5) TCP 3-way handshake to port 443 (or QUIC for HTTP/3). 6) TLS handshake: certificate checked, keys agreed. 7) HTTP request: GET / with Host, cookies, headers. 8) Routers forward it hop by hop, maybe to a nearby CDN edge. 9) Server side: load balancer → app server → cache/database. 10) HTTP response with a status code (200 OK) and HTML. 11) The browser builds the DOM and CSSOM, runs JS, fetches CSS/JS/images, then layout and paint. 12) The connection is kept alive for more requests and closed later (FIN/ACK).

</details>

📖 [Lesson 36](../36-type-a-url/index.html#overview)

**Q7.** ✅ What is the difference between IPv4 and IPv6?  
_Source: heynatively Wipro technical interview page ("What is the difference between IPv4 and IPv6?"); underratedcoder networks Q&A, IP addressing section (same wording); placementpreparation.io Cognizant GenC ("Describe the differences between IPv4 and IPv6.")_  
<details><summary>Answer</summary>

IPv4: 32-bit addresses (~4.3 billion), dotted decimal, 20–60 byte header with checksum, routers can fragment, has broadcast, DHCP or manual setup, ARP, NAT widely needed. IPv6: 128-bit addresses, 8 hex groups with colons, fixed 40-byte header without checksum, only the source fragments, no broadcast (multicast + anycast), SLAAC/DHCPv6, Neighbor Discovery instead of ARP, no NAT needed for address shortage.

</details>

📖 [Lesson 12](../12-ipv6/index.html#differences)

**Q8.** ✅ How does a VPN work, and what are its benefits?  
_Source: Cognizant GenC page and Accenture page, placementpreparation.io (Networking and Protocols Q4: "How does a VPN (Virtual Private Network) work, and what are its benefits?")_  
<details><summary>Answer</summary>

Working: encrypted tunnel between a VPN client (or gateway) and a VPN gateway; packets are encrypted and encapsulated, then decrypted at the other end. Benefits: secure remote access to private company resources; confidentiality and integrity on untrusted networks (public Wi-Fi); connecting offices over the Internet instead of private leased lines; per-user access control; websites see the VPN server's IP rather than yours. Limits worth saying: the VPN provider can see your traffic, it is not anonymity, it adds overhead, and you still need HTTPS.

</details>

📖 [Lesson 38](../38-firewall-vpn-proxy/index.html#vpn)

**Q9.** ✅ What is the difference between the OSI model and the TCP/IP model?  
_Source: Tecmint networking interview questions (Q2: "What's the Difference Between the OSI Model and the TCP/IP Model?"); underratedcoder lists "OSI vs TCP/IP" as an interview focus for TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture_  
<details><summary>Answer</summary>

OSI: 7 layers, by ISO, a reference/theoretical model, designed model-first. TCP/IP: 4 layers, developed for the US DoD's ARPANET, the practical model the Internet runs on, protocols-first. TCP/IP merges Application + Presentation + Session into Application, and Data Link + Physical into Network Access; OSI's Network layer is called Internet.

</details>

📖 [Lesson 7](../07-tcp-ip-model/index.html#differences)

**Q10.** ✅ What are IP classes, and how can you identify the class of a given IP address?  
_Source: Software Testing Help networking interview questions (Q #16: "What are IP classes and how can you identify the IP class of a given IP address?"); underratedcoder lists "IP classes/subnetting basics" as an interview focus for TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture_  
<details><summary>Answer</summary>

Classful addressing splits IPv4 into 5 classes by the first octet: A 1–126, B 128–191, C 192–223, D 224–239 (multicast), E 240–255 (reserved). In binary the first octet starts with 0, 10, 110, 1110, 1111. 127 is loopback, not a normal Class A host.

</details>

📖 [Lesson 10](../10-ipv4-classes-public-private/index.html#identify)


## B. Module 1: Foundations (Lessons 1–8)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q11.** ✅ What is a computer network?  
_Source: PrepInsta CN interview questions: Freshers list and TCS list_  
<details><summary>Answer</summary>

A computer network is a group of devices (nodes) connected through wired or wireless links so they can communicate and share data and resources, using common rules called protocols.

</details>

📖 [Lesson 1](../01-introduction-to-computer-networks/index.html#what)

**Q12.** ✅ What is the difference between LAN, MAN and WAN?  
_Source: PrepInsta (TCS list); GUVI Top 35 Networking Interview Questions (Q2); underratedcoder Networks Q&A (Q16)_  
<details><summary>Answer</summary>

Area: building / city / country-world. Ownership: private / organisation or provider / mostly telecom companies (rented). Speed: highest / medium / lowest. Delay, errors and cost: lowest / medium / highest. Examples: office Wi-Fi / city bank network / the Internet.

</details>

📖 [Lesson 2](../02-types-of-networks/index.html#differences)

**Q13.** 📚 What is the difference between client-server and peer-to-peer networks?  
<details><summary>Answer</summary>

Central server: yes / no. Roles: server gives, clients ask / every peer asks and gives. Data: central / spread. Security and backup: strong, easy / weak, hard. Cost: higher / lower. Single point of failure: yes / no. Examples: YouTube, banking / BitTorrent, blockchain.

</details>

📖 [Lesson 3](../03-network-architecture/index.html#differences)

**Q14.** ✅ What is network topology?  
_Source: GUVI Top 35 Networking Interview Questions (Q21: "What is network topology?"); Simplilearn CN interview questions (Q5: "Define network topology.")_  
<details><summary>Answer</summary>

The arrangement of nodes and links in a network: how devices are connected. Physical topology = actual wiring; logical topology = how data flows. Types: bus, star, ring, mesh, tree, hybrid.

</details>

📖 [Lesson 4](../04-network-topologies/index.html#what)

**Q15.** 📚 What is a network protocol?  
<details><summary>Answer</summary>

A set of rules that defines how data is formatted, transmitted, received and understood between devices. Examples: HTTP, TCP, IP, DNS.

</details>

📖 [Lesson 5](../05-network-protocols/index.html#what)

**Q16.** ✅ What is data encapsulation (in networking)?  
_Source: Softwaretestinghelp Top 60 Networking Interview Questions (Q19: "What is Data Encapsulation?")_  
<details><summary>Answer</summary>

As data moves down the layers at the sender, each layer adds its own header (and the data link layer also adds a trailer): data → segment (TCP header) → packet (IP header) → frame (Ethernet header + FCS) → bits.

</details>

📖 [Lesson 8](../08-encapsulation-decapsulation/index.html#what)


## C. Module 2: Addressing (Lessons 9–15)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q17.** ✅ What is an IP address?  
_Source: GUVI Top 35 Networking Interview Questions (Q3: "What is an IP address?"); Simplilearn Computer Networks interview questions (Q2: "Define IP address.")_  
<details><summary>Answer</summary>

A logical, numeric address given to every device (host) on a network so that data can be routed to it. Every packet carries a source IP and a destination IP; routers read the destination IP to forward it. IPv4 addresses are 32 bits (e.g. 192.168.1.10); IPv6 addresses are 128 bits.

</details>

📖 [Lesson 9](../09-ip-address-ipv4/index.html#what)

**Q18.** ✅ What is the difference between public and private IP addresses?  
_Source: underratedcoder Networks Q&A ("What is the difference between Public and Private IP addresses?"); computernetworkingnotes fresher list (Q14: "What is the difference between private and public IP addresses?"); Unstop (Q7: "What are public and private IP addresses?")_  
<details><summary>Answer</summary>

Public IP: globally unique, routable on the Internet, assigned by the ISP (from IANA → regional registry). Private IP: from the RFC 1918 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16), used only inside a local network, reused in every network, not routed on the Internet. Private devices reach the Internet through NAT on the router.

</details>

📖 [Lesson 10](../10-ipv4-classes-public-private/index.html#public)

**Q19.** ✅ Explain the concept of subnetting and its use in networking.  
_Source: placementpreparation.io Cognizant GenC interview questions (Networking and Protocols, Q7: "Explain the concept of subnetting and its use in networking.")_  
<details><summary>Answer</summary>

Subnetting divides one IP network into smaller networks (subnets) by borrowing bits from the host part. Uses: smaller broadcast domains (less traffic), organisation by department/floor, security (traffic between subnets passes a router/firewall where rules apply), and less address waste.

</details>

📖 [Lesson 11](../11-subnetting-cidr/index.html#why)

**Q20.** ✅ What is the difference between an IP address and a MAC address?  
_Source: underratedcoder Networks Q&A (Q6: "What is the difference between an IP address and a MAC address?")_  
<details><summary>Answer</summary>

MAC: layer 2, 48 bits, hex, set by the manufacturer (physical address), stays the same when you change networks (unless randomised), used only on the local link (changes every hop), used by switches. IP: layer 3, 32 bits (IPv4) / 128 bits (IPv6), given by DHCP or an admin (logical address), changes with the network, end to end, used by routers.

</details>

📖 [Lesson 13](../13-mac-address-arp/index.html#differences)

**Q21.** ✅ What is ARP? How does it work?  
_Source: GUVI (Q11: "What is ARP?"); Tecmint (Q12: "What is ARP?"); underratedcoder (Q11: "What is ARP (Address Resolution Protocol)?"); Unstop (Q13: "What is ARP? How does it work?")_  
<details><summary>Answer</summary>

Address Resolution Protocol: finds the MAC address for a known IPv4 address on the local network. The device checks its ARP cache; if missing, it broadcasts an ARP request "Who has 192.168.1.20? Tell 192.168.1.10". Only the owner replies by unicast with its MAC. Both sides cache the mapping, and entries expire after a timeout.

</details>

📖 [Lesson 13](../13-mac-address-arp/index.html#arp)

**Q22.** ✅ What is NAT (Network Address Translation), and why is it important?  
_Source: placementpreparation.io Cognizant GenC interview questions (Topic 5: Networking and Protocols, Q5: "What is NAT (Network Address Translation), and why is it important?")_  
<details><summary>Answer</summary>

NAT is a technique where a router rewrites IP addresses (and with PAT, port numbers) in packet headers as they pass between a private network and the Internet. It is important because IPv4 has only about 4.3 billion addresses: NAT lets many devices with private IPs share one public IP, which slowed IPv4 exhaustion and lets private ranges be reused in every home and office.

</details>

📖 [Lesson 14](../14-nat/index.html#why)

**Q23.** ✅ What is a port, and what is a socket?  
_Source: Masai School CN interview questions for freshers (Q18: "What is a port, and what is a socket?")_  
<details><summary>Answer</summary>

A port is a 16-bit number (0–65535) that identifies the application/service on a host; the IP address finds the computer, the port finds the program (e.g. HTTPS = 443). A socket is one endpoint of a communication: IP address + port (+ protocol), e.g. 203.0.113.10 port 443 over TCP. A TCP connection is a pair of sockets.

</details>

📖 [Lesson 15](../15-ports-sockets/index.html#socket)


## D. Module 3: Devices, Physical & Data Link (Lessons 16–21)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q24.** ✅ What is the difference between a hub, a switch and a router?  
_Source: underratedcoder Networks Q&A (Q12: "What is the difference between a Hub, Switch, and Router?"); Tecmint (Q10: "What's the Difference Between a Hub, a Switch, and a Router?"); SoftwareTestingHelp (Q7: "What is the difference between a Hub, Switch, and Router?")_  
<details><summary>Answer</summary>

Hub: layer 1, cannot read addresses, repeats every frame to all ports, one collision domain, half duplex, obsolete. Switch: layer 2, learns MAC addresses into a MAC table and forwards each frame to the right port only (floods unknown destinations and broadcasts), one collision domain per port, one broadcast domain. Router: layer 3, connects different networks, forwards packets by destination IP using a routing table, chooses the best path, does not forward broadcasts (separates broadcast domains).

</details>

📖 [Lesson 16](../16-networking-devices/index.html#comparison)

**Q25.** ✅ What is the difference between circuit switching and packet switching?  
_Source: PrepInsta Top 60+ Computer Network Interview Questions (FAQ section: "What is the difference between Circuit Switching and Packet Switching?")_  
<details><summary>Answer</summary>

Circuit switching: a dedicated path is set up before data flows (setup → transfer → teardown), capacity is reserved for the whole session, delay is constant, there is no store-and-forward, capacity is wasted when idle and new calls can be blocked. Example: the classic telephone network. Packet switching: data is cut into packets with headers, there is no reservation, links are shared, routers store and forward each packet, delay varies, packets can be lost or reordered, and it is efficient for bursty data. Example: the Internet.

</details>

📖 [Lesson 18](../18-circuit-packet-switching/index.html#comparison)

**Q26.** ✅ What are the responsibilities of the Data Link Layer? (Infosys, as listed by PrepInsta)  
_Source: IndiaBIX Networking interview Q&A (page 9, Q33: "What are the responsibilities of Data Link Layer?"); PrepInsta Top Computer Network Interview Questions (Infosys section, Q1: "What is the use of the Data Link Layer?")_  
<details><summary>Answer</summary>

It turns the raw bit stream of the physical layer into a reliable link between two directly connected nodes. Jobs: framing (marking where each frame starts and ends), physical (MAC) addressing, error control (detecting damaged frames, usually with a CRC, and getting them resent), flow control (not overwhelming a slow receiver) and access control (who may use a shared medium).

</details>

📖 [Lesson 19](../19-framing-error-detection/index.html#framing)

**Q27.** ✅ What is the difference between CSMA/CD and CSMA/CA?  
_Source: placementpreparation.io Deloitte interview questions (Networking and Security sample question: "What is the difference between CSMA/CD and CSMA/CA in Computer Networks?"); Guru99 (Q79: "What is the difference between CSMA/CD and CSMA/CA?"); Edureka (Q43: same wording); lets-code.co.in (Advanced Networking Q2: same wording)_  
<details><summary>Answer</summary>

Both are "listen before you talk" (carrier sense) methods for a shared medium. CSMA/CD = collision DETECTION: used by classic wired Ethernet (IEEE 802.3) on shared, half-duplex links. A station listens, sends, keeps listening while sending, and if it detects a collision it stops, sends a jam signal and retries after a random binary exponential backoff. It deals with collisions after they happen. CSMA/CA = collision AVOIDANCE: used by Wi-Fi (IEEE 802.11), because a radio cannot detect a collision while transmitting. A station senses the channel, waits a fixed gap (DIFS) plus a random backoff, then sends, and the receiver returns an ACK; no ACK means retry. Optional RTS/CTS reserves the channel. It tries to prevent collisions before they happen. Today switched full-duplex Ethernet does not use CSMA/CD at all, while CSMA/CA is used in every Wi-Fi network.

</details>

📖 [Lesson 21](../21-ethernet-wifi-csma/index.html#differences)


## E. Module 4: Network Layer, Routing (Lessons 22–24)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q28.** ✅ What is a default gateway? How is it related to the default route?  
_Source: GUVI (Q7: "What is a default gateway?"); Unstop (Q9: "What is a default gateway?"); Guru99 (Q52: "What is the use of a default gateway?"); underratedcoder (Q20: "What is a Default Gateway?"); Masai School (Q14: "What is the default gateway?")_  
<details><summary>Answer</summary>

The default gateway is the router a device sends packets to when the destination is not on its own network (e.g. 192.168.1.1 at home). In the device's routing table this appears as the default route, 0.0.0.0/0, whose next hop is the default gateway.

</details>

📖 [Lesson 22](../22-routing-basics/index.html#default)

**Q29.** ✅ What is ICMP? What is it used for?  
_Source: GUVI (Q14: "What is ICMP?"); Guru99 (Q59: "What is ICMP?"); PrepInsta (fresher Q13: "What is ICMP?"; intermediate Q9: "Explain what ICMP is used for?"); Edureka (Q36: "Briefly explain what is ICMP?"); Unstop (Q38: "What is the role of ICMP in networking?"); underratedcoder (Q18: "What is ICMP and how does the ping command work?")_  
<details><summary>Answer</summary>

ICMP (Internet Control Message Protocol) is a helper protocol of IP at the network layer. Routers and hosts use it to send error and diagnostic messages back to the sender, e.g. destination unreachable (cannot deliver) and time exceeded (TTL reached 0). It travels inside IP packets (protocol number 1) and has no port numbers. ping uses its echo request/echo reply messages and traceroute uses time exceeded.

</details>

📖 [Lesson 24](../24-icmp-ping-traceroute/index.html#icmp)


## F. Module 5: Transport Layer (Lessons 25–28)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q30.** ✅ What are the functions (responsibilities) of the transport layer?  
_Source: PrepInsta Top Computer Network Interview Questions (Infosys frequently asked questions, Q6: "What is the function of the Transport Layer?"); IndiaBIX technical interview Q35 ("What are the responsibilities of Transport Layer?", page 9)_  
<details><summary>Answer</summary>

1) Process-to-process delivery using port numbers (service-point addressing). 2) Multiplexing and demultiplexing: many apps share one network connection. 3) Segmentation and reassembly. 4) Connection control: connection-oriented (TCP) or connectionless (UDP). 5) Error control: checksum, acknowledgements, retransmission, removing duplicates, keeping order. 6) Flow control: do not overwhelm the receiver. 7) Congestion control: do not overload the network. IndiaBIX sums it up as "source-to-destination delivery of the entire message".

</details>

📖 [Lesson 25](../25-transport-layer/index.html#services)

**Q31.** ✅ Explain the TCP three-way handshake. What is its purpose?  
_Source: underratedcoder (Q3: "What is the TCP 3-way handshake?"); Tecmint (Q8: "Explain the TCP three-Way Handshake."); PrepInsta (FAQ: "How does the TCP three-way handshake work?"); Guru99 (Q122: "What Is TCP Three-Way Handshake?"); Masai School (Q16: "Explain the TCP three-way handshake."); GeeksforGeeks (Q9); Final Round AI (Q8: "Explain the concept of a three-way handshake in TCP."); PyNet Labs (Q4: "What is the purpose of the TCP/IP handshake?")_  
<details><summary>Answer</summary>

It is how TCP opens a connection before any data is sent. 1) SYN: the client sends a segment with the SYN flag and its random initial sequence number (ISN), e.g. 100. 2) SYN-ACK: the server replies with one segment that has SYN and ACK on: its own ISN (e.g. 300) and ack = 101 (client ISN + 1). 3) ACK: the client sends ack = 301. Both sides are then ESTABLISHED and the client's first data byte is 101. Purpose: both sides agree on and confirm each other's starting sequence numbers, and both directions are shown to work.

</details>

📖 [Lesson 26](../26-tcp-handshake/index.html#handshake)

**Q32.** ✅ TCP or UDP: where is each used, and when would you pick each?  
_Source: Cognizant GenC page, placementpreparation.io (Networking and Protocols Q1: "Explain the difference between TCP and UDP and their use cases."); Wipro technical guide, heynatively ("TCP or UDP: what is the difference, and where is each used?"); Masai School (Q15: "TCP or UDP, and when would you pick each?")_  
<details><summary>Answer</summary>

Pick TCP when every byte must arrive, in order: web pages and APIs (HTTP/1.1, HTTP/2, HTTPS), email (SMTP, IMAP), file transfer, SSH, payments. Pick UDP when low delay matters more than perfect delivery, or the app can handle loss itself: DNS queries, DHCP, live voice and video calls, online games, and QUIC/HTTP/3. Rule: "every byte in order" → TCP; "late data is useless" → UDP.

</details>

📖 [Lesson 27](../27-udp-tcp-vs-udp/index.html#choose)

**Q33.** ✅ What is the difference between flow control and congestion control?  
_Source: Masai School (Q20: "What is the difference between flow control and congestion control?"); GeeksforGeeks Networking Interview Questions (Q69: "Differentiate Between Flow Control and Congestion Control"); GeeksforGeeks article "Difference between Flow Control and Congestion Control"_  
<details><summary>Answer</summary>

Flow control protects the receiver: it stops a fast sender from overflowing the receiver's buffer. In TCP the receiver advertises its free buffer space, the receive window (rwnd), in the Window field of every segment it sends, so the signal is explicit. Congestion control protects the network (router queues and links shared by many senders). TCP keeps a congestion window (cwnd) at the sender and adjusts it from signs such as packet loss (timeouts, 3 duplicate ACKs) or ECN marks: slow start, congestion avoidance (AIMD), fast retransmit and fast recovery. The sender may have at most min(rwnd, cwnd) bytes sent but not yet acknowledged. Masai School puts it as: flow control "protects the receiver, using the window it advertises"; congestion control "protects the network, with the sender slowing down after loss or delay".

</details>

📖 [Lesson 28](../28-flow-vs-congestion-control/index.html#comparison)


## G. Module 6: Application Layer & Web (Lessons 29–36)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q34.** ✅ How does DNS resolve a domain name? Walk me through a DNS lookup.  
_Source: Capgemini page, placementpreparation.io (Computer Networks: "What is DNS, and how does it resolve domain names?"); Tech Mahindra page, placementpreparation.io (Networking and Protocols: "What is DNS? How does it resolve domain names?"); Unstop (Q10: "What is DNS? How does it work?"); Masai School (Q22: "How does DNS work?"); Tecmint (Q3: "What is DNS, and What Happens During a DNS lookup?"); Adaface intermediate (Q7: "Describe the process of how a DNS server resolves a domain name to an IP address."); Final Round AI DNS list (Q4: "Describe the process of a DNS query from a client to a DNS server.")_  
<details><summary>Answer</summary>

(1) The browser and OS check their caches (and the hosts file). (2) If not found, the OS stub resolver sends a recursive query to the configured recursive resolver (ISP, router, or public like 8.8.8.8 / 1.1.1.1). (3) If the resolver has no cached answer, it asks a root server, which returns a referral to the TLD servers (e.g. .com). (4) It asks a .com TLD server, which refers it to the domain's authoritative name servers (NS). (5) It asks the authoritative server, which returns the record (e.g. A = IP address). (6) The resolver caches the answer for its TTL and returns it to the client, which caches it too. The browser then connects to that IP. Usually over UDP port 53.

</details>

📖 [Lesson 29](../29-dns/index.html#walk)

**Q35.** ✅ How does DHCP work? Explain the DORA process.  
_Source: Tecmint (Q9: "What is DHCP, and How does it Work?", answer: "a four-step process called DORA"); GeeksforGeeks (Q32: "What is DHCP and explain the DORA process."); underratedcoder (Q5, answer: "The client broadcasts Discover. A server offers an address. The client requests it, and the server acknowledges the lease."; company table: "DHCP DORA" for mid-tier and backend-focused companies); SoftwareTestingHelp (Q46: "Expand DHCP and describe how it works."); Final Round AI DHCP list (Q1: "What is DHCP and how does it work?"; Q2: "Explain the DHCP lease process."); PyNet Labs (Q2: "How do DHCP works?"); EDUCBA (Q4: "How does DHCP work?")_  
<details><summary>Answer</summary>

Four messages. 1) Discover: the new client, which has no IP yet, broadcasts "is there a DHCP server?" from 0.0.0.0 to 255.255.255.255 (UDP 68 → 67). 2) Offer: a DHCP server offers a free address from its pool plus the subnet mask, gateway, DNS server and lease time. 3) Request: the client broadcasts that it accepts that offer from that server (this also tells other servers their offers were not taken). 4) Acknowledge: the server confirms and records the lease against the client's MAC address. The client then configures itself (and should check with ARP that nobody else uses the address).

</details>

📖 [Lesson 30](../30-dhcp/index.html#dora)

**Q36.** ✅ What are the HTTP request methods? Explain each.  
_Source: Indeed ("What are HTTP request methods?"); Final Round AI (Q3: "What are the main HTTP methods and their purposes?"); PapersAdda (Q2: "What are HTTP methods? Explain each."); placementpreparation.io REST for freshers (Q5: "What are HTTP methods? Explain GET, POST, PUT, DELETE."); DataCamp ("What are HTTP methods and when do you use each?"); roadmap.sh (Q10: "What are the standard or core HTTP methods in REST?"); tpointtech (Q3); Javarevisited ("What are HTTP methods, and what is their significance?"); Masai School (Q25)_  
<details><summary>Answer</summary>

GET: read a resource (no change). POST: send data for the server to process, usually to create something (201 Created + Location). PUT: replace the whole resource at that URL with the data sent. PATCH: change only part of a resource (RFC 5789). DELETE: remove it. HEAD: like GET but only the headers, no body. OPTIONS: which methods/options are allowed for the URL (Allow header; also CORS preflight). Also CONNECT (tunnel through a proxy, for HTTPS) and TRACE (loop-back test). That is 9 standard methods; every general-purpose server must support GET and HEAD.

</details>

📖 [Lesson 31](../31-http/index.html#methods)

**Q37.** ✅ What are HTTP status codes? Explain the classes and the important codes.  
_Source: Indeed ("What are HTTP error codes?"); Final Round AI (Q9: "What is the significance of HTTP status codes? Provide examples."); PapersAdda (Q3: "What are the important HTTP status codes?"); placementpreparation.io REST for freshers (Q9: "What are HTTP status codes? Explain 200, 201, 400, 401, 404, 500."); DataCamp ("What are the basic HTTP status codes you should know?"); roadmap.sh (Q14, Q15: "Which HTTP status codes indicate success vs. errors?"); tpointtech (Q4: "What is the Status Code?"); Masai School (Q25: "Which HTTP methods and status codes should I know?")_  
<details><summary>Answer</summary>

A three-digit number (100–599) at the start of every response; the first digit is the class. 1xx informational (100 Continue, 101 Switching Protocols). 2xx success (200 OK, 201 Created, 204 No Content). 3xx redirection (301 Moved Permanently, 302 Found, 304 Not Modified). 4xx client error (400 Bad Request, 401 Unauthorized = not authenticated, 403 Forbidden, 404 Not Found, 405 Method Not Allowed, 409 Conflict, 429 Too Many Requests). 5xx server error (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout).

</details>

📖 [Lesson 31](../31-http/index.html#status)

**Q38.** ✅ What is the difference between GET and POST?  
_Source: Final Round AI (Q7: "What is the difference between a GET and a POST request?"); PapersAdda (Q6: "What is the difference between GET and POST?"); Javarevisited (Q3: "Explain the difference between GET and POST methods?")_  
<details><summary>Answer</summary>

GET reads data; its parameters go in the URL query string, so they are visible in the address bar, history, bookmarks and logs; it is limited by URL length limits; it is safe, idempotent and cacheable. POST sends data in the request body (any size or type: form, JSON, files) for the server to process, e.g. login or creating an order; it is neither safe nor idempotent and normally not cached. Neither is encrypted without HTTPS; use POST over HTTPS for passwords.

</details>

📖 [Lesson 31](../31-http/index.html#getpost)

**Q39.** ✅ What happens in a TLS handshake (simplified)? What does it achieve?  
_Source: underratedcoder (Q24: "What happens in a TLS handshake (simplified)?"); Masai School (Q28: "What does a TLS handshake achieve?"); Bosscoder Academy (Q27: "What is SSL/TLS handshake?")_  
<details><summary>Answer</summary>

After the TCP handshake: 1) ClientHello: supported TLS versions, cipher suites, a random value, a key share and the site name (SNI). 2) ServerHello: the chosen version and cipher suite and the server's key share; both sides now derive the same keys. 3) Encrypted from here (TLS 1.3): the server's certificate, CertificateVerify (a signature with its private key proving it owns the certificate) and Finished. 4) The client checks the certificate (name, dates, chain to a trusted CA) and sends Finished. Then all data is encrypted with symmetric session keys. It achieves: server authentication, agreement on algorithms and keys, and an encrypted, tamper-proof channel. TLS 1.3 needs 1 round trip; TLS 1.2 needed 2.

</details>

📖 [Lesson 32](../32-https-tls/index.html#handshake)

**Q40.** ✅ What is the difference between a cookie and a session?  
_Source: Masai School CN list (Q27: "What are cookies, and how are they different from sessions?"); KnowledgeHut web developer (Beginner Q8: "Explain cookies and sessions."); Internshala backend (Q10: "What is a session, and how is it different from a cookie?"); Unstop backend (Q16: "What is a session in web applications?"); roadmap.sh backend ("Describe how session management works in web applications"); GeeksforGeeks Node.js (Q61: "How to manage sessions in Node.js?"); dev.to interview story ("How much do you know about 'Sessions' 'Cookies' and 'Tokens'?")_  
<details><summary>Answer</summary>

A cookie is a small name=value (about 4 KB) that the server stores in the browser with Set-Cookie; the browser sends it back automatically in the Cookie header. A session is the user's data kept on the server (memory, database or Redis), found by a long random session ID; usually only that ID is put in a cookie. So: cookie = client side, small, readable by the user (and by JavaScript unless HttpOnly); session = server side, can hold more, not visible to the client, and logout simply deletes it on the server. They work together: the session ID travels in a cookie.

</details>

📖 [Lesson 33](../33-cookies-sessions-tokens/index.html#session)

**Q41.** ✅ What is JWT? Describe the steps of token-based (JWT) authentication in a web application.  
_Source: Accenture page, placementpreparation.io (Topic 6 Web Development Q5: "Describe the steps to implement user authentication using JSON Web Tokens (JWT) in a web application."); GeeksforGeeks backend (Q25: "What is Token-based Authentication? What is JWT?"); Unstop backend (Q18: "What is token-based authentication?" and Q34: "Explain how JWT (JSON Web Token) works."); Final Round AI JWT list (Q1: "What is JWT and how does it work?")_  
<details><summary>Answer</summary>

JWT = JSON Web Token (RFC 7519): a compact, URL-safe, signed string header.payload.signature that carries claims about the user. Steps: (1) the user logs in with username and password over HTTPS; (2) the server checks them and signs a JWT with claims like sub (user id), role and exp (expiry), using a secret (HS256) or private key (RS256); (3) the client stores it (ideally an HttpOnly, Secure, SameSite cookie, or memory) and sends it with each request, usually as "Authorization: Bearer "; (4) the server verifies the signature and exp on every request, with no session lookup, and reads the user from the claims; (5) when it expires, the client uses a refresh token to get a new one, or logs in again.

</details>

📖 [Lesson 33](../33-cookies-sessions-tokens/index.html#token)

**Q42.** ✅ What are SMTP, POP3 and IMAP? How are they different?  
_Source: Tecmint (Q13: "What are SMTP, POP3, and IMAP?"); computernetworkingnotes (Q15: "What is POP3, and how does it differ from IMAP and SMTP?"); PrepInsta (intermediate Q6: "What are common network protocols?", answer lists SMTP and POP3/IMAP)_  
<details><summary>Answer</summary>

All three are email protocols over TCP. SMTP (Simple Mail Transfer Protocol) SENDS mail: the app submits it to its own server on port 587 (or 465 with TLS), and servers relay it to each other on port 25. POP3 (Post Office Protocol v3, port 110) and IMAP (Internet Message Access Protocol, port 143) are used to READ mail from the mailbox. POP3 downloads the mail to one device and usually deletes it from the server; IMAP keeps it on the server and syncs read status, folders and deletions across devices. TLS ports: POP3S 995, IMAPS 993.

</details>

📖 [Lesson 34](../34-ftp-smtp-ssh/index.html#email)

**Q43.** ✅ What is REST? What is a REST API?  
_Source: placementpreparation.io REST API questions (Freshers Q1: "What is a REST API?"); Simplilearn REST (Q1: "What is a REST API?"); Internshala (Q1: "What is REST?"); roadmap.sh (Q1: "How do you define REST?"); Educative (Q1: "What is REST?"); Hackr.io (Q1: "What Is a REST API?"); Testbook (Q1: "What is a REST API?"); Indeed ("What's REST API?"); Guru99 web services (Q23: "What is REST?"); upGrad backend (Freshers Q2: "Explain the concept of RESTful APIs.")_  
<details><summary>Answer</summary>

REST (Representational State Transfer) is an architectural style for designing web APIs, described by Roy Fielding in his 2000 PhD dissertation (UC Irvine). It is not a protocol or a standard. A REST API exposes resources (users, orders, books) at URLs, lets clients act on them with standard HTTP methods (GET, POST, PUT, PATCH, DELETE), usually exchanges JSON, returns proper status codes, and is stateless: every request carries everything the server needs.

</details>

📖 [Lesson 35](../35-apis-rest-websockets/index.html#rest)


## H. Module 7: Security (Lessons 37–39)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q44.** ✅ What is the difference between symmetric and asymmetric encryption?  
_Source: Cognizant GenC page, placementpreparation.io (Topic 8: Advanced Technical Questions, Q1: "Explain the differences between symmetric and asymmetric encryption algorithms."); GeeksforGeeks Networking Interview Questions (Q58: "What are Symmetric and Asymmetric Encryption?"); Simplilearn Cyber Security (beginner: "What is the difference between symmetric and asymmetric encryption?"); Edureka Cybersecurity ("What is the difference between Symmetric and Asymmetric encryption?"); Guru99 Cyber Security (Q26: "Explain the difference between asymmetric and symmetric encryption."); PyNet Labs Cyber Security (Q2); tpointtech (Q10); Tutorialspoint Network Security ("How is symmetric and asymmetric encryption different?"); Final Round AI Cryptography (Q2) and Network Security (Q1)_  
<details><summary>Answer</summary>

Symmetric: one shared secret key encrypts and decrypts; very fast, so it is used for bulk data; problem: the key must reach the other side safely (key distribution), and n users need n(n−1)/2 keys; examples AES, ChaCha20 (old: DES, 3DES). Asymmetric: a key pair; anyone encrypts with the public key, only the private key decrypts; much slower, used for small data (keys, signatures); solves key sharing, n users need 2n keys, and enables digital signatures; examples RSA, ECC, Diffie-Hellman. Real systems (HTTPS) use both: asymmetric to agree the key and prove identity, symmetric for the data.

</details>

📖 [Lesson 37](../37-encryption-hashing/index.html#symvsasym)

**Q45.** ✅ How is hashing different from encryption? Where does encoding fit in?  
_Source: Edureka Cybersecurity ("How is Encryption different from Hashing?"); tpointtech (Q12: "What is the difference between Encryption and Hashing?"); The Forage ("How are hashing and encrypting different?"); Final Round AI Cryptography (Q5: "What is a hash function, and how is it different from encryption?"); CodeSignal interview lesson ("What is the difference between hashing and encryption?")_  
<details><summary>Answer</summary>

Encryption is two-way: it uses a key and can be reversed with the right key; purpose: confidentiality (AES, RSA). Hashing is one-way: no key, fixed-size output, cannot be reversed; purpose: integrity checks and password storage (SHA-256). Encoding (Base64) is two-way with no key: it only changes the format so data can be carried, and anyone can decode it, so it gives no security.

</details>

📖 [Lesson 37](../37-encryption-hashing/index.html#compare)

**Q46.** ✅ What are the common types of network / cyber attacks?  
_Source: PrepInsta (intermediate Q10: "What are some common security threats in networking?"); GeeksforGeeks cyber security (Q1: "What are the common Cyberattacks?"); Edureka cyber security (Q16: "What are some of the common Cyberattacks?"); Guru99 cyber security (Q43: "List out some of the common cyber-attack."); Simplilearn cyber security (Q11: "What are the common cyber threats today?")_  
<details><summary>Answer</summary>

Malware (virus, worm, trojan, ransomware, spyware); phishing and other social engineering; DoS / DDoS; man-in-the-middle and sniffing; spoofing (IP, ARP, DNS, email); password attacks (brute force, credential stuffing); web attacks (SQL injection, XSS, CSRF). A good answer adds what each one breaks (confidentiality, integrity or availability) and its main defence, as in the summary table.

</details>

📖 [Lesson 39](../39-network-attacks/index.html#summary)


## I. Module 8: Performance & Practical (Lessons 40–42)

_The rest of the Top 50, in course order. Each answer is the one taught in that lesson._

**Q47.** ✅ What is the difference between bandwidth, throughput and latency?  
_Source: Tecmint (Q17: "What's the Difference Between Bandwidth, Throughput, and Latency?"); Masai School (Q6: "What is bandwidth, latency and throughput?")_  
<details><summary>Answer</summary>

Bandwidth = the maximum capacity of the link (bits per second). Throughput = the data that actually gets through per second (bits per second), at most the bandwidth and usually lower because of the bottleneck link, congestion, overhead and retransmissions. Latency = the delay for data to arrive (milliseconds). Pipe picture: how wide the pipe is, how much water actually comes out each second, how long one drop takes. More bandwidth does not necessarily reduce latency.

</details>

📖 [Lesson 40](../40-bandwidth-latency/index.html#three)

**Q48.** ✅ How do load balancers work, and what are their benefits in a network?  
_Source: Cognizant GenC page, placementpreparation.io (Networking and Protocols Q6: "How do load balancers work, and what are their benefits in a network?"); roadmap.sh system design (Beginner: "What are load balancers, and why are they used?")_  
<details><summary>Answer</summary>

How: DNS points the site name to the load balancer; clients connect to it; for each request it picks one healthy backend server using its algorithm and forwards the request; it health-checks every server every few seconds and takes failed ones out of rotation, adding them back when they recover. Benefits: high availability and fault tolerance (one server failing does not take the site down), scalability (add or remove servers without users noticing), better performance (no server overloaded), easy maintenance (update servers one at a time), and optional TLS offload.

</details>

📖 [Lesson 41](../41-load-balancer-cdn-caching/index.html#lb)

**Q49.** ✅ What is a CDN, and what is the benefit of using one?  
_Source: h5bp Front-end Developer Interview Questions (Network: "What is a CDN and what is the benefit of using one?"); Internshala system design (Basic Q8: "What is a CDN, and how does it help in system design?"); roadmap.sh system design (Beginner: "Explain CDN (Content Delivery Network) and when to use it.")_  
<details><summary>Answer</summary>

A CDN (content delivery network) is "a geographically distributed group of servers that speeds up the delivery of web content by caching it closer to users" (Cloudflare). Benefits: lower latency (files come from a nearby edge), less load and bandwidth on the origin (it serves only misses), better availability under heavy traffic, and help against DDoS floods. Use it for static content such as images, CSS, JavaScript, fonts and videos, especially for users spread over many regions.

</details>

📖 [Lesson 41](../41-load-balancer-cdn-caching/index.html#cdn)

**Q50.** ✅ A computer (or server) cannot reach the internet. Walk me through your troubleshooting, with the commands.  
_Source: Tecmint (Q20: "A Server Can't Reach the Internet. Walk me Through your Troubleshooting."); computernetworkingnotes fresher list (Q46: "A user cannot access the internet. How would you troubleshoot the issue?"); computernetworkingnotes basic list (Q46: "A user's computer has no network connectivity. How would you troubleshoot it?"); computernetworkingnotes Top-100 (Q97: "How would you troubleshoot a computer that cannot access the network?"); PrepInsta (intermediate Q13: "What are some common troubleshooting steps for networking issues?"); mindmajix (Q8: "What are the steps for the network troubleshooting procedure?")_  
<details><summary>Answer</summary>

Near to far, stopping at the first failure. 1) Link: is Wi-Fi connected / cable in (ip link show on Linux)? 2) ipconfig or ip a: a valid IP, not 169.254.x.x (DHCP failed), and a default gateway (ip route). 3) ping the gateway: tests the local link. 4) ping 8.8.8.8: tests routing to the internet without DNS; if the gateway works but this fails, tracert/traceroute (or mtr) shows the last hop that answers. 5) nslookup or dig google.com: tests DNS. 6) For a specific service: test its port (Test-NetConnection -Port, nc -zv) and on the server check it is listening (ss -tulpn), plus firewall rules. Change one thing at a time.

</details>

📖 [Lesson 42](../42-network-commands/index.html#playbook)


## J. Rapid-fire MCQs (one fact per key lesson)

_Placement tests and bank IT-officer papers ask facts like these. Aim for 15 out of 15._

**Q51.** 📝 How many layers does the OSI model have?  
(a) 4 · (b) 5 · (c) 7 · (d) 8  
<details><summary>Answer</summary>

**(c) 7.** Seven.

</details>

📖 [Lesson 6](../06-osi-model/index.html#what)

**Q52.** 📝 Which is NOT a TCP/IP layer?  
(a) Application · (b) Transport · (c) Presentation · (d) Internet  
<details><summary>Answer</summary>

**(c) Presentation.** Presentation is OSI only.

</details>

📖 [Lesson 7](../07-tcp-ip-model/index.html#what)

**Q53.** 📝 130.45.2.1 belongs to which class?  
(a) A · (b) B · (c) C · (d) E  
<details><summary>Answer</summary>

**(b) B.** 130 is between 128 and 191.

</details>

📖 [Lesson 10](../10-ipv4-classes-public-private/index.html#identify)

**Q54.** 📝 How many usable hosts does a /28 subnet have?  
(a) 14 · (b) 16 · (c) 30 · (d) 6  
<details><summary>Answer</summary>

**(a) 14.** 2^4 − 2 = 14.

</details>

📖 [Lesson 11](../11-subnetting-cidr/index.html#cheat)

**Q55.** 📝 How many bits are in an IPv6 address?  
(a) 32 · (b) 64 · (c) 128 · (d) 256  
<details><summary>Answer</summary>

**(c) 128.** 128 bits.

</details>

📖 [Lesson 12](../12-ipv6/index.html#format)

**Q56.** 📝 ARP is used to find:  
(a) IP address from a domain name · (b) MAC address from an IP address · (c) IP address from a MAC address · (d) Port number of a service  
<details><summary>Answer</summary>

**(b) MAC address from an IP address.** Domain → IP is DNS; MAC → IP was RARP.

</details>

📖 [Lesson 13](../13-mac-address-arp/index.html#arp)

**Q57.** 📝 The highest possible port number is:  
(a) 1023 · (b) 49151 · (c) 65535 · (d) 65536  
<details><summary>Answer</summary>

**(c) 65535.** 16 bits: 0 to 2^16 − 1 = 65535.

</details>

📖 [Lesson 15](../15-ports-sockets/index.html#recap)

**Q58.** 📝 Which device forwards packets using IP addresses?  
(a) Hub · (b) Bridge · (c) Switch · (d) Router  
<details><summary>Answer</summary>

**(d) Router.** A router is a layer 3 device and uses IP addresses.

</details>

📖 [Lesson 16](../16-networking-devices/index.html#router)

**Q59.** ✅ Which protocol is used by ping to test connectivity between network hosts?  
(a) ARP · (b) DHCP · (c) TCP · (d) ICMP  
_Source: Cisco NetAcad ICMP quiz on itexamanswers (Q6: "Which protocol is used by ping to test connectivity between network hosts?")_  
<details><summary>Answer</summary>

**(d) ICMP.** ping sends ICMP echo requests.

</details>

📖 [Lesson 24](../24-icmp-ping-traceroute/index.html#ping)

**Q60.** ✅ Which of the following is NOT a field in the UDP header?  
(a) Checksum · (b) Sequence number · (c) Source port · (d) Length  
_Source: Testbook UDP MCQs ("Which of the following is NOT a field in the UDP header?")_  
<details><summary>Answer</summary>

**(b) Sequence number.** UDP has only source port, destination port, length and checksum. No sequence number, so no ordering.

</details>

📖 [Lesson 27](../27-udp-tcp-vs-udp/index.html#header)

**Q61.** ✅ Which of the following protocols is responsible for translation between host names and IP addresses?  
(a) DNS · (b) FTP · (c) RARP · (d) ARP  
_Source: Testbook DNS MCQs (Q3: "Which of the following protocols is responsible for translation between host names and IP addresses?")_  
<details><summary>Answer</summary>

**(a) DNS.** DNS maps names to IP addresses. ARP maps an IP address to a MAC address (Lesson 13); RARP did the reverse (MAC → IP); FTP transfers files.

</details>

📖 [Lesson 29](../29-dns/index.html#why)

**Q62.** ✅ Which network protocol allows hosts to dynamically get a unique IP number on each bootup?  
(a) DHCP · (b) BOOTP · (c) RARP · (d) ARP  
_Source: ISRO Scientist CS 2016 (Q30), as published on Testbook and EduRev_  
<details><summary>Answer</summary>

**(a) DHCP.** DHCP. ARP maps IP to MAC; RARP maps MAC to IP (obsolete); BOOTP is DHCP's older predecessor without dynamic, leased allocation.

</details>

📖 [Lesson 30](../30-dhcp/index.html#what)

**Q63.** 📝 What is the default port of HTTP?  
(a) 25 · (b) 80 · (c) 443 · (d) 21  
<details><summary>Answer</summary>

**(b) 80.** 80. HTTPS uses 443, SMTP 25, FTP control 21. (Testbook HTTP MCQ.)

</details>

📖 [Lesson 31](../31-http/index.html#what)

**Q64.** ✅ What is the port number for FTP data?  
(a) 21 · (b) 20 · (c) 22 · (d) 25  
_Source: Testbook FTP MCQs ("What is the port number for (File Transfer Protocol – Data) FTP?")_  
<details><summary>Answer</summary>

**(b) 20.** 20 is the server's data port (active mode); 21 is control, 22 SSH, 25 SMTP.

</details>

📖 [Lesson 34](../34-ftp-smtp-ssh/index.html#ftp)

**Q65.** 🎯 In which of the following cases is a user persuaded to reveal personal data by hackers / cyber criminals?  
(a) Eavesdropping attack · (b) SQL injection attack · (c) Phishing · (d) Website defacement  
_Source: ISRO CSE 2025, Question 39 (seen on GATE Overflow)_  
<details><summary>Answer</summary>

**(c) Phishing.** Phishing tricks the user into giving the data. Eavesdropping listens without the user's help; SQL injection attacks the database; defacement changes a website's pages.

</details>

📖 [Lesson 39](../39-network-attacks/index.html#phishing)


## K. Myth or fact? (common mistakes)

_Each statement is a mistake freshers often make in interviews. Know why it is wrong._

**Q66.** ✨ A network and the Internet are the same thing.  
<details><summary>Answer</summary>

**False.** False. The Internet is one global network of networks; a network can be small and private.

</details>

📖 [Lesson 1](../01-introduction-to-computer-networks/index.html#internet)

**Q67.** ✨ The web browser (Chrome) itself is the Application layer.  
<details><summary>Answer</summary>

**False.** False. Layer 7 is the protocols the browser uses (HTTP, DNS).

</details>

📖 [Lesson 6](../06-osi-model/index.html#upper)

**Q68.** ✨ A MAC address is 32 bits long.  
<details><summary>Answer</summary>

**False.** False. 48 bits (IPv4 addresses are 32 bits).

</details>

📖 [Lesson 13](../13-mac-address-arp/index.html#mac)

**Q69.** ✨ A port and a socket are the same thing.  
<details><summary>Answer</summary>

**False.** False. A socket is IP + port (+ protocol), an actual endpoint.

</details>

📖 [Lesson 15](../15-ports-sockets/index.html#differences)

**Q70.** ✨ A normal (layer 2) switch forwards frames using IP addresses.  
<details><summary>Answer</summary>

**False.** False. It uses MAC addresses. Only a layer 3 switch also uses IP.

</details>

📖 [Lesson 16](../16-networking-devices/index.html#switch)

**Q71.** ✨ In the 3-way handshake, the server sends the first SYN.  
<details><summary>Answer</summary>

**False.** False. The client (active opener) sends the first SYN; the server is listening.

</details>

📖 [Lesson 26](../26-tcp-handshake/index.html#handshake)

**Q72.** ✨ UDP has no error checking at all.  
<details><summary>Answer</summary>

**False.** False. It has a checksum for error detection; it simply discards bad datagrams instead of resending.

</details>

📖 [Lesson 27](../27-udp-tcp-vs-udp/index.html#header)

**Q73.** ✨ DNS uses only UDP.  
<details><summary>Answer</summary>

**False.** False. Mostly UDP, but TCP is used for large (truncated) responses and zone transfers, and TCP support is required (RFC 7766). Both on port 53.

</details>

📖 [Lesson 29](../29-dns/index.html#transport)

**Q74.** ✨ HTTPS is a completely different protocol from HTTP.  
<details><summary>Answer</summary>

**False.** False. It is the same HTTP carried inside TLS.

</details>

📖 [Lesson 32](../32-https-tls/index.html#what)

**Q75.** ✨ Base64 is a form of encryption.  
<details><summary>Answer</summary>

**False.** False. It is encoding: no key, anyone can decode it (RFC 4648: no "computational confidentiality").

</details>

📖 [Lesson 37](../37-encryption-hashing/index.html#compare)

