<!-- Folder: Lesson 42 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Which command tests which part of the path? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#toolbox) |
| 2. ipconfig (Windows) and ip a (Linux): read your own IP settings | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig) |
| 3. nslookup and dig: ask a DNS server directly | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns) |
| 4. netstat -ano and ss: which ports are open, and who owns them? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat) |
| 5. Ping works, the app fails: test the port, then the app | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest) |
| 6. "The site is slow": split the wait with curl timings | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#slow) |
| 7. Playbook: "No internet" → run the commands in order | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#playbook) |
| 📋 **Question bank: 64 questions** (interview, "which command", read-the-output, scenarios, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 42: Practical Network Commands 🟡 IMPORTANT

## 0. In one line
A handful of commands let you **test each part of a network path** instead of guessing: `ipconfig` / `ip a` (my own settings), `ping` and `tracert` / `traceroute` (reachability and the route), `nslookup` / `dig` (DNS), `netstat` / `ss` (ports and connections), `arp` and `route` (neighbours and routes), and `Test-NetConnection`, `nc` and `curl` (the port and the app). Run them **from near to far** and stop at the first one that fails.

> Recap: you have already met most of these tools one at a time. Lesson 7 placed tools on the TCP/IP layers, Lesson 9 showed `ipconfig`, Lesson 13 `arp -a`, Lesson 15 `netstat -ano` for "port already in use", Lesson 22 `route print` / `ip route`, and Lesson 24 explained `ping` and `tracert` in depth. This lesson is the **hands-on cheat sheet**: what each command answers, the Windows and Linux forms, the options worth knowing, how to read real output, and a **playbook** for the common "it's not working" cases. It is part of **Module 8 · Performance & Practical**.

> 📌 **Asked as:** "What is Ping?" (Guru99 Q60, Edureka Q37, lets-code) · "What is a ping command and its usage?" (Unstop Q29) · "A Server Can't Reach the Internet. Walk me Through your Troubleshooting." (Tecmint Q20) · "A user cannot access the internet. How would you troubleshoot the issue?" (computernetworkingnotes fresher Q46) · "What are Ipconfig and Ifconfig?" (SoftwareTestingHelp Q22) · "What is ipconfig?" (Guru99 Q70, lets-code) · "What is the difference between ipconfig and ifconfig?" (lets-code) · "What is netstat?" (Guru99 Q55, lets-code) · "What is tracert?" (Guru99 Q43, lets-code) · "A user can reach a remote IP address but cannot open a website by name. What would you check?" (computernetworkingnotes fresher Q48, basic Q48) · "How would you diagnose a DNS problem?" (computernetworkingnotes Top-100 Q98) · "What tools would you use to debug "site is slow"?" (underratedcoder Q28) · "How do you check open ports in Linux?" (Tecmint network-ports article) · "Which commands should a fresher know for basic network troubleshooting?" (computernetworkingnotes fresher Q49).

> 📊 **How important? (honest answer)** Command questions are common on general fresher lists: "what is ping" on 8 of the sites we opened, the "can't reach the internet" walk-through on 7 lists (5 sites), "ipconfig / ifconfig" on 6 sites, "netstat" on 5, "tracert" on 4. **None of the company pages we opened** (Capgemini, Deloitte, Cognizant GenC on placementpreparation.io; TCS and Wipro on heynatively; PrepInsta's TCS and Infosys sections) asks a command question. Expect them as practical follow-ups ("how would you check that?") and in support, cloud and DevOps roles. Bank IT-officer practice sets ask one-line facts ("Which protocol does ping use?"). We found no GATE question on these commands except traceroute (Lesson 24).

> ⚠️ **About the outputs below:** they are **real**, from a Windows 11 PC and from Ubuntu 26.04 in WSL2 on the same PC (29 Dec 2026). MAC addresses, the PC's public IPv6 address, its name and the ISP's router addresses were **replaced** with placeholders or documentation addresses (2001:db8::/32, 203.0.113.x, 198.51.100.x), and every replaced line is labelled. 192.168.76.x is the PC's private network behind a phone hotspot.

---

## 1. What is it? 🔴 Which command tests which part of the path

| Part of the path | Question | Windows | Linux / macOS |
|---|---|---|---|
| 1. Your own PC | My IP, mask, gateway, DNS servers, MAC? | `ipconfig`, `ipconfig /all`, `hostname`, `getmac` | `ip a`, `ip route` (older `ifconfig`), `hostname` |
| 2. The local link | Can I reach my gateway? Which MAC for each local IP? | `ping <gateway>`, `arp -a` | `ping -c 4 <gateway>`, `ip neigh` |
| 3. Routers beyond | Internet reachable? Which route? Where is loss? | `ping 8.8.8.8`, `tracert`, `pathping`, `route print` | `ping`, `traceroute`, `mtr`, `ip route` |
| 4. Names (DNS) | Does the name turn into the right IP? | `nslookup`, `Resolve-DnsName` | `dig`, `nslookup`, `host` |
| 5. The server's port | Is anything answering on port 443 (22, 3306…)? | `Test-NetConnection host -Port 443`, `telnet host 443` | `nc -zv host 443` |
| 6. The app | Does the site/API answer correctly, and how fast? | `curl -I`, `curl -v`, DevTools | `curl`, `wget` |
| On the server | Which ports listen, which program owns them? | `netstat -ano` | `ss -tulpn` (older `netstat`), `lsof -i` |

```
 Your PC ──── Gateway ──── Routers on the internet ──── DNS server ──── Web server :443
 ipconfig    ping gw       ping 8.8.8.8 · tracert      nslookup/dig    Test-NetConnection / nc
 ip a        arp -a        pathping · route print                      curl -I / -v
```

**Layer view (Lesson 7):** ipconfig, arp → link/network settings · ping, tracert, route → network layer (ICMP, IP routing) · netstat, ss, Test-NetConnection, nc → transport layer (ports) · nslookup, dig, curl, wget → application layer (DNS, HTTP).

---

## 2. Why do we need it? 🔴
- "The internet is down" can mean a dozen different failures: no IP address, a dead Wi-Fi link, an ISP problem, a broken DNS server, a stopped service, a blocked port.
- Each command tests **one part** of the path. Run them in order and the **first one that fails** shows where the problem is.
- For a developer, these are daily tools: "port already in use", "my API works locally but not on the server", "the site is slow", "I changed DNS and nothing happened".

---

## 3. How does it work? The commands

### 3.1 ipconfig (Windows), ifconfig and ip a (Linux) 🔴

**ipconfig** = "IP configuration". Microsoft: it "displays all current TCP/IP network configuration values and refreshes Dynamic Host Configuration Protocol (DHCP) and Domain Name System (DNS) settings".

```
C:\> ipconfig                                            (real, Wi-Fi part only)
Wireless LAN adapter Wi-Fi:
   IPv6 Address. . . . . . . . . . . : 2001:db8::10                 ← public IPv6, replaced
   Temporary IPv6 Address. . . . . . : 2001:db8::11                 ← replaced
   Link-local IPv6 Address . . . . . : fe80::4c70:bda4:1c9b:c190%7
   IPv4 Address. . . . . . . . . . . : 192.168.76.41
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : fe80::a8bb:ccff:fedd:ee01%7  ← replaced
                                       192.168.76.135
```
- **IPv4 Address** = this PC on this network (private, Lessons 9 and 10). **Subnet Mask** = which addresses are local (Lesson 11). **Default Gateway** = the router for every other network (Lesson 22).

| Option | What it does (Microsoft) | When you use it |
|---|---|---|
| `ipconfig` | IP, mask, gateway per adapter | First check |
| `/all` | "the full TCP/IP configuration": MAC (Physical Address), DHCP on/off, DHCP server, lease times, DNS servers | Which DNS server? Did DHCP give this address? My MAC? |
| `/release` | Sends a DHCP RELEASE, discards the IP configuration | With `/renew`. ⚠️ the connection drops; never over a remote session |
| `/renew` | Renews the DHCP configuration | 169.254.x.x address, wrong network (Lesson 30) |
| `/displaydns` | Shows the DNS client cache | What did my PC save for this name? |
| `/flushdns` | "Flushes and resets the contents of the DNS client resolver cache" | A site moved but the PC uses the old IP |

```
C:\> ipconfig /all                                    (real, Wi-Fi part, trimmed)
   Host Name . . . . . . . . . . . . : MY-LAPTOP                  ← replaced
   Physical Address. . . . . . . . . : AA-BB-CC-DD-EE-FF          ← MAC, replaced
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 192.168.76.41(Preferred)
   Lease Obtained. . . . . . . . . . : 29 December 2026 10:12:38
   Lease Expires . . . . . . . . . . : 29 December 2026 12:13:05
   Default Gateway . . . . . . . . . : 192.168.76.135
   DHCP Server . . . . . . . . . . . : 192.168.76.135
   DNS Servers . . . . . . . . . . . : 192.168.76.135
```
- The phone hotspot is gateway, DHCP server **and** DNS server: the same address three times.
- On this PC, `ipconfig /flushdns` and `/displaydns` in a normal window said `The requested operation requires elevation.` → use an **Administrator** terminal. (Microsoft's page does not mention admin rights.)

**Linux:**
```
$ ip a                                  (real, Ubuntu 26.04 in WSL2, trimmed)
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1410 qdisc mq state UP group default qlen 1000
    link/ether aa:bb:cc:dd:ee:02 brd ff:ff:ff:ff:ff:ff                       ← MAC, replaced
    inet 172.17.103.117/20 brd 172.17.111.255 scope global eth0
$ ip route
default via 172.17.96.1 dev eth0 proto kernel
172.17.96.0/20 dev eth0 proto kernel scope link src 172.17.103.117
$ ifconfig
ifconfig: command not found
```
- `ip a` = `ip address` (man page: "address can be abbreviated as addr or just a"). `inet …/20` = address + prefix length (/20 = 255.255.240.0). `default via …` = the gateway.
- **ifconfig** = the older Linux/Unix/macOS command (net-tools). Red Hat: "ifconfig has been officially deprecated for the ip suite". On this Ubuntu, `ifconfig`, `netstat`, `arp` and `route` were not installed; `ip` and `ss` were. macOS still uses `ifconfig`.

### 3.2 ping, tracert / traceroute, pathping 🔴 (how they work: Lesson 24)

| | Windows | Linux / macOS |
|---|---|---|
| Basic | `ping 8.8.8.8`: 4 echo requests, 32 bytes, 4 s timeout | runs until **Ctrl+C**; 56 data bytes |
| Count / non-stop | `-n 10` / `-t` | `-c 10` / default |
| Route | `tracert -d host` (no names) | `traceroute -n host` |
| Route + loss per hop | `pathping -n host` | `mtr host` |

- Linux shows `56(84) bytes`: 56 data + 8 ICMP header + 20 IP header = 84.
- 🟢 **pathping** = tracert, then many pings to every hop (default 100 per hop, 250 ms apart) → **loss per router and per link**. A real run with `-q 20` and 13 hops printed "Computing statistics for 65 seconds" (13 × 20 × 0.25 s). Loss on a **link** row (`|`) = that link loses forwarded packets; loss on a **router's own row** only = it drops pings to itself ("this loss doesn't affect their ability to forward traffic", Microsoft).

### 3.3 nslookup, dig, Resolve-DnsName 🟡 (DNS itself: Lesson 29)

```
C:\> nslookup example.com                              (real)
Server:  UnKnown
Address:  192.168.76.135
Non-authoritative answer:
Name:    example.com
Addresses:  2606:4700:90d5:72db:f2c5:56d:ef6b:ff98
          104.20.23.154
          172.66.147.243
C:\> nslookup example.com 8.8.8.8                      → Server: dns.google
C:\> nslookup -type=MX gmail.com                       → gmail.com MX preference = 10, mail exchanger = alt1.gmail-smtp-in.l.google.com …
C:\> nslookup no-such-host-xyz.invalid                 → *** UnKnown can't find no-such-host-xyz.invalid: Non-existent domain
```
| Line | Meaning |
|---|---|
| Server / Address | The DNS server that answered. **"UnKnown"** = that server has no name of its own (no reverse record): harmless |
| Non-authoritative answer | From a resolver (often its cache), not the domain's own server: normal |
| Non-existent domain | The name does not exist |
| timed out / No response from server | The DNS server itself is not answering → try another |

| Task | Windows | Linux / macOS | PowerShell |
|---|---|---|---|
| Look up | `nslookup name` | `dig name` (`+short`) | `Resolve-DnsName name` |
| Choose server | `nslookup name 8.8.8.8` | `dig @8.8.8.8 name` | `-Server 8.8.8.8` |
| Record type | `nslookup -type=MX name` | `dig name MX` | `-Type MX` |
| Reverse | `nslookup 8.8.8.8` | `dig -x 8.8.8.8` | `Resolve-DnsName 8.8.8.8` |

- **dig**: "a flexible tool for interrogating DNS name servers"; no server given → `/etc/resolv.conf`; no type → A record. **Resolve-DnsName** "is functionally similar to the nslookup tool" and shows the TTL.

### 3.4 netstat and ss 🟡 (ports and sockets: Lesson 15)

Microsoft: netstat "displays active TCP connections, ports on which the computer is listening, Ethernet statistics, the IP routing table, IPv4 statistics…". Options: `-a` all + listening, `-n` numbers, `-o` PID, `-b` program (admin), `-r` routing table (= `route print`), `-s` per-protocol statistics, `-e` Ethernet statistics.

```
C:\> netstat -ano | findstr :3000                (real: Node.js test server on port 3000)
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       26060
  TCP    127.0.0.1:3000         127.0.0.1:64174        ESTABLISHED     26060
  TCP    127.0.0.1:64174        127.0.0.1:3000         ESTABLISHED     26060
  TCP    127.0.0.1:64177        127.0.0.1:3000         TIME_WAIT       0
C:\> tasklist /FI "PID eq 26060"
node.exe                     26060 Console                    1     61,280 K
```
- **LISTENING** = a server waits on that port (0.0.0.0 = every address). **ESTABLISHED** = live connection (client on the same PC → both ends shown). **TIME_WAIT** = closed; the side that closed first waits (Lesson 26); PID 0 = no owner. PID → `tasklist` → `taskkill /PID … /F`.

```
$ ss -tlnp                                   (real, Ubuntu in WSL2, python3 test server, trimmed)
LISTEN 0      5             0.0.0.0:8000       0.0.0.0:*    users:(("python3",pid=439,fd=3))
```
- **ss** = "socket statistics". netstat's man page: "This program is mostly obsolete. Replacement for netstat is ss." `ss -tulpn` = TCP, UDP, listening, process, numeric (Tecmint's open-ports command). Without sudo the process shows only for your own programs. Also `lsof -i :3000`, `Get-NetTCPConnection -LocalPort 3000`.

### 3.5 arp, route, getmac, hostname 🟡
```
C:\> arp -a                                   (real)
Interface: 192.168.76.41 --- 0x7
  Internet Address      Physical Address      Type
  192.168.76.135        aa-bb-cc-dd-ee-01     dynamic     ← gateway's MAC, replaced
  192.168.76.255        ff-ff-ff-ff-ff-ff     static
  224.0.0.22            01-00-5e-00-00-16     static
C:\> route print -4                           (real, trimmed)
Network Destination        Netmask          Gateway       Interface  Metric
          0.0.0.0          0.0.0.0   192.168.76.135    192.168.76.41     55
     192.168.76.0    255.255.255.0         On-link     192.168.76.41    311
```
- `arp -a` = ARP cache (Lesson 13): dynamic = learned, expires; static = fixed (broadcast, multicast). `-d` delete ("Use * as a wildcard to delete all entries"), `-s` static. Linux `ip neigh`. Two IPs with one MAC → suspect ARP spoofing.
- `route print` (= `netstat -r`): `0.0.0.0 / 0.0.0.0` = default route; On-link = direct. `route add … mask … gw`, `-p` = persistent. Linux `ip route` (older `route -n`).
- `getmac` = MAC of every adapter (`/v` adds connection and adapter names). `hostname` = the computer's name.

### 3.6 Test the port and the app: Test-NetConnection, nc, telnet, curl, wget 🟡
ping uses ICMP (no ports) and is often blocked, so test the **TCP port**, then the **app**.
```
PS> Test-NetConnection example.com -Port 443          (real)
RemotePort       : 443
SourceAddress    : 2001:db8::11                       ← replaced
TcpTestSucceeded : True
PS> Test-NetConnection example.com -Port 23           (real, about 64 s)
WARNING: TCP connect to (104.20.23.154 : 23) failed
PingSucceeded          : True
TcpTestSucceeded       : False                        ← host up, port closed / filtered
$ nc -zv example.com 443                              (real)
Connection to example.com (104.20.23.154) 443 port [tcp/https] succeeded!
$ nc -zv -w 5 example.com 23
nc: connect to example.com (104.20.23.154) port 23 (tcp) timed out: Operation now in progress
```
- **nc** (netcat): `-z` "Only scan for listening daemons, without sending any data to them", `-v` verbose, `-u` UDP.
- **telnet host port**: old port test; on Windows the client must be installed first (it was missing on this PC). Telnet (TCP 23) is unencrypted; SSH replaced it (Lesson 34).
- **timed out** = no answer (firewall drop / unreachable) vs **connection refused** = TCP reset, nothing listens (Lesson 26).

```
C:\> curl -I https://example.com                     (real, one CDN line removed)
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Server: cloudflare
C:\> curl -v -s -o NUL https://example.com          (real, trimmed)
*   Trying 104.20.23.154:443...
* Established connection to example.com (104.20.23.154 port 443) from 192.168.76.41 port 64080
> GET / HTTP/1.1
< HTTP/1.1 200 OK
```
- **curl** ("a tool for transferring data from or to a server using URLs"): `-I` headers only, `-v` verbose, `-L` follow redirects, `-o` save, `-s` silent, `-X/-H/-d` method, header, data (REST APIs, Lesson 35), `-w` timings. Built into Windows 10/11 (`curl.exe`); in Windows PowerShell 5.1 `curl` is an alias for `Invoke-WebRequest` → type `curl.exe`.
- **wget** ("non-interactive download of files from the Web"): `wget --spider -S URL` checks a page and prints headers.

### 3.7 "The site is slow": split the wait with curl timings 🟡
underratedcoder Q28: "Split the wait before you guess. dig shows DNS. curl with timing shows TCP, TLS, and time to first byte. The browser waterfall shows which request is slow. ping and traceroute show loss or a bad hop."
```
C:\> curl -s -o NUL -w "dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s first_byte=%{time_starttransfer}s total=%{time_total}s code=%{http_code}\n" https://example.com
dns=0.007258s connect=0.036262s tls=0.086646s first_byte=0.133408s total=0.133540s code=200      (real)

 0 ms        7      36                 87                     133 134
 |DNS 7|TCP 29 ms|  TLS 50 ms         |  server wait 47 ms   |download <1
```
- Numbers are **cumulative from the start** → subtract. The biggest stage says where to look: DNS → DNS server; connect → network delay/loss (ping, pathping); TLS → handshake/far server (Lesson 32); first byte → **server, app or database**; download → bandwidth or huge response (Lesson 40).
- Follow-up: "TTFB is two seconds and download is fast. Where do you look?" → "On the server. … The app, a lock, or the database is late before the first byte."
- Slow **network** (not one site): "Start by identifying the affected users, applications, and time periods" (computernetworkingnotes), compare with a working device, check Wi-Fi quality, congestion, latency and loss.

### 3.8 tcpdump and Wireshark 🟢
- Packet sniffers capture real packets. **tcpdump** (CLI): `sudo tcpdump -i eth0 -n port 53` (`-c` count, `-w file.pcap`). **Wireshark**: "the world's foremost network protocol analyzer", decodes every layer; opens .pcap files. Needs admin rights; "Capture traffic only where authorized."

---

## 4. Real-world example: the troubleshooting playbook 🔴

```
 1. ipconfig / ip a      → valid IP + gateway?    ✖ 169.254.x.x / none → DHCP: Wi-Fi, cable, /release + /renew
        │
 2. ping <gateway>       → local link?            ✖ → Wi-Fi, cable, router (arp -a)
        │
 3. ping 8.8.8.8         → internet route?        ✖ → router / ISP: tracert 8.8.8.8, last hop that answers
        │
 4. nslookup google.com  → DNS?                   ✖ → DNS servers (ipconfig /all), nslookup name 8.8.8.8
        │
 5. Test-NetConnection -Port 443 / curl -I        ✖ → service down, wrong port, proxy or firewall
        │
    ✔ all pass → the network is fine: look at the app (logs, DevTools, curl -v)
 Rules: near to far · stop at the first failure · change one thing at a time
```
Order from Tecmint Q20 and computernetworkingnotes ("Use results to isolate the failing layer rather than changing multiple settings at once").

| Symptom | Commands in order → meaning |
|---|---|
| **One website doesn't open** | `nslookup site` (resolves? old IP → `ipconfig /flushdns`) → `Test-NetConnection site -Port 443` / `nc -zv` (port blocked?) → `curl -I`/`-v` (5xx = their server, 4xx = the request, certificate error = TLS) → try another network. Don't trust ping here (ICMP often blocked) |
| **Slow** | Who / which app / when? → `ping -n 20` gateway, then 8.8.8.8 (latency, jitter, loss) → `pathping` / `mtr` (where loss starts) → `curl -w` + DevTools (which stage) |
| **Port in use / connection refused** | `netstat -ano \| findstr :3000` / `ss -tlnp` / `lsof -i :3000` → PID → `tasklist` → stop it or change port. Refused from a client → on the server: not listening, or only on 127.0.0.1 (Lesson 15) |
| **DNS failing** | `ipconfig /all` (which servers) → `nslookup name` vs `nslookup name 8.8.8.8` → `ipconfig /flushdns`. Lookups OK but site fails → app, certificate, proxy, firewall |

**Developer story:** an API on a cloud VM fails from your laptop. `nslookup` → correct IP. `ping` → timed out (cloud firewalls often block ICMP: not conclusive). `Test-NetConnection ip -Port 443` → False. On the VM, `ss -tlnp` → the app listens on `127.0.0.1:3000` only. Fix: a reverse proxy / load balancer on 443, or bind to `0.0.0.0` and open the port in the security group. Then `curl -I` → `200 OK`. (Made-up example; all other outputs in this lesson are real.)

---

## 5. Practical relevance (for a software engineer)
- `netstat -ano` / `ss -tlnp` / `lsof -i`: "address already in use", "is my server listening on the right address?"
- `curl`: test REST APIs and health checks; `-v` to see TLS and headers; `-w` to measure; Final Round AI even asks for "a Bash script that checks the status of a list of websites" (answer: `curl`).
- `nslookup` / `dig`: after changing DNS records or when "half the users see the old server".
- `Test-NetConnection` / `nc -zv`: can the app server reach the database port (3306, 5432)?
- `ipconfig /all` / `ip a`: VPN and Wi-Fi problems, which DNS server the machine really uses.

---

## 6. Important differences

### 6.1 Windows vs Linux cheat sheet 🔴
| Job | Windows | Linux (modern) | Older Linux / macOS |
|---|---|---|---|
| IP settings | `ipconfig`, `/all` | `ip a` | `ifconfig` |
| Routes / gateway | `route print`, `netstat -r` | `ip route` | `route -n`, `netstat -rn` |
| ARP table | `arp -a` | `ip neigh` | `arp -a` |
| Reachability | `ping` (4 tries) | `ping` (until Ctrl+C), `-c 4` | same |
| Route | `tracert` (ICMP) | `traceroute` (UDP default), `mtr` | same |
| Loss per hop | `pathping` | `mtr` | same |
| DNS | `nslookup`, `Resolve-DnsName` | `dig`, `nslookup`, `host` | same |
| Ports + PIDs | `netstat -ano`, `Get-NetTCPConnection` | `ss -tulpn` | `netstat -tulpn`, `lsof -i` |
| Port test | `Test-NetConnection -Port`, `telnet` | `nc -zv`, `telnet` | same |
| HTTP | `curl.exe`, `Invoke-WebRequest` | `curl`, `wget` | same |
| DNS cache | `ipconfig /displaydns`, `/flushdns` | depends on the resolver service | |
| Capture | Wireshark | `tcpdump`, Wireshark | |

### 6.2 Pairs
| Pair | Difference |
|---|---|
| ipconfig vs ifconfig | Same job; ipconfig = Windows (also DHCP renew, DNS flush); ifconfig = Linux/Unix/macOS, older; modern Linux `ip a` |
| ifconfig vs ip | net-tools (old, unmaintained) vs iproute2 (`ip a`, `ip route`, `ip neigh`) |
| ping vs tracert | Reach it? how long? vs which routers on the way (Lesson 24) |
| tracert vs pathping | pathping adds loss per hop after tracing; takes minutes |
| nslookup vs dig | Both query DNS directly; dig = Linux standard, full answer, `+short` |
| netstat vs ss | Same job; ss replaces netstat on Linux |
| ping vs port test | ICMP, no port vs a TCP connection to a port (tests the service) |
| port test vs curl | Something listens vs the app answers correctly |
| curl vs wget | Any request, shows the response vs downloads files (also recursively) |
| timed out vs refused | No answer (dropped) vs "nothing listens here" (TCP RST) |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "ipconfig is the Windows command that shows a computer's IP configuration: the IP address, subnet mask and default gateway, and with /all the MAC address, DHCP server and DNS servers. It can also release and renew a DHCP address and flush the DNS cache. ifconfig is the older equivalent on Linux, Unix and macOS; modern Linux uses ip a and ip route."

### 🗣️ 30-second answer: "Which commands do you use to troubleshoot a network problem?"
> "I go from near to far. First ipconfig, or ip a on Linux, to check that I have a valid IP and a gateway; a 169.254 address means DHCP failed. Then I ping the gateway to test the local link, and ping 8.8.8.8 to test the internet path without DNS. If that fails, tracert shows the last router that answers. Then nslookup or dig to test DNS. If DNS works, I test the service's port with Test-NetConnection or nc, and the app itself with curl. On the server, netstat or ss shows whether the service is really listening. I stop at the first step that fails, because that is where the problem is."

### ❓ Most asked questions (ordered by how many lists we found them in)
**Q1. What is ping? How is it used?** (8 sites: Guru99 Q60, Simplilearn Q11, Edureka Q37, Unstop Q29, lets-code, underratedcoder Q18, computernetworkingnotes Q45, freshersnow Q39) → ICMP echo request/reply; reachability, RTT, loss; `-n`/`-t` Windows, `-c` Linux; no port; no reply ≠ down. (Lesson 24)

**Q2. A user / server can't reach the internet: walk me through it.** (7 lists: Tecmint Q20; computernetworkingnotes fresher Q46, basic Q46, Top-100 Q97; PrepInsta intermediate Q13; mindmajix Q8; underratedcoder Q20 follow-up) → the playbook in section 4.

**Q3. What are ipconfig and ifconfig? Difference?** (6 sites: SoftwareTestingHelp Q22, Guru99 Q70, lets-code, mindmajix Q13, freshersnow, tutorialspoint Q1) → Windows vs Linux/Unix/macOS; `/all`, `/release`, `/renew`, `/flushdns`; modern Linux `ip a`.

**Q4. What is netstat?** (5 sites: Guru99 Q55, lets-code, mindmajix Q10, tutorialspoint Q5, freshersnow Q26) → connections, listening ports, `-r` routes, `-s` stats; `-ano` with PID; Linux `ss -tulpn`.

**Q5. What is tracert / traceroute?** (4 sites: Guru99 Q43, Unstop Q30, lets-code, computernetworkingnotes Q45) → hop list via TTL + time exceeded. (Lesson 24)

**Q6. IP works but the name doesn't / diagnose a DNS problem.** (computernetworkingnotes fresher Q48, basic Q48, Top-100 Q98; Tecmint Q20, Q3) → `ipconfig /all`, `nslookup name`, `nslookup name 8.8.8.8` / `dig`, `/flushdns`; if lookups work, look at app, certificate, proxy, firewall.

**Q7. How do you see the routing table / default gateway?** (Tecmint Q11, tutorialspoint Q2/Q6, freshersnow Q43/Q50) → `route print` = `netstat -r`; `ip route`; default 0.0.0.0/0.

**Q8. Debug "the site is slow".** (underratedcoder Q28; computernetworkingnotes fresher Q50, basic Q50) → who/when; `curl -w` stages; DevTools waterfall; ping/traceroute/pathping; then app logs and DB.

**Q9. How do you check open ports / which process uses a port?** (Tecmint network-ports article and Q20; freshersnow Q26) → `ss -tulpn`, `netstat -ano` + `tasklist`, `lsof -i`, `Get-NetTCPConnection`; remote: `Test-NetConnection -Port`, `nc -zv`.

**Q10. A 169.254.x.x address means?** (computernetworkingnotes fresher Q47, basic Q47; Tecmint Q20) → DHCP failed; link-local (APIPA); `/release` + `/renew` (Lessons 10, 30).

**Q11. Which commands should a fresher know?** (computernetworkingnotes fresher Q49) → the cheat sheet; "Read the output rather than merely memorizing command names."

**Q12. ARP table command?** (freshersnow Q98, Tecmint Q12, computernetworkingnotes Q49) → `arp -a`, `ip neigh`.

**Q13. What is Telnet? What is a packet sniffer?** (computernetworkingnotes Top-100 Q49, Q57) → TCP 23, unencrypted, now a port test; Wireshark / tcpdump, capture only where authorized.

### 🔁 Follow-up questions
- Ping fails but the website opens? → firewall drops ICMP, allows TCP 443; test the port (underratedcoder Q18 follow-up).
- Ping the gateway works, 8.8.8.8 doesn't? → beyond the gateway: upstream route or a later firewall; tracert (underratedcoder Q20 follow-up).
- "Server: UnKnown" in nslookup? → no reverse name for the DNS server; harmless.
- "Non-authoritative answer"? → from a resolver/cache, not the authoritative server.
- LISTENING vs ESTABLISHED vs TIME_WAIT? → waiting; live; closed, the side that closed first waits.
- When `ipconfig /flushdns`? → stale or failed answers in the PC's cache (not the server's, not the browser's).
- Why is `ifconfig` "not found" on Linux? → net-tools not installed; use `ip a`.
- Test DB port 3306 from the app server? → `nc -zv db 3306` / `Test-NetConnection db -Port 3306`; succeeded / timed out / refused.

### ⚠️ Common mistakes
- "No ping reply = server down." ICMP is often blocked.
- "ping works, so the website works." ping never touches the web port.
- "ifconfig works on Windows." Windows uses ipconfig.
- "`ping 127.0.0.1` proves the network card hardware is fine." One prep site says so, but loopback never leaves the PC (Lesson 24).
- "`ipconfig /flushdns` fixes any internet problem." It only clears the PC's DNS cache.
- Running `ipconfig /release` on a remote server: you cut yourself off.
- "nslookup says UnKnown, so DNS is broken." No.
- Memorising names without reading output.

---

## 8. GATE / Govt exam corner 🎯
- **Bank IT-officer practice (affairscloud set 3, Q2):** "Which protocol does Ping use?" → **ICMP**.
- **Professor Messer quiz:** utility to resolve an IP from a host name → **NSLOOKUP** (IPCONFIG = adapter settings, TRACERT = route, NETSTAT = connections).
- **Adda247:** Linux `traceroute -n` = numeric output, no host-name lookups; traceroute = increasing TTL + RTT from ICMP Time Exceeded replies (GATE IT 2005 Q26: Lesson 24).
- **Which command shows X?** IP/mask/gateway → ipconfig (ifconfig, ip a) · MAC → ipconfig /all, getmac · ARP cache → arp -a · routing table → route print = netstat -r · connections + PIDs → netstat -ano · protocol stats → netstat -s · Ethernet stats → netstat -e · route → tracert · loss per hop → pathping · DNS → nslookup · name → hostname.
- **Defaults:** Windows ping 4 requests, 32 bytes, 4000 ms timeout; Linux ping until Ctrl+C, 56 data bytes (+8 ICMP = 64; +20 IP = 84). tracert max 30 hops, 3 probes per hop. pathping 100 queries per hop, 250 ms apart. Telnet TCP 23.
- **Numerical:** pathping statistics time = hops × queries × period: Microsoft's 5 × 100 × 0.25 s = 125 s; our 13 × 20 × 0.25 s = 65 s.
- 🟢 Older Windows MCQs: nbtstat (NetBIOS over TCP/IP), Network Monitor (packet capture).
- GATE: no question on these commands found apart from traceroute.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Google Admin Toolbox: Dig](https://toolbox.googleapps.com/apps/dig/) | Interactive DNS lookup in the browser: type a name, see the answer |
| [computernetworkingnotes: Basic Networking Commands Explained with Examples](https://www.computernetworkingnotes.com/networking-tutorials/basic-networking-commands-explained-with-examples.html) | ipconfig, ping, tracert, arp, netstat, nslookup, pathping with options and output screenshots |
| [Microsoft Learn: ipconfig](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) · [netstat](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat) · [nslookup](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) · [pathping](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping) · [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) | Official references: every option, defaults, sample output |
| [man7: ss(8)](https://man7.org/linux/man-pages/man8/ss.8.html) · [ip-address(8)](https://man7.org/linux/man-pages/man8/ip-address.8.html) · [curl](https://curl.se/docs/manpage.html) | Linux and curl references, including `-w` timing variables |
| [Tecmint: Deprecated Linux Networking Commands and Their Replacements](https://www.tecmint.com/deprecated-linux-networking-commands-and-their-replacements/) | ifconfig, netstat, arp, route next to their ip / ss replacements |
| [YouTube search: network troubleshooting commands](https://www.youtube.com/results?search_query=network+troubleshooting+commands+ipconfig+ping+tracert+nslookup+netstat) | ⚠️ Search link: a specific video was not verified |

---

## 10. Quick revision
1. **Near to far:** ipconfig / ip a → ping gateway → ping 8.8.8.8 → nslookup / dig → port test → curl. Stop at the first failure; change one thing at a time.
2. **ipconfig** (Windows): IP, mask, gateway; `/all` MAC, DHCP, DNS; `/release` `/renew` `/flushdns`. **ifconfig** = older Linux/macOS; modern Linux `ip a`, `ip route`, `ip neigh`.
3. **nslookup / dig** ask a DNS server directly; add a server (8.8.8.8) to compare. "UnKnown" is harmless; "Non-existent domain" = no such name.
4. **netstat -ano / ss -tulpn**: LISTENING, ESTABLISHED, TIME_WAIT, and the PID. `route print` = `netstat -r`; `arp -a` = ARP cache.
5. **ping has no port.** Test the port (Test-NetConnection, nc, telnet) and the app (`curl -I`, `-v`); split "slow" with `curl -w`.

---

## 11. Practice
👉 See [practice.md](practice.md) (answers not given). More questions: the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/questions.html) (64 questions).
