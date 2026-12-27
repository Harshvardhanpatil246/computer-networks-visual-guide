<!-- Folder: Lesson 11 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why we subnet: one flat network vs 4 floor subnets | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#why) |
| 2. The subnet mask: network bits vs host bits (sliding /24 → /26 → /16) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#mask) |
| 3. Why CIDR replaced classful addressing | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#cidr) |
| 4. Bitwise AND: IP AND mask = network address | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#and) |
| 5. Same subnet → direct; different → default gateway | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#gateway) |
| 6. Block-size method: network, broadcast, hosts for 192.168.1.130/26 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#calc) |
| 7. Dividing 192.168.1.0/24 into 4 floor subnets (+ AWS VPC) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#divide) |
| 📋 **Question bank: 63 questions** (interview, calculations, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

---

# Lesson 11: Subnetting, Subnet Mask, CIDR 🟡 IMPORTANT (🎯 numericals for GATE / Govt)

## 0. In one line
**Subnetting** means **cutting one big network into smaller networks (subnets)**. The **subnet mask** (or the **CIDR prefix** like **/24**) tells every device **which part of an IP address is the network and which part is the host**.

> Connects to Lessons 9–10: an IPv4 address is **32 bits**, written as 4 numbers (octets) like `192.168.1.130`, and each class has a default mask (Class C = `255.255.255.0`). This lesson shows **what the mask actually does** and how to **calculate** with it.

> 📌 **Asked as:** "What is a subnet mask, and what does /24 mean?" (Tecmint) · "What does a subnet mask do?" (Wipro list, heynatively) · "Explain the concept of subnetting and its use in networking." (Cognizant GenC list, placementpreparation.io) · "What is subnetting?" and "What is a subnet mask?" (GUVI) · "How many usable hosts are in a /26?" and "How do you split 192.168.10.0/24 into four subnets?" (Masai School fresher list).

**Words used in this lesson (read first):**
| Word | Meaning |
|---|---|
| **Bit** | A single 0 or 1. An IPv4 address has 32 bits. |
| **Octet** | A group of 8 bits, written as one number 0–255. `192.168.1.130` has 4 octets. |
| **Network part** | The bits that say **which network** (like the street name). |
| **Host part** | The bits that say **which device** on that network (like the house number). |
| **Host** | Any device with an IP address: laptop, phone, printer, server. |
| **Broadcast** | A message sent to **every** device on the network at once. |
| **Router** | The device that connects different networks and forwards packets between them. |

---

## 1. What is it? 🔴

### 1.1 Subnet and subnetting
- A **subnet** (sub-network) is a **smaller network inside a bigger network**.
- **Subnetting** = dividing one network into several subnets by **borrowing bits from the host part** and using them as extra network bits.

```
        One big network: 192.168.1.0/24 (254 devices)
 ┌──────────────────────────────────────────────────────┐
 │  everyone shares one broadcast domain                │
 └──────────────────────────────────────────────────────┘
                        │ subnetting
                        ▼
 ┌────────────┐┌────────────┐┌────────────┐┌────────────┐
 │ Floor 1    ││ Floor 2    ││ Floor 3    ││ Floor 4    │
 │ .0/26      ││ .64/26     ││ .128/26    ││ .192/26    │
 │ 62 hosts   ││ 62 hosts   ││ 62 hosts   ││ 62 hosts   │
 └────────────┘└────────────┘└────────────┘└────────────┘
```

### 1.2 Subnet mask 🔴
- A **subnet mask** is a 32-bit number that sits next to an IP address.
- **1s in the mask = network part. 0s = host part.** The 1s always come first, then the 0s.
- Written in dotted form like an IP: `255.255.255.0`.

```
 IP address : 11000000.10101000.00000001.10000010   = 192.168.1.130
 Mask (/24) : 11111111.11111111.11111111.00000000   = 255.255.255.0
              └──────── network (24 bits) ───────┘└ host ┘
```
- `255` = `11111111` (8 ones). `0` = `00000000`. So `255.255.255.0` = 24 ones followed by 8 zeros.

### 1.3 CIDR notation (/n) 🔴
- **CIDR** = **Classless Inter-Domain Routing** (often said "cider").
- Instead of writing the mask, write **"/ number of 1s"** after the address: `192.168.1.0/24` means the first **24 bits** are the network.
- `/n` is called the **prefix length**.

| Prefix | Mask | Why |
|---|---|---|
| /8 | 255.0.0.0 | 8 ones |
| /16 | 255.255.0.0 | 16 ones |
| /24 | 255.255.255.0 | 24 ones |
| /26 | 255.255.255.192 | 24 ones + `11000000` (=192) |

**Converting a partial octet:** the values of the 8 bit positions are `128 64 32 16 8 4 2 1`. Add the ones: `11000000` = 128 + 64 = **192**; `11100000` = 128+64+32 = **224**.
> Only these numbers can appear in a mask octet: **0, 128, 192, 224, 240, 248, 252, 254, 255**.

---

## 2. Why do we need it? 🔴

**Problem:** imagine one office with 250 devices all in one flat network.
- Every **broadcast** (for example, a device shouting "who has this IP address?") reaches **all 250 devices**. More devices = more noise = slower network.
- HR, Finance and guest Wi-Fi are all mixed together. A guest laptop can directly reach the payroll server.
- Old **classful** addressing gave fixed sizes (Class C = 254 hosts, Class B = 65,534 hosts). A company needing 500 addresses had to take a Class B and **waste about 65,000 addresses**.

**Subnetting and CIDR solve this:**
| Benefit | How |
|---|---|
| **Smaller broadcast domains** | A broadcast stays inside its own subnet, so less traffic for everyone. |
| **Organisation** | One subnet per department / floor / building. Easier to manage and troubleshoot. |
| **Security** | Traffic between subnets must go through a **router or firewall**, where rules can block it (guests can't reach Finance). |
| **Less address waste** | Give each group a block of the right size (CIDR), not a fixed class. |
| **Smaller routing tables** 🟢 | With CIDR, many small networks can be advertised as one bigger block (route aggregation, section 6.4). |

### Why CIDR replaced classful addressing 🟡
- **Classful** = the size of the network was fixed by the first bits of the address (Class A /8, B /16, C /24). Too big or too small: lots of waste.
- **CIDR** (introduced in **1993**) = **classless**: the prefix can be **any length** (/20, /23, /27…), written explicitly with the address. You pick the size you need.
- It also lets routers **combine** many networks into one route, which slowed down the growth of Internet routing tables.

---

## 3. How does it work?

### 3.1 How a device uses the mask: the bitwise AND 🔴
**Bitwise AND** compares two bits: the result is **1 only if both bits are 1**, otherwise 0.
```
 1 AND 1 = 1      1 AND 0 = 0      0 AND 1 = 0      0 AND 0 = 0
```
**IP address AND mask = network address.** The 255 parts copy the IP unchanged; the 0 parts become 0; only the "partial" octet needs binary.

Example: `192.168.1.130/26` (mask `255.255.255.192`)
```
 192 .168 .  1 . 130   →   last octet 130 = 1 0 0 0 0 0 1 0
 255 .255 .255 . 192   →   last octet 192 = 1 1 0 0 0 0 0 0
 ───────────────────       AND           = 1 0 0 0 0 0 0 0 = 128
 192 .168 .  1 . 128   ←  network address
```

### 3.2 Same network, or send to the default gateway? 🔴
- **Default gateway** = the IP address of the **router on your own subnet**. Any packet going to **another network** is handed to this router. (Your home Wi-Fi router is usually the default gateway, often an address like `192.168.1.1`.)
- Before sending, a device does this:
```
 my network     = my IP   AND my mask
 their network  = dest IP AND my mask
 if equal  → same subnet  → send directly (through the switch)
 else      → different    → send to the default gateway (router)
```
Example: laptop `192.168.1.130/26`, gateway `192.168.1.129`.
| Destination | Dest AND mask | Result |
|---|---|---|
| Printer `192.168.1.150` | 192.168.1.128 | Same as mine → **direct** |
| PC `192.168.1.70` | 192.168.1.64 | Different → **via gateway** (yes, even though it also starts with 192.168.1!) |
| Server `8.8.8.8` (Internet) | 8.8.8.0 | Different → **via gateway** |

### 3.3 Calculating network, broadcast, first/last host 🔴
**Formulas** (h = number of host bits = 32 − prefix):
- Total addresses in a subnet = **2^h**
- **Usable hosts = 2^h − 2** (the first address is the **network address**, the last is the **broadcast address**; neither is given to a device)
- **Block size** (in the partial octet) = **256 − mask octet**. Subnets start at multiples of the block size.

**Steps for any IP/prefix (the block-size method):**
1. Find the **interesting octet**: the one where the mask is not 255 or 0.
2. Block size = 256 − mask value in that octet.
3. Network address = the multiple of the block size **at or just below** the IP's value in that octet.
4. Broadcast = next network − 1.
5. First host = network + 1. Last host = broadcast − 1.

**Worked example 1: `192.168.1.130/26`**
```
 Mask        : /26 = 255.255.255.192     → interesting octet = 4th
 Block size  : 256 − 192 = 64            → subnets start at 0, 64, 128, 192
 130 lies in : 128 … 191
 Network     : 192.168.1.128
 Broadcast   : 192.168.1.191   (next network 192 − 1)
 First host  : 192.168.1.129
 Last host   : 192.168.1.190
 Usable hosts: 2^6 − 2 = 62
```
**Worked example 2: `200.10.5.77/27`**
```
 Mask 255.255.255.224 → block 32 → subnets 0, 32, 64, 96 …
 77 lies in 64 … 95
 Network 200.10.5.64 · Broadcast 200.10.5.95 · Hosts .65 – .94 · 2^5 − 2 = 30 usable
```

### 3.4 Dividing 192.168.1.0/24 into 4 subnets 🔴
1. How many bits to borrow? Need 4 subnets → **2^n ≥ 4 → n = 2**.
   **Number of subnets = 2^(borrowed bits).**
2. New prefix = 24 + 2 = **/26** → mask `255.255.255.192`.
3. Block size = 256 − 192 = **64**.
4. Write the subnets:

| Subnet | Network | First host | Last host | Broadcast | Usable |
|---|---|---|---|---|---|
| 1 (Floor 1) | 192.168.1.0/26 | .1 | .62 | .63 | 62 |
| 2 (Floor 2) | 192.168.1.64/26 | .65 | .126 | .127 | 62 |
| 3 (Floor 3) | 192.168.1.128/26 | .129 | .190 | .191 | 62 |
| 4 (Floor 4) | 192.168.1.192/26 | .193 | .254 | .255 | 62 |

> Each borrowed bit **doubles** the number of subnets and **halves** the size of each one. Two /25s fit in a /24, four /26s, eight /27s.

### 3.5 Cheat table: /24 to /30 🔴 (learn this)
| Prefix | Mask | Last octet in binary | Block size | Total addresses | Usable hosts | Subnets in a /24 |
|---|---|---|---|---|---|---|
| /24 | 255.255.255.0 | 00000000 | 256 | 256 | 254 | 1 |
| /25 | 255.255.255.128 | 10000000 | 128 | 128 | 126 | 2 |
| /26 | 255.255.255.192 | 11000000 | 64 | 64 | 62 | 4 |
| /27 | 255.255.255.224 | 11100000 | 32 | 32 | 30 | 8 |
| /28 | 255.255.255.240 | 11110000 | 16 | 16 | 14 | 16 |
| /29 | 255.255.255.248 | 11111000 | 8 | 8 | 6 | 32 |
| /30 | 255.255.255.252 | 11111100 | 4 | 4 | 2 | 64 |

**How to pick a size:** "I need 50 hosts" → smallest h with 2^h − 2 ≥ 50 → h = 6 (62) → prefix = 32 − 6 = **/26**.

### 3.6 /30, /31 and /32 🟢
- **/30** (2 usable hosts) was the classic choice for a **point-to-point link** between two routers.
- **/31** (2 addresses, no network/broadcast address) can be used on point-to-point links (defined in RFC 3021), saving addresses.
- **/32** = exactly one address (one single host), used for example in firewall rules.

---

## 4. Real-world example: an office with 4 floors
- The company gets `192.168.1.0/24` for its office.
- IT creates 4 subnets, one per floor (table in 3.4). The router has one gateway address in each subnet (for example `.1`, `.65`, `.129`, `.193`).
- A broadcast on Floor 2 stays on Floor 2.
- The firewall rule "Floor 4 (guest Wi-Fi) may not reach Floor 3 (Finance)" is easy, because they are different subnets and traffic must pass the router.

---

## 5. Practical relevance (for a software engineer)
- **Cloud (AWS VPC)** 🟡: a **VPC** (Virtual Private Cloud) is your private network in AWS, given as a CIDR block like `10.0.0.0/16`. You split it into **subnets** like `10.0.1.0/24`.
  - **Public subnet** = has a route to an **internet gateway** (web servers, load balancers).
  - **Private subnet** = no direct route to the internet gateway (databases, internal services).
  - AWS allows subnet sizes from **/16 to /28** and **reserves 5 addresses** in every subnet (the network address, the next three, and the last one), so a /24 subnet gives **251** usable addresses in AWS, not 254.
- **Security groups / firewall rules** use CIDR: `0.0.0.0/0` = any address; `10.0.0.0/16` = the whole VPC; `203.0.113.5/32` = one IP.
- **Docker / Kubernetes** networks are also defined with CIDR ranges. Overlapping ranges cause "can't connect" bugs.
- **`ipconfig` / `ip a`** show your IP, subnet mask (or /prefix) and default gateway.

---

## 6. Important differences

### 6.1 Classful vs Classless (CIDR) 🟡
| Feature | Classful | Classless (CIDR) |
|---|---|---|
| Network size | Fixed by class (A /8, B /16, C /24) | Any prefix length (/20, /23, /27…) |
| Mask | Implied by the first bits of the address | Written explicitly (/n or mask) |
| Address waste | High | Low (right-sized blocks) |
| Route aggregation | Not possible | Possible (supernetting) |
| Used today | No (history and exams) | Yes, everywhere |

### 6.2 Subnet mask vs default gateway 🟡
| | Subnet mask | Default gateway |
|---|---|---|
| What it is | A 32-bit pattern (e.g. 255.255.255.0) | An IP address of a router (e.g. 192.168.1.1) |
| Job | Splits an IP into network and host parts; decides "local or not" | Where to send packets meant for other networks |

### 6.3 Subnetting vs supernetting 🟢
| Subnetting | Supernetting (route aggregation) |
|---|---|
| One big network → many small ones | Many small networks → one bigger route |
| Borrow host bits (prefix gets **longer**, /24 → /26) | Give back network bits (prefix gets **shorter**, 4 × /24 → /22) |
| Used inside an organisation | Used by routers / ISPs to shrink routing tables |

Example: `200.1.0.0/24`, `200.1.1.0/24`, `200.1.2.0/24`, `200.1.3.0/24` → one route **`200.1.0.0/22`**.

### 6.4 VLSM 🟢 (awareness)
- **VLSM** = **Variable Length Subnet Masking**: subnets of **different sizes** inside the same network, so each group gets just what it needs.
- Example from `192.168.1.0/24`: 100 hosts → `.0/25`, 50 hosts → `.128/26`, 20 hosts → `.192/27`, a router link → `.224/30`. Always allocate the **biggest** subnet first.

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Subnetting is dividing one IP network into smaller networks called subnets. The subnet mask tells which bits of an IP address are the network part and which are the host part: the 1s are network bits, the 0s are host bits. In CIDR notation we just write the number of network bits, like /24, which equals 255.255.255.0."

### 🗣️ 30-second answer: "What is a subnet mask and what does /24 mean?"
> "A subnet mask is a 32-bit number that splits an IP address into a network part and a host part. A device ANDs its IP with the mask to get its network address, and does the same with the destination: if they match, it sends directly; if not, it sends the packet to the default gateway. /24 is CIDR notation meaning the first 24 bits are the network, so the mask is 255.255.255.0, leaving 8 host bits: 256 addresses, 254 usable, because the first is the network address and the last is the broadcast. We subnet to reduce broadcast traffic, organise and secure departments, and avoid wasting addresses."

### ❓ Most asked questions
**Q1. What is subnetting? Why is it used?** Dividing a network into smaller subnets; smaller broadcast domains, organisation, security, less waste.

**Q2. What is a subnet mask / what does it do?** Marks network bits (1s) vs host bits (0s); used with AND to find the network address and decide local vs gateway.

**Q3. What does /24 mean?** 24 network bits → 255.255.255.0 → 254 usable hosts.

**Q4. How many usable hosts in a /26?** 2^6 − 2 = 62.

**Q5. Split 192.168.1.0/24 into 4 subnets.** Borrow 2 bits → /26, block 64 → .0, .64, .128, .192.

**Q6. What is CIDR and why did it replace classes?** Classless addressing with any prefix length; stops waste and allows route aggregation.

**Q7. What is a default gateway?** The router's IP on your subnet; used for any destination outside your subnet.

**Q8. Why subtract 2?** First address = network address, last = broadcast address.

### 🔁 Follow-up questions
- "How many /26 subnets fit in a /24?" → 4 (2 borrowed bits). Two /25s, eight /27s.
- "192.168.1.70 and 192.168.1.130 with mask /26: same subnet?" → No (.64 vs .128 networks), so they talk through the router.
- "What mask would you use for 50 hosts?" → /26 (62 hosts).
- "What is 255.255.240.0 as a prefix?" → /20 (240 = 11110000 → 16 + 4 = 20).
- "Why does AWS give only 251 usable IPs in a /24 subnet?" → AWS reserves 5 addresses per subnet.
- "What's a /30 used for?" → Point-to-point router links (2 hosts). /31 can also be used there.

### ⚠️ Common mistakes
- Saying a /24 has **256 usable** hosts. It has 256 addresses, **254 usable**.
- Thinking "same first three numbers = same network". It depends on the **mask** (.70 and .130 are different /26 subnets).
- Writing an invalid mask like `255.255.255.100`. Mask octets can only be 0, 128, 192, 224, 240, 248, 252, 254, 255.
- Mixing up **block size** (addresses per subnet) with **usable hosts** (block − 2).
- Using the network or broadcast address as a device's IP.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **Hosts:** usable = 2^(32 − n) − 2. **Subnets:** 2^(borrowed bits).
  - Older textbooks sometimes use **2^n − 2 subnets** (they did not allow the first and last subnet, "subnet zero" and "all-ones subnet"). Modern practice uses **2^n**. Read the question's wording/options carefully.
- **Numerical 1:** Mask 255.255.240.0 → /20 → hosts = 2^12 − 2 = **4094**.
- **Numerical 2:** `172.16.45.14/20` → 3rd octet block = 256 − 240 = 16 → 45 lies in 32–47 → network **172.16.32.0**, broadcast **172.16.47.255**, hosts 172.16.32.1 – 172.16.47.254.
- **Numerical 3:** A Class B network needs **64 subnets** → borrow 6 bits → /22 → mask **255.255.252.0**, 2^10 − 2 = 1022 hosts per subnet.
- **Numerical 4:** Class C with mask 255.255.255.248 → 5 borrowed bits → **32 subnets**, **6 hosts** each.
- **Numerical 5:** Is `192.168.1.255/23` a valid host address? /23 → network 192.168.0.0, broadcast 192.168.1.255 → **No, it is the broadcast**. But `192.168.0.255/23` **is** a valid host.
- **Numerical 6:** Supernet `200.1.0.0/24 … 200.1.3.0/24` (4 networks) → **200.1.0.0/22**.
- **Longest prefix match** 🟢: when a router has several matching routes, it uses the one with the **longest prefix** (most specific). Routing itself is a later lesson.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/) | Voiced animations: why we subnet, the sliding network/host boundary, CIDR vs classes, the bitwise AND, the default-gateway decision, the block-size method, splitting a /24 into 4 floors |
| [Practical Networking: Subnetting Mastery](https://www.practicalnetworking.net/series/subnetting/subnetting/) | A free video series that takes a beginner to fast subnetting with a cheat-sheet method. Go deeper than interviews need if you want speed for GATE. |
| [AWS docs: Subnet CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) | Real cloud example: a 10.0.0.0/24 VPC split into two /25 subnets, and the 5 reserved addresses |
| [YouTube search: "subnetting explained for beginners"](https://www.youtube.com/results?search_query=subnetting+explained+for+beginners) | Many animated explainers. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **Subnetting** = splitting a network into smaller subnets: smaller broadcast domains, organisation, security, less waste.
2. **Mask:** 1s = network, 0s = host. **/n** = number of 1s. /24 = 255.255.255.0, /26 = 255.255.255.192.
3. **IP AND mask = network address.** Same network → direct; different → **default gateway** (router).
4. **Usable hosts = 2^h − 2. Block size = 256 − mask octet. Subnets = 2^(borrowed bits).**
5. 192.168.1.130/26 → network .128, broadcast .191, hosts .129–.190, 62 usable.
6. **CIDR** (classless, 1993) replaced fixed classes; 🟢 VLSM = different sizes, supernetting = combine routes.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/11-subnetting-cidr/questions.html).
