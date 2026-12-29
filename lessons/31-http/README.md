<!-- Folder: Lesson 31 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. HTTP: the client sends a request, the server sends back a response (stateless) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#what) |
| 2. Inside a request and a response: start line, headers, empty line, body | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#message) |
| 3. The methods: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS on one resource | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#methods) |
| 4. The same request sent twice: safe, idempotent, or neither? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#idempotent) |
| 5. Status codes: the five classes, and 401 vs 403 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#status) |
| 6. A gateway in the middle: 502 vs 504 (and 503) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#gateway) |
| 7. HTTP/1.0, 1.1, 2 and 3: same meaning, different delivery | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#versions) |
| 📋 **Question bank: 65 questions** (interview, scenarios, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 31: HTTP: Methods, Status Codes, Headers (and HTTP versions) 🔴 MUST LEARN

## 0. In one line
**HTTP** (HyperText Transfer Protocol) is the web's **request-response** protocol at the application layer. A client sends a **request** (a **method** like GET or POST, a path, **headers**, maybe a body) and the server sends back a **response** (a **status code** like 200 or 404, headers, usually a body). It runs over TCP (port 80; HTTPS uses 443), and it is **stateless**: every request stands on its own.

> Recap: Lesson 3 introduced the client-server model. Lesson 5 showed a first HTTP exchange ("GET /index.html" → "200 OK") and the port table (HTTP 80, HTTPS 443). Lesson 15 showed how a browser connects to port 80 or 443. Lesson 26 showed the TCP connection HTTP rides on, and Lesson 27 showed QUIC, which carries HTTP/3. This lesson opens HTTP itself and starts **Module 6 · Application Layer & Web**. Next: HTTPS (Lesson 32), cookies and sessions (Lesson 33), REST APIs (Lesson 35).

> 📌 **Asked as (pages we opened, Dec 2026):**
> - **Capgemini:** "How does HTTP work? What is HTTPS?" (placementpreparation.io, Technical Round, Computer Networks sample question 3)
> - **TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture:** underratedcoder lists "HTTP vs HTTPS" as an interview focus for these "mass service recruiters", and "HTTP/2 vs HTTP/3/QUIC" for product companies (Amazon, Microsoft, Flipkart and others).
> - **CN lists:** "What is HTTP, and what port does it use?" (SoftwareTestingHelp Q9) · "Explain what is HTTP and which port does it use?" (Edureka Q18) · "What is HTTP and HTTPS?" (GUVI Q12, Unstop Q32) · "Which HTTP methods and status codes should I know?" and "What are HTTP/1.1, HTTP/2 and HTTP/3?" (Masai School Q25, Q26) · "Compare HTTP/1.1, HTTP/2, and HTTP/3" (GeeksforGeeks Q48) · "What is HTTP/2 and HTTP/3 at a high level?" (underratedcoder Q21).
> - **Web and API lists:** Indeed (methods, error codes, 502, session state), Final Round AI (GET vs POST, idempotency), DataCamp and placementpreparation.io REST for freshers (PUT vs PATCH, 401 vs 403), roadmap.sh, PapersAdda, tpointtech, Javarevisited.
>
> These are third-party prep sites, not the companies themselves. **HTTP vs HTTPS** is the most asked HTTP question on fresher CN lists; it gets a short answer here and its own lesson (32).

> 🧭 **Honest importance note:** in service-company CN rounds, HTTP mostly appears as "What is HTTP, which port?" and "HTTP vs HTTPS". **Methods, status codes and idempotency** come up in web, backend and API interviews and when you explain your project. IBPS SO (IT) lists "HTTP & HTTPS" in its Mains CN syllabus (Oliveboard). GATE asks about stateless protocols and persistent vs non-persistent connections.

---

## 1. What is it? 🔴

- **HTTP = HyperText Transfer Protocol.** **Hypertext** = text with links (HTML pages). Today HTTP carries anything: HTML, images, CSS, JavaScript, JSON, video chunks.
- An **application layer** protocol (layer 7 in OSI). RFC 9110: *"a stateless application-level protocol"*.
- **Request-response, client-server:** the **client** (browser, app, `curl`) always starts with a **request**; the **server** answers each request with a **response**. The server never sends a page nobody asked for.
- **Runs over TCP** (HTTP/1.1, HTTP/2); **HTTP/3** runs over QUIC over UDP (Lesson 27).
- **Default ports:** `http://` → TCP **80** (RFC 9110: "the reserved port for WWW services"); `https://` → TCP **443**. HTTPS = HTTP inside an encrypted TLS connection (Lesson 32).
- Not the same: **HTML** = the page language · **URL** = the address · **HTTP** = the protocol that carries them · **WWW** = the whole web of linked pages.

## 2. Why do we need it? 🔴

Browser and server software come from different companies and run on different systems. To ask for a page and get it back, both need one shared set of rules: how to ask, how to answer, how to say "not found" or "error". For the web, that is HTTP. Every web page and almost every mobile-app API call (food delivery, banking, UPI apps) is an HTTP request.

## 3. How does it work?

### 3.1 Request → response 🔴

```
 You open  http://example.com/index.html
   1. DNS turns example.com into an IP address ............ Lesson 29
   2. The browser opens a TCP connection to port 80 ........ Lesson 26
   3. Browser → server:  GET /index.html HTTP/1.1  (+ headers)          ← REQUEST
   4. Server → browser:  HTTP/1.1 200 OK  (+ headers + the HTML)        ← RESPONSE
   5. The HTML needs a logo, CSS, scripts → more requests, often on the same connection
   6. The browser draws the page                 (full end-to-end walk: Lesson 36)
```

**URL parts HTTP uses 🟡:**
```
   http://example.com:8080/search?q=tcp
   scheme  host       port  path  query      (no port → 80 for http, 443 for https)
   → request line:  GET /search?q=tcp HTTP/1.1     → header:  Host: example.com:8080
```

### 3.2 "Stateless": what it means 🔴

- **Stateless** = the server does **not need to remember** earlier requests to understand this one. RFC 9110: *"each request message's semantics can be understood in isolation"*. MDN: *"there is no link between two requests being successively carried out on the same connection."*
- **Why?** Simple servers; **any** server can answer **any** request → easy load balancing (RFC 9110: systems "depend on HTTP's stateless design in order to … dynamically load balance requests across multiple servers").
- **Apps still remember you:** the server sets a **cookie** (`Set-Cookie`) or gives a **token**; the client sends it with **every** request (`Cookie` / `Authorization`). MDN: *"HTTP is stateless, but not sessionless"*. Details: Lesson 33.

```
 POST /login (phone + OTP)        → 200 OK, Set-Cookie: session=abc123
 GET /cart   Cookie: session=abc123 → the cookie in THIS request says who you are → 200 OK + your cart
```

> ⚠️ **Stateless ≠ connectionless.** Edureka and Indeed call HTTP "connectionless": that describes HTTP/1.0, which closed the connection after each response. Since HTTP/1.1 the TCP connection stays open by default (keep-alive), and HTTP is still stateless.

### 3.3 Inside a request and a response 🔴

RFC 9112: every message = **start line** → **header lines** → **empty line** → optional **body**.

| Part | Request | Response |
|---|---|---|
| Start line | **Request line**: method, path, version · `GET /index.html HTTP/1.1` | **Status line**: version, code, reason · `HTTP/1.1 200 OK` |
| Headers | `Host`, `User-Agent`, `Accept`, `Authorization`, `Cookie` | `Content-Type`, `Content-Length`, `Cache-Control`, `Set-Cookie`, `Location` |
| Empty line | ends the headers | ends the headers |
| Body (optional) | form data, JSON, a file; usually empty for GET | the page, image or JSON; empty for HEAD, 204, 304 |

**Real exchange** (29 Dec 2026, `curl -v --http1.1 http://example.com/`; `>` sent, `<` received; connection lines with this computer's address, three Cloudflare headers and the body trimmed):
```
> GET / HTTP/1.1
> Host: example.com
> User-Agent: curl/8.19.0
> Accept: */*
>
< HTTP/1.1 200 OK
< Date: Tue, 29 Dec 2026 05:38:39 GMT
< Content-Type: text/html; charset=utf-8
< Transfer-Encoding: chunked
< Connection: keep-alive
< Server: cloudflare
< Last-Modified: Thu, 24 Dec 2026 19:13:32 GMT
< Allow: GET, HEAD
< Age: 9694
< alt-svc: h3=":443"; ma=86400
<
* Connection #0 to host example.com:80 left intact
```

**A POST with a body** (adapted from MDN "Sending form data"):
```
POST / HTTP/1.1
Host: example.com
Content-Type: application/x-www-form-urlencoded
Content-Length: 13

say=Hi&to=Mom
```
🟢 HTTP/2 and HTTP/3 carry the same parts as **binary frames**; the request line becomes pseudo-headers `:method`, `:path`, `:authority` (replaces Host).

### 3.4 The methods 🔴

| Method | What it asks (RFC 9110 / RFC 5789) | Body? | Typical success | Example |
|---|---|---|---|---|
| **GET** | "Transfer a current representation of the target resource": **read** | No | 200 + data | Open a page |
| **POST** | "Perform resource-specific processing on the request content": submit, usually **create** | Yes | **201 Created** + Location, or 200 | Sign up, order, upload, login |
| **PUT** | "Replace all current representations … with the request content": **replace** | Yes (full) | 200/204 (201 if created) | Save whole profile |
| **PATCH** | "Apply partial modifications to a resource": **update part** | Yes (changes) | 200/204 | Change only the phone |
| **DELETE** | "Remove all current representations of the target resource" | Usually no | 204 (or 200) | Remove cart item |
| **HEAD** | "Same as GET, but do not transfer the response content" | No | 200, no body | Does it exist / changed? |
| **OPTIONS** | "Describe the communication options for the target resource" | No | 200/204 + `Allow` | Allowed methods; CORS preflight |
| CONNECT 🟢 | "Establish a tunnel to the server …" | | | Tunnel HTTPS through a proxy |
| TRACE 🟢 | "Perform a message loop-back test …" | | | Debugging only |

- **CRUD:** Create = POST · Read = GET · Update = PUT / PATCH · Delete = DELETE (REST: Lesson 35).
- RFC 9110: *"All general-purpose servers MUST support the methods GET and HEAD. All other methods are OPTIONAL."* Unsupported method → **405**.
- Seen for real: example.com replied `Allow: GET, HEAD`, and a POST to it got `HTTP/1.1 405 Method Not Allowed`.
- 9 standard methods (8 in RFC 9110 + PATCH, RFC 5789). Method names are case-sensitive, uppercase by convention.

### 3.5 Safe and idempotent 🔴

- **Safe** = read-only, no change requested: **GET, HEAD, OPTIONS, TRACE**.
- **Idempotent** = many identical requests have the **same effect** as one (RFC 9110): **PUT, DELETE** + all safe methods.
- **POST**: neither. **PATCH**: not idempotent by definition (RFC 5789: "neither safe nor idempotent"; "can be issued in such a way as to be idempotent").
- Same **effect**, not same **reply**: 2nd DELETE may give 404, the resource is still gone.

| Method | Safe | Idempotent | Cacheable |
|---|---|---|---|
| GET | ✅ | ✅ | ✅ |
| HEAD | ✅ | ✅ | ✅ |
| OPTIONS | ✅ | ✅ | ❌ |
| TRACE | ✅ | ✅ | ❌ |
| PUT | ❌ | ✅ | ❌ |
| DELETE | ❌ | ✅ | ❌ |
| POST | ❌ | ❌ | only with explicit freshness info |
| PATCH | ❌ | ❌ (not guaranteed) | only with explicit freshness info |

**Why it matters:** idempotent requests "can be repeated automatically" after a connection failure; "a proxy MUST NOT automatically retry non-idempotent requests" (RFC 9110). A retried POST payment can charge twice → APIs use a unique **idempotency key** per order (often an `Idempotency-Key` header). Crawlers and prefetchers follow GET links, so a GET must never delete (RFC 9110's `page?do=delete` example).

```
 POST /orders  ×2 (reply lost, app retries)  → 2 orders, charged twice   ✖ not idempotent
 PUT /users/42 ×2 (same full record)         → same record              ✔ idempotent
 DELETE /orders/7 ×2                         → 204 then 404, still gone ✔ idempotent
```

### 3.6 Status codes 🔴

3 digits, 100–599. RFC 9110: *"The first digit of the status code defines the class of response."*

| Class | Meaning (RFC 9110) | Whose "fault"? |
|---|---|---|
| **1xx** Informational | "received, continuing process" | interim reply |
| **2xx** Successful | "successfully received, understood, and accepted" | all good |
| **3xx** Redirection | "further action needs to be taken" | go elsewhere / use cache |
| **4xx** Client Error | "bad syntax or cannot be fulfilled" | the **client** |
| **5xx** Server Error | "failed to fulfill an apparently valid request" | the **server** |

| Code | Name | Meaning | Typical case |
|---|---|---|---|
| 200 | OK | success, body has the result | GET returned data |
| 201 | Created | new resource; URL in `Location` | POST /users |
| 204 | No Content | success, nothing to send | DELETE done |
| 301 | Moved Permanently | new permanent URL in `Location` | `http://google.com/` → `http://www.google.com/` (our test) |
| 302 | Found | temporarily elsewhere | redirect after login |
| 304 | Not Modified | your cached copy is valid, no body | conditional GET (our test got one) |
| 400 | Bad Request | malformed request | broken JSON; no Host header |
| 401 | Unauthorized | **not authenticated**; must send `WWW-Authenticate` | no / expired token |
| 403 | Forbidden | understood but **refused** | non-admin does admin action |
| 404 | Not Found | nothing at this URL | typo, deleted item |
| 405 | Method Not Allowed | method not supported here (`Allow` lists the allowed ones) | POST to a GET-only page |
| 409 | Conflict | conflicts with current state | conflicting edits |
| 429 | Too Many Requests | rate limited; maybe `Retry-After` (RFC 6585) | too many OTPs |
| 500 | Internal Server Error | unexpected condition | bug / exception |
| 502 | Bad Gateway | gateway got an **invalid** response from upstream | app crashed |
| 503 | Service Unavailable | overloaded / maintenance; maybe `Retry-After` | sale-day spike |
| 504 | Gateway Timeout | gateway got **no timely** response from upstream | slow DB query |

🟢 100 Continue, 101 Switching Protocols (WebSocket upgrade, Lesson 35), 307/308 (keep the method; a 302 may turn POST into GET), 422, 408. Unknown code → treat as x00 of its class (RFC 9110: 471 → 400).

**401 vs 403 🔴:** 401 = **not authenticated** ("who are you?"; MDN: "semantically this response means 'unauthenticated'"), log in and retry, comes with `WWW-Authenticate`. 403 = **not allowed** ("I understood, but no"); MDN: "authenticating or re-authenticating makes no difference". The official name of 401 is "Unauthorized"; DataCamp's answer calls 403 "unauthorized", so say it the clear way. A server may send 404 instead of 403 to hide that something exists.

**Other pairs:** 301 permanent (cacheable by default) vs 302 temporary · 200 data / 201 created / 204 no body · 400 client vs 500 server · 404 no such URL vs 405 wrong method.

### 3.7 502 vs 503 vs 504 🟡

A **gateway** (reverse proxy like nginx, or a load balancer, Lesson 41) sits in front of app servers.

| Code | RFC 9110 | Remember | Causes |
|---|---|---|---|
| **502** Bad Gateway | "received an invalid response from an inbound server" | **bad answer** | app crashed / restarted / wrong address or port |
| **504** Gateway Timeout | "did not receive a timely response from an upstream server" | **no answer in time** | slow DB query, overloaded app |
| **503** Service Unavailable | "temporary overload or scheduled maintenance" | **busy, try later** | spike, maintenance; `Retry-After` |

```
 Browser ──► Gateway ──► App server
             ◄── 502  ◄── ✖ crashed / invalid reply
             ◄── 504  ◄── ⏳ too slow (gateway stops waiting)
             ◄── 503  ◄── 🚧 overloaded / maintenance
```

### 3.8 Common headers 🔴

Names are **case-insensitive** (RFC 9110).

| Header | In | What it does |
|---|---|---|
| **Host** | Req | Which site; **required in HTTP/1.1** (400 if missing); many sites on one IP |
| **User-Agent** | Req | Which browser / tool |
| **Accept** | Req | Preferred response formats (content negotiation) |
| **Content-Type** | Both | Media type of the body: `text/html`, `application/json`, `multipart/form-data` |
| **Content-Length** | Both | Body size in bytes |
| **Authorization** | Req | Credentials, e.g. `Bearer <token>` (after a 401) |
| **Cache-Control** | Both | `max-age=3600` fresh 1 h · `no-cache` store but re-check · `no-store` never store (Lesson 41) |
| **Set-Cookie / Cookie** | Resp / Req | Store a value / send it back: sessions (Lesson 33) |
| **Location** | Resp | Redirect target (3xx) or new resource (201) |
| Connection 🟡 | Both | `keep-alive` / `close` (HTTP/1.x) |

Also: Date, Server, Allow, Last-Modified, ETag, Retry-After, Alt-Svc.

### 3.9 HTTP versions 🟡

Methods, status codes and headers mean the **same** in every version (RFC 9110: semantics "shared by all versions"); only the delivery changes.

| | HTTP/1.0 | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|---|
| Standard | RFC 1945 (May 1996) | RFC 2068 (Jan 1997), RFC 2616; now RFC 9112 (2022) | RFC 7540 (May 2015); now RFC 9113 (2022) | RFC 9114 (June 2022) |
| Format | Text | Text | **Binary frames** | Binary frames |
| Connections | **New TCP connection per request** by default (RFC 1945) | **Persistent by default** (keep-alive) | **Multiplexed streams** on one TCP connection | Multiplexed streams on **QUIC** |
| Key additions | Headers, status line | Host required, pipelining, chunked | Header compression (HPACK), priorities, optional server push | TLS 1.3 built in, faster setup, QPACK |
| Transport | TCP | TCP | TCP (mostly with TLS) | **QUIC over UDP** |
| Head-of-line blocking | slow response blocks the rest → browsers open several connections (MDN: commonly 6) | same | solved between messages, but **a lost TCP packet stalls every stream** (RFC 9113) | a loss stalls **only its own stream** |

- **Head-of-line blocking** = the first item in a queue holds up everything behind it.
- **Pipelining** (1.1): send many requests without waiting; responses must come back **in order**; "not activated by default in modern browsers" (MDN). Replaced by HTTP/2 multiplexing.
- **Finding HTTP/3:** example.com sent `alt-svc: h3=":443"; ma=86400` = "HTTP/3 on UDP 443; remember for 86,400 s" (RFC 9114, RFC 7838).
- 🟢 HTTP/0.9 (developed 1989–1991, MDN) = one-line GET, no headers, no status codes. ByteByteGo gives 2019 for HTTP/3; the official standard is June 2022.

**Persistent vs non-persistent (GATE view) 🎯** (small objects, transmission ignored):
```
 Non-persistent             : 2 RTT per object (1 TCP setup + 1 request/response)
 Persistent, no pipelining  : 2 RTT for the HTML + 1 RTT per object
 Persistent, with pipelining: 2 RTT for the HTML + ~1 RTT for all objects
```

## 4. Real-world example: one food order

| You do | Request (illustrative) | Reply |
|---|---|---|
| See restaurants | `GET /restaurants?city=pune` | 200 + JSON |
| Log in with OTP | `POST /login` {phone, otp} | 200 + token / Set-Cookie |
| Ask OTP 10× in a minute | `POST /otp` | 429 + Retry-After |
| Add dosa | `POST /cart/items` | 201 + Location |
| Quantity 2 | `PATCH /cart/items/7` | 200 |
| Remove | `DELETE /cart/items/7` | 204 |
| Old token | `GET /cart` | 401 → refresh / log in |
| Order, network drops, retry | `POST /orders` + Idempotency-Key | 201 once, no duplicate |
| Dinner rush | any | 503 or 504 |

## 5. Practical relevance (for a software engineer)

- **F12 → Network** (Chrome/Edge): every request with method, status, headers and timing; add the **Protocol** column (right-click a column header) to see `h2` / `h3` (Chrome DevTools docs).
- `curl -v URL` prints the raw request and response; `curl -I URL` sends HEAD. Postman sends any method with any headers.
- **Debugging rule:** 4xx → fix the request (URL, method, body, token, permission, rate); 5xx → check the server, its logs, the upstream behind the gateway.
- Choose methods correctly in your own APIs (GET never changes data; POST for create; PUT/PATCH for update; DELETE), return honest status codes (201, 204, 400, 401, 403, 404, 409, 429), and make payment endpoints safe to retry with idempotency keys.

## 6. Important differences

### 6.1 GET vs POST 🔴

| Point | GET | POST |
|---|---|---|
| Purpose | Read | Send data to process (create, login, submit) |
| Data | URL query string | Request body |
| Visible in URL, history, bookmarks, logs | Yes (MDN: never send a password with GET) | No (still readable without HTTPS) |
| Size | No limit in the standard; browsers/servers set limits (RFC 9110 recommends ≥ 8,000 octets) | Large, binary, files |
| Safe / idempotent | Both | Neither |
| Cacheable | Yes | Only with explicit freshness info |
| Reload | Repeat freely | Browser warns before re-sending |
| Examples | Search, product page | Login, payment, upload |

> ⚠️ "POST is secure" is wrong: only HTTPS encrypts. A body in GET "has no generally defined semantics" (RFC 9110): don't send one.

### 6.2 PUT vs PATCH vs POST 🔴

| | PUT | PATCH | POST |
|---|---|---|---|
| Sends | The **full** resource | Only the **changes** | Data to process / a new item |
| Target | Exact URL (`/users/42`) | Exact URL | A collection (`/users`); server picks the new URL |
| Idempotent | **Yes** | **Not guaranteed** | **No** |
| Success | 200 / 204 (201 if created) | 200 / 204 | 201 + Location |

### 6.3 401 vs 403 🔴 and 502 vs 504 🟡 (see 3.6 and 3.7)

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "HTTP, the HyperText Transfer Protocol, is the application-layer request-response protocol of the web. A client such as a browser sends a request with a method, a path and headers, and the server replies with a status code, headers and usually a body. It runs over TCP on port 80 by default, HTTPS uses 443, and it is stateless, so each request is independent."

### 🗣️ 30-second answer: "How does HTTP work?" (Capgemini's wording)
> "When I open a URL, the browser finds the server's IP with DNS and opens a TCP connection, port 80 for HTTP. It sends a request: a method like GET, the path, the version, and headers like Host and User-Agent. The server replies with a status line like 200 OK or 404 Not Found, headers like Content-Type, and the body, for example the HTML. The browser then requests the images and scripts, usually on the same connection, since HTTP/1.1 keeps it open. HTTP is stateless, so logins are kept with cookies or tokens. HTTPS is the same HTTP inside an encrypted TLS connection on port 443."

### ❓ Most asked questions (ordered by how many pages we found them on)

1. **What is HTTP? How does it work?** (10 pages: Capgemini, SoftwareTestingHelp Q9, Edureka Q18, GUVI Q12, Unstop Q32, Indeed, Final Round AI, tpointtech, PapersAdda, Javarevisited) → application-layer, request-response, client-server, over TCP; request = method + path + version + headers + body; response = status line + headers + body; stateless.
2. **What are the HTTP methods?** (9 pages) → GET read · POST create/submit · PUT replace · PATCH partial update · DELETE remove · HEAD headers only · OPTIONS allowed methods (+ CONNECT, TRACE). GET and HEAD are mandatory.
3. **What are HTTP status codes? Important ones?** (9 pages) → 5 classes by first digit; 200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 405, 409, 429, 500, 502, 503, 504.
4. **Which port does HTTP use? HTTPS?** (6 pages) → TCP 80; HTTPS 443; HTTP/3 usually UDP 443.
5. **What are HTTP headers? Examples?** (5 pages) → Name: value metadata; Host, User-Agent, Accept, Authorization, Cookie / Content-Type, Content-Length, Cache-Control, Set-Cookie, Location.
6. **Compare HTTP/1.1, HTTP/2, HTTP/3.** (5 pages) → text + keep-alive (one after another) → binary + multiplexing + header compression on TCP (TCP HOL blocking remains) → QUIC/UDP, independent streams, TLS 1.3 built in.
7. **Why is HTTP stateless?** (4 pages + GATE 2016) → each request understood alone; simple, scalable; state via cookies/tokens (Lesson 33).
8. **Idempotency; safe vs idempotent?** (4 pages) → safe = GET, HEAD, OPTIONS, TRACE; idempotent = those + PUT, DELETE; POST/PATCH not.
9. **401 vs 403?** (4 pages) → not authenticated vs not permitted.
10. **Structure of a request / response?** (4 pages) → start line, headers, empty line, body.
11. **GET vs POST?** (3 pages) → table 6.1.
12. **HEAD and OPTIONS?** (3 pages) → GET without body; allowed methods (Allow) / CORS preflight.
13. **PUT vs PATCH? PUT vs POST?** (2 + 2 pages) → table 6.2.
14. **Persistent connections / keep-alive?** (2 pages + 4 GATE papers) → one TCP connection for many requests; default since 1.1.
15. **What is 502? vs 504?** (Indeed) → invalid answer vs no answer in time from upstream.
16. **Redirects: 301 vs 302?** (Final Round AI Q25) → permanent vs temporary, Location header.

### 🔁 Follow-up questions
- **HTTP vs HTTPS?** HTTPS = HTTP inside TLS, port 443, certificate proves the server; same methods and codes (Lesson 32).
- **HTTP vs TCP?** (Indeed) TCP = reliable byte delivery (transport); HTTP = meaning of the messages (application).
- **Is HTTP connectionless?** Old HTTP/1.0 behaviour; say **stateless**.
- **Why is Host required in HTTP/1.1?** Many sites share one IP; missing Host → 400 (RFC 9112).
- **Does idempotent mean same response?** No, same effect (DELETE: 204 then 404).
- **Is POST more secure than GET?** Only keeps data out of the URL; HTTPS encrypts.
- **What does 304 save?** The body: conditional GET (If-None-Match / If-Modified-Since) → 304, use the cache.
- **Why didn't HTTP/2 fully fix head-of-line blocking?** All streams share one in-order TCP stream; HTTP/3 uses QUIC.
- **Unknown code 471?** Treat as 400 (RFC 9110).
- **Which code for wrong method / too many requests / conflict?** 405 / 429 / 409.

### ⚠️ Common mistakes
- "HTTP is connectionless" → say **stateless**.
- "401 = not allowed" → 401 = not authenticated; 403 = not allowed.
- "POST is secure" → only HTTPS encrypts.
- "PATCH is always idempotent" / "PUT duplicates on retry" → PUT is idempotent; PATCH not guaranteed.
- "Idempotent = same response" → same **effect**.
- "5xx = user's mistake" → 4xx client, 5xx server.
- "502 = 504" → invalid answer vs no answer in time.
- "HTTP/2 runs over UDP" → TCP; only HTTP/3 uses QUIC/UDP.
- "HTTP/2 changed methods/codes" → same semantics in every version.
- "GET is limited to 2048 characters by HTTP" → no limit in the standard.

## 8. GATE / Govt exam corner 🎯

- HTTP = application layer, TCP **80**; HTTPS **443**; HTTP/3 over QUIC/UDP. "Method to download a web page?" → **GET** (Testbook).
- **GATE 2016 Set 1:** stateful application-layer protocols among HTTP, FTP, TCP, POP3 → **(ii) and (iv) only** (FTP, POP3). HTTP is stateless; TCP is not application layer.
- **GATE 2014 Set 2:** HTML page + exactly one embedded image on S, no caching → **at least 2 HTTP requests, but a single TCP connection is sufficient** (B).
- **GATE 2020:** non-persistent, empty cache, text + 5 very small images → **6** TCP connections.
- **GATE 2023 Q42:** 3-level iterative DNS (3 RTT), 10 small objects → **6 RTT** persistent + pipelining (3 + 1 + 1 + 1), **9 RTT** non-persistent with 5 parallel connections (3 + 1 + 1 + 2×2). Key: C, D (GATE Overflow).
- **GATE 2026 Set 1:** HTTP 1.1 → many objects of one page over one TCP connection **if on the same server** ✅; different servers ❌; pipelining ✅; many pages from the same server over one connection ✅ (ExamSide explanation, not an official key).
- **Order:** DNS → TCP connect → HTTP request → page sent (GATE 2014 Set 1, Testbook). **GATE 2024 Set 1:** DNS request → TCP SYN → GET index page → GET image (option C).
- **RTT formulas:** non-persistent 2 RTT/object; persistent 2 + 1 per object; pipelined 2 + ~1. Add DNS if given.
- **MCQ facts:** codes 100–599, 5 classes · GET, HEAD mandatory · safe = GET, HEAD, OPTIONS, TRACE · idempotent = + PUT, DELETE · PATCH = RFC 5789 · 429 = RFC 6585 · Host mandatory in 1.1 · HTTP/2 = binary + multiplexing + HPACK.
- **Testbook:** protocols that can both use multiple TCP connections between the same client and server → **HTTP, FTP**.
- **IBPS SO (IT):** Mains CN syllabus lists "HTTP & HTTPS" (Oliveboard).

## 9. Watch it visually

| Resource | What you'll see |
|---|---|
| [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) | Diagrams of a page fetch and the proxy chain, real request/response text; "HTTP is stateless, but not sessionless". |
| [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) | Every method + the safe / idempotent / cacheable table. |
| [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) | All codes by class, a page per code. |
| [MDN: Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP) and [Connection management in HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x) | HTTP/0.9 to HTTP/3; short-lived vs persistent connections, pipelining, with timing diagrams. |
| [Cloudflare Learning: What is HTTP?](https://www.cloudflare.com/learning/ddos/glossary/hypertext-transfer-protocol-http/) | Simple explainer with pictures (found by search; blocks automated readers). |
| [ByteByteGo: HTTP/1 → HTTP/2 → HTTP/3](https://bytebytego.com/guides/http1-http2-http3/) | One visual diagram comparing the versions. |
| [Kurose & Ross interactive: DNS and HTTP delays](https://www-net.cs.umass.edu/kurose_ross/interactive/DNS_HTTP_delay.php) | Auto-generated RTT drills (GATE pattern). Found by search; the site often times out. |
| [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | Official standard; sections 9 (methods) and 15 (status codes). |
| [YouTube search: "ByteByteGo HTTP 1 vs HTTP 2 vs HTTP 3"](https://www.youtube.com/results?search_query=ByteByteGo+HTTP+1+vs+HTTP+2+vs+HTTP+3) | ~8-minute animated comparison (per a mirror listing). ⚠️ Search link. |
| [YouTube search: "HTTP methods and status codes explained"](https://www.youtube.com/results?search_query=HTTP+methods+and+status+codes+explained) | Many short explainers. ⚠️ Search link. |

## 10. Quick revision

1. **HTTP** = application-layer, request-response, client-server; over TCP port **80** (HTTPS 443); **stateless** (cookies/tokens add state, Lesson 33).
2. **Message** = start line → headers → empty line → optional body.
3. **Methods**: GET read · POST create · PUT replace · PATCH partial · DELETE remove · HEAD headers · OPTIONS allowed. **Safe**: GET, HEAD, OPTIONS, TRACE. **Idempotent**: + PUT, DELETE.
4. **Status**: 1xx info · 2xx success · 3xx redirect · 4xx client · 5xx server. 401 not authenticated · 403 not allowed · 502 bad answer · 503 busy · 504 no answer in time.
5. **Versions**: 1.0 connection per object · 1.1 keep-alive, Host · 2 binary + multiplexing + HPACK on TCP · 3 QUIC/UDP. Same meaning in all.

## 11. Practice
👉 See [practice.md](practice.md). Animated lesson and question bank (65 questions): https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/
