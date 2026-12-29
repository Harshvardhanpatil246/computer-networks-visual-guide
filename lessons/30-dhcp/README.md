<!-- Folder: Lesson 30 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Without DHCP: typing settings by hand on every device (and the IP conflict it causes) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#why) |
| 2. DORA: Discover, Offer, Request, Acknowledge (how a new laptop gets its address) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#dora) |
| 3. Why broadcast? Why UDP? And what happens when two DHCP servers answer | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#broadcast) |
| 4. The lease: renew at 50%, rebind at 87.5%, expire, release (NAK, DECLINE) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#lease) |
| 5. DHCP relay agent: one DHCP server for many subnets | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#relay) |
| 6. Dynamic address, DHCP reservation, or static IP? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#reserve) |
| 7. When DHCP fails: 169.254 (APIPA), and checking and retrying with ipconfig | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#apipa) |
| 📋 **Question bank: 64 questions** (interview, scenarios, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/30-dhcp/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 30: DHCP (Dynamic Host Configuration Protocol) 🔴 MUST LEARN

## 0. In one line
**DHCP** (Dynamic Host Configuration Protocol) automatically gives a device everything it needs to join a network: an **IP address, subnet mask, default gateway and DNS servers**, as a **time-limited lease**. It does this in four messages, **DORA: Discover → Offer → Request → Acknowledge**, over **UDP** (server port **67**, client port **68**).

> Recap: Lesson 9 introduced **static vs dynamic** IP and said a DHCP server "lends" an address (a lease). Lesson 10 explained **0.0.0.0** ("no address yet"), **255.255.255.255** (broadcast to everyone on this network) and **169.254.x.x / APIPA** ("DHCP failed"). Lesson 5 listed DHCP's ports **67/68**. Lesson 11 explained the **subnet mask** and **default gateway**. Lesson 13 said RARP was replaced by BOOTP and then DHCP. Lesson 16 showed that your **home router runs a DHCP server**. Lesson 27 said DHCP uses **UDP because it must broadcast**. This lesson puts it all together: **how a device actually gets its address, step by step**. It is part of **Module 6 · Application Layer & Web**.

> 📌 **Asked as (pages we opened):** "What is DHCP?" (GUVI Q10, Guru99 Q47, Masai School Q30, Edureka Q35, PrepInsta fresher Q9, Final Round AI Q9, placementpreparation.io fresher list Q11) · "What do you understand by DHCP?" (Simplilearn) · "What is DHCP, and How does it Work?" (Tecmint Q9) · "What is DHCP (Dynamic Host Configuration Protocol)?" with follow-up "Why does the first message have to be a broadcast?" (underratedcoder Q5) · "What is DHCP and explain the DORA process." (GeeksforGeeks Q32) · "Explain DHCP briefly." / "Expand DHCP and describe how it works." (SoftwareTestingHelp Q23, Q46) · "What is DHCP and why is it used?" (Unstop Q11) · "What is APIPA and why is it important?" (GeeksforGeeks Q33) · "What is a DHCP relay agent and explain its purpose?" (PyNet Labs Q5) · "Which port does DHCP use?" (EDUCBA Q5).
> **Company ties (third-party prep sites, not the companies):** PrepInsta's **Infosys** section asks "What is the use of DHCP?" (Q3). underratedcoder's company table lists **"DHCP DORA"** as an interview focus for mid-tier and backend-focused companies (Zoho, Oracle, LTIMindtree, Persistent, Cisco). We found **no** DHCP question on the TCS (heynatively, FACE Prep), Wipro (heynatively), Capgemini, Deloitte or Cognizant GenC (placementpreparation.io) pages.
> **Exams:** ISRO CS 2016 ("Which network protocol allows hosts to dynamically get a unique IP number on each bootup?"), GATE CSE 2016 Set 1 ("Which one of the following protocols is NOT used to resolve one form of address to another one?" → DHCP), GATE CSE 2026 Set 2 as published on examside ("Which one of the following protocols may need to broadcast some of its messages?" → DHCP). Bankersadda's IBPS SO (IT Officer) syllabus lists DHCP under Computer Networks.

**How deep to go:** 🔴 definition, what it hands out, DORA in order with broadcast and UDP 67/68, lease, APIPA. 🟡 relay agent, reservation vs static, `ipconfig /release` / `/renew`, why the Request is broadcast. 🟢 T1/T2 timers, NAK/DECLINE/INFORM, rogue DHCP and starvation, DHCPv6.

---

## 1. What is it? 🔴

- **DHCP = Dynamic Host Configuration Protocol.** "Host" = any device on the network. "Configuration" = its network settings. "Dynamic" = given out automatically, and they can change.
- It is a **client-server** protocol (Lesson 3):
  - **DHCP client** = any device set to "obtain an IP address automatically": laptops, phones, smart TVs, cloud VMs.
  - **DHCP server** = the device that hands out the settings: your **home Wi-Fi router**, a Windows or Linux server in a company, or the cloud provider's network.
  - **DHCP relay agent** 🟡 = a helper (usually a router feature) that carries DHCP messages to a server on another subnet (3.7).
- The server keeps a **pool** (also called a **scope**) of free addresses, for example 192.168.1.2 to 192.168.1.254, and **lends** one to each client for a limited time: a **lease**.
- **Layer:** DHCP is an **application-layer** protocol (TCP/IP model) that runs over **UDP**. Its job, configuring IP, helps the network layer, which is why some textbooks teach it in the network-layer chapter.
- The standard is **RFC 2131** (1997). 🟢 RFC 2131: "DHCP is based on the Bootstrap Protocol (BOOTP)", an older protocol for booting computers over the network. That is why it shares BOOTP's ports 67 and 68.

**What a DHCP server hands out** (Microsoft: "Normally the DHCP server provides the client with at least this basic information: IP Address, Subnet Mask, Default Gateway". DNS servers are usually included too.)

| Setting | Example | Why the device needs it | Lesson |
|---|---|---|---|
| **IP address** | 192.168.1.23 | Its own address on this network | 9 |
| **Subnet mask** | 255.255.255.0 (/24) | Which addresses are "local" (same network) | 11 |
| **Default gateway** (router) | 192.168.1.1 | Where to send packets for other networks, e.g. the Internet | 11, 16 |
| **DNS server(s)** | 192.168.1.1 or 8.8.8.8 | Who turns names like google.com into IP addresses | 29 |
| **Lease time** | e.g. 1 day, 8 days | How long it may keep these settings before renewing | 3.5 |
| 🟢 Others ("options") | domain name, time server… | Extra settings the admin chooses | – |

---

## 2. Why do we need it? 🔴

- Every device needs **four settings** (IP, mask, gateway, DNS) before it can talk. Without DHCP an admin types them **by hand on every device**.
- **It doesn't scale.** 5 devices: fine. A college with 3,000 phones and laptops that come and go every hour: impossible.
- **Mistakes cause IP conflicts.** If two devices are given the same address, one or both lose connectivity. A typo in the gateway or DNS breaks the Internet for that device. SoftwareTestingHelp notes that DHCP cannot detect a manually configured device that uses an address from its pool, which then causes an IP conflict.
- **Addresses are wasted.** A laptop that left months ago still "owns" its manual address. With leases, unused addresses **come back to the pool** automatically.
- **Devices move.** Your phone goes from home Wi-Fi to college Wi-Fi to a café. Each network has different settings; DHCP gives the right ones on every network, with no typing.
- **Central control.** Change the DNS server once on the DHCP server, and every client picks it up at its next renewal.

> RFC 2131's promise: DHCP must "guarantee that any specific network address will not be in use by more than one DHCP client at a time."

---

## 3. How does it work?

### 3.1 DORA step by step 🔴 (most asked)

**Two words first:** a **broadcast** is a message to **every device on the local network** (IP 255.255.255.255, MAC FF:FF:FF:FF:FF:FF; Lessons 10 and 13). A **unicast** is a message to **one** device.

```
 New laptop (no IP yet)                              DHCP server (home router 192.168.1.1)
   │                                                     │
   │ 1. DISCOVER  "Is there a DHCP server?"    ─────────►│   broadcast
   │    0.0.0.0 : 68  →  255.255.255.255 : 67            │   (every device hears it; only servers answer)
   │                                                     │
   │◄──────── 2. OFFER  "You can have 192.168.1.23,      │   server → client
   │             mask /24, gateway .1, DNS .1,           │   (broadcast or unicast to the laptop's MAC)
   │             lease 1 day"   192.168.1.1 : 67 → : 68  │
   │                                                     │
   │ 3. REQUEST  "I accept 192.168.1.23 from    ────────►│   broadcast (still no IP of its own)
   │    server 192.168.1.1"  0.0.0.0 : 68 → 255.255.255.255 : 67
   │                                                     │
   │◄──────── 4. ACK  "Confirmed. It's yours for 1 day." │   lease recorded against the laptop's MAC
   │                                                     │
 Laptop now uses 192.168.1.23 / 24, gateway 192.168.1.1, DNS 192.168.1.1
 (addresses are examples; the shape matches Microsoft's packet capture in "DHCP Basics")
```

| Step | Sent by | Meaning (RFC 2131, Table 2) | Source IP → Destination IP | UDP ports |
|---|---|---|---|---|
| **D**iscover | Client | "Client broadcast to locate available servers." | **0.0.0.0 → 255.255.255.255** | 68 → 67 |
| **O**ffer | Server | "offer of configuration parameters" (a free address + settings) | server IP → client (broadcast, or unicast to the client's MAC) | 67 → 68 |
| **R**equest | Client | "requesting offered parameters from one server and implicitly declining offers from all others" | **0.0.0.0 → 255.255.255.255** | 68 → 67 |
| **A**ck | Server | "configuration parameters, including committed network address" | server IP → client (broadcast or unicast) | 67 → 68 |

- **Order:** client, server, client, server. **D-O-R-A.** The client starts.
- The Discover carries the client's **MAC address** (field `chaddr`). The server uses it to identify the client, and the lease is recorded against it.
- All four messages carry the same random **transaction ID** (`xid`) so the client can match replies to its own request. 🟢
- After the ACK, the client **should check** that no one else is using the address (for example with ARP, Lesson 13). If it is taken, the client sends **DHCPDECLINE** and starts again (3.6).
- If **no Offer** arrives, the client "times out and retransmits the DHCPDISCOVER message" (RFC 2131). UDP doesn't resend, so DHCP does it itself.
- 🟢 **Offer and ACK, broadcast or unicast?** The client has no IP address yet, so the server either **broadcasts** them or **unicasts them to the client's MAC address**, depending on a "broadcast flag" the client sets (RFC 2131 §4.1). Microsoft's capture shows them broadcast; the Discover and Request are always broadcast from a new client.

### 3.2 Why broadcast? Why UDP? Why ports 67 and 68? 🔴

1. **Why broadcast?** The new device has **no IP address** and **does not know the server's address**. It cannot send to someone it doesn't know, so it asks everyone. underratedcoder: "The client has no IP yet, so it cannot unicast to a server it does not know."
2. **Why UDP, not TCP?** TCP needs a **connection between two known endpoints**, set up with a handshake (Lesson 26), and TCP **cannot broadcast**. UDP sends a single datagram to everyone with **no connection** (Lesson 27). Loss is handled by DHCP itself: retry after a timeout.
3. **Ports:** "DHCP messages from a client to a server are sent to the 'DHCP server' port (**67**), and DHCP messages from a server to a client are sent to the 'DHCP client' port (**68**)" (RFC 2131). The client sends **from 68 to 67**; the server replies **from 67 to 68**.
4. 🟢 **Why does the client use a fixed port (68), not a random one?** The server's reply may be **broadcast**. If clients used random ports, a broadcast reply could land on some unrelated program on other hosts. RFC 951 (BOOTP): "since the server reply may be broadcast, a randomly chosen port number could confuse other hosts".

**IndiaBIX MCQ:** "Which of the following describe the DHCP Discover message?" → "It uses FF:FF:FF:FF:FF:FF as a layer 2 broadcast" and "It uses UDP as the Transport layer protocol."

### 3.3 Two DHCP servers: why the Request is broadcast 🟡

- A network may have **two DHCP servers** (for backup). Both hear the Discover and **both send an Offer**; each one holds its offered address for this client.
- The client accepts **one** offer (usually the first) and **broadcasts** its Request with a **server identifier** naming the chosen server.
- Microsoft: the Request is still broadcast "because more than one DHCP server may have responded and may be holding a reservation for an Offer made to the client. This lets those other DHCP servers know they can release their offered addresses and return them to their available pools."
- Only the chosen server sends the ACK.

### 3.4 What the server does with the request 🟢
- Picks a free address from the right pool (a reserved one if the MAC has a reservation, 3.8; often the client's previous address if it is free).
- RFC 2131: before handing out a reused address, the server "SHOULD probe the reused address before allocating the address, e.g., with an ICMP echo request" (a ping, Lesson 24).
- Records the lease: address → client MAC → expiry time.

### 3.5 The lease: renew, rebind, expire, release 🟡 (T1/T2 = 🟢 awareness)

- A **lease** = the address is a **loan for a fixed time**. RFC 2131 "dynamic allocation": "DHCP assigns an IP address to a client for a limited period of time".
- **Lease length** is set by the admin. Windows Server: "When a scope is created, the default lease duration is set to eight days." Microsoft suggests **shorter** leases where addresses are limited or clients "relocate often; for example, because they connect to conference rooms or wireless networks", and longer ones in stable networks.

```
 Lease = 8 days (Windows Server default)
 day 0 ───────────────── day 4 ──────────────────── day 7 ────── day 8
 ACK received            T1 = 50%                    T2 = 87.5%   lease ends
                         RENEW: unicast Request      REBIND: broadcast Request    stop using the
                         to the same server          to ANY server               address, start DORA again
                         → ACK, clock restarts       → ACK, clock restarts
```

| When | Name | What the client does (RFC 2131 §4.4.5; Microsoft troubleshooting guide) |
|---|---|---|
| **50%** of the lease (T1) | **Renewing** | "sends (via unicast) a DHCPREQUEST" to the server that gave the lease. Usually an ACK comes back and the lease restarts. Nothing else changes. |
| **87.5%** (T2) | **Rebinding** | That server didn't answer, so the client "sends (via broadcast) a DHCPREQUEST" to **any** server. |
| **100%** (expired) | **Expired** | "the client moves to INIT state, MUST immediately stop any other network processing" and starts again with Discover. |
| Any time | **Release** | The client unicasts **DHCPRELEASE** to give the address back early. Optional: "the correct operation of DHCP does not depend on the transmission of DHCPRELEASE messages." A device that just disappears lets its lease expire. |

- **Defaults:** "T1 defaults to (0.5 * duration_of_lease). T2 defaults to (0.875 * duration_of_lease)." (RFC 2131). Microsoft's real capture: lease **16 days**, T1 **8 days**, T2 **14 days**.
- underratedcoder puts it simply: "When the lease is halfway done, the client renews."
- **Why renew at half?** So there is plenty of time to retry if the server is busy or down, long before the lease runs out.

### 3.6 NAK, DECLINE and INFORM 🟢 (know one line each)

| Message | Sent by | Meaning (RFC 2131) | Example |
|---|---|---|---|
| **DHCPNAK** | Server | "client's notion of network address is incorrect (e.g., client has moved to new subnet) or client's lease as expired" | Your laptop wakes up on the college Wi-Fi and asks to keep its home address. The college server says **NAK**, and the laptop starts DORA. |
| **DHCPDECLINE** | Client | "network address is already in use" | After the ACK, the client's ARP check finds someone already using that address, so it refuses it. |
| **DHCPINFORM** | Client | "asking only for local configuration parameters; client already has externally configured network address" | A device with a static IP asks only for DNS and other settings. |
| **DHCPRELEASE** | Client | "relinquishing network address and cancelling remaining lease" | `ipconfig /release` |

🎯 RFC 2132 numbers the **8 message types**: 1 DISCOVER, 2 OFFER, 3 REQUEST, 4 DECLINE, 5 ACK, 6 NAK, 7 RELEASE, 8 INFORM.

### 3.7 DHCP relay agent 🟡

```
 Floor 1 (10.1.1.0/24)              Router = relay agent                 Server room (10.9.9.0/24)
 [Laptop] ── Discover (broadcast) ──► [10.1.1.1 | 10.9.9.1] ── unicast ──► [DHCP server 10.9.9.10]
                                       sets giaddr = 10.1.1.1               "giaddr is 10.1.1.1, so offer
 [Laptop] ◄─── Offer ─────────────── [relay] ◄──────── Offer ──────────     from the 10.1.1.0/24 pool"
 (Request and ACK travel the same way)
```

- **Problem:** the Discover is a broadcast, and routers don't forward broadcasts. Cisco: "UDP broadcasts normally are not forwarded because most routers are configured to not forward broadcast traffic." A company doesn't want a DHCP server on every floor.
- **Solution:** a **DHCP relay agent** ("any host that forwards DHCP packets between clients and servers", Cisco), usually a feature of the **router** on each subnet. On Cisco routers it is enabled with the `ip helper-address <server IP>` command; Microsoft calls it "DHCP relay agent / IP Helper".
- **How:** the relay picks up the broadcast, writes **its own address on that subnet** into the **giaddr** (gateway IP address) field, and sends the message to the server as a normal **unicast** (Cisco). The server uses giaddr to choose an address from **that subnet's pool** (RFC 2131 §4.3.1) and sends the reply back to the relay, which delivers it to the client.
- **Result:** one central DHCP server can serve many subnets. (PyNet Labs: "a relay agent removes the need to place a DHCP server on every subnet.")
- 🟢 The relay can also add the "relay agent information option (option82)" before forwarding (Cisco).

### 3.8 Dynamic, reserved and static addresses 🟡

RFC 2131 defines three ways a DHCP server can allocate an address:

| Type (RFC 2131) | Meaning | Use |
|---|---|---|
| **Dynamic allocation** 🔴 | "assigns an IP address to a client for a limited period of time" | Laptops, phones: the normal case |
| **Manual allocation** = **reservation** 🟡 | "a client's IP address is assigned by the network administrator, and DHCP is used simply to convey the assigned address" | Printers, CCTV recorders, small servers: same address every time |
| **Automatic allocation** 🟢 | "assigns a permanent IP address to a client" | Rare |

- **Reservation** = on the DHCP server, "this **MAC address** always gets **this IP**". underratedcoder: "A reservation pins one MAC to one address." The device is still a normal DHCP client.
- **Static IP** = typed **on the device itself**; DHCP is not involved at all (Lesson 9).

| | Dynamic (DHCP pool) | DHCP reservation | Static (manual on device) |
|---|---|---|---|
| Who sets it | DHCP server picks any free address | Admin, **on the DHCP server**, by MAC | Admin, **on each device** |
| Same address every time? | No, can change | **Yes** | **Yes** |
| Mask, gateway, DNS | From DHCP | From DHCP (change once, centrally) | Typed by hand |
| Conflict risk | Low (server tracks leases) | Low (server never gives it to anyone else) | Higher: keep it **outside** the pool, or use an **exclusion range** 🟢 |
| Typical use | Phones, laptops | Printers, NAS, CCTV | Routers, DHCP/DNS servers themselves |

**Why a reservation for a printer instead of static?** Settings stay in one place; the server never hands that address to another device; and if the gateway or DNS changes, the printer gets the new values at its next renewal.

### 3.9 When DHCP fails: APIPA (169.254.x.x) 🔴

- If no DHCP server answers, the client keeps retrying. **Windows then gives itself** an address from **169.254.0.0/16**, called **APIPA** (Automatic Private IP Addressing; Lesson 10; standard: RFC 3927).
- With APIPA the device can talk only to devices on the **same link**. There is **no gateway**, so **no Internet**.
- Windows keeps looking for a DHCP server in the background (older Microsoft docs say every five minutes) and switches to the real address when one answers.
- **Interview line:** "If a PC shows 169.254.x.x, it means it could not reach a DHCP server." (GeeksforGeeks Q33: "If a computer shows an address such as 169.254.x.x, it usually indicates a DHCP problem.")

### 3.10 Commands: see, release and renew your lease 🟡

| Command (Windows) | What it does (Microsoft Learn) |
|---|---|
| `ipconfig` | Shows IPv4/IPv6 address, subnet mask and default gateway |
| `ipconfig /all` | "Displays the full TCP/IP configuration": DHCP enabled?, DHCP server, lease obtained/expires, DNS servers, MAC |
| `ipconfig /release` | "Sends a DHCPRELEASE message to the DHCP server to release the current DHCP configuration and discard the IP address configuration" |
| `ipconfig /renew` | "Renews DHCP configuration" (asks DHCP again; after a release this is a fresh DORA) |
| `ipconfig /release6`, `/renew6` 🟢 | The same for DHCPv6 |

```
C:\> ipconfig /all          (example output; field names as Windows shows them,
                             values replaced with example private addresses)
Wireless LAN adapter Wi-Fi:
   Physical Address. . . . . . . . . : XX-XX-XX-XX-XX-XX      ← your MAC (hidden here)
   DHCP Enabled. . . . . . . . . . . : Yes                    ← it is a DHCP client
   IPv4 Address. . . . . . . . . . . : 192.168.1.23(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Lease Obtained. . . . . . . . . . : <date and time>        ← when the ACK arrived
   Lease Expires . . . . . . . . . . : <date and time>        ← when the lease ends
   Default Gateway . . . . . . . . . : 192.168.1.1
   DHCP Server . . . . . . . . . . . : 192.168.1.1            ← who gave the lease
   DNS Servers . . . . . . . . . . . : 192.168.1.1
```

**Troubleshooting quick table** 🟡

| You see | Likely meaning | Try |
|---|---|---|
| `169.254.x.x` | No answer from any DHCP server (APIPA) | Check Wi-Fi/cable; is the router's DHCP on? Is the pool full? `ipconfig /release` then `/renew` |
| A valid IP, but websites don't open | DHCP worked; the problem is elsewhere: wrong/unreachable gateway or DNS | `ping` the gateway (Lesson 24), check DNS (Lesson 29) |
| "IP address conflict" warning | Two devices on one address (often a static IP inside the pool) | Move static devices out of the pool, or use reservations |
| New devices get no address, old ones work | Pool (scope) **exhausted** | Bigger pool, shorter leases, remove stale leases |
| Only one subnet fails | Relay (`ip helper-address`) missing or wrong on that subnet's router | Fix the relay |

### 3.11 Security awareness: rogue DHCP and starvation 🟢 (details in Lesson 39)

- DHCP has **no built-in authentication**: TechTarget: "DHCP lacks any built-in mechanism that enables clients and servers to authenticate each other." A client trusts whichever server answers first.
- **Rogue DHCP server** = "a DHCP server on a network which is not under the administrative control of the network staff" (Wikipedia). It can be an **accident** (someone plugs a home router into the office network) or an **attack**: it hands out the attacker's machine as the **gateway** or **DNS server**, so traffic goes through the attacker (man-in-the-middle).
- **DHCP starvation** = an attacker "floods an Ethernet LAN with DHCP requests from spoofed (counterfeit) MAC addresses" (Juniper/HPE docs) until the pool is empty, so real users get no address. Often done before setting up a rogue server.
- **Defence: DHCP snooping** on switches. Ports are **trusted** (where the real server is) or **untrusted**; the switch "filters any DHCP server messages from untrusted ports" (Cisco Press). Rate limits and MAC limiting stop starvation.

### 3.12 IPv6: DHCPv6 and SLAAC 🟢
- IPv6 devices can build their own address with **SLAAC** (Lesson 12) or use **DHCPv6** (RFC 8415: clients listen on UDP **546**, servers and relays on **547**; messages Solicit, Advertise, Request, Reply). DHCP in this lesson means DHCP for IPv4.

---

## 4. Real-world example

**Your phone joins the college Wi-Fi:**
1. Wi-Fi connects (layer 2). The phone has **no IP address**.
2. **Discover** (broadcast) → the college's DHCP server, on another subnet, is reached through the **relay agent** on the access-layer router.
3. **Offer**: 10.20.5.77, mask /22, gateway 10.20.4.1, DNS servers, lease 2 hours (example values).
4. **Request** (broadcast) → **ACK**. The phone is online. `Settings → Wi-Fi → (network) → details` shows the address, gateway and DNS.
5. One hour later (50%), it **renews** with a unicast Request. You walk away, the lease **expires**, and the address returns to the pool for the next student.
6. If the college DHCP server were down, the phone would show **"connected, no Internet"** and (on Windows) a **169.254.x.x** address.

**Home:** your Wi-Fi router is the DHCP server, the default gateway **and** usually the DNS server the clients are given (they all show 192.168.1.1 or 192.168.0.1), as Lesson 16 showed.

---

## 5. Practical relevance (for a software engineer)

- **Cloud:** AWS: "Network devices in your VPC use Dynamic Host Configuration Protocol (DHCP)." EC2 instances get their IP lease and settings from Amazon's DHCP servers, and **DHCP option sets** control which DNS servers, domain names and NTP servers they use.
- **"It worked yesterday":** a test server or Raspberry Pi with a dynamic IP may get a **different address** after its lease or a reboot. Fix: a **DHCP reservation**, or reach it by a DNS name.
- **Debugging connectivity:** `ipconfig /all` tells you in seconds whether DHCP worked (valid IP + gateway + DNS) or failed (169.254). Valid IP but no web? It's not DHCP: check gateway and DNS.
- **Firewalls:** DHCP needs **UDP 67/68** open on the local network.
- **Security:** rogue DHCP is a reason companies enable **DHCP snooping**; never plug a home router into an office LAN.

---

## 6. Important differences

### 6.1 DHCP vs static IP 🔴

| | DHCP (dynamic) | Static IP |
|---|---|---|
| Configuration | Automatic, from a server | Typed by hand on each device |
| Address | Leased; may change | Fixed |
| Effort and errors | Low; server prevents duplicates | High; typos and conflicts |
| Best for | Phones, laptops, most clients | Routers, servers, DHCP/DNS servers |
| Middle way | **Reservation**: fixed address, still given by DHCP | – |

### 6.2 DHCP vs DNS vs ARP (GATE 2016 trap) 🟡

| Protocol | Job | Does it translate addresses? |
|---|---|---|
| **DHCP** | **Gives** a device its IP, mask, gateway, DNS | **No**: it assigns |
| **DNS** (Lesson 29) | Name → IP address | Yes |
| **ARP** (Lesson 13) | IP → MAC address (on the local network) | Yes |
| **RARP** 🟢 | MAC → IP (obsolete; replaced by BOOTP/DHCP) | Yes |

> DHCP tells your device **which** DNS server to use. DNS then does the name lookups. They are different protocols.

### 6.3 Renewing vs rebinding 🟢

| | Renewing (T1, 50%) | Rebinding (T2, 87.5%) |
|---|---|---|
| Sent to | The **same** server that gave the lease | **Any** server |
| How | **Unicast** Request | **Broadcast** Request |
| Why | Normal renewal | The first server did not answer |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"DHCP, the Dynamic Host Configuration Protocol, is a client-server protocol that automatically gives a device its IP address, subnet mask, default gateway and DNS servers for a limited time called a lease. It runs over UDP, on port 67 for the server and 68 for the client, and works in four steps called DORA: Discover, Offer, Request and Acknowledge."

### 🗣️ 30-second answer: "How does DHCP work?"
"When a device joins a network it has no IP address and doesn't know where the DHCP server is, so it broadcasts a Discover message from 0.0.0.0 to 255.255.255.255. A DHCP server replies with an Offer: a free address from its pool plus the subnet mask, gateway, DNS server and lease time. The client broadcasts a Request to accept that offer, which also tells any other servers they weren't chosen, and the server confirms with an Acknowledge. That's DORA. It uses UDP because the client has to broadcast and TCP can't. The address is only leased, so the client renews it at half the lease time. If the server is on another subnet, a relay agent on the router forwards the messages, and if no server answers at all, Windows falls back to a 169.254 APIPA address with no Internet."

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What is DHCP? Why is it used? How does it help network administration?** (15 sites: GUVI, Simplilearn, Tecmint, underratedcoder, SoftwareTestingHelp, Unstop, Guru99, Masai School, GeeksforGeeks, Edureka, PrepInsta incl. its Infosys section, Final Round AI, PyNet Labs, placementpreparation.io, EDUCBA) → Automatically assigns IP, mask, gateway, DNS as a lease, from a pool (scope); no manual typing, no duplicate addresses, addresses reused, central control.
2. **How does DHCP work? Explain DORA.** (8 sites; underratedcoder's company table lists "DHCP DORA" for mid-tier/backend companies) → Discover (client broadcast) → Offer (server) → Request (client broadcast) → Acknowledge (server). UDP 68 → 67 and back.
3. **What information does DHCP provide besides an IP address?** (asked by PyNet Labs, Final Round AI, IndiaBIX; inside 4 more answers) → Subnet mask, default gateway, DNS servers, lease time; other options such as domain name.
4. **DHCP vs static IP? What is a DHCP reservation?** (SoftwareTestingHelp, Unstop, placementpreparation.io, PyNet Labs, Final Round AI; underratedcoder) → Dynamic = leased, may change; static = typed on device; reservation = MAC → fixed IP, handed out by DHCP.
5. **Which ports and transport does DHCP use? Why UDP? Why is Discover a broadcast?** (EDUCBA, underratedcoder follow-up, IndiaBIX ×2, GATE CSE 2026, EduRev) → UDP 67 server, 68 client; no IP yet + unknown server → broadcast; TCP can't broadcast.
6. **What is a DHCP lease? How is it renewed?** (PyNet Labs, EDUCBA, EduRev; in underratedcoder, Masai, Tecmint answers) → Time-limited loan; renew (unicast) at 50%, rebind (broadcast) at 87.5%, then expire and restart.
7. **What is APIPA? What does 169.254.x.x mean?** (GeeksforGeeks Q33, PyNet Labs, EDUCBA; Tecmint answers) → Self-assigned link-local address when DHCP fails; local link only, no Internet.
8. **What is a DHCP relay agent?** (PyNet Labs Q5, Final Round AI Q8) → Router feature (ip helper-address) that forwards DHCP broadcasts as unicast to a server on another subnet; sets giaddr so the server picks the right pool.
9. **Troubleshooting: "Limited connectivity", IP but no websites, server down, pool exhausted.** (placementpreparation.io, PyNet Labs, Tecmint, Final Round AI) → See the table in 3.10.
10. **Commands to release and renew an IP?** (EDUCBA Q13–14; SoftwareTestingHelp Q22) → `ipconfig /release`, `ipconfig /renew`; `ipconfig /all` to see lease details.
11. 🟢 **DHCP snooping / rogue DHCP?** (Unstop Q78, Final Round AI Q14, Q15, Q24) → Unauthorized server gives wrong gateway/DNS; switches allow server replies only on trusted ports.
12. 🟢 **What are DHCPNAK / DHCPDECLINE / DHCPINFORM?** (PyNet Labs Q6, Q19, Q22; EDUCBA Q7; Final Round AI Q18, Q22) → see 3.6.

### 🔁 Follow-up questions
- **Why does the first message have to be a broadcast?** (underratedcoder) The client has no IP and doesn't know the server's address.
- **Why is the Request also broadcast, if the client already knows the server?** It still has no IP of its own, and the broadcast tells **other** servers whose offers were not chosen to return them to their pools.
- **What source and destination IP does the Discover use?** 0.0.0.0 → 255.255.255.255 (MAC: client → FF:FF:FF:FF:FF:FF).
- **What happens if the DHCP server goes down?** Existing clients keep working until their leases run out (they try to renew at 50% and rebind at 87.5%). New clients get no address → APIPA. Hence backup servers (failover).
- **What happens if two DHCP servers answer?** Two offers; the client picks one and names it in its broadcast Request; the other server takes its offer back.
- **Can DHCP work across routers?** Not by itself (broadcasts stop at the router); yes with a relay agent.
- **How does the server know which subnet the client is on?** From the interface it heard the broadcast on, or from **giaddr** when a relay forwarded it.
- **What prevents two clients getting the same IP?** The server's lease table; the server may ping a reused address first; the client checks with ARP and sends DECLINE if it's taken.
- **What is a DHCP scope?** The range (pool) of addresses a server can lease on one subnet, with its options (mask, gateway, DNS, lease time).
- **Where is DHCP in the OSI/TCP-IP model?** Application layer, over UDP.

### ⚠️ Common mistakes
- Saying DHCP uses **TCP**. It uses **UDP** (67/68).
- Swapping the ports: **67 = server**, **68 = client**.
- Getting the order wrong: it is **D-O-R-A**, and the **client** starts.
- Saying the server **broadcasts the Discover**. The **client** broadcasts Discover and Request.
- Saying DHCP **translates** names or addresses. That is DNS / ARP. DHCP **assigns**.
- Thinking a **lease** lasts forever, or that the address changes "every second". It is renewed, usually silently, at half the lease.
- Thinking DHCP gives **only** an IP address. It also gives the **mask, gateway and DNS**.
- Thinking 169.254.x.x is a normal address. It means **DHCP failed**.
- Saying a reservation is the same as a static IP. A reservation is **given by DHCP**; a static IP is **typed on the device**.

---

## 8. GATE / Govt exam corner 🎯
- **Full form:** Dynamic Host Configuration Protocol. RFC 2131. Based on BOOTP. **Application layer, over UDP.**
- **Ports:** server **67**, client **68** (UDP). DHCPv6: client 546, server 547.
- **DORA order:** Discover → Offer → Request → Acknowledge. Client messages (Discover, Request) are **broadcast** from a new client: source **0.0.0.0**, destination **255.255.255.255**, destination MAC **FF:FF:FF:FF:FF:FF** (IndiaBIX).
- **Which protocol may need to broadcast?** DHCP (GATE CSE 2026 Set 2, as published on examside; options SMTP, FTP, DHCP, HTTP).
- **Which protocol does NOT resolve one address form to another?** DHCP (GATE CSE 2016 Set 1; DNS, ARP and RARP do resolve).
- **Which protocol lets hosts dynamically get a unique IP on each bootup?** DHCP (ISRO CS 2016; options DHCP, BOOTP, RARP, ARP).
- **Lease timers:** T1 = 0.5 × lease (renew, unicast); T2 = 0.875 × lease (rebind, broadcast). Lease 8 days → T1 = **4 days**, T2 = **7 days**. Lease 24 h → **12 h** and **21 h**. Lease 16 days → 8 and 14 days (Microsoft's capture).
- **Message types (RFC 2132 option 53):** 1 DISCOVER, 2 OFFER, 3 REQUEST, 4 DECLINE, 5 ACK, 6 NAK, 7 RELEASE, 8 INFORM.
- **Common option codes (RFC 2132):** 1 subnet mask, 3 router (gateway), 6 DNS servers, 51 lease time, 53 message type, 54 server identifier.
- **Allocation types:** automatic (permanent), dynamic (limited time), manual (admin assigns; = reservation).
- **APIPA:** 169.254.0.0/16 when no DHCP server answers.
- **Relay:** forwards to a server on another subnet; fills **giaddr**; Cisco command `ip helper-address`.
- **Pool arithmetic (with Lesson 11):** a /24 has 254 usable host addresses; if the router keeps .1, a pool of .2–.254 can lease **253** addresses. A /26 has 62 usable; minus the gateway → **61**.

---

## 9. Watch it visually
- **[Microsoft Learn: DHCP (Dynamic Host Configuration Protocol) Basics](https://learn.microsoft.com/en-us/windows-server/troubleshoot/dynamic-host-configuration-protocol-basics)**: a real packet capture of all four DORA messages (source 0.0.0.0, destination 255.255.255.255, offered address, lease, T1/T2), plus a NAK. The table in 3.1 follows it.
- **[Microsoft Learn: Troubleshooting guide for DHCP](https://learn.microsoft.com/en-us/windows-server/troubleshoot/troubleshoot-dhcp-issue)**: short page on DORA, renew at 50%, rebind at 87.5%, relay agent / IP Helper, APIPA.
- **[Network Lessons: Introduction to DHCP](https://networklessons.com/ip-services/introduction-to-dhcp)**: diagrams of each DORA message and a Wireshark capture of the Discover (0.0.0.0 → 255.255.255.255, UDP 68 → 67). The rest of the page needs a free account.
- **[RFC 2131: Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131)**: the standard. See Table 2 (message types), section 3.1 (the four steps) and 4.4.5 (T1/T2).
- **[YouTube search: "DHCP DORA process explained animation"](https://www.youtube.com/results?search_query=DHCP+DORA+process+explained+animation)**: ⚠️ search link, no specific video verified.

---

## 10. Quick revision
1. **DHCP** = automatic network settings: **IP, mask, gateway, DNS** + **lease time**, from a server's **pool**. Client-server, application layer, **UDP 67 (server) / 68 (client)**.
2. **DORA:** **Discover** (client broadcast, 0.0.0.0 → 255.255.255.255) → **Offer** (server) → **Request** (client broadcast, names the chosen server) → **Ack** (server). Broadcast because the client has no IP and doesn't know the server; UDP because TCP can't broadcast.
3. **Lease:** renew at **50%** (unicast), rebind at **87.5%** (broadcast), expire → start again. **Release** = give it back (`ipconfig /release`). NAK = server says no; DECLINE = address already in use.
4. **Relay agent** (router, `ip helper-address`) carries DHCP to a server on another subnet (giaddr). **Reservation** = MAC → fixed IP via DHCP; **static** = typed on the device.
5. **169.254.x.x (APIPA)** = DHCP failed → no Internet. Check with `ipconfig /all`; retry with `/release` + `/renew`. Rogue DHCP / starvation → DHCP snooping (Lesson 39).

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
