<!-- Folder: Lesson 41 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. One server for every user: it overloads, and if it crashes the whole site is down (vertical vs horizontal scaling) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#why) |
| 2. A load balancer: one address in front, many servers behind, health checks decide who gets traffic | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#lb) |
| 3. How the load balancer picks a server: round robin, weighted, least connections, IP hash, sticky sessions | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms) |
| 4. A cache in front of the database: miss, hit, TTL, and stale data (cache-aside) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#caching) |
| 5. A CDN: edge servers near users; the origin is asked only on a miss; DDoS absorption | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn) |
| 6. HTTP caching: Cache-Control max-age, ETag, 304 Not Modified, no-cache vs no-store | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache) |
| 7. One visit, end to end: browser cache, DNS, CDN edge, load balancer, app server, Redis, database | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#flow) |
| 📋 **Question bank: 64 questions** (interview, scenarios, MCQ, GATE-style numericals, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 41: Load Balancer, CDN and Caching 🟡 IMPORTANT

## 0. In one line
A **load balancer** spreads incoming requests across many servers and skips any server that is down; a **CDN** (content delivery network) keeps copies of a site's files on **edge servers near users**; and **caching** keeps copies of often-used data in a faster place. Together they keep big websites **fast** and **up**, even when millions of users arrive.

> Recap: Lesson 3 showed the **single point of failure** of one server, the 3-tier design and previewed "many servers behind a load balancer". Lessons 6 and 25 mentioned **layer 4 vs layer 7** load balancers. Lesson 29 showed that DNS answers are cached for their **TTL**, Lesson 31 introduced HTTP headers such as **Cache-Control**, Lesson 38 explains the **reverse proxy**, and Lesson 40 explained **latency**. This lesson is part of **Module 8 · Performance & Practical**.

> 📌 **Asked as:** "How do load balancers work, and what are their benefits in a network?" (**Cognizant GenC** page, placementpreparation.io, Networking and Protocols Q6) · "How do you ensure high availability and fault tolerance in cloud-based systems?" (**Deloitte** page, Cloud and DevOps Q12, hint: "Explain load balancing, auto-scaling, and redundancy strategies."; the **Accenture** page asks the same) · "What is load balancing?" (PrepInsta Q7, GUVI Q34) · "What is a load balancer?" (Unstop Q23, upGrad) · "Explain the concept of a load balancer in system design." (Internshala Q5) · "What are load balancers, and why are they used?" (roadmap.sh) · "What is a CDN and what is the benefit of using one?" (h5bp) · "What is a CDN and what does it cache?" (underratedcoder Q26) · "How does a Content Delivery Network work?" (upGrad) · "What is caching?" (upGrad, Coursera) · "How does caching improve system performance?" (Internshala Q6) · "Where would you place a cache in a system?" (roadmap.sh) · horizontal vs vertical scaling (Internshala Q4, roadmap.sh, upGrad, Coursera) · "Is a load balancer a reverse proxy?" (underratedcoder Q25 follow-up) · "Explain … Cache-Control … ETag" (h5bp). These are third-party prep sites, not the companies.

> 📊 **How important? (honest answer)** Load balancer was the most repeated question here (7 pages, incl. Cognizant GenC), then CDN (5), caching (4) and scaling (4). Most come from "system design for freshers" lists (Internshala, roadmap.sh, upGrad, Coursera) plus a few CN lists (GUVI, Unstop, PrepInsta, underratedcoder). The TCS, Infosys, Wipro and Capgemini pages we opened had **no** question on these topics. GATE 2027 lists only "DNS and HTTP" from the application layer, and the IBPS SO networking topics (Oliveboard) do not list load balancing, CDN or caching.

---

## 1. What is it? 🔴

| Tool | Simple definition |
|---|---|
| **Load balancer** | A device or software in front of a group of identical servers that **distributes incoming requests across them** and sends traffic **only to healthy servers**. AWS: "the single point of contact for clients". |
| **CDN** | "A geographically distributed group of servers that speeds up the delivery of web content by caching it closer to users" (Cloudflare). |
| **Cache** | A small, **fast** store that keeps **copies** of often-used data, so later requests skip the slower original source. |

Words used below:
- **Backend pool / targets** = the servers behind a load balancer.
- **Origin server** = the website's own server with the original files. **Edge server** = a CDN server in a city near users (a **PoP**, point of presence).
- **Cache hit** = found in the cache. **Cache miss** = not found, fetch from the source. **TTL** = how long a copy is valid.

---

## 2. Why do we need it? 🔴
- **Capacity:** one server has limited CPU, memory and network. On results day or a sale, pages slow down and requests time out.
- **Availability:** if the only server crashes, the whole site is down: a **single point of failure** (Lesson 3).
- **Distance:** a user in India reaching a server in the USA waits for long round trips (latency, Lesson 40).
- **Repeated work:** the same product page or exam result is read again and again from a slow database.

| Problem | Tool | Idea |
|---|---|---|
| Too much load; one server can fail | **Load balancer** + many servers | Spread requests, skip dead servers |
| Users far from the server | **CDN** | Copies of files near users |
| Same data read again and again | **Caching** | Copy in a faster place |

### Vertical vs horizontal scaling 🟡 (asked on 4 lists)

| | Vertical (scale up) | Horizontal (scale out) |
|---|---|---|
| What | **One bigger machine** (more CPU, RAM) | **More machines** running the same app |
| Azure's words | "change the capacity of a resource" | "adding or removing instances of a resource" |
| Downtime | "often requires making the system temporarily unavailable while it's being redeployed" | "Existing instances can continue serving requests while new instances start" |
| Limit | Hardware size limit | Keep adding (the database may become the limit) |
| Single point of failure | **Still one machine** | No: others keep serving |
| Needs | Nothing new | A **load balancer** and **stateless** app servers |

---

## 3. How does it work?

### 3.1 How a load balancer works 🔴

```
 Users ──► shop.example (one address) ──► LOAD BALANCER ──┬──► Server 1  ✔ healthy
                                              │           ├──► Server 2  ✖ failed check → skipped
                                   health checks every    └──► Server 3  ✔ healthy
                                   few seconds
```

1. DNS resolves the site's name to the **load balancer's** IP address (Lesson 29).
2. The client connects to the load balancer.
3. It **picks one healthy server** with its algorithm (3.2) and forwards the request.
4. The response returns through the load balancer.
5. In the background, it runs **health checks** on every server.

**Health checks 🔴**
- **Active:** send a small test request (e.g. a status page) every few seconds; no reply or an error = unhealthy.
- **Passive:** watch real traffic. NGINX: "If the response from a particular server fails with an error, nginx will mark this server as failed, and will try to avoid selecting this server for subsequent inbound requests for a while."
- Unhealthy → **out of rotation**; healthy again → back in. AWS: "When the load balancer detects an unhealthy target, it stops routing traffic to that target. It then resumes routing traffic to that target when it detects that the target is healthy again."

**Benefits 🔴** (the Cognizant GenC question)
1. **High availability / fault tolerance:** AWS: "Using a load balancer increases the availability and fault tolerance of your applications."
2. **Scalability:** add or remove servers "without disrupting the overall flow of requests" (AWS).
3. **Performance:** no server is overloaded.
4. **Easy maintenance:** update servers one at a time.
5. 🟢 **TLS offload:** the load balancer can do the HTTPS work (Lesson 32).

**Is the load balancer itself a single point of failure? 🟡** Only if there is one. Cloud load balancers run as several nodes (AWS creates "a load balancer node" in each Availability Zone you enable and recommends several). 🟢 In your own data centre, two load balancers share a **virtual IP**; the standby takes over if the active one fails (**VRRP**, RFC 9568, which replaced RFC 5798).

### 3.2 Load balancing algorithms 🔴

| Algorithm | How it picks | Good when |
|---|---|---|
| **Round robin** | Take turns 1, 2, 3, 1, 2, 3… NGINX: "When the load balancing method is not specifically configured, it defaults to round-robin." | Similar servers and requests |
| **Weighted round robin** | Turns in proportion to weight. NGINX: weights 3, 1, 1 → of every 5 requests, 3 to srv1, 1 each to srv2 and srv3 | Servers of different size |
| **Least connections** | NGINX: "next request is assigned to the server with the least number of active connections" | Requests of very different length |
| **IP hash** | Hash of the client IP picks the server; NGINX: the same client goes to the same server "except when this server is unavailable" | Same user must reach the same server |
| Least response time 🟢 | "Chooses the server with the lowest response time" (GeeksforGeeks) | Server speed varies |

- **Static vs dynamic 🟡:** static = fixed rule, ignores current load (Cloudflare calls round robin static; weighted round robin and IP hash are usually put here too). Dynamic = looks at the servers' current state (Cloudflare lists least connection, weighted least connection, resource-based, geolocation-based). Sources group a few slightly differently.
- AWS Application Load Balancer: round robin by default, "least outstanding requests" optional. AWS Network Load Balancer: flow hash, one TCP connection stays on one target "for the life of the connection".
- Round robin balances the **number** of requests, not the **work**.

**Sticky sessions 🟡**
- The load balancer keeps one user on the **same server** for the session. AWS: it binds "a user's session to a specific target… useful for servers that maintain state information" (cookie `AWSALB`); NGINX can use `ip_hash`.
- Needed when the session (login, cart) lives in **one server's memory**.
- Downside: that server dies → sessions lost; load can become uneven.
- Better: **stateless** servers + sessions in a shared store (Redis, database). Azure: "Design services to be stateless where possible." (Sessions and cookies: Lesson 33.)

🟢 **DNS-based load balancing:** DNS can rotate the IPs it returns for a name (Cloudflare Learning). AWS uses DNS to spread clients over its load balancer nodes.

### 3.3 Layer 4 vs layer 7, and real load balancers 🟡

| | Layer 4 (transport) | Layer 7 (application) |
|---|---|---|
| Looks at | IP, port, TCP/UDP | HTTP: path, host, headers, cookies |
| Can do | Fast forwarding of any TCP/UDP app | Route `/images` vs `/payments`, cookie stickiness, HTTPS termination |
| AWS | **Network Load Balancer**: "functions at the fourth layer of the Open Systems Interconnection (OSI) model. It can handle millions of requests per second." | **Application Load Balancer**: "functions at the application layer, the seventh layer of the Open Systems Interconnection (OSI) model" |

- **Software:** NGINX ("a very efficient HTTP load balancer"), HAProxy ("The Reliable, High Performance TCP/HTTP Load Balancer").
- **Cloud:** AWS Elastic Load Balancing (Application, Network, Gateway, and the older Classic Load Balancer).
- 🟢 **Hardware:** appliances such as F5 BIG-IP (GeeksforGeeks' example).

```
upstream myapp1 {               # the backend pool (NGINX documentation example)
    server srv1.example.com weight=3;   # 3 of every 5 requests
    server srv2.example.com;
    server srv3.example.com;
    # least_conn;  or  ip_hash;   ← switch the algorithm
}
server {
    listen 80;
    location / { proxy_pass http://myapp1; }
}
```

**Is a load balancer a reverse proxy? 🟡** underratedcoder: "Yes, when it accepts the client connection and forwards it to a healthy instance." An HTTP load balancer is a reverse proxy that spreads requests over many servers (reverse vs forward proxy: Lesson 38).

🟢 Behind a load balancer the app sees the load balancer's IP; AWS Application Load Balancers add `X-Forwarded-For` with the real client IP.

### 3.4 Caching: hit, miss, TTL 🔴

- **Hit ratio** = hits ÷ (hits + misses). Cloudflare: 39 hits, 2 misses → 39/41 ≈ **95.1%**.
- **TTL** = how long a copy is valid before refresh or re-check (like the DNS TTL, Lesson 29).
- **Eviction 🟡:** when full, remove old items. Microsoft: "Most caches adopt a least-recently-used policy" (**LRU**).
- **Cache** what is read often and changes rarely; Microsoft: "Caching works best for relatively static data or data that applications read frequently." Don't put **sensitive** data in a shared cache.

**Cache-aside pattern 🟢** (Microsoft Learn)
```
 read(key):
     value = cache.get(key)            # 1. try the cache
     if value is missing:              #    MISS
         value = db.read(key)          # 2. read the database
         cache.set(key, value, ttl=60) # 3. keep a copy
     return value                      #    (a HIT skips 2 and 3)

 update(key, newValue):
     db.write(key, newValue)           # update the database FIRST
     cache.delete(key)                 # then invalidate the cached copy
```
Microsoft: update the data store **before** removing the cached item, or an old value can be put back into the cache.

### 3.5 Where caches live 🟡

| Level | Where | Example |
|---|---|---|
| **Browser cache** | User's device, one user | MDN: "A private cache is a cache tied to a specific client — typically a browser cache." |
| **CDN cache** | Edge servers near users | Cloudflare, Akamai, CloudFront |
| **Reverse-proxy cache** | In front of the app servers | MDN lists "reverse proxies, CDNs" as caches the site owner deploys "to offload the origin server" |
| **Application cache** | In memory next to the app | **Redis**: "an open-source, in-memory data structure store that can be used as a database, cache, message broker, and streaming engine" · **Memcached**: "distributed memory object caching system" |
| **Database cache** | Inside the DB server | MySQL InnoDB **buffer pool**: "an area in main memory where InnoDB caches table and index data as it is accessed" |

- **Private vs shared 🟡:** private = one user (browser); shared = "can store responses that can be shared among users" (proxies, reverse proxies, CDNs). Mark personal responses `private`.
- **Proxy cache:** "In HTTP, ______ server is a computer that keeps copies of responses to recent requests." → **a proxy** (Testbook).
- **CDN caching vs DNS caching** (Coursera): CDN caches **content**; DNS caches **name → IP** answers.
- Same principle elsewhere: ARP cache (Lesson 13), CPU cache L1/L2/L3 (OS/COA).

### 3.6 CDN 🔴

```
 User in Pune ──► CDN edge, Mumbai ──(only on a MISS)──► Origin server (USA)
                   HIT → answered here                  sends the file once; the edge keeps a copy
```

**How a request reaches the nearest edge 🟡**
- **DNS-based:** CloudFront: "DNS routes the request to the CloudFront POP (edge location) that can best serve the request, typically the nearest CloudFront POP in terms of latency." Akamai's papers describe a DNS-based "mapping system".
- **Anycast:** many edges share **one IP address**; internet routing (BGP, Lesson 23) delivers each user to a nearby one. Unstop's answer: commonly used for DNS servers and CDNs.
- ThousandEyes: Cloudflare prefers anycast; Akamai prefers DNS-based routing.

**Hit and miss (CloudFront's flow) 🔴**
1. Request reaches the nearest edge.
2. Hit: "If the object is in the cache, CloudFront returns it to the user."
3. Miss: the edge asks the origin; "CloudFront also adds the object to the cache for the next time someone requests it."
4. The copy stays until its TTL ends or it is **purged**.

**Benefits 🔴:** lower latency (Lesson 40) · less origin load and bandwidth (Cloudflare: a CDN "cuts down on origin requests and reduces bandwidth costs") · availability ("can handle larger amounts of traffic and withstand hardware failures better than a single origin server") · DDoS help ("A properly configured CDN may also help protect websites against some common malicious attacks, such as Distributed Denial of Service (DDOS) attacks"; Lesson 39).

**Examples:** Cloudflare, Akamai, Amazon CloudFront (also Fastly 🟢). **Limits:** personal, dynamic data can't be served from a shared copy; cached files can be stale until expiry or purge. ⚠️ A CDN does **not** replace the origin.

### 3.7 HTTP caching headers 🟡 (from MDN; header basics in Lesson 31)

| Directive | Meaning |
|---|---|
| `max-age=604800` | Fresh for 604800 s (a week), then stale. Preferred over `Expires`. |
| `no-cache` | "does not prevent the storing of responses but instead prevents the reuse of responses without revalidation" = store, but check before each use |
| `no-store` | "If you don't want a response stored in any cache, use no-store." |
| `private` | Browser only, not shared caches |
| `public` 🟢 | Shared caches may store it too |
| `ETag` | Version tag; sent back as `If-None-Match` |
| `Last-Modified` / `If-Modified-Since` 🟢 | Same check by date; `If-None-Match` takes precedence |

```
 1st:   GET /index.html
        ← 200 OK   Cache-Control: max-age=3600   ETag: "33a64df5"   (full body, stored)
 later (stale):
        GET /index.html    If-None-Match: "33a64df5"
        ← 304 Not Modified                                         (no body: reuse the copy)
 (changed? → 200 OK with the new body and a new ETag)              adapted from MDN
```

MDN: "The server will return 304 Not Modified if the value of the ETag header it determines for the requested resource is the same as the If-None-Match value in the request." 🟢 Without Cache-Control, browsers may still cache (heuristic caching), so "basically all responses should explicitly specify a Cache-Control header."

### 3.8 Stale data and invalidation 🟡

Example: the price changes in the database from ₹499 to ₹449, but the cache still holds ₹499 → users see the **old price** until the copy expires. That copy is **stale**.

| Way | How | Trade-off |
|---|---|---|
| **TTL / expiry** | Copies expire after a set time | Stale for up to one TTL |
| **Invalidate on write** | Delete the cached key when the DB changes | Every write path must do it |
| **Versioned file names** | `bundle.v123.js` + `Cache-Control: public, max-age=31536000, immutable` (MDN) | HTML can't be renamed: use `no-cache` + ETag |
| **CDN purge** | Delete via dashboard or API | MDN: "no way to delete responses on an intermediate server that have been stored with a long max-age" if you don't control it |

- AWS gives its load balancers' DNS names a **TTL of 60 seconds**, so that "the IP addresses can be remapped quickly in response to changing traffic" (Lesson 29).
- 🟢 **Cache stampede** (roadmap.sh): many requests hit an expired popular key at once and overload the database.

### 3.9 Putting it together 🔴

```
 You open shop.example
   ├─1─ Browser cache: fresh logo, CSS, JS?  → used at once, no request
   ├─2─ DNS (cached for its TTL) → address of a nearby CDN edge          (Lesson 29)
   ├─3─ CDN edge: static file? HIT → answer from the edge; MISS → origin once, keep a copy
   ├─4─ Dynamic request (cart, prices) → origin's LOAD BALANCER → a healthy app server
   ├─5─ App server → Redis: HIT → memory; MISS → database → save in Redis with a TTL
   └─6─ Response travels back to the browser
```
This extends the "type a URL" walk (Lesson 36). Not every site uses every layer.

---

## 4. Real-world example
**A university results website on results day** (a made-up but typical setup):

| Problem | What the team does |
|---|---|
| Lakhs of students arrive at 10 a.m. | Six app servers behind a **load balancer** (horizontal scaling) |
| One server hangs | **Health checks** fail → it gets no traffic; students don't notice |
| Logo, CSS, JS downloaded by everyone | Serve from a **CDN**, long `max-age`, versioned names |
| Same result looked up again and again | Cache results in **Redis** with a TTL |
| A wrong mark is corrected | Update the DB, then **delete the cached copy** |

---

## 5. Practical relevance (for a software engineer)
- Give your service a **health endpoint** (e.g. `/health`) for the load balancer.
- Keep app servers **stateless**; sessions in Redis or a database (or tokens, Lesson 33).
- Set **Cache-Control** on every response: long `max-age` + hashed names for static files, `no-cache` for HTML, `no-store` for sensitive data.
- Choose Redis **TTLs** deliberately and **invalidate** on writes.
- Read the real client IP from **`X-Forwarded-For`** behind a load balancer.
- Masai School's FAQ lists "load balancers and timeouts" among the networking topics for backend roles.

---

## 6. Important differences

### 6.1 Load balancer vs CDN vs cache 🔴

| | Load balancer | CDN | Cache |
|---|---|---|---|
| Job | **Spread** requests | **Bring content closer** | **Keep a copy** in a faster place |
| Solves | Overload, SPOF | Latency, origin load, DDoS | Repeated slow reads |
| Stores data? | No (forwards) | Yes, file copies | Yes, data copies |
| Examples | NGINX, HAProxy, AWS ALB/NLB | Cloudflare, Akamai, CloudFront | Browser cache, Redis, Memcached |

### 6.2 max-age vs no-cache vs no-store 🟡

| Directive | Stored? | Reused without asking? |
|---|---|---|
| `max-age=N` | Yes | Yes, for N seconds |
| `no-cache` | **Yes** | **No**: revalidate first (ETag → 304) |
| `no-store` | **No** | No |

### 6.3 Sticky sessions vs stateless servers 🟡

| Sticky sessions | Stateless + shared session store |
|---|---|
| Session in one server's memory; LB keeps the user there | Session in Redis/DB; any server can serve |
| Server dies → sessions lost; uneven load | Server dies → users don't notice |

Also: vertical vs horizontal (section 2), layer 4 vs layer 7 (3.3), private vs shared cache and CDN vs DNS caching (3.5).

---

## 7. Interview preparation

### ✅ Interview definitions: say them like this
- "A load balancer sits in front of a group of servers and distributes incoming requests among them using an algorithm such as round robin or least connections. It runs health checks and sends traffic only to healthy servers, so it improves availability, scalability and performance."
- "A CDN, or content delivery network, is a group of geographically distributed edge servers that cache copies of a website's static content close to users, so the content loads faster and the origin server gets less load."
- "Caching means storing a copy of frequently used data in a faster place, like memory, so later requests are served quickly without going back to the slower source. A cache hit is served from the cache; a miss goes to the source."

### 🗣️ 30-second answer: "How do load balancers work, and what are their benefits?"
"When we scale horizontally, we run several identical servers, and a load balancer sits in front of them with one public address. Every request goes to the load balancer, which picks a server using an algorithm: round robin takes turns, weighted round robin favours bigger servers, least connections picks the least busy one, and IP hash keeps a client on the same server. It also health-checks each server every few seconds and stops sending traffic to a failed one. The benefits are high availability, because one server failing doesn't take the site down; scalability, because we can add servers without users noticing; and better performance, because no server is overloaded. Layer 4 load balancers route on IP and port, layer 7 ones on the HTTP request, like the URL path. Examples are NGINX, HAProxy and AWS's Application and Network Load Balancers."

### 🗣️ 30-second answer: "What is a CDN?"
"A CDN is a network of edge servers spread across many cities. They cache a site's static content, like images, CSS, JavaScript and videos, near the users. DNS or anycast sends each user to a nearby edge. On a cache hit, the edge serves the file directly, which cuts latency; on a miss, it fetches the file from the origin once and keeps a copy. So the origin gets far less load and bandwidth, and the spread-out edges also help absorb DDoS attacks. Examples are Cloudflare, Akamai and Amazon CloudFront."

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What is load balancing / a load balancer? How does it work, and what are its benefits?** (7 pages, incl. Cognizant GenC) Spread requests over a pool; one address; health checks; benefits: availability, scalability, performance, maintenance, TLS offload.
2. **What is a CDN, how does it work, and what is the benefit?** (5) Edge servers cache static content near users; DNS/anycast to nearest edge; hit vs miss; lower latency, less origin load, availability, DDoS help.
3. **What is caching? How does it improve performance? Where would you place a cache?** (4) Copy in a faster store; hit/miss/hit ratio/TTL/LRU; browser → CDN → reverse proxy → Redis → DB buffer pool.
4. **Horizontal vs vertical scaling?** (4) More machines vs a bigger machine; limits, downtime, SPOF, stateless.
5. **Which load balancing algorithms do you know?** (inside GUVI's answer) Round robin, weighted RR, least connections, IP hash, least response time.
6. **Is a load balancer a reverse proxy?** (underratedcoder Q25, roadmap.sh) A layer 7 one is: it accepts the connection and forwards to a healthy backend (Lesson 38).
7. **Explain Cache-Control and ETag.** (h5bp, Skill-Lync) max-age, no-cache, no-store, private; If-None-Match → 304.
8. **How do you ensure high availability and fault tolerance?** (Deloitte, Accenture) Many servers + LB + health checks across zones, redundant LBs, auto-scaling, caches/CDN, DB replicas.
9. **CDN caching vs DNS caching?** (Coursera) Content near users vs name → IP answers.
10. **How does anycast help CDNs?** (Unstop Q86) Many servers share one IP; routing picks the nearest.

### 🔁 Follow-up questions
- **Isn't the load balancer a SPOF?** Several nodes/zones in the cloud; on-premises, an active–standby pair sharing a virtual IP (VRRP).
- **Round robin vs least connections?** Similar requests vs very different request lengths.
- **Sticky sessions: why avoid them?** Lost sessions when a server dies, uneven load; use stateless servers + Redis.
- **Layer 4 vs layer 7?** IP/port only (NLB) vs HTTP content (ALB, NGINX).
- **Hit ratio?** hits ÷ (hits + misses); 39/41 ≈ 95.1%.
- **Stale data, how to avoid?** TTL, invalidate on write, versioned names, CDN purge.
- **no-cache vs no-store?** Store but revalidate vs never store.
- **What not to cache?** Sensitive/personal data in shared caches (mark `private` / `no-store`).

### ⚠️ Common mistakes
- "A load balancer makes one server faster." It spreads load over **many** servers.
- "Round robin balances work." It balances the **number** of requests.
- "Vertical scaling removes the SPOF." Still **one machine**.
- "A CDN hosts the whole site." The **origin** still serves misses and dynamic requests.
- "no-cache means don't cache." It means **store, but revalidate**.
- "A cache always has the latest data." It can be **stale**.
- "304 sends the file again." **No body**.
- Mixing up CDN caching (content) and DNS caching (name → IP).

---

## 8. GATE / Govt exam corner 🎯
- **Honest note:** barely in these exams. GATE 2027 CS syllabus (IIT Madras): application layer = "DNS and HTTP" only. GATE HTTP questions mention caching only as an assumption ("Assuming no caching", 2014; "The browser cache is empty", 2023). IBPS SO networking topics (Oliveboard) don't list load balancing, CDN or caching.
- **Proxy cache MCQ:** "In HTTP, ______ server is a computer that keeps copies of responses to recent requests." → **a proxy** (Testbook).
- **Reverse proxy MCQ:** "Which server protects web servers from attacks and can provide performance and reliability benefits?" → **Reverse Proxy** (Testbook, tagged RRB Officer Scale-I Mains 2022 memory-based).
- **Full forms:** CDN = Content Delivery (or Distribution) Network · TTL = Time To Live · LRU = Least Recently Used.
- **Practice numericals (written for this lesson):**
  - Hit ratio: 39 hits, 2 misses → 39/41 ≈ **95.1%**. 900 of 1,000 hits → 90%; the source gets only **100** requests.
  - Average time = h × t_hit + (1 − h) × t_miss: h = 0.9, hit 2 ms, miss = 2 + 50 ms → 0.9 × 2 + 0.1 × 52 = **7 ms** (no cache: 50 ms).
  - Weighted RR 5 : 3 : 2 over 1,000 requests → **500, 300, 200**.
  - Round robin, 3 servers: request n → ((n − 1) mod 3) + 1; request 10 → **server 1**.
  - `max-age=600` stored at 10:00:00 → fresh until 10:10:00; at 10:07 served from cache; at 10:12 revalidated (304 if unchanged).

---

## 9. Watch it visually
- **[AWS: How CloudFront delivers content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html)**: diagrams of nearest-edge routing, a hit, and a miss that goes to the origin and is cached.
- **[NGINX: Using nginx as HTTP load balancer](https://nginx.org/en/docs/http/load_balancing.html)**: round robin, least connections, IP hash, weights and health checks, each with a few lines of config.
- **[MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)**: private vs shared caches, max-age, no-cache vs no-store, ETag and 304, cache busting.
- **[Microsoft Learn: Cache-Aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside)**: a diagram of the read and invalidate steps, and the stale-data pitfalls.
- **[Cloudflare Learning: What is a CDN?](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/)**: illustrated explainer of edge servers and DDoS protection. Found by search (the site blocks our automated reader).
- **[Cloudflare Learning: What is load balancing?](https://www.cloudflare.com/learning/performance/what-is-load-balancing/)**: illustrated explainer with static vs dynamic algorithms. Found by search.
- **[YouTube search: "load balancer CDN caching explained system design basics"](https://www.youtube.com/results?search_query=load+balancer+CDN+caching+explained+system+design+basics)**: ⚠️ search link, no specific video verified.

---

## 10. Quick revision
1. **Load balancer** = one address in front of many identical servers; picks a **healthy** server per request (health checks). Benefits: availability, scalability, performance. NGINX, HAProxy, AWS ALB (L7) / NLB (L4).
2. **Algorithms:** round robin (NGINX default) · weighted RR · least connections · IP hash. **Sticky sessions** vs **stateless** servers.
3. **Scaling:** vertical = bigger machine (limit, still a SPOF); horizontal = more machines behind a load balancer.
4. **Caching:** hit / miss / hit ratio / TTL / LRU. Levels: browser → CDN → reverse proxy → Redis/Memcached → DB buffer pool. Stale data → TTL, invalidate on write, versioned names, purge.
5. **CDN:** edge servers near users; DNS or anycast picks the edge; miss → origin once. HTTP: `max-age`, `no-cache` (revalidate), `no-store` (never store), ETag → **304 Not Modified**.

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
