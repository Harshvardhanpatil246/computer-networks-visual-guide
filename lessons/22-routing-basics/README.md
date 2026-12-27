<!-- Folder: Lesson 22 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Routing: a packet crosses many networks, one hop at a time | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#routing) |
| 2. Inside the routing table: the router finds the matching row | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#table) |
| 3. Longest prefix match: two rows match, the most specific wins | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#lpm) |
| 4. The default route 0.0.0.0/0 catches everything else | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#default) |
| 5. Static routing: the admin types routes, a failure leaves it stuck | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#static) |
| 6. Dynamic routing: routers share updates and reroute around a failure | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#dynamic) |
| 7. Routing vs forwarding: control plane vs data plane | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#planes) |
| 📋 **Question bank: 61 questions** (interview, routing-table drills, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/22-routing-basics/#practice) |

📄 Text versions: [questions.md](questions.md) (all 61 questions, no answers) · [practice.md](practice.md)

---

# Lesson 22: Routing Basics, Static vs Dynamic Routing 🟡 IMPORTANT

## 0. In one line
**Routing** is how routers choose the path a packet takes between networks. Each router looks up the packet's destination IP in its **routing table**, picks the **most specific matching route** (longest prefix match), or the **default route 0.0.0.0/0** if nothing else matches, and sends the packet to the **next hop**. Routes are either typed in by an admin (**static**) or learned automatically from other routers (**dynamic**).

> Recap: a router joins different networks and forwards packets by IP address (Lessons 6–8 and 16). A device sends any packet for another network to its default gateway (Lesson 11). This lesson opens the router: **how it decides where each packet goes**, and where its routes come from. It opens **Module 4 · Network Layer (Routing)**.

> 📌 **Asked as:** "What is routing?" (PrepInsta fresher Q18) · "How does routing work in a network?" (Unstop Q41) · "What is a routing table?" (Unstop Q68) · "What is a Default Gateway, and How do you Read a Routing Table?" (Tecmint Q11) · "How does dynamic routing differ from static routing?" (Unstop Q70) · "Explain the difference between interior and exterior gateway protocols." (Unstop Q69) · "Explain EGP" (Guru99 Q118) · "What are routers?" / "What is a router?" (Guru99 Q6, SoftwareTestingHelp Q4, Edureka Q7, GUVI Q16, PrepInsta TCS section Q8). Lists also ask about **RIP, OSPF, BGP** by name (Lesson 23). The IBPS SO (IT Officer) syllabus lists "routing protocols (RIP, OSPF, BGP)" (Bankersadda).

**Why 🟡 and not 🔴:** routing basics appear in fewer fresher lists than OSI, TCP/UDP or devices. But "what is a router / routing", "default gateway", "routing table" and "static vs dynamic" are the routing questions that do come up, so those parts are marked 🔴 below.

---

## 1. What is it? 🔴

- **Routing** = the process of choosing the path a packet takes from the source network to the destination network. It is a **network layer (layer 3)** job and uses **IP addresses**.
- **Route** = one path to a destination network. **Router** = the device that does routing.
- **Hop** = one step from one router to the next. **Next hop** = the neighbour router the packet is handed to next.
- **Routing table** = the list of routes stored in a router (and in every computer).

**Hop by hop:** no router knows the whole path. Each router only decides the **next hop**. The next router decides again. The **destination IP stays the same** all the way; only the MAC addresses change at every hop (Lessons 8, 13).

```
 Laptop ──► Router 1 ──► Router 2 ──► Router 4 ──► Server
            "next hop:   "next hop:   "server is on
             Router 2"    Router 4"    my network"
                 \                       /
                  └──► Router 3 ────────┘   (another possible path)
```

---

## 2. Why do we need it? 🔴
- The internet is **millions of networks** joined by routers. Source and destination are usually on different networks.
- There are often **several paths**. Someone must pick a good one.
- **Links fail.** The path must change when something breaks.
- Without routing, a packet would not know which way to go after leaving your network.

---

## 3. How does it work?

### 3.1 The routing table 🔴
Each row says: **"to reach this network, send to this next hop, out of this interface"**.

| Destination (network/prefix) | Next hop | Interface | Metric |
|---|---|---|---|
| 192.168.1.0/24 | Directly connected | eth0 | 0 |
| 10.0.0.0/8 | 172.16.0.2 (Router 2) | eth1 | 2 |
| 10.1.0.0/16 | 172.16.1.2 (Router 3) | eth2 | 1 |
| 0.0.0.0/0 (default) | 203.0.113.1 (ISP) | eth3 | 1 |

- **Destination:** network address + **prefix length** (/n from Lesson 11): how many bits must match.
- **Next hop:** the neighbour router's IP. "Directly connected" = the router delivers it itself.
- **Interface:** the port the packet leaves from.
- **Metric:** cost of the route; lower is better (compares paths to the **same** network).

**Three ways a route gets into the table:** 🔴

| Source | How | Cisco code |
|---|---|---|
| Directly connected | Automatic, when an interface has an IP and is up | C |
| Static | Typed by an admin | S (S* = static default) |
| Dynamic | Learned from other routers by a routing protocol | R (RIP), O (OSPF), B (BGP) |

### 3.2 The lookup 🔴
```
 read DESTINATION IP
  → compare with every row (using each row's prefix length)
  → several match?   use the LONGEST prefix (most specific)
  → none match?      use the DEFAULT route 0.0.0.0/0
  → no default?      DROP (can send ICMP "destination unreachable")
  → send to the next hop, out of that interface
```

### 3.3 Longest prefix match 🔴
When more than one row matches, the router uses the row with the **longest prefix** (biggest /n), because it is the **most specific**.
```
 Destination 10.1.5.9
   10.0.0.0/8   → first 8 bits must match   ✔
   10.1.0.0/16  → first 16 bits must match  ✔  ← longest, WINS → Router 3
   0.0.0.0/0    → 0 bits must match         ✔  (shortest, last choice)
```
- Longest match comes **first**. Metric and administrative distance only compare routes for the **same** prefix.
- RFC 1812 (IPv4 router requirements): routers "must use the most specific matching route (the longest matching network prefix)".
- Quick check: for /8, /16, /24 compare the first 1, 2 or 3 numbers; otherwise AND with the mask (Lesson 11).

### 3.4 The default route 🔴
- **0.0.0.0/0** (IPv6: **::/0**) = the route used when **no other route matches**.
- /0 → zero bits must match → it matches **every** address, but it is the **shortest** match, so it is the **last** choice.
- Cisco calls it the **gateway of last resort**.
- Keeps tables small: a home/office router has its own networks + **one default route to the ISP**.
- **Default route vs default gateway:** on your laptop, the default route's next hop **is** the default gateway (e.g. 192.168.1.1).

### 3.5 See a routing table yourself 🟡
| System | Command |
|---|---|
| Windows | `route print` or `netstat -r` |
| Linux | `ip route` (older: `route -n`, `netstat -rn`) |
| macOS | `netstat -rn` |
| Cisco | `show ip route` |

```
$ ip route
default via 192.168.1.1 dev wlan0 proto dhcp metric 600          ← default route → home router
192.168.1.0/24 dev wlan0 proto kernel scope link src 192.168.1.23 ← directly connected network
```
To see the routers along a path: `tracert` / `traceroute` (Lesson 24).

### 3.6 Static routing 🔴
An administrator **manually** adds each route. No information is exchanged with other routers. Also called **non-adaptive** routing.
```
Cisco:    ip route 10.2.0.0 255.255.0.0 172.16.0.2     (network, mask, next hop)
          ip route 0.0.0.0 0.0.0.0 203.0.113.1         (static default route)
Windows:  route add 10.41.0.0 mask 255.255.0.0 10.27.0.1
```
| ✅ Advantages | ❌ Disadvantages |
|---|---|
| Simple, predictable | **Does not adapt**: a failed link needs a manual fix |
| No bandwidth used for updates | Hard to manage in big networks |
| Low CPU and memory | Error-prone (loops, black holes) |
| More secure: nothing advertised | Every new network = more manual work |

**Used for:** small networks, **stub networks** (only one way out), the **default route to the ISP**.
🟢 **Floating static route** (Unstop Q61): a static route with a **higher administrative distance** than the main route, used only as a **backup** when the main route disappears.

### 3.7 Dynamic routing 🔴
Routers run a **routing protocol** (rules for sharing routing information), talk to neighbours, **learn** networks and pick the **best path** automatically. When a link fails, they **recalculate**. Also called **adaptive** routing.
- **Convergence** = all routers have learned the correct routes again after a change.
- Examples: **RIP, OSPF, EIGRP, BGP** (Lesson 23).

| ✅ Advantages | ❌ Disadvantages |
|---|---|
| Adapts automatically, uses backup paths | Uses bandwidth for updates |
| Scales to large networks | More CPU and memory |
| Finds the best path by metric | More complex to set up and debug |
| | Less secure: routes are shared (use authentication) |

**Used for:** large networks, many routers, changing topologies, redundant links. The internet itself (BGP).
**Most networks use both:** dynamic inside, static default route to the ISP.

### 3.8 Metric and administrative distance 🟡
- **Metric:** compares paths to the same network **within one protocol**. Lower is better. RIP = hop count; OSPF = cost based on bandwidth.
- 🟢 **Administrative distance (AD)** (Cisco term): how much a router **trusts** a route source, used when **different sources** give the **same prefix**. Lower wins. Local, not advertised.

| Source | Cisco default AD |
|---|---|
| Directly connected | 0 |
| Static | 1 |
| eBGP | 20 |
| OSPF | 110 |
| RIP | 120 |
| iBGP | 200 |

**Order of choice:** longest prefix → lowest AD (same prefix, different sources) → lowest metric (within a protocol).

### 3.9 Routing vs forwarding 🟡
```
 ┌──────────── one router ────────────┐
 │ CONTROL PLANE = ROUTING            │ ◄── updates from neighbours, static routes
 │   decides paths, builds the table  │
 │            ▼ routing table         │
 │ DATA PLANE = FORWARDING            │
 │   per packet: look up → send out   │ ──► packets, very fast (hardware)
 └────────────────────────────────────┘
```
Routing = planning the trip on a map. Forwarding = taking the right turn at each junction. Routing builds the table; forwarding uses it. 🟢 In SDN, the control plane moves to a central controller.

### 3.10 Kinds of routing protocols (concept only) 🟡
**Autonomous system (AS)** = networks run by **one organisation** with one routing policy (an ISP, a large company).

| | IGP (Interior) | EGP (Exterior) |
|---|---|---|
| Routes | Inside one AS | Between ASes |
| Examples | RIP, OSPF, EIGRP, IS-IS | **BGP** |

🟢 "EGP" was also the name of an old protocol that BGP replaced.

- **Distance vector:** each router tells its **neighbours** its distance to every network ("routing by rumour"). Knows only distance + next hop. Bellman-Ford. Slower convergence, possible loops. Example **RIP**.
- **Link state:** each router learns the **full map** (flooded link information) and computes the best paths itself with Dijkstra. Faster convergence, more CPU/memory. Example **OSPF**.
- 🟢 BGP = **path vector**; EIGRP = advanced distance vector ("hybrid").

---

## 4. Real-world example
| Where | Routing there |
|---|---|
| Home | Wi-Fi router: home network (connected) + **one default route to the ISP**. Laptop: default route to the Wi-Fi router. |
| Small shop | One router, one link → a **static default route** is enough. |
| Large company | Many routers, backup links → **dynamic** inside (often OSPF), static default or BGP to the ISPs. |
| The internet | ISPs (autonomous systems) exchange routes with **BGP**. |

---

## 5. Practical relevance (for a software engineer)
- **Cloud (AWS VPC):** every subnet has a **route table**: a "local" route for the VPC range, and **0.0.0.0/0 → internet gateway** for public subnets. Missing default route = "my server can't reach the internet".
- **Debugging:** run `ip route` / `route print`: is there a default route, and is its gateway reachable? (Tecmint's troubleshooting question uses `ip route show`.)
- **VPNs** add routes to your laptop so company traffic goes through the tunnel (split tunnelling).
- **traceroute** shows the hops (Lesson 24).

---

## 6. Important differences

### 6.1 Static vs dynamic routing 🔴 (most asked)
| Feature | Static | Dynamic |
|---|---|---|
| Routes created | **Manually** by admin | **Automatically** by routing protocol |
| Link failure | Does not adapt | Adapts (after convergence) |
| Also called | Non-adaptive | Adaptive |
| Best for | Small, stable, stub networks; default route to ISP | Large, changing networks with backup links |
| Admin effort | Low for few routes, huge for big networks | More setup, then little work |
| Bandwidth | None for updates | Some |
| CPU / memory | Very low | Higher |
| Security | More secure | Less secure (needs authentication) |
| Control | Full, predictable | Protocol chooses |
| Algorithm | None | Distance vector, link state, path vector |
| Cisco default AD | 1 | OSPF 110, RIP 120 … |
| Examples | `ip route`, `route add` | RIP, OSPF, EIGRP, BGP |

### 6.2 Other pairs
| Pair | Difference |
|---|---|
| Routing vs forwarding | Builds the table (control plane) vs uses it per packet (data plane) |
| Default route vs default gateway | Table entry 0.0.0.0/0 vs the router it points to |
| Metric vs AD | Compares paths in one protocol vs compares route sources |
| IGP vs EGP | Inside one AS vs between ASes |
| Distance vector vs link state | Tells neighbours distances (RIP) vs full map + Dijkstra (OSPF) |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Routing is the process of choosing the path for packets from one network to another. Each router looks up the destination IP address in its routing table, picks the most specific matching route, or the default route if nothing else matches, and forwards the packet to the next hop. Routes can be static, typed in by an admin, or dynamic, learned automatically with routing protocols like RIP, OSPF and BGP."

### 🗣️ 30-second answer: "Static vs dynamic routing?"
> "In static routing, the network admin manually configures each route on the router. It's simple, secure, predictable and uses no bandwidth or CPU for updates, but it doesn't adapt: if a link fails, someone has to change the routes by hand. So it's used in small or stub networks, and for the default route to the ISP. In dynamic routing, routers run a routing protocol like RIP or OSPF, share information with their neighbours and learn the best paths automatically. When a link fails, they reroute by themselves. It scales to large networks, but it uses bandwidth, CPU and memory, and is more complex. Most real networks use both."

### ❓ Most asked questions (ordered by how often we found them)
**Q1. What is a router? What is routing? How does it work?** (6 lists for "router") Layer 3 device joining networks; routing = choosing the path; hop by hop, table lookup, next hop.

**Q2. What is a default gateway?** (6 lists) The router a device uses for other networks; on the device, the default route 0.0.0.0/0 points to it.

**Q3. What is a routing table / how do you read it?** (Unstop Q68, Tecmint Q11) Destination/prefix, next hop, interface, metric; longest prefix match, then default.

**Q4. Static vs dynamic routing?** (Unstop Q70) Manual vs automatic; see table 6.1.

**Q5. Interior vs exterior gateway protocols?** (Unstop Q69, Guru99 Q118) Inside one AS (RIP, OSPF) vs between ASes (BGP).

**Q6. What is longest prefix match?** The most specific matching route wins (10.1.0.0/16 beats 10.0.0.0/8 for 10.1.5.9).

**Q7. What is a default route?** 0.0.0.0/0, used when nothing else matches; keeps tables small.

**Q8. Name routing protocols.** RIP, OSPF, EIGRP, BGP (asked by name in Guru99, Unstop, GUVI, Edureka, IndiaBIX; Lesson 23).

### 🔁 Follow-up questions
- No match and no default route? → dropped (ICMP destination unreachable).
- When prefer static? → small/stub networks, default route to ISP, control, security.
- Both together? → yes; AD decides between sources (static 1 vs OSPF 110).
- Metric vs AD? → within a protocol vs between sources.
- Routing vs forwarding? → control plane builds, data plane uses.
- Does a PC have a routing table? → yes (`route print`, `ip route`).
- Convergence? → time until all routers agree after a change.
- Floating static route? 🟢 → backup static route with higher AD.

### ⚠️ Common mistakes
- "The lowest metric wins first." No: **longest prefix** first.
- "A router knows the full path." No: only the **next hop**.
- "The default route is used first." No: it is the **last** choice.
- Mixing **default gateway** (router) and **default route** (0.0.0.0/0 entry).
- Calling OSPF/RIP exterior protocols. They are **IGPs**; **BGP** is exterior.
- Mixing **metric** and **administrative distance**.

---

## 8. GATE / Govt exam corner 🎯
- **Forwarding-table numericals:** AND the destination with each row's mask; keep rows where the result = network address; choose the **longest** mask; else default. Example: 128.96.170.0/23 → if0, 128.96.170.0/24 → if1. 128.96.170.5 → both match → **/24, if1**. 128.96.171.5 → only /23 → **if0**.
- **Distance vector (Bellman-Ford):** Dx(y) = min over neighbours v { c(x,v) + Dv(y) }. Problem: **count to infinity**; fixes: split horizon, poison reverse, hold-down. **RIP:** hop count, max **15**, **16 = infinity**, updates every 30 s.
- **Link state (Dijkstra):** flood link-state advertisements → full graph → shortest path first. **OSPF**.
- **Transport:** RIP over **UDP 520**; OSPF directly over IP (**protocol 89**); BGP over **TCP 179**.
- **Classic MCQs:** routing → network layer · static = non-adaptive · exterior protocol → BGP · default route → 0.0.0.0/0 · single exit point → default routing (IncludeHelp).
- **Cisco AD:** connected 0, static 1, eBGP 20, EIGRP internal 90, OSPF 110, IS-IS 115, RIP 120, iBGP 200, unknown 255 (never used).

---

## 9. Watch it visually
| Resource | What you will see |
|---|---|
| [Practical Networking: What Routers do (Lesson 5a)](https://www.youtube.com/watch?v=AzXys5kxpAM) | How a router fills and uses its routing table. Link from Practical Networking's own course page. |
| [Practical Networking: What Routers do (Lesson 5b)](https://www.youtube.com/watch?v=Ep-x_6kggKA) | Part 2: following packets through routers. |
| [Practical Networking: Host to Host through a Router](https://www.practicalnetworking.net/series/packet-traveling/host-to-host-through-a-router/) | Article with diagrams: directly connected, static and dynamic routes. |
| [Professor Messer: Static and Dynamic Routing](https://www.professormesser.com/professor-messer-archives/n10-007/static-and-dynamic-routing-3/) | Short video lesson + notes: routing tables, static, dynamic, default routes. |
| [Kurose & Ross interactive: Longest Prefix Matching](https://gaia.cs.umass.edu/kurose_ross/interactive/longestprefix.php) | Auto-generated "which interface?" problems for GATE. Found by search; the site did not load during our check. |
| [YouTube search: "static vs dynamic routing explained"](https://www.youtube.com/results?search_query=static+vs+dynamic+routing+explained) | ⚠️ Search link: a specific video was not verified. |

---

## 10. Quick revision
1. **Routing** = choosing the path between networks, hop by hop; each router decides only the **next hop** from its **routing table** (destination/prefix, next hop, interface, metric).
2. **Lookup:** longest prefix match → default route 0.0.0.0/0 → drop.
3. **Static** = typed by admin: simple, secure, no bandwidth, no automatic recovery (small/stub networks, default route to ISP).
4. **Dynamic** = learned via protocols (RIP, OSPF, EIGRP, BGP): adapts and scales, costs bandwidth/CPU, complex.
5. **IGP** inside an AS (RIP, OSPF) · **EGP** between ASes (BGP) · **distance vector** (RIP) vs **link state** (OSPF) · routing builds the table, forwarding uses it.

---

## 11. Practice
→ [practice.md](practice.md) (5 questions + 3 MCQs, answers not given)
