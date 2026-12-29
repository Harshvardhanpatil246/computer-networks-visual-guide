<!-- Folder: Lesson 35 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. An API is a contract: the app asks in the agreed way, the server answers | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#api) |
| 2. Stateless, layered and cacheable: why any server can answer any request | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#constraints) |
| 3. One resource, many methods: create, read, update and delete a to-do | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#crud) |
| 4. A lost response and a retry: why idempotency matters | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#idempotency) |
| 5. Live updates four ways: short polling, long polling, SSE and WebSocket | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#realtime) |
| 6. The WebSocket handshake: one HTTP request upgrades into a two-way channel | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#websocket) |
| 7. A group chat: REST loads the history, WebSockets deliver live messages | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#wsvshttp) |
| 📋 **Question bank: 64 questions** (interview, API design, real-time, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 35: APIs, REST and WebSockets 🔴 MUST LEARN

## 0. In one line
An **API** is a contract that says how one program may ask another for data or actions. A **REST API** is the most common style on the web: every thing is a **resource** with a URL (like `/users/42`), you act on it with HTTP methods (GET, POST, PUT, PATCH, DELETE), you get back JSON and a status code, and every request stands alone (**stateless**). When the server must **push** updates the moment they happen (chat, live scores), apps use a **WebSocket**: one HTTP request is upgraded (**101 Switching Protocols**) into a long-lived, two-way connection.

> Recap: Lesson 3 showed client-server and 3-tier apps (frontend → backend API → database). Lesson 15 showed sockets (a socket is not a WebSocket). Lesson 26 showed how a TCP connection opens. Lesson 31 covers HTTP methods, status codes and headers; Lesson 33 covers cookies, sessions and tokens. This lesson uses those pieces to answer: **how do programs talk over the web, and how does a server send live updates?** It is part of **Module 6 · Application Layer & Web**. The full journey of one page load is Lesson 36.

> 📊 **How important is this? (honest answer)**
> - **Classic CN fresher lists rarely ask it.** GUVI, Tecmint, Guru99, Simplilearn (CN), PrepInsta, Unstop (networking), GeeksforGeeks (networking) and Masai School have no REST or WebSocket question. Only underratedcoder asks "What is a WebSocket and when is it used?" (Q22) and "What is gRPC vs REST?" (Q23).
> - **Developer / backend lists ask it a lot:** placementpreparation.io's REST page, Internshala, Simplilearn, DataCamp, roadmap.sh, Educative, Hackr.io, Testbook, Unstop's backend list. If your resume shows a web project, expect "What is REST?", "PUT vs PATCH", "What is idempotency?", "REST vs SOAP".
> - **Company pages:** placementpreparation.io's Accenture and Cognizant GenC pages tell candidates to study "client-server interactions … HTTP/HTTPS protocols, RESTful APIs, and WebSockets" (a study tip). The Cognizant GenC page asks: "Describe the steps to set up a simple RESTful API using Node.js and Express." Third-party prep sites, not the companies.
> - **GATE / Govt:** the official GATE 2027 CS syllabus lists only "DNS and HTTP" at the application layer. Bank IT-officer exams may ask full forms (REST, SOAP, WSDL, JSON).

> 📌 **Asked as (pages we opened):** "What is a REST API?" (placementpreparation.io Q1, Simplilearn Q1, Testbook Q1, Hackr.io Q1, Indeed) · "What is REST?" (Internshala Q1, Educative Q1, Guru99 web services Q23) · "What does REST stand for, and what are its architectural constraints?" (placementpreparation.io Q2; DataCamp Q1; roadmap.sh Q20) · "What does stateless mean in REST?" (Internshala Q11, Simplilearn Q5, roadmap.sh Q11, DataCamp Q6, Educative Q9, Hackr.io Q7) · "What is the difference between PUT and PATCH?" (Simplilearn Q6, Internshala Q17, DataCamp Q5, placementpreparation.io Q6) · "When should you use put vs. post?" (roadmap.sh Q17; DataCamp Q4; Educative Q8) · "What is idempotency?" (Simplilearn, roadmap.sh Q12, DataCamp Q11, Hackr.io Q20, placementpreparation.io Q15, Unstop backend Q48) · "What is the difference between REST and SOAP?" (placementpreparation.io Q3, DataCamp Q2, roadmap.sh Q31, Educative Q12, Hackr.io Q11, Testbook Q3, Unstop backend Q4) · versioning and pagination (roadmap.sh Q21, Q27; Educative Q14, Q15; DataCamp Q19, Q20) · "What is a WebSocket and when is it used?" (underratedcoder Q22) / "What are web sockets?" (Unstop backend Q27) / "How does WebSocket differ from HTTP?", "Describe the WebSocket handshake process." (Java Guides Q2, Q3) · "When should you use WebSockets versus SSE?" (DataCamp Q44) · "What is gRPC vs REST?" (underratedcoder Q23, Unstop backend Q57).

---

## 1. What is it? 🔴

- **API = Application Programming Interface.** AWS: APIs are "mechanisms that enable two software components to communicate with each other". In simple words: a **contract** listing what you may ask for, exactly how to ask (format, parameters, authentication) and what comes back.
- **Client** = the program that sends the request. **Server** = the program that answers. **Endpoint** = one address that does one job, e.g. `GET https://api.example.com/weather?city=Pune`. **API documentation** = the written contract.
- **REST = REpresentational State Transfer**: an **architectural style** (design rules) from **Roy Fielding's PhD dissertation, University of California, Irvine, 2000**. Not a protocol, not a standard (Guru99: "REST itself is not a standard, while it uses various standards such as HTTP, URL").
- **Resource** = any named thing the API exposes (Fielding: "Any information that can be named can be a resource"). **Representation** = the form it is sent in, usually **JSON** (Fielding: "a sequence of bytes, plus representation metadata").
- **WebSocket** (RFC 6455, 2011) = a protocol for **two-way** communication over **one long-lived TCP connection**, started by an HTTP Upgrade request.

> **The restaurant picture (use it carefully):** the **menu** is the API: what you can order and how, but not how the kitchen cooks. You are the client; the kitchen (server code, database) stays hidden; the waiter carries the order and the dish (like HTTP). Where it breaks: real APIs also have authentication, status codes and rate limits, and the API is the **contract**, not the waiter. Say the analogy, then the technical definition.

| | Library / OS API | Web API |
|---|---|---|
| Other side runs | Same program / machine | Another computer, over the network |
| How you call it | A function: `len()`, `list.add()`, `connect()`/`send()` (Lesson 15) | An HTTP request: method + URL + headers + body (Lesson 31) |
| What comes back | A return value | Status code + data (usually JSON) |

**Types by who may use them 🟢** (AWS): private (inside one company), public (anyone, often with a key), partner (approved partners).

## 2. Why do we need it? 🔴

- Programs need each other: a weather app needs the weather service's data; a shop needs a payment service. One program must not reach into another's code or database; that is unsafe and breaks whenever the other side changes. An **API** gives an agreed, stable way to ask.
- Anyone could invent any API shape (`/getUserDetails`, `/doDeleteUser`, one URL for everything). **REST** gives common rules so APIs are **predictable**: if you know one REST API, you can guess how another works.
- HTTP is **request-response**: the client always speaks first. That is fine for "show my orders", but not for "tell me the moment a message arrives". RFC 6455 calls the old workaround "an abuse of HTTP to poll the server for updates". **WebSockets** (and Server-Sent Events) solve this.

## 3. How does it work?

### 3.1 An API call 🔴

```
 Weather app (client) --- GET /weather?city=Pune  + API key ---> Weather service (server) --> its database
                      <--- 200 OK + { "city": "Pune", "tempC": 31 } (example) ---
 The app never sees the server's code or database. Same contract → the app keeps working.
```

```js
// Calling a real public test API (JSONPlaceholder) from JavaScript
const res  = await fetch("https://jsonplaceholder.typicode.com/todos/1");
const todo = await res.json();
console.log(res.status, todo);   // 200 { userId: 1, id: 1, title: "delectus aut autem", completed: false }
```
Final Round AI asks exactly this: "Write a JavaScript function that fetches data from a public API and logs the response." (Q25)

### 3.2 REST: the name and the constraints 🔴

- **The name, decoded:** the client receives a **representation** (e.g. JSON) of a resource's current **state**, and changes the state by **transferring** a new representation back (e.g. PATCH `{"available": false}`).
- **JSON** = JavaScript Object Notation, RFC 8259: "a lightweight, text-based, language-independent data interchange format". Objects `{}`, arrays `[]`, strings, numbers, booleans, null; media type `application/json`.
- **HTTP vs REST:** HTTP is the **protocol** on the wire; REST is a **style** for designing APIs, which in practice run over HTTP.

**The constraints** (Fielding ch. 5). Five are required, one is optional, so some lists say "five" (Educative) and others "six" (roadmap.sh, DataCamp):

| Constraint | In plain words | Why it helps |
|---|---|---|
| **Client-server** | Client and server are separate, talk only through the API ("Separation of concerns") | Frontend and backend change independently; one backend for web + Android + iOS |
| **Stateless** 🔴 | "each request from client to server must contain all of the information necessary to understand the request"; no session memory on the server; the client sends its token every time (Lesson 33) | Any server can answer → load balancing, crashes lose nothing |
| **Cacheable** | Responses "labeled as cacheable or non-cacheable", e.g. `Cache-Control: max-age=60` | Caches/CDNs (Lesson 41) answer repeated GETs |
| **Uniform interface** | Resources by URL; changed via representations; self-descriptive messages; links to next actions (**HATEOAS** 🟢, "hypermedia as the engine of application state") | Predictable: `GET /books/17`, `DELETE /books/17` mean the same everywhere |
| **Layered system** | The client only talks to the next layer; cannot tell what is behind it | Add load balancers, caches, gateways without changing clients |
| **Code on demand** (optional) | Server may send code (JavaScript) to run; "only an optional constraint" | Rarely asked; know it's the optional one |

```
 Client → Cache → Load balancer → Server 1 / Server 2 / Server 3
 Request 1 (GET /orders + token) → Server 1
 Request 2 (GET /orders + token) → Server 3   ← no session needed: the token is inside the request
 Server 2 down? Nothing lost.  Repeated GET /products/9 → answered by the cache (Cache-Control)
```

> ⚠️ **"Stateless" ≠ "stores nothing".** Users, orders and books live in the database (resource state). Stateless means no **conversation/session** memory between requests.

### 3.3 Resources, URLs, methods, status codes (CRUD) 🔴

**URLs are nouns; the method is the verb.** ✅ `GET /users/42`, `POST /users`, `DELETE /users/42`, `GET /users/42/orders`. ❌ `GET /getUser?id=42`, `POST /createUser`, `GET /deleteUser?id=42` (dangerous: GET must not change data).

- **Collection** = plural noun `/users`; **item** = `/users/42`.
- **Path parameter** picks *which* resource (`42`); **query parameters** filter, sort, page: `/users?city=Pune&sort=name&page=2`.

| CRUD | Method + URL | Typical success | Common errors |
|---|---|---|---|
| **C**reate | `POST /todos` (JSON body) | **201 Created** + `Location: /todos/42` | 400, 409 |
| **R**ead | `GET /todos`, `GET /todos/42` | **200 OK** + JSON | 404 |
| **U**pdate (replace) | `PUT /todos/42` (whole todo) | 200 or **204** (201 if PUT created it) | 400, 404 |
| **U**pdate (partial) | `PATCH /todos/42` (changed fields) | 200 (with body) or 204 | 400, 404, 409 |
| **D**elete | `DELETE /todos/42` | **204 No Content** (or 200 with body) | 404 |

**Status codes a REST API should use** (full list in Lesson 31): 400 Bad Request · 401 / 403 (Lesson 33) · 404 Not Found · 405 Method Not Allowed (+ `Allow` header) · 409 Conflict · 422 🟢 Unprocessable Content · 429 🟢 Too Many Requests (RFC 6585, "rate limiting") · 500. RFC 9110: 201 = "one or more new resources being created", identified by `Location`.

**A real REST call** (JSONPlaceholder, "a free online REST API that you can use whenever you need some fake data"; run with `curl -i` on 29 Dec 2026; some headers trimmed; its guide says writes are faked: "The resource is not really updated on the server, but the response is faked as if."):

```
$ curl -i https://jsonplaceholder.typicode.com/todos/1
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
cache-control: max-age=43200          ← cacheable for 12 hours
…
{ "userId": 1, "id": 1, "title": "delectus aut autem", "completed": false }

$ curl -i -X POST https://jsonplaceholder.typicode.com/todos \
       -H "Content-Type: application/json" \
       -d '{"title":"Revise REST","completed":false,"userId":1}'
HTTP/1.1 201 Created
location: https://jsonplaceholder.typicode.com/todos/201     ← URL of the new resource
…
{ "title": "Revise REST", "completed": false, "userId": 1, "id": 201 }

$ curl -i https://jsonplaceholder.typicode.com/todos/9999
HTTP/1.1 404 Not Found
```

### 3.4 Idempotency; PUT vs POST vs PATCH 🔴

- **Idempotent** (RFC 9110): "the intended effect on the server of multiple identical requests with that method is the same as the effect for a single such request."
- **Safe** (RFC 9110): "essentially read-only". Every safe method is idempotent.
- **Why it matters:** idempotent requests "can be repeated automatically if a communication failure occurs before the client is able to read the server's response." Clients and proxies retry; a retry must not charge twice.

| Method | Safe? | Idempotent? | Why |
|---|---|---|---|
| GET, HEAD, OPTIONS | ✅ | ✅ | Only read |
| PUT | ❌ | ✅ | "Set book 17 to exactly this": already that the second time |
| DELETE | ❌ | ✅ | Gone after the first call; response may be 404, effect is the same |
| POST | ❌ | ❌ | Each call can create another order |
| PATCH | ❌ | ❌ not guaranteed | RFC 5789: "neither safe nor idempotent" ("add 1 to stock" repeated is not harmless) |

| | POST | PUT | PATCH |
|---|---|---|---|
| Meaning | Create a new item in a collection | Create **or replace** the resource at this URL | Change **part** of a resource |
| URL | `POST /todos` (server picks id) | `PUT /todos/42` | `PATCH /todos/42` |
| Body | The new item | The **complete** new version | Only changed fields |
| Idempotent? | ❌ | ✅ | ❌ not guaranteed |

**Real output** (JSONPlaceholder, 29 Dec 2026): both sent only `{"completed": true}` to todo 1.

```
PATCH /todos/1  {"completed":true}        PUT /todos/1  {"completed":true}
HTTP/1.1 200 OK                           HTTP/1.1 200 OK
{ "userId": 1, "id": 1,                   { "completed": true, "id": 1 }
  "title": "delectus aut autem",          ← title and userId are gone:
  "completed": true }                        PUT replaced the whole resource
```

**Idempotency keys 🟡:** to make a POST safe to retry, the client sends a unique key per action (`Idempotency-Key: 7c1d9e2a-…`); the server stores the result under it and returns the saved result on a retry. Stripe: "if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice." An IETF draft ("The Idempotency-Key HTTP Header Field") is standardising the header; it is still a draft, not an RFC (Nov 2026).

```
 POST /orders → server creates order → response LOST → app retries POST → a 2nd order ✖
 PUT /orders/7 twice → same final state ✔
 POST /orders + Idempotency-Key twice → server returns the saved result ✔
```

### 3.5 Designing a small REST API (the interview task) 🔴

**5 steps to say out loud:** (1) find the resources (nouns): books, members, **loans** (borrowing *creates a loan*; no `/borrowBook`); (2) a method + URL per action; (3) JSON in/out + status codes incl. errors; (4) auth (Bearer token, Lesson 33), validation, **pagination**, **versioning**, rate limits (429); (5) retries: GET/PUT/DELETE are idempotent; give POSTs that must not repeat an idempotency key.

| Action | Method + URL | Success | Errors |
|---|---|---|---|
| List available books, page 2 | `GET /v1/books?available=true&page=2&limit=20` | 200 | 400 |
| One book | `GET /v1/books/17` | 200 | 404 |
| Add a book | `POST /v1/books` | 201 + Location | 400, 401/403, 409 (ISBN exists) |
| Replace details | `PUT /v1/books/17` | 200 / 204 | 400, 404 |
| Fix one field | `PATCH /v1/books/17` | 200 | 400, 404 |
| Remove a book | `DELETE /v1/books/17` | 204 | 404, 409 (on loan) |
| Borrow | `POST /v1/loans` `{"bookId":17,"memberId":5}` | 201 | 409 (already on loan) |
| Return | `PATCH /v1/loans/88` `{"returned":true}` | 200 | 404 |
| A member's loans | `GET /v1/members/5/loans` | 200 | 404 |

```
HTTP/1.1 409 Conflict
Content-Type: application/json

{ "error": "BOOK_ON_LOAN", "message": "Book 17 is already on loan." }
```
Use the right status code with a clear error body. Never `200 OK` with `{"error": …}` inside.

**Versioning 🟡:** breaking changes (remove/rename a field, change a type) need a new version; adding an optional field usually doesn't. Put it in the URL path (`/v1/` → `/v2/`, simplest; Stripe's URLs look like `https://api.stripe.com/v1/customers`), a header, or a query parameter (roadmap.sh lists all three). Keep v1 running until clients move.

**Pagination 🟢:** offset/limit (`?page=2&limit=20`; simple, "can be slow for large offsets", Educative) or cursor (`?after=book_1740&limit=20`; Simplilearn: "For large datasets, cursor-based pagination is often better"). Real JSONPlaceholder output for `?_page=2&_limit=2` had a `link` header with `rel="first"`, `"prev"`, `"next"`, `"last"` and `x-total-count: 200`.

### 3.6 Live updates: short polling, long polling, SSE, WebSocket 🔴

| Technique | How | Direction | Good | Bad | Use when |
|---|---|---|---|---|---|
| **Short polling** | Ask every N s (RFC 6202: "a client sends regular requests to the server") | Client asks | Simplest | Mostly empty answers; delay up to N s | Rare updates |
| **Long polling** | Server "defers its response until an update is available" or timeout; client asks again at once (RFC 6202) | Client asks, server answers late | Near real-time over plain HTTP; passes strict proxies | One full request per update; many held requests | Fallback when WebSockets are blocked |
| **Server-Sent Events** | One HTTP request; response stays open (`text/event-stream`); `EventSource` | **Server → client only** (MDN: "you can't send events from a client to a server") | Simple; **auto-reconnect** with last event id | One-way; UTF-8 text only; ~6 connections per browser over HTTP/1.1 (MDN) | Notifications, live feeds, order tracking, AI text streaming |
| **WebSocket** | HTTP Upgrade → 101 → persistent connection with frames (RFC 6455) | **Both ways, any time** | Lowest overhead per message; text or binary | Stateful to scale; own reconnect logic; idle connections dropped by proxies | Chat, games, collaborative editors, trading screens |

```js
// SSE in the browser                     // What the server streams (text/event-stream)
const es = new EventSource("/api/orders/123/events");   // id: 41
es.onmessage = (e) => console.log(e.data);              // data: {"status":"picked_up"}
```
Real SSE use: Anthropic's Claude API docs say `"stream": true` will "incrementally stream the response using server-sent events (SSE)": that is how an AI answer appears word by word.

**Choose in one breath:** rare updates → polling; server-only push → SSE (underratedcoder: "Server-Sent Events are enough when only the server talks"); frequent two-way → WebSocket.

### 3.7 WebSockets: the handshake 🔴

- RFC 6455: "The WebSocket Protocol is an independent TCP-based protocol. Its only relationship to HTTP is that its handshake is interpreted by HTTP servers as an Upgrade request." → an **application-layer** protocol over TCP (not transport-layer, not an OS socket).
- **Full-duplex** = both sides send at the same time.

Steps: (1) TCP 3-way handshake (Lesson 26), + TLS for `wss://` (Lesson 32). (2) Client sends HTTP/1.1 **GET** with `Upgrade: websocket`, `Connection: Upgrade`, a random `Sec-WebSocket-Key`, `Sec-WebSocket-Version: 13`. (3) Server replies **101 Switching Protocols** (RFC 9110: the server "understands and is willing to comply with the client's request" to change "the application protocol being used on this connection") with `Sec-WebSocket-Accept` computed from the key. Any other status = failed. (4) Then **frames**: text, binary, ping/pong (heartbeat), close.

```
Client → Server  (RFC 6455, section 1.2)        Server → Client
GET /chat HTTP/1.1                              HTTP/1.1 101 Switching Protocols
Host: server.example.com                        Upgrade: websocket
Upgrade: websocket                              Connection: Upgrade
Connection: Upgrade                             Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Origin: http://example.com
Sec-WebSocket-Version: 13
```

**Tried for real** (29 Dec 2026, public echo server, same sample key as the RFC; other headers trimmed):
```
$ curl -i -N --http1.1 -H "Connection: Upgrade" -H "Upgrade: websocket" \
       -H "Sec-WebSocket-Version: 13" -H "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==" \
       https://echo.websocket.org/
HTTP/1.1 101 Switching Protocols
upgrade: websocket
connection: Upgrade
sec-websocket-accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
…
(then the first WebSocket text frame from the server: "Request served by …")
```

| Scheme | Default port (RFC 6455) | Encrypted? | Like |
|---|---|---|---|
| `ws://` | 80 | No | http:// |
| `wss://` | 443 | Yes (TLS) | https:// |

MDN: "the WebSocket connection should use `wss`"; HTTPS pages must not open `ws://` (mixed content).

```js
// Browser client (try it in DevTools on any https page)
const ws = new WebSocket("wss://echo.websocket.org");
ws.addEventListener("open",    () => ws.send(JSON.stringify({ text: "Reached?" })));
ws.addEventListener("message", (e) => console.log("got:", e.data));
// later: ws.close();
```
🟢 HTTP/2 does not allow the Upgrade header (MDN: "specific to HTTP/1.1"); RFC 8441 (2018) runs WebSockets over one HTTP/2 stream. Interviews expect the HTTP/1.1 Upgrade + 101 answer.

## 4. Real-world example: one food-delivery app

| What you do | Underneath |
|---|---|
| See restaurants near you | **REST** `GET /v1/restaurants?lat=…&lng=…&page=1` → 200 (paginated, cacheable) |
| Open a menu | **REST** `GET /v1/restaurants/88/menu` |
| Place the order (network blips) | **REST** `POST /v1/orders` + **idempotency key** → 201 (no duplicate order) |
| Pay | The app's backend calls a payment provider's API over HTTPS; the provider calls back (a **webhook**) when payment succeeds |
| "Picked up", "Arriving in 5 min" | Server push: **SSE** (or push notifications when the app is closed) |
| Watch the rider on the map, chat | **WebSocket** (frequent, two-way) |
| Rate the food | **REST** `POST /v1/orders/123/review` |

*A typical design, not any particular company's system.* Group chat follows the same split: **REST** loads the history once (`GET /chats/7/messages`), then each app keeps one **WebSocket** open so the server can push new messages to everyone instantly.

## 5. Practical relevance (for a software engineer)

- Every Express route (`app.get("/v1/books/:id", …)`) or Spring Boot mapping (`@GetMapping("/v1/books/{id}")`) is one REST endpoint. Test with `curl -i` or Postman.
- Watch WebSocket traffic: browser DevTools → Network → filter "WS" → click the connection → Messages.
- **WebSocket challenges 🟡:** scaling (each online user holds a stateful connection; servers share messages via **publish/subscribe**); reconnects (the browser WebSocket doesn't reconnect by itself, unlike `EventSource`); idle connections (underratedcoder: "plan for proxies that drop idle connections" → ping/pong); security ("Authenticate the upgrade", use `wss://`, check `Origin`); fallback (Socket.IO falls back to HTTP long polling).
- **Don't use WebSockets for normal CRUD** (login, profile, payments): REST is simpler, stateless and cacheable.

## 6. Important differences

### 6.1 REST vs SOAP 🔴
SOAP 1.2 (W3C): "a lightweight protocol intended for exchanging structured information" using "XML technologies"; messages are an XML **Envelope** (optional **Header**, required **Body**); services described in **WSDL**. MCQs expand SOAP as **Simple Object Access Protocol** (SOAP 1.1's title, 2000); SOAP 1.2 says the name is no longer an acronym.

| Feature | REST | SOAP |
|---|---|---|
| What it is | **Architectural style** | **Protocol** (W3C standard) |
| Format | Any; usually **JSON** | **XML only** |
| Actions | HTTP methods on resource URLs | Operation named in the XML; normally HTTP **POST** ("HTTP POST corresponds to the SOAP Request-Response MEP") |
| Transport | HTTP (in practice) | Usually HTTP; other bindings allowed (e.g. "over a TCP stream") |
| Contract | Optional (OpenAPI) | **WSDL** |
| Caching | GET responses cacheable | Hard (Hackr.io: "REST allows responses to be cached, but SOAP doesn't") |
| Weight | Light | Heavier, more bandwidth (Educative) |
| Security | HTTPS + tokens | HTTPS + optional **WS-Security** (OASIS) |
| Seen in | Modern web/mobile APIs | Older enterprise, banking, government integrations |

### 6.2 REST vs GraphQL vs gRPC 🟢

| | REST | GraphQL | gRPC |
|---|---|---|---|
| Idea | Many URLs, one per resource | "a query language for your API": one endpoint (`/graphql`); client lists exactly the fields it wants | Call a remote method "as if it were a local object" |
| Format | JSON | JSON responses | **Protocol Buffers** (binary) |
| Transport | HTTP | HTTP (POST; GET for queries) | **HTTP/2** |
| Streaming | No (SSE/WebSocket) | not covered here | Server, client, bidirectional |
| Browser | Native | Native | Needs gRPC-Web + proxy |
| Typical use | Public APIs, apps | Screens needing many resources at once | Internal service-to-service |

underratedcoder: "Use REST at the public edge. Use gRPC between your own services." and "Browsers do not speak gRPC natively, so a gateway usually translates."

### 6.3 WebSocket vs HTTP 🔴

| Feature | HTTP (REST) | WebSocket |
|---|---|---|
| Model | Request → response; client starts | Full-duplex; either side, any time |
| Connection | Each message is a new request | One long-lived connection |
| Overhead per message | Full headers each time | 2–14 byte frame header after one handshake |
| Server push | No (polling/SSE) | **Yes** |
| State | Stateless | **Stateful** |
| Caching | GET cacheable | Not cacheable |
| Scheme / port | http 80, https 443 | ws 80, wss 443 |
| Best for | CRUD, forms, files, payments | Chat, live scores, games, collaboration, trading |

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "An API is a contract that lets one program request data or actions from another. A REST API is a web API that follows the REST architectural style: everything is a resource identified by a URL, clients act on resources with standard HTTP methods like GET, POST, PUT, PATCH and DELETE, data usually travels as JSON, responses use proper status codes, and every request is stateless. A WebSocket is a protocol that starts as an HTTP request, upgrades with a 101 response, and then keeps one TCP connection open for two-way, real-time messages."

### 🗣️ 30-second answer: "What is REST, and when would you use WebSockets instead?"
> "REST, Representational State Transfer, is an architectural style for web APIs from Roy Fielding. You model things as resources with URLs, like /users/42, and use HTTP methods on them: GET to read, POST to create, PUT or PATCH to update, DELETE to remove, with status codes like 200, 201, 204, 400 and 404. It's stateless, so each request carries its own token, which makes it easy to cache and to scale behind a load balancer. But HTTP is request-response: the server can't speak first. When the server must push updates in real time and both sides talk often, like chat or live games, I'd use a WebSocket: it upgrades an HTTP connection with a 101 response into a persistent, full-duplex connection. If only the server pushes, Server-Sent Events are simpler."

### ❓ Most asked questions (ordered by how many pages ask them; counts come from REST/backend lists)

1. **What is REST / a REST API?** (13 pages) → architectural style (Fielding 2000): resources at URLs, standard methods, JSON, status codes, stateless.
2. **Which HTTP methods does REST use? CRUD?** (12) → POST create (201), GET read (200), PUT replace / PATCH partial (200/204), DELETE (204).
3. **Resource / endpoint / URI?** (10) → named thing; its URL; endpoint = method + URL for one job. Nouns in URLs.
4. **Which status codes should a REST API return?** (9) → 200, 201 (+Location), 204, 400, 401/403, 404, 405, 409, 429, 500.
5. **What does stateless mean?** (8) → each request self-contained; no session memory; token every time; any server can answer.
6. **What is idempotency? Which methods?** (8) → same effect if repeated; GET/HEAD/OPTIONS/PUT/DELETE yes; POST no; PATCH not guaranteed.
7. **How do you version an API?** (8) → `/v1/` in the path (or header/query); new version only for breaking changes.
8. **REST constraints / what makes it RESTful?** (7) → client-server, stateless, cacheable, uniform interface, layered, optional code on demand.
9. **PUT vs PATCH? PUT vs POST?** (7) → replace (idempotent) vs partial; POST to collection creates (not idempotent).
10. **REST vs SOAP?** (7) → style + JSON + light vs protocol + XML + WSDL + WS-Security.
11. **How does pagination work?** (7) → offset/limit vs cursor; next link.
12. **What is a WebSocket, when used?** (6) → HTTP Upgrade → 101 → persistent full-duplex over TCP; chat, scores, games.
13. **Design a REST API for X.** (5) → resources → endpoints → JSON + codes → auth/validation/pagination/versioning → idempotency.
14. **What is JSON, why used?** (4) → lightweight, text-based, language-independent (RFC 8259).
15. **REST vs GraphQL? gRPC vs REST?** (4 each) → one endpoint + exact fields; HTTP/2 + Protobuf + streaming, internal.
16. **WebSocket vs HTTP; the handshake?** (3) → request-response vs full-duplex; GET + Upgrade → 101 + Sec-WebSocket-Accept.
17. **Polling vs long polling vs SSE vs WebSocket?** (3) → see 3.6.
18. **What is an API?** (2 as a title) → a contract between programs.

### 🔁 Follow-up questions
- **Is REST tied to HTTP and JSON?** → It's a style; in practice HTTP; JSON is common, not required.
- **If REST is stateless, how does the server know who I am?** → Token in the `Authorization` header on every request (Lesson 33).
- **Status after PATCH? After DELETE?** → PATCH 200 (with body) or 204; DELETE 204 (or 200 with body; 202 if later).
- **Retries create duplicate orders. Fix?** → Idempotency key (Stripe), plus a unique constraint in the database.
- **DELETE twice returns 404 the second time. Still idempotent?** → Yes: same effect; RFC 9110: "the response might differ".
- **What is HATEOAS?** → Links to related actions in responses; part of the uniform interface.
- **REST vs AJAX?** → AJAX = browser technique for background requests (`fetch()`); REST = API design style.
- **ws:// vs wss://?** → plain on 80 vs TLS on 443; use wss://.
- **Socket vs WebSocket? Transport layer?** → No: WebSocket is an application protocol over one TCP connection.
- **WebSockets blocked?** → Fall back to long polling (Socket.IO does), or SSE for one-way.
- **Disconnections?** → Detect (close event, missed pongs), reconnect with increasing delays, re-authenticate, fetch missed messages.

### ⚠️ Common mistakes
- "REST is a protocol." → **Architectural style**; HTTP is the protocol.
- "REST means JSON." → Common, not required.
- "Stateless = stores no data." → No **session** memory; data is in the DB.
- Verbs in URLs; changing data with GET.
- "PUT and PATCH are the same." → Replace vs partial.
- "POST is idempotent" / "idempotent = same response." → POST isn't; same **effect**.
- Returning 200 for errors.
- "WebSocket is transport-layer" / "WebSocket = socket." → Application protocol over TCP.
- "SSE is two-way." → **Server → client only**.
- "WebSockets are always better than REST." → Stateful, harder to scale; only for the live part.

## 8. GATE / Govt exam corner 🎯

- **Honest note:** the official **GATE 2027 CS syllabus** (IIT Madras) ends CN with "socket API; DNS and HTTP": REST, SOAP and WebSockets are **not** listed. Oliveboard lists "Web Technologies" for IBPS SO as a small, low-to-medium priority area (3–5%); Bankersadda's networks list doesn't mention web services. Expect only full-form / one-fact MCQs.
- **Full forms:** API = Application Programming Interface · REST = REpresentational State Transfer · SOAP = Simple Object Access Protocol (AffairsCloud web-technology set: "SOAP Stands for?") · WSDL = Web Services Description Language · UDDI = Universal Description, Discovery and Integration (XML-based registry) · JSON = JavaScript Object Notation · XML = eXtensible Markup Language · SSE = Server-Sent Events · RPC = Remote Procedure Call · gRPC = "gRPC Remote Procedure Calls" (grpc.io).
- **Who/when:** REST: Roy Fielding, PhD dissertation, UC Irvine, 2000. WebSocket: RFC 6455, 2011. SOAP 1.1: W3C Note, 2000.
- **RFC 9110:** safe = GET, HEAD, OPTIONS, TRACE; idempotent = PUT, DELETE + safe. POST neither. PATCH (RFC 5789): "neither safe nor idempotent".
- **Codes:** 101 Switching Protocols · 201 Created · 204 No Content · 405 Method Not Allowed · 409 Conflict · 429 Too Many Requests (RFC 6585).
- **WebSocket:** over TCP; GET + `Upgrade: websocket` → 101; ws 80, wss 443; opcodes text 0x1, binary 0x2, close 0x8, ping 0x9, pong 0xA; client → server frames masked.
- **Sec-WebSocket-Accept** = Base64(SHA-1(key + GUID `258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)). RFC example: `dGhlIHNhbXBsZSBub25jZQ==` → `s3pPLMBiTxaQ9kYGzzhZRbK+xOo=` (re-computed with Node.js).
- **Numerical (polling waste):** poll every 5 s for 1 h, 3 updates: 3600 / 5 = 720 requests → 720 − 3 = **717** empty answers. SSE/WebSocket: 1 connection, 3 messages.
- **Numerical (frame header):** 2 bytes base; +2 if payload 126–65,535; +8 if larger; +4 masking key on client → server. 100-byte client message → 2 + 4 = **6 bytes**; 300-byte server message → 2 + 2 = **4 bytes** (RFC 6455 §5.2).

## 9. Watch it visually

| Resource | What you'll see |
|---|---|
| [▶ This lesson's animations](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/) | An API call, stateless servers behind a load balancer and cache, CRUD on a to-do, a lost response and idempotent retries, four ways to get live updates, the WebSocket handshake, and a group chat. With voice. |
| [JSONPlaceholder: /todos/1](https://jsonplaceholder.typicode.com/todos/1) | A real (fake-data) REST API: open it in a browser or use the curl commands above. |
| [MDN: The WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) | The browser WebSocket interface, with client and server guides. |
| [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) | EventSource, the event-stream format and reconnection. |
| [AWS: What is a RESTful API?](https://aws.amazon.com/what-is/restful-api/) | Plain-English REST principles and the parts of a request. |
| [Fielding (2000), Chapter 5: REST](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm) | The original definition of the constraints (section 5.1). |
| [RFC 6455: The WebSocket Protocol](https://www.rfc-editor.org/rfc/rfc6455) | Section 1.2: the exact handshake; section 1.1: why polling was a problem. |
| [YouTube search: "REST API explained for beginners"](https://www.youtube.com/results?search_query=REST+API+explained+for+beginners) | Short diagram videos. ⚠️ **Search link**: no specific video verified. |
| [YouTube search: "polling vs long polling vs SSE vs websockets"](https://www.youtube.com/results?search_query=polling+vs+long+polling+vs+SSE+vs+websockets) | System-design comparisons. ⚠️ **Search link**. |

## 10. Quick revision

1. **API** = a contract for how programs talk. Web API = over HTTP; library API = function calls.
2. **REST** = REpresentational State Transfer, an **architectural style** (Fielding, 2000): noun URLs, HTTP methods as verbs, JSON, proper status codes. Constraints: client-server, **stateless**, cacheable, uniform interface, layered (+ optional code on demand).
3. **CRUD**: POST → 201 + Location · GET → 200 · PUT (replace) / PATCH (partial) → 200/204 · DELETE → 204. Errors 400, 404, 409, 429.
4. **Idempotent** = same effect if repeated: GET, PUT, DELETE yes; POST, PATCH no → idempotency key for POST. Version with `/v1/`; paginate big lists.
5. **REST vs SOAP**: style + JSON + light vs protocol + XML + WSDL. **Live updates**: polling → long polling → SSE (one-way) → **WebSocket** (GET + Upgrade → **101** → full-duplex over one TCP connection; ws 80, wss 443).

## 11. Practice

👉 Go to [practice.md](practice.md). Write your answers first. Answers are not given there.

📋 Full question bank (64 questions, with model answers that open after you write yours): [questions.html](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/35-apis-rest-websockets/questions.html)
