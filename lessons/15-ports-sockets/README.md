<!-- Folder: Lesson 15 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. One computer, many apps: the port number picks the app | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#recap) |
| 2. Three port ranges: well-known, registered, dynamic (ephemeral) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#ranges) |
| 3. A socket = IP + port: the client gets a random ephemeral port | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#socket) |
| 4. One server port, thousands of clients: the 4-tuple | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#tuple) |
| 5. The socket API: server and client calls, step by step | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#api) |
| 6. "Address already in use": two programs, one port | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#inuse) |
| 7. Bind to 127.0.0.1 or 0.0.0.0, and firewalls | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#binding) |
| 📋 **Question bank: 64 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 15: Ports and Sockets 🔴 MUST LEARN

## 0. In one line
A **port** is a **16-bit number (0–65535)** that tells the computer **which application** should get the data. A **socket** is one **endpoint** of a connection = **IP address + port** (+ protocol). One TCP connection is identified by its **4-tuple**: source IP, source port, destination IP, destination port.

> Recap from Lesson 5: **IP address = the building, port = the flat number.** HTTP 80, HTTPS 443, SSH 22, DNS 53 and the rest of the common-ports table are in Lesson 5. This lesson goes deeper: port ranges, what a socket really is, how one server port serves thousands of clients, the socket API, and the port errors you will meet as a developer.

> 📌 **Asked as:** "What is a port, and what is a socket?" and "Name well-known ports." (Masai School Q18, Q19) · "What is a socket in networking?" (Unstop Q26) · "Explain port numbers and their significance in networking." (Unstop Q59) · "What are ephemeral ports?" (Unstop Q60) · "What is HTTP, and what port does it use?" / "What is HTTPs and what port does it use?" (SoftwareTestingHelp Q9, Q10) · "What port does SSH use?", "How do you check for open ports in Linux?", "Can you explain the difference between ports 80 and 443?" (Tecmint ports interview guide).

---

## 1. What is it?

### 1.1 Port 🔴
- A **port number** is a number that identifies **one application or service** on a computer.
- It is **16 bits** long, so it goes from **0 to 65535** (2¹⁶ = 65,536 values).
- It is written in the **TCP or UDP header** (a source port and a destination port). So ports belong to the **transport layer** (layer 4, Lesson 7).
- **TCP and UDP have separate port numbers.** TCP port 53 and UDP port 53 are different "doors". That is why we say "TCP 443" or "UDP 53".
- Here "port" means a **software number**, not a physical hole like a USB port.
- 🟢 ICMP (used by `ping`) has **no ports**. It works at the network layer.

### 1.2 Socket 🔴
- A **socket** is **one endpoint** of a two-way communication between two programs over a network.
- It is identified by **IP address + port number** (and the protocol, TCP or UDP). Example: `192.168.1.10:52814` over TCP.
- In code, a socket is an **object (a handle) the operating system gives your program** so it can send and receive data.
- **A connection = a pair of sockets**, one at each end. The TCP standard (RFC 9293) says: "A connection is defined by a pair of sockets."

---

## 2. Why do we need it?

- One computer runs **many network programs at the same time**: a web server, a database, SSH, a chat app.
- The **IP address** brings a packet to the right **computer**. But which **program** should get it? The **destination port** answers that.
- The client also needs a port: a **return address** so replies reach the right program (or browser tab).
- And a server must talk to **thousands of clients at once on one port**. The 4-tuple (section 3.4) makes every connection unique.

> Without ports, a computer could run only one network program at a time.

---

## 3. How does it work?

### 3.1 One computer, many apps 🔴
```
                    Server 203.0.113.10
                 ┌──────────────────────────────┐
  packet ──►     │  🚪 22   → SSH server         │
  dst port 443   │  🚪 80   → web server (HTTP)  │
         └──────►│  🚪 443  → web server (HTTPS) │ ◄── this one gets it
                 │  🚪 5432 → PostgreSQL         │
                 └──────────────────────────────┘
```
The OS reads the **destination port** in the TCP/UDP header and hands the data to the program **listening** on that port.

### 3.2 Port ranges 🔴
| Range | Name (IANA's name) | Used for | Examples |
|---|---|---|---|
| **0 – 1023** | **Well-known** (System ports) | Standard services. On Linux, binding to them needs root (admin) rights by default | 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS |
| **1024 – 49151** | **Registered** (User ports) | Applications registered with IANA; most server software you install | 3306 MySQL, 5432 PostgreSQL, 6379 Redis |
| **49152 – 65535** | **Dynamic / private / ephemeral** | Never assigned to a service. The OS lends them to **clients** for one connection | A browser's side, e.g. 52814 |

- **IANA** (Internet Assigned Numbers Authority) keeps the official port registry.
- 🟡 **Real OSes differ for ephemeral ports:**
  - **Windows Vista and later: 49152–65535** (the IANA range). Older Windows used 1025–5000.
  - **Linux: 32768–60999** by default (setting `net.ipv4.ip_local_port_range`).
  - Interview line: "The client gets a **temporary high port** chosen by the OS. IANA's range is 49152–65535, but the exact range depends on the OS."

### 3.3 Socket and the ephemeral port 🔴
```
 Your laptop 192.168.1.10                        Web server 203.0.113.10
 browser socket: 192.168.1.10 : 52814  ───────►  server socket: 203.0.113.10 : 443
                 (OS picked 52814)      request:  src port 52814 → dst port 443
                                        ◄───────
                                        reply:    src port 443   → dst port 52814  (swapped)
```
1. The **server** listens on a **fixed, well-known port** (443), so every browser knows where to connect.
2. The **client** never chooses its port. The **OS picks a free ephemeral port** (52814).
3. Replies come back with the ports **swapped**, so they reach the right program.
4. When the tab closes, the connection ends and the port goes back to the free pool.

### 3.4 One server port, thousands of clients: the 4-tuple 🔴
| # | Source IP | Source port | Destination IP | Destination port |
|---|---|---|---|---|
| ① Laptop tab 1 | 192.168.1.10 | **52814** | 203.0.113.10 | 443 |
| ② Laptop tab 2 | 192.168.1.10 | **52815** | 203.0.113.10 | 443 |
| ③ Phone | **192.168.1.11** | 61002 | 203.0.113.10 | 443 |

- The destination half is the **same** for everyone. The **source half differs**, so every **4-tuple is unique**. One different value = a different connection.
- **4-tuple** = (source IP, source port, destination IP, destination port). Add the protocol → **5-tuple**. Firewalls and load balancers use the 5-tuple too.
- **Listening socket vs connected socket:**
  - The server has **one listening socket** on port 443. It only accepts new clients; it carries no data.
  - For each client, `accept()` creates a **new connected socket** with that client's 4-tuple. Data flows through it.
  - So the server does **not** open a new **port** per client. It creates a new **socket**; the port stays 443.

*(Example IPs: 192.168.1.x is a private home range; 203.0.113.x is reserved for documentation.)*

### 3.5 The socket API 🟡
The **socket API** = the set of functions the OS gives programs for networking (it started as "Berkeley / BSD sockets"; Python, Java, C and Node.js all wrap it).

```
   SERVER (TCP)                         CLIENT (TCP)
   1. socket()                          1. socket()
   2. bind(IP, port)   ← fixed port        (no bind: OS picks an ephemeral port)
   3. listen()         ← listening socket
   4. accept()  ◄──────────────────────  2. connect(IP, port)   (TCP handshake here, Lesson 26)
      returns a NEW connected socket
   5. recv() / send() ◄────────────────► 3. send() / recv()
   6. close()                           4. close()
```

**Tiny Python example (TCP).** Run `server.py` in one terminal, then `client.py` in another (tested with Python 3 on Windows):
```python
# server.py
import socket

srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)   # 1. socket (IPv4 + TCP)
srv.bind(("127.0.0.1", 5000))                             # 2. bind to IP + port
srv.listen()                                              # 3. listen
print("Listening on 127.0.0.1:5000")

conn, addr = srv.accept()                                 # 4. accept: NEW connected socket
print("Connected by", addr)                               #    addr = client's (IP, ephemeral port)
data = conn.recv(1024)                                    # 5. recv ...
conn.sendall(b"Hello, " + data)                           #    ... and send
conn.close()                                              # 6. close the connected socket
srv.close()                                               #    and the listening socket
```
```python
# client.py
import socket

c = socket.socket(socket.AF_INET, socket.SOCK_STREAM)     # 1. socket
c.connect(("127.0.0.1", 5000))                            # 2. connect (OS picks an ephemeral port)
print("Me:", c.getsockname(), "Server:", c.getpeername())
c.sendall(b"hi")                                          # 3. send ...
print(c.recv(1024).decode())                              #    ... and recv: "Hello, hi"
c.close()                                                 # 4. close
```
On our test run the client printed `Me: ('127.0.0.1', 62323) Server: ('127.0.0.1', 5000)`: **62323** is the ephemeral port Windows picked. `SOCK_STREAM` = TCP, `SOCK_DGRAM` = UDP, `AF_INET` = IPv4.

### 3.6 TCP sockets vs UDP sockets 🟡
| | TCP socket (stream) | UDP socket (datagram) |
|---|---|---|
| Python type | `SOCK_STREAM` | `SOCK_DGRAM` |
| Connection | Yes: `connect()` / `accept()` first | None: **no listen(), no accept()** |
| Server calls | socket → bind → listen → accept → recv/send → close | socket → bind → **recvfrom / sendto** → close |
| Sending | `send()`: the peer is already known | `sendto(data, (IP, port))`: address **every time** |
| Receiving | `recv()` | `recvfrom()` returns data **and** sender's (IP, port) |
| Sockets on the server | One listening + one connected per client | Usually one socket for all clients |
| Used by | HTTP/1.1, HTTP/2, SSH, databases | DNS, DHCP, video calls, games |

🟢 **WebSockets are a different thing:** a web protocol for two-way messages between a browser and a server over one long-lived connection (Lesson 35). Don't mix it up with "socket" here.

---

## 4. Real-world example: a full-stack app on your laptop

| Program | Listens on | Who connects |
|---|---|---|
| React app (Vite) | localhost:5173 | Your browser |
| Spring Boot backend API | port 8080 | The React app's API calls |
| PostgreSQL | localhost:5432 | The backend |
| Redis cache | 127.0.0.1:6379 | The backend |

- All four run on **one** computer with **one** IP; the **port** decides which program gets each message.
- Each client side (browser, database driver) uses an **ephemeral port**. `netstat -ano` shows lines like `127.0.0.1:61234 → 127.0.0.1:5432 ESTABLISHED`.
- In the cloud: the backend binds `0.0.0.0:8080` behind a load balancer on 443; the security group opens only 443 to the internet, and the database port only to the backend.

---

## 5. Practical relevance (for a software engineer)

### 5.1 Developer default ports 🟡 (checked in each tool's official docs)
| Port | Default for |
|---|---|
| **3000** | React dev servers such as Create React App, and Next.js (`next dev`) |
| **5173** | Vite dev server |
| **8080** | Spring Boot (embedded Tomcat); also a common "alternative HTTP" port |
| **3306** | MySQL |
| **5432** | PostgreSQL |
| **6379** | Redis |
| **27017** | MongoDB |

- All are **defaults**; each can be changed in config.
- `http://localhost:3000` = connect to **this computer** (localhost = 127.0.0.1) on **port 3000**. A URL with no port uses the default: **80 for http, 443 for https**.

### 5.2 "Address / port already in use" 🔴 (daily error)
**Why:** only **one** socket can listen on the same **IP + port + protocol** (without special options). An old copy of your server is often still running.

| Where | Error you see |
|---|---|
| Node.js | `listen EADDRINUSE: address already in use :::3000` (seen in our test) |
| Python on Windows | `OSError: [WinError 10048] Only one usage of each socket address (protocol/network address/port) is normally permitted` (seen in our test) |
| Python on Linux | `OSError: [Errno 98] Address already in use` |

**Find the process holding the port:**
| OS | Command | What you get |
|---|---|---|
| Windows | `netstat -ano \| findstr :3000` | A line like `TCP 0.0.0.0:3000 0.0.0.0:0 LISTENING 44204`; last column = **PID** (process ID) |
| Windows (PowerShell) | `Get-NetTCPConnection -LocalPort 3000` | `OwningProcess` = PID |
| Linux | `ss -ltnp` | Listening TCP sockets, numeric ports, with the process |
| Linux / macOS | `lsof -i :3000` | The process name and PID using port 3000 |

**Fix:** stop the old process (`taskkill /PID 44204 /F` on Windows, `kill 44204` on Linux/macOS), or use another port (e.g. `PORT=3001`). Vite automatically tries the next free port; Create React App offers to use the next one.

🟢 Right after a TCP server stops, old connections can stay in **TIME_WAIT** for a short time and also cause this error on restart; servers use the `SO_REUSEADDR` option. Details in Lesson 26.

### 5.3 Binding to 127.0.0.1 vs 0.0.0.0 🟡
| Bind address | Meaning | Who can connect |
|---|---|---|
| `127.0.0.1` (**localhost**) | The **loopback** interface: the computer talking to itself | **Only programs on the same computer** |
| `0.0.0.0` | **All IPv4 interfaces** (Wi-Fi, Ethernet, loopback) | Any device that can reach the computer (if the firewall allows) |
| A specific IP, e.g. `192.168.1.10` | Only that interface | Devices that reach that address |

- Real defaults (official docs): **PostgreSQL** listens on `localhost` only; **Redis**'s config binds `127.0.0.1`; **Vite** uses `localhost` (use `--host` to share on Wi-Fi). **Next.js** and **MySQL** listen on all interfaces by default.
- "Works on my laptop but not from my phone" → the server is bound to 127.0.0.1, or a firewall blocks the port.
- In Docker/cloud, a server bound to 127.0.0.1 inside a container can't be reached from outside; bind 0.0.0.0.
- 🟢 `0.0.0.0` is for **binding** (listening), not a destination to connect to. IPv6 loopback = `::1`; all IPv6 interfaces = `::`.

### 5.4 Firewalls and security groups 🟢 (awareness; Lesson 38)
- A **firewall** (or a **security group** in AWS/Azure/GCP) decides which ports are allowed in.
- Typical web server: allow **443** (and 80), allow **22 only from your IP**, **never** open database ports (3306, 5432, 6379, 27017) to the whole internet.

---

## 6. Important differences

### 6.1 Port vs socket 🔴 (most asked)
| Feature | Port | Socket |
|---|---|---|
| What it is | A **16-bit number** (0–65535) | An **endpoint** = IP address + port (+ protocol) |
| Identifies | An application / service on a host | One end of a specific communication |
| Example | `443` | `203.0.113.10:443` (TCP) |
| Is it an object? | No, just a number in the TCP/UDP header | Yes: the OS creates it; a program sends/receives through it |
| How many? | One port is shared by many connections (443 on a server) | Each TCP connection has its own pair of sockets |

### 6.2 Other pairs
| Pair | First | Second |
|---|---|---|
| **Well-known vs ephemeral port** | 0–1023, fixed, used by **servers** | Temporary high port picked by the OS for a **client** |
| **Listening vs connected socket** | One per server port; only accepts; no data | One per client, from `accept()`; carries data |
| **IP address vs port** | Finds the **computer** (layer 3) | Finds the **application** (layer 4) |
| **Bind 127.0.0.1 vs 0.0.0.0** | Only this computer | All interfaces |
| **TCP socket vs UDP socket** | connect/accept, send/recv | No connection, sendto/recvfrom |
| **Socket vs WebSocket** | OS endpoint (IP + port) for any TCP/UDP app | Web protocol for browser ↔ server messaging (Lesson 35) |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"A port is a 16-bit number, from 0 to 65535, used by TCP and UDP to identify which application on a computer should get the data. A socket is one endpoint of a connection: an IP address plus a port number, with a protocol. A TCP connection is identified by its 4-tuple: source IP, source port, destination IP and destination port."

### 🗣️ 30-second answer: "What is the difference between a port and a socket?"
"The IP address brings data to the right computer, and the port number brings it to the right application, like 443 for HTTPS. A port is just a number in the TCP or UDP header. A socket is the actual endpoint a program uses to send and receive: IP address plus port, for example 203.0.113.10 port 443 over TCP. When my browser connects, the OS gives it a random ephemeral port, so the connection is the pair of sockets. That is how one server on port 443 handles thousands of clients: each connection has a different 4-tuple."

### ❓ Most asked questions
1. **What is a port number?** A 16-bit number (0–65535) in the TCP/UDP header that identifies the application on a host. IP finds the computer; the port finds the program.
2. **What is a socket?** One endpoint of two-way communication: IP address + port (+ protocol). A connection is a pair of sockets.
3. **Port vs socket?** Port = a number for the application. Socket = IP + port, an actual endpoint (OS object). Many connections share one server port.
4. **Port ranges?** Well-known 0–1023, registered 1024–49151, dynamic/ephemeral 49152–65535 (IANA). Linux default ephemeral: 32768–60999.
5. **What are ephemeral ports?** Temporary ports the OS picks automatically for the client side of a connection, freed when it ends.
6. **Name well-known ports.** FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, HTTPS 443.
7. **How does a server on port 443 handle thousands of clients?** Every connection has a unique 4-tuple; the listening socket accepts and each client gets its own connected socket.

### 🔁 Follow-up questions
- **Can TCP and UDP use the same port at the same time?** Yes, separate port spaces (DNS uses 53 on both).
- **Can two programs listen on the same port?** Not on the same IP + port + protocol ("address already in use"), without special options.
- **Does the client need bind()?** No. connect() makes the OS pick an ephemeral port.
- **What does accept() return?** A new connected socket for that client (plus its address); the listening socket keeps listening.
- **127.0.0.1 vs 0.0.0.0?** Only the same machine vs all IPv4 interfaces.
- **How do you check which process uses a port?** Windows `netstat -ano | findstr :3000`; Linux `ss -ltnp` or `lsof -i :3000`.
- **Which layer?** Transport (layer 4).
- **Socket vs WebSocket?** WebSocket is a web protocol (Lesson 35) that runs over a TCP connection.

### ⚠️ Common mistakes
- Saying a port is 32 bits or goes up to 65536. It is **16 bits, 0–65535**.
- Saying "port = socket". A socket is **IP + port** (+ protocol).
- Thinking the server opens a new **port** per client. It creates a new **socket**.
- Thinking the client also uses port 443. It uses a random **ephemeral** port.
- Saying ports are at the network layer. They are at the **transport** layer.
- Mixing up sockets with **WebSockets**.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- Source and destination port are each **16 bits**: the **first 4 bytes** of both the TCP and the UDP header. The UDP header is 8 bytes in total.
- Ports per protocol = 2¹⁶ = **65,536** (0–65535).
- IANA's names: **System (0–1023), User (1024–49151), Dynamic and/or Private (49152–65535)**; procedures in RFC 6335.
- Port 0 is reserved; in the socket API, binding to port 0 means "OS, pick any free port".
- Socket address = (IP address, port). RFC 9293: "A connection is defined by a pair of sockets."
- TCP connection = **4-tuple**; + protocol = **5-tuple**.
- Typical MCQs: port size → 16 bits; socket → IP + port; layer of ports → transport.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Cloudflare Learning: What is a computer port?](https://www.cloudflare.com/learning/network-layer/what-is-a-computer-port/) | A simple explainer with diagrams: ports as virtual endpoints, common port numbers, ports vs IP addresses. |
| [Python docs: Socket Programming HOWTO](https://docs.python.org/3/howto/sockets.html) | Official short guide: client vs server ("switchboard") sockets, bind to localhost vs all addresses, accept() giving a new socket. |
| [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/html/) | The classic free guide to socket(), bind(), listen(), accept(), connect(), sendto(), recvfrom() in C. For depth only. |
| [IANA port number registry](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml) | The official list of port ranges and assigned ports. |
| [YouTube search: "ports and sockets explained animation"](https://www.youtube.com/results?search_query=ports+and+sockets+explained+animation) | Animated explainers. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **Port** = 16-bit number, **0–65535**, picks the **application**; in the TCP/UDP header → **transport layer**. TCP and UDP ports are separate.
2. **Ranges:** well-known 0–1023 · registered 1024–49151 · dynamic/ephemeral 49152–65535 (Linux default 32768–60999).
3. **Socket** = IP + port (+ protocol). Connection = **pair of sockets**. Client gets a random **ephemeral** port.
4. **4-tuple** (src IP, src port, dst IP, dst port) makes every connection unique → one server port serves thousands. + protocol = 5-tuple. **Listening vs connected socket** (`accept()`).
5. **API:** server socket → bind → listen → accept → recv/send → close; client socket → connect → send/recv → close. UDP: no listen/accept, uses sendto/recvfrom.
6. **Practical:** "address already in use" → `netstat -ano` / `ss -ltnp` / `lsof -i`. Bind 127.0.0.1 = only you; 0.0.0.0 = all interfaces + firewall.

---

## 11. Practice
👉 Open [practice.md](practice.md), or the [question bank: 64 questions](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/15-ports-sockets/questions.html) (interactive, with model answers).
