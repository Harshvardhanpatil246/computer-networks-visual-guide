<!-- Folder: Lesson 38 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. A firewall checks every packet against its rules: first match wins, default deny | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#firewall) |
| 2. Stateless packet filter vs stateful firewall vs application-layer firewall | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#types) |
| 3. A DMZ: public servers in their own zone, the internal LAN stays closed | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#dmz) |
| 4. How a VPN works: an encrypted tunnel from a café to the office (and what others can see) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#vpn) |
| 5. Site-to-site VPN with IPsec: tunnel mode vs transport mode | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#tunnelmode) |
| 6. Forward proxy: acts for the clients (filter, cache, one exit) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#forward) |
| 7. Reverse proxy: acts for the servers (TLS termination, load balancing, cache, WAF) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#reverse) |
| 📋 **Question bank: 64 questions** (interview, scenarios, GATE/Govt MCQs, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/38-firewall-vpn-proxy/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 38: Firewall, VPN, Proxy (forward and reverse) 🔴 MUST LEARN

## 0. In one line
A **firewall** **allows or blocks** traffic using rules. A **VPN** carries your traffic through an **encrypted tunnel** across an untrusted network such as the Internet. A **proxy** is a middleman that makes requests **for someone else**: a **forward proxy** acts for **clients** (a company or school web proxy), a **reverse proxy** acts for **servers** (Nginx in front of app servers).

> Recap: Lesson 8 showed a VPN tunnel as "a packet inside a packet" (IPsec tunnel mode). Lesson 14 said **NAT is not a firewall**. Lesson 15 showed that firewalls and cloud **security groups** open or close **ports**. Lesson 16 previewed the firewall and the proxy as devices. Lesson 24 showed firewalls **dropping ICMP**, so ping can fail while a website works. Lesson 37 explained encryption, which VPNs use. This lesson puts the three security "middle boxes" together. It is part of **Module 7 · Security**.

> 📌 **Asked as (pages we opened, Dec 2026):** "What are the main functions of a firewall in network security?" and "How does a VPN (Virtual Private Network) work, and what are its benefits?" (placementpreparation.io: **Cognizant GenC** and **Accenture** pages) · "What is a firewall and how does it protect a network?" (**IBM** page) · "What is a firewall and how does it work?" (**Tech Mahindra** page) · "What is a Firewall?" (PrepInsta, **Infosys** FAQ Q2) · "What do you mean by tunnel mode?" (**Deloitte** page) · "What is a reverse proxy vs forward proxy?" (underratedcoder Q25) · "What is a DMZ?" (GUVI Q29). These are third-party prep sites, not the companies. **TCS, Wipro, Capgemini and HCL** pages we opened had **no** firewall/VPN/proxy question.

---

## 1. What is it? 🔴

Three different jobs. Keep them apart from the start:

| Tool | One-line job | Everyday picture |
|---|---|---|
| **Firewall** | Checks every packet against **rules** and **allows or blocks** it | A security guard at the gate with a list: "staff only, visitors to reception" |
| **VPN** (Virtual Private Network) | Builds an **encrypted tunnel** over the Internet so far-away devices or offices act as if on one private network | A sealed, locked courier bag inside the public post |
| **Proxy** | A **middleman** that sends requests on your behalf (forward) or receives requests for the servers behind it (reverse) | A receptionist: makes calls for staff (forward), or takes all calls for the bosses (reverse) |

### 1.1 Firewall 🔴
- **Firewall** = "A device or program that controls the flow of network traffic between networks or hosts that employ differing security postures" (NIST SP 800-41 Rev. 1). In plain words: it sits between a **trusted** side (your network or computer) and an **untrusted** side (usually the Internet) and decides, packet by packet, **allow or block**.
- **Rule** = one line of the firewall's list: "allow TCP port 443 from anyone", "deny everything else". The whole list is the **ruleset**.
- A basic firewall decides using fields in the **headers** (Lesson 8): source IP, destination IP, protocol (TCP, UDP, ICMP), source and destination **port** (Lesson 15), and the **direction** (inbound or outbound) (NIST SP 800-41, 2.1.1).
- **Ingress filtering** = checking incoming traffic. **Egress filtering** = checking outgoing traffic. Firewalls can do both.

### 1.2 VPN 🔴
- **VPN = Virtual Private Network.** "Private network" because only your devices can use it; "virtual" because it is built **on top of** the shared Internet, not on your own cables.
- NIST: VPNs "use additional protocols to encrypt traffic and provide user authentication and integrity checking", and are "most often used to provide secure network communications across untrusted networks" (SP 800-41, 2.1.6).
- **Tunnel** = carrying one packet **inside** another (encapsulation, Lesson 8). A VPN tunnel is encrypted, so the outside packet hides what is inside.

### 1.3 Proxy 🔴
- **Proxy server** = an intermediary between clients and servers. GUVI: a proxy "acts as an intermediary between clients requesting resources and servers providing them."
- **Forward proxy** = acts for **clients**. HTTP's standard (RFC 9110): a proxy is "chosen by the client, usually via local configuration rules", and proxies "are often used to group an organization's HTTP requests through a common intermediary for the sake of security services ... or shared caching."
- **Reverse proxy** = acts for **servers**. RFC 9110 calls it a "gateway (a.k.a. reverse proxy)": it "acts as an origin server" for the client "but translates received requests and forwards them inbound to another server or servers."

---

## 2. Why do we need them? 🔴
- **Firewall:** a server on the Internet receives packets from **anyone**. Without a filter, every open port (database, admin panel, file sharing) is reachable by attackers. The firewall lets in only what the service needs.
- **VPN:** an employee in a café needs the company's private servers. Those servers are not on the public Internet (private addresses, Lesson 10), and the café Wi-Fi is untrusted. Two offices in different cities want one private network without paying for their own long cable. The VPN solves both: **reach** a private network, **securely**, over the Internet.
- **Proxy:** a company wants one controlled exit to the web (block some sites, log, cache popular pages). A website wants one controlled entrance (hide its many app servers, handle HTTPS in one place, spread load). Proxies give that **single middle point**.

---

## 3. How does it work?

### 3.1 How a firewall checks traffic: rules, first match, default deny 🔴

```
 Internet ──► [ FIREWALL ] ──► Web server 10.0.0.5
               Ruleset (checked top to bottom, first match wins)
               1. ALLOW  TCP  any            → 10.0.0.5 port 443   (HTTPS)
               2. ALLOW  TCP  203.0.113.10   → 10.0.0.5 port 22    (SSH, admin's IP only)
               3. DENY   any  any            → any                 (default deny)

 TCP to 443 from 198.51.100.7  → rule 1 matches  → ALLOWED
 TCP to 22  from 198.51.100.7  → not rule 1, not rule 2 (wrong source) → rule 3 → BLOCKED
 TCP to 3306 (MySQL) from anyone → no allow rule → rule 3 → BLOCKED
```
(203.0.113.x and 198.51.100.x are documentation addresses.)

- **Order matters.** NIST: "many firewalls check traffic against rules in a sequential manner until a match is found" (SP 800-41 Rev. 1). So a broad "allow" placed above a "deny" wins.
- **Default deny** (deny by default) = "block all inbound and outbound traffic that has not been expressly permitted by firewall policy" (NIST glossary). NIST calls it "a more secure approach than permitting all traffic that is not explicitly forbidden". The same idea is called an **allow list / whitelist** (IBPS SO 2024 asked for this term).
- **Drop vs reject** 🟢: a firewall can **drop** silently (the sender waits and gets "connection timed out", as in Lessons 24 and 26) or **reject** by sending back an error, which ends the wait. Linux iptables: REJECT "is used to send back an error packet in response to the matched packet: otherwise it is equivalent to DROP" (the default error is ICMP port unreachable; a TCP reset is an option).

### 3.2 Types of firewalls 🔴 (asked as "What are the types of firewall?")

**(a) Packet-filtering firewall (stateless)** 🔴
- Looks at **each packet on its own**, using header fields only (IPs, protocol, ports, direction). No memory.
- NIST: "also known as stateless inspection firewalls, do not keep track of the state of each flow of traffic"; "packet filters are not concerned about the content of packets"; the most common example "is a network router that employs access control lists" (ACLs).
- Fast and simple, but weak: to let **replies** come back in, the admin must open wide rules ("allow inbound TCP from source port 443 to ports 1024 to 65535"), which an attacker can abuse with crafted packets.

**(b) Stateful inspection firewall** 🔴 (also called **dynamic packet filtering**)
- **Remembers connections** in a **state table**: source IP, destination IP, ports, and connection state (NIST SP 800-41, 2.1.2).
- When you open a website, the outgoing request is checked against the rules and an entry is added. The **reply** matches that entry, so it is allowed. A packet that **claims** to be part of a connection but has **no matching entry** is blocked.
- NIST: if "an attacker could generate a packet with a header indicating it is part of an established connection ... If the firewall uses stateful inspection, it will first verify that the packet is part of an established connection listed in the state table."
- For UDP (no connection), it tracks addresses and ports: "a DNS response from an external source would be permitted to pass only if the firewall had previously seen a corresponding DNS query" (NIST). Entries time out.
- Most firewalls today are stateful. underratedcoder: "A stateful firewall remembers the connection, so a reply to an outbound request is allowed."

**(c) Application-layer firewall / proxy firewall** 🟡
- Looks **inside the data** (layer 7). NIST: an application firewall can find out "if an email message contains a type of attachment that the organization does not permit (such as an executable file), or if instant messaging (IM) is being used over port 80", or block the FTP "put" command.
- A **proxy firewall** (NIST: "application-proxy gateway") stands in the middle: "Each successful connection attempt actually results in the creation of two separate connections--one between the client and the proxy server, and another between the proxy server and the true destination." Internal IPs stay hidden. Some can decrypt TLS, inspect and re-encrypt. Cost: slower, and each protocol needs its own proxy agent.

**(d) Next-generation firewall (NGFW)** 🟡
- A stateful firewall **plus** deeper inspection. Fortinet: NGFWs "identify specific apps and user activities regardless of port or protocol", have an "integrated intrusion prevention system (IPS)", deep packet inspection, and "can decrypt and inspect HTTPS". GUVI: "Next-generation firewalls include deep packet inspection, intrusion detection, and malware defense."
- **IPS** (intrusion prevention system) = a tool that spots attacks in traffic and blocks them. (Attacks themselves: Lesson 39.)

**(e) Web application firewall (WAF)** 🟡
- OWASP: "A web application firewall (WAF) is an application firewall for HTTP applications." Its rules "cover common attacks such as Cross-site Scripting (XSS) and SQL Injection."
- Placed **in front of a website** (often on the reverse proxy). OWASP: "While proxies generally protect clients, WAFs protect servers." NIST: WAFs "reside in front of the web server".

| Type | Looks at | Memory of connections? | Example use |
|---|---|---|---|
| Packet filter (stateless) | Headers: IP, protocol, port | No | Router ACL |
| Stateful | Headers + **state table** | **Yes** | Windows Firewall, AWS security group, home router |
| Application / proxy firewall | **Content** (layer 7) | Yes | Block .exe attachments, FTP put |
| NGFW | Content, apps, users + IPS | Yes | Company edge firewall |
| WAF | HTTP requests to one website | Yes | Block SQL injection on a login form |

### 3.3 Where firewalls run: network, host, cloud, DMZ 🟡

- **Network firewall** = a device at the edge between two networks (office ↔ Internet). Protects many machines at once.
- **Host-based firewall** = software **on one computer**. NIST: host-based firewalls "are software-based, residing on the hosts they are protecting". Example: **Windows Defender Firewall**. Microsoft: it is "a host-based firewall that is included with the operating system and enabled by default", and its default is to "block all incoming traffic, unless solicited or matching a rule" and "allow all outgoing traffic, unless matching a rule". It has three profiles: **domain, private, public**; "public" is used for unidentified networks like café Wi-Fi.
- **Cloud firewall: security groups** (AWS) = "acts as a virtual firewall" for a server (instance). AWS: "Security groups are stateful"; "You can specify allow rules, but not deny rules"; a new group "has no inbound rules", so "no inbound traffic is allowed until you add inbound rules", and it allows all outbound traffic. **Network ACLs** (subnet level) are **stateless**, have **allow and deny** rules, and are evaluated "in ascending order until a match" (AWS comparison table).
- **Both together** = defence in depth: the network firewall stops most bad traffic; host firewalls stop what got in, including traffic between two internal machines, which never passes the edge firewall (NIST 2.2).

**DMZ (demilitarized zone)** 🟡 (GUVI Q29, Unstop Q55, PrepInsta Q17)
```
                     ┌──────────── DMZ ────────────┐
                     │  Web server   Mail server   │  ← public-facing servers
 Internet ──► [ FIREWALL ]                         │
                     │                              
                     └──────── Internal LAN ──────── PCs, database
 Rules: Internet → DMZ web server port 443 ✔   Internet → LAN ✖
        DMZ web server → LAN database port 5432 only ✔   DMZ → anything else in LAN ✖
```
- A DMZ is a separate zone, behind the firewall, for servers that **must** be reachable from the Internet (web, email). NIST: "It is common to put public-facing servers, such as web and email servers, on the DMZ", and "Traffic between systems on the DMZ and systems on the protected network goes through the firewall". GUVI: "A DMZ (Demilitarized Zone) creates a perimeter network between internal LANs and untrusted external networks."
- **Why:** if an attacker breaks into the web server, they are still in the DMZ, and the firewall still blocks them from the internal LAN. In the cloud the same idea is a **public subnet** for the load balancer and **private subnets** for app servers and databases.

### 3.4 What a firewall cannot do 🟡
- **Encrypted traffic:** NIST: "Firewalls can only work effectively on traffic that they can inspect." It cannot read inside HTTPS, SSH or VPN traffic unless it decrypts it.
- **Insiders:** IBPS SO 2024 asked which threat a traditional firewall controls least: "Data theft by authorized internal users."
- **Traffic that never passes it:** two PCs inside the same LAN talk without crossing the edge firewall (use host firewalls).
- **Attacks through allowed ports:** if port 443 is open, a SQL injection inside an HTTPS request passes a packet filter (that is what a WAF is for).
- **Viruses on your PC:** a firewall controls **network access**; **antivirus** finds and removes **malware** on the computer. You need both (SoftwareTestingHelp Q43).
- **NAT is not a firewall** (Lesson 14). NIST: "network address translation (NAT) is sometimes thought of as a firewall technology, but it is actually a routing technology."

### 3.5 How a VPN works (remote access) 🔴

```
 Laptop in a café                      Office
 ┌──────────────┐    café Wi-Fi + ISP   ┌───────────────┐      ┌──────────────────┐
 │ app → 10.0.0.20 │══ encrypted tunnel ══│ VPN gateway   │ ───► │ intranet server  │
 │ VPN client     │   (Internet)         │ 198.51.100.1  │      │ 10.0.0.20        │
 └──────────────┘                        └───────────────┘      └──────────────────┘
 Inner packet:  10.8.0.5 → 10.0.0.20 | data            ← encrypted, invisible outside
 Outer packet:  laptop's public IP → 198.51.100.1 | [ encrypted inner packet ]
```
1. **Connect and log in:** the VPN client on the laptop contacts the company's **VPN gateway** (often part of the firewall), proves who the user is (password, certificate, one-time code), and both sides **agree on secret keys** (Lesson 37).
2. **Virtual interface:** the laptop gets a virtual network interface with an **office address** (here 10.8.0.5). NIST: "The host obtains a new virtual interface configured with one or more IP addresses."
3. **Encrypt and wrap:** a packet for the intranet server (10.0.0.20) is **encrypted whole** and put inside a **new outer packet** addressed to the VPN gateway. This is encapsulation (Lesson 8).
4. **Cross the Internet:** the café Wi-Fi and the ISP see only the outer header: "laptop ↔ VPN gateway", plus size and timing. Not the inner address, not the data.
5. **Unwrap and deliver:** the gateway checks and decrypts the packet and sends the inner packet to 10.0.0.20 on the office LAN. Replies come back the same way.

**Benefits** (Cognizant / Accenture ask "what are its benefits?"):
- **Secure remote access** to private company resources from anywhere.
- **Confidentiality and integrity** on untrusted networks (café, hotel, airport Wi-Fi): nobody on the path can read or change the data.
- **Connect offices over the Internet** instead of private leased lines (SoftwareTestingHelp: VPNs are cheaper than WAN links).
- **Access control:** the VPN can decide "which users and groups are authorized to access which resources" (NIST SP 800-41).
- **Websites see the VPN server's IP**, not yours (Kaspersky: proxies and VPNs "both hide your IP address from the sites you visit").

**Costs:** extra headers and encryption work add overhead and can cause MTU problems (Lesson 8); underratedcoder: "A VPN is not automatically faster, and it does not replace HTTPS to a website."

### 3.6 Remote-access VPN vs site-to-site VPN 🔴 (GeeksforGeeks Q8 "What is a VPN? Explain its types.")

| | Remote access (host-to-gateway) | Site-to-site (gateway-to-gateway) |
|---|---|---|
| Connects | **One device** to a network | **A whole network** to another network |
| VPN software runs on | The user's laptop or phone (VPN client) + the gateway | The two **gateways** (firewall or router) only |
| Does the user notice? | Yes: they open the client and log in | No: NIST says gateway-to-gateway VPNs are "typically transparent to users" |
| Example | Employee at home reaches the intranet | Pune branch office ↔ Mumbai head office |
| Other names | Client VPN; "Point-to-Site" (Microsoft) | LAN-to-LAN |

GeeksforGeeks: Remote Access VPN "Connects individual users to a private network over the Internet"; Site-to-Site VPN "Connects two or more private networks over the Internet."

### 3.7 VPN protocols: IPsec (tunnel vs transport mode), SSL/TLS VPNs, WireGuard 🟡

**IPsec** (GUVI Q27, Unstop Q74) = a suite of protocols that protects traffic **at the IP layer** (RFC 4301), so it protects any app above it. GUVI: "IPsec authenticates and encrypts IP packets to provide secure communication."

| Part of IPsec | Job |
|---|---|
| **ESP** (Encapsulating Security Payload) | **Encryption + integrity**. RFC 4301: offers integrity "and also offers confidentiality". The one used in practice. IP protocol number **50**. |
| **AH** (Authentication Header) | **Integrity + authentication only, no encryption**. NIST discourages AH. IP protocol number **51**. |
| **IKE** (Internet Key Exchange) | Sets up the keys and the "security associations". NIST: "The IKE protocol consists of UDP messages on port 500 and 4500." Port 4500 is used when NAT is found (NAT traversal: ESP is wrapped in UDP, Lesson 14). |

**Tunnel mode vs transport mode** 🔴 (Deloitte: "What do you mean by tunnel mode?"; Guru99 Q85; Edureka Q44)
```
 Original packet:   [ IP hdr: A → B ][ TCP ][ data ]

 Transport mode:    [ IP hdr: A → B ][ ESP ][ TCP | data  (encrypted) ][ ESP trailer/ICV ]
                    original IP header kept; only the payload is protected

 Tunnel mode:       [ NEW IP hdr: GW1 → GW2 ][ ESP ][ IP hdr A → B | TCP | data  (encrypted) ][ ESP trailer/ICV ]
                    the WHOLE original packet is encrypted and wrapped in a new IP header
```
- **Tunnel mode:** NIST: a new packet is built around "the (original) IP packet"; "the new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways)". Encrypting the original header "conceals ... the actual source or destination of the packet, protocol, and ports used". Used for **site-to-site and remote-access VPNs**. RFC 4301: whenever either end is a security gateway, the SA "MUST be tunnel mode" (with two small exceptions). Edureka: "Tunnel mode is used to encrypt the whole IP packet including the headers and the payload."
- **Transport mode:** "uses the original IP header instead of creating a new one"; "integrity protection is not provided for the IP header"; less overhead; for **host-to-host** use; "Transport mode is incompatible with NAT" (NIST SP 800-77 Rev. 1, 4.1.1).
- **Say it like this (Deloitte):** "Tunnel mode is an IPsec mode where the entire original IP packet, header and data, is encrypted and put inside a new IP packet whose header has the two VPN gateways' addresses. It is used for site-to-site and remote-access VPNs. Transport mode keeps the original header and encrypts only the payload, for host-to-host use."

**SSL/TLS VPNs** 🟢: NIST: "Although these are still called SSL VPNs, they now use the TLS protocol", over TCP (TLS) or UDP (DTLS), and "Usually, it is run over port 443 (HTTPS) since most networks pass on this traffic". Example: OpenVPN (IANA port 1194), Cisco AnyConnect / OpenConnect.

**WireGuard** 🟢: wireguard.com: "an extremely simple yet fast and modern VPN that utilizes state-of-the-art cryptography"; it "securely encapsulates IP packets over UDP". NIST: it combines key exchange and data "over a single, preconfigured UDP port" and is less flexible than IPsec.

### 3.8 What a VPN hides, and what it does not 🟡 (be honest)

| Who | Can see (with a VPN on) | Cannot see |
|---|---|---|
| Café Wi-Fi owner / your ISP | That you are connected **to a VPN server**, its IP, when, and how much data | The websites or servers inside the tunnel, the content |
| The **VPN provider** (or your company's VPN gateway) | Your real IP, the sites you visit, and any unencrypted data | Content of **HTTPS** pages (still encrypted end to end) |
| The website | The **VPN server's** IP address | Your real IP (but cookies, logins and fingerprinting still identify you) |

- Privacy Guides: with a VPN, "the ISP then only sees that you are connected to a VPN", but "VPN providers can also see and modify your traffic the same way your ISP could", and "VPNs cannot encrypt data outside the connection between your device and the VPN server". So you "must still ensure HTTPS is in use regardless of whether you use a VPN".
- EFF: "A VPN also hides your outgoing traffic from your ISP and the local network owner", but "while a VPN hides your browsing data from the ISP, it's all visible to the VPN provider." And: "A VPN is not a tool for anonymity."
- **A VPN moves trust** from your ISP to the VPN provider. It does not remove the need for trust.

**Split tunnelling** 🟢: only some traffic goes through the VPN. NIST: "Only traffic for the organization itself will be sent over the VPN connection ... This is called a split-tunnel VPN." Saves company bandwidth, but NIST says split tunnelling is "strongly discouraged" for companies, because a compromised laptop connected to both the Internet and the office could be used to reach the office network, and Internet traffic no longer passes the company firewall/proxy. The opposite is **full tunnel**: everything goes through the VPN.

### 3.9 Forward proxy 🔴

```
  Employee PCs ──► [ FORWARD PROXY ] ──► Internet websites
  (browser set to   - filter: block some sites, log
   use the proxy)   - cache: keep copies of popular pages
                    - one exit: websites see the proxy's IP
```
1. **Configured on the client side:** the browser or OS is set to use the proxy (RFC 9110: "chosen by the client, usually via local configuration rules"). The request goes to the proxy, which opens **its own connection** to the website.
2. **Filtering and logging:** the proxy can refuse blocked sites and log who went where (SoftwareTestingHelp's answer also says proxies keep a blacklist of websites). GeeksforGeeks: a forward proxy "Can enforce outbound access and content filtering policies."
3. **Caching:** NIST: "Many organizations enable caching of frequently used web pages on the proxy to reduce network traffic and improve response times." Squid: "a caching proxy for the Web supporting HTTP, HTTPS, FTP" (it normally listens on port 3128).
4. **Hides the client:** the website sees the proxy's IP (MDN: "Forward proxies can hide the identities of clients"). Not full anonymity: proxies may add headers like `X-Forwarded-For` that carry the client's IP (MDN).
5. **HTTPS through a proxy:** the browser sends `CONNECT site:443`, and the proxy just relays the encrypted bytes. RFC 9110: CONNECT makes the proxy "restrict its behavior to blind forwarding of data". The proxy sees **which host** you connect to, not the content, unless the company installs its own certificate on staff PCs to inspect TLS (NIST: some proxies "decrypt ..., examine them, and re-encrypt").

### 3.10 Reverse proxy 🔴

```
  Users on the Internet ──► [ REVERSE PROXY, e.g. Nginx ] ──► app server 1
        https://shop.example        - TLS ends here         ──► app server 2
                                    - spreads load          ──► app server 3
                                    - caches static files       (private, not reachable directly)
                                    - WAF, rate limits
```
- **Sits in front of servers.** Clients think the reverse proxy **is** the website (RFC 9110: it "acts as an origin server"). Nginx describes itself as "an HTTP web server, reverse proxy, content cache, load balancer".
- **Jobs** (MDN, RFC 9110, underratedcoder):
  1. **Hide and protect backends:** only the proxy is public; app servers stay private (MDN: "reverse proxies can hide the identities of servers"). IBPS SO 2022 listed "Using a reverse proxy to hide server IP addresses" as a desirable practice.
  2. **TLS termination:** HTTPS ends at the proxy (one place for certificates); the proxy forwards to backends (plain HTTP inside, or re-encrypted). underratedcoder: "it forwards to an app, often ending TLS and spreading load."
  3. **Load balancing:** spread requests across servers (algorithms in Lesson 41).
  4. **Caching and compression** of static content (MDN).
  5. **Security:** WAF rules, rate limiting (GeeksforGeeks: "rate limiting, request filtering and WAF integration").
- The backend sees requests coming from the proxy, so the proxy passes the real client IP in a header (Nginx example: `proxy_set_header X-Real-IP $remote_addr;`).

---

## 4. Real-world example
**A day as a developer at a company:**
1. **9:00, at home:** you open the company **VPN client** (remote access). Your laptop gets an office address, and you can reach the internal Git server and the test database. Your home ISP only sees encrypted traffic to the company's VPN gateway.
2. **10:00:** you open a news site. The company uses **full tunnel**, so that request also goes through the office, where the **forward proxy** checks it against the company's blocked-site list, and serves a cached copy of a popular page.
3. **Your laptop's Windows Defender Firewall** (host-based) blocks unsolicited inbound connections, even on the café Wi-Fi ("public" profile).
4. **12:00, you deploy your app:** users reach `https://shop.example` → a **reverse proxy** (Nginx) that ends TLS, runs **WAF** rules and spreads requests over three app servers.
5. **The cloud security group** allows port 443 to the load balancer from anyone, the app port only from the load balancer, SSH only from the office IP, and the database port only from the app servers. Everything else: **default deny**.
6. **The Pune branch** reaches the same internal servers through a **site-to-site IPsec VPN** (tunnel mode) between the two offices' firewalls. Staff there do nothing special.

---

## 5. Practical relevance (for a software engineer)
- **"Connection timed out" vs "connection refused":** a firewall **dropping** your SYN gives a timeout; **nothing listening** (or a reject rule) gives "refused" quickly (Lesson 26). First check the firewall / security group.
- **Ping fails but HTTPS works:** the firewall blocks ICMP but allows TCP 443 (Lesson 24).
- **Cloud deployments:** open only the ports you need; never open database ports (3306, 5432, 6379, 27017) to `0.0.0.0/0`; allow SSH (22) / RDP (3389) only from known IPs (AWS best practice).
- **Behind a corporate proxy:** tools like `npm`, `pip`, `git` and `curl` may need proxy settings (often environment variables like `HTTPS_PROXY`), or company TLS inspection may cause certificate errors.
- **Behind a reverse proxy:** your app sees the proxy's IP; read the real client IP from `X-Forwarded-For` / `X-Real-IP` (only trust it when it comes from your own proxy).
- **VPN and MTU:** VPN headers make packets bigger; "it works without VPN, hangs with VPN" can be an MTU problem (Lesson 8).

---

## 6. Important differences

### 6.1 Firewall vs proxy vs VPN 🔴

| | Firewall | Proxy | VPN |
|---|---|---|---|
| Main job | **Allow or block** traffic by rules | **Make or receive requests on someone's behalf** | **Encrypted tunnel** across an untrusted network |
| Works at | Layers 3–4 (packet filter, stateful); up to 7 (NGFW, WAF) | Layer 7 (application, e.g. HTTP) | Layer 3 (IPsec, WireGuard carry whole IP packets); TLS VPNs use TLS to carry them |
| Encrypts your traffic? | No (it filters) | Usually **no** (HTTPS stays end-to-end) | **Yes** |
| Covers | All traffic that passes it | Apps set to use it (forward) / one website (reverse) | All traffic of the device (unless split tunnel) |
| Hides your IP from websites? | No | Yes (forward proxy) | Yes |
| Example | Windows Defender Firewall, AWS security group, office firewall | School/office web proxy (Squid); Nginx in front of app servers | Work-from-home VPN; IPsec between two offices |

### 6.2 Forward proxy vs reverse proxy 🔴 (underratedcoder Q25)

| | Forward proxy | Reverse proxy |
|---|---|---|
| Acts for | **Clients** | **Servers** |
| Sits | In front of the clients (company network edge) | In front of the servers (website's edge) |
| Set up by | The client side (browser/OS settings, company IT) | The website owner; clients don't know it exists |
| Hides | Clients from websites | Servers from clients |
| Typical jobs | Filter sites, log, cache, one exit | TLS termination, load balancing, caching, WAF, one entrance |
| Example | School/office proxy (Squid) | Nginx; a CDN's edge servers (Lesson 41) |

underratedcoder: "A forward proxy sits in front of clients and fetches the internet for them, which is how a company filters outbound traffic." **Trick to remember:** ask "**who does it work for?**", not "which way does the traffic go?" (requests flow client → server in both cases).

### 6.3 Proxy vs VPN 🟡

| | Proxy | VPN |
|---|---|---|
| Scope | Kaspersky: "Proxies typically work at the application level" (only apps you set) | "VPNs work at the operating system level, so they redirect all your traffic" |
| Encryption | "A proxy does not encrypt anything" (Kaspersky); HTTPS still protects content end to end | "creates an encrypted tunnel between your device and a VPN server" |
| Typical use | Web filtering and caching, reverse proxying websites | Remote access to private networks, protecting traffic on untrusted Wi-Fi |
| Common to both | Websites see the proxy's / VPN server's IP; neither gives real anonymity | |

### 6.4 Stateless vs stateful firewall 🔴

| Stateless (packet filter) | Stateful |
|---|---|
| Judges each packet alone | Remembers connections in a state table |
| Must open wide rules for replies | Replies to your own requests are allowed automatically |
| Can be fooled by crafted "reply" packets | Blocks packets that don't match a known connection |
| Faster, less memory | More memory/CPU (keeps state) |
| Router ACL, AWS network ACL | Windows Firewall, AWS security group, most modern firewalls |

### 6.5 Remote-access vs site-to-site VPN: table in 3.6. Tunnel vs transport mode: 3.7.

---

## 7. Interview preparation

### ✅ Interview definitions: say it like this
- **Firewall:** "A firewall is a network security device or software that monitors incoming and outgoing traffic and allows or blocks it based on a set of rules, such as IP addresses, protocols and ports. It sits between a trusted network and an untrusted one like the Internet."
- **VPN:** "A VPN, a virtual private network, creates an encrypted tunnel over a public network like the Internet, so a remote user or a branch office can use a private network securely, as if they were directly connected to it."
- **Proxy:** "A proxy server is an intermediary that sends requests on behalf of others. A forward proxy acts for clients, for example a company proxy that filters and caches web access. A reverse proxy acts for servers, for example Nginx in front of app servers, handling TLS, load balancing and caching."

### 🗣️ 30-second answer: "What is a firewall, and what is a VPN?" (Masai School Q32 asks exactly this)
"A firewall controls traffic: it checks each packet against rules, like allow TCP 443 and deny everything else, and blocks what isn't allowed. Most firewalls today are stateful, which means they remember connections, so replies to your own requests get in but unsolicited packets don't. Application-layer and next-generation firewalls can also look inside the traffic. A VPN does a different job: it protects traffic in transit. It wraps your packets in an encrypted tunnel to a VPN gateway, so the café Wi-Fi or ISP can't read them, and you can reach private company servers from anywhere. Remote-access VPNs connect one user; site-to-site VPNs connect whole offices, usually with IPsec in tunnel mode. A firewall decides what may pass; a VPN protects what passes."

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What is a firewall? What are its functions? How does it work / protect a network?** (17 pages incl. Cognizant GenC, Accenture, IBM, Tech Mahindra, PrepInsta Infosys; also SSC CGL 2023, IBPS SO 2024, UGC NET 2020) Rules on IPs, protocols, ports and direction; allow/deny; default deny; stateful tracking; logging; inbound and outbound filtering; sits between trusted and untrusted networks.
2. **What is a VPN? How does it work, and what are its benefits?** (12 pages incl. Cognizant GenC, Accenture) Encrypted tunnel; client authenticates to gateway; keys; inner packet encrypted inside outer packet; gateway decrypts. Benefits: secure remote access, protection on untrusted Wi-Fi, connect offices cheaply, access control.
3. **What is a proxy server? How does it protect a network?** (6 pages) Intermediary; hides internal IPs, filters sites, caches; forward vs reverse.
4. **What are the types of firewalls?** (Unstop Q15, Final Round AI Q2, GUVI Q19, placementpreparation.io Q15; IBPS SO 2024; GATE 2011) Packet filter (stateless), stateful, application/proxy, NGFW; also WAF; network vs host-based.
5. **What are the types of VPN? How is a VPN used in companies?** (GeeksforGeeks Q8, GUVI Q23, SoftwareTestingHelp Q42, Edureka Q44) Remote access (one device) vs site-to-site (two networks).
6. **What is tunnel mode?** (Deloitte, Guru99 Q85, Edureka Q44) IPsec mode that encrypts the whole original packet and adds a new header with the gateways' addresses; vs transport mode.
7. **What is a DMZ?** (GUVI Q29, Unstop Q55, PrepInsta Q17; IBPS SO 2022) Separate zone for public-facing servers; firewall between DMZ and LAN.
8. **Forward proxy vs reverse proxy?** (underratedcoder Q25; GUVI Q20 answer) Acts for clients vs acts for servers.
9. **What is IPsec? Its protocols?** (GUVI Q27, Unstop Q74) Network-layer security suite: ESP (encrypt + integrity), AH (integrity only), IKE (keys); tunnel and transport modes.
10. **Firewall vs antivirus / Firewall vs IDS-IPS?** (SoftwareTestingHelp Q43; placementpreparation.io experienced Q11) Network access control vs malware on the PC; block by rules vs detect (IDS) / detect and block (IPS) attacks.

> **Proxy vs VPN** and **firewall vs proxy vs VPN** did not appear as questions on the fresher lists we opened, but they are the natural follow-ups and are widely explained (AWS, Kaspersky). Know table 6.1.

### 🔁 Follow-up questions
- **Is NAT a firewall?** No; NIST calls NAT "a routing technology". It hides addresses as a side effect (Lesson 14).
- **Why is ping failing while the website works?** Firewall blocks ICMP but allows TCP 443 (Lesson 24).
- **Stateful vs stateless?** Memory of connections (table 6.4).
- **What does "default deny" mean? Why is rule order important?** Block all not explicitly allowed; first match wins.
- **Does a VPN make you anonymous?** No. The VPN provider sees your traffic; sites still track you with logins and cookies; it moves trust from the ISP to the VPN provider.
- **If I use HTTPS, do I still need a VPN? If I use a VPN, do I still need HTTPS?** HTTPS protects content end to end but not which sites you visit from your ISP; a VPN hides that from the ISP but not from the VPN provider, and does not encrypt beyond the VPN server. They solve different problems; **always keep HTTPS**.
- **What is split tunnelling?** Only some traffic uses the VPN; saves bandwidth, but companies usually forbid it (NIST: "strongly discouraged").
- **Can a firewall inspect HTTPS?** Not the content, unless it decrypts it (NGFW / proxy with a company certificate installed on the PCs).
- **Where would you place the web server and the database?** Web server in the DMZ / public subnet behind the firewall; database in the internal / private network, reachable only from the web/app servers on its port.
- **What is a WAF and how is it different from a network firewall?** It inspects HTTP requests to one web app (SQL injection, XSS); a network firewall mainly uses IPs and ports.
- **Why is it called a "reverse" proxy?** Because it works for the servers, the reverse of a normal (forward) proxy that works for clients.

### ⚠️ Common mistakes
- Saying a **VPN** and a **proxy** are the same thing. A VPN encrypts and covers the whole device; a proxy usually only relays chosen apps' traffic without adding encryption.
- Saying a firewall **encrypts** traffic. It filters; encryption is the VPN's (or TLS's) job.
- Saying **NAT** is a firewall.
- Saying a firewall stops **viruses** or **insiders**. It controls network access only.
- Explaining forward vs reverse by the **direction of traffic**. Explain by **who it acts for**.
- Saying a VPN makes you **anonymous** or that the VPN provider **can't see** anything.
- Saying **transport mode** encrypts the IP header. Only **tunnel mode** hides the original header.
- Saying **AH** encrypts. AH gives integrity only; **ESP** encrypts.
- Saying a **stateless** firewall remembers connections, or that a **security group** has deny rules (it has allow rules only).

---

## 8. GATE / Govt exam corner 🎯
- **GATE CSE 2011 (1 mark):** "A layer-4 firewall (a device that can look at all protocol headers up to the transport layer) CANNOT" → **block TCP traffic from a specific user on a multi-user system during 9:00 PM and 5:00 AM**, because all users of one machine share its IP address, and no header up to layer 4 names the user. It **can** block HTTP (TCP port 80) at set times, block all ICMP (IP protocol 1), and stop incoming traffic from an IP while allowing outgoing.
- **UGC NET CS 2020 (Testbook):** "Firewalls can filter the packets on the basis of" source IP, destination IP, TCP source port, UDP source port, TCP destination port → **all of them**.
- **IBPS SO IT Mains 2024 (memory-based, Adda247 PDF):**
  - Q31: "commonly used to block or allow network ports such as HTTP and SSH" → **Firewall**.
  - Q52: firewall that "monitors the state of every connection" → **Dynamic Packet Filtering Firewall** (= stateful inspection).
  - Q37: threat "least effectively controlled by a traditional hardware firewall" → **Data theft by authorized internal users**.
  - Q24: approach that "permits only predefined approved inputs ... rejecting all others by default" → **Whitelisting** (allow list).
  - Q23: next-generation firewalls belong to which generation? Key: **third generation**. ⚠️ Sources number "generations" differently (packet filter = 1st, stateful = 2nd is common); learn the exam key but don't argue it in an interview.
  - Q26: translates private to public addresses → **NAT** (not VPN, proxy or firewall).
- **IBPS SO IT Mains 2022 (memory-based):** Q48 practice that is NOT desirable → "Allowing unrestricted root login via SSH"; desirable ones include "Using a reverse proxy to hide server IP addresses" and "Deploying servers in a DMZ ... for public-facing services".
- **SSC CGL Tier II 2023 (Oliveboard):** a firewall is "A security mechanism that filters and controls network traffic".
- **Bank-exam MCQ (Adda247, no exam tag):** the single controlled point of contact between the internal network and the untrusted network is the **choke point**.
- **Numbers to remember:** ESP = IP protocol **50**, AH = **51** (IANA); IKE = **UDP 500**, NAT traversal = **UDP 4500**; OpenVPN = **1194** (IANA); SSL/TLS VPNs usually **TCP 443**; Squid proxy usually **3128**; ICMP = protocol 1, TCP = 6, UDP = 17.
- **Facts:** AH = integrity + authentication, **no confidentiality**; ESP = confidentiality + integrity. Tunnel mode = new IP header, whole packet protected; transport mode = original header, payload protected. IPsec works at the **network layer**. IPv4 can use it as an add-on; early IPv6 standards said every node **must** support it, and RFC 6434 (2011) changed that to **should** (Lesson 12). IBPS SO 2025 asked it as an IPv6 feature.

---

## 9. Watch it visually
- **[Cloudflare Learning: What is a firewall?](https://www.cloudflare.com/learning/security/what-is-a-firewall/)**: explainer with diagrams of firewall types (proxy-based, stateful, NGFW, WAF). Found by search (the site blocks our automated reader).
- **[Cloudflare Learning: What is a VPN?](https://www.cloudflare.com/learning/access-management/what-is-a-vpn/)** and **[IPsec VPNs vs. SSL VPNs](https://www.cloudflare.com/learning/network-layer/ipsec-vs-ssl-vpn/)**: how the tunnel works, and the two main VPN families. Found by search.
- **[Cloudflare Learning: What is a reverse proxy?](https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/)**: forward vs reverse proxy side by side with diagrams. Found by search.
- **[MDN: Proxy servers and tunneling](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling)**: forward vs reverse proxies, `CONNECT`, `X-Forwarded-For`. Opened and checked.
- **[NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy (PDF)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf)**: the official guide used for this lesson; section 2 explains every firewall type in plain language, with a DMZ diagram (Figure 3-2). Opened and checked.
- **[YouTube search: "firewall vs proxy vs VPN explained"](https://www.youtube.com/results?search_query=firewall+vs+proxy+vs+VPN+explained)** and **[YouTube search: "IPsec tunnel mode vs transport mode"](https://www.youtube.com/results?search_query=IPsec+tunnel+mode+vs+transport+mode)**: ⚠️ search links, no specific video verified.

---

## 10. Quick revision
1. **Firewall** = allow/block by rules (IP, protocol, port, direction); rules checked top to bottom, first match wins; **default deny**. Types: **stateless packet filter**, **stateful** (state table), **application/proxy**, **NGFW** (apps + IPS), **WAF** (HTTP). Network vs **host-based** (Windows Defender Firewall); cloud **security groups** (stateful, allow-only). **DMZ** for public servers.
2. **Firewalls can't** read encrypted traffic, stop insiders, or replace antivirus. **NAT is not a firewall.**
3. **VPN** = encrypted tunnel over the Internet: client logs in, keys agreed, inner packet encrypted inside an outer packet to the gateway. **Remote access** (one device) vs **site-to-site** (two networks, users unaware).
4. **IPsec**: ESP (encrypt), AH (integrity only), IKE (UDP 500/4500). **Tunnel mode** = whole packet + new header (gateways, VPNs); **transport mode** = payload only (host-to-host). Others: SSL/TLS VPNs (443), WireGuard (UDP). A VPN hides traffic from the ISP but **not from the VPN provider**; not anonymity; keep HTTPS.
5. **Proxy**: **forward** acts for clients (filter, cache, hide clients); **reverse** acts for servers (TLS termination, load balancing, caching, WAF, hide servers). Proxy ≠ VPN: proxy is per app and usually unencrypted; VPN is device-wide and encrypted.

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
