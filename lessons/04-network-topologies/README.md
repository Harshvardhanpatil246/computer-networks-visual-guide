<!-- Folder: Lesson 4 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Bus: shared cable, collisions, cable break | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#bus) |
| 2. Star: central switch, one cable cut vs switch failure | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#star) |
| 3. Ring: one direction, token passing, broken ring | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#ring) |
| 4. Mesh: counting links n(n−1)/2, rerouting | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#mesh) |
| 5. Tree: hierarchy of stars, branch and root failure | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#tree) |
| 6. Hybrid: star offices + mesh routers | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#hybrid) |
| 📋 **Question bank: 64 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 4: Network Topologies 🟡 IMPORTANT

## 0. In one line
**Topology** = the **shape** of a network: how devices (nodes) are connected to each other. The main shapes are **Bus, Star, Ring, Mesh, Tree and Hybrid**.

> Connects to earlier lessons: Lesson 1 = nodes + links. Lesson 2 = how **big**. Lesson 3 = who does **what**. This lesson = how the links are **arranged**.

> 📌 **How important is this?** "What is network topology?" appears in fresher interview lists (GUVI, Simplilearn). Topology types and their pros and cons are **very common in MCQ rounds and government/bank exams**. In company interviews, expect 1 short question (definition, or "which topology is most reliable/common?"), not a deep discussion.

---

## 1. What is it? 🔴

**Network topology** = the arrangement of nodes and links in a network.

Two views 🟡:
- **Physical topology:** how devices are **actually wired** (the cables / connections you can see).
- **Logical topology:** how **data actually flows** between devices. It can differ from the physical layout.

| Topology | Shape | One-line idea |
|---|---|---|
| **Bus** | One main cable | All devices share one backbone cable |
| **Star** | Hub and spokes | All devices connect to one central device |
| **Ring** | Circle | Each device connects to two neighbours; data goes around |
| **Mesh** | Everyone to everyone | Many (or all) devices directly connected to each other |
| **Tree** | Hierarchy | Stars connected under a root, like branches |
| **Hybrid** | Mix | Two or more topologies combined |

---

## 2. Why do we need different topologies? 🟡
Every shape trades off **cost, reliability, speed and ease of setup**:
- Fewer cables → **cheaper**, but one failure can break everything (bus, ring).
- More cables → **more reliable** (data has other paths), but **expensive** (mesh).
- A central device → **easy to manage**, but that device becomes a single point of failure (star, from Lesson 3).

---

## 3. How does each one work?

### 3.1 Bus topology 🟡
```
 ⏹════════╤══════════╤══════════╤══════════╤════════⏹   ← backbone cable
          │          │          │          │            ⏹ = terminator
        [PC1]      [PC2]      [PC3]      [PC4]
```
- All devices connect to **one backbone cable**. A **terminator** at each end stops the signal from bouncing back.
- Data sent by one device travels along the whole cable, so **every device receives it**; only the addressed one keeps it.
- If two devices send at the same time, the signals **collide** (a **collision**), and both must resend.
- ✅ Cheap, least cable, easy for small networks.
- ❌ A **break in the backbone stops the whole network**; collisions increase with more devices; hard to find faults.
- Used in old Ethernet networks; rarely used today.

### 3.2 Star topology 🔴 (most common today)
```
        [PC1]   [PC2]
            \   /
  [PC6] ── [SWITCH] ── [PC3]
            /   \
        [PC5]   [PC4]
```
- Every device connects to a **central device** (a **switch** or hub). Data goes **through the centre**.
- ✅ One cable fails → **only that device** is affected. Easy to add/remove devices and find faults.
- ❌ The **central device is a single point of failure**: if it fails, the whole network stops. Needs more cable than bus.
- **Your home Wi-Fi and office LANs are star-shaped** (all devices connect to the router/switch).

### 3.3 Ring topology 🟡
```
     [A] ── [B]
    /          \
  [F]          [C]      data travels in one direction, through each device
    \          /
     [E] ── [D]
```
- Each device connects to **exactly two neighbours**, forming a circle. Data travels **in one direction**, passing through each device until it reaches the destination.
- Often uses a **token**: a special message that goes around the ring. **Only the device holding the token may send**, so there are **no collisions** (**token passing**, used in Token Ring networks).
- ✅ No collisions, orderly access, works well under heavy load.
- ❌ **One broken link or device can stop the whole ring**; adding a device disturbs the ring.
- A **dual ring** (two rings in opposite directions, as in FDDI) keeps working if one link breaks. 🟢

### 3.4 Mesh topology 🔴 (most reliable)
```
   [A]───────[B]
    │ \     / │
    │   \ /   │       full mesh: every device linked to every other
    │   / \   │
   [D]───────[C]
```
- **Full mesh:** every device is directly connected to every other device.
- **Number of links** for n devices = **n(n−1)/2**. Each device needs **n−1 ports**.
  - Example: 5 devices → 5×4/2 = **10 links**, 4 ports each.
- ✅ **Most reliable**: if one link fails, data takes another path. No traffic sharing on links; good privacy.
- ❌ **Very expensive**, lots of cabling and configuration, hard to install.
- **Partial mesh** (only important devices are interconnected) is common in **WANs and the Internet backbone** between routers.

### 3.5 Tree topology 🟡
```
              [Core switch]          ← root
              /           \
      [Switch A]         [Switch B]  ← branches
      /   |   \          /   |   \
   [PC] [PC] [PC]     [PC] [PC] [PC] ← leaves
```
- A **hierarchy of stars**: a root connects branch devices, which connect end devices.
- ✅ Easy to expand; good for large organisations and campuses (each floor/department is a branch).
- ❌ If a **branch** device fails, everything below it is cut off; if the **root** fails, branches cannot talk to each other.

### 3.6 Hybrid topology 🟡
- A **combination** of two or more topologies, e.g. star networks in each office connected by a partial mesh of routers.
- Most real-world large networks are hybrid. **The Internet is the biggest hybrid network.**

---

## 4. Real-world examples

| Where | Topology |
|---|---|
| Home Wi-Fi (all devices → router) | Star |
| Office floor (PCs → switch) | Star |
| Company with many floors/departments | Tree |
| Internet backbone between ISPs' routers | Partial mesh |
| Whole Internet | Hybrid |
| Old coaxial-cable Ethernet LANs | Bus |
| Token Ring / FDDI networks (older) | Ring |

---

## 5. Practical relevance (for a software engineer)
- **Data centres and cloud networks** use redundant designs (many paths, mesh-like) so one cable or switch failure doesn't take your app down. Same idea as Lesson 3's single point of failure.
- When debugging "**everyone in the office lost the Internet**", think star: is the **central switch/router** down?
- Distributed systems such as microservices and blockchain nodes form **logical** topologies (who talks to whom) on top of the physical network.

---

## 6. Important differences

### 6.1 Comparison table 🔴

| Feature | Bus | Star | Ring | Mesh (full) | Tree |
|---|---|---|---|---|---|
| Structure | One backbone | Central device | Circle | Everyone to everyone | Hierarchy of stars |
| Cables (n devices) | 1 backbone + n drops | n | n | **n(n−1)/2** | n−1 links (between devices, like a tree) |
| Cost | Lowest | Medium | Low–medium | **Highest** | Medium–high |
| One link fails | **Whole network** may fail | **Only that device** | **Whole ring** may fail (unless dual ring) | **Nothing**: other paths | Devices **below** that link |
| Single point of failure | Backbone cable | Central switch/hub | Any link/device | None | Root / branch devices |
| Collisions | Yes | Depends on central device (switch: no) | No (token passing) | No (dedicated links) | Depends |
| Adding devices | Easy | **Easiest** | Disturbs ring | Hard (new links to all) | Easy |
| Typical use | Old LANs | **Homes, offices (most common)** | Old Token Ring/FDDI | Internet backbone, critical systems | Large organisations |

### 6.2 Physical vs logical topology 🟡
| Physical | Logical |
|---|---|
| How devices are **wired** | How **data flows** |
| Example: PCs wired to a hub in a **star** | Data through a hub is broadcast to all, so it behaves like a **bus** |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Network topology is the arrangement of nodes and links in a network. The physical topology is how devices are actually connected, and the logical topology is how data flows. The main types are bus, star, ring, mesh, tree and hybrid."

### 🗣️ 30-second answer: "Explain the types of topology"
> "In bus, all devices share one backbone cable. It's cheap, but if the cable breaks the whole network stops. In star, every device connects to a central switch. It's the most common today, like home Wi-Fi; one cable failing affects only that device, but the switch is a single point of failure. In ring, each device connects to two neighbours and data goes around, often using a token. In mesh, devices are connected to each other directly, so it's the most reliable but the most expensive; a full mesh of n devices needs n into n minus 1 by 2 links. Tree is a hierarchy of stars, and hybrid combines types, like the Internet."

### ❓ Most asked questions
**Q1. What is network topology?** The arrangement of nodes and links; physical = wiring, logical = data flow.

**Q2. Which topology is most common?** Star (homes and offices).

**Q3. Which topology is most reliable?** Mesh: multiple paths, no single point of failure.

**Q4. Advantages and disadvantages of star?** ✅ One cable failure affects only one device; easy to add/troubleshoot. ❌ Central device is a single point of failure; more cable than bus.

**Q5. Disadvantage of bus?** Backbone break stops everything; collisions; hard to troubleshoot.

**Q6. Number of links in a full mesh of n devices?** n(n−1)/2; ports per device = n−1.

**Q7. What is token passing?** In a ring, a token circulates; only the holder can send, so there are no collisions.

### 🔁 Follow-up questions
- "Your home Wi-Fi is which topology?" → Star (router at the centre).
- "Why isn't mesh used everywhere if it's the most reliable?" → cost and complexity grow very fast: 10 devices need 45 links.
- "What topology is the Internet?" → Hybrid (with partial-mesh backbones).
- "What happens if the switch fails in a star?" → all devices lose connectivity.

### ⚠️ Common mistakes
- Saying "star has no single point of failure". The **central device** is one.
- Using n(n−1) instead of **n(n−1)/2** for mesh links (each link is shared by 2 devices).
- Confusing **topology** (shape) with **network type** (PAN/LAN/MAN/WAN = size).

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **Full mesh:** links = n(n−1)/2; I/O ports per device = n−1. Example: 6 devices → 15 links, 5 ports each.
- **Star:** n links (one per device to the hub). **Ring:** n links. **Bus:** 1 backbone + n drop lines.
- Mesh uses **point-to-point** links; bus is **multipoint** (connects to Lesson 1).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/) | Step-by-step voiced animations: bus collisions, star switch failure, ring token, mesh rerouting, tree, hybrid |
| [YouTube search: PowerCert "network topologies"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+network+topologies) | Short animated explainers. ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. **Topology = shape** of the network. Physical = wiring; logical = data flow.
2. **Bus:** one cable, cheap, break = all down, collisions. **Ring:** circle, token, break = all down.
3. **Star:** central switch, **most common**; switch = single point of failure.
4. **Mesh:** **most reliable**, most expensive; links = **n(n−1)/2**.
5. **Tree** = hierarchy of stars; **Hybrid** = mix (the Internet).

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/04-network-topologies/questions.html).
