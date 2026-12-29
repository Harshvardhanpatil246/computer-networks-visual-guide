<!-- Folder: Lesson 33 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. HTTP forgets every request; a cookie lets the server recognise you | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#stateless) |
| 2. Cookie attributes: lifetime, scope, Secure, HttpOnly, SameSite | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#attributes) |
| 3. A server-side session: data on the server, only the ID in the cookie | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#session) |
| 4. A JWT: header.payload.signature, readable but tamper-proof | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#jwt) |
| 5. Token login: Bearer header, stateless check, refresh token | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#token) |
| 6. Cookies vs localStorage vs sessionStorage: size, lifetime, travel, safety | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#storage) |
| 7. CSRF: another site uses your cookies; SameSite stops it | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#security) |
| 📋 **Question bank: 65 questions** (interview, scenarios, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 33: Cookies, Sessions and Tokens (JWT) 🟡 IMPORTANT (🔴 for web / full-stack roles)

## 0. In one line
HTTP **forgets** every request (it is **stateless**). To remember that you logged in, the server gives your browser a **cookie**: a small `name=value` that the browser **sends back automatically** on every request to that site. The cookie usually carries either a **session ID** (your data stays **on the server**, a "stateful" login) or a **signed token** such as a **JWT** (your identity travels **inside the token**, so the server stores nothing, a "stateless" login).

> Recap: Lesson 31 showed that HTTP is **stateless** and introduced the `Set-Cookie` (response) and `Cookie` (request) headers. Lesson 32 showed **HTTPS**, which the `Secure` cookie flag depends on. This lesson answers: **how does a website remember that you are logged in?** It is part of **Module 6 · Application Layer & Web**. REST APIs, where tokens are sent in headers, are Lesson 35; attacks like XSS and CSRF are covered properly in Lesson 39.

> 📌 **Asked as (pages we opened, Dec 2026):**
> - **Accenture:** "Describe the steps to implement user authentication using JSON Web Tokens (JWT) in a web application." (placementpreparation.io, Topic 6 Web Development, Q5)
> - **Tech Mahindra:** "What is the difference between session storage and local storage?" and "Explain the concept of authentication versus authorization." (placementpreparation.io, T6 Web Development, Q5 and Q6)
> - **Cognizant GenC:** "Explain how to use local storage in a web application to store user preferences." (placementpreparation.io, Topic 7 Web Development, Q5)
> - **CN list:** "What are cookies, and how are they different from sessions?" (Masai School Q27)
> - **Web / backend lists:** "What Is the Difference Between Cookies, localStorage, and sessionStorage?" (GUVI web developer Q19) · "What Is the Difference Between Authentication, Authorization, Sessions, and Tokens?" (GUVI Q49) · "What Security Attributes Can Be Added to Cookies?" (GUVI Q32) · "Explain cookies and sessions." (KnowledgeHut Q8) · "What is a session, and how is it different from a cookie?" (Internshala backend Q10) · "What is a cookie?" / "What is a session in web applications?" / "What is token-based authentication?" / "Explain how JWT (JSON Web Token) works." (Unstop backend Q17, Q16, Q18, Q34) · "What is Token-based Authentication? What is JWT?" (GeeksforGeeks backend Q25) · "What is the difference between JWT and session-based authentication?" (Final Round AI JWT Q26) · "Is the payload of a JWT encrypted?" (Interview Coder JWT Q3)
> - **Exams:** GATE CS 2015 (Set 2): "Which one of the following statements is NOT correct about HTTP cookies?" · RRB NTPC CBT-I 2021: "A small text file created by a website that is stored in the user's computer temporarily for that session is called ___" (both on Testbook)

> ⚖️ **Honest importance check:** in the **11 networking (CN) question lists** we opened, only **one** (Masai School) asks about cookies or sessions. In **web-development and backend** lists it is one of the most common topics, and three company prep pages ask it in their **web development** sections (Accenture, Tech Mahindra, Cognizant GenC). So: **🟡 for a pure CN interview, 🔴 if your resume has a web project or you apply for web / full-stack roles.** These are third-party prep sites, not the companies themselves.

---

## 1. What is it?

### 1.1 The problem: HTTP is stateless 🔴
- **Stateless** = the server treats every request as **new**. It does not remember the previous request, even from the same browser. RFC 9110 (the HTTP standard) calls HTTP "a stateless application-level protocol".
- So after you log in, your **next** request ("show my cart") arrives with no memory of the login. The server asks: "Who are you?"
- We need something that the browser **sends with every request** to say "it's me, I already logged in". That is the job of cookies, sessions and tokens.

### 1.2 Three words, one line each 🔴

| Word | What it is | Where it lives |
|---|---|---|
| **Cookie** | A small piece of data (`name=value`) that the **server** asks the **browser** to store and send back with later requests (MDN) | In the **browser** (the "cookie jar") |
| **Session** | The user's login data kept **on the server**, found by a long random **session ID**. The ID usually travels in a cookie | Data on the **server** (memory, database or **Redis**); only the ID is in the browser |
| **Token** | A string the server gives you after login that **proves who you are**; you send it with each request. A **JWT** is a **signed** token that carries your user info inside it | In the **client** (a cookie, or JavaScript storage), sent in a **cookie** or the **`Authorization`** header |

> 💡 **The key insight:** a cookie is a **way to carry data** in the browser. A session and a token are **two ways to remember the logged-in user**. A session ID usually rides **in** a cookie, and a JWT can also ride in a cookie. So "cookie vs session vs token" is not three competing things; it is "**what** is remembered and **where**".

---

## 2. Why do we need it? 🔴
MDN lists three uses of cookies:
1. **Session management:** login status, shopping cart, game scores: "anything the server should remember".
2. **Personalization:** language, dark/light theme.
3. **Tracking:** recording and analysing what users do (mostly third-party cookies, section 3.3).

Without any of these, you would have to type your password on **every page**, and your cart would empty every time you clicked a link.

---

## 3. How does it work?

### 3.1 Cookies: `Set-Cookie` and `Cookie` 🔴

```
 Browser (Asha)                                       Server (shop.example)
   │── POST /login  (username, password) ─────────────►│ checks the password ✔
   │◄── 200 OK                                         │
   │    Set-Cookie: SID=31d4d96e407aad42; Path=/; Secure; HttpOnly
   │    (browser saves SID in its cookie jar for shop.example)
   │                                                   │
   │── GET /cart                                       │
   │    Cookie: SID=31d4d96e407aad42  ────────────────►│ "SID 31d4… = Asha" ✔
   │◄── 200 OK  (Asha's cart, 2 items)                 │
 (example cookie from RFC 6265, section 3.1)
```

- RFC 6265 (the cookie standard): "Using the Set-Cookie header field, an HTTP server can pass name/value pairs and associated metadata (called cookies) to a user agent. When the user agent makes subsequent requests to the server, the user agent uses the metadata and other information to determine whether to return the name/value pairs in the Cookie header."
- **`Set-Cookie`** is a **response** header (server → browser), one header **per cookie**. **`Cookie`** is a **request** header (browser → server) that carries **all** matching cookies: `Cookie: SID=31d4…; theme=dark`.
- The browser sends cookies **automatically** to the site that set them (matching domain and path), on **every** request: pages, images, form posts, `fetch()` calls. It never sends shop.example's cookie to news.example.
- **Size:** about **4 KB per cookie** (RFC 6265 asks browsers to support at least 4096 bytes per cookie, at least 50 cookies per domain and 3000 in total; MDN: "usually 4KB"). So cookies hold **small** values like an ID, not whole data.
- **JavaScript** can read cookies with `document.cookie`, **unless** the cookie is `HttpOnly` (section 3.2).
- **Delete a cookie:** the server sends the same cookie again with `Max-Age=0` or an `Expires` date in the past (MDN: "A zero or negative number will expire the cookie immediately"; RFC 6265 shows the past-date way).

### 3.2 Cookie attributes 🔴 (asked as "What security attributes can be added to cookies?", GUVI Q32)

```
Set-Cookie: SID=31d4d96e407aad42; Path=/; Secure; HttpOnly; SameSite=Lax
Set-Cookie: theme=dark; Max-Age=31536000; Path=/
            └ name=value ┘ └────────── attributes (instructions for the browser) ──────────┘
```

| Attribute | What it tells the browser | Remember it as |
|---|---|---|
| `Expires=<date>` | Delete the cookie at that date and time | "Persistent cookie until a date" |
| `Max-Age=<seconds>` | Delete after N seconds (`31536000` = 1 year). If both are set, **Max-Age wins** (RFC 6265, MDN) | "Persistent cookie for N seconds" |
| *(neither)* | A **session cookie**: deleted when the browser session ends | "Gone when you close the browser" |
| `Domain=example.com` | Also send to **subdomains** (shop.example.com, api.example.com). If omitted, only the **exact host** that set it gets it ("host-only cookie") | "Who receives it" |
| `Path=/cart` | Only send for URLs under `/cart` | "Which pages receive it" |
| `Secure` | Only send over **HTTPS** (Lesson 32), never plain HTTP | "Never in clear text" |
| `HttpOnly` | **JavaScript cannot read it** (`document.cookie` won't show it); it is still sent with requests | "Safe from stolen-by-script (XSS)" |
| `SameSite=Strict` | Only send when the request comes **from the same site**. Even clicking a link from another site arrives **without** it | "Strictest CSRF protection" |
| `SameSite=Lax` | Same site, **plus** cross-site **top-level navigations** with a **safe method** (clicking a link to the site). **Not** on cross-site `POST`s, images or frames | "Balanced; Chrome's default when SameSite is missing" |
| `SameSite=None` | Send on **all** cross-site requests. **Must** also have `Secure` | "Needed for third-party use" |

- **SameSite default:** Chrome has treated a cookie **without** SameSite as `Lax` since 2020 (introduced in Chrome 80 and fully rolled out later that year); MDN says "some browsers" do this. OWASP: set it explicitly and "not rely on the browser-default value".
- **Good login cookie** (OWASP Session Management Cheat Sheet): `Secure`, `HttpOnly`, `SameSite=Strict` or `Lax`, no `Domain`, narrow `Path`, and non-persistent unless "remember me" is needed.
- 🟢 Cookie names starting with `__Host-` must be `Secure`, `Path=/` and have no `Domain` (MDN): a "locked" cookie.

### 3.3 Types of cookies 🟡 (🟢 for third-party)

| Type | Meaning | Example |
|---|---|---|
| **Session cookie** | No `Expires` / `Max-Age`; deleted when the browser session ends (browsers with "restore session" may keep it) | A banking login cookie |
| **Persistent (permanent) cookie** | Has `Expires` or `Max-Age`; survives closing the browser | "Remember me", theme, language |
| **First-party cookie** 🟢 | Set by the site **in the address bar** (MDN: domain and scheme match the page) | shop.example's own login cookie |
| **Third-party cookie** 🟢 | Set by a **different** site embedded in the page (ads, trackers, widgets) | An ad network's cookie seen on many sites |

- 🟢 **Third-party cookies today:** Firefox, Safari and Brave block or isolate them **by default**; Chrome does **not** block them by default (only in Incognito, or if the user turns it on). Google dropped its plan to remove them in 2024–2025 and kept a user choice.
- ⚠️ **"Session cookie" ≠ "server-side session".** A session cookie is about **lifetime** (dies with the browser). A server-side session (3.4) is about **where data is stored**. A session ID is often kept in a session cookie, which is why the words get mixed up.

### 3.4 Server-side sessions 🔴

```
 1. Login OK   → server creates a session:   SID 31d4d96e407aad42 → { user: "Asha", cart: 2 items }
                                              (stored in memory, a database or Redis)
 2. Response   → Set-Cookie: SID=31d4d96e407aad42; Secure; HttpOnly; SameSite=Lax
 3. Every request → Cookie: SID=31d4…  → server looks up SID in the store → "Asha"
 4. Logout     → server DELETES the session from the store (and clears the cookie)
                 → the old SID is now useless, even if someone copied it
```

- **Session ID** = a long **random**, **meaningless** string. OWASP: at least **64 bits of entropy** and "meaningless to prevent information disclosure". It contains **no** user data; it is only a key to look up the data on the server.
- **Stateful:** the server must **store** every active session and look it up on **every** request.
- **Logout = delete the session on the server.** OWASP: "the web application must invalidate the session at least on server side." Just deleting the cookie in the browser is not enough.
- **New ID after login** (OWASP: "mandatory to prevent session fixation attacks"): the server **regenerates** the session ID when the user logs in.
- **Timeouts:** sessions also end after inactivity. OWASP's typical idle timeouts: **2–5 minutes** for high-value apps (banking), **15–30 minutes** for low-risk apps.
- **Real cookie names:** PHP `PHPSESSID` (php.net), Java servlets `JSESSIONID` (Jakarta Servlet spec), Node.js Express `connect.sid` (express-session).
- **Many servers?** If sessions live in one server's memory, the next request may hit **another** server that has no idea who you are. Two fixes (roadmap.sh): **sticky sessions** (the load balancer sends the same user to the same server) or a **shared session store** such as **Redis** that all servers read. express-session warns that its default in-memory store "is purposely not designed for a production environment". Load balancers are Lesson 41.

### 3.5 Tokens and JWT 🔴

- **Token** = a string the server issues after login. The client sends it with each request; the server **checks it** instead of looking up a session.
- **JWT** (JSON Web Token, RFC 7519): "a compact, URL-safe means of representing claims to be transferred between two parties." A **claim** = one fact about the user, like `"sub": "user42"` or `"role": "student"`. RFC 7519 suggests saying JWT like the word "jot"; most people say "J-W-T".

**Structure: `header.payload.signature`**, three **Base64URL**-encoded parts joined by dots (RFC 7515):

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 . eyJzdWIiOiJ1c2VyNDIi…fQ . y-DyZVZTSX7NbXAUDKzuPitwyMmL_0AKFjPhdZVd6RY
└──────────── header ───────────────┘   └──── payload ────┘    └─────────────── signature ───────────────┘

header  (decoded): {"alg":"HS256","typ":"JWT"}            ← which algorithm signed it
payload (decoded): {"sub":"user42","name":"Asha","role":"student",
                    "iat":1767225600,"exp":1767226500}    ← the claims (issued 1 Jan 2026 00:00 UTC, expires 15 min later)
signature        : HMAC-SHA256( header + "." + payload, secret key )   ← proves nobody changed the first two parts
(a real token, computed for this lesson with a demo secret)
```

| Part | Contains | Who can read it? |
|---|---|---|
| **Header** | `alg` (e.g. `HS256`), `typ` (`JWT`) | **Anyone**: it is only encoded |
| **Payload** | Claims: `sub` (who), `iat` (issued at), `exp` (expires), `iss` (issuer), `aud` (audience), plus your own (`role`) | **Anyone**: it is only encoded |
| **Signature** | A cryptographic signature over header + payload | Only the server (with the key) can **create** a valid one |

- **Base64URL is encoding, NOT encryption.** OWASP JWT Cheat Sheet: "The payload is only base64url encoded, not encrypted, so anyone who obtains the token can read every claim." So **never put passwords or secrets in a JWT**. (Encrypted JWTs exist, called **JWE** 🟢, but a normal JWT is only **signed**.)
- **Signed = tamper-proof.** If someone edits the payload (`"role":"student"` → `"admin"`), the signature no longer matches and the server **rejects** the token. Signing protects **integrity**, not **secrecy**.
- **Algorithms** 🟡: **HS256** = "HMAC using SHA-256" (one shared **secret** key signs and verifies). **RS256** = RSA signature with SHA-256 (a **private** key signs, the **public** key verifies; good when many services must verify). Both from RFC 7518. Hashing and keys are Lesson 37.
- 🟢 **`alg: none`**: RFC 7519 allows "Unsecured JWTs" with no signature. A server must **never** accept them for login (old libraries did, and attackers forged tokens).

### 3.6 Token-based login: Bearer, stateless, access and refresh tokens 🟡

```
 1. POST /login (username, password) ──────────────► Auth server: password OK
 2. ◄── { access_token: "eyJ…", refresh_token: "…" }   (access token = JWT, expires in 15 min)
 3. GET /api/orders
    Authorization: Bearer eyJhbGciOi…  ─────────────► API server: check signature ✔, check exp ✔
                                                       → no database lookup needed (stateless)
 4. 15 min later: GET /api/orders with the old token ─► 401 Unauthorized (token expired)
 5. POST /refresh  (refresh_token) ────────────────► Auth server → new access token
```

- **`Authorization: Bearer <token>`** (RFC 6750). "Bearer" = whoever **holds** the token can use it, like cash. So: always over **HTTPS** (RFC 6750: clients "MUST always use TLS"), and keep tokens **short-lived** (RFC 6750: "one hour or less").
- **Stateless:** the server verifies the **signature** and `exp`; it does not need to store or look up anything. Any server with the key can verify, which makes **scaling** across many servers easy. This is why mobile apps and APIs (Lesson 35) like tokens.
- **The big drawback: logout / revocation.** A signed JWT stays valid **until it expires**, even after the user logs out. Fixes: short-lived **access tokens** + a **refresh token** the server can revoke, or a **denylist** of revoked token IDs (`jti` claim), which brings back some state.
- **Access token vs refresh token** (RFC 6749):

| Access token | Refresh token |
|---|---|
| Sent with **every** API request (`Authorization: Bearer …`) | Sent **only** to the auth server's refresh endpoint |
| **Short-lived** (minutes; RFC 6750: one hour or less) | **Longer-lived** (days or weeks), can be **revoked** on the server |
| If stolen: useful only until it expires | If stolen: dangerous, so store it most carefully |
| RFC 6749: "credentials used to access protected resources" | RFC 6749: "used to obtain a new access token when the current access token becomes invalid or expires" |

- **401 vs 403** (RFC 9110; status codes are Lesson 31): **401 Unauthorized** = "lacks valid authentication credentials" (not logged in / token expired). **403 Forbidden** = "understood the request but refuses to fulfill it" (logged in, but not allowed).

### 3.7 Cookies vs localStorage vs sessionStorage 🔴 (web interviews)

```
 Browser for shop.example
 ┌──────────────────────┬──────────────────────────┬──────────────────────────┐
 │ 🍪 Cookies            │ 🗄️ localStorage            │ 🗂️ sessionStorage          │
 │ ~4 KB each           │ ~5 MiB per origin         │ ~5 MiB per origin          │
 │ SENT with requests ✔ │ never sent automatically  │ never sent automatically   │
 │ expiry set by server │ stays until deleted       │ deleted when TAB closes    │
 │ HttpOnly hides it    │ any JS on the page reads it│ any JS on the page reads it│
 └──────────────────────┴──────────────────────────┴──────────────────────────┘
```

| | Cookies | localStorage | sessionStorage |
|---|---|---|---|
| Size | ~4 KB per cookie | ~5 MiB per origin (MDN) | ~5 MiB per origin (MDN) |
| Lifetime | Session, or until `Expires`/`Max-Age` | **Until deleted** (survives closing the browser) | Until the **tab** is closed |
| Shared across tabs? | Yes (same site) | Yes (same origin) | **No**: one tab only (MDN: "partitioned by browser tabs and by origin") |
| Sent to the server? | **Yes, automatically** with every matching request | **No** (your JS must send it) | **No** |
| Readable by JavaScript? | Yes, **unless HttpOnly** | Yes, always | Yes, always |
| Set by | Server (`Set-Cookie`) or JS | JS only (`localStorage.setItem`) | JS only (`sessionStorage.setItem`) |
| Good for | Session IDs, auth tokens (HttpOnly), small server-needed data | Non-sensitive preferences: theme, language, draft text | Temporary one-tab data: a multi-step form |

- MDN: for general client-side storage, modern apps should use **Web Storage** (localStorage, sessionStorage) or IndexedDB, which "never send data to the server", rather than cookies.
- **OWASP HTML5 Cheat Sheet:** "Do not store session identifiers in local storage as the data is always accessible by JavaScript." and "Cookies can mitigate this risk using the httpOnly flag." Also: use sessionStorage instead of localStorage if the data need not persist.
- **Cognizant's question** ("use local storage to store user preferences"): `localStorage.setItem('theme', 'dark')` when the user picks a theme, `localStorage.getItem('theme')` when the page loads. Fine for a theme; **never** for passwords or tokens you can't afford to lose.

### 3.8 Security awareness: XSS, CSRF and where to keep tokens 🟢 (details in Lesson 39)

- **XSS (cross-site scripting):** an attacker gets **their JavaScript to run on your page** (GUVI: "untrusted data executes as code in another user's browser"). That script can read **localStorage**, **sessionStorage** and **non-HttpOnly cookies**, and send your token to the attacker. **Defence:** escape output / validate input (Lesson 39), and keep session IDs in **HttpOnly** cookies so scripts can't read them.
- **CSRF (cross-site request forgery):** a page on **evil.example** makes **your** browser send a request to **bank.example** (for example a hidden form that transfers money). Because the browser attaches bank cookies **automatically**, the bank thinks it was you. RFC 6265 calls this the "ambient authority" problem. **Defences:** `SameSite=Lax`/`Strict` cookies, plus **CSRF tokens** (OWASP: SameSite "does not replace a proper CSRF defense"; the synchronizer token pattern is "one of the most popular and recommended methods").
- **Tokens in the `Authorization` header** are **not** attached automatically by the browser, so a forged cross-site request does not carry them (OWASP: "browser requests automatically include all cookies"). But a token in localStorage is exposed to **XSS**. Okta: "CSRF attacks are only possible with cookie-based session handling".
- **So where should a web app keep a token?** There is **no perfect place**; it is a trade-off:

| Store the token in… | XSS can steal it? | CSRF risk? |
|---|---|---|
| localStorage / sessionStorage | **Yes** | No (not sent automatically) |
| HttpOnly + Secure + SameSite cookie | **No** (JS can't read it) | Reduced by SameSite; add a CSRF token |

  Common advice (OWASP, Interview Coder): prefer an **HttpOnly, Secure, SameSite** cookie for session IDs and long-lived tokens, and keep access tokens short-lived. Note: XSS can still **make requests as you** from your own page, so preventing XSS matters most (OWASP: "XSS can defeat all CSRF mitigation techniques").

### 3.9 "Login with Google": OAuth 2.0 🟢
- **OAuth 2.0** (RFC 6749) "enables a third-party application to obtain **limited access** to an HTTP service". It is about **authorization** (what an app may access, e.g. "read your Google contacts").
- "Login with Google" uses **OpenID Connect**, "a simple identity layer on top of the OAuth 2.0 protocol". It gives the app an **ID token**, which is a **JWT**.
- You never give your Google password to the app; Google gives the app a **token**.

---

## 4. Real-world example
**Shopping on a website (session in a cookie):**
1. You log in to an e-commerce site. The server creates a session `{user: you, cart: []}` in Redis and sends `Set-Cookie: SID=…; Secure; HttpOnly; SameSite=Lax`.
2. You add items; every click sends `Cookie: SID=…`; the server updates your cart in the session.
3. You click **Logout**: the server deletes the session; the cookie is now useless.

**A mobile banking or UPI-style app (tokens):** the app logs in once, gets a short-lived **access token** and a **refresh token**, sends `Authorization: Bearer …` on every API call over HTTPS, and silently refreshes the access token when it expires. Okta notes that tokens "can be seamlessly implemented on mobile platforms". (This describes the common pattern; we did not check any specific bank's app.)

**Dark mode on a blog (localStorage):** the theme choice is saved in `localStorage`, so it survives closing the browser and is never sent to the server.

**Everyday analogy:**
- **Session** = a **cloakroom ticket**: you hold a number; your coat (data) stays with the cloakroom (server). Lose the ticket, or the cloakroom closes, and it's over.
- **JWT** = a **signed, laminated ID card**: all your details are printed on it and anyone can read them, but nobody can change them without breaking the official seal. The guard checks the seal, not a register.
- **Cookie** = the **pocket** your browser keeps these in, which it shows automatically at every visit to that shop.

---

## 5. Practical relevance (for a software engineer)
- **See them yourself:** browser DevTools → **Application → Storage → Cookies** shows Name, Value, Domain, Path, Expires / Max-Age, Size, HttpOnly, Secure, SameSite (Chrome DevTools docs). The same panel shows Local storage and Session storage.
- **Choosing an approach:**
  - Classic website (server renders pages, one backend): **session ID in an HttpOnly cookie**. Easy logout, easy to revoke.
  - Many microservices / mobile app / public API: **tokens (JWT)**, short-lived access token + refresh token. No shared session lookup; any service can verify.
- **Interview line:** GUVI Q49: the right choice "depends on the threat model, scalability, revocation requirements, and application architecture". Never say "JWT is always better".
- **Common bugs:** forgetting `Secure` (cookie leaks over HTTP), forgetting `HttpOnly` (XSS can steal the session), storing the token in localStorage "because it's easy", putting secrets in a JWT payload, not invalidating the session on logout, not regenerating the session ID after login, `SameSite=None` without `Secure` (browsers reject it).
- **Load balancing:** in-memory sessions break when you add servers; use Redis or sticky sessions (Lesson 41).

---

## 6. Important differences

### 6.1 Cookie vs session vs token 🔴 (most asked comparison)

| | **Cookie** | **Session (server-side)** | **Token (JWT)** |
|---|---|---|---|
| What is it? | Small `name=value` stored by the browser | User data stored on the server, keyed by a session ID | Signed string that carries the user's claims |
| Where is the data? | Browser | **Server** (memory, DB, Redis) | **Inside the token** (held by the client) |
| What does the browser hold? | The cookie itself | Only the **session ID** (usually in a cookie) | The **whole token** (cookie or JS storage) |
| How is it sent? | Automatically, `Cookie` header | Session ID in the `Cookie` header | `Authorization: Bearer …` (or in a cookie) |
| State on the server? | — | **Stateful**: server stores every session | **Stateless**: server only verifies the signature |
| Size | ~4 KB max | ID is small; data size not limited by the cookie | Grows with the claims (our example: 189 characters) |
| Logout / revoke | Delete or expire the cookie | **Easy**: delete the session on the server | **Hard**: valid until `exp`; needs short expiry, refresh tokens or a denylist |
| Scaling to many servers | — | Needs a shared store (Redis) or sticky sessions | Easy: any server with the key can verify |
| Readable by the user? | Yes (unless HttpOnly hides it from JS) | Data is not visible to the client | **Payload is readable** (only encoded) |
| Typical use | Preferences, carrying session IDs/tokens | Classic websites, banking portals | APIs, mobile apps, microservices, single sign-on |

### 6.2 Session-based vs JWT (token-based) authentication 🔴

| Session-based | JWT-based |
|---|---|
| Server keeps state (who is logged in) | Server keeps no session state |
| Every request = a lookup in the session store | Every request = a signature check (CPU only) |
| Logout is immediate (delete session) | Logout waits for expiry unless you add a denylist |
| Works best with browsers (cookies) | Works for browsers, mobile apps and service-to-service calls |
| Session ID reveals nothing | Payload is readable by anyone holding the token |

### 6.3 Cookies vs localStorage vs sessionStorage 🔴
See the table in 3.7. One line: **cookies are sent to the server automatically and can be HttpOnly; localStorage persists until deleted; sessionStorage dies with the tab; both storages are JS-only, never sent automatically, about 5 MiB.**

### 6.4 Authentication vs authorization 🟡 (Tech Mahindra, GUVI Q49, GeeksforGeeks Full Stack Q20, Unstop backend Q14)

| Authentication (AuthN) | Authorization (AuthZ) |
|---|---|
| **Who are you?** Verifies identity | **What are you allowed to do?** Checks permissions |
| Login with password, OTP, Google | "Only admins can delete users" |
| Comes first | Comes after authentication |
| Failure → **401 Unauthorized** | Failure → **403 Forbidden** |
| Result: a session or a token | Uses the role/claims in the session or token |

### 6.5 Session cookie vs persistent cookie 🟡
Session cookie: no `Expires`/`Max-Age`, gone when the browser session ends. Persistent: has `Expires`/`Max-Age`, survives restarts ("remember me").

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"HTTP is stateless, so websites use cookies, sessions or tokens to remember a user. A cookie is a small piece of data the server stores in the browser with Set-Cookie, and the browser sends it back on every request. A session keeps the user's data on the server and gives the browser only a random session ID, usually in a cookie. A token, like a JWT, is a signed string that carries the user's identity itself, so the server can verify it without storing anything."

### 🗣️ 30-second answer: "What is the difference between cookies, sessions and tokens?"
"They solve the same problem: HTTP doesn't remember users. A cookie is the browser-side storage: the server sets it with a Set-Cookie header and the browser automatically sends it back, up to about 4 KB, and with flags like HttpOnly, Secure and SameSite for security. A session is server-side: after login the server stores my data, say in Redis, and puts only a random session ID in a cookie. It's stateful, so logout is easy: just delete the session. A token, usually a JWT, is header dot payload dot signature. The payload is only Base64 encoded, so anyone can read it, but the signature stops anyone changing it. The client sends it in the Authorization Bearer header, and the server just verifies the signature, so it's stateless and scales well, but it can't be revoked easily before it expires, which is why we use short-lived access tokens with refresh tokens."

### ❓ Most asked questions (ordered by how many pages we found them on)
1. **What is the difference between a cookie and a session? / Explain cookies and sessions.** (8 pages: Masai Q27, KnowledgeHut Q8, Internshala Q10, Unstop backend Q16, roadmap.sh, GeeksforGeeks Node.js Q61, the dev.to interview story, Testbook MCQ) Cookie: small data stored in the **browser**, sent automatically, ~4 KB. Session: data stored on the **server**, found by a session ID that is usually kept in a cookie. Session data is safer and larger; logout deletes it on the server.
2. **Cookies vs localStorage vs sessionStorage? / sessionStorage vs localStorage?** (7 pages: Tech Mahindra page, Cognizant GenC page, GUVI Q19, GeeksforGeeks Full Stack Q140, Simplilearn Q32, Edureka web developer Q8, KnowledgeHut Q9; plus "HTML5 web storage" on 3 more) Cookies: ~4 KB, sent with every request, can be HttpOnly, expiry by server. localStorage: ~5 MiB, persists until deleted, JS-only. sessionStorage: ~5 MiB, one tab, cleared on tab close.
3. **What is JWT / token-based authentication? How does it work?** (6 pages: Accenture page, GeeksforGeeks backend Q25, Unstop backend Q18 + Q34, Final Round AI Q1–3, Interview Coder Q1–2, dev.to story) After login the server signs a token (header.payload.signature) and gives it to the client; the client sends it with each request (`Authorization: Bearer`); the server verifies the signature and expiry.
4. **What is a cookie?** (4 interview lists: Unstop backend Q17, GeeksforGeeks backend Q6, Full Stack Q117, JavaScript Q150; plus GATE 2015, RRB NTPC 2021 and Testbook MCQs) A small `name=value` the server sends with `Set-Cookie`; the browser stores it and returns it in the `Cookie` header; used for sessions, personalization and tracking.
5. **Session-based vs JWT authentication (stateful vs stateless)?** (5 pages: GUVI Q49, Final Round AI Q26, Interview Coder Q24, dev.to story, roadmap.sh) Session: server stores state, easy logout, needs a shared store to scale. JWT: no server state, easy to scale, payload readable, hard to revoke.
6. **Authentication vs authorization?** (5 pages: Tech Mahindra page, GUVI Q49, GeeksforGeeks Full Stack Q20, Unstop backend Q14, GeeksforGeeks Node.js Q62) Who you are vs what you may do; 401 vs 403.
7. **How do you log out / revoke a JWT?** (3 pages: Interview Coder Q19 and Q27, Final Round AI Q21, GUVI Q67) Short-lived access tokens + revocable refresh tokens, or a denylist; deleting it on the client alone does not make it invalid.
8. **What are XSS and CSRF? How do you prevent them?** 🟢 (3 pages: GUVI Q47 and Q48, KnowledgeHut Q16, Interview Coder Q29–30) XSS: attacker's script runs on your page, steals readable tokens → HttpOnly, escaping. CSRF: another site uses your cookies → SameSite + CSRF tokens. (Lesson 39.)
9. **What security attributes can you add to cookies?** (2 pages: GUVI Q32, Interview Coder Q31) Secure, HttpOnly, SameSite, plus Domain, Path, Max-Age/Expires.
10. **Where should you store a JWT on the client?** (2 pages: Final Round AI Q16, Interview Coder Q28) Trade-off: localStorage is open to XSS; HttpOnly cookie is safe from XSS reading but needs CSRF protection. Common advice: HttpOnly + Secure + SameSite cookie.
11. **Access token vs refresh token? How do you handle expiry?** (2 pages: Final Round AI Q10, Q13, Q23; Interview Coder Q22) Short-lived access token on every request; long-lived refresh token only to get a new access token.
12. **Is the JWT payload encrypted?** (2 pages: Interview Coder Q3, Final Round AI Q7 "decode a JWT without verifying it") No. Base64URL-encoded only; signed, not encrypted.
13. **What is OAuth?** 🟢 (2 pages: GUVI Q50, Unstop backend Q31) Delegated authorization; "Login with Google" adds OpenID Connect.

### 🔁 Follow-up questions
- **Why is HTTP stateless, and is that bad?** Each request is independent; it keeps servers simple and scalable. State is added on top with cookies/sessions/tokens.
- **Where is the session ID stored?** In a cookie in the browser (OWASP recommends limiting session ID tracking to cookies; IDs in URLs can leak).
- **What if the user disables cookies?** Session tracking can fall back to putting the ID in the URL (URL rewriting, e.g. Java's `jsessionid`), but OWASP warns this "might disclose the session ID". Token apps can use the Authorization header.
- **Can a JWT be stored in a cookie?** Yes. Cookie is the carrier; JWT is the content.
- **What happens if a JWT is stolen?** The thief can use it until it expires (it's a bearer token). Hence HTTPS, short expiry, HttpOnly storage.
- **Why must the session ID be random?** If it were guessable (1, 2, 3…), an attacker could guess someone else's session. OWASP: at least 64 bits of entropy.
- **Why regenerate the session ID after login?** To stop **session fixation** (an attacker plants a known ID before you log in).
- **Is JWT more secure than sessions?** Not automatically. It's a different trade-off (stateless vs revocable).
- **What does `exp` mean?** RFC 7519: the time "on or after which the JWT MUST NOT be accepted".
- **HS256 vs RS256?** Shared secret (HMAC) vs private-sign / public-verify (RSA).
- **What is a third-party cookie?** A cookie from a different site than the one in the address bar (ads, trackers); many browsers block them by default.

### ⚠️ Common mistakes
- "The JWT is encrypted." It is **signed**, only **Base64URL-encoded**; anyone can read the payload.
- "Base64 is encryption." It is a reversible **encoding** with no key.
- "Session data is stored in the cookie." Only the **session ID** is; the data is on the server.
- "Session cookie = server-side session." One is about **lifetime**, the other about **where data lives**.
- "Cookies vs tokens: pick one." A token can be stored **in** a cookie.
- "Deleting the JWT on the client logs the user out everywhere." The token stays valid until `exp`.
- "localStorage is sent to the server like cookies." It is **never** sent automatically.
- "sessionStorage is shared by all tabs." It is **per tab**.
- "HttpOnly encrypts the cookie." It only hides it from **JavaScript**; `Secure` keeps it off plain HTTP.
- "SameSite=None works alone." It **must** be combined with `Secure`.
- "A cookie is a program/virus." It is **data**, not code (GATE 2015).

---

## 8. GATE / Govt exam corner 🎯
This topic is **mainly for interviews**. In exams it appears as **basic cookie MCQs**; we found **no** JWT or session questions in the exam pages we opened, and no cookie question in the IBPS SO IT pages we opened.
- **GATE CS 2015 (Set 2):** "Which one of the following statements is NOT correct about HTTP cookies?" → **"A cookie is a piece of code that has the potential to compromise the security of an Internet user."** (Cookies are data, not code.) The true statements: a cookie enters through an **HTTP header**, has an **expiry date and time**, and **can track browsing** at a site.
- **RRB NTPC CBT-I (8 Jan 2021):** "A small text file created by a website that is stored in the user's computer temporarily for that session is called ___" → **cookie** (options: malware, bug, cookie, cache).
- **Testbook cookie MCQs** (no exam named on the page): "___ cookies remain even after the web browser is closed" → **Permanent**; "The ___ technique is used to identify a user who revisits a website" → **Cookies**; "Cookies are used to do which of the following?" (store ID/password for later logons, shopping carts, track web activity) → **All of the above**; false statement: "Maximum storage capacity of a cookie is **16kb**" (it is about **4 KB**).
- **Facts to remember:** HTTP is **stateless**; cookies are set by the **`Set-Cookie` response header** and returned in the **`Cookie` request header**; standard **RFC 6265**; ~**4096 bytes** per cookie, ≥50 per domain, ≥3000 total (RFC minimums); **Max-Age beats Expires**; no Expires/Max-Age → **session cookie**.
- **JWT facts:** 3 parts separated by **2 dots**; **Base64URL** (no `=` padding, uses `-` and `_`); **HS256 = HMAC with SHA-256**; standard **RFC 7519**; Bearer tokens **RFC 6750**; OAuth 2.0 **RFC 6749**.
- **Small numericals:**
  - `Max-Age=86400` → the cookie lives **1 day** (86400 s = 24 × 60 × 60).
  - `iat = 1767225600`, `exp = 1767226500` → token lifetime = **900 s = 15 minutes**.
  - Base64 turns every 3 bytes into 4 characters (6 bits per character). A 32-byte HMAC-SHA256 signature = 256 bits → ⌈256 ÷ 6⌉ = **43 characters** without padding (our example signature has 43). The 27-byte header `{"alg":"HS256","typ":"JWT"}` → ⌈27 × 8 ÷ 6⌉ = **36 characters** (`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`).

---

## 9. Watch it visually
- **[MDN: Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)**: the clearest reference, with real `Set-Cookie` / `Cookie` headers, lifetimes, Secure, HttpOnly, SameSite and third-party cookies. Most of section 3 is checked against it.
- **[jwt.io debugger](https://jwt.io/)**: paste a JWT and instantly see the decoded header and payload, and check the signature with a secret. Try our example token. ⚠️ Paste only sample tokens, never a real login token.
- **[web.dev: SameSite cookies explained](https://web.dev/articles/samesite-cookies-explained)**: Strict vs Lax vs None with the "follow a link from another site" example.
- **[Chrome DevTools: View, add, edit and delete cookies](https://developer.chrome.com/docs/devtools/application/cookies)**: how to see every cookie of a site with its HttpOnly, Secure and SameSite columns.
- **[YouTube: Fireship, "Session vs Token Authentication in 100 Seconds"](https://www.youtube.com/watch?v=UBUNrFtufWo)**: a fast animated comparison of session cookies and JWTs. Title and channel checked; we did not watch it in full.
- **[YouTube: Hussein Nasser, "JWT - JSON Web Token Crash Course (NodeJS & Postgres)"](https://www.youtube.com/watch?v=T0k-3Ze4NLo)**: a longer, hands-on JWT crash course with code. Title and channel checked; we did not watch it; optional and deeper than interviews need.
- **[OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)**: the security rules quoted in section 3.4 (random IDs, cookie flags, logout, timeouts).

---

## 10. Quick revision
1. **HTTP is stateless** → websites remember you with **cookies** (browser-side, `Set-Cookie` → `Cookie`, ~4 KB, sent automatically).
2. **Attributes:** `Expires`/`Max-Age` (persistent; none = session cookie), `Domain`, `Path`, **`Secure`** (HTTPS only), **`HttpOnly`** (no JS access), **`SameSite`** Strict / Lax / None (None needs Secure).
3. **Session** = data on the **server**, random **session ID** in a cookie; **stateful**; logout = delete the session; scale with Redis or sticky sessions.
4. **JWT** = `header.payload.signature`, **Base64URL-encoded, signed, NOT encrypted**; sent as `Authorization: Bearer`; **stateless**; hard to revoke → short **access token** + **refresh token**.
5. **Storage:** cookies (sent, HttpOnly possible) vs **localStorage** (persists, JS-only) vs **sessionStorage** (one tab). XSS steals what JS can read; CSRF abuses auto-sent cookies (SameSite + CSRF tokens; Lesson 39).

---

## 11. Practice
👉 See [practice.md](practice.md). Try the questions first; answers are not given there.
