<!-- Folder: Lesson 36 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The whole journey in one picture: from Enter to a painted page | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#overview) |
| 2. Step 1: the browser reads the URL, then checks its HSTS list | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse) |
| 3. Steps 2–3: caches first, then a DNS lookup | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns) |
| 4. Steps 4 and 8: gateway, ARP, NAT, then router by router | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop) |
| 5. Steps 5–6: TCP handshake, then TLS handshake (or QUIC) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect) |
| 6. Steps 7–10: the request, a CDN edge or the origin servers, the response | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server) |
| 7. Steps 11–12: the browser renders the page and reuses the connection | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#render) |
| 🗣️ The 60-second and 2-minute answers + "go deeper on X" | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#answer) |
| 🛠️ Where can it fail? Debugging table | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#fail) |
| 📋 **Question bank: 64 questions** (interview, scenarios, debugging, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 36: What happens when you type a URL and press Enter 🔴 MUST LEARN

## 0. In one line
The browser **parses the URL**, finds the server's **IP address** (caches, then **DNS**), sends packets out through the **default gateway** (ARP, NAT), opens a **TCP** connection and a **TLS** session, sends an **HTTP request**, the server side (CDN, load balancer, app server, database) builds a **response** with a **status code**, and the browser **renders** the HTML into the page, reusing the connection for the CSS, scripts and images.

> Recap: this lesson adds **no new protocol**. It puts the pieces from earlier lessons **in the right order**: URL and ports (Lessons 5, 15), subnet check (11), ARP (13), NAT (14), routing (22), traceroute (24), TCP (26), QUIC (27), and the web lessons DNS (29), HTTP (31), HTTPS/TLS (32), cookies (33) and CDN / load balancer (41). Each step is kept short and points to the lesson that teaches it in depth. Part of **Module 6 · Application Layer & Web**.

> 📌 **Asked as (pages we opened, Dec 2026):** "What happens when you type www.google.com in a browser?" (PrepInsta, TCS Computer Network Questions Q6) · "What happens when you type a website address into a browser?" (heynatively TCS guide; model answer: "DNS lookup, a TCP connection, TLS, the HTTP request and the response, in order.") · "What happens when you type a URL in the browser?" (freshershunt: "appeared across multiple Accenture experiences", candidate-reported) · "trace packet from browser URL to HTTP response path" (underratedcoder company table: Zoho, Oracle, LTIMindtree, Persistent, Cisco, product SaaS) · "What exactly happens when you type a URL in a browser?" (underratedcoder Q17) · "What happens when you type a URL and press Enter?" (Masai School Q21: "It is the most asked question here, so practise saying it in 60 seconds.") · "Explain What Happens When You Enter a URL in a Browser" (GeeksforGeeks Q46) · Hyring Q23 · AlgoMaster Q1 · Bosscoder Q6 and Q31 ("What happens when you open google.com in your browser? Explain end-to-end.") · GATE CSE 2014 Set 1 and GATE CSE 2024 Set 1 (order of DNS, TCP, HTTP as an MCQ). The GitHub project *alex/what-happens-when* calls it "the age-old interview question". These are third-party prep sites, not the companies themselves.

> **Honest note:** it is an open "walk me through it" question with no single correct list. Interviewers check the **order**, that you **name the protocol** at each step, and that you can **go deeper** on any step. The general networking lists we checked (GUVI, Guru99, Unstop, Simplilearn, SoftwareTestingHelp, Edureka, Tecmint) do not ask it; it comes from CS-fundamentals lists, company guides and interview reports. In MCQ tests it appears only as an **ordering** question and as **URL parts**.

---

## 1. What is it? 🔴

"What happens when you type a URL" = the **complete chain of steps** between pressing Enter and seeing the page. Example used throughout: you type `www.google.com`.

| # | Step | What happens (one line) | Learn it in |
|---|---|---|---|
| 1 | **Parse the URL** | URL or search? `https` → port 443; host `www.google.com`; path `/`. HSTS check → force HTTPS | 3.1 |
| 2 | **Check caches** | Browser DNS cache → OS cache (+ hosts file). A hit = no DNS query | 3.2 |
| 3 | **DNS lookup** | Query (usually UDP 53) → resolver → root → `.com` → Google's authoritative servers → IP | Lesson 29 |
| 4 | **Next hop** | IP not on my network → default gateway; ARP for its MAC; NAT at the home router | Lessons 11, 13, 14 |
| 5 | **TCP handshake** | SYN → SYN-ACK → ACK to port 443 (1 round trip); HTTP/3 uses QUIC instead | Lessons 26, 27 |
| 6 | **TLS handshake** | Hellos, certificate check (CA, name, date), keys → encrypted | Lesson 32 |
| 7 | **HTTP request** | `GET /` + `Host`, `Cookie`, `Accept`… | Lessons 31, 33 |
| 8 | **Routing** | Router by router across the Internet, often to a CDN edge near you | Lessons 22, 24 |
| 9 | **Server side** | CDN edge (if cached) or load balancer → app server → cache / database | Lessons 3, 41 |
| 10 | **HTTP response** | Status code (200, 301, 404, 500…), headers, HTML | Lesson 31 |
| 11 | **Render** | HTML → DOM, CSS → CSSOM, JS, render tree → layout → paint; more requests | 3.7 |
| 12 | **Reuse and close** | Keep-alive / HTTP/2 reuse; idle connection closed with FIN/ACK | 3.8, Lesson 26 |

> **One honest detail about the order:** step 4 is needed by **every** packet that leaves your network, including the DNS query of step 3. So ARP really happens before the DNS query leaves (usually the router's MAC is already in the ARP cache). Most answers list it after DNS because that is when the browser first sends to the **website's** IP.

---

## 2. Why do we need to know it? 🔴
- Opening a website uses almost **every layer** you have studied. Walking through it in order shows you understand how the pieces **fit together**, not just what each one is.
- It is also the **debugging checklist** for "the website won't load" and "the page is slow" (section 5).
- For a backend developer, the **same journey** happens every time your code calls an API: DNS, TCP, TLS, HTTP.

---

## 3. How does it work?

### 3.1 Step 1: parse the URL, then check HSTS 🔴

```
 https  ://  www.google.com  :443  /search  ?q=networks  #top
 └ scheme    └ host            └ port └ path   └ query      └ fragment
```

| Part | Example | What it does |
|---|---|---|
| **Scheme** | `https` | Which protocol to use (MDN: "the protocol that the browser must use to request the resource") |
| **Host** (domain name) | `www.google.com` | Which server; DNS turns it into an IP (an IP can be typed directly, but rarely is) |
| **Port** | `:443` (usually not typed) | Default **80 for HTTP, 443 for HTTPS** (MDN; Lesson 15) |
| **Path** | `/search` | Which page or file on that server |
| **Query** | `?q=networks` | Extra `key=value` pairs for the server, joined by `&` |
| **Fragment** | `#top` | A spot inside the page; MDN: it "is never sent to the server with the request" |

- 🟢 **URL or search?** The address bar first decides whether you typed an address or search words ("Is it a URL or a search term?" is a step in *alex/what-happens-when*).
- **No scheme typed?** Chrome tries **HTTPS first**: since 2023 it "will automatically upgrade all http:// navigations to https://" and falls back to http only if HTTPS fails (Chromium blog, "Towards HTTPS by default").

**HSTS (HTTP Strict Transport Security) 🟡**
- A site sends `Strict-Transport-Security: max-age=…` over HTTPS; for `max-age` seconds the browser uses **only HTTPS** for that host.
- Checked **in step 1**, before any connection. MDN: "Before loading an http URL, the browser checks the domain name against its HSTS hosts list" and replaces the scheme with https (port 80 → 443). No plain request leaves.
- **First-visit gap → preload list:** browsers ship a built-in list (Google runs `hstspreload.org`; MDN says all browsers use it). Checked 29 Dec 2026: `github.com` is "preloaded"; its header is `max-age=31536000; includeSubdomains; preload`.

### 3.2 Steps 2–3: caches first, then DNS 🔴

| Order | Where it looks | Notes |
|---|---|---|
| 1 | **Browser's DNS cache** | Recent answers kept by the browser |
| 2 | **OS cache + hosts file** | Windows: hosts entries "are loaded into the cache when the DNS Client service is started" (Microsoft Learn); see it with `ipconfig /displaydns`. Linux reads `/etc/hosts` in the order set in `/etc/nsswitch.conf`. Windows hosts file: `C:\Windows\System32\drivers\etc\hosts` |
| 3 | **Recursive resolver** (home router, ISP, or public like 8.8.8.8) | Query usually over **UDP 53**. On a cache miss it asks **root** → **TLD** (`.com`) → the **authoritative** server, which gives the IP |

```
 laptop ──"www.google.com?"──► resolver ──► root  ("ask .com")
                                         ──► .com  ("ask Google's name servers")
                                         ──► google.com authoritative ("198.51.100.20")*
 laptop ◄──────── IP ──────────  resolver        (*example IP)
 Every level caches the answer for its TTL.
```

- Answers are cached for their **TTL** (Microsoft: kept "for a time determined by the time-to-live (TTL)"), so a second visit usually sends **no DNS packet**.
- ⚠️ **Two different caches:** the **DNS cache** stores *name → IP*; the **HTTP cache** stores *copies of files* (images, CSS, JS).
- 🟢 Some answers (e.g. GeeksforGeeks' article) list "browser, OS, router, ISP" caches. A home router caches only if it acts as a DNS forwarder, and the "ISP cache" is the ISP **resolver's** cache: same idea, nearest cache first.
- Full DNS: **Lesson 29**.

### 3.3 Steps 4 and 8: gateway, ARP, NAT, then routing 🟡

```
 Laptop 192.168.1.10 ──Wi-Fi──► Home router 192.168.1.1 ──► ISP router ──► … ──► Server 198.51.100.20
   │ 1. 198.51.100.20 in 192.168.1.0/24?  No → default gateway
   │ 2. ARP: "who has 192.168.1.1?" → router's MAC (00:00:5e:00:53:01, example)
   │ 3. Frame: dst MAC = router (this hop) | dst IP = server (whole trip) | TCP 52000 → 443
   │ 4. NAT: 192.168.1.10:52000  ⇄  203.0.113.7:40001 (public, example)
   └ 5. Each router: routing-table lookup → next hop, TTL − 1, new frame per link
```

1. **Local or remote?** Compare the server IP with your network using the subnet mask (Lesson 11). Remote → send to the **default gateway**.
2. **ARP for the gateway's MAC**, not the server's: ARP cannot leave the LAN (Lesson 13).
3. **Frame:** destination **MAC = router**, destination **IP = server**.
4. **NAT** at the home router: private IP:port ↔ public IP:port in the NAT table, so the reply comes back (Lesson 14).
5. **Routing (step 8):** each router looks up the destination IP, lowers the TTL, forwards in a new frame (Lessons 8, 22). `tracert` / `traceroute` shows the hops (Lesson 24); BGP picks paths between ISPs (Lesson 23).

*192.168.1.x = private home network; 198.51.100.20 and 203.0.113.7 = documentation addresses standing in for real public IPs.*

### 3.4 Steps 5–6: TCP handshake, then TLS (or QUIC) 🔴

```
 Browser                                   www.google.com : 443
   │ ── SYN ──────────────────────────────►│
   │◄─────────────────────────── SYN-ACK ──│   TCP: 1 round trip
   │ ── ACK ──────────────────────────────►│
   │ ── Client Hello (versions, key share, server name) ─►│
   │◄── Server Hello + certificate + Finished ────────────│   TLS 1.3: 1 round trip
   │ ── Finished, then 🔒 GET / ──────────────────────────►│
   │◄── 🔒 200 OK + HTML ─────────────────────────────────│   request: 1 round trip
```

- **TCP** first (reliable byte stream, Lesson 26); **TLS** on top (proves the server is really `www.google.com`, then encrypts, Lesson 32).
- **Client Hello:** TLS versions, cipher suites, a key share, the **server name** (RFC 6066: lets one IP host "multiple 'virtual' servers"), and the HTTP versions it speaks (`h2` = HTTP/2, RFC 9113).
- **Certificate check:** trusted CA? name matches? not expired? A failure stops the page **before** any HTTP request or cookie is sent.
- **Cost (MDN):** "a new TCP connection and a full TLS handshake take two round trips (TLS 1.3) or three (TLS 1.2) before the browser can make the request."
- **HTTP/3:** QUIC over UDP does transport + TLS 1.3 **together** (RFC 9000: "a combined cryptographic and transport handshake"; its figure shows a "1-RTT handshake"). Browsers usually learn about it from an `Alt-Svc` header (RFC 9114); Google sent `Alt-Svc: h3=":443"`.

| Connection type (IP already known) | Round trips before the request | Until the first byte |
|---|---|---|
| HTTP over TCP (no TLS) | 1 | 2 |
| HTTPS: TCP + TLS 1.3 | 2 | 3 |
| HTTPS: TCP + TLS 1.2 | 3 | 4 |
| HTTP/3: QUIC | 1 | 2 |

### 3.5 Step 7: the HTTP request 🔴

```
 GET / HTTP/1.1                       ← method, path, version
 Host: www.google.com                 ← which site (one IP can serve many)
 User-Agent: Mozilla/5.0 … Chrome/…   ← which browser
 Accept: text/html,…                  ← formats it can read
 Accept-Language: en-IN,en;q=0.9
 Cookie: NID=…; AEC=…                 ← cookies saved earlier for .google.com
                                       ← blank line; a GET has no body
 (simplified example)
```

- **Host** is required: RFC 9112: "A client MUST send a Host header field in all HTTP/1.1 request messages". HTTP/2 and HTTP/3 carry it as `:authority` (RFC 9113).
- **Cookies:** MDN: "the browser usually sends previously stored cookies for the current domain back to the server within a Cookie HTTP header" (Lesson 33).
- Typing a URL always sends **GET**; a login form usually sends **POST** (Lesson 31). The request travels **inside TLS**.

### 3.6 Steps 9–10: server side and the response 🔴 response / 🟡 server side

- **CDN edge:** MDN: a CDN is "a group of servers spread out over many locations" that "store duplicate copies of data". AWS CloudFront: "DNS routes the request to the CloudFront POP (edge location) that can best serve the request, typically the nearest". Cache hit → answer at once; miss → fetch from the origin and cache it (Lesson 41).
- **Load balancer:** AWS: "User requests to the application first go to the load balancer", which "routes each request to a single server in the server farm best suited to handle the request" (health checks).
- **App server + database:** code runs, reads a cache or DB, builds the HTML: the **3-tier** design of Lesson 3.

```
 HTTP/1.1 200 OK                                  ← status line
 Content-Type: text/html; charset=ISO-8859-1      ← what the body is
 Cache-Control: private, max-age=0                ← check again before reusing
 Set-Cookie: AEC=…; …; domain=.google.com; Secure; HttpOnly; SameSite=lax
 Alt-Svc: h3=":443"; ma=2592000,…                 ← HTTP/3 available on UDP 443
                                                   ← blank line, then the HTML
 (real headers from www.google.com, 29 Dec 2026; cookie values hidden)
```

| Class (RFC 9110) | Meaning | In this journey |
|---|---|---|
| **2xx** Successful | It worked | **200 OK** |
| **3xx** Redirection | Go elsewhere / use your copy | **301** (`https://google.com/` → `https://www.google.com/` in our test), **304** Not Modified |
| **4xx** Client error | The request is wrong | **404** Not Found, 403 Forbidden |
| **5xx** Server error | The server side failed | **500**, **502** Bad Gateway, **503** Service Unavailable, **504** Gateway Timeout |

On the way back, the home router's **NAT table** hands the reply to your laptop.

### 3.7 Step 11: the browser renders 🟡

```
 HTML ──parse──► DOM tree ───┐
                             ├──► render tree ──► layout ──► paint ──► composite ──► page
 CSS  ──parse──► CSSOM tree ─┘
 JavaScript can change the DOM and CSSOM
```

- **DOM** (Document Object Model): tree built from the HTML; parsing starts with the first bytes.
- **More requests:** CSS, scripts, images, fonts. MDN: "The preload scanner ... requests high-priority resources like CSS, JavaScript, and web fonts." Same host → same connection.
- **Blocking:** MDN: `<script>` elements "particularly those without an `async` or `defer` attribute — block rendering and pause the parsing of HTML". MDN: "CSS is render blocking" (it does not stop HTML parsing).
- **Render tree** = DOM + CSSOM, visible nodes only (no `display: none`). **Layout** = size and position of every box. **Paint** = pixels. **Composite** = layers in order.

### 3.8 Step 12: keep-alive, the next visit, closing 🟡

- **Keep-alive:** MDN: "A persistent connection is one which remains open for a period of time, and can be reused for several requests, saving the need for a new TCP handshake". RFC 9112: "HTTP/1.1 defaults to the use of 'persistent connections'". `Connection: close` ends one.
- HTTP/1.1 browsers use about **6** connections per host (MDN); **HTTP/2 multiplexes** many requests on one connection.
- Idle connections close with **FIN / ACK** (Lesson 26).

| Step | First visit | Same site, a minute later |
|---|---|---|
| DNS | Full lookup | IP cached → **no DNS query** |
| TCP + TLS | 2 round trips (TLS 1.3) | Reused → **0**; or faster TLS resumption |
| HTML | Fetched | Usually fetched again (`Cache-Control: private, max-age=0`) |
| CSS, JS, images | Fetched | **Fresh** → from HTTP cache, no request; **stale** → conditional request → **304 Not Modified** (MDN) |

---

## 4. Real-world example: what google.com and github.com actually answer
Run on 29 Dec 2026 with `curl -s -o /dev/null -D - URL` (headers only; this curl build speaks HTTP/1.1; shortened; cookie values hidden):

```
 http://google.com/       → 301 Moved Permanently, Location: http://www.google.com/
 https://google.com/      → 301 Moved Permanently, Location: https://www.google.com/
                            Alt-Svc: h3=":443"; ma=2592000,h3-29=":443"; ma=2592000
 https://www.google.com/  → 200 OK
                            Content-Type: text/html; charset=ISO-8859-1
                            Cache-Control: private, max-age=0
                            Set-Cookie: AEC=…; path=/; domain=.google.com; Secure; HttpOnly; SameSite=lax
                            Alt-Svc: h3=":443"; …
 http://github.com/       → 301 Moved Permanently, Location: https://github.com/
 https://github.com/      → 200 OK, Strict-Transport-Security: max-age=31536000; includeSubdomains; preload
 hstspreload.org: github.com → "preloaded"
```

| What you see | Step |
|---|---|
| `google.com` → **301** → `www.google.com` | Step 10: a redirect; the browser repeats the journey for the new URL |
| `Alt-Svc: h3=":443"` | Steps 5–6 of the **next** visit: HTTP/3 over QUIC |
| `Set-Cookie … Secure; HttpOnly` | Step 7 of later requests: sent back in `Cookie`, only over HTTPS, hidden from JavaScript |
| `Cache-Control: private, max-age=0` | Step 12: not reused without checking |
| GitHub's HSTS `preload` | Step 1: a browser upgrades `http://github.com` itself; curl has no HSTS list, so it got the 301 |

---

## 5. Practical relevance: where can it fail? 🟡

Hyring asks: "Walk me through how you'd diagnose a 'website won't load' problem." The journey **is** the checklist: find the first step that fails (ping ladder: Lesson 24).

| Step | What you see | Meaning (Chromium `net_error_list.h` / RFC 9110) | Check with |
|---|---|---|---|
| Local network | `ERR_INTERNET_DISCONNECTED` | "The Internet connection has been lost." | Wi-Fi, `ipconfig`, ping gateway |
| DNS | `ERR_NAME_NOT_RESOLVED` | "The host name could not be resolved." | Spelling, `nslookup`, DNS settings, hosts file |
| TCP | `ERR_CONNECTION_REFUSED` | "A connection attempt was refused." (RST) | Service running? Right port? |
| TCP / routing | `ERR_CONNECTION_TIMED_OUT` | "A connection attempt timed out." | `tracert`, firewall, host down |
| TCP | `ERR_CONNECTION_RESET` | "A connection was reset (corresponding to a TCP RST)." | Server / middlebox aborted |
| TLS | `NET::ERR_CERT_DATE_INVALID` / `…COMMON_NAME_INVALID` / `…AUTHORITY_INVALID` | Expired (or wrong PC clock), wrong name, untrusted issuer | PC date; view certificate |
| Redirects | `ERR_TOO_MANY_REDIRECTS` | "too many redirects" | Redirect loop; cookies |
| Server side | HTTP 404 / 500 / 502 / 503 / 504 | Wrong path / app error / bad reply via proxy / overloaded / upstream slow | `curl -I`, server logs |
| Render | Page broken or blank | JS error, blocked CSS/JS | DevTools Console, Network |

**"The HTML is tiny but the page is slow. Where does the time go?"** (underratedcoder Q17 follow-up): DevTools → Network → Timing shows "DNS lookup", "Initial connection" (TCP + TLS), "Waiting for server response" (TTFB) and "Content download" (Chrome DevTools docs), plus all the extra requests.

---

## 6. Important differences

### 6.1 DNS cache vs HTTP cache 🔴
| DNS cache | HTTP cache |
|---|---|
| Stores **name → IP** answers | Stores **copies of responses** (images, CSS, JS, pages) |
| Browser, OS, resolver | Browser (and CDNs, proxies) |
| Lifetime = the record's **TTL** | Lifetime = **Cache-Control** / validation |
| A hit skips the **DNS lookup** | A hit can skip the **whole request** |

### 6.2 MAC vs IP during the journey 🔴
| MAC address | IP address |
|---|---|
| Changes on **every link** (new frame per hop) | Stays the **same end to end** (except where NAT rewrites it) |
| Found with **ARP** (for the gateway) | Found with **DNS** (for the server) |
| "This hop" | "Whole trip" |

### 6.3 HTTPS over TCP vs HTTP/3 over QUIC 🟡
| HTTPS (HTTP/1.1 or HTTP/2) | HTTP/3 |
|---|---|
| TCP handshake, **then** TLS handshake | **One** QUIC handshake (transport + TLS 1.3) |
| 2 round trips before the request (TLS 1.3) | 1 round trip |
| TCP port 443 | UDP, usually port 443 |
| A lost packet stalls all HTTP/2 streams | Only the affected stream waits (Lesson 27) |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"Typing a URL starts a chain: URL parsing, DNS resolution to get the IP, a TCP connection and a TLS handshake, an HTTP request and response, and finally rendering. Underneath, every packet goes through the default gateway, with ARP on the local network, NAT at the home router and routing across the Internet."

### 🗣️ 30-second answer
"The browser parses the URL and checks its caches for the IP address. If needed, DNS resolves the domain name to an IP. Then it opens a TCP connection with the three-way handshake to port 443 and does a TLS handshake to verify the certificate and encrypt the connection. It sends an HTTP GET request; the server, often behind a load balancer or CDN, sends back a response like 200 OK with the HTML. The browser parses the HTML, fetches the CSS, JavaScript and images, and renders the page."

### 🗣️ 60-second answer (memorise this one; Masai School: "practise saying it in 60 seconds")
"When I type www.google.com and press Enter, the browser first parses the URL: the scheme is HTTPS, so the port is 443, and the host is www.google.com. To get the server's IP, it checks the browser and OS caches, and if they miss, asks a DNS resolver, which finds it through the root, dot-com and Google's own name servers. The packets leave through my default gateway: ARP gives the router's MAC, and the router does NAT. The browser then opens a TCP connection with the three-way handshake, and a TLS handshake checks the server's certificate and sets up encryption. It sends an HTTP GET request with the Host header and cookies. Routers carry it across the Internet, maybe to a nearby CDN edge; at the site, a load balancer passes it to an app server, which may query a database. The response comes back, say 200 OK with the HTML. The browser builds the DOM and CSSOM, fetches the CSS, JavaScript and images over the same connection, and lays out and paints the page."

### 🗣️ 2-minute answer (add one fact per step)
1. **Parse:** URL, not a search; no scheme → browsers try HTTPS; HSTS list can force HTTPS before anything is sent.
2. **Caches + DNS:** browser → OS + hosts file → resolver over UDP 53 → root → `.com` TLD → authoritative; cached for the TTL.
3. **Next hop:** not my subnet → default gateway; ARP for its MAC; frame has the router's MAC but the server's IP; NAT at home; routers forward by routing table.
4. **TCP + TLS:** SYN, SYN-ACK, ACK (1 RTT); TLS 1.3 Client Hello with server name and key share; certificate checked (CA, name, date); 1 more RTT; HTTP/3 does both in one QUIC handshake.
5. **Request:** `GET / HTTP/1.1`, `Host`, `User-Agent`, `Accept`, cookies.
6. **Server side:** CDN edge from cache, or load balancer → healthy app server → cache / database → HTML.
7. **Response:** status line (200, or 301 / 404 / 500), `Content-Type`, `Set-Cookie`, `Cache-Control`, the HTML.
8. **Render + reuse:** DOM, CSSOM, JS (a script without async/defer blocks parsing), render tree, layout, paint, composite; extra files over keep-alive or HTTP/2; idle connection closed with FIN/ACK.

### 🔍 "Go deeper on X"
| If they say "go deeper on…" | Add this | Lesson |
|---|---|---|
| DNS | Recursive vs iterative, root/TLD/authoritative, A/AAAA/CNAME, TTL, UDP 53 (TCP for big answers) | 29 |
| ARP / NAT / routing | Subnet check, ARP request/reply, MAC per hop vs IP end to end, NAT table, longest prefix match | 13, 14, 22 |
| TCP | Seq/ack numbers, why three steps, reliability, close and TIME-WAIT | 26 |
| TLS / HTTPS | Hellos, certificate chain and CAs, asymmetric then symmetric keys, TLS 1.3 = 1 RTT | 32, 37 |
| HTTP | Methods, status codes, headers, HTTP/1.1 vs 2 vs 3 | 31 |
| Cookies / login | Set-Cookie / Cookie, session ID, Secure / HttpOnly / SameSite, tokens | 33 |
| Server side | CDN hit/miss, load balancer + health checks, reverse proxy, 3-tier | 41, 3 |
| Rendering | DOM, CSSOM, render-blocking CSS/JS, async/defer, layout, paint | 3.7 (MDN) |
| Performance | Count round trips, caching, keep-alive, HTTP/2/3, CDN, DevTools waterfall | 40 |
| Security | HSTS, certificate warnings, DNS spoofing, MITM, what the ISP can see | 39 |

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What happens when you type a URL (www.google.com) and press Enter?** (9 pages: PrepInsta TCS Q6, heynatively TCS, freshershunt Accenture, underratedcoder Q17, Masai Q21, GeeksforGeeks Q46, Hyring Q23, AlgoMaster Q1, Bosscoder Q6 + Q31) → the 12 steps; say the 60-second version.
2. **In what order do DNS, TCP, TLS, request and response happen?** (heynatively TCS answer, freshershunt Accenture, GATE CSE 2014 and 2024) → DNS → TCP → TLS → request → response → render; each needs the previous one.
3. **What happens during the DNS lookup?** (Tecmint Q3, Hyring Q22, Masai Q22) → caches → resolver (UDP 53) → root → TLD → authoritative → IP; cached for TTL.
4. **What does the TLS handshake achieve?** (Masai Q28, Hyring Q34, underratedcoder Q24, GeeksforGeeks Q47) → authenticate the server (certificate), agree keys, encrypt everything after; TLS 1.3 = 1 RTT.
5. **Diagnose "website won't load" / "tiny HTML but slow page"** (Hyring Q50, underratedcoder Q17 follow-up) → find the first failing step; DevTools Timing waterfall.
6. **Where do the CDN, load balancer and cookies fit?** (Hyring Q35, Q40; underratedcoder Q26; Cognizant GenC Q6; Unstop Q23).
7. **How do you make it faster?** (Hyring Q46) → caching, connection reuse, HTTP/2/3, TLS 1.3, CDN, fewer files, async/defer.

### 🔁 Follow-up questions
- **IP already cached?** No DNS packet at all.
- **Why not ARP for Google's server?** ARP works only on the LAN → ARP for the gateway.
- **TLS before TCP?** No: TCP first, TLS on top; only QUIC combines them.
- **Typed http://?** HSTS list → https before sending; otherwise Chrome tries HTTPS first; many sites also 301 to https.
- **Why the Host header?** One IP hosts many sites; required in HTTP/1.1; `:authority` in HTTP/2/3.
- **Round trips before the page starts?** IP cached: TCP 1 + TLS 1.3 1 + request 1 = 3 (TLS 1.2: 4; HTTP/3: 2).
- **Can the ISP see your search on HTTPS?** It sees the server IP and usually the host name (DNS, server name in the Client Hello), not the path, query, headers, cookies or content.
- **301 vs 304?** 301 = go to the new URL (repeat the journey); 304 = your cached copy is still good.

### ⚠️ Common mistakes
- Forgetting **DNS** (and the caches) comes first.
- Putting **TLS before TCP**, or forgetting TLS for HTTPS.
- Saying the laptop **ARPs for the web server** (it ARPs for the **gateway**).
- Saying **routers change the IP** (they change the MAC; only NAT rewrites addresses).
- Mixing up the **DNS cache** and the **HTTP cache**.
- Stopping at "the server sends the page": forgetting the **status code**, the extra requests and **rendering**.
- Saying every image needs a **new TCP connection** (keep-alive, HTTP/2).
- Saying the **#fragment** is sent, or that HTTPS hides the server's **IP**.
- Drowning in detail (keyboard interrupts, GPU) in a fresher interview: give the 60-second version, go deeper only where asked.

---

## 8. GATE / Govt exam corner 🎯
- **GATE CSE 2014 Set 1** (Testbook): (1) browser requests the page using HTTP, (2) TCP connection, (3) server sends the page using HTTP, (4) DNS resolution → order **4, 2, 1, 3**.
- **GATE CSE 2024 Set 1** (ExamSide): caches empty, one TCP connection; (i) GET index, (ii) DNS request, (iii) GET image, (iv) TCP SYN → **(ii), (iv), (i), (iii)**.
- **UGC NET Dec 2019** (Testbook): URL parts in order → **protocol, domain name of the host, path/file**. **UPSC ESE 2019**: protocol + DNS name of the host + file name are identified through the **URL**.
- **Full forms:** URL = Uniform Resource Locator; DNS = Domain Name System; HTTP(S) = HyperText Transfer Protocol (Secure); TLS = Transport Layer Security; HSTS = HTTP Strict Transport Security; CDN = Content Delivery Network; TTL = Time To Live.
- **Ports:** HTTP 80, HTTPS 443 (TCP; HTTP/3 on UDP, usually 443), DNS 53 (UDP; TCP for big answers).
- **Layers:** HTTP, DNS = application; TCP, UDP = transport; IP forwarding = network; ARP + frames = data link.
- **Timing numericals** (textbook model, transmission time ignored): small page = Σ DNS RTTs + 1 RTT (TCP) + [TLS RTTs] + 1 RTT (request). Extra objects: non-persistent = 2 RTT each; persistent without pipelining = 1 RTT each; with pipelining ≈ 1 RTT for all.
  - Example: DNS RTTs 20 + 30 + 50 ms, server RTT 40 ms → **180 ms** (TLS 1.3: **220 ms**). + 8 small images: non-persistent serial 180 + 8 × 80 = **820 ms**; persistent 180 + 8 × 40 = **500 ms**; pipelined 180 + 40 = **220 ms**.
- A URL's host *can* be an IP address (MDN: rare). A Delhi Police MCQ (Testbook) marks "IP address" as "not a part of URL": read it as "a normal URL has protocol, domain name and path".

---

## 9. Watch it visually
- **[MDN: Populating the page: how browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work)**: the browser side of the journey with diagrams (DNS, TCP, TLS, DOM, CSSOM, render tree, layout, paint). Section 3.7 is based on it.
- **[GitHub: alex/what-happens-when](https://github.com/alex/what-happens-when)**: the famous community answer to "the age-old interview question", from the key press to the GPU. Far deeper than needed; read "Check HSTS list", "DNS lookup", "ARP process", "TLS handshake".
- **[ByteByteGo guide: What happens when you type a URL into your browser?](https://bytebytego.com/guides/what-happens-when-you-type-a-url-into-your-browser/)**: a one-page diagram of the main steps; good for last-minute revision.
- **[Chrome DevTools: timing breakdown phases explained](https://developer.chrome.com/docs/devtools/network/reference#timing-explanation)**: what each phase of the Network → Timing tab means; open it next to a real page load.
- **[MDN: What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)**: the parts of a URL with colour-coded examples.
- **[Kurose & Ross interactive: DNS and HTTP delay](https://gaia.cs.umass.edu/kurose_ross/interactive/DNS_HTTP_delay.php)**: auto-generated timing exercises like section 8. Found by search; the site often times out.
- **[YouTube search: "what happens when you type a URL in the browser and press enter"](https://www.youtube.com/results?search_query=what+happens+when+you+type+a+URL+in+the+browser+and+press+enter)**: ⚠️ search link, no specific video verified.

---

## 10. Quick revision
1. **Order:** parse URL (+ HSTS) → caches → **DNS** → gateway / ARP / NAT → **TCP** → **TLS** → **HTTP request** → routing / CDN → load balancer → app server → DB → **HTTP response** → **render** → reuse / close.
2. **URL:** scheme (https → 443), host (→ DNS), port, path, query, fragment (never sent). HSTS forces HTTPS before anything is sent.
3. **DNS:** browser cache → OS cache / hosts file → resolver (UDP 53) → root → TLD → authoritative; cached for the TTL. DNS cache ≠ HTTP cache.
4. **Network:** remote IP → default gateway; ARP for the gateway's MAC; MAC changes per hop, IP stays; NAT at home. **Handshakes:** TCP 1 RTT + TLS 1.3 1 RTT; QUIC both in 1.
5. **Response + render:** 2xx / 3xx / 4xx / 5xx; DOM + CSSOM → render tree → layout → paint; extra files reuse the connection (keep-alive, HTTP/2).

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
