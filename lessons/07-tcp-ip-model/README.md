<!-- Folder: Lesson 7 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The 4 layers of TCP/IP | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#what) |
| 2. OSI (7) mapped to TCP/IP (4) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#mapping) |
| 3. Why the Internet uses TCP/IP, not OSI (history) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#why) |
| 4. Data through routers: only the bottom layers at each hop | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#flow) |
| 5. Sort the protocols into their layers | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#sort) |
| 6. Developer tools for each layer (ipconfig, ping, netstat, curl) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#tools) |
| 📋 **Question bank: 48 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/#practice) |

📄 Text versions: [questions.md](questions.md) (all 48 questions, no answers) · [practice.md](practice.md)

---

# Lesson 7: TCP/IP Model 🔴 MUST LEARN

## 0. In one line
The **TCP/IP model** is the **4-layer model the real Internet actually uses**: **Application, Transport, Internet, Network Access**. It is named after its two most important protocols, **TCP** and **IP**.

> Connects to Lesson 6: OSI is the 7-layer **reference** model used to explain networking. TCP/IP is the **practical** model that is actually implemented. Interviewers love asking you to **compare the two**.

> 📌 **Asked as:** "What's the difference between the OSI model and the TCP/IP model?" (Tecmint), "What is the TCP/IP model?" (GUVI). An interview-prep site lists "OSI vs TCP/IP" as a focus area for TCS, Infosys, Wipro, Cognizant, Capgemini and Accenture.

---

## 1. What is it? 🔴

**TCP/IP model** (also called the **Internet protocol suite**) = a 4-layer model that describes how data travels over the Internet. Every phone, laptop and server you use runs a **TCP/IP stack** (the software that implements these layers).

| # | TCP/IP layer | Job | Main protocols | OSI layers it covers |
|---|---|---|---|---|
| 4 | **Application** | Services for apps (includes formatting, encryption, sessions) | HTTP, HTTPS, FTP, SMTP, DNS, DHCP, SSH | 7, 6, 5 |
| 3 | **Transport** | Process-to-process delivery, ports, reliability | **TCP**, **UDP** | 4 |
| 2 | **Internet** | IP addressing and routing across networks | **IP**, ICMP | 3 |
| 1 | **Network Access** (Link) | Deliver frames on the local network + send bits | Ethernet, Wi-Fi, MAC addresses | 2, 1 |

```
        OSI (7)                     TCP/IP (4)
   ┌──────────────┐            ┌────────────────┐
   │ Application  │ ┐          │                │
   │ Presentation │ ├────────► │  Application   │
   │ Session      │ ┘          │                │
   │ Transport    │ ─────────► │  Transport     │
   │ Network      │ ─────────► │  Internet      │
   │ Data Link    │ ┐          │                │
   │ Physical     │ ┘────────► │ Network Access │
   └──────────────┘            └────────────────┘
```

> 🟡 Some textbooks show TCP/IP with **5 layers** (they split Network Access into **Data Link** and **Physical**). Both are correct. In interviews say "**4 layers**, sometimes shown as 5".

**Memory trick (top → bottom):** **A**ll **T**eachers **I**nspire **N**erds → **A**pplication, **T**ransport, **I**nternet, **N**etwork Access.

---

## 2. Why do we need it? / Why does the Internet use TCP/IP, not OSI? 🔴
- TCP/IP was **built and used first**. It was designed in the **1970s** for the US Department of Defense's research network (**ARPANET**), which **switched to TCP/IP on 1 January 1983**. The OSI model was published by ISO later (**1984**). By then, TCP/IP was already running.
- TCP/IP is **simpler** (4 layers) and was **proven in practice**.
- Its protocols are **open and free**, so everyone adopted them.
- In short, **OSI = model first, protocols later**; **TCP/IP = protocols first, model described from them**.

---

## 3. How does it work?

### 3.1 Each layer
**4. Application layer** 🔴
- Everything an app needs from the network: HTTP/HTTPS (web), SMTP/IMAP (email), DNS (names), DHCP (auto IP), FTP, SSH.
- It **combines OSI's Application, Presentation and Session** layers. Encryption (TLS) and sessions are handled by the application/protocols themselves.

**3. Transport layer** 🔴
- Same as OSI transport: **port numbers**, segmentation, reliability.
- **TCP**: connection-oriented, reliable. **UDP**: connectionless, fast (Lesson 5 preview; full lessons 26–27).

**2. Internet layer** 🔴
- **IP addressing and routing**: moves packets from the source network to the destination network across many routers.
- Protocols: **IP** (IPv4, IPv6), **ICMP** (error messages, used by `ping`).
- 🟢 **ARP** (finds a MAC address from an IP address) sits between Internet and Network Access (Lesson 13).

**1. Network Access layer** 🔴 (also called Link / Network Interface layer)
- Delivers **frames** on the **local** network using **MAC addresses** and sends the actual **bits** over cable, fibre or Wi-Fi.
- **Combines OSI's Data Link and Physical** layers. Technologies: Ethernet, Wi-Fi.

### 3.2 Data flow through TCP/IP (encapsulation) 🔴
```
 Application : message / data          "GET /index.html"
 Transport   : + TCP header  → SEGMENT  [TCP | data]
 Internet    : + IP header   → PACKET   [IP | TCP | data]
 Network Acc.: + MAC header + trailer → FRAME → BITS on the wire
```
**Routers in the middle only go up to the Internet layer.** They read the IP address to choose the next hop; they don't open your HTTP data. Only the **two end devices** use all 4 layers.
```
  Your laptop        Router           Router          Server
  Application  ─────────────── (end-to-end) ─────────► Application
  Transport    ─────────────── (end-to-end) ─────────► Transport
  Internet  ◄──► Internet ◄──► Internet ◄──────────► Internet
  Net Access◄──► Net Access◄─► Net Access ◄────────► Net Access
```
- Application and transport are **end-to-end** (only the two hosts).
- Internet and network access are **hop-by-hop** (every router on the path).

---

## 4. Real-world example: sending a WhatsApp message (mapped to TCP/IP)
| Layer | What happens |
|---|---|
| Application | WhatsApp creates the message, end-to-end encrypts it, and hands it to the network to send to WhatsApp's server |
| Transport | **TCP** connection to the server, with a port number |
| Internet | **IP** packets with your phone's and the server's IP addresses; routers forward them |
| Network Access | Frames over **Wi-Fi** to your router (or the mobile network), then fibre and cables |

---

## 5. Practical relevance (for a software engineer): tools by layer
| Tool / command | Layer | What it checks |
|---|---|---|
| `ipconfig` (Windows) / `ip a` (Linux) | Internet + Network Access | Your IP address, MAC address, default gateway |
| `ping google.com` | Internet (ICMP) | Can I reach that host? How long does it take? |
| `tracert` / `traceroute` | Internet | Which routers does my packet pass through? |
| `netstat -an` / `ss` | Transport | Which ports are open / connected? |
| `curl https://api.example.com` | Application | Does the HTTP API respond correctly? |

- When you write code with **sockets** or call `fetch()`, your app sits at the **Application** layer and the operating system's **TCP/IP stack** handles transport, internet and network access for you.
- "**The TCP/IP stack**" is the phrase you'll hear at work, not "the OSI stack".

---

## 6. Important differences

### 6.1 OSI vs TCP/IP 🔴 (very common question)
| Feature | OSI | TCP/IP |
|---|---|---|
| Layers | **7** | **4** (sometimes shown as 5) |
| Developed by | **ISO** | **US Department of Defense** (ARPANET research) |
| Nature | **Reference / theoretical** model | **Practical**, implemented model (the Internet runs on it) |
| Order of creation | Model first, protocols later | Protocols first, model described later |
| Session & Presentation | Separate layers | Merged into the Application layer |
| Data Link & Physical | Separate layers | Merged into Network Access |
| Layer 3 name | Network | **Internet** |
| Usage today | Teaching, troubleshooting vocabulary | Real-world networking everywhere |
| Named after | Its purpose (open interconnection) | Its two main protocols (**TCP** and **IP**) |

### 6.2 Similarities 🟡
- Both are **layered**; both have **Application, Transport** and a **network/internet** layer.
- In both, **transport** gives end-to-end delivery and **network/internet** does routing.
- Both use **encapsulation** (headers added going down).

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "The TCP/IP model is the 4-layer model that the Internet actually uses: Application, Transport, Internet and Network Access. The Application layer covers protocols like HTTP and DNS, Transport gives end-to-end delivery with TCP or UDP, the Internet layer does IP addressing and routing, and Network Access sends frames and bits over the local link like Ethernet or Wi-Fi."

### 🗣️ 30-second answer: "OSI vs TCP/IP?"
> "OSI is a 7-layer reference model by ISO, while TCP/IP is a 4-layer practical model developed for the US Department of Defense's ARPANET, and it's what the Internet actually runs on. TCP/IP merges OSI's Application, Presentation and Session layers into one Application layer, keeps Transport, calls the Network layer the Internet layer, and merges Data Link and Physical into Network Access. OSI was designed as a model first, while TCP/IP's protocols were built first and the model came from them. OSI is still useful for teaching and troubleshooting."

### ❓ Most asked questions
**Q1. What is the TCP/IP model? Name its layers.** Application, Transport, Internet, Network Access.

**Q2. Difference between OSI and TCP/IP?** 7 vs 4 layers; ISO vs DoD; reference vs practical; model-first vs protocol-first; merged layers.

**Q3. Which OSI layers map to the TCP/IP Application layer?** Application, Presentation, Session (7, 6, 5).

**Q4. Why is it called TCP/IP?** After its two core protocols: TCP (transport) and IP (internet).

**Q5. Which protocols work at each TCP/IP layer?** App: HTTP, DNS, SMTP, FTP, DHCP, SSH · Transport: TCP, UDP · Internet: IP, ICMP · Network Access: Ethernet, Wi-Fi.

**Q6. Why does the Internet use TCP/IP instead of OSI?** It came first and was already working (ARPANET switched in 1983; OSI published in 1984), it's simpler, and it's open.

### 🔁 Follow-up questions
- "Does a router use all 4 layers?" → No. Routers work up to the Internet layer (they read IP addresses); only end hosts use Application and Transport.
- "Where is encryption in TCP/IP?" → In the Application layer (e.g. TLS used by HTTPS); TCP/IP has no separate presentation layer.
- "Is TCP/IP 4 or 5 layers?" → 4 in the original model; some books split Network Access into Data Link + Physical and show 5.
- "Where does ARP fit?" → Between Internet and Network Access (it maps IP → MAC).

### ⚠️ Common mistakes
- Calling the TCP/IP layer 3 "Network". In TCP/IP it's the **Internet** layer.
- Saying TCP/IP has 7 layers or OSI has 4.
- Forgetting that TCP/IP **merges** session/presentation into application.
- Saying "OSI is used on the Internet". **TCP/IP** is.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- TCP and IP were designed by **Vint Cerf and Bob Kahn** (1974 paper).
- **Tanenbaum's comparison:** OSI's network layer supports both connectionless and connection-oriented communication, but its transport layer only connection-oriented. TCP/IP's **internet layer is connectionless only** (IP), while its **transport offers both** (TCP and UDP).
- PDU names in TCP/IP: message (app) → segment (TCP) / user datagram (UDP) → **datagram/packet** (IP) → frame.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/) | Voiced animations: the 4 layers, OSI→TCP/IP mapping, data through routers, sorting protocols into layers, history, debugging tools |
| [Practical Networking: Packet Traveling](https://www.practicalnetworking.net/series/packet-traveling/) | How packets move hop by hop: exactly the "routers only use the bottom layers" idea |
| [YouTube search: PowerCert "TCP/IP model"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+TCP+IP+model) | Animated explainer. ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. **TCP/IP = 4 layers:** Application, Transport, Internet, Network Access (**A**ll **T**eachers **I**nspire **N**erds).
2. **Mapping:** App = OSI 7+6+5 · Transport = 4 · Internet = 3 · Network Access = 2+1.
3. **Protocols:** HTTP/DNS/SMTP (app) · TCP/UDP (transport) · IP/ICMP (internet) · Ethernet/Wi-Fi (access).
4. **OSI** = 7-layer ISO reference model; **TCP/IP** = practical model the Internet runs on (ARPANET 1983, before OSI 1984).
5. Routers use only the **Internet + Network Access** layers; app + transport are **end-to-end**.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/07-tcp-ip-model/questions.html).
