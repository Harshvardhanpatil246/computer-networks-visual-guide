<!-- Folder: Lesson 9 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why every device needs an IP address (postal analogy, IP = final destination) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#what) |
| 2. IPv4 format: 32 bits → 4 octets → dotted decimal, valid vs invalid | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#format) |
| 3. Binary ↔ decimal for one octet, and why 0–255 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#binary) |
| 4. 2^32 ≈ 4.3 billion addresses and why they ran out | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#count) |
| 5. Network part vs host part (street vs house number) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#nethost) |
| 6. Dynamic IP from DHCP vs static IP | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#static) |
| 7. How to see your IP: ipconfig vs a "what is my IP" site | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#findip) |
| 📋 **Question bank: 60 questions** (interview, conversions, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 9: IP Address basics + IPv4 🔴 MUST LEARN

## 0. In one line
An **IP address** is a **number given to every device on a network** so that data can find it, like a postal address for computers. **IPv4** addresses are **32 bits**, written as **4 numbers from 0 to 255 separated by dots**, e.g. `192.168.1.10`.

> Connects to Lessons 6–8: IP works at **layer 3** (OSI **Network** layer = TCP/IP **Internet** layer). During encapsulation, the **IP header** (with the source and destination IP addresses) is added to make a **packet**.

> 📌 **Asked as:** "What is an IP address?" (GUVI) · "Define IP address." (Simplilearn) · "Define Static IP and Dynamic IP." (SoftwareTestingHelp) · "What are Ipconfig and Ifconfig?" (SoftwareTestingHelp). IPv4 vs IPv6 is also very common (underratedcoder, Tecmint, and prep pages for Wipro and Cognizant); we compare them fully in Lesson 12.

---

## 1. What is it? 🔴

**IP** = **Internet Protocol**. A protocol is a set of rules for communication (Lesson 5). IP is the rule book for **addressing** and **routing** packets across networks.

**IP address** = a numeric label given to a device's network connection, so that other devices can send data to it.
- **Host** = any device that has an IP address (laptop, phone, server, printer).
- Every packet carries **two** IP addresses: the **source IP** (who sent it) and the **destination IP** (where it must go).
- Two versions are in use: **IPv4** (32-bit, this lesson) and **IPv6** (128-bit, Lesson 12).

**IPv4 format** 🔴
```
  32 bits:   11000000 10101000 00000001 00001010
             └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘
  4 octets:    192   .  168   .   1    .  10      ← dotted decimal notation
```
- **Bit** = a single 0 or 1.
- **Octet** = a group of **8 bits** (another name for a byte). 4 octets × 8 bits = **32 bits**.
- **Dotted decimal notation** = each octet written as a normal (decimal) number, with dots between them.
- Each octet is from **0 to 255**.

---

## 2. Why do we need it? 🔴
- A network can have millions of devices. Without a unique address, a router would not know **where** to send your data, just like a letter without an address.
- **Postal analogy:** a letter has the **receiver's address** (destination) and the **sender's address** (source). Every post office reads the destination and forwards the letter one step closer. Every **router** does the same with the **destination IP**.
- **Why IP and not just MAC?** A MAC address (Lesson 13) is a fixed hardware ID that only works on the **local** network. IP addresses are **logical** and arranged in networks, so routers can find a path across the world.
- 🔴 Simple rule: **IP is for the final destination, MAC is for the next hop.** The destination IP normally stays the same end to end; the MAC addresses in the frame change at every hop.

---

## 3. How does it work?

### 3.1 Binary ↔ decimal for one octet 🔴
Each of the 8 positions has a **place value**. From the right, they double:

```
 Place value:  128  64  32  16   8   4   2   1
 Bit:            1   1   0   0   0   0   0   0   → 128 + 64 = 192
```

**Binary → decimal:** add the place values wherever the bit is **1**.

| Binary | Ones are under | Decimal |
|---|---|---|
| `11000000` | 128, 64 | **192** |
| `10101000` | 128, 32, 8 | **168** |
| `00000001` | 1 | **1** |
| `00001010` | 8, 2 | **10** |
| `11111111` | all | **255** |
| `00000000` | none | **0** |

**Decimal → binary (subtraction method):** go from 128 down to 1. If the place value **fits** in what is left, write **1** and subtract it; otherwise write **0**.

Example: **10**
```
128? no → 0   64? no → 0   32? no → 0   16? no → 0
  8? yes → 1  (10 − 8 = 2 left)
  4? no → 0
  2? yes → 1  (2 − 2 = 0 left)
  1? no → 0               →  10 = 00001010
```
Example: **200** → 128 fits (72 left) → 64 fits (8 left) → 32 no, 16 no → 8 fits (0 left) → 4, 2, 1 no → `11001000`.

### 3.2 Why each octet is 0–255 🔴
- 8 bits all 0 = **0** (smallest). 8 bits all 1 = 128+64+32+16+8+4+2+1 = **255** (biggest).
- 8 bits give **2⁸ = 256** different values: 0, 1, 2 … 255. So **256 can never be an octet**.

### 3.3 How many IPv4 addresses? Why did they run out? 🔴
- 32 bits → **2³² = 4,294,967,296 ≈ 4.3 billion** addresses.
- That is less than the number of people on Earth (around 8 billion), and many people own several devices. Some blocks are also reserved for special uses (Lesson 10).
- 🟡 The central free pool managed by **IANA** (Internet Assigned Numbers Authority) gave out its last blocks in **February 2011**.
- Fixes: **NAT** lets many devices share one public IP (Lesson 14); **IPv6** uses 128-bit addresses (Lesson 12).

### 3.4 Network part vs host part 🟡 (intro only)
```
   192 . 168 . 1   .   10
   └── network part ──┘   └ host part
     (street name)       (house number)
```
- **Network part** = which network the device is on. All devices on the same network share it.
- **Host part** = which device on that network.
- Routers look at the **network part** to forward packets, like a postman first finding the street.
- Where the line falls is decided by the **subnet mask** (a second number). In home networks it is often after the third octet, but not always. Details: **Lesson 11**. (Old "classes A–E": Lesson 10.)

### 3.5 Static vs dynamic IP 🔴
- **Dynamic IP:** given **automatically** by a **DHCP server** (**D**ynamic **H**ost **C**onfiguration **P**rotocol; full lesson: Lesson 30). Your phone joins Wi-Fi → asks for an address → the router's DHCP server **lends** a free address from its pool for some time (a **lease**). It can change next time.
- **Static IP:** set **by hand** (or permanently reserved) and **does not change**. Used by **servers, printers, routers**, because others must always find them at the same address (and DNS records point to them).
- Home internet connections usually get a **dynamic public IP** from the ISP (Internet Service Provider); a static public IP is usually a paid extra.

### 3.6 How to see your IP 🔴
| Where | Command | Look for |
|---|---|---|
| Windows | `ipconfig` | "IPv4 Address" |
| Linux | `ip a` (older: `ifconfig`) | `inet 192.168.1.10/24` |
| macOS | `ifconfig` | `inet …` |
| Browser | a "what is my IP" website | your **public** IP |

- `ipconfig` usually shows something like `192.168.1.10`, but the website shows a **different** number. Why? `ipconfig` shows your address **inside** your home network; the website sees the address your **router** uses on the internet. These are **private vs public** IPs: **Lesson 10**.

### 3.7 Valid vs invalid IPv4 🔴
Rule: **exactly 4 numbers, each 0–255, separated by dots, digits only.**

| Address | Valid? | Why |
|---|---|---|
| `10.0.0.1` | ✅ | 4 numbers, all 0–255 |
| `172.16.254.1` | ✅ | 4 numbers, all 0–255 |
| `0.0.0.0` and `255.255.255.255` | ✅ format | Smallest and biggest values (they have special meanings: Lesson 10) |
| `256.1.1.1` | ❌ | 256 > 255 |
| `192.168.1` | ❌ | only 3 numbers |
| `192.168.1.1.5` | ❌ | 5 numbers |
| `192.168.a.1` | ❌ | letters are not allowed in IPv4 |
| `-1.2.3.4` | ❌ | negative numbers are not allowed |

> 🟡 Some programs also reject leading zeros like `192.168.01.1` because they can be read as octal. Avoid them.

---

## 4. Real-world example: opening YouTube
1. You type `youtube.com`. **DNS** (the internet's phone book, Lesson 29) turns the name into the server's IP address.
2. Your laptop (dynamic IP from your Wi-Fi router's DHCP) builds a packet: **source IP** = your laptop, **destination IP** = YouTube's server.
3. Every router on the way reads the **destination IP** and forwards the packet closer.
4. The server replies to your IP (via your router's public IP, thanks to NAT, Lesson 14).

> The example addresses `203.0.113.x` in this lesson come from a range reserved for documentation and examples, so they don't belong to a real website.

---

## 5. Practical relevance (for a software engineer)
- Connecting to a database or server: `host=10.0.0.5`, `ssh user@203.0.113.5`.
- **`localhost` / `127.0.0.1`**: your own machine, used when you run a web app locally (details in Lesson 10).
- Firewall and cloud security rules ("allow port 443 from this IP"), API allow-lists, rate limiting per IP.
- Logs show the client IP of every request; debugging "can't connect" often starts with `ipconfig` / `ip a` and `ping`.
- Input validation: checking whether a string is a valid IPv4 address is a common coding exercise (split by dots → exactly 4 parts → each part digits only, 0–255).

---

## 6. Important differences

### 6.1 Static vs dynamic IP 🔴
| Feature | Static IP | Dynamic IP |
|---|---|---|
| Who sets it | Admin, by hand (or a fixed reservation) | DHCP server, automatically |
| Changes? | No, fixed | Can change (lease ends, reconnect, new network) |
| Used by | Servers, printers, routers, websites | Phones, laptops, most home users |
| Setup effort | More (manual, risk of duplicates) | Less (automatic) |
| Cost from ISP | Usually extra | Usually included |

### 6.2 IP address vs MAC address 🟡 (preview of Lesson 13)
| Feature | IP address | MAC address |
|---|---|---|
| Layer | 3 (Network / Internet) | 2 (Data Link) |
| Type | Logical, can change | Physical, burned into the network card |
| Size | 32 bits (IPv4) | 48 bits |
| Used for | Final destination, across networks | Next hop, on the local network |
| Example | `192.168.1.10` | `3C:52:82:1A:2B:4F` |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "An IP address is a logical address given to every device on a network so that data can be routed to it. IPv4 addresses are 32 bits long, written as four octets in dotted decimal, like 192.168.1.10, where each octet is from 0 to 255."

### 🗣️ 30-second answer: "What is an IP address?"
> "An IP address is like a postal address for a device. Every packet carries a source and a destination IP, and routers read the destination IP to forward it, so IP works at layer 3. An IPv4 address is 32 bits, split into four 8-bit octets written in dotted decimal, each from 0 to 255, which gives about 4.3 billion addresses. Part of the address identifies the network and the rest identifies the host. Addresses can be static, set manually for servers, or dynamic, given automatically by DHCP."

### ❓ Most asked questions
**Q1. What is an IP address?** A logical address for a device on a network, used to route data to it. IPv4 = 32 bits, IPv6 = 128 bits.

**Q2. How many bits are in an IPv4 address? How is it written?** 32 bits = 4 octets of 8 bits, in dotted decimal, each 0–255.

**Q3. Why is each octet between 0 and 255?** 8 bits → 2⁸ = 256 values → 0 to 255.

**Q4. How many IPv4 addresses are possible?** 2³² ≈ 4.3 billion.

**Q5. Static vs dynamic IP?** Static = manual, fixed, for servers. Dynamic = automatic via DHCP, can change.

**Q6. How do you find your IP address?** `ipconfig` (Windows), `ip a` / `ifconfig` (Linux, Mac). A "what is my IP" website shows your public IP.

**Q7. Is 256.10.10.10 a valid IP?** No, 256 is more than 255.

**Q8. Convert 192 to binary / 10101000 to decimal.** 11000000 / 168.

### 🔁 Follow-up questions
- "Why did IPv4 addresses run out?" → Only ~4.3 billion addresses but many more devices; fixed with NAT and IPv6.
- "Why do servers use static IPs?" → Clients and DNS must always find them at the same address.
- "Why does ipconfig show a different IP than whatismyip?" → ipconfig = private IP inside your network; the website sees your router's public IP (Lesson 10).
- "Does the IP address change as the packet travels?" → The destination IP normally stays the same; MAC addresses change hop by hop (NAT can change the source IP: Lesson 14).
- "What is an octet?" → A group of 8 bits.

### ⚠️ Common mistakes
- Saying IPv4 is 32 **bytes** or has 8 octets. It's **32 bits, 4 octets**.
- Saying an octet can be 0–256. It's **0–255** (256 values).
- Saying "IP address is the physical address". That's the **MAC** address; IP is **logical**.
- Thinking the IP shown by `ipconfig` is what websites see.
- Saying a dynamic IP changes "every second". It changes only when the lease ends or you reconnect / change network.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- IPv4 header has fields for **32-bit source and destination addresses**; full header details come later.
- Number of addresses with n bits = **2ⁿ**. Octet max = 2⁸ − 1 = 255.
- Conversions are asked directly in MCQs: e.g. `11010010` = 128+64+16+2 = **210**; `172` = `10101100`.
- Some exams also show addresses in **hex** (e.g. `C0.A8.01.0A` = 192.168.1.10): convert each pair separately.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/) | Voiced animations: postal analogy, 32 bits → 4 octets, binary ↔ decimal step by step, 4.3 billion and why they ran out, network vs host part, DHCP giving a dynamic IP, ipconfig vs "what is my IP" |
| [Cloudflare Learning: What is my IP address?](https://www.cloudflare.com/learning/security/glossary/ip-address/) | Plain-English explainer of IP addresses, IPv4 vs IPv6 formats and dynamic addresses from ISPs |
| [YouTube search: PowerCert "IP address explained"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+IP+address+explained) | Animated explainer. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **IP address** = logical address of a device; routers use the **destination IP** to forward packets (layer 3). IP = final destination, MAC = next hop.
2. **IPv4** = **32 bits = 4 octets**, dotted decimal (`192.168.1.10`), each octet **0–255**.
3. Place values **128 64 32 16 8 4 2 1**: add where the bit is 1; subtract to convert back.
4. **2³² ≈ 4.3 billion** addresses → ran out → **NAT** (L14) + **IPv6** (L12).
5. **Network part** (street) + **host part** (house number); split by the subnet mask (L11).
6. **Static** = manual, fixed (servers). **Dynamic** = DHCP, can change (phones, laptops). See yours with `ipconfig` / `ip a`.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/09-ip-address-ipv4/questions.html).
