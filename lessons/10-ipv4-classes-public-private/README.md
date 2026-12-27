<!-- Folder: Lesson 10 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The IPv4 address space cut into 5 classes | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#classes) |
| 2. Which class? Sorting addresses by their first octet | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#identify) |
| 3. Counting hosts: 2^h − 2 (network + broadcast) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#hosts) |
| 4. Network address and broadcast address (A, B, C examples) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#netbcast) |
| 5. Why classful addressing wasted addresses → CIDR | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#waste) |
| 6. Private IPs at home, one public IP outside (+ who assigns public IPs) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#public) |
| 7. Special addresses: loopback, broadcast, 0.0.0.0, APIPA | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#special) |
| 📋 **Question bank: 62 questions** (interview, drills, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/#practice) |

📄 Text versions: [questions.md](questions.md) (all 62 questions, no answers) · [practice.md](practice.md)

---

# Lesson 10: IPv4 Classes, Public vs Private IP (+ special addresses) 🔴 MUST LEARN

## 0. In one line
Old **classful addressing** split all IPv4 addresses into **5 classes (A–E)** by the **first octet**. Separately, some ranges are **private** (used only inside homes and offices, e.g. `192.168.x.x`), the rest are **public** (unique on the Internet), and a few addresses are **special** (`127.0.0.1`, `0.0.0.0`, `255.255.255.255`, `169.254.x.x`).

> Connects to Lesson 9: an IPv4 address is **32 bits**, written as **4 octets** (numbers 0–255), e.g. `192.168.1.5`. Here we learn how that address space is divided and which addresses are special.

> 📌 **Asked as:** "What are IP classes and how can you identify the IP class of a given IP address?" and "What is meant by 127.0.0.1 and localhost?" (Software Testing Help) · "What is the difference between Public and Private IP addresses?" (underratedcoder, computernetworkingnotes) · "What are Private IP addresses, and What is NAT?" (Tecmint) · "A Windows computer has an address beginning with 169.254. What does it mean?" (computernetworkingnotes). underratedcoder lists "IP classes/subnetting basics" as an interview focus for TCS, Infosys, Wipro, Cognizant, Capgemini and Accenture.

---

## 1. What is it? 🔴

**Terms first**
- **Octet** = one of the 4 numbers in an IPv4 address (8 bits, value 0–255).
- **Network part** = the bits that name the network (like a street name).
- **Host part** = the bits that name one device inside that network (like a house number).
- **Classful addressing** = the original (1981) scheme where the **first octet** decides the class, and the class decides how many octets are network and how many are host.

| Class | First octet | Leading bits | Network . Host | Default mask (fact only) | Networks | Usable hosts per network | Used for |
|---|---|---|---|---|---|---|---|
| **A** | **1 – 126** (0 and 127 reserved) | `0` | N.H.H.H | 255.0.0.0 (/8) | 126 (2⁷ − 2) | **16,777,214** (2²⁴ − 2) | Very large networks |
| **B** | **128 – 191** | `10` | N.N.H.H | 255.255.0.0 (/16) | 16,384 (2¹⁴) | **65,534** (2¹⁶ − 2) | Medium networks |
| **C** | **192 – 223** | `110` | N.N.N.H | 255.255.255.0 (/24) | 2,097,152 (2²¹) | **254** (2⁸ − 2) | Small networks |
| **D** | **224 – 239** | `1110` | no split | none | – | – | **Multicast** (one → group) |
| **E** | **240 – 255** | `1111` | no split | none | – | – | **Reserved / experimental** |

> 🟡 The **default mask** (subnet mask) is just a fact to remember here. What a mask means and how to calculate with it is **Lesson 11**.
>
> 🟡 Sources differ on Class A networks: by bits there are **2⁷ = 128**, but networks 0 and 127 are reserved, so most interview answers say **126**. If an MCQ has only 128, it is counting all of them.

**Size picture:** Class A = **half** of all addresses, B = **a quarter**, C = **an eighth**, D and E = a sixteenth each.

**Memory trick for first octets:** **1 – 126 – 128 – 191 – 192 – 223 – 224 – 239 – 240 – 255**. Each class starts one after the previous ends (127 is skipped: loopback).

---

## 2. Why do we need it? 🔴

**Why classes?** In the early Internet, routers needed a simple way to know which part of an address is the network. With classes, the **first few bits tell the router the size** of the network, no extra information needed.

**Why private IPs?** IPv4 has only **2³² ≈ 4.3 billion** addresses. There are far more phones, laptops, TVs and servers than that. So **RFC 1918** (RFC = "Request for Comments", the documents that define Internet standards) set aside three ranges that anyone can reuse **inside** their own network. In RFC 1918's words, the purpose is "to conserve the globally unique address space by not using it where global uniqueness is not required".

**Why special addresses?** Some jobs need fixed, well-known addresses: talking to yourself (loopback), "I don't have an address yet" (0.0.0.0), "everyone on this network" (broadcast), and "DHCP failed, give me something" (169.254).

---

## 3. How does it work?

### 3.1 Identify the class 🔴
Look at the **first octet only**:
```
 1 – 126   → Class A        (binary starts 0...)
 128 – 191 → Class B        (binary starts 10...)
 192 – 223 → Class C        (binary starts 110...)
 224 – 239 → Class D        (binary starts 1110...)  multicast
 240 – 255 → Class E        (binary starts 1111...)  reserved
 127       → loopback (special, not a normal Class A host)
```
Examples: `10.1.2.3` → A · `150.10.20.30` → B (150 = **10**010110) · `200.1.1.1` → C · `230.0.0.5` → D · `245.1.1.1` → E · `8.8.8.8` (Google public DNS) → A.

### 3.2 Hosts per network: 2ʰ − 2 🔴
With **h host bits** there are **2ʰ** addresses, but 2 cannot be given to devices:
- **All host bits 0 → network address** (the name of the network, used in routing tables).
- **All host bits 1 → broadcast address** (send to every device in that network).

```
 Class C network 192.168.1.0
 .0      .1  .2  .3  ...  .253  .254   .255
 [NET]   [------ 254 usable hosts ------] [BCAST]
```
So Class C: 2⁸ − 2 = **254**; Class B: 2¹⁶ − 2 = **65,534**; Class A: 2²⁴ − 2 = **16,777,214**.

**Number of networks** (bits left after the leading class bits): A: 7 bits → 128 − 2 = **126**; B: 14 bits → **16,384**; C: 21 bits → **2,097,152**.

### 3.3 Network and broadcast address of a classful network 🔴
Rule: **host part all 0s = network address; host part all 1s (255) = broadcast address.**

| Host address | Class | Network address | Broadcast address | Usable range |
|---|---|---|---|---|
| 192.168.1.25 | C (N.N.N.H) | 192.168.1.0 | 192.168.1.255 | 192.168.1.1 – 192.168.1.254 |
| 172.16.5.4 | B (N.N.H.H) | 172.16.0.0 | 172.16.255.255 | 172.16.0.1 – 172.16.255.254 |
| 10.25.3.7 | A (N.H.H.H) | 10.0.0.0 | 10.255.255.255 | 10.0.0.1 – 10.255.255.254 |

### 3.4 Why classful was wasteful → CIDR 🔴
- Block sizes were fixed: **254**, **65,534** or **16,777,214** hosts. Nothing in between.
- A company with **300** devices: Class C is too small, so it gets a Class B → **65,234 addresses wasted** (over 99%).
- Only 16,384 Class B networks existed. Addresses ran out fast.
- **1993:** classful addressing was replaced by **CIDR** (Classless Inter-Domain Routing), where a block can be almost any size. **→ Lesson 11.**
- Classes are obsolete in real networks but are **still asked** in interviews and MCQs.

### 3.5 Public vs private IP 🔴
**Private ranges (RFC 1918):**

| Range | Prefix | Size | Classful view |
|---|---|---|---|
| **10.0.0.0 – 10.255.255.255** | 10.0.0.0/8 | 16,777,216 addresses | 1 Class A network |
| **172.16.0.0 – 172.31.255.255** | 172.16.0.0/12 | 1,048,576 addresses | 16 Class B networks |
| **192.168.0.0 – 192.168.255.255** | 192.168.0.0/16 | 65,536 addresses | 256 Class C networks |

- **Private IP** = used only inside a home/office network. Can be **reused** in every network. Internet routers **do not route** them.
- **Public IP** = **globally unique**, reachable on the Internet. Your router's outside address, Google's servers, etc.
- ⚠️ Trap: `172.32.0.1` and `172.15.0.1` are **public** (only 172.**16** to 172.**31** is private). `192.169.1.1` is public too.

**Who assigns public IPs?** (keep it simple)
```
 IANA (global pool)  →  5 Regional Internet Registries  →  ISPs / large organisations  →  your router
                        (APNIC for Asia-Pacific incl. India;   (e.g. Jio, Airtel)
                         also ARIN, RIPE NCC, LACNIC, AFRINIC)
```
- **IANA** = Internet Assigned Numbers Authority. Its free pool of IPv4 blocks ran out on **3 February 2011**, when it handed its last blocks to the five registries.

**Why does my laptop show 192.168.x.x but "what is my IP" shows something else?**
```
 Laptop 192.168.1.5 ─┐
 Phone  192.168.1.6 ─┼── Router ── public IP 203.0.113.25 ── Internet
 TV     192.168.1.7 ─┘  (inside: 192.168.1.1)
```
- `ipconfig` shows your **private** IP (given by your router).
- A "what is my IP" website sees the **public** IP of your router, because the router replaces your private source address with its public one. This is **NAT** (Network Address Translation) → **Lesson 14**.
- All devices at home share that **one** public IP.
- (203.0.113.25 is from a range reserved for documentation examples, used here so it is not anyone's real address.)
- 🟢 Many ISPs (especially mobile) share one public IP among many customers too, so even your router may get a non-public address.

### 3.6 Special addresses 🔴
| Address | Name | What it means / where you see it |
|---|---|---|
| **127.0.0.0 – 127.255.255.255** (127.0.0.1) | **Loopback** (localhost) | Packet never leaves your machine. `ping 127.0.0.1` tests your own network stack; `http://localhost:3000` reaches your own dev server. |
| **0.0.0.0** | "This host" / unspecified | "I don't have an address yet": used as the source by a device asking DHCP for an address. In server configs, "listen on all my addresses". 🟡 In routing tables, 0.0.0.0/0 means the default route. |
| **255.255.255.255** | **Limited broadcast** | All devices on **this local network**. Routers **do not forward** it. |
| **169.254.0.0 – 169.254.255.255** | **APIPA** / link-local | Device asked for an address with **DHCP** (Dynamic Host Configuration Protocol, which hands out IPs automatically) and got **no reply**, so it gave itself one. Works only on the local link: **no Internet**. |
| Network's last address, e.g. 192.168.1.255 | Directed broadcast | All hosts of **that** network (from 3.3). |

- **APIPA** = "Automatic Private IP Addressing" (Microsoft's name). The standard (RFC 3927) says a device picks an address from **169.254.1.0 to 169.254.254.255**; the first and last 256 addresses are reserved.

---

## 4. Real-world example: your home Wi-Fi
1. You connect your laptop to home Wi-Fi. It has no address yet (0.0.0.0) and asks the router's DHCP server.
2. The router gives it **192.168.1.5** (private, Class C range).
3. You open YouTube. The router swaps 192.168.1.5 for its **public IP** (NAT) and sends the request out.
4. If the router's DHCP were broken, the laptop would show **169.254.x.x** and you would have **no Internet**: the classic "connected, no Internet" situation.

---

## 5. Practical relevance (for a software engineer)
| Situation | What it means |
|---|---|
| `ipconfig` / `ip a` shows 192.168.x.x or 10.x.x.x | You are on a private network behind a router |
| `localhost:3000` / `127.0.0.1:8080` | Your app running on your own machine (loopback) |
| Server listens on `0.0.0.0:8080` | Accepts connections on every network interface, not only localhost. Listening on `127.0.0.1` means only your machine can connect. |
| Laptop shows 169.254.x.x | DHCP failed: check router / cable / Wi-Fi |
| Docker containers get 172.17.x.x by default | Docker's default bridge network uses a private range |
| Cloud networks (e.g. an AWS VPC) use 10.x.x.x / 172.31.x.x | Servers talk privately; only load balancers get public IPs |

---

## 6. Important differences

### 6.1 Public vs private IP 🔴
| Feature | Public IP | Private IP |
|---|---|---|
| Scope | Whole Internet | Only inside one home/office network |
| Unique? | **Globally unique** | Unique only inside its network; reused everywhere |
| Routed on the Internet? | Yes | **No** |
| Who assigns it | ISP (from IANA → registry) | Your router (DHCP) or network admin |
| Ranges | Everything not reserved | 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 |
| Cost | Limited, paid for via ISP | Free |
| Example | 8.8.8.8 | 192.168.1.5 |

### 6.2 Network address vs broadcast address 🟡
| | Network address | Broadcast address |
|---|---|---|
| Host bits | All **0** | All **1** |
| Example (192.168.1.0 network) | 192.168.1.0 | 192.168.1.255 |
| Use | Names the network (routing tables) | Send to every host in the network |
| Can a device use it? | No | No |

### 6.3 Loopback vs private IP 🟡
- **127.0.0.1** never leaves your machine; only you can reach it.
- **192.168.1.5** is reachable by every device on your home network.

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "In classful addressing, IPv4 addresses are divided into five classes by the first octet: Class A is 1 to 126, B is 128 to 191, C is 192 to 223, D (224 to 239) is multicast and E (240 to 255) is reserved. Private IPs are the RFC 1918 ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16, used inside local networks and not routed on the Internet; public IPs are globally unique and assigned through ISPs."

### 🗣️ 30-second answer: "Public vs private IP?"
> "A public IP is globally unique and reachable on the Internet; it's assigned by your ISP, which gets its blocks from a regional registry under IANA. A private IP comes from the reserved ranges 10.x.x.x, 172.16 to 172.31, and 192.168.x.x. These can be reused in every home and office and are not routed on the Internet. That's why my laptop shows 192.168.1.5 while 'what is my IP' shows my router's public IP: the router uses NAT to share one public address among all devices. Private ranges exist because IPv4 has only about 4.3 billion addresses."

### ❓ Most asked questions
**Q1. What are IP classes? How do you identify the class of an IP?** Look at the first octet: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255 (leading bits 0, 10, 110, 1110, 1111).

**Q2. What is the difference between public and private IP addresses?** Public = globally unique, routable, given by ISP. Private = RFC 1918 ranges, reused inside networks, not routable.

**Q3. What are the private IP ranges?** 10.0.0.0–10.255.255.255, 172.16.0.0–172.31.255.255, 192.168.0.0–192.168.255.255.

**Q4. What is 127.0.0.1 / localhost?** The loopback address; traffic never leaves the machine. Used to test the TCP/IP stack and reach local services.

**Q5. A computer has a 169.254.x.x address. What does it mean?** APIPA: it could not get an address from a DHCP server, so it assigned itself a link-local address. Local link only, no Internet.

**Q6. How many hosts in a Class C network? Why minus 2?** 254 = 2⁸ − 2; the network address and the broadcast address cannot be assigned.

**Q7. What are Class D and Class E used for?** D = multicast; E = reserved/experimental.

**Q8. Why was classful addressing replaced?** Fixed block sizes wasted addresses (300 hosts → Class B → 65,000+ unused). Replaced by CIDR in 1993.

### 🔁 Follow-up questions
- "Why is 127 not in Class A's usable range?" → The whole 127.0.0.0/8 block is reserved for loopback.
- "Is 172.32.1.1 private?" → No. Only 172.16–172.31 is private.
- "Can two homes use the same private IP?" → Yes; private IPs only need to be unique inside one network. NAT handles the Internet side.
- "Then how does a private device reach the Internet?" → Through NAT on the router (Lesson 14).
- "What is 0.0.0.0?" → "This host / no address yet"; also "all interfaces" when a server listens on it.
- "Difference between 255.255.255.255 and 192.168.1.255?" → Limited broadcast (this network, never forwarded) vs directed broadcast of the 192.168.1.0 network.
- "Who assigns public IP addresses?" → IANA → regional registries (APNIC for India) → ISPs → customers.

### ⚠️ Common mistakes
- Saying Class A is **1–127** for hosts. 127 is **loopback**.
- Saying **172.0.0.0–172.255.255.255** is private. Only **172.16–172.31**.
- Forgetting the **− 2** in the hosts formula (Class C has 254 usable, not 256).
- Mixing up **network address** (host bits 0) and **broadcast address** (host bits 1).
- Thinking a 169.254 address means "connected to the Internet". It means **DHCP failed**.
- Saying "private IPs are more secure because they are encrypted". Private just means **not routed on the Internet**; nothing is encrypted.
- Teaching subnet-mask math here: that is **Lesson 11** (CIDR).

---

## 8. 🎯 GATE / Govt exam corner (read once)
- Classful addressing came with **RFC 791 (1981)**; **CIDR** replaced it in **1993**.
- Total addresses per class: A = 2³¹ (half of 2³²), B = 2³⁰, C = 2²⁹, D = 2²⁸, E = 2²⁸.
- Class D (multicast) is **224.0.0.0/4**; Class E (reserved) is **240.0.0.0/4**.
- 🟢 **100.64.0.0/10** is "shared address space" (RFC 6598), used by ISPs for carrier-grade NAT. It is **not** one of the RFC 1918 private ranges.
- 🟢 **192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24** are reserved for documentation examples (RFC 5737).
- Typical MCQ: "Which is a private address? (a) 172.32.1.1 (b) 172.20.1.1 (c) 192.169.1.1 (d) 11.0.0.1" → (b).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/) | Voiced animations: class bands, a "which class?" sorter, counting hosts, network/broadcast addresses, the waste problem, a home network behind one public IP, loopback and APIPA |
| [IANA IPv4 Special-Purpose Address Registry](https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml) | The official table of special ranges (private, loopback, link-local, broadcast). Good for checking any range. |
| [Cloudflare Learning: What is my IP address?](https://www.cloudflare.com/learning/security/glossary/ip-address/) | Plain-English explanation of IP addresses and what a "what is my IP" page shows |
| [YouTube search: public vs private IP address](https://www.youtube.com/results?search_query=public+vs+private+IP+address+explained) | Animated explainers. ⚠️ **Search link**: a specific video was not verified. |
| [YouTube search: IP address classes A B C D E](https://www.youtube.com/results?search_query=IPv4+address+classes+A+B+C+D+E+explained) | Class tables explained. ⚠️ **Search link**. |

---

## 10. Quick revision
1. **First octet → class:** A 1–126 · B 128–191 · C 192–223 · D 224–239 (multicast) · E 240–255 (reserved). Leading bits 0 / 10 / 110 / 1110 / 1111.
2. **Hosts = 2ʰ − 2** (network + broadcast address removed): A 16,777,214 · B 65,534 · C 254.
3. **Network address** = host bits all 0; **broadcast** = host bits all 1. Classful was wasteful → **CIDR (1993, Lesson 11)**.
4. **Private (RFC 1918):** 10.0.0.0/8 · 172.16.0.0–172.31.255.255 · 192.168.0.0/16. Not routed; reused everywhere; reach the Internet via **NAT** (Lesson 14).
5. **Special:** 127.0.0.1 loopback · 0.0.0.0 "this host / none yet" · 255.255.255.255 limited broadcast · 169.254.x.x APIPA (DHCP failed).

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/10-ipv4-classes-public-private/questions.html).
