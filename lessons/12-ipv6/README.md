<!-- Folder: Lesson 12 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why IPv6? IPv4 addresses running out (NAT as a stop-gap) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#why) |
| 2. IPv6 format: 8 groups of hex, 128 bits, and how big 2^128 is | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#format) |
| 3. Shortening an address step by step (and expanding it back) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#shorten) |
| 4. Unicast, multicast, anycast delivery (no broadcast) + special addresses | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#types) |
| 5. The simpler 40-byte header, extension headers, IPsec, NDP | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#features) |
| 6. SLAAC: a phone builds its own IPv6 address | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#autoconfig) |
| 7. Transition: dual stack, tunneling, NAT64 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#transition) |
| 📋 **Question bank: 70 questions** (interview, drills, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/#practice) |

📄 Text versions: [questions.md](questions.md) (all 70 questions, no answers) · [practice.md](practice.md)

---

# Lesson 12: IPv6 and IPv4 vs IPv6 🔴 MUST LEARN

## 0. In one line
**IPv6** is the newer version of the Internet Protocol. It uses **128-bit addresses** (IPv4 uses 32-bit), so it has an enormous number of addresses, and it also brings a **simpler header**, **automatic address setup** and **no need for NAT**.

> Connects to Lessons 9–11: an **IPv4** address is 32 bits, written as 4 decimal numbers with dots (like `192.168.1.10`), split into network and host parts by subnetting. This lesson is about its successor, **IPv6**, and how the two compare.

> 📌 **Asked as:** "What is the difference between IPv4 and IPv6?" (heynatively, **Wipro** technical interview page; underratedcoder) · "Describe the differences between IPv4 and IPv6." (placementpreparation.io, **Cognizant GenC**) · "What Are IPv4 and IPv6, and Why Does IPv6 Exist?" (Tecmint Q4) · "Tell us about IPv6." (Simplilearn).

---

## 1. What is it? 🔴

**IP (Internet Protocol)** = the rule set that gives every device an **address** and lets routers move packets from one network to another (the Internet layer, Lesson 7).

**IPv6 (Internet Protocol version 6)** = the newer version of IP.
- An IPv6 address is **128 bits** long (IPv4: 32 bits).
- It is written as **8 groups of 4 hexadecimal digits**, separated by **colons**:

```
2001:0db8:0000:0000:0000:ff00:0042:8329
└──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘
 16 + 16 + 16 + 16 + 16 + 16 + 16 + 16  = 128 bits
```
> Example addresses in this lesson start with `2001:db8`. That range is **reserved for documentation** (RFC 3849), so it never belongs to a real device.

### 1.1 What is hexadecimal? 🔴
- **Hexadecimal (hex)** = a number system with **16 symbols**: `0 1 2 3 4 5 6 7 8 9 a b c d e f`, where `a = 10, b = 11, c = 12, d = 13, e = 14, f = 15`.
- **One hex digit = exactly 4 bits**: `0 = 0000`, `8 = 1000`, `f = 1111`.
- So **4 hex digits = 16 bits** = one group. **8 groups × 16 bits = 128 bits**.
- Upper or lower case both work (`FF00` = `ff00`); lower case is the recommended style (RFC 5952).

### 1.2 How big is 2^128? 🟡
| | Number of possible addresses |
|---|---|
| IPv4 (2^32) | 4,294,967,296 (about **4.3 billion**) |
| IPv6 (2^128) | 340,282,366,920,938,463,463,374,607,431,768,211,456 (a **39-digit** number, about 3.4 × 10^38) |

IPv6 has **2^96 times** as many addresses as IPv4: for every single IPv4 address, there are about **79 thousand trillion trillion** IPv6 addresses. (This is plain arithmetic: 2^128 ÷ 2^32 = 2^96 ≈ 7.9 × 10^28.)

---

## 2. Why do we need it? 🔴
- **IPv4 ran out of addresses.** 32 bits give only about 4.3 billion addresses, but today there are phones, laptops, smart TVs, watches, cameras, cars and servers, many per person.
- On **3 February 2011**, IANA (the central body that gives big IPv4 blocks to the five regional registries) handed out its **last free blocks**. Most regional registries have run out since then.
- **NAT (Network Address Translation)** was the **stop-gap**: a whole home or office shares **one public IPv4 address** (details in Lesson 14). It works, but it breaks the idea that every device can be reached directly, and it adds work for routers.
- **IPv6 is the real fix**: so many addresses that every device can have its **own public address** again, plus some design improvements learned from IPv4.

```
 IPv4 pool:  [■■■■■■■■■■]  →  devices keep growing  →  [          ] empty (2011, central pool)
 Stop-gap:   NAT (many devices share 1 public IPv4)
 Real fix:   IPv6 (128-bit addresses)
```

---

## 3. How does it work?

### 3.1 Shortening rules 🔴 (very common MCQ)
Writing 32 hex digits is long, so two rules let you shorten an address.

**Rule 1: drop leading zeros in each group.** Only zeros at the **front** of a group can go. A group of `0000` becomes `0`. Zeros at the end stay (`ff00` stays `ff00`).

**Rule 2: replace ONE run of consecutive all-zero groups with `::` (double colon).**

```
Full:     2001:0db8:0000:0000:0000:ff00:0042:8329
Rule 1:   2001:db8:0:0:0:ff00:42:8329
Rule 2:   2001:db8::ff00:42:8329
```

**Why can `::` appear only once?** When you expand, `::` means "as many zero groups as needed to make 8". If there were two, you could not tell how many zero groups each one hides.
```
2001:db8::1::2   ✗ NOT allowed
   could be  2001:db8:0:1:0:0:0:2
   or        2001:db8:0:0:1:0:0:2
   or        2001:db8:0:0:0:1:0:2
```

**Expanding back (reverse the rules):**
1. Count the groups you can see.
2. `::` stands for (8 − that count) groups of `0000`.
3. Pad every group to 4 digits with leading zeros.

| Short form | Groups seen | `::` hides | Full form |
|---|---|---|---|
| `fe80::1` | 2 | 6 | `fe80:0000:0000:0000:0000:0000:0000:0001` |
| `::1` (loopback) | 1 | 7 | `0000:0000:0000:0000:0000:0000:0000:0001` |
| `2001:db8:0:1::` | 4 | 4 | `2001:0db8:0000:0001:0000:0000:0000:0000` |
| `::` (unspecified) | 0 | 8 | all 128 bits zero |
| `2001:db8:85a3::8a2e:370:7334` | 6 | 2 | `2001:0db8:85a3:0000:0000:8a2e:0370:7334` |

> 🟡 Style rules from RFC 5952 (good to know for follow-ups): use `::` for the **longest** run of zero groups (the first one if two runs tie), do not use `::` for a **single** zero group, and write hex in lower case.

### 3.2 Prefix notation (/64) 🟡
Like IPv4's CIDR (Lesson 11), IPv6 writes the network part with a slash: `2001:db8:1:2::/64` means "the first 64 bits are the network". A normal IPv6 subnet is a **/64**: 64 bits for the network prefix + 64 bits for the device (the **interface ID**). No subnet maths is needed for interviews here.

### 3.3 Address types 🔴
IPv6 has **three** delivery types, and **no broadcast**.

| Type | Delivery | Example / prefix | Notes |
|---|---|---|---|
| **Unicast** | one → one | (kinds below) | Normal traffic, e.g. opening a website |
| **Multicast** | one → a group (only members get a copy) | starts with `ff` (`ff00::/8`) | e.g. `ff02::1` = all nodes on this link, `ff02::2` = all routers |
| **Anycast** | one → the **nearest** of several servers sharing the same address | looks like a normal unicast address | Used by large DNS services to answer from a nearby server |
| ~~Broadcast~~ | ❌ does not exist in IPv6 | | Multicast does that job, so devices that don't care are not disturbed |

**Kinds of unicast address** 🔴

| Kind | Prefix | Starts with | Meaning |
|---|---|---|---|
| **Global unicast** | `2000::/3` | `2` or `3` | Public, routable across the Internet (like a public IPv4 address) |
| **Link-local** | `fe80::/10` | `fe80` | Works only on the local link (one LAN / Wi-Fi). Every IPv6 interface creates one **automatically**. Routers never forward it. |
| **Loopback** | `::1` | | "This computer" (like `127.0.0.1` in IPv4) |
| 🟢 Unique local | `fc00::/7` (in practice `fd..`) | `fd` | Private, for inside an organisation (similar in spirit to IPv4 private ranges) |
| 🟢 Unspecified | `::` | | "No address yet", used while a device starts up |

(Prefixes checked against the IANA IPv6 address space registry.)

### 3.4 Key features of IPv6 🔴
1. **Huge address space**: 128-bit addresses.
2. **End-to-end addressing without NAT**: every device can have a public address. (A firewall still protects it; "no NAT" does not mean "no security".)
3. **Automatic configuration (SLAAC)**: a device can build its own address (section 3.5). **DHCPv6** also exists when central control is wanted.
4. **Simpler, fixed 40-byte header** with only 8 fields; optional features go into **extension headers**.
5. **No fragmentation by routers**: only the **source** can fragment (after finding the path MTU), as noted in Lesson 8. Every IPv6 link must carry at least 1280 bytes.
6. **No header checksum**: the link layer and TCP/UDP already check errors, so routers save work.
7. **IPsec designed in**: IPsec (encryption + authentication at the IP layer) was developed together with IPv6. Early standards said every IPv6 node **must** support it; **RFC 6434 (2011) changed this to "should"** (recommended). So **IPsec is not mandatory in IPv6 today**, and it can be used with IPv4 too.
8. **Neighbor Discovery Protocol (NDP)** replaces **ARP** (Lesson 13). It uses ICMPv6 messages.
9. **Multicast instead of broadcast**, and built-in support for **anycast**.
10. 🟢 **Flow label** field: lets a sender mark packets of the same flow (for example a video call) so routers can treat them alike.

### 3.5 SLAAC: how a phone gets an IPv6 address by itself 🟡
**SLAAC = Stateless Address Autoconfiguration** (RFC 4862). "Stateless" = no server keeps a list of who got which address.

```
 Phone                                       Wi-Fi router
   │ 1. Makes its own link-local address (fe80::…)
   │    and checks no one else uses it
   │── 2. Router Solicitation: "any routers here?" ──►│   (to the all-routers multicast group)
   │◄── 3. Router Advertisement: "prefix is 2001:db8:1:2::/64" ──│
   │ 4. prefix (first 64 bits) + own interface ID (last 64 bits)
   │    = global address 2001:db8:1:2:5c1e:9a2b:73d4:e810
```
- The **interface ID** used to be built from the MAC address (a method called EUI-64). Modern systems usually pick a **random** one for privacy.
- Router Solicitation and Router Advertisement are **Neighbor Discovery** messages.
- **DHCPv6** = the IPv6 version of DHCP. A network can use it **instead of** SLAAC (stateful: the server tracks addresses) or **together with** SLAAC (for extra settings like DNS servers).

### 3.6 IPv4 header vs IPv6 header 🟡
```
IPv4 header (20–60 bytes)                 IPv6 header (always 40 bytes)
┌────────────────────────────────────┐    ┌──────────────────────────────────────┐
│ Version | IHL | ToS | Total Length │    │ Version | Traffic Class | Flow Label │
│ Identification | Flags | Frag Off. │    │ Payload Length | Next Header | Hop Limit │
│ TTL | Protocol | Header Checksum   │    │ Source address (128 bits)            │
│ Source address (32 bits)           │    │ Destination address (128 bits)       │
│ Destination address (32 bits)      │    └──────────────────────────────────────┘
│ Options (optional)                 │      + optional extension headers, chained
└────────────────────────────────────┘        by the Next Header field
```
- **TTL** is renamed **Hop Limit**; **Protocol** becomes **Next Header**.
- **Checksum** and **fragmentation fields** removed from the base header.

### 3.7 Transition: IPv4 and IPv6 living together 🟡
The Internet cannot switch in one day, so three methods are used:

| Method | How it works | Example |
|---|---|---|
| **Dual stack** | A device runs **both** IPv4 and IPv6 and has an address of each kind. It uses IPv6 when the other side supports it, otherwise IPv4. | Most modern laptops, phones and servers |
| **Tunneling** | An **IPv6 packet is wrapped inside an IPv4 packet** to cross an IPv4-only network, then unwrapped (encapsulation, Lesson 8). | Connecting two IPv6 islands over an old IPv4 network |
| **Translation (NAT64)** | A translator converts IPv6 packets to IPv4 and back, so an IPv6-only device can reach an IPv4-only site. | Some IPv6-only mobile networks |

```
Tunneling:
[IPv6 network A] ──► [ IPv4 header | IPv6 packet ] across IPv4-only network ──► [IPv6 network B]
                 wrap                                                       unwrap
```

---

## 4. Real-world example
- **Your phone probably already uses IPv6.** In India, **Reliance Jio** built its LTE network as all-IP with IPv6 from its launch in 2016. APNIC (the Asia-Pacific address registry) wrote in June 2023 that "more than 78% of India's Internet traffic transits via IPv6", largely because of Jio.
- **Google's measurements** crossed **50%** of users reaching Google over IPv6 for the first time in April 2026 (reported by APNIC's blog). APNIC's own measurement showed about 42% worldwide at that time. Numbers differ by method, so treat them as approximate.
- **See your own IPv6 address** (Windows):
```
C:\> ipconfig
   IPv6 Address. . . . . . . . . . . : 2001:db8:1:2:5c1e:9a2b:73d4:e810
   Temporary IPv6 Address. . . . . . : 2001:db8:1:2:a4f1:3b2c:9d0e:1177
   Link-local IPv6 Address . . . . . : fe80::5c1e:9a2b:73d4:e810%12
   IPv4 Address. . . . . . . . . . . : 192.168.1.20
```
(Example values. Your real output shows your own addresses; if you see only a `fe80::` line, your network is not giving you a global IPv6 address.)
  - The **Temporary** address is a random privacy address.
  - `%12` is the **zone index**: which network interface the link-local address belongs to (needed because every interface has its own `fe80::` address).
  - Linux / macOS: `ip -6 addr` or `ifconfig`. Test: `ping ::1` (loopback) or `ping -6 google.com`.
- Website **test-ipv6.com** tells you whether your connection has working IPv6.

---

## 5. Practical relevance (for a software engineer) 🟡
- **DNS:** an **A record** holds an IPv4 address; an **AAAA record** ("quad-A") holds an IPv6 address. A dual-stack client may get both.
- **URLs with IPv6:** put the address in **square brackets**, because the colon is also used for the port: `http://[2001:db8::1]:8080/`.
- **Servers:** binding to `::` means "listen on all IPv6 addresses" (like `0.0.0.0` for IPv4). On many systems it also accepts IPv4 through dual stack.
- **Storing IPs:** don't assume 15 characters. IPv6 text can be up to 39 characters (45 if it embeds an IPv4 address); in binary it is 16 bytes.
- **Validation:** code that parses IP addresses must accept `::` shortening and both upper and lower case.
- **Cloud:** cloud providers now charge for public IPv4 addresses (for example AWS announced charges from 2024) because IPv4 is scarce; IPv6 avoids this.

---

## 6. Important differences

### 6.1 IPv4 vs IPv6 🔴 (very commonly asked)
| Feature | IPv4 | IPv6 |
|---|---|---|
| Address size | **32 bits** | **128 bits** |
| Number of addresses | 2^32 ≈ **4.3 billion** | 2^128 ≈ **3.4 × 10^38** |
| Written as | 4 **decimal** numbers with **dots**: `192.168.1.10` | 8 groups of 4 **hex** digits with **colons**: `2001:db8::ff00:42:8329` |
| Header size | **20–60 bytes** (variable) | **40 bytes** (fixed) + optional extension headers |
| Header checksum | Yes | **No** |
| Fragmentation | By sender **and routers** | By the **sender only** |
| Address setup | Manual or **DHCP** | **SLAAC** (automatic), DHCPv6, or manual |
| Broadcast | Yes | **No** (multicast instead) |
| Address types | Unicast, broadcast, multicast | Unicast, multicast, **anycast** |
| NAT | Widely needed (address shortage) | Not needed for address shortage |
| IP-to-MAC lookup | **ARP** | **Neighbor Discovery (NDP)** |
| IPsec | Optional add-on | Designed in; originally must-support, now recommended |
| TTL field | TTL | **Hop Limit** |
| Loopback | `127.0.0.1` | `::1` |
| DNS record | A | AAAA |
| Minimum link MTU | 68 bytes | 1280 bytes |

### 6.2 Unicast vs multicast vs anycast 🟡
| | Unicast | Multicast | Anycast |
|---|---|---|---|
| Receivers | Exactly one | Every member of a group | The nearest one of a group |
| Example | Loading a web page | Router messages to all nodes on a link | DNS servers in many cities with one address |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "IPv6 is the newer version of the Internet Protocol. It uses 128-bit addresses written as eight groups of hexadecimal digits separated by colons, compared with IPv4's 32-bit dotted-decimal addresses. It was created mainly because IPv4 addresses ran out, and it also brings a simpler fixed 40-byte header, automatic address configuration, and no need for NAT."

### 🗣️ 30-second answer: "Difference between IPv4 and IPv6?"
> "IPv4 uses 32-bit addresses, about 4.3 billion, written in dotted decimal like 192.168.1.1. IPv6 uses 128-bit addresses written in hexadecimal with colons, so the address space is practically unlimited. IPv4's header is 20 to 60 bytes with a checksum; IPv6 has a fixed 40-byte header with no checksum, and only the sender fragments packets, not routers. IPv6 has no broadcast; it uses multicast and anycast. It supports automatic configuration with SLAAC, removes the need for NAT, and uses Neighbor Discovery instead of ARP. Today both run together using dual stack."

### ❓ Most asked questions
**Q1. What is the difference between IPv4 and IPv6?** 32 vs 128 bits; dotted decimal vs hex with colons; 20–60 vs fixed 40-byte header; checksum vs none; router fragmentation vs source only; broadcast vs multicast/anycast; DHCP vs SLAAC/DHCPv6; ARP vs NDP; NAT needed vs not needed.

**Q2. Why was IPv6 needed?** IPv4's 32 bits give only about 4.3 billion addresses, and they ran out (central pool empty in 2011). NAT was only a stop-gap.

**Q3. How many bits are in an IPv6 address, and how is it written?** 128 bits; 8 groups of 4 hex digits separated by colons.

**Q4. How do you shorten an IPv6 address?** Drop leading zeros in each group, and replace one run of all-zero groups with `::`.

**Q5. Why can `::` be used only once?** With two, you cannot know how many zero groups each one stands for.

**Q6. Does IPv6 have broadcast?** No. It uses multicast (e.g. all-nodes `ff02::1`) instead.

**Q7. What is the IPv6 loopback address?** `::1` (IPv4: `127.0.0.1`).

**Q8. What is a link-local address?** An address starting with `fe80` that every IPv6 interface creates automatically; it works only on the local link and is never routed.

**Q9. What is anycast?** One address on several servers; the network delivers to the nearest one.

**Q10. What is SLAAC?** Stateless address autoconfiguration: the device takes the network prefix from the router's advertisement and adds its own interface ID, with no DHCP server.

### 🔁 Follow-up questions
- "Is IPsec mandatory in IPv6?" → It was required to be supported in the early standards; since RFC 6434 (2011) it is **recommended**, not mandatory. IPv4 can use IPsec too.
- "If IPv6 has no NAT, is it less secure?" → No. NAT was never a security feature; a **firewall** gives protection in both.
- "How do IPv4 and IPv6 work together?" → Dual stack, tunneling, translation (NAT64).
- "What replaces ARP in IPv6?" → Neighbor Discovery Protocol (ICMPv6 messages).
- "Can a router fragment an IPv6 packet?" → No. Only the source can, after path MTU discovery; a router drops a too-big packet and sends an ICMPv6 "Packet Too Big" message back.
- "Why is there no IPv5?" → Version number 5 had already been used by an experimental protocol (the Internet Stream Protocol, ST), so the next version became 6.
- "How do you put an IPv6 address in a URL?" → In square brackets: `http://[2001:db8::1]:8080/`.

### ⚠️ Common mistakes
- Using `::` **twice** in one address.
- Dropping **trailing** zeros (`ff00` → `ff`). Only **leading** zeros go.
- Saying IPv6 is 64 bits or has 16 groups. It is **128 bits, 8 groups**.
- Saying IPv6 has broadcast. It **doesn't**.
- Saying "IPsec is mandatory in IPv6" without the update. Say "originally required, now recommended".
- Saying IPv6 replaced IPv4 completely. Both **run together** today.
- Confusing hex with decimal: `ff00` is hexadecimal; `a`–`f` are valid digits, `g` is not.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- IPv6 base header = **40 bytes**, 8 fields: Version (4 bits), Traffic Class (8), Flow Label (20), Payload Length (16), Next Header (8), Hop Limit (8), Source (128), Destination (128). (RFC 8200.)
- **Payload Length** counts everything after the 40-byte base header (extension headers + data); IPv4's Total Length includes its header.
- Minimum MTU: IPv6 = **1280 bytes**; IPv4 = 68 bytes.
- Prefixes: global unicast `2000::/3`, unique local `fc00::/7`, link-local `fe80::/10`, multicast `ff00::/8`, loopback `::1/128`, unspecified `::/128`.
- Number of IPv6 addresses = 2^128; a /64 subnet holds 2^64 interface IDs.
- Fragmentation in IPv6 uses a **Fragment extension header**, added only by the source.
- Spec history: IPv6 first specified in RFC 1883 (1995), updated in RFC 2460 (1998), now an Internet Standard as **RFC 8200 (2017)**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/) | Voiced animations: IPv4 running out, the 8-group format, shortening rules step by step, unicast/multicast/anycast delivery, the 40-byte header, SLAAC, dual stack and tunneling |
| [test-ipv6.com](https://test-ipv6.com/) | Tests your own connection and tells you whether IPv6 works. Great for the "do I have IPv6?" question |
| [Google IPv6 statistics](https://www.google.com/intl/en/ipv6/statistics.html) | Live graph of the share of users reaching Google over IPv6 |
| [APNIC blog: four of the world's top 10 populous economies driving IPv6 adoption (2023)](https://blog.apnic.net/2023/06/05/four-of-the-worlds-top-10-populous-economies-driving-ipv6-adoption) | Why India leads in IPv6 (Reliance Jio) |
| [YouTube search: PowerCert "IPv6"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+IPv4+vs+IPv6) | Animated explainer. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **IPv6 = 128 bits**, 8 groups of 4 hex digits, colons. IPv4 = 32 bits, 4 decimal numbers, dots.
2. **Why:** IPv4 (~4.3 billion) ran out (central pool empty in 2011); NAT was a stop-gap.
3. **Shortening:** drop **leading** zeros; replace **one** run of zero groups with `::` (only once).
4. **Types:** unicast (global `2000::/3`, link-local `fe80::/10`, loopback `::1`), multicast `ff00::/8`, anycast, **no broadcast**.
5. **Features:** fixed 40-byte header, no checksum, no router fragmentation, SLAAC + DHCPv6, NDP replaces ARP, IPsec designed in (now recommended), no NAT needed. **Transition:** dual stack, tunneling, NAT64.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/12-ipv6/questions.html).
