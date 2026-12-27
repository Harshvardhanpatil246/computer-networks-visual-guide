<!-- Folder: Lesson 13 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What a MAC address looks like: 48 bits in hex | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#mac) |
| 2. OUI (manufacturer) + device part, and phone MAC randomisation | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#oui) |
| 3. Unicast, broadcast and multicast frames | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#types) |
| 4. MAC vs IP: the MAC stays, the IP changes when you move | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#differences) |
| 5. ARP step by step: broadcast request, unicast reply, cache | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#arp) |
| 6. Destination on the internet? ARP for the default gateway | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#gateway) |
| 7. ARP spoofing: the attacker in the middle | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#spoofing) |
| 📋 **Question bank: 61 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/#practice) |

📄 Text versions: [questions.md](questions.md) (all 61 questions, no answers) · [practice.md](practice.md)

---

# Lesson 13: MAC Address and ARP 🔴 MUST LEARN

## 0. In one line
A **MAC address** is the **48-bit hardware address of a network card**, used to deliver frames **inside the local network**. **ARP** (Address Resolution Protocol) is how a device **finds the MAC address that belongs to an IP address** on that local network.

> Recap from Lessons 6–8: **MAC = layer 2**, the hardware address used **inside the local network**; **IP = layer 3**, used **end to end**. At every router hop the **MAC addresses change, the IP addresses stay the same**. This lesson goes deeper: what a MAC address looks like, and how a device actually learns the MAC address it needs.

> 📌 **Asked as:** "What is a MAC address?" (GUVI Q4, Tecmint Q18, Unstop Q12) · "What is ARP?" (GUVI Q11, Tecmint Q12, underratedcoder Q11) · "What is ARP? How does it work?" (Unstop Q13) · "What is the difference between an IP address and a MAC address?" (underratedcoder Q6) · "What is difference between ARP and RARP?" (IndiaBIX Q100). "IP address vs MAC address. What is ARP?" is also on our roadmap's list of must-answer questions.

---

## 1. What is it?

### 1.1 MAC address 🔴
- **MAC** = **Media Access Control**. A **MAC address** is the hardware address of a **network interface card (NIC)**. A NIC is the part of a device that connects it to a network: the Wi-Fi chip, or the Ethernet port.
- **Every network interface has its own MAC address.** A laptop with Wi-Fi and an Ethernet port has **two** MAC addresses.
- Also called the **physical address**, **hardware address** or **Ethernet address**.
- Size: **48 bits** (6 bytes).

### 1.2 Hexadecimal in 30 seconds 🔴
Writing 48 zeros and ones is hard to read, so MAC addresses are written in **hexadecimal** ("hex", base 16).
- Hex uses **16 symbols**: `0 1 2 3 4 5 6 7 8 9 A B C D E F`. Here `A = 10`, `B = 11` … `F = 15`.
- **1 hex digit = 4 bits.** Example: `C` = 12 = `1100`. `3` = `0011`. So `3C` = `0011 1100`.
- **2 hex digits = 8 bits = 1 byte.**
- A MAC address = **6 pairs** of hex digits → 6 × 8 = **48 bits**.

```
 Example MAC:   3C : 52 : 82 : 1A : 9F : 04
                └─ 1 byte = 2 hex digits = 8 bits ─┘   ×6  = 48 bits
```

**Three ways it is written** (same address):
| Style | Example | Seen on |
|---|---|---|
| Colons | `3C:52:82:1A:9F:04` | Linux, macOS, most documents |
| Hyphens | `3C-52-82-1A-9F-04` | Windows (`ipconfig /all`) |
| Dots (groups of 4) | `3c52.821a.9f04` | Cisco devices |

Upper case or lower case does not matter: `3C` and `3c` are the same.

### 1.3 ARP 🔴
**ARP (Address Resolution Protocol)** = a protocol that answers the question: **"I know this IP address on my local network. What is its MAC address?"** It maps an **IPv4 address → MAC address**.

---

## 2. Why do we need it?

### 2.1 Why a MAC address?
- On a local network (Ethernet or Wi-Fi), data travels in **frames**. A frame's header has a **destination MAC** and a **source MAC** (Lesson 8). The network card and the switch use the MAC address to deliver the frame to the right device **on this link**.
- The IP address says **which network and which host, end to end**. The MAC address says **which card on this local link, right now**.

### 2.2 Why ARP?
- Your app gives the operating system only an **IP address** (for example `192.168.1.20`).
- But to build the **frame**, the laptop needs the **destination MAC address**.
- Nobody types MAC addresses by hand. **ARP finds it automatically.**

> Without ARP, you would have to manually write down the MAC address of every device you talk to. ARP does this lookup for you in a few milliseconds.

---

## 3. How does it work?

### 3.1 Structure of a MAC address: OUI + device part 🔴
```
   3C : 52 : 82   :   1A : 9F : 04
   └── OUI ──┘       └ device part ┘
   first 24 bits      last 24 bits
   = manufacturer     = chosen by the manufacturer for this card
```
- **OUI (Organisationally Unique Identifier)** = the **first 24 bits** (first 3 pairs). The **IEEE** (the standards body behind Ethernet and Wi-Fi) assigns it to a manufacturer.
- Example: the prefix `3C:52:82` is registered to **Hewlett Packard (HP)** (checked on a public IEEE-based OUI lookup).
- The **last 24 bits** are chosen by the manufacturer, a different value for each card. One OUI gives 2²⁴ ≈ **16.7 million** addresses.
- Because of this, **you can tell the maker of a device from its MAC address** (network tools and Wi-Fi routers often show "HP", "Apple", "Intel" next to a device).

### 3.2 "Burned-in" but changeable 🟡
- The manufacturer stores the MAC address in the card's hardware (ROM) at the factory. This is the **burned-in address (BIA)**.
- But the operating system can **override** it in software. This is called **MAC spoofing** (if done to cheat) or **MAC randomisation** (if done for privacy).
- **Phones randomise their Wi-Fi MAC address for privacy**, on by default:
  - **Android 10 and later:** uses a randomised MAC address for each Wi-Fi network by default.
  - **iOS 14 and later:** "Private Wi-Fi Address", a different address for each network, on by default.
  - Windows also has a "random hardware addresses" option for Wi-Fi.
  - Why? So that shops, malls and public Wi-Fi cannot **track you** by one fixed address. The exact rules (when the random address changes) differ by OS version.
- So in an interview say: "MAC addresses are **meant to be globally unique**, but they **can be changed in software**, and phones **randomise** them on Wi-Fi."

### 3.3 Unicast, broadcast, multicast MAC 🟡
| Type | Destination MAC | Who receives it |
|---|---|---|
| **Unicast** | One card's address, e.g. `3C:52:82:1A:9F:04` | Only that one device |
| **Broadcast** | `FF:FF:FF:FF:FF:FF` (all 48 bits = 1) | **Every** device on the local network |
| **Multicast** 🟢 | A group address (for IPv4 multicast it starts with `01:00:5E`) | Only devices that joined that group (e.g. live video streams) |

- **Routers do not forward broadcasts.** A broadcast stays inside its own local network (its "broadcast domain"). ARP depends on this.
- 🟢 A **switch** learns which MAC address is on which port (its **MAC address table**) and sends unicast frames only to that port. Full details in Lesson 16.

### 3.4 How ARP works, step by step 🔴
Setup: **Laptop A** (`192.168.1.10`, MAC `3C:52:82:1A:9F:04`) wants to send data to **PC B** (`192.168.1.20`). Both are on the same home network.

```
 Step 1  A checks its ARP cache:  192.168.1.20 → ?   (not found)

 Step 2  ARP REQUEST (broadcast, destination MAC FF:FF:FF:FF:FF:FF)
         A ──► everyone:  "Who has 192.168.1.20? Tell 192.168.1.10"
                          (the request carries A's IP and A's MAC)

 Step 3  C and D: "Not my IP" → ignore.
         B: "That's me!" → B also saves  192.168.1.10 → 3C:52:82:1A:9F:04

 Step 4  ARP REPLY (unicast, straight to A)
         B ──► A:  "192.168.1.20 is at D8:BB:C1:4E:22:07"

 Step 5  A saves  192.168.1.20 → D8:BB:C1:4E:22:07  in its ARP cache
         and sends the real data frame to B's MAC.

 Next time: A finds B in the cache → no broadcast needed (until the entry expires).
```

**Key points**
- **Request = broadcast** (A doesn't know who has the IP, so it asks everyone).
- **Reply = unicast** (B now knows A's MAC from the request, so it answers only A).
- **Only the owner of the IP replies.**
- **Both sides cache** the mapping.
- ARP works **only inside one local network**. ARP messages are not routed.

| | ARP request | ARP reply |
|---|---|---|
| Sent as | **Broadcast** (destination MAC `FF:FF:FF:FF:FF:FF`) | **Unicast** (to the asker's MAC) |
| Who sends it | The device that needs a MAC | Only the device that owns the IP |
| Message | "Who has 192.168.1.20? Tell 192.168.1.10" | "192.168.1.20 is at D8:BB:C1:4E:22:07" |
| Opcode 🎯 | 1 | 2 |

### 3.5 ARP cache (ARP table) 🔴
- The **ARP cache** stores recent **IP → MAC** mappings, so the device doesn't broadcast for every frame.
- Entries are **dynamic** (learned by ARP) or **static** (typed by an admin).
- Dynamic entries **expire after a timeout**, so a stale mapping (e.g. a device that was replaced) gets cleaned up. The timeout **depends on the operating system and device**: PCs keep entries for seconds to a few minutes; Cisco routers keep them for 4 hours by default.
- See your own table with **`arp -a`** (Windows, macOS, Linux), or `ip neigh` on Linux.

Example output of `arp -a` on Windows (example addresses):
```
Interface: 192.168.1.10 --- 0x7
  Internet Address      Physical Address      Type
  192.168.1.1           5c-a6-e6-11-22-33     dynamic     ← your router (default gateway)
  192.168.1.20          d8-bb-c1-4e-22-07     dynamic     ← PC B, learned by ARP
  192.168.1.255         ff-ff-ff-ff-ff-ff     static      ← broadcast
  224.0.0.22            01-00-5e-00-00-16     static      ← multicast
```

### 3.6 ARP when the destination is on another network → ARP for the default gateway 🔴
You open a website. The web server is on the internet, **not** on your local network.
1. The laptop compares the server's IP with its own network (using the subnet mask, Lesson 11). **Not on my network.**
2. So it does **not** ARP for the server (an ARP broadcast can't leave the local network anyway).
3. It sends an ARP request for its **default gateway** (the home router, e.g. `192.168.1.1`). The **default gateway** = the router your device sends traffic to when the destination is outside the local network.
4. The router replies with its MAC. The laptop builds the frame:
```
   [ dst MAC = ROUTER's MAC | dst IP = WEB SERVER's IP | data ]
```
5. The router removes the frame, reads the IP, and on its next link **does ARP again** for the next hop. This is exactly why **MAC changes at every hop while IP stays the same** (Lesson 8).

> **Rule:** same network → ARP for the destination itself. Different network → ARP for the **default gateway**.

### 3.7 Variations of ARP
- 🟢 **Gratuitous ARP**: a device sends an ARP message **about its own IP**, without anyone asking. Used to (a) **detect duplicate IP addresses** ("is anyone else using my IP?") and (b) **update other devices' caches** when its MAC changes (e.g. a backup server takes over the IP).
- 🟢 **RARP (Reverse ARP)**: the **opposite** of ARP: "I know my **MAC**, what is my **IP**?" Used long ago by diskless computers at boot. **Obsolete**, replaced by **BOOTP** and then **DHCP** (Lesson 30).
- 🟢 **Proxy ARP**: a **router answers an ARP request on behalf of** a host that is on another network, giving its own MAC. Rarely needed today.
- 🟢 **IPv6 has no ARP.** It uses **Neighbor Discovery (NDP)**, which uses ICMPv6 messages (Neighbor Solicitation / Neighbor Advertisement) for the same job.

### 3.8 Where does ARP sit? 🟡 (sources differ)
- ARP connects layer 3 (IP addresses) with layer 2 (MAC addresses).
- ARP messages travel **directly inside Ethernet frames**, not inside IP packets.
- So different books place it differently: **link layer** in the TCP/IP model (RFC 1122 discusses it under the link layer), **layer 2** in some OSI explanations, **layer 3** in others, and some people call it "**layer 2.5**".
- Safe interview answer: "**ARP works between layer 2 and layer 3. It maps IP addresses to MAC addresses on the local network.**"

### 3.9 ARP spoofing / ARP poisoning 🟡 (security)
- **Problem:** ARP has **no authentication**. Devices accept ARP replies even if they never asked.
- **Attack:** an attacker on the same network sends **fake ARP replies**: to the victim, "the router's IP is at **my** MAC"; to the router, "the victim's IP is at **my** MAC".
- The victim's ARP cache is now **poisoned**. Its traffic goes **through the attacker**, who can read or change it and forward it on. This is a **man-in-the-middle (MITM)** attack. Also used for session hijacking or to block traffic.
- Works **only inside the local network** (e.g. a shared café Wi-Fi).
- **Defences (awareness):** **Dynamic ARP Inspection** on managed switches (checks ARP replies against known IP–MAC pairs), **static ARP entries** for critical devices like the gateway, detection tools, and **encryption (HTTPS, VPN)** so captured traffic can't be read.

---

## 4. Real-world example: opening YouTube on college Wi-Fi
1. Your laptop joins the college Wi-Fi. Its Wi-Fi card has a MAC address. DHCP gives it an IP address on the college network (Lesson 30).
2. You open YouTube. DNS gives the server's IP (Lesson 29). The server is **outside** the college network.
3. Your laptop sends an **ARP request** for the college **default gateway's** IP. The gateway replies with its MAC.
4. Every frame you send now has **destination MAC = gateway**, **destination IP = YouTube server**.
5. Next day at home, the **IP is different** (new network), the **laptop's MAC is the same** (unless you turned on randomisation). Your phone, however, likely uses a different random MAC on the home Wi-Fi and on the college Wi-Fi.
6. If someone on the college Wi-Fi runs **ARP spoofing**, your traffic could pass through their laptop. **HTTPS** keeps the content unreadable.

---

## 5. Practical relevance (for a software engineer)
| Command | What it shows |
|---|---|
| `ipconfig /all` (Windows) | **"Physical Address"** = your MAC (one per adapter), plus IP and default gateway |
| `getmac` (Windows) | Just the MAC addresses of your adapters |
| `ip link` or `ip a` (Linux) | `link/ether 3c:52:82:1a:9f:04` = your MAC |
| `ifconfig en0` (macOS) | `ether ...` = your MAC |
| `arp -a` (Windows / macOS / Linux) | Your **ARP cache**: IP → MAC mappings |
| `ip neigh` (Linux) | The same neighbour (ARP) table, newer command |

- **Debugging:** "Two machines have the same IP" problems show up as **ARP conflicts** (gratuitous ARP detects them). If a device can't reach the gateway, check whether the gateway appears in `arp -a`.
- **Cloud / DevOps:** cloud VMs and containers get virtual MAC addresses; Wi-Fi MAC randomisation can break "MAC address allow-lists" on office networks.
- **Security:** understanding ARP spoofing explains why public Wi-Fi is risky and why **HTTPS everywhere** matters.
- Don't use a MAC address as a permanent "device ID" in apps: it can change, and mobile OSes restrict apps from reading it.

---

## 6. Important differences

### 6.1 MAC address vs IP address 🔴 (very common question)
| Feature | MAC address | IP address |
|---|---|---|
| Full form | Media Access Control address | Internet Protocol address |
| Layer | **Layer 2** (Data Link) | **Layer 3** (Network / Internet) |
| Size | **48 bits** | **32 bits** (IPv4) / **128 bits** (IPv6) |
| Written as | Hex, `3C:52:82:1A:9F:04` | Dotted decimal, `192.168.1.10` (IPv4) |
| Assigned by | **Manufacturer** (burned into the NIC) | **DHCP** server or admin; depends on the network |
| Changes when you move to another network? | **No** (unless software randomises it) | **Yes** |
| Scope | **Local network only** (hop by hop) | **End to end** across networks |
| Used by | **Switches** (and NICs) | **Routers** |
| Also called | Physical / hardware address | Logical address |
| Has a "network part"? | No (OUI is the maker, not the location) | Yes (network + host parts), so it can be routed |
| Found with | `ipconfig /all`, `ip link` | `ipconfig`, `ip a` |

**Analogy (only an analogy):** the MAC address is like **your name**: it goes with you wherever you go. The IP address is like **your postal address**: it changes when you move, and the postal system (routers) uses it to find where you are. The analogy breaks a little because MAC addresses can be changed and phones randomise them.

### 6.2 ARP vs RARP 🟢
| | ARP | RARP |
|---|---|---|
| Question | Known **IP** → find **MAC** | Known **MAC** → find **IP** |
| Used for | Every IPv4 frame on a LAN, today | Diskless machines at boot (old) |
| Status | In use everywhere (IPv4) | **Obsolete**, replaced by BOOTP / DHCP |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "A MAC address is a 48-bit hardware address of a network interface card, written as 6 pairs of hex digits. The first 24 bits identify the manufacturer. It is used at layer 2 to deliver frames inside the local network. ARP, the Address Resolution Protocol, finds the MAC address for a known IPv4 address on the local network: it broadcasts a request, and the owner replies with its MAC by unicast."

### 🗣️ 30-second answer: "IP address vs MAC address, and what is ARP?"
> "A MAC address is a 48-bit physical address burned into the network card by the manufacturer. It works at layer 2 and is used only inside the local network, so it changes at every hop. An IP address is a 32-bit (IPv4) or 128-bit (IPv6) logical address given by the network, usually through DHCP. It works at layer 3 and stays the same end to end, so routers use it. ARP connects the two: when my laptop knows an IP but needs the MAC to build the frame, it broadcasts 'Who has this IP?', the owner replies with its MAC, and both cache it. If the destination is on another network, the laptop ARPs for the default gateway's MAC instead."

### ❓ Most asked questions
**Q1. What is a MAC address?** A 48-bit hardware address of a network interface card, written as 6 hex pairs (e.g. `3C:52:82:1A:9F:04`). First 24 bits = OUI (manufacturer), last 24 bits = card. Used at layer 2 inside the local network.

**Q2. What is ARP and how does it work?** It finds the MAC address for a known IPv4 address on the same LAN. Check cache → broadcast request "Who has X? Tell Y" → owner replies by unicast → both cache it.

**Q3. Difference between IP address and MAC address?** Layer 3 vs layer 2; 32/128 vs 48 bits; logical vs physical; given by network vs by manufacturer; changes with network vs stays; end to end vs local hop; routers vs switches.

**Q4. ARP vs RARP?** ARP: IP → MAC (used today). RARP: MAC → IP (obsolete, replaced by BOOTP/DHCP).

**Q5. Is the ARP request broadcast or unicast? The reply?** Request = broadcast to `FF:FF:FF:FF:FF:FF`; reply = unicast.

**Q6. What is the ARP cache? How do you see it?** A table of recent IP → MAC mappings, with a timeout. `arp -a`.

**Q7. What is ARP spoofing?** An attacker sends fake ARP replies to link its MAC with someone else's IP (usually the gateway), so traffic flows through it: man-in-the-middle. Possible because ARP has no authentication.

### 🔁 Follow-up questions
- "Your laptop wants to reach google.com. Whose MAC does it ARP for?" → The **default gateway's**, because the server is on another network.
- "Does a broadcast cross a router?" → **No.** That's why ARP works only inside one LAN.
- "Can a MAC address be changed?" → Yes, in software (spoofing/randomisation), though the burned-in one stays in the hardware.
- "Why do we need both MAC and IP?" → IP finds the right **network** end to end (routable, hierarchical); MAC delivers the frame on each **local link**. MAC has no network part, so it can't be routed.
- "What does `FF:FF:FF:FF:FF:FF` mean?" → The broadcast MAC address.
- "Does IPv6 use ARP?" → No, it uses **Neighbor Discovery** (ICMPv6).
- "At which layer does ARP work?" → Between 2 and 3; sources differ (link layer in TCP/IP).
- "What is gratuitous ARP?" → An unrequested ARP about your own IP, to detect duplicate IPs or update caches.

### ⚠️ Common mistakes
- Saying a MAC address is **32 bits** or "the same as IP". It's **48 bits**.
- Saying the **ARP reply is broadcast**. Only the **request** is broadcast.
- Thinking your laptop ARPs for **google.com's** MAC. It ARPs for the **gateway**.
- Saying "MAC addresses can never change". They can in software, and phones randomise them.
- Saying "a router forwards ARP broadcasts". It doesn't.
- Mixing up **ARP** (IP → MAC) and **RARP** (MAC → IP), or saying DNS maps IP to MAC. DNS maps **names → IP**.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **ARP** is defined in **RFC 826** (1982). **RARP** is RFC 903 (1984).
- ARP messages are carried directly in Ethernet frames with **EtherType 0x0806** (RARP: 0x8035). **Opcode 1 = request, 2 = reply.** An ARP message for IPv4 over Ethernet is **28 bytes**.
- In the request, the **target hardware address field is all zeros** (unknown); the Ethernet destination is `FF:FF:FF:FF:FF:FF`.
- MAC address bit meanings (first byte): lowest bit = **I/G bit** (0 = unicast, 1 = multicast/group; broadcast is all ones). Next bit = **U/L bit** (0 = globally unique from the maker, 1 = locally administered, as in randomised addresses).
- Number of possible MAC addresses = 2⁴⁸ ≈ 281 trillion.
- Ethernet header: destination MAC (6 bytes) + source MAC (6 bytes) + type (2 bytes).
- ARP maps a **32-bit IPv4 address → 48-bit MAC address**. Typical MCQ: "Which protocol maps a logical address to a physical address?" → ARP.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/) | Voiced animations: MAC address in hex, OUI lookup, unicast vs broadcast, MAC vs IP, ARP step by step, ARP for the gateway, ARP spoofing |
| [Practical Networking: Traditional ARP](https://www.practicalnetworking.net/series/arp/traditional-arp/) | An animated diagram of an ARP request and reply between two hosts, plus ARP for the default gateway. Clear and interview-level. |
| [Practical Networking: ARP series](https://www.practicalnetworking.net/series/arp/address-resolution-protocol/) | Index of articles on traditional, proxy and gratuitous ARP, for when you want more depth. |
| [YouTube search: "ARP explained animation"](https://www.youtube.com/results?search_query=ARP+address+resolution+protocol+explained+animation) | Animated ARP explainers. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **MAC** = 48-bit hardware address of a NIC, 6 hex pairs. **First 24 bits = OUI (maker)**, last 24 = card. Layer 2, local network only.
2. **Hex:** 0–9, A–F; 1 hex digit = 4 bits; 2 digits = 1 byte. **Broadcast MAC = `FF:FF:FF:FF:FF:FF`.**
3. **MAC vs IP:** layer 2 vs 3 · 48 vs 32/128 bits · maker vs network · stays vs changes · hop by hop vs end to end · switch vs router.
4. **ARP** = IP → MAC. **Request broadcast, reply unicast**, both cache it (`arp -a`, entries time out). Different network → **ARP for the default gateway**.
5. ARP has no authentication → **ARP spoofing = man-in-the-middle**. RARP is obsolete (DHCP). IPv6 uses Neighbor Discovery.

---

## 11. Practice
👉 Open [practice.md](practice.md), or the [question bank: 61 questions](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/13-mac-address-arp/questions.html) (interactive, with model answers).
