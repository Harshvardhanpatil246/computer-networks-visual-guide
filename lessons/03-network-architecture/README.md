<!-- Folder: Lesson 3 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Client-Server: request and response | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#client-server) |
| 2. Overload and single point of failure | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#spof) |
| 3. 3-tier architecture (client → app server → database) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#tiers) |
| 4. Peer-to-Peer: every computer is equal | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#p2p) |
| 5. P2P file sharing (how BitTorrent works) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#bittorrent) |
| 6. Hybrid: server to find peers, data flows peer to peer | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#hybrid) |
| 📋 **Question bank: 61 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/#practice) |

📄 Text versions: [questions.md](questions.md) (all 61 questions, no answers) · [practice.md](practice.md)

---

# Lesson 3: Network Architecture (Client-Server vs Peer-to-Peer) 🔴 MUST LEARN

## 0. In one line
Network architecture decides **who does what** in a network: in **client-server**, one central **server gives** and many **clients ask**; in **peer-to-peer (P2P)**, every computer is **equal** and can both ask and give.

> Connects to earlier lessons: Lesson 1 showed client = asks, server = gives (YouTube). Lesson 2 showed how **big** a network is. This lesson shows how devices are **organised**.

---

## 1. What is it? 🔴

**Network architecture** = the design of a network: how devices are arranged and what **role** each one plays.

There are two main architectures:

| Architecture | Idea | Everyday example |
|---|---|---|
| **Client-Server** | One central **server** provides services; many **clients** request them | YouTube, Gmail, online banking, UPI apps |
| **Peer-to-Peer (P2P)** | No central server; every computer (**peer**) is both client and server | BitTorrent file sharing, blockchain (Bitcoin) |

```
   CLIENT-SERVER                          PEER-TO-PEER
                                        
   [Client]   [Client]                  [Peer] ─────── [Peer]
        \      /                           │  \       /  │
        [SERVER]   ← central                │    \   /    │
        /      \                           │    /   \    │
   [Client]   [Client]                  [Peer] ─────── [Peer]
                                          no centre: all equal
```

Key words:
- **Server** = a powerful computer (or program) that is **always on** and **provides** a service: web pages, videos, emails, data.
- **Client** = a device or program that **requests** a service: your browser, the YouTube app.
- **Peer** = an **equal** member of a P2P network; it can both request and provide.

---

## 2. Why do we need different architectures? 🟡

- Banks, shops and social media need **central control**: one trusted place to store data, check passwords and keep backups. → **Client-server**.
- Sharing a big file with thousands of people from one server is **expensive**, and if that server fails, everyone fails. Letting users share with each other spreads the load. → **P2P**.

---

## 3. How does it work?

### 3.1 Client-Server 🔴

**Request-response model:**
```
 Client                          Server
   │ ── 1. Request: "GET this page" ──► │
   │                                     │ 2. Server processes it
   │ ◄── 3. Response: the page ───────── │
```
- Clients talk **only to the server**, not to each other.
- One server handles **many clients** at the same time.
- Data, security and control are **centralised** (kept in one place).

**Common types of servers** 🟢: web server (web pages), database server (data), file server (files), mail server (email).

**The big weakness: single point of failure**
A **single point of failure** is one part whose failure stops the whole system. If the only server crashes, **every client fails**. Too many clients at once (like exam-results day) can also **overload** the server. Real systems use **many servers** plus a **load balancer** (Lesson 41) to avoid this.

### 3.2 2-tier vs 3-tier architecture 🟡 (very useful for developers)
A **tier** = a separate layer/machine with its own job.

```
 2-TIER:   [Client] ───────────────► [Database server]

 3-TIER:   [Client] ──► [Application server] ──► [Database server]
           (browser /    (business logic:          (stores data)
            mobile app)   "is password correct?")
```
- **Tier 1, Client (presentation):** what the user sees (login page).
- **Tier 2, Application server (business logic):** checks rules, processes requests.
- **Tier 3, Database server (data):** stores users, orders, balances.
- In 3-tier, the client **never talks to the database directly**, which is safer and easier to scale.
- Example tech: React (client) → Spring Boot / Node.js (app server) → MySQL (database).

### 3.3 Peer-to-Peer (P2P) 🔴
- No central server. Every **peer** can **request** (act as client) and **provide** (act as server).
- Peers connect **directly** to each other.
- If one peer goes offline, the others **continue**: no single point of failure.
- **Weaknesses:** no central control or security check, data is spread out, backups are hard, peers can go offline anytime, and it gets harder to manage as it grows.

**How BitTorrent-style file sharing works:**
```
 Big file → split into pieces 1,2,3,4
 Peer A has 1,2   Peer B has 3   Peer C has 4
 New peer downloads 1 from A, 3 from B, 4 from C, 2 from A, all at the same time
 Then the new peer ALSO uploads pieces to the next newcomer
 → more peers = more uploaders = P2P scales well for sharing
```

### 3.4 Hybrid architecture 🟢
A **central server helps peers find each other**, then data flows **directly peer to peer**.
- BitTorrent with a **tracker** (a server that tells you which peers have the file).
- **WebRTC** (browser video/audio calls): a server helps two browsers find each other, then audio/video can flow directly between them.

---

## 4. Real-world example

| You do this | Architecture | Why |
|---|---|---|
| Watch YouTube / check Gmail | Client-server | Videos and emails are stored centrally on the company's servers |
| Pay with UPI | Client-server | The bank's servers must verify and record every payment centrally |
| Download a Linux ISO with BitTorrent | P2P | Pieces come from many users at once |
| Bitcoin / blockchain | P2P | Every node keeps a copy of the ledger; no central bank |

---

## 5. Practical relevance (for a software engineer)

- Almost every app you build is **client-server**: frontend (client) → backend API (server) → database. That's **3-tier**.
- **REST APIs** follow the request-response model.
- Production systems run **multiple servers behind a load balancer** to remove the single point of failure.
- **P2P** appears in WebRTC video calls, blockchain and file-sharing apps.

---

## 6. Important differences

### 6.1 Client-Server vs Peer-to-Peer 🔴

| Feature | Client-Server | Peer-to-Peer |
|---|---|---|
| Central server | Yes | No |
| Roles | Server gives, clients ask | Every peer asks **and** gives |
| Data storage | Centralised on the server | Spread across peers |
| Security & control | Strong, central | Weak, each peer manages itself |
| Backup | Easy (one place) | Hard |
| Cost | Higher (powerful servers + admins) | Lower (no dedicated server) |
| Single point of failure | **Yes** (if no backup server) | **No** |
| When many users join | Server load increases | More peers also means more sharing capacity |
| Management | Easier, central | Harder as it grows |
| Examples | YouTube, Gmail, banking, UPI | BitTorrent, blockchain |

### 6.2 2-tier vs 3-tier 🟡
| 2-tier | 3-tier |
|---|---|
| Client ↔ database directly | Client ↔ app server ↔ database |
| Simple, for small apps | Safer, scalable, used by most web apps |
| Business logic in client or DB | Business logic in the app server |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Network architecture is the design that decides the role of each device. In client-server architecture, a central server provides services and data, and clients send requests to it, like a browser and YouTube's server. In peer-to-peer architecture, there is no central server; every computer is a peer that can both request and provide resources, like BitTorrent."

### 🗣️ 30-second answer: "Client-server vs peer-to-peer?"
> "In client-server, there's a central server that stores data and handles requests, and clients like browsers ask it for things. It gives strong security, central control and easy backups, but it costs more, and if the server goes down, all clients are affected: a single point of failure. In peer-to-peer, there's no central server; every peer can both request and share, like BitTorrent. It's cheaper and has no single point of failure, but security, backups and management are harder."

### ❓ Most asked questions
**Q1. What is client-server architecture?** A central server provides services; clients request them (request-response). Example: browser ↔ web server.

**Q2. What is a peer-to-peer network?** No central server; every node is a peer that both requests and provides. Example: BitTorrent.

**Q3. Disadvantages of a peer-to-peer network?** Weak security, no central control, hard backups, data scattered, peers go offline, hard to manage as it grows.

**Q4. Disadvantages of client-server?** Single point of failure, server overload, higher cost, needs administrators.

**Q5. What is a single point of failure?** One part whose failure stops the whole system, e.g. the only server.

**Q6. What is 3-tier architecture?** Client (presentation) → application server (logic) → database server (data).

### 🔁 Follow-up questions
- "Is YouTube / WhatsApp client-server or P2P?" → YouTube: client-server (videos are stored on central servers). WhatsApp messaging: client-server too. Messages are delivered through WhatsApp's servers; they are end-to-end encrypted, so the server cannot read them.
- "How do companies avoid a single point of failure?" → multiple servers + load balancer, backups.
- "Why is P2P good for sharing big files?" → each new peer also uploads, so capacity grows with users.
- "Is P2P illegal?" → No. P2P is just an architecture. Sharing copyrighted content without permission is illegal, whatever the architecture.

### ⚠️ Common mistakes
- Saying "in P2P there are no clients". Every peer **is** a client and a server.
- Saying "client-server is always better". It depends on needs (control vs cost).
- Forgetting the **single point of failure** when listing client-server disadvantages.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **File distribution time:** in client-server, the server must upload a separate copy to each of N users, so the distribution time **grows with N**. In P2P, peers re-share pieces, so the time **grows much more slowly** as N increases (from Kurose & Ross, *Computer Networking: A Top-Down Approach*).
- A **process** in a network application is a **client process** (starts the communication) or a **server process** (waits to be contacted). Even in P2P, within one exchange, one side acts as client and the other as server.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/) | Step-by-step animations with voice: client-server, single point of failure, 3-tier, P2P, BitTorrent, hybrid |
| [Kurose & Ross interactive animations](https://gaia.cs.umass.edu/kurose_ross/animations.php) | University animations for computer networking topics (by the authors of the popular textbook) |
| [YouTube search: PowerCert "client server vs peer to peer"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+peer+to+peer+vs+client+server) | Short animated explainers. ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. **Architecture = who does what.** Client-server vs P2P.
2. **Client-server:** central server gives, clients ask (request-response); secure, central, easy backups, but costly with a **single point of failure**.
3. **P2P:** no server, every peer asks and gives; cheap, no single point of failure, but weak security and hard to manage.
4. **3-tier:** client → app server → database (most web apps).
5. **Hybrid:** server to find peers, data flows peer to peer (BitTorrent tracker, WebRTC).

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/03-network-architecture/questions.html).
