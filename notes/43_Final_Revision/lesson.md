# Lesson 43: Final Revision, Top CN Interview Q&A 🔴 MUST LEARN

> ▶️ Animated version with voice: https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/43-final-revision/ · 📋 Mock-interview bank (75): https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/43-final-revision/questions.html

## 0. In one line
The **50 questions that matter most** across the whole course, with the answer to say out loud, plus the cheat sheets (ports, numbers, "X vs Y", commands, formulas) for the night before.

> **How this was built (honest):** the 42 lesson banks hold 2,645 questions; 618 were found on an opened page (✅ with source); 54 of those are tied to a named company by that page. The **Big 10** = questions asked on the most company-specific prep pages (third-party sites, not the companies). The **other 40** = per module, the questions seen on the most lists plus the expected basics. **Every answer is copied from the lesson that teaches it**: no new facts.

---

## 1. What is it?
A revision lesson. It teaches no new topic; it tells you **what to revise first** and **how to say it**.

## 2. Why do we need it?
After 42 lessons the problem is not knowledge but **recall under pressure**. Interviews test whether you can *say* a clear answer in 30 seconds, not whether you once read it.

## 3. How does it work? (the answer pattern)
```
 Define ──► Why ──► How ──► Example ──► STOP (let them ask the follow-up)
 1 line     problem  2–3 steps  something real     ~30 seconds in total
```
Example, "What is DNS?": *Define*: an application-layer protocol that turns names into IP addresses. *Why*: people remember names, computers route by IP. *How*: cache → root → .com → the domain's name server. *Example*: opening google.com, DNS runs first, on UDP port 53. *Stop.*

## 4. Real-world example: the capstone story
"What happens when you type a URL?" touches almost every module: parse URL (port 443) → DNS (L29) → ARP + gateway + NAT (L13, L14, L22) → TCP handshake (L26) → TLS (L32) → HTTP GET (L31) → CDN / load balancer / app server (L41) → 200 OK → render (L36). Learn the 60-second answer in Lesson 36, section 12.

## 5. Practical relevance
The same picture (five layers, three addresses, TCP vs UDP) is what you use at work to debug "the site is down": go near to far with ipconfig → ping gateway → ping 8.8.8.8 → nslookup → port test → curl (Lesson 42).

## 6. Important differences (cheat sheet)
| Pair | One-line difference |
|---|---|
| OSI vs TCP/IP | 7-layer reference model (ISO) vs the 4-layer model the internet runs |
| TCP vs UDP | connection, reliable, ordered vs no connection, best effort, 8-byte header |
| IPv4 vs IPv6 | 32-bit dotted decimal vs 128-bit hex; IPv6 fixed 40-byte header, no broadcast |
| MAC vs IP | 48-bit, one local link (L2) vs logical, end to end (L3) |
| Public vs private IP | unique on the internet vs 10/8, 172.16/12, 192.168/16 behind NAT |
| Hub vs switch vs router | L1 repeat to all · L2 by MAC · L3 by IP between networks |
| Flow vs congestion control | protects the receiver (rwnd) vs the network (cwnd); send min(rwnd, cwnd) |
| HTTP vs HTTPS | HTTPS = HTTP inside TLS; 80 vs 443 |
| GET vs POST | read, data in URL, safe/idempotent vs send data in body, not idempotent |
| Cookie vs session vs JWT | data in the browser vs data on the server (browser keeps the ID) vs signed token |
| POP3 vs IMAP | download to one device (110) vs keep on the server and sync (143) |
| Symmetric vs asymmetric | one shared key, fast vs key pair, slow; HTTPS uses both |
| Hashing vs encryption vs encoding | one-way vs reversible with a key vs reversible by anyone (Base64) |
| Forward vs reverse proxy | acts for clients vs acts for servers |
| Bandwidth vs throughput vs latency | capacity vs what you actually get vs delay |

**Ports:** 20/21 FTP · 22 SSH · 23 Telnet · 25 SMTP (587 submission) · 53 DNS · 67/68 DHCP · 80 HTTP · 110 POP3 · 143 IMAP · 179 BGP · 443 HTTPS · 993/995 IMAPS/POP3S · 3306 MySQL.
**Numbers:** IPv4 32 bits · IPv6 128 · MAC 48 (OUI 24) · port 16 bits (0–65535) · hosts 2^h − 2 · IPv4/TCP header 20–60 B, UDP 8 B, IPv6 40 B · Ethernet MTU 1500 B · RIP max 15 hops.

## 7. Interview preparation
### The Big 10 (with the answer to say)
**1. What is the difference between TCP and UDP?** (Lesson 27)
> Both are transport layer protocols. TCP: connection-oriented (3-way handshake), reliable (acknowledgements, retransmission), delivers in order (sequence numbers), has flow and congestion control, header 20–60 bytes, slower; used for web, email, file transfer, payments. UDP: connectionless, no acknowledgements, no retransmission, no ordering, no flow/congestion control, header 8 bytes, faster with lower delay, supports broadcast/multicast; used for DNS, DHCP, live voice/video, online games.

**2. What is DNS? Why do we need it?** (Lesson 29)
> DNS (Domain Name System) is the Internet's distributed, hierarchical naming system that translates human-readable domain names like example.com into the IP addresses computers use to connect (and also stores other data such as mail servers). We need it because people remember names, not numbers, and because a server's IP can change while its name stays the same. It is an application-layer protocol that uses port 53. Often called "the phonebook of the Internet", but it is not one central book: the data is spread over many servers arranged as a tree, and answers are cached.

**3. What are the main functions of a firewall? How does it work and protect a network?** (Lesson 38)
> Functions: 1) filter traffic in both directions (ingress and egress) by rules on IP addresses, protocols and ports; 2) default deny: block everything not explicitly allowed, so only needed services are reachable; 3) track connections (stateful), so replies to inside requests get in but unsolicited packets do not; 4) separate zones (Internet, DMZ, internal LAN); 5) log and alert; 6) in advanced firewalls: inspect application content, block apps, prevent intrusions, and terminate VPNs. How it works: each packet is compared with the rules from the top; the first matching rule decides allow or deny; if nothing matches, the default (deny) applies.

**4. What is the OSI model? Explain its layers.** (Lesson 6)
> Open Systems Interconnection: a 7-layer reference model by ISO that describes how data moves between applications over a network. Bottom to top: Physical, Data Link, Network, Transport, Session, Presentation, Application. Each layer has one job and talks to the same layer on the other side.

**5. What is the difference between HTTP and HTTPS?** (Lesson 32)
> HTTP sends requests and responses as plain text over TCP port 80: anyone on the path can read or change them, and the server's identity is not checked. HTTPS is the same HTTP sent inside a TLS connection, on TCP port 443 by default. TLS adds confidentiality (encryption), integrity (tampering is detected) and authentication (the server shows a certificate signed by a trusted CA). Cost: a TLS handshake at the start (1 round trip in TLS 1.3, 2 in TLS 1.2). URLs start with https://; browsers mark HTTP pages "Not secure".

**6. What happens when you type a URL (for example www.google.com) in the browser and press Enter?** (Lesson 36)
> 1) The browser parses the URL (scheme https → port 443, host www.google.com, path /) and checks its HSTS list. 2) It checks caches for the IP address (browser DNS cache, OS cache, hosts file). 3) On a miss it asks a DNS resolver (UDP 53), which finds the IP via root → .com → Google's authoritative servers. 4) The packet leaves via the default gateway: ARP gives the router's MAC, and the home router does NAT. 5) TCP 3-way handshake to port 443 (or QUIC for HTTP/3). 6) TLS handshake: certificate checked, keys agreed. 7) HTTP request: GET / with Host, cookies, headers. 8) Routers forward it hop by hop, maybe to a nearby CDN edge. 9) Server side: load balancer → app server → cache/database. 10) HTTP response with a status code (200 OK) and HTML. 11) The browser builds the DOM and CSSOM, runs JS, fetches CSS/JS/images, then layout and paint. 12) The connection is kept alive for more requests and closed later (FIN/ACK).

**7. What is the difference between IPv4 and IPv6?** (Lesson 12)
> IPv4: 32-bit addresses (~4.3 billion), dotted decimal, 20–60 byte header with checksum, routers can fragment, has broadcast, DHCP or manual setup, ARP, NAT widely needed. IPv6: 128-bit addresses, 8 hex groups with colons, fixed 40-byte header without checksum, only the source fragments, no broadcast (multicast + anycast), SLAAC/DHCPv6, Neighbor Discovery instead of ARP, no NAT needed for address shortage.

**8. How does a VPN work, and what are its benefits?** (Lesson 38)
> Working: encrypted tunnel between a VPN client (or gateway) and a VPN gateway; packets are encrypted and encapsulated, then decrypted at the other end. Benefits: secure remote access to private company resources; confidentiality and integrity on untrusted networks (public Wi-Fi); connecting offices over the Internet instead of private leased lines; per-user access control; websites see the VPN server's IP rather than yours. Limits worth saying: the VPN provider can see your traffic, it is not anonymity, it adds overhead, and you still need HTTPS.

**9. What is the difference between the OSI model and the TCP/IP model?** (Lesson 7)
> OSI: 7 layers, by ISO, a reference/theoretical model, designed model-first. TCP/IP: 4 layers, developed for the US DoD's ARPANET, the practical model the Internet runs on, protocols-first. TCP/IP merges Application + Presentation + Session into Application, and Data Link + Physical into Network Access; OSI's Network layer is called Internet.

**10. What are IP classes, and how can you identify the class of a given IP address?** (Lesson 10)
> Classful addressing splits IPv4 into 5 classes by the first octet: A 1–126, B 128–191, C 192–223, D 224–239 (multicast), E 240–255 (reserved). In binary the first octet starts with 0, 10, 110, 1110, 1111. 127 is loopback, not a normal Class A host.

### The other 40, by module
**Module 1: Foundations (Lessons 1–8)**
- What is a computer network? (L1)
- What is the difference between LAN, MAN and WAN? (L2)
- What is the difference between client-server and peer-to-peer networks? (L3)
- What is network topology? (L4)
- What is a network protocol? (L5)
- What is data encapsulation (in networking)? (L8)

**Module 2: Addressing (Lessons 9–15)**
- What is an IP address? (L9)
- What is the difference between public and private IP addresses? (L10)
- Explain the concept of subnetting and its use in networking. (L11)
- What is the difference between an IP address and a MAC address? (L13)
- What is ARP? How does it work? (L13)
- What is NAT (Network Address Translation), and why is it important? (L14)
- What is a port, and what is a socket? (L15)

**Module 3: Devices, Physical & Data Link (Lessons 16–21)**
- What is the difference between a hub, a switch and a router? (L16)
- What is the difference between circuit switching and packet switching? (L18)
- What are the responsibilities of the Data Link Layer? (Infosys, as listed by PrepInsta) (L19)
- What is the difference between CSMA/CD and CSMA/CA? (L21)

**Module 4: Network Layer, Routing (Lessons 22–24)**
- What is a default gateway? How is it related to the default route? (L22)
- What is ICMP? What is it used for? (L24)

**Module 5: Transport Layer (Lessons 25–28)**
- What are the functions (responsibilities) of the transport layer? (L25)
- Explain the TCP three-way handshake. What is its purpose? (L26)
- TCP or UDP: where is each used, and when would you pick each? (L27)
- What is the difference between flow control and congestion control? (L28)

**Module 6: Application Layer & Web (Lessons 29–36)**
- How does DNS resolve a domain name? Walk me through a DNS lookup. (L29)
- How does DHCP work? Explain the DORA process. (L30)
- What are the HTTP request methods? Explain each. (L31)
- What are HTTP status codes? Explain the classes and the important codes. (L31)
- What is the difference between GET and POST? (L31)
- What happens in a TLS handshake (simplified)? What does it achieve? (L32)
- What is the difference between a cookie and a session? (L33)
- What is JWT? Describe the steps of token-based (JWT) authentication in a web application. (L33)
- What are SMTP, POP3 and IMAP? How are they different? (L34)
- What is REST? What is a REST API? (L35)

**Module 7: Security (Lessons 37–39)**
- What is the difference between symmetric and asymmetric encryption? (L37)
- How is hashing different from encryption? Where does encoding fit in? (L37)
- What are the common types of network / cyber attacks? (L39)

**Module 8: Performance & Practical (Lessons 40–42)**
- What is the difference between bandwidth, throughput and latency? (L40)
- How do load balancers work, and what are their benefits in a network? (L41)
- What is a CDN, and what is the benefit of using one? (L41)
- A computer (or server) cannot reach the internet. Walk me through your troubleshooting, with the commands. (L42)

### Common mistakes
- Internet = network ✗ (it is a network of networks) · Chrome = application layer ✗ (its protocols are) · a switch uses IP ✗ (MAC) · MAC is 32 bits ✗ (48) · port = socket ✗ (socket = IP + port) · server sends the first SYN ✗ (client) · UDP has no error check ✗ (it has a checksum) · DNS only UDP ✗ (TCP for big replies) · HTTPS is a new protocol ✗ (HTTP in TLS) · Base64 is encryption ✗ (encoding).

## 8. GATE / Govt exam corner 🎯
T_t = L/B · T_p = d/v · stop-and-wait efficiency 1/(1+2a), a = T_p/T_t · sliding window N/(1+2a) · Go-Back-N W ≤ 2^k − 1, Selective Repeat W ≤ 2^(k−1) · BDP = bandwidth × RTT · hosts 2^h − 2 · TCP window min(rwnd, cwnd). Worked examples: Lessons 11, 20, 28, 40.

## 9. Watch it visually
- Practical Networking, Packet Traveling series: https://www.practicalnetworking.net/series/packet-traveling/ (one packet through switches and routers, ARP/MAC/IP per hop).
- Kurose & Ross interactive animations: https://gaia.cs.umass.edu/kurose_ross/animations.php (delays, windows, TCP).
- Cloudflare, TLS handshake: https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/
- YouTube **search link** (not one checked video): https://www.youtube.com/results?search_query=computer+networks+interview+questions+for+freshers+revision

## 10. Quick revision (night before)
1. Say the Big 10 out loud, ~30 s each.
2. Say the "type a URL" story in 60 s.
3. Fill the ports table from memory.
4. Give 3 contrasts for each "X vs Y" pair.
5. Pattern: define → why → how → example → stop.

## 11. Practice
See [practice.md](practice.md). Then take the 75-question mock interview: https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/43-final-revision/questions.html
