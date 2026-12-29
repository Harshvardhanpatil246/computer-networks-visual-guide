<!-- Folder: Lesson 29 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why DNS? People remember names, computers need IP addresses | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#why) |
| 2. A domain name is a path in an upside-down tree, read right to left | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#names) |
| 3. The full lookup when nothing is cached: root → TLD → authoritative (real replies) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#walk) |
| 4. Recursive vs iterative queries: who does the walking? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#recursive) |
| 5. Caching and TTL: the second lookup is almost free | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#cache) |
| 6. Record types: a query asks for a name and a type | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#records) |
| 7. Port 53: UDP for normal lookups, TCP for big answers and zone transfers | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#transport) |
| 📋 **Question bank: 63 questions** (interview, scenarios, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

---

# Lesson 29: DNS (Domain Name System) 🔴 MUST LEARN

## 0. In one line
**DNS** is the Internet's **distributed naming system**: it turns names people remember (`example.com`) into the **IP addresses** computers need, by asking a **tree of servers** (root → top-level domain → the domain's own authoritative servers) and **caching** every answer for a set time (the **TTL**). It is an application layer protocol on **port 53**, mostly over **UDP**.

> Recap: Lesson 5 put DNS in the ports table (53). Lesson 9 showed that every device is reached by its IP address. Lesson 12 named the A and AAAA records. Lesson 24's debugging ladder showed that "ping by IP works but by name fails" means DNS. Lesson 27 explained why DNS prefers UDP. This lesson opens **Module 6 · Application Layer & Web** and explains DNS itself.

> 📌 **Asked as (company pages we opened):**
> - **Capgemini:** "What is DNS, and how does it resolve domain names?" (placementpreparation.io, Computer Networks sample questions)
> - **Tech Mahindra:** "What is DNS? How does it resolve domain names?" (placementpreparation.io, Networking and Protocols)
> - **Accenture:** "What role does a DNS server play in a network?" (placementpreparation.io)
> - **IBM:** "How does a DNS server work and what role does it play in networking?" (placementpreparation.io; the page says networking is "less frequent in IBM ASE interviews compared to OOP and DBMS")
> - **TCS:** "What is DNS?" (PrepInsta, TCS section Q9). FACE Prep: TCS CN questions cover "common protocols such as HTTP, FTP, and DNS".
> - **TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture:** underratedcoder's practice task for these "mass service recruiters" is "explain why DNS uses UDP".
>
> General lists asking "What is DNS?": GUVI Q8 · underratedcoder Q4 · Tecmint Q3 · Simplilearn Q3 · SoftwareTestingHelp Q13, Q48 · Unstop Q10 · Guru99 Q62 · Edureka Q31 · PrepInsta Q8 · PyNet Labs Q9 · Masai School Q22 · Adaface. Govt: the IBPS SO IT syllabus lists DNS under Computer Networks (Oliveboard; Bankersadda). These are third-party prep sites, not the companies themselves.

---

## 1. What is it? 🔴

- **DNS = Domain Name System.** A naming system that maps **domain names** (`example.com`) to **IP addresses**, plus other data (mail servers, aliases, text). Edureka: *"a hierarchical and decentralized system that translates domain names to the numerical IP Addresses"*.
- **Name resolution** = turning a name into an IP address. The program that does it is a **resolver**.
- Works at the **application layer** (Lessons 6, 7). Uses **port 53** (Lesson 5).
- ⚠️ It is the Domain Name **System**, not "Domain Name Server". A **name server** (DNS server) is one server inside the system.

> **The phonebook analogy, used carefully:** Cloudflare calls DNS *"the phonebook of the Internet"*. Good start. But it is **not one book**: no single server has all names, the data is split across many servers in a tree, answers are **cached**, and DNS holds more than "numbers" (mail servers, aliases, text). Say "phonebook", then add "but distributed and cached".

## 2. Why do we need it? 🔴

- People can't remember `104.20.23.154` for every site, and a site's IP **changes** when it moves server; the name stays the same.
- **Why not one big list?** Before DNS, every host name was in one central file, `HOSTS.TXT`, that all hosts downloaded. RFC 1034: the network load grew with the **square** of the number of hosts, and organisations had to wait for the central office to make any change. DNS replaced it with a **distributed tree** (GeeksforGeeks Q44: *"Why Is DNS Hierarchical Instead of Centralized?"*): each level knows only the level below, each organisation runs its own names, no single point of failure, and it scales.

## 3. How does it work?

### 3.1 How a domain name is built 🔴

```
                      .  (root)                     ← an empty label, written as a dot
          ┌───────────┼───────────┐
         com         org          in                ← top-level domains (TLDs)
       ┌──┴──┐        │           │
    google  example  wikipedia   gov                ← second-level domains (registered names)
    ┌──┴──┐           │           │
   www   mail         en        india               ← subdomains

   Read right to left:   mail . google . com .     = a fully qualified domain name (FQDN)
```

| Part | Meaning | Example |
|---|---|---|
| **Label** | Each part between dots (≤ 63 characters 🎯) | `mail`, `google`, `com` |
| **Root** | Top of the tree; empty label, shown as the final dot (usually hidden) | `.` |
| **TLD** | Under the root. **Generic** (gTLD) or 2-letter **country-code** (ccTLD). IANA: `.com` generic, run by VeriSign; `.in` country code, managed by NIXI. `.arpa` holds the reverse-lookup tree | `.com`, `.org`, `.in` |
| **Second-level domain** | The name an organisation registers (rents) from a **registrar** | `google.com` |
| **Subdomain** | Any name the owner creates below its domain | `mail.google.com` |
| **FQDN** | The complete name down from the root; RFC 1034 calls a name ending in a dot "absolute" | `www.google.com.` |

- Names are **not case-sensitive** (RFC 1034).
- In `https://www.example.com/login`, only `www.example.com` is the name DNS resolves; the rest is for HTTP (Lesson 31).

### 3.2 The four kinds of DNS servers 🔴

| Server | Its job | Real examples |
|---|---|---|
| **Stub resolver** (your device) | Small DNS client in the OS. Can't walk the tree; sends your question to a recursive resolver and waits. Keeps the OS cache. | Windows **DNS Client service** |
| **Recursive resolver** (textbooks: **local DNS server**) | Does the whole lookup for you, **caches** answers, returns the final answer. Usually given by your network (often via DHCP, Lesson 30). Many home routers just **forward** to the ISP's resolver. | ISP resolver · Google `8.8.8.8`, `8.8.4.4` · Cloudflare `1.1.1.1`, `1.0.0.1` |
| **Root servers** | Serve the root zone; **refer** resolvers to TLD servers. Authoritative only, no recursion. | 13 identities `a`–`m.root-servers.net`, 12 operators |
| **TLD servers** | Serve one TLD; refer to each domain's name servers (hold its **NS** records). | `a.gtld-servers.net` for `.com` (VeriSign) |
| **Authoritative servers** | Hold the domain's records (its **zone**); give the **final answer** from their own data. Every zone must be on **at least two** servers (RFC 1034): **primary** + **secondaries**. | `ns1.google.com` · `elliott.ns.cloudflare.com` (example.com) |

- **Root numbers 🎯:** root-servers.org: *"The 13 root name servers are operated by 12 independent organisations"*; on 29 Dec 2026 *"2060 operational instances"* (anycast, Lesson 12). "13" = 13 **names**, not 13 machines.
- **Recursive vs authoritative** (underratedcoder Q4): the resolver works **for the user**, owns no data, caches, and is at the **start** of a lookup; the authoritative server works **for the domain owner**, holds the data, and is at the **end**.
- **Forwarder 🟢** (Unstop Q71, EDUCBA Q3): a DNS server that passes queries it can't answer to another chosen resolver instead of walking the tree.

### 3.3 The full lookup, step by step 🔴 (most asked: "How does DNS work?")

Nothing cached anywhere (Cloudflare counts "8 steps in a DNS lookup"):

```
 Laptop (stub) ──1 "A of example.com?" (recursive)──► Recursive resolver
                                                         │ 2 ──► Root server         3 ◄── referral: "ask the .com servers"
                                                         │ 4 ──► .com TLD server     5 ◄── referral: "ask example.com's name servers"
                                                         │ 6 ──► Authoritative server 7 ◄── answer: A 104.20.23.154, TTL 300
 Laptop ◄──────────────8 answer (cached at resolver and laptop)───┘
 Then the browser connects to 104.20.23.154 (TCP/QUIC, HTTPS: Lessons 26, 31, 32).
```
(Step 0: the browser and OS check their caches and the hosts file first.)

**Real replies (29 Dec 2026), playing the resolver by hand:**
```
PS> Resolve-DnsName example.com -Server 198.41.0.4 -NoRecursion      # a.root-servers.net
com    NS 172800 Authority l.gtld-servers.net        ← root: referral to .com
PS> nslookup -norecurse -type=A example.com a.gtld-servers.net
Served by: hera.ns.cloudflare.com, elliott.ns.cloudflare.com    ← .com: referral
PS> Resolve-DnsName example.com -Server elliott.ns.cloudflare.com -NoRecursion
example.com    A 300  Answer 104.20.23.154        ← authoritative: the answer
example.com    A 300  Answer 172.66.147.243
```
(Lines trimmed. example.com is reserved for documentation, RFC 2606; its addresses can change.)

### 3.4 Recursive vs iterative queries 🔴 (classic follow-up + GATE)

| | Recursive query | Iterative (non-recursive) query |
|---|---|---|
| Asker wants | The **final answer** | The best answer the server has **now** |
| Server returns | RFC 1034: *"either an error or the answer, but never referrals"* | RFC 1034: *"an error, the answer, or a referral to some other server 'closer' to the answer"* |
| Who walks | The **server** walks for you | The **asker** follows referrals |
| In a real lookup | Device → recursive resolver ("Recursion Desired" bit set) | Resolver → root, TLD, authoritative |

- **Referral** = "ask these servers instead" (Microsoft: *"a list of NS and A RRs for other DNS servers that are closer to the name queried"*).
- **Root servers never recurse.** RFC 2870 §2.5 required them to *"disable recursive lookup"* to *"prevent undue load on the root servers and reduce the chance of their caching incorrect data"* (now RSSAC001 / RFC 7720).
- The **fully recursive chain** (root asks TLD, TLD asks authoritative) is a textbook comparison only. Cloudflare: a typical uncached lookup *"will involve both recursive and iterative queries"*.

```
 Iterative (what really happens)            Recursive chain (textbook)
 Laptop ─recursive─► Resolver               Laptop → Resolver → Root → TLD → Authoritative
   Resolver ⇄ Root  (referral)                       answer travels back along the chain
   Resolver ⇄ TLD   (referral)
   Resolver ⇄ Auth  (answer)
```

### 3.5 Caching and TTL 🔴

| Cache | Who uses it | See / clear |
|---|---|---|
| **Browser** | That browser. Chromium keeps its own host cache ("at least one minute", Eric Lawrence) | `chrome://net-internals/#dns` → Clear host cache |
| **OS** (stub resolver) | All apps on the PC; on Windows also holds the hosts-file entries | `ipconfig /displaydns`, `ipconfig /flushdns` |
| **Recursive resolver** | Everyone using it | Only its operator |

- **TTL** = **seconds** a record may be cached. RFC 1034: *"The TTL describes how long a RR can be cached before it should be discarded."* Set by the domain owner. (Not the IP header TTL, which counts hops, Lesson 24.)
- Real TTLs seen: example.com A = 300 s; gmail.com MX ≈ 2,700 s; root's `.com` referral = 172,800 s (2 days).
- Resolvers also cache TLD server addresses, so the root is asked rarely.
- **"DNS propagation"** (Final Round AI Q8) = **cache expiry**: old answers live until their TTL ends; nothing is pushed.
- **Negative caching 🟡**: "name does not exist" (NXDOMAIN) is cached too (RFC 2308).

| Long TTL | Short TTL |
|---|---|
| Fewer queries, faster, less load, survives short outages | Changes and failovers seen quickly |
| Changes take long to be seen | More queries and load |

> **Deploy tip** (underratedcoder Q27): before moving a site to a new IP, *"Lower it at least one old TTL before the change"*, keep the old server running until old answers expire, then raise the TTL again.

### 3.6 Record types 🔴

| Type | Holds | Real example (29 Dec 2026) |
|---|---|---|
| **A** | Name → **IPv4** | `example.com A 104.20.23.154` |
| **AAAA** ("quad-A") | Name → **IPv6** (RFC 3596, Lesson 12) | `example.com AAAA 2606:4700:90d5:…` |
| **CNAME** | **Alias**: another name for the canonical name | `www.github.com CNAME github.com` |
| **MX** | **Mail server**; preference, **lower = tried first** | `gmail.com MX 5 gmail-smtp-in.l.google.com` (alt1–alt4 at 10–40) |
| **NS** | The domain's **authoritative name servers** | `google.com NS ns1…ns4.google.com` |
| **TXT** | Free **text**: SPF email rules, ownership proofs | `example.com TXT "v=spf1 -all"` |
| **PTR** | **Reverse**: IP → name | `8.8.8.8.in-addr.arpa PTR dns.google` |
| **SOA** 🟢 | **Start of authority**: primary server, admin mailbox, serial, timers | `example.com SOA elliott.ns.cloudflare.com …` |

- **Forward** = name → IP (A/AAAA). **Reverse** = IP → name (PTR). SoftwareTestingHelp: *"Translating the names into numbers or IP addresses is called a Forward lookup"*; *"Translating the IP address to names is called a Reverse lookup."*
- Reverse names live under `in-addr.arpa`, address **written backwards**: RFC 1035's example puts `10.2.0.52` at `52.0.2.10.IN-ADDR.ARPA`. IPv6: `ip6.arpa`. Reverse DNS shows router names in `tracert` (Lesson 24).
- **CNAME rules 🟡:** points to a **name**, never an IP. RFC 1034: *"If a CNAME RR is present at a node, no other data should be present."* The zone's top (`example.com`) needs SOA and NS, so it **can't** be a CNAME; use CNAME for `www`.

### 3.7 Port 53: UDP and TCP 🔴 ("Why does DNS use UDP?")

- RFC 1035: DNS is reachable *"using TCP … on server port 53 … as well as datagram access using UDP … on UDP port 53"*.
- **UDP for normal queries**: RFC 1035: datagrams *"are preferred for queries due to their lower overhead and better performance"*. Small question and answer, one datagram each: **no handshake**, **no connection state**. Reliability from the client: UDP queries *"may be lost, and hence a retransmission strategy is required"*. (Lesson 27 compared TCP and UDP.)
- **TCP when:**
  1. **Big answers**: *"Messages carried by UDP are restricted to 512 bytes … Longer messages are truncated and the TC bit is set in the header."* The client repeats the query over **TCP 53**. 🎯 EDNS (RFC 6891) allows larger UDP sizes; TCP stays the fallback.
  2. **Zone transfers** (AXFR, primary → secondary): RFC 1034: *"TCP or some other reliable protocol must be used for AXFR requests"*.
- RFC 7766: *"Most DNS … transactions take place over UDP"*, and TCP support is *"a REQUIRED part of a full DNS protocol implementation"*.

```
 Normal:     Client ──UDP "A? example.com"──► DNS server ──UDP small answer──► Client
 Too big:    Client ──UDP query──► server ──UDP "TC=1 (truncated)"──► Client
             Client ══TCP handshake + same query══► server ══TCP full answer══► Client
 Zone copy:  Secondary ══TCP AXFR══► Primary ══TCP every record══► Secondary
```

### 3.8 The hosts file 🟡

- A local text file of `IP-address  name` lines checked **before DNS**; affects only that computer.
- Windows `C:\Windows\System32\drivers\etc\hosts` · Linux/macOS `/etc/hosts` (admin/root to edit).
- Order: Linux `hosts: files dns` in `/etc/nsswitch.conf` = files first, then DNS. Windows preloads hosts entries into the DNS client cache (`ipconfig /displaydns` shows them, Microsoft Learn).
- Uses: local dev names (`127.0.0.1 myapp.test`; `.test` reserved, RFC 2606), testing a new server before changing DNS, blocking names. Risk: a wrong or malicious entry silently overrides DNS.

### 3.9 Tools 🔴

Real outputs (Windows, 29 Dec 2026; 192.168.76.135 is this PC's local resolver, a private address):
```
C:\> nslookup example.com
Server:  UnKnown
Address:  192.168.76.135
Non-authoritative answer:            ← from a resolver's cache, not the domain's own server: normal
Name:    example.com
Addresses:  2606:4700:90d5:72db:f2ca:56d:ef6b:ff98
          172.66.147.243
          104.20.23.154

C:\> nslookup -type=mx gmail.com 8.8.8.8
gmail.com   MX preference = 5, mail exchanger = gmail-smtp-in.l.google.com
...
C:\> nslookup www.github.com 1.1.1.1
Name:    github.com
Aliases:  www.github.com              ← CNAME
PS> Resolve-DnsName 8.8.8.8 -Type PTR
8.8.8.8.in-addr.arpa PTR  5790 Answer  dns.google
C:\> nslookup no-such-host-xyz.invalid
*** UnKnown can't find no-such-host-xyz.invalid: Non-existent domain     ← NXDOMAIN
```

| Task | Windows | Linux / macOS |
|---|---|---|
| Look up a name | `nslookup example.com` · `Resolve-DnsName example.com` | `dig example.com` · `host example.com` |
| A record type | `nslookup -type=mx gmail.com` | `dig MX gmail.com` |
| Ask a specific server | `nslookup example.com 8.8.8.8` | `dig @1.1.1.1 example.com` |
| Walk from the root | `Resolve-DnsName … -Server … -NoRecursion` step by step | `dig +trace example.com` |
| View / clear OS cache | `ipconfig /displaydns` · `ipconfig /flushdns` | depends on the system (e.g. `resolvectl`) |
| Which DNS server? | `ipconfig /all` | `resolvectl status` or `/etc/resolv.conf` |

### 3.10 When DNS fails 🔴

> Tecmint Q20: *"If I can ping 8.8.8.8 but DNS lookups fail, the issue is with DNS rather than network connectivity."* (Lesson 24's ladder, rung 4.)

| You see | Means |
|---|---|
| `Ping request could not find host …` | Resolution failed; nothing sent |
| `Non-existent domain` / NXDOMAIN / Chrome `DNS_PROBE_FINISHED_NXDOMAIN` | Lookup finished: "name does not exist" (typo, expired domain, missing record, cached negative answer) |
| `DNS request timed out` | Resolver unreachable or silent (wrong setting, resolver down, port 53 blocked) |
| Works on one PC, not another | Different caches, hosts file, VPN, or resolver |
| Some see the new site, some the old | Caches until TTL ends |

**Checks, nearest first:** `ping 8.8.8.8` (not DNS if this fails) → `ipconfig /all` (which DNS server?) → `nslookup name` vs `nslookup name 8.8.8.8` → `ipconfig /flushdns` + browser cache → hosts file, VPN/proxy/secure-DNS settings → for your own domain, ask its authoritative server.

> At scale, DNS failure looks like "everything is down": in the October 2021 Facebook outage (Lesson 23), facebook.com stopped resolving because Facebook's DNS servers withdrew their BGP routes.

### 3.11 DNS privacy and security 🟢

- Classic DNS on port 53 is **not encrypted**.
- **DoT** (RFC 7858): DNS inside TLS on **TCP 853**. **DoH** (RFC 8484): DNS inside **HTTPS** (443). Firefox turned DoH on by default for US desktop users (Mozilla); Chrome added "Secure DNS" in 2020 (Chromium blog); Windows 11 supports it. Trade-off (Mozilla): it can bypass local filtering.
- **DNS spoofing / cache poisoning**: fake records in a resolver's cache send users to the wrong IP (GeeksforGeeks Q45; ISRO 2016). **DNSSEC** adds signatures (RFC 4033: authentication and integrity; *"do not provide confidentiality"*). Attacks: **Lesson 39**.

## 4. Real-world example: putting your project online

| Step | DNS piece |
|---|---|
| Buy `myname.in` from a registrar | The `.in` registry (NIXI) lists your domain's **NS** records |
| Point it at your server | **A** (and **AAAA**) for `myname.in`; **CNAME** for `www.myname.in` → hosting provider's name |
| Email at your domain | **MX** records + **TXT** (SPF) |
| Prove ownership to a service | Add the **TXT** record it gives you |
| Move to a new server | Lower the **TTL** first, change A, wait for caches |
| Test before going live | **hosts file** line, or `nslookup` against the authoritative server |

## 5. Practical relevance (for a software engineer)

- "Works by IP, not by name" = DNS. "Half the users see the deploy" = TTL and caching. "Site works, email bounces" = MX.
- An A query can return **several IPs** (example.com returned two), so DNS is also used to spread users across servers (Lesson 41).
- Firewalls must allow **UDP and TCP 53** to the resolver; blocking TCP 53 breaks large answers.

## 6. Important differences

| | Recursive resolver | Authoritative server |
|---|---|---|
| Works for | The user / client | The domain owner |
| Has the data? | No, finds and **caches** it | **Yes**, holds the zone's records |
| Place in a lookup | Start | End |
| Examples | ISP resolver, 8.8.8.8, 1.1.1.1 | ns1.google.com, elliott.ns.cloudflare.com |

| | Recursive query | Iterative query |
|---|---|---|
| Returns | Final answer or error, **never a referral** | Answer, error or **referral** |
| Who walks | Server | Asker |
| Used | Device → resolver | Resolver → root / TLD / authoritative |

| | DNS | ARP (Lesson 13) | DHCP (Lesson 30) |
|---|---|---|---|
| Maps / gives | Name → IP | IP → MAC (local network) | Gives a device its IP, gateway, DNS server |

| | UDP 53 | TCP 53 |
|---|---|---|
| Used for | Normal queries | Truncated (big) answers, zone transfers, DoT (853) |

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "DNS, the Domain Name System, is the Internet's distributed, hierarchical naming system. It translates human-readable domain names like google.com into IP addresses that computers use to connect. It's an application layer protocol that runs on port 53, mostly over UDP."

### 🗣️ 30-second answer: "What is DNS, and how does it resolve a domain name?"
> "DNS translates domain names into IP addresses. When I type a name, the browser and operating system first check their caches. If it's not cached, the OS sends a recursive query to the configured recursive resolver, like the ISP's or 8.8.8.8. The resolver asks a root server, which refers it to the TLD servers for .com; the TLD server refers it to the domain's authoritative name servers; and the authoritative server returns the record, say an A record with the IP. The resolver caches the answer for its TTL and returns it. Queries normally use UDP port 53, with TCP for large responses and zone transfers."

### ❓ Most asked questions (ordered by how often we found them)

1. **What is DNS? Why do we need it?** (12+ pages, incl. PrepInsta's TCS section) → name ↔ IP, distributed and hierarchical, application layer, port 53; "phonebook" but distributed and cached.
2. **How does DNS resolve a domain name? / What happens in a lookup?** (Capgemini, Tech Mahindra, Unstop Q10, Masai Q22, Tecmint Q3, Adaface Q7, Final Round AI Q4) → caches → stub → recursive resolver → root (referral) → TLD (referral) → authoritative (answer) → cache for TTL → return.
3. **What role does a DNS server play? Types of DNS servers?** (Accenture, IBM, Adaface, Final Round AI Q3/Q16) → recursive resolver, root, TLD, authoritative (+ stub on the device).
4. **DNS caching and TTL?** (Unstop Q58, underratedcoder Q27, Final Round AI Q5/Q18) → browser, OS, resolver caches; TTL seconds; long vs short; lower before a change.
5. **Which port? Why does DNS use UDP?** (underratedcoder's mass-recruiter task, ISRO 2017, Masai) → 53; small, no handshake, no state, client retries; TCP for big/truncated answers and zone transfers.
6. **Common record types?** (Masai Q23, Final Round AI Q2, Tecmint Q3) → A, AAAA, CNAME, MX, NS, TXT, PTR, SOA.
7. **Recursive vs iterative query?** (EDUCBA Q11, Adaface, GATE CSE 2022) → final answer vs referral; device → resolver recursive, resolver → others iterative; root never recurses.
8. **Recursive resolver vs authoritative server?** (underratedcoder Q4) → works for the user, caches, start vs works for the owner, holds data, end.
9. **Why is DNS hierarchical, not centralized?** (GeeksforGeeks Q44) → HOSTS.TXT didn't scale; tree splits work and control; no single point of failure; caching.
10. **Forward vs reverse lookup?** (SoftwareTestingHelp Q48, Final Round AI Q14) → A/AAAA vs PTR under in-addr.arpa (reversed).
11. **"ping 8.8.8.8 works, ping google.com fails"?** (Tecmint Q20, Final Round AI Q19) → DNS; check DNS server setting, compare with 8.8.8.8, flush, hosts file, port 53.

### 🔁 Follow-up questions
- **How many root servers?** → 13 identities (a–m), 12 operators, ~2,060 anycast instances (root-servers.org, 29 Dec 2026).
- **Does the root know google.com's IP?** → No, only who runs `.com`: a referral.
- **Where does my PC get its DNS server?** → Usually DHCP (Lesson 30), often the router, which forwards; or set by hand (8.8.8.8, 1.1.1.1).
- **Can a name have several IPs?** → Yes, several A records; used to spread load (Lesson 41).
- **CNAME at example.com itself?** → No: a CNAME name can have no other records, and the zone top needs SOA and NS.
- **DNS vs DHCP vs ARP?** → name → IP · gives IP settings · IP → MAC.
- **"Non-authoritative answer"?** → From a resolver (cache), not the domain's own server. Normal.
- **DoH?** → DNS inside HTTPS (RFC 8484); DoT over TLS on 853.

### ⚠️ Common mistakes
- "DNS = Domain Name **Server**." → **System**.
- "DNS uses only UDP." → **Both** on 53.
- "There are 13 root servers." → 13 **identities**, ~2,060 instances.
- "The root server gives the IP." → It only **refers**; the **authoritative** server answers.
- Mixing **recursive resolver** (a server) and **recursive query** (a request type); saying root servers recurse.
- "DNS maps IP to MAC." → That's **ARP**.
- DNS TTL counts hops. → It's **seconds** of caching.
- "A DNS change is instant everywhere." → Caches hold old answers until the TTL ends.
- "A CNAME points to an IP." → To a **name**.

## 8. GATE / Govt exam corner 🎯

- DNS = application layer; port **53**; UDP for queries, TCP for zone transfers and truncated responses; classic UDP limit **512 bytes** (RFC 1035; EDNS, RFC 6891, allows larger).
- Limits (RFC 1035 §2.3.4): label ≤ **63** octets, name ≤ **255** octets; TTL = 32-bit seconds (RFC 2181: 0 to 2³¹ − 1).
- Record type numbers: A = 1, NS = 2, CNAME = 5, SOA = 6, PTR = 12, MX = 15, TXT = 16, AAAA = 28.
- Reverse name: 203.0.113.25 → `25.113.0.203.in-addr.arpa` (IPv6: `ip6.arpa`).
- **GATE CSE 2022 Q25**: `www.gate.org.in`, iterative, nothing cached → query-response pairs = **4** (root, `.in`, `org.in`, `gate.org.in`; host→resolver not counted). GATE Overflow key 4; some argued 5.
- **GATE CSE 2007**: which uses UDP? HTTP / Telnet / **DNS** / SMTP. **GATE CSE 2013**: multimedia, file transfer, DNS, e-mail → UDP, TCP, **UDP**, TCP.
- **ISRO 2017**: DNS uses UDP because "DNS requests are generally very small and fit well within UDP segments". **ISRO 2016**: accepting false data from a non-authoritative host = **DNS spoofing**. **ISRO 2015**: "The DNS maps the IP address to" → "a hierarchy of domain names".
- Testbook-style: host names ↔ IP → DNS; "NOT used to resolve one address form to another" → DHCP; "NOT application layer" → TCP; "domain name with at least one IP" → host name; `.org` = non-profit.
- Sequence (Testbook): restarted host opening a page → **DNS query → TCP SYN → HTTP GET** (Lesson 36).
- **IBPS SO (IT)**: syllabus lists "DNS" under Computer Networks (Oliveboard; Bankersadda: "HTTP, DNS, DHCP").

## 9. Watch it visually

| Resource | What you'll see |
|---|---|
| [▶ This lesson's animations](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/) | Why DNS, the name tree, the real root → TLD → authoritative walk, recursive vs iterative, caching and TTL, record types, UDP/TCP on port 53. With voice. |
| [Kurose & Ross interactive: DNS, Iterative vs Recursive Query](https://gaia.cs.umass.edu/kurose_ross/interactive/dns_query.php) | Pick iterative or recursive and see the numbered messages. (Site sometimes slow.) |
| [Cloudflare Learning: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) | The 8 steps of a lookup with diagrams. Found by search. |
| [Cloudflare Learning: DNS server types](https://www.cloudflare.com/learning/dns/dns-server-types/) | Resolver, root, TLD, authoritative side by side. Found by search. |
| [DNSimple: "How DNS Works" comic](https://dnsimple.com/comics) | An illustrated story of one lookup. Found by search. |
| [root-servers.org](https://root-servers.org/) | Live map of root server instances and the 12 operators. |
| [IANA Root Zone Database](https://www.iana.org/domains/root/db) | Every TLD with its type and manager. |
| [YouTube search: "how DNS works animation"](https://www.youtube.com/results?search_query=how+DNS+works+animation+recursive+resolver+root+TLD+authoritative) | Short animated walk-throughs. ⚠️ **Search link**. |

## 10. Quick revision

1. **DNS** = Domain Name **System**: name → IP (and more). Application layer, **port 53**. Distributed tree (HOSTS.TXT didn't scale).
2. **Tree**: root (.) → TLD (.com, .in) → second-level (google) → subdomain (www). Read right to left; FQDN ends with the root dot.
3. **Servers**: stub (device) → **recursive resolver** (ISP, 8.8.8.8, 1.1.1.1) → **root** (13 identities, ~2,060 instances) → **TLD** → **authoritative**.
4. **Queries**: device → resolver **recursive**; resolver → others **iterative** (referrals); root never recurses. **Caching** at browser, OS, resolver for the **TTL** (seconds).
5. **Records**: A, AAAA, CNAME, MX (lower first), NS, TXT, PTR (reverse), SOA. **UDP** normally, **TCP** for big (TC bit) answers and zone transfers. "ping IP works, name fails" = DNS.

## 11. Practice
👉 Go to [practice.md](practice.md). Write your answers there, then compare with the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/29-dns/questions.html) (63 questions).
