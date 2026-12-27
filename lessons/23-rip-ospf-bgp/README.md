<!-- Folder: Lesson 23 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Autonomous systems: interior protocols inside, BGP between them | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#as) |
| 2. Distance vector: neighbours swap tables until everyone knows every network | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#dv) |
| 3. RIP limits: 15 hops, 16 = unreachable, and count to infinity | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#rip) |
| 4. Link state: every router floods its links, so all hold the same map | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ls) |
| 5. OSPF: cost based on bandwidth, Dijkstra picks the cheapest path | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#ospf) |
| 6. BGP: autonomous systems announce paths to each other | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#bgp) |
| 7. RIP vs OSPF vs BGP: the comparison table | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#compare) |
| 📋 **Question bank: 63 questions** (interview, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/23-rip-ospf-bgp/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

---

# Lesson 23: Routing Protocols: RIP, OSPF, BGP (overview) 🟡 IMPORTANT (🎯 for algorithm detail)

## 0. In one line
**RIP** is a simple **distance vector** protocol that counts hops (max 15) and suits small networks; **OSPF** is a **link state** protocol where every router learns the full map and runs Dijkstra, used inside large organisations; **BGP** is the **path vector** protocol that connects different organisations' networks (autonomous systems) and holds the internet together.

> Recap: Lesson 22 showed that routers can learn routes automatically with **dynamic routing**, and named two families: **interior (IGP) vs exterior (EGP)**, and **distance vector vs link state**. This lesson opens the three protocols interviewers name: RIP, OSPF and BGP.

> 📌 **Asked as:** "What is RIP?" (Unstop Q48, Guru99 Q17, Edureka Q23, IndiaBIX technical Q135, lets-code) · "What is OSPF?" / "What is the main purpose of OSPF?" (GUVI Q31, Unstop Q47, Guru99 Q36, Edureka Q33, lets-code) · "What is BGP?" (GUVI Q30, Unstop Q42, GeeksforGeeks Q25, lets-code) · "Compare OSPF and BGP routing protocols." (Skill-Lync) · "Why does OSPF converge faster than RIP?" (GeeksforGeeks Q23) · "Compare Distance Vector and Link-State Routing Protocols" (GeeksforGeeks Q21) · "Why does RIP suffer from the count-to-infinity problem…?" (GeeksforGeeks Q22) · "What is split-horizon?" (Unstop Q66, IndiaBIX IP Routing Q5) · "How does BGP prevent routing loops?" (Unstop Q83). IBPS SO (IT Officer) syllabus: "routing protocols (RIP, OSPF, BGP)" (Bankersadda). GATE CSE asked RIP/OSPF in 2014, 2017, 2023, 2025.

**📊 How important? (honest)**
- "What is RIP / OSPF / BGP?" is the most repeated routing question we found (RIP and OSPF in 5 lists each, BGP in 4). A two-line definition of each is enough for most fresher interviews. 🔴 for the definitions.
- The **comparison** is tied by underratedcoder to **mid-tier and backend-focused companies** (Zoho, Oracle, LTIMindtree, Persistent, Cisco), **not** to the mass recruiters. None of the mass-recruiter company pages we opened mentions routing protocols. 🟡
- **Algorithm detail** (Bellman-Ford rounds, Dijkstra, count to infinity) is mainly GATE and bank IT-officer material. 🎯

---

## 1. What is it? Autonomous systems and where each protocol works 🟡

- **Autonomous system (AS)** = a group of networks and routers run by **one organisation**, with one routing policy (an ISP, a university, a cloud company). RFC 4271: "a set of routers under a single technical administration".
- Each AS has a unique **AS number (ASN)**, given out by regional internet registries (APNIC for India).
- The internet = many thousands of autonomous systems.

```
 ┌──── AS 100 (ISP) ────┐        ┌──── AS 200 (college) ──┐        ┌── AS 300 (cloud) ──┐
 │  routers run         │  BGP   │  routers run           │  BGP   │  routers run       │
 │  RIP or OSPF  (IGP)  │◄──────►│  RIP or OSPF  (IGP)    │◄──────►│  OSPF   (IGP)      │
 └──────────────────────┘        └────────────────────────┘        └────────────────────┘
```

| | Inside one AS | Between autonomous systems |
|---|---|---|
| Kind | **IGP** (interior) | **EGP** (exterior) |
| Goal | Best (fastest) path inside the organisation | Reach every network, following each organisation's **policy** |
| Protocols | **RIP, OSPF** (also EIGRP, IS-IS) | **BGP** |

---

## 2. Why do we need them?
- Static routes do not scale or adapt (Lesson 22). Routers need a **protocol** to learn routes and react to failures.
- Inside an organisation the question is **"what is the fastest path?"** → RIP or OSPF.
- Between organisations the question is **"which networks can I reach through whom, and which neighbour do I want to use?"** → BGP.

---

## 3. How do they work?

### 3.1 Distance vector: routing by rumour 🟡 (🎯 rounds)
Each router keeps its **distance** to every network and sends this list (vector) **only to its direct neighbours**, again and again.
```
 Rule (Bellman-Ford):  my distance to N = min over neighbours V ( cost to V + V's distance to N )

 Net A ─ R1 ─── R2 ─── R3 ─── R4 ─ Net D      (each link = 1 hop)
 Round 1:  R2: A = 1 via R1      R3: D = 1 via R4
 Round 2:  R3: A = 2 via R2      R2: D = 2 via R3
 Round 3:  R4: A = 3 via R3      R1: D = 3 via R2
 Round 4:  no change → converged             (checked with a script)
```
- Knows only **distance + next hop**, never the full map → "routing by rumour".
- Simple, little CPU/memory; but slow convergence and possible **loops**.

### 3.2 RIP (Routing Information Protocol) 🔴 definition · 🎯 timers
RFC 2453: "RIP is a routing protocol based on the Bellman-Ford (or distance vector) algorithm."

| Feature | RIP |
|---|---|
| Type | Distance vector, IGP |
| Metric | **Hop count** (routers on the way); ignores bandwidth |
| Limit | **Max 15 hops; 16 = infinity = unreachable** → small networks only |
| Updates | **Whole table** to neighbours **every 30 s**, even if nothing changed |
| Runs over | **UDP port 520** |
| Timers 🎯 | Not refreshed for **180 s** → times out (metric 16); deleted **120 s** later (garbage collection) |
| Versions 🟢 | RIPv1: classful, no subnet mask, broadcast · RIPv2: sends subnet mask (classless, CIDR/VLSM), multicast 224.0.0.9 · RIPng: IPv6 |
| Cisco AD | 120 |

Counting note: a router's own networks count as 0; a network behind one neighbouring router is 1 hop (Cisco shows [120/1]).

**Count to infinity** 🎯
```
 Network X ──✖── R1 ─────────── R2
 before:  R1: X = 0 (direct)    R2: X = 1 via R1
 X fails; R2's regular update arrives first: "X = 1"
          R1: X = 2 via R2   ← believes it! R1 and R2 now point at each other (loop)
          R2: X = 3 via R1 → R1: 4 → R2: 5 → … → 16 = unreachable
```
| Fix | What it does |
|---|---|
| **Split horizon** | Never advertise a route back to the neighbour it was learned from |
| **Poison reverse** | Advertise it back with metric 16 (RFC 2453: "sets their metrics to infinity") |
| **Hold-down timer** | After a failure, ignore updates about that route for a while |
| **Triggered update** | Send changes at once instead of waiting 30 s |

Split horizon only stops **two-router** loops; longer loops can still count to infinity.

| ✅ RIP advantages | ❌ RIP disadvantages |
|---|---|
| Very easy to configure | Max 15 hops |
| Low CPU/memory | Hop count ignores bandwidth → may pick slow links |
| Open standard | Slow convergence, count to infinity, full table every 30 s |

### 3.3 Link state: every router gets the map 🟡
```
 1. Hello     → find direct neighbours
 2. Advertise → link-state advertisement (LSA): "my links and their costs"
 3. Flood     → to EVERY router in the area
 4. Map       → all routers hold the SAME link-state database
 5. Compute   → each router runs Dijkstra (shortest path first) from itself
 6. Change    → flood only the change, re-run Dijkstra → fast convergence
```
- RFC 2328: "Each OSPF router maintains an identical database describing the Autonomous System's topology"; flooding ensures "all routers in an area have exactly the same link-state database".
- Same **map**, but each router's **table** is different (it starts Dijkstra from itself).
- Fast convergence, no count to infinity, real link costs; more CPU/memory and complexity.

### 3.4 OSPF (Open Shortest Path First) 🔴 definition · 🎯 Dijkstra
| Feature | OSPF |
|---|---|
| Type | Link state, IGP, open standard (IETF; OSPFv2 IPv4, OSPFv3 IPv6) |
| Algorithm | **Dijkstra's** shortest path first (SPF) |
| Metric | **Cost** from bandwidth. Cisco: 100 Mbps ÷ bandwidth, min 1 (10 Mbps → 10, 100 Mbps → 1, 1 Gbps → 1) |
| Hop limit | None like RIP's 15 |
| Updates | Hellos keep neighbours (RFC 2328 sample: 10 s on a LAN); LSAs flooded **on change**, refreshed every 30 min |
| Areas | Big networks split into **areas**; all connect to **backbone area 0** (0.0.0.0) |
| Runs over | **Directly on IP, protocol 89** (no TCP/UDP) |
| Convergence | Fast |
| Cisco AD | 110 |

**Worked example: cost beats hop count** (checked with a Dijkstra script)
```
 Links: R1–R2 10 · R1–R3 1 · R3–R4 1 · R4–R2 1 · R4–R5 2 · R2–R5 10

        R2 ────── 10 ────── R5
       /  \                 /
   10 /    \ 1           2 /
     /      \             /
   R1        R4 ─────────
     \      /
    1 \    / 1
       R3
 Dijkstra from R1:  R1 = 0 → R3 = 1 → R4 = 2 → R2 = 3 (via R4, beats 10) → R5 = 4 (via R4)
 OSPF path to R5:  R1 → R3 → R4 → R5, cost 4
 RIP path to R5:   R1 → R2 → R5 (2 hops) but cost 20 over two slow links
```

### 3.5 BGP (Border Gateway Protocol) 🔴 definition
RFC 4271: "The Border Gateway Protocol (BGP) is an inter-Autonomous System routing protocol."

| Feature | BGP |
|---|---|
| Type | **Path vector**, EGP: each route carries the **AS path** (list of AS numbers it passes) |
| Where | Between autonomous systems (ISPs, cloud providers, big companies): the glue of the internet |
| Best path | **Policy based** first (e.g. prefer the cheaper link); if policy does not decide, **shorter AS path** |
| Runs over | **TCP port 179** (reliable, in-order delivery) |
| Updates | Full table when a session starts, then **only changes** ("BGP does not require a periodic refresh of the routing table"); KEEPALIVE messages |
| Loop prevention | Reject any route whose AS path already contains **your own AS number** (RFC 4271, 9.1.2) |
| eBGP / iBGP | Between different ASes / inside one AS. Cisco AD 20 / 200 |
| Convergence | Slow (huge tables) |

```
 AS 100 announces 203.0.113.0/24   path: 100
   → AS 200 passes on              path: 200 100
   → AS 400 → AS 500 pass on       path: 500 400 100
 AS 300 hears both → prefers 200 100 (shorter), unless policy says otherwise
 AS 500 sends "500 400 100" to AS 400 → AS 400 sees its own number → rejects (no loop)
```

---

## 4. Real-world example
**Facebook outage, 4 October 2021 (verified):** a maintenance command took down the connections in Facebook's backbone. Facebook's DNS servers are designed to withdraw their BGP announcements when they cannot reach the data centres, so they did (Facebook Engineering). Cloudflare saw facebook.com stop resolving at about 15:50 UTC and return at about 21:20 UTC; Facebook, Instagram and WhatsApp were all down. The servers were running, but with no BGP routes, nobody could reach them.

| Where | What runs there |
|---|---|
| Home | No routing protocol: one default route to the ISP (Lesson 22) |
| College / company | An IGP inside, usually **OSPF** (RIP in small/old setups, labs) |
| ISP (e.g. Jio, Airtel) | An IGP inside + **BGP** with other ISPs and content networks |

---

## 5. Practical relevance (for a software engineer)
- **Cloud:** connecting an office to AWS with a Site-to-Site VPN, you choose **static or dynamic routing**; dynamic = BGP (AWS documentation).
- **"Site down for everyone"**: sometimes the servers are fine but the routes are gone (BGP), as in 2021. Knowing BGP helps you read incident reports.
- 🟢 **BGP hijacking:** BGP largely trusts neighbours' announcements, so a wrong announcement can pull traffic to the wrong network.

---

## 6. Important differences

### 6.1 RIP vs OSPF vs BGP 🟡 (most asked difference)
| Feature | RIP | OSPF | BGP |
|---|---|---|---|
| Type | Distance vector | Link state | Path vector |
| Used | Inside one AS (IGP) | Inside one AS (IGP) | Between ASes (EGP) |
| Algorithm | Bellman-Ford | Dijkstra (SPF) | Best path by attributes + policy |
| Metric | Hop count | Cost (bandwidth) | Path attributes (AS path length, preferences) + policy |
| Limit | 15 hops (16 = unreachable) | No hop limit; areas | Whole internet |
| Updates | Whole table every 30 s | Only changes (LSAs), refresh 30 min | Only changes |
| Runs over | UDP 520 | IP protocol 89 | TCP 179 |
| Convergence | Slow | Fast | Slow |
| Knows | Distance + next hop | Full map of its area | AS path to each network |
| Resources | Low | Higher | High |
| Cisco AD | 120 | 110 | eBGP 20, iBGP 200 |
| Best for | Small networks, labs | Large company/campus | ISPs, cloud, internet |

### 6.2 Other pairs
| Pair | Difference |
|---|---|
| Distance vector vs link state | Tell neighbours distances (rumour, Bellman-Ford, slow, loops) vs flood links to all, same map, Dijkstra, fast |
| Distance vector vs path vector | Carries only a distance vs carries the whole AS path (loop-free, policy) |
| eBGP vs iBGP | Between ASes vs inside one AS |
| 🟢 EIGRP | Cisco, advanced distance vector ("hybrid"), DUAL algorithm, fast, IP protocol 88, AD 90 (Unstop Q87) |
| 🟢 IS-IS | Another link state IGP, similar idea to OSPF |

---

## 7. Interview preparation

### ✅ Interview definitions: say them like this
> **RIP:** "RIP is a distance vector interior routing protocol. It uses hop count as its metric, allows a maximum of 15 hops, with 16 meaning unreachable, and sends its full routing table to neighbours every 30 seconds over UDP port 520. It is simple but slow, so it suits small networks."

> **OSPF:** "OSPF is an open-standard link state interior routing protocol. Every router floods information about its links, so all routers build the same map, and each runs Dijkstra's shortest path first algorithm. Its metric is cost based on bandwidth, it converges fast, scales with areas around backbone area 0, and runs directly over IP, protocol 89."

> **BGP:** "BGP is the exterior gateway protocol of the internet. It exchanges routing information between autonomous systems like ISPs and cloud providers. It is path vector: each route carries the list of AS numbers it passes through, used for loop prevention and policy-based path selection. It runs over TCP port 179."

### 🗣️ 30-second answer: "Difference between RIP, OSPF and BGP?"
> "RIP and OSPF work inside one organisation; BGP works between organisations. RIP is distance vector: it counts hops, max 15, and shares its whole table every 30 seconds, so it is slow and only for small networks. OSPF is link state: every router knows the full map and runs Dijkstra on bandwidth-based costs, so it converges fast and scales with areas. BGP is path vector: it connects autonomous systems over TCP 179, chooses paths by policy, and holds the internet together."

### ❓ Most asked questions (ordered by how many lists we found them in)
**Q1. What is RIP?** (5 lists) Distance vector IGP, Bellman-Ford, hop count, max 15 (16 = unreachable), full table every 30 s, UDP 520.

**Q2. What is OSPF / its main purpose?** (5 lists) Link state IGP; lowest-cost path inside an organisation; LSAs flooded → same map → Dijkstra; cost from bandwidth; areas/area 0; IP protocol 89; fast convergence.

**Q3. What is BGP?** (4 lists + bank MCQ "BGP stands for?") Exterior protocol between ASes; path vector; policy; AS-path loop prevention; incremental updates; TCP 179.

**Q4. RIP vs OSPF vs BGP / OSPF vs BGP / why OSPF converges faster than RIP?** (underratedcoder, Skill-Lync, GeeksforGeeks) Table 6.1. OSPF floods changes to all at once and recalculates from the full map; RIP spreads news neighbour by neighbour every 30 s and can loop.

**Q5. Which are interior / exterior?** (Unstop Q69, GeeksforGeeks Q27 + IncludeHelp/AffairsCloud MCQs) Interior: RIP, OSPF, EIGRP, IS-IS. Exterior: BGP.

**Q6. Distance vector vs link state?** (GeeksforGeeks Q21; GATE 2014, 2017, 2025) See 6.2.

**Q7. Count to infinity / split horizon?** (GeeksforGeeks Q22, Unstop Q66, IndiaBIX) Loop raising the metric to 16; split horizon, poison reverse, hold-down, triggered updates.

**Q8. How does BGP prevent loops? What is a BGP peer?** (Unstop Q83, Q85) AS path contains own AS → reject. Peer = router with a direct BGP session (TCP 179); eBGP/iBGP.

**Q9. What is EIGRP?** 🟢 (Unstop Q87) Cisco advanced distance vector, DUAL.

### 🔁 Follow-up questions
- Why only 15 hops in RIP? → 16 is infinity; small infinity ends count-to-infinity quickly.
- Why BGP on TCP but OSPF on neither? → BGP needs reliable delivery of large tables between peers (TCP 179); OSPF talks to directly connected routers and acknowledges its own flooding, so it runs on IP (89). RIP just resends every 30 s over UDP 520.
- Why OSPF over RIP in a big network? → no hop limit, bandwidth cost, fast convergence, updates on change, areas.
- What is area 0? → OSPF backbone; every area connects to it.
- Which layer? → network layer job; RIP rides on UDP, BGP on TCP (so some lists, e.g. Edureka, say RIP "works in the application layer"), OSPF directly on IP.
- eBGP vs iBGP? → between ASes vs inside one AS.

### ⚠️ Common mistakes
- "OSPF uses TCP." No: **IP protocol 89** (GATE 2017 trap).
- "BGP is distance vector." No: **path vector**.
- "RIP allows 16 hops." No: **max 15**, 16 = unreachable.
- "OSPF counts hops." No: **cost** from bandwidth.
- Calling RIP/OSPF exterior. They are **interior**; BGP is exterior.
- "Each OSPF router has a different map." The **map** is the same; the **tables** differ.

---

## 8. GATE / Govt exam corner 🎯
- **Distance vector numerical (script-checked):** X's neighbours A (cost 2), B (5), C (1) report distances to Y of 6, 2, 9 → D_X(Y) = min(8, 7, 10) = **7 via B**.
- **Dijkstra:** example in 3.4 (R3 = 1, R4 = 2, R2 = 3, R5 = 4). Each step: confirm the closest unconfirmed node, then update its neighbours.
- **GATE CSE 2017 Set 2:** "RIP uses distance vector · RIP packets use UDP · OSPF packets use TCP · OSPF is link state" → only the TCP statement is wrong (answer: I, II and IV).
- **GATE CSE 2014 Set 2:** true about RIP and OSPF → RIP = distance vector, OSPF = link state.
- **GATE CSE 2025 Set 2:** distance vector → Bellman-Ford; link state → Dijkstra.
- **GATE numericals** (2010, 2011, 2021, 2022): how distance vectors change after a cost change or link failure; count-to-infinity loops. Practise round by round.
- **Bank / IBPS SO pattern (AffairsCloud, IncludeHelp):** "BGP stands for?" → Border Gateway Protocol · IGP examples → OSPF and RIP · EGP example → BGP · link state → OSPF.
- **Numbers:** RIP UDP 520, 30 s, 180 s timeout, 120 s garbage collection, 16 = infinity · OSPF IP protocol 89, area 0, cost = 100 Mbps ÷ bandwidth (Cisco) · BGP TCP 179 · Cisco AD EIGRP 90, OSPF 110, RIP 120, eBGP 20, iBGP 200.

---

## 9. Watch it visually
| Resource | What you will see |
|---|---|
| [VisuAlgo: Single-Source Shortest Paths](https://visualgo.net/en/sssp) | Interactive Dijkstra and Bellman-Ford animations on editable graphs (checked: loads, has both). |
| [Kurose & Ross interactive: Dijkstra's Link State Algorithm](https://gaia.cs.umass.edu/kurose_ross/interactive/dij.php) | Auto-generated Dijkstra exercises from the textbook authors. Found by search; the site did not load during our check. |
| [Cloudflare Learning: What is BGP?](https://www.cloudflare.com/learning/security/glossary/what-is-bgp/) | Diagram-based BGP and AS explanation. Found by search; the site blocks automated checks. |
| [Cloudflare blog: how Facebook disappeared from the Internet](https://blog.cloudflare.com/october-2021-facebook-outage/) | The 2021 outage from outside: BGP withdrawals, DNS failing, graphs with times. |
| [Facebook Engineering: More details about the October 4 outage](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/) | The same outage from inside. |
| [Professor Messer: Dynamic Routing (N10-009)](https://www.professormesser.com/network-plus/n10-009/n10-009-video/dynamic-routing-n10-009/) | Notes page for a short video on OSPF, EIGRP and BGP (no RIP). |
| [YouTube search: "RIP OSPF BGP routing protocols explained"](https://www.youtube.com/results?search_query=RIP+OSPF+BGP+routing+protocols+explained) | ⚠️ Search link: a specific video was not verified. |
| [YouTube search: "count to infinity problem distance vector"](https://www.youtube.com/results?search_query=count+to+infinity+problem+distance+vector) | ⚠️ Search link: GATE-style explanations, not verified. |

---

## 10. Quick revision
1. **AS** = networks under one organisation. Inside: IGPs (RIP, OSPF). Between: BGP.
2. **RIP** = distance vector, Bellman-Ford, hop count, **max 15 (16 = unreachable)**, full table every 30 s, **UDP 520**; count to infinity → split horizon, poison reverse, hold-down.
3. **OSPF** = link state: flood LSAs → same map → **Dijkstra**; cost from bandwidth; **areas / area 0**; fast; **IP protocol 89**.
4. **BGP** = **path vector** between ASes; policy + AS path; loop prevention by AS path; **TCP 179**; the glue of the internet.
5. **RIP small · OSPF big inside · BGP between.**

---

## 11. Practice
→ [practice.md](practice.md) (5 questions + 3 MCQs, answers not given)
