<!-- Folder: Lesson 24 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why ICMP exists: a router cannot deliver a packet, and tells the sender | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#icmp) |
| 2. ping: echo request out, echo reply back, round trip timed | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#ping) |
| 3. Reading ping errors: host unreachable, timed out, could not find host | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#output) |
| 4. traceroute: TTL = 1, 2, 3… makes each router reveal itself | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#traceroute) |
| 5. No reply is not the same as down: a firewall silently drops ping | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#firewall) |
| 6. Debugging "no internet": the ping ladder from near to far | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#debug) |
| 📋 **Question bank: 63 questions** (interview, read-the-output drills, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/24-icmp-ping-traceroute/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

---

# Lesson 24: ICMP, ping, traceroute 🟡 IMPORTANT

## 0. In one line
**ICMP** (Internet Control Message Protocol) is IP's helper for **error and diagnostic messages**: a router that cannot deliver a packet sends back "destination unreachable", and a router that drops a packet because its TTL hit 0 sends back "time exceeded". **ping** uses ICMP **echo request / echo reply** to test whether a host is reachable and to measure the **round trip time**. **traceroute** (Windows: `tracert`) sends probes with **TTL = 1, 2, 3…** so that each router on the path answers with "time exceeded" and reveals itself.

> Recap: IP carries packets between networks (Lesson 7). Every IP packet has a **TTL** that each router lowers by 1; at 0 the packet is dropped (Lesson 8). A router that has no route for a destination drops the packet (Lesson 22). This lesson answers: **who tells the sender when that happens, and how do we use those messages to test and debug a network?**

> 📌 **Asked as:** "What is ICMP?" (GUVI Q14, Guru99 Q59, PrepInsta fresher Q13) · "Explain what ICMP is used for?" (PrepInsta intermediate Q9) · "Briefly explain what is ICMP?" (Edureka Q36) · "What is the role of ICMP in networking?" (Unstop Q38) · "What is ICMP and how does the ping command work?" (underratedcoder Q18) · "What is Ping?" (Guru99 Q60) · "Define ping." (Simplilearn Q11) · "What is a Ping?" (Edureka Q37) · "What is a ping command and its usage?" (Unstop Q29) · "What is tracert?" (Guru99 Q43) · "What is a traceroute command?" (Unstop Q30) · "What are ping and traceroute used for?" (computernetworkingnotes fresher Q45) · "A Server Can't Reach the Internet. Walk me Through your Troubleshooting." (Tecmint Q20) · "What port does ping use?" (computernetworkingnotes Top-100 Q56) · "Why Does ICMP Not Use TCP?" (GeeksforGeeks Q49).

**Why 🟡 overall, but 🔴 parts:** "What is ICMP?" and "What is ping?" each appeared in **6** of the fresher lists we opened, as often as "default gateway". So sections 1, 3 and 4 are 🔴. Traceroute appeared in 3 lists; the troubleshooting ladder in 4. Attacks never appeared as a fresher question (only in an ISRO paper), so they are 🟢.

---

## 1. What is ICMP? 🔴

- **IP is "best effort".** It tries to deliver a packet, but it has **no way of its own to report a problem**.
- **ICMP** = **Internet Control Message Protocol**. It carries **error messages** ("I could not deliver your packet") and **query / diagnostic messages** ("are you there?" → "yes").
- Defined in **RFC 792** (1981). The RFC says ICMP "uses the basic support of IP as if it were a higher level protocol, however, ICMP is actually an integral part of IP".
- **Layer:** network layer (OSI layer 3) / Internet layer of TCP/IP. It travels **inside an IP packet**, with IP **protocol number 1** (IANA). ICMPv6 for IPv6 is **58**.
- **No ports:** ICMP is **not** TCP or UDP, so there are **no port numbers**. ("What port does ping use?" → none.)
- **Not for reliability:** RFC 792 says the purpose is "to provide feedback about problems in the communication environment, not to make IP reliable". ICMP does not resend lost data; TCP does that (Lesson 26).
- **No ICMP errors about ICMP errors** (RFC 792: "no ICMP messages are sent about ICMP messages"), to avoid endless loops of error messages.

```
 ┌──────────────── IP packet ────────────────┐
 │ IP header (Protocol = 1) │ ICMP message    │
 │ src, dst, TTL …          │ type, code, …   │
 └───────────────────────────────────────────┘
        no TCP/UDP header → no port numbers
```

---

## 2. Why do we need it? 🔴

```
 Laptop ──► Router 1 ──► Router 2 ──✖  (no route to 10.9.0.0/16)
    ▲                        │
    └──── ICMP "Destination unreachable" ┘
```
- Without ICMP, the laptop just **waits**. It cannot tell "packet lost" from "server slow" from "wrong address".
- With ICMP, the router that gave up **tells the sender why**.
- The same messages power the two most used network tools: **ping** and **traceroute**.

---

## 3. How does it work? Message types 🟡 (types: read once)

| Message | Type | When it is sent | Used by |
|---|---|---|---|
| **Echo request** | 8 | "Are you there?" | ping (and Windows tracert) |
| **Echo reply** | 0 | "Yes, I am here" | ping |
| **Destination unreachable** | 3 | A router or host cannot deliver the packet. Codes: 0 net, 1 host, 2 protocol, 3 **port** unreachable, 4 fragmentation needed but DF set | ping errors, Linux traceroute's last hop |
| **Time exceeded** | 11 | Code 0: TTL reached 0 in transit. Code 1: fragment reassembly time ran out | **traceroute** |
| Redirect | 5 | "Use a better router for this destination" | 🟢 |
| Parameter problem | 12 | Bad header field | 🟢 |
| Source quench | 4 | Old "slow down" message, now **deprecated** (RFC 6633) | 🎯 old MCQs only |

All type and code numbers above are from RFC 792.

- **Error messages** (3, 11, 5, 12) report a problem with a packet that **someone else** sent; they go **back to the source** of that packet.
- **Query messages** (8/0) are asked and answered on purpose: ping.

---

## 3.1 ping 🔴
`ping <address or name>` sends ICMP **Echo request** messages and waits for **Echo reply** messages.

```
 You ──Echo request (type 8)──► … routers … ──► 8.8.8.8
 You ◄──Echo reply (type 0)─── … routers … ◄──  8.8.8.8
      └──────── round trip time (RTT) ────────┘
```

**Real output** (Windows 11, this course's PC, Dec 2026):
```
C:\> ping 8.8.8.8

Pinging 8.8.8.8 with 32 bytes of data:
Reply from 8.8.8.8: bytes=32 time=59ms TTL=116
Reply from 8.8.8.8: bytes=32 time=35ms TTL=116
Reply from 8.8.8.8: bytes=32 time=38ms TTL=116
Reply from 8.8.8.8: bytes=32 time=62ms TTL=116

Ping statistics for 8.8.8.8:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 35ms, Maximum = 62ms, Average = 48ms
```
| Field | Meaning |
|---|---|
| `bytes=32` | Size of the test data (Windows default 32 bytes; Linux default 56) |
| `time=59ms` | **Round trip time (RTT)**: there and back |
| `TTL=116` | TTL **left in the reply** when it reached you. The sender started it (commonly 64 on Linux, 128 on Windows) and each router lowered it by 1 |
| `Lost = 0 (0% loss)` | **Packet loss**: requests with no reply |
| Min / Max / Average | Delay and its variation (**jitter**) |

- **Windows:** 4 requests by default (`-n` count, `-t` until stopped). **Linux:** keeps going until **Ctrl+C** (`-c` count).
- ping proves **IP-level reachability**, delay and loss. It does **not** prove a website or app works: that needs its port (section 3.4).

### Useful ping targets 🔴
| Command | What it tests |
|---|---|
| `ping 127.0.0.1` (or `ping localhost`) | **Loopback**: your own TCP/IP software. The packet never leaves your PC, so it does **not** test the cable, Wi-Fi or network. |
| `ping 192.168.1.1` (your gateway) | Your local link (Wi-Fi/cable) and IP settings |
| `ping 8.8.8.8` | Internet reachability through gateway and ISP, **without DNS** |
| `ping google.com` | Same, **plus DNS** (name → IP) |

---

## 3.2 Reading ping errors 🔴

All outputs below are **real**, from the same Windows 11 PC (its address was 192.168.76.41).

**a) "Destination host unreachable"**
```
C:\> ping -n 2 192.168.76.250
Reply from 192.168.76.41: Destination host unreachable.
Reply from 192.168.76.41: Destination host unreachable.

Ping statistics for 192.168.76.250:
    Packets: Sent = 2, Received = 2, Lost = 0 (0% loss),
```
- Someone on the path **said** "I cannot deliver". Here it was **my own PC**: .250 is on my local network, ARP got no answer (Lesson 13), so the PC gave up. For a remote host, a **router** can send this message instead.
- ⚠️ **Trap:** "0% loss", because the error replies are counted as received. Always read the reply lines.

**b) "Request timed out"**
```
C:\> ping -n 2 10.255.255.1
Request timed out.
Request timed out.

Ping statistics for 10.255.255.1:
    Packets: Sent = 2, Received = 0, Lost = 2 (100% loss),
```
- **Silence**: nothing came back within the timeout (Windows default 4 seconds). Host down, path broken, **or a firewall dropping ICMP**.

**c) "could not find host"**
```
C:\> ping -n 1 no-such-host-xyz.invalid
Ping request could not find host no-such-host-xyz.invalid. Please check the name and try again.
```
- **DNS** could not turn the name into an IP, so **no ping packet was sent**. A DNS problem, not a path problem (Lesson 29).

| Message | Means |
|---|---|
| `Reply from … time=… TTL=…` | Success |
| `Destination host unreachable` | A device on the way (often your PC or a router) said it cannot deliver |
| `Request timed out` | No answer at all: down, broken path, or ping blocked |
| `could not find host` | DNS failed; nothing was sent |

---

## 3.3 traceroute / tracert 🔴
Shows **every router (hop)** between you and the destination, and the delay to each.

**How (uses TTL from Lesson 8):**
```
 TTL=1 ─► R1: TTL 1→0, drop ─► "Time exceeded" from R1      → hop 1 = R1
 TTL=2 ─► R1 (2→1) ─► R2: 1→0, drop ─► "Time exceeded" from R2 → hop 2 = R2
 TTL=3 ─► … R3 drops ─► "Time exceeded" from R3              → hop 3 = R3
 TTL=4 ─► reaches the destination ─► it answers (echo reply / port unreachable) → done
```
- Each "time exceeded" message comes **from** the router that dropped the probe, so its source address **is** that hop.
- **3 probes per hop** → three times per row. Default limit **30 hops**.

| | Windows `tracert` | Linux `traceroute` |
|---|---|---|
| Probe packets (default) | **ICMP echo request** | **UDP** to "unlikely" ports starting at **33434** |
| How the last hop answers | Echo reply | ICMP **port unreachable** (type 3, code 3) |
| Other options | `-d` no name lookup, `-h` max hops | `-I` ICMP echo, `-T` TCP SYN |
| Routers answer with | ICMP time exceeded (both) | ICMP time exceeded (both) |

Sources: Microsoft tracert docs ("sending ICMP echo Request or ICMPv6 messages … with incrementally increasing time to live (TTL) field values"); Linux traceroute man page (UDP, port 33434, `-I`, `-T`, 3 probes, max 30).

**Real output** (same PC; `-d` = no names, `-4` = IPv4). ⚠️ Hops 3–5 (my ISP's routers) were **replaced with documentation addresses**; everything else is unchanged:
```
C:\> tracert -d -4 8.8.8.8

Tracing route to 8.8.8.8 over a maximum of 30 hops

  1     4 ms     4 ms     3 ms  192.168.76.135      ← my gateway (a phone hotspot)
  2    33 ms    30 ms    51 ms  192.168.72.131
  3    50 ms    43 ms    31 ms  203.0.113.94        ← ISP (replaced)
  4     *       71 ms    23 ms  203.0.113.93        ← ISP (replaced); one probe got no reply
  5   287 ms    46 ms    27 ms  198.51.100.218      ← ISP (replaced)
  6   582 ms    44 ms    30 ms  173.194.125.54
  7    37 ms    37 ms    50 ms  192.178.84.177
  8   270 ms    37 ms    33 ms  142.251.64.11
  9   386 ms    31 ms    37 ms  8.8.8.8

Trace complete.
```
**Reading it:**
- Row number = hop count. 9 hops to 8.8.8.8.
- Three times = three probes. A single spike (582 ms at hop 6, then 44 and 30) is usually that router being slow to **answer**, not slow to **forward**: routers treat replies to traceroute as low priority. Look for delay that **starts at one hop and stays high for all later hops**.
- `*` = that probe got no reply in time. A full row `*  *  *` = the router did not answer at all (Microsoft: some routers "don't return time Exceeded messages … In this case, a row of asterisks (*) is displayed"). If **later hops answer**, the path is fine. If stars continue **to the end**, the trail is lost there (filtering, or a real break).

---

## 3.4 No reply ≠ down 🟡
- Many **firewalls** (Lesson 38), servers and cloud setups **drop ICMP echo**. ping then shows "Request timed out", but the website works, because HTTPS (TCP 443) is allowed.
- underratedcoder's follow-up: why can ping fail while HTTPS works? → a firewall drops ICMP but allows TCP 443.
- **Test the port the app uses:**
```
PS> Test-NetConnection google.com -Port 443   → TcpTestSucceeded : True   (real run)
$ curl -I https://www.google.com              → HTTP/1.1 200 OK            (real run)
```
- The reverse also happens: ping works but the app fails (the service is stopped, or its port is blocked). ping does not use ports.

---

## 4. Real-world example: the debugging ladder 🔴
"My app says no internet." Test from **near to far**; stop at the first rung that fails (layer by layer, Lesson 6; Tecmint Q20 gives the same order):
```
 1. ping 127.0.0.1          → own TCP/IP stack
 2. ping <gateway>          → Wi-Fi/cable + IP settings   (ipconfig / ip route to find it)
 3. ping 8.8.8.8            → gateway, ISP, routing (no DNS involved)
 4. ping google.com         → DNS
 5. curl / browser / port   → the service itself
```
| Pattern | Likely problem |
|---|---|
| 2 fails | Local: Wi-Fi, cable, IP address (169.254.x.x = no address from DHCP, Lessons 10 and 30), gateway |
| 2 works, 3 fails | Gateway or ISP → `tracert 8.8.8.8`, see the **last hop that answers** |
| 3 works, 4 fails ("could not find host") | **DNS** (Lesson 29) |
| 4 works, 5 fails | The service/port: app down, firewall, wrong port |

---

## 5. Practical relevance (for a software engineer)
- **"Is it the network or my code?"**: run the ladder before you debug code.
- **Latency:** ping gives RTT; useful to compare regions/servers. (Tecmint Q17 says latency is measured in milliseconds with tools like ping.)
- **Cloud:** cloud firewalls (for example AWS security groups) let in only the traffic you add rules for. If you allowed SSH and HTTPS but not ICMP, the VM will not answer ping although SSH and HTTPS work. Test ports instead. (Firewalls: Lesson 38.)
- **Slow site:** traceroute (or `mtr`, ping + traceroute combined, 🟢) shows where delay or loss starts (underratedcoder Q28).
- **Path MTU discovery** 🟢: "fragmentation needed" (type 3 code 4) / ICMPv6 "Packet Too Big" tell the sender to use smaller packets. Blocking all ICMP can break this ("small pings work, large downloads hang", underratedcoder Q29 follow-up).

---

## 6. Important differences

### 6.1 ping vs traceroute 🔴
| | ping | traceroute / tracert |
|---|---|---|
| Question | Can I reach it? How long? Any loss? | Which routers are on the way? Where does it slow down or stop? |
| ICMP used | Echo request / echo reply | TTL = 1, 2, 3… + **time exceeded** replies |
| Output | One line per reply + loss/RTT summary | One row per hop, three times per row |
| Probes | ICMP echo | Windows: ICMP echo · Linux: UDP (default) |

### 6.2 Other pairs
| Pair | Difference |
|---|---|
| ICMP vs TCP/UDP | ICMP: network layer, inside IP, no ports, no connection, control messages. TCP/UDP: transport layer, ports, carry app data |
| Destination unreachable vs Request timed out | Someone **replied** "cannot deliver" vs **nothing** came back |
| Destination unreachable vs Time exceeded | Cannot deliver (no route, host/port missing) vs TTL reached 0 |
| ping 127.0.0.1 vs ping a website | Own TCP/IP software only vs the whole path + DNS (if a name is used) |
| tracert vs traceroute | Windows, ICMP echo probes vs Linux/macOS, UDP probes by default |
| ICMP vs ICMPv6 | IPv4 helper (protocol 1) vs IPv6 helper (next header 58), which also does Neighbor Discovery |

### 6.3 ICMPv6 🟢
IPv6 uses **ICMPv6** (RFC 4443). It does everything ICMP does and also carries **Neighbor Discovery** (RFC 4861: Router Solicitation/Advertisement, Neighbor Solicitation/Advertisement, Redirect), which does the job of ARP in IPv6 (Lessons 12, 13). Blocking all ICMPv6 breaks IPv6.

### 6.4 ICMP-based attacks 🟢 (details in Lesson 39)
| Attack | Idea |
|---|---|
| **Ping flood** | Send huge numbers of echo requests to use up the victim's bandwidth/CPU (a DoS) |
| **Ping of death** | An oversized, malformed ping: fragments that add up to more than the IPv4 maximum of 65,535 bytes; reassembly causes a **buffer overflow** on old systems (ISRO CSE 2023 Q59) |
| **Smurf attack** | Echo requests sent to a **broadcast** address with the **victim's IP spoofed** as source; every host replies to the victim (amplification). Fixed by routers not forwarding directed broadcasts (RFC 2644) |

This is why some admins rate-limit or filter ICMP. Blocking **all** ICMP is not recommended (it breaks path MTU discovery and troubleshooting).

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "ICMP, the Internet Control Message Protocol, is a network layer helper protocol of IP. Devices use it to send error and diagnostic messages, for example destination unreachable or time exceeded. It travels inside IP packets with protocol number 1 and has no port numbers. The ping tool uses ICMP echo request and echo reply, and traceroute uses TTL and time exceeded messages."

### 🗣️ 30-second answer: "How do ping and traceroute work?"
> "Ping sends ICMP echo requests to a host and waits for echo replies. If replies come back, the host is reachable, and ping shows the round trip time, the TTL and packet loss. Traceroute finds the path: it sends probes with TTL 1, then 2, then 3 and so on. Each router decreases the TTL, and the router where it reaches zero drops the probe and sends back an ICMP time exceeded message, which reveals its address. That builds the hop-by-hop list until the destination answers. Windows tracert uses ICMP echo probes; Linux traceroute uses UDP by default. If there's no reply, it doesn't always mean the host is down, because firewalls often block ICMP."

### ❓ Most asked questions (ordered by how many lists we found them in)
**Q1. What is ICMP? What is it used for?** (6 lists: GUVI Q14, Guru99 Q59, PrepInsta fresher Q13 + intermediate Q9, Edureka Q36, Unstop Q38, underratedcoder Q18) → IP's error/diagnostic protocol; destination unreachable, time exceeded, echo; network layer; protocol 1; used by ping and traceroute.

**Q2. What is ping? How does it work?** (6 lists: Guru99 Q60, Simplilearn Q11, Edureka Q37, Unstop Q29, underratedcoder Q18, computernetworkingnotes Q45) → echo request/reply; reachability, RTT, TTL, loss.

**Q3. A machine can't reach the internet. How do you troubleshoot?** (4 lists: Tecmint Q20, PrepInsta intermediate Q13, computernetworkingnotes basic Q46, underratedcoder Q20 follow-up "You can ping the gateway but not 8.8.8.8. What failed?") → the ladder in section 4.

**Q4. What is traceroute / tracert? How does it work?** (3 lists: Guru99 Q43, Unstop Q30, computernetworkingnotes Q45) → increasing TTL + time exceeded.

**Q5. What is RTT?** (3 lists: IndiaBIX technical p.5 Q20, GeeksforGeeks Q54, computernetworkingnotes basic Q40) → time there and back; ping shows it.

**Q6. What does ping 127.0.0.1 test?** (2 lists: SoftwareTestingHelp Q17, computernetworkingnotes basic Q41; also Cisco NetAcad quiz Q1) → own TCP/IP stack only; not the network.

**Q7. What port does ping use? Why doesn't ICMP use TCP?** (2 lists: computernetworkingnotes Top-100 Q56, GeeksforGeeks Q49) → none; ICMP is network layer, inside IP, small control messages need no connection.

**Q8. Ping fails but the website opens. Why?** (underratedcoder Q18 follow-up) → firewall blocks ICMP, allows TCP 443.

### 🔁 Follow-up questions
- What is TTL, and what happens at 0? → hop limit; router drops and sends time exceeded (Unstop lists "significance of the TTL field in an IP packet").
- Request timed out vs destination host unreachable? → silence vs someone replied "cannot deliver".
- What does `* * *` in tracert mean? → no reply from that hop; fine if later hops answer.
- Why does Linux traceroute use UDP? → its default; ICMP with `-I`, TCP with `-T`; the destination answers port unreachable.
- Why does the TTL in ping replies differ between hosts? → different starting values (64, 128, …) minus hops.
- Does ICMP make IP reliable? → No; it only reports.
- What replaces ARP in IPv6, and what does it use? → Neighbor Discovery over ICMPv6 (GeeksforGeeks Q35).

### ⚠️ Common mistakes
- "ICMP is a transport layer protocol" / "ping uses port 7 or a TCP port". No: network layer, no ports. (Port 7 is the separate Echo *service* over TCP/UDP, not ping.)
- "No ping reply = server down." No: ICMP is often blocked.
- "0% loss means the ping worked." Not if the replies say *Destination host unreachable*.
- "Ping measures speed/bandwidth." It measures **delay (RTT)** and loss, not bandwidth.
- "ping 127.0.0.1 tests my network card and cable." It never leaves the PC.
- "tracert and traceroute work the same way." Windows uses ICMP echo; Linux uses UDP by default.
- "ICMP resends lost packets." No; TCP does that.

---

## 8. GATE / Govt exam corner 🎯
- **GATE IT 2005 Q26:** how traceroute identifies hosts → "By ensuring that an ICMP reply packet is returned to A by each router en-route to B, in the ascending order of their hop distance from A" (accepted answer; the real message is the time-exceeded **error**).
- **ISRO CSE 2023 Q59:** cause of ping of death → **buffer overflow**.
- **Cisco NetAcad-style MCQs** (itexamanswers): ping 127.0.0.1 tests the TCP/IP stack; ping uses ICMP; a router decrements TTL by 1 and, at 0, discards and sends **time exceeded**; in IPv6 the **Hop Limit** field expires packets.
- Types to recognise: **0** echo reply, **3** destination unreachable (code 3 = port unreachable), **4** source quench (deprecated), **5** redirect, **8** echo request, **11** time exceeded, **12** parameter problem.
- ICMP = IP protocol **1**; ICMPv6 = **58**. ICMP errors are sent **to the source**, never about another ICMP error.
- 🟢 An ICMP error carries the IP header of the dropped packet plus the first 64 bits (8 bytes) of its data (RFC 792), so the sender can match it to the right connection.

---

## 9. Watch it visually
| Resource | What you will see |
|---|---|
| [RIPE Labs: Ping and Traceroute](https://labs.ripe.net/author/ggm/ping-and-traceroute) | Article from RIPE NCC: echo for RTT/loss, TTL + time exceeded for the path, the tools' limits, ICMPv6. |
| [NetworkLessons: Traceroute](https://networklessons.com/troubleshooting/traceroute) | Diagrams of probes with TTL 1–4 and time-exceeded replies, plus Windows/Linux/Cisco output. First part free; the rest needs a free account. |
| [Microsoft Learn: tracert](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert) and [ping](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping) | Official command reference: how they work, all options, defaults. |
| [Linux man page: traceroute(8)](https://man7.org/linux/man-pages/man8/traceroute.8.html) | The UDP default, `-I` / `-T`, and what `*`, `!H`, `!N` mean. |
| [YouTube search: "how traceroute works TTL"](https://www.youtube.com/results?search_query=how+traceroute+works+TTL+ICMP) | ⚠️ Search link: a specific video was not verified. |

---

## 10. Quick revision
1. **ICMP** = IP's error/diagnostic messenger. Network layer, **inside IP (protocol 1)**, **no ports**, does not make IP reliable.
2. Key types: **echo request 8 / echo reply 0** (ping), **destination unreachable 3**, **time exceeded 11** (TTL hit 0; traceroute).
3. **ping** = echo request/reply → reachable? **RTT**, TTL, **loss**. Timed out = silence; host unreachable = someone said no; could not find host = DNS.
4. **traceroute** = TTL 1, 2, 3… → each router replies time exceeded → hop list. tracert: ICMP echo; Linux: UDP. `*` = no reply from that hop.
5. **No reply ≠ down** (firewalls). Debug ladder: 127.0.0.1 → gateway → 8.8.8.8 → a name (DNS) → the app's port.

---

## 11. Practice
→ [practice.md](practice.md) (5 questions + 3 MCQs, answers not given)
