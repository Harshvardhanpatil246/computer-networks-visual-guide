<!-- Folder: Lesson 1 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/)
> Every concept below has a step-by-step animation that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is a computer network? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#what) |
| 2. The 5 components of data communication | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#components) |
| 3. How two computers communicate (packets, routers, lost packet) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#journey) |
| 4. The Internet = network of networks | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#internet) |
| 5. Real-world example: opening a YouTube video | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#example) |
| 6. Simplex vs half-duplex vs full-duplex | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#differences) |
| 📋 **Question bank: 70 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#practice) |

📄 Text versions: [questions.md](questions.md) (all 70 questions, no answers) · [practice.md](practice.md)

---

# Lesson 1: Introduction to Computer Networks 🔴 MUST LEARN

## 0. In one line
A computer network is **two or more devices connected together so they can share data and resources.**

---

## 1. What is it? 🔴

### Simple definition
A **computer network** is a group of devices (computers, phones, printers, servers) that are **connected** to each other so they can **send and receive data**.

### Two basic words you need first
| Word | Meaning | Example |
|---|---|---|
| **Node** | Any device connected to the network | Your laptop, your phone, a printer, Google's server |
| **Link** | The connection between two nodes | A Wi-Fi signal, an Ethernet cable, a fibre cable |

So a network is simply **nodes + links**.

```
   [Laptop] ─────── [Phone]
       │               │
       │    links      │
       │               │
   [Printer] ───── [Server]

   Each box = a node
   Each line = a link
```

### The core idea
Alone, a computer can only use its **own** files and hardware.
Connected, it can use **other** computers' data and resources.

---

## 2. Why do we need it? 🔴

Imagine there was no network:
- To send a photo to a friend, you would copy it to a pen drive and walk to their house.
- Every office computer would need its **own printer**.
- You could not open YouTube, use WhatsApp, pay with UPI or check email.

Networks solve these problems:

| Need | How a network helps | Example |
|---|---|---|
| **Communication** | Send messages instantly | WhatsApp, email, Zoom |
| **Resource sharing** | Many devices use one resource | One office printer for 50 people |
| **Data sharing** | Access files stored somewhere else | Google Drive, company database |
| **Centralised data** | Data kept in one place, used by many | Bank server holding all accounts |
| **Cost saving** | Buy one expensive resource, share it | One high-power server for the whole team |
| **Remote access** | Use systems from anywhere | Work from home, online banking |

---

## 3. How does it work? (How two computers communicate) 🔴

### 3.1 The 5 components of data communication 🔴 (very common MCQ + interview question)

Every communication needs these 5 things:

| # | Component | Meaning | WhatsApp example |
|---|---|---|---|
| 1 | **Sender** | Device that sends the data | Your phone |
| 2 | **Receiver** | Device that receives the data | Your friend's phone |
| 3 | **Message** | The actual data being sent | "Hi, how are you?" |
| 4 | **Transmission medium** | The path the data travels through | Wi-Fi, mobile network, cables |
| 5 | **Protocol** | The set of **rules** both sides follow | WhatsApp's rules for sending messages |

```
 ┌──────────┐        Message: "Hi"         ┌──────────┐
 │  SENDER  │ ───────────────────────────► │ RECEIVER │
 └──────────┘   Transmission medium        └──────────┘
                (Wi-Fi / cable / mobile)
        ▲                                        ▲
        └──────────  Protocol (rules)  ──────────┘
              Both sides follow the SAME rules
```

### 3.2 What is a protocol? (first look)
A **protocol** is a set of rules for communication.

Think of two people talking: they must speak the **same language**, take turns, and know when the conversation starts and ends. Computers need the same kind of agreement. Without a protocol, the receiver would get data but would not understand it.

> You will study protocols in detail in Lesson 5. For now: **protocol = rules of communication**.

### 3.3 Step-by-step: sending a message from Computer A to Computer B

```
 Computer A                                           Computer B
 ──────────                                           ──────────
 1. You type a message
 2. Data is converted into 0s and 1s (bits)
 3. Data is broken into small pieces called PACKETS
 4. Each packet gets an ADDRESS (who it is for)
 5. Packets travel through the medium ─────────────►
    (cables, Wi-Fi, routers in between)
                                                      6. Packets arrive
                                                      7. Packets are put back
                                                         in the right order
                                                      8. Bits converted back
                                                         to the message
                                                      9. Message shown on screen
```

Two new words:
- **Packet** = a small piece of data. Big data is split into packets because small pieces travel more easily and can take different paths. (Like sending a big book by post, chapter by chapter.)
- **Address** = tells the network where to deliver the packet. (Like the address on a letter.) You will learn about **IP address** and **MAC address** later.

### 3.4 What is the Internet? 🔴
The **Internet** is a **network of networks**. Your home network, your college network, Google's network, Amazon's network – all are connected together to form the Internet.

```
  [Home network]──┐
                  │
  [College LAN]───┼────  THE INTERNET  ────┬───[Google servers]
                  │  (network of networks) │
  [Office LAN]────┘                        └───[Netflix servers]
```

---

## 4. Real-world example: Opening YouTube

```
 You (browser)                                     YouTube server
 ┌──────────┐   1. "Give me this video"   ┌───────────────────┐
 │  Laptop  │ ──────────────────────────► │     Server        │
 │ (client) │                             │ (stores videos)   │
 │          │ ◄────────────────────────── │                   │
 └──────────┘   2. Video data in packets  └───────────────────┘
        via Wi-Fi → router → ISP → internet → YouTube's network
```

- **Sender / Receiver:** first your laptop sends a request; then the server sends the video back. Both act as sender and receiver at different times.
- **Message:** the request, then the video data.
- **Medium:** Wi-Fi, cables, undersea fibre cables.
- **Protocol:** rules like HTTP/HTTPS (you'll learn later).
- **ISP** (Internet Service Provider) = the company that connects you to the Internet, e.g. Jio, Airtel, BSNL.

Two more words you'll hear all the time:
- **Client** = the device that **asks** for something (your browser).
- **Server** = the computer that **gives** it (YouTube's computer).
(Lesson 3 covers this properly.)

---

## 5. Practical relevance (why a software engineer cares)

- Every **web app** works over a network: the browser (client) talks to the backend (server).
- Every **API call** you write (`fetch()`, `axios`, `requests.get()`) sends data over a network.
- **Microservices** talk to each other over the network.
- **Databases** are usually on another machine – your app connects to them over the network.
- When an app is **slow** or shows **"Network error"**, understanding networks helps you debug it.

---

## 6. Important differences

### 6.1 Data flow (transmission) modes 🟡 (common MCQ)
How data flows between two devices:

| Mode | Direction | Example |
|---|---|---|
| **Simplex** | One way only, always | TV broadcast, keyboard → computer |
| **Half-duplex** | Both ways, but **one at a time** | Walkie-talkie ("over") |
| **Full-duplex** | Both ways **at the same time** | Phone call, video call |

```
 Simplex:       A ─────────► B

 Half-duplex:   A ─────────► B   (then)   A ◄───────── B

 Full-duplex:   A ◄────────► B   (both at the same time)
```

### 6.2 Network vs Internet 🔴
| Network | Internet |
|---|---|
| Any group of connected devices | A global network of networks |
| Can be small (2 laptops in a room) | Huge, worldwide |
| Can be private (office LAN) | Public |
| May not need the Internet | Made up of many networks |

**Every Internet is a network, but not every network is the Internet.**

---

## 7. Interview preparation

### ✅ Interview definition (say it like this)
> "A computer network is a set of interconnected devices, called nodes, that are connected through links – wired or wireless – so that they can communicate and share data and resources using a common set of rules called protocols."

### 🗣️ 30-second answer (how to explain in an interview)
> "A computer network is when two or more devices are connected so they can share data and resources. For example, when I open YouTube, my laptop sends a request over Wi-Fi and the internet to YouTube's server, and the server sends the video back in small packets. Every communication has five parts: a sender, a receiver, the message, the transmission medium, and a protocol, which is the set of rules both sides follow. We need networks for communication, resource sharing like a shared printer, and for accessing centralised data like a bank database."

### ❓ Most asked questions

**Q1. What is a computer network?**
Devices connected together to share data and resources using protocols.

**Q2. What are the components of data communication?**
Sender, receiver, message, transmission medium, protocol.

**Q3. What is a node? What is a link?**
Node = any device on the network. Link = the connection between two nodes (wired or wireless).

**Q4. What is a protocol?**
A set of rules that decides how data is sent, received and understood. Examples: HTTP, TCP, IP.

**Q5. What are the advantages of a computer network?**
Communication, resource sharing, data sharing, centralised storage, cost saving, remote access.

**Q6. What are the disadvantages?**
Security risks (hackers, viruses spread fast), setup and maintenance cost, if the main server/link fails many users are affected.

**Q7. What is the difference between a network and the Internet?**
A network is any group of connected devices. The Internet is a global network of networks.

**Q8. Simplex vs half-duplex vs full-duplex?**
One way / both ways one at a time / both ways together. (TV / walkie-talkie / phone call.)

### 🔁 Follow-up questions interviewers may ask
- "How does data actually travel from your laptop to a server?" → broken into packets, addressed, sent through the medium and routers, reassembled at the receiver.
- "Why is data broken into packets?" → small pieces are easier to send, can take different routes, and if one is lost only that piece is re-sent, not the whole file.
- "Is your phone call full-duplex or half-duplex?" → full-duplex.
- "Give an example of a protocol you use daily." → HTTP/HTTPS in the browser.

### ⚠️ Common mistakes
- Saying "network and Internet are the same" – wrong.
- Forgetting **protocol** in the components list – it's the most important one.
- Thinking a network must have the Internet – an office LAN works without the Internet.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **Characteristics of effective data communication** (asked in MCQs): **Delivery** (to the correct receiver), **Accuracy** (no errors), **Timeliness** (on time), **Jitter** (variation in packet arrival time should be low).
- **Network criteria:** **Performance**, **Reliability**, **Security**.
- **Line configuration:** **Point-to-point** (dedicated link between 2 devices) vs **Multipoint** (one link shared by many devices).

---

## 9. Watch it visually

| Resource | What you'll see | Type |
|---|---|---|
| [Cloudflare – How does the Internet work?](https://www.cloudflare.com/learning/network-layer/how-does-the-internet-work/) | Clear diagrams of packets, protocols and how routers move data. Best for lesson 1. | Website (diagrams) |
| [TeleGeography Submarine Cable Map](https://www.submarinecablemap.com/) | Interactive world map of the undersea cables that carry Internet data between countries. Shows that "the Internet" is physical. | Interactive map |
| [Practical Networking – Packet Traveling series](https://www.practicalnetworking.net/series/packet-traveling/) | Step-by-step diagrams of how a packet moves from one computer to another. Read the first article now; the rest after the OSI lesson. | Website (diagrams + free videos) |
| [YouTube search: PowerCert "what is a network"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+what+is+a+computer+network) | PowerCert makes short animated explainer videos. ⚠️ This is a **search link** – the specific video was not verified. Pick a 5–10 minute one. | YouTube (animated) |

---

## 10. Quick revision
1. **Network = nodes + links** that share data and resources.
2. **5 components:** Sender, Receiver, Message, Medium, Protocol.
3. **Protocol = rules of communication.** Without it, data can't be understood.
4. Data travels as **packets** with **addresses**.
5. **Internet = network of networks.** Simplex / Half-duplex / Full-duplex = TV / walkie-talkie / phone call.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive quiz](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/01-introduction-to-computer-networks/#practice).
