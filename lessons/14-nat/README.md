<!-- Folder: Lesson 14 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why NAT exists: private addresses can't go on the Internet | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#why) |
| 2. How NAT works: rewrite on the way out, look up the table on the way back | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#how) |
| 3. PAT (NAT overload): three devices share one public IP using ports | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#pat) |
| 4. Static NAT vs dynamic NAT vs PAT | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#types) |
| 5. Inbound traffic is dropped; port forwarding fixes it | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#forwarding) |
| 6. Carrier-grade NAT: the ISP adds a second NAT | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#cgnat) |
| 7. Why NAT breaks peer-to-peer apps; STUN and TURN | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#p2p) |
| 📋 **Question bank: 64 questions** (interview, NAT-table, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 14: NAT (Network Address Translation) 🟡 IMPORTANT

## 0. In one line
**NAT** lets many devices with **private IP addresses** share **one public IP address**. The router **rewrites the source address** (and, with PAT, the port) of every outgoing packet, remembers it in a **NAT table**, and translates the replies back.

> Recap: Lesson 10 showed that the private ranges (10.x.x.x, 172.16–172.31.x.x, 192.168.x.x) are reused in every home and are **not routed on the Internet**. Lesson 8 said **IP addresses stay the same across every hop**. This lesson shows how private devices still reach the Internet, and the one place where IP addresses **do** change: at a NAT router.

> 📌 **Asked as:** "What is NAT (Network Address Translation), and why is it important?" (placementpreparation.io, **Cognizant GenC** interview questions, Q5) · "What are Private IP addresses, and What is NAT?" (Tecmint Q6) · "What is NAT?" (GUVI Q24, Unstop Q14) · "What is NAT (Network Address Translation)?" + follow-up "Why does NAT break some peer-to-peer apps?" (underratedcoder Q9) · "What are the different types of NAT? (Static, Dynamic, PAT)" (Unstop Q56) · "What is port forwarding?" (Unstop Q36) · "Explain how NAT traversal works." (Unstop Q73). underratedcoder lists "NAT/PAT" as a focus topic for mid-tier/backend recruiters (Zoho, Oracle, LTIMindtree, Persistent, Cisco).

> All addresses in this lesson are examples. `203.0.113.x` and `198.51.100.x` are ranges reserved for documentation (RFC 5737); here they play the role of "public" addresses.

---

## 1. What is it?

### 1.1 NAT 🔴
- **NAT = Network Address Translation.** A router **changes the IP addresses written in a packet's header** as the packet passes between a private network and the Internet.
- It runs on the device at the edge of your network: your **home Wi-Fi router**, an office router or firewall, a phone acting as a hotspot, or even the ISP (carrier-grade NAT, section 3.6).
- It keeps a **NAT translation table**: a list of "inside address ↔ outside address" pairs that it is using right now.

### 1.2 Port (just enough for this lesson) 🔴
- A **port** is a **16-bit number (0–65535)** that marks **one conversation or app** on a device. Example: websites use port 443. You saw ports in the TCP/UDP header in Lesson 8; full details in **Lesson 15**.
- NAT on home routers uses ports to tell devices apart (PAT, section 3.3).

---

## 2. Why do we need it?

1. **IPv4 addresses are scarce.** IPv4 has only about **4.3 billion** addresses (2³²), far fewer than all the phones, laptops and TVs in the world (Lessons 9 and 12).
2. **Private addresses can't go on the Internet.** Homes and offices use private ranges (RFC 1918, Lesson 10). Millions of homes reuse `192.168.1.x`, so Internet routers **do not route** them, and a reply to "192.168.1.10" would have no idea which home to go to.
3. **The fix:** the ISP gives your router **one public IP address**. NAT on the router **swaps each device's private source address for that public address** on the way out, and swaps it back on the way in. One public address now serves the whole home.

```
   Home (private)                         Internet (public)
 ┌────────────────────┐
 │ 💻 192.168.1.10 ─┐ │
 │ 📱 192.168.1.11 ─┼─┼── 📡 Router ─────────── 🗄️ Web server
 │ 📺 192.168.1.12 ─┘ │   public IP 203.0.113.7
 └────────────────────┘   (NAT happens here)
```

> **Try it:** `ipconfig` (Windows) shows something like `192.168.1.10`. A "what is my IP" website shows a **different, public** address: your router's public IP, put there by NAT (or your ISP's, if it uses carrier-grade NAT).

---

## 3. How does it work?

### 3.1 Step by step: one device 🔴
```
 1. Laptop → router     src 192.168.1.10   dst 198.51.100.20
 2. Router rewrites     src 203.0.113.7    dst 198.51.100.20   + adds a row to its NAT table
 3. Server sees only 203.0.113.7 and replies:
                        src 198.51.100.20  dst 203.0.113.7
 4. Router looks up the table and rewrites:
                        src 198.51.100.20  dst 192.168.1.10   → delivers to the laptop
 5. When the conversation goes quiet, the row is removed (timeout depends on device and protocol).
```

| Private (inside) | Public (outside) | Talking to |
|---|---|---|
| 192.168.1.10 | 203.0.113.7 | 198.51.100.20 (web server) |

- **Going out:** NAT changes the **source** IP. **Coming back:** it changes the **destination** IP.
- Because the IP header changes, the router also **recalculates the checksums**.
- 🔗 **Link to Lesson 8:** "IP addresses stay the same across every hop, **except when NAT rewrites them**." MAC addresses change at every hop; IP addresses change only at a NAT device.

### 3.2 Why the server never sees your private IP 🔴
The server only ever sees the packet **after** the router rewrote it. So server logs, "what is my IP" pages and websites all see the **public** IP.

### 3.3 PAT / NAPT / "NAT overload": many devices, one public IP 🔴
Problem: three devices share one public IP, so **every reply comes back to the same IP**. How does the router know whose reply it is? → **Ports.**

```
 NAT table (PAT)
 Private IP : port          Public IP : port
 192.168.1.10 : 50001  →   203.0.113.7 : 40001   (laptop)
 192.168.1.11 : 50001  →   203.0.113.7 : 40002   (phone)  ← same private port as laptop, different public port
 192.168.1.12 : 52000  →   203.0.113.7 : 40003   (TV)

 Reply arrives for 203.0.113.7 : 40002  →  look up 40002  →  deliver to 192.168.1.11 : 50001 (phone)
```

- The router rewrites **both the source IP and the source port**, and gives each conversation a **unique public port**.
- Real routers often **keep the original port if it is free**; different numbers are used here only to make the idea clear.
- **Names for the same thing:** **PAT** (Port Address Translation), **NAPT** (Network Address and Port Translation, the RFC 3022 term), **NAT overload** (Cisco), **IP masquerading** (Linux).
- This is what **home routers and phone hotspots** do. When people say "NAT" for a home router, they almost always mean PAT.

### 3.4 Types of NAT 🔴
| | Static NAT | Dynamic NAT | PAT (NAT overload) |
|---|---|---|---|
| Mapping | **1 private ↔ 1 public**, fixed | **1 ↔ 1**, from a **pool** of public IPs | **Many ↔ 1** public IP |
| Who sets it | Admin, permanently | Router picks a free one when a device starts talking | Router picks a public **port** per conversation |
| Translates | IP only | IP only | IP **and port** |
| Saves addresses? | No | A little (when the pool is empty, others wait) | **Yes, a lot** |
| Reachable from outside? | **Yes**, always the same public IP | Not reliably | No, unless you add port forwarding |
| Typical use | A server inside (web, mail) | Organisations with a block of public IPs (less common today) | **Home routers**, offices, hotspots |

- 🟢 Some vendors and Linux tools say **SNAT** (source NAT: change the source, for traffic going out) and **DNAT** (destination NAT: change the destination, e.g. port forwarding).

### 3.5 Why inbound connections fail, and port forwarding 🟡
- NAT rows are created **only when a device inside starts a conversation**. A packet that arrives from the Internet with **no matching row** has nowhere to go, so the router **drops** it.
- That's why a server on the Internet **can't start a connection to your laptop**, and why hosting a game server or web server at home doesn't work out of the box.
- **Port forwarding** = a fixed rule on the router: "anything arriving on public port 7777 → 192.168.1.50 port 7777". It is a manual, static mapping (a form of destination NAT).

| Rule | Public port | Forward to (inside) |
|---|---|---|
| Game server | 7777 | 192.168.1.50 : 7777 |
| Home web server | 8080 | 192.168.1.60 : 80 |

- ⚠️ Every forwarded port is an **open door** from the Internet. Forward only what you need.
- ⚠️ If the ISP uses **carrier-grade NAT**, a rule on your own router is **not enough**: the ISP's NAT drops the packet first.
- 🟢 **UPnP** (Universal Plug and Play) lets apps ask the router to open ports automatically. Convenient, but a known risk, so many people switch it off.

### 3.6 Carrier-grade NAT (CGNAT) 🟢
```
 💻 192.168.1.10 ─► 📡 Home router ─► 🏢 ISP's carrier-grade NAT ─► Internet
    (private)        100.64.0.21        203.0.113.50 (shared by many customers)
                     NAT #1             NAT #2   = "double NAT"
```
- **CGNAT / CGN** = a large NAT run by the **ISP**, so **many customers share one public IPv4 address**.
- ISPs use the range **100.64.0.0/10**, called **shared address space** (**RFC 6598**, 2012), between their NAT and customers. It is **not** one of the RFC 1918 private ranges.
- **Very common on mobile networks:** a 2016 measurement study (Richter et al., ACM IMC 2016) found carrier-grade NAT in **more than 90% of the cellular networks** it studied.
- **Effects:** no port forwarding / hosting; "what is my IP" shows an address shared with others; if a website blocks that IP, everyone behind it is affected.

### 3.7 Why NAT breaks peer-to-peer apps; NAT traversal 🟡
- **Peer-to-peer (P2P)** = two user devices talk **directly** (video calls, multiplayer games, VoIP calls, file sharing).
- **Why it breaks:** both are behind NAT and know only their private IPs. A packet from one reaches the other's NAT with **no matching row**, so it is **dropped**. NAT breaks the Internet's original **end-to-end** idea (any device can reach any other directly).
- **NAT traversal** (getting through NAT anyway), awareness level:
  - **STUN** (Session Traversal Utilities for NAT): a device asks a STUN server on the Internet, "what public IP and port do you see for me?" The app swaps these between the peers. Then both send to each other **at the same time**: each outgoing packet creates a row in its own NAT, so the other's packet is let in. This is **hole punching**. Works often, not always.
  - **TURN** (Traversal Using Relays around NAT): when a direct path can't be made (e.g. some strict NATs choose a new public port for every destination), traffic goes through a **relay server**. Always works, but adds delay and costs the operator bandwidth.
  - 🟢 **ICE** tries the options in order (direct → STUN → TURN). **WebRTC**, the browser technology behind many video-call apps, uses ICE, STUN and TURN.
  - 🟢 IPsec VPNs also have NAT trouble; "NAT traversal" for IPsec wraps the traffic in UDP.

```
 👩 Asha ── NAT A ──────✖──── NAT B ── 👨 Ravi      (no row in NAT B → dropped)
             │  ╲   STUN server  ╱  │
             │   "you are 203.0.113.7:40001"
             └──── TURN relay ────┘                (fallback: relay everything)
```

### 3.8 Is NAT a firewall? 🟡
- A **firewall** is a device or software that allows or blocks traffic using rules (Lesson 38).
- **What NAT gives:** it **hides internal addresses**, and unsolicited inbound packets usually get dropped (no table row). This *looks* like protection.
- **Why NAT is not a firewall:** it was built to **save addresses**. It doesn't inspect content, doesn't stop malware you download, doesn't control outgoing traffic, and port forwarding / UPnP open holes in it. Home routers include a **separate firewall** too.
- **Say:** "NAT hides internal addresses and drops unsolicited inbound traffic as a side effect, but it is not a security feature. You still need a firewall."

### 3.9 NAT and IPv6 🟡
- IPv6 (128-bit) has enough addresses for **every device to have its own public address**, so **NAT is not needed to save addresses** (Lesson 12). NAT was a **stop-gap** for IPv4.
- "No NAT" ≠ "no protection": IPv6 networks use a **firewall**.
- 🟢 **NAT64** (IPv6 ↔ IPv4 translation) is a different thing, covered in Lesson 12.

---

## 4. Real-world example: a home with three devices on broadband
1. The router's DHCP gives private IPs: laptop `192.168.1.10`, phone `.11`, TV `.12` (Lesson 30).
2. The ISP gives the router one public IPv4 address (or, with CGNAT, a shared one).
3. The phone opens Instagram and the TV streams YouTube at the same time. **PAT** rewrites each packet to the router's public IP with a different public port; the NAT table tracks every conversation.
4. Replies come back; the router looks up the public port and delivers each reply to the right device.
5. You try to host a Minecraft server for friends: it fails until you add **port forwarding**, and still fails if your ISP uses **CGNAT**.
6. A video call with a friend: video-call apps (for example, those built on WebRTC) handle NAT traversal with STUN/TURN for you.

(Which Indian ISPs use CGNAT for which plans is not stated here: it changes and was not verified.)

---

## 5. Practical relevance (for a software engineer)
| Situation | Why NAT matters |
|---|---|
| Testing your app from your phone on mobile data | Your laptop's `localhost` / `192.168.x.x` server isn't reachable from the Internet; use the same Wi-Fi, a tunnel service, or deploy it |
| Server logs / rate limiting | Many users can share one public IP (offices, CGNAT): don't assume 1 IP = 1 user |
| Cloud (AWS, Azure, GCP) | Private subnets reach the Internet through a **NAT gateway**; inbound needs a load balancer or public IP |
| Docker / VMs | Containers often sit behind NAT on the host; you **publish (forward) ports**, e.g. `docker run -p 8080:80` |
| Real-time apps (WebRTC, games) | Need STUN/TURN for NAT traversal |
| Webhooks to your laptop | Fail behind NAT unless you use a tunnel or port forwarding |

---

## 6. Important differences

### 6.1 Static vs dynamic vs PAT 🔴
(see table in 3.4)

### 6.2 NAT vs firewall 🟡
| | NAT | Firewall |
|---|---|---|
| Purpose | Translate addresses (save IPv4) | Allow / block traffic by rules (security) |
| Inspects traffic? | No (only rewrites headers) | Yes, by rules (address, port, state, sometimes content) |
| Controls outgoing traffic? | No | Yes, if configured |
| Needed in IPv6? | Not for saving addresses | Yes |

### 6.3 Port forwarding vs PAT 🟡
| | PAT | Port forwarding |
|---|---|---|
| Direction | Outgoing conversations (started inside) | Incoming conversations (started outside) |
| Rows created | Automatically, per conversation | Manually, a fixed rule |
| Type | Source NAT | Destination NAT |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "NAT, Network Address Translation, is a technique where a router rewrites the IP addresses in packet headers as they pass between a private network and the Internet. It lets many devices with private IP addresses share one public IP address, which saves scarce IPv4 addresses."

### 🗣️ 30-second answer: "What is NAT and why is it important?"
> "IPv4 has only about 4.3 billion addresses, so homes and offices use private addresses like 192.168.1.x, which aren't routed on the Internet. NAT runs on the router: when a device sends a packet out, the router replaces its private source IP, and usually the source port, with the router's public IP and a port, and saves the mapping in a NAT table. When the reply comes back, it looks up the table and translates it back to the right device. Home routers use PAT, where many devices share one public IP and are told apart by port numbers. The other types are static NAT, one-to-one fixed, and dynamic NAT, one-to-one from a pool. The side effects are that devices inside can't be reached from outside without port forwarding, and peer-to-peer apps need tricks like STUN and TURN. NAT hides internal addresses, but it is not a firewall, and IPv6 removes the need for it."

### ❓ Most asked questions
**Q1. What is NAT, and why is it important?** Router translates private IPs to a public IP and back. Lets many devices share one public IPv4 address; saved IPv4; lets private ranges be reused.

**Q2. What are private IP addresses, and what is NAT?** RFC 1918: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; used inside, not routed on the Internet. NAT swaps them for the public IP.

**Q3. Types of NAT?** Static (1:1 fixed, servers) · Dynamic (1:1 from a pool) · PAT / NAPT / NAT overload (many:1 using ports, home routers).

**Q4. What is PAT? How does a reply reach the right device?** Rewrites source IP **and port**; each conversation gets a unique public port in the table; the reply's destination port identifies the device.

**Q5. What is port forwarding?** A fixed rule sending traffic on a public port to an inside device and port. Needed because NAT drops unsolicited inbound traffic.

**Q6. Why does NAT break some peer-to-peer apps?** Both peers are behind NAT; inbound packets match no table row and are dropped. Fix: STUN + hole punching, or a TURN relay.

**Q7. Is NAT a firewall?** No. It hides addresses and drops unsolicited inbound traffic as a side effect, but doesn't apply security rules.

### 🔁 Follow-up questions
- "Which fields does NAT change?" → Out: source IP (+ source port with PAT). Back: destination IP (+ port). Checksums recalculated.
- "Why does 'what is my IP' differ from ipconfig?" → Private IP vs the public IP NAT put in the packet.
- "Where does NAT run?" → At the edge: home router, office router/firewall, ISP (CGNAT).
- "Does IPv6 need NAT?" → Not for saving addresses; use a firewall.
- "What is CGNAT?" → ISP-level NAT; many customers share one public IP; 100.64.0.0/10; common on mobile; no port forwarding.
- "How many devices can share one IP with PAT?" → Ports are 16 bits, so tens of thousands of conversations per public IP per protocol in theory; the router's limits apply.
- "What is NAT traversal?" → STUN, hole punching, TURN, ICE; for IPsec, UDP encapsulation.

### ⚠️ Common mistakes
- Saying NAT converts **domain names** to IPs. That's DNS.
- Saying NAT is a **firewall / security feature**.
- Saying home routers use **static** NAT. They use **PAT**.
- Forgetting **ports** in PAT.
- Saying the server sees your **private** IP.
- Thinking port forwarding works behind **CGNAT**.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- NAT works at the **network layer (layer 3)** (rewrites IP addresses); PAT also rewrites **transport-layer (layer 4)** ports.
- **RFC 3022** (2001) "Traditional NAT": **Basic NAT** (addresses only) and **NAPT** (addresses + TCP/UDP ports). **RFC 2663**: NAT terminology. **RFC 1918**: private ranges. **RFC 6598** (2012): `100.64.0.0/10` shared address space for CGN.
- NAT must recalculate the **IP header checksum** and the **TCP/UDP checksum** (which covers a pseudo-header containing the IP addresses).
- **STUN** = RFC 8489; **TURN** = RFC 8656 (an extension of STUN).
- Cisco terms: **inside local** (private address of the inside host), **inside global** (the public address it becomes), **outside global** (the remote host's real address).
- Port numbers are 16 bits (0–65535).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/14-nat/) | Voiced animations: why NAT exists, the NAT table step by step, PAT with three devices, static vs dynamic vs PAT, port forwarding, carrier-grade NAT, P2P with STUN and TURN |
| [Practical Networking: NAT article series](https://www.practicalnetworking.net/article-series/nat/) | Short articles with diagrams: Why NAT, NAT terminology, Static NAT, Static PAT, Dynamic PAT, Dynamic NAT. For more depth. |
| [APNIC blog: "Basic routing concepts, part 4: NATs aren't evil"](https://blog.apnic.net/2021/09/24/basic-routing-concepts-part-4-nats-arent-evil/) | Plain-English explanation of NAT tables, carrier-grade NAT, and why NAT is not a firewall. |
| [YouTube search: "NAT explained animation"](https://www.youtube.com/results?search_query=NAT+network+address+translation+explained+animation) | Animated NAT / PAT explainers. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **NAT** = router rewrites IP addresses between private and public. **Why:** IPv4 is scarce and private IPs (RFC 1918) can't go on the Internet.
2. **Out:** source private → public, saved in the **NAT table**. **Back:** destination public → private via the table. The server sees only the public IP.
3. **Types:** static (1:1 fixed) · dynamic (1:1 from a pool) · **PAT / NAPT / NAT overload** (many:1 using ports, home routers).
4. Inbound traffic with no row is **dropped** → **port forwarding**. **CGNAT** (100.64.0.0/10) = ISP-level NAT, no port forwarding. P2P needs **STUN** (hole punching) or **TURN** (relay).
5. NAT **hides** addresses but is **not a firewall**. IPv6 removes the need for NAT. IPs stay the same across hops **except at NAT**.

---

## 11. Practice
👉 Open [practice.md](practice.md). For the full question bank, use the website.
