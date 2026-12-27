<!-- Folder: Lesson 16 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Repeater: a weak signal is regenerated | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#repeater) |
| 2. Hub: copies every frame to every port, and a collision | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#hub) |
| 3. Bridge: joins two segments and filters by MAC | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#bridge) |
| 4. Switch: learn, flood, forward (the MAC table fills up) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#switch) |
| 5. Router: joins networks, reads the routing table, stops broadcasts | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#router) |
| 6. Inside your home "Wi-Fi router": modem + router + switch + access point | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#homebox) |
| 7. Collision vs broadcast domains: hub, switch, router, VLAN | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#domains) |
| 📋 **Question bank: 65 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 16: Networking Devices (Hub, Repeater, Bridge, Switch, Router, Gateway, Modem, Access Point) 🔴 MUST LEARN

## 0. In one line
A **repeater** and a **hub** just copy bits (**layer 1**), a **bridge** and a **switch** forward frames by **MAC address** inside one network (**layer 2**), and a **router** forwards packets by **IP address** between different networks (**layer 3**). A **modem** connects you to your provider's line, an **access point** adds Wi-Fi, and a **gateway** joins networks that use different protocols.

> Recap from Lessons 6, 7 and 13: hub = layer 1, switch = layer 2 (MAC), router = layer 3 (IP), and the router is your **default gateway**. This lesson explains every device properly, shows how a switch **learns**, and teaches the **collision domain vs broadcast domain** question.

> 📌 **Asked as:** "What is the difference between a Hub, Switch, and Router?" (underratedcoder Q12, Tecmint Q10, SoftwareTestingHelp Q7) · "What is a switch?" / "What is a router?" (GUVI Q17 / Q16; also in PrepInsta's "TCS Computer Network Questions" section, Q7 / Q8) · "What is a hub?" (GUVI Q18) · "What is the difference between a router and a switch?" (Unstop Q21) · "What are collision domains and broadcast domains?" (Unstop Q40) · "What is VLAN?" (GUVI Q22) · "What are the different type of networking / internetworking devices?" (IndiaBIX Q97). underratedcoder lists **hub/switch/router** as an interview focus for TCS, Infosys, Wipro, Cognizant, Capgemini and Accenture.

---

## 1. What is it?

### 1.1 Networking devices and the layer map 🔴
**Networking devices** are the boxes in the middle of a network that connect devices, carry signals further, and move data to the right place. Each works at a different **OSI layer** (Lesson 6). The layer tells you **what the device can read**, so how "smart" it is.

| Layer | Device | What it can read | In one line |
|---|---|---|---|
| **1** Physical | Repeater, Hub | Only bits (signals) | Copies signals; no addresses |
| **2** Data Link | Bridge, Switch (and access point, NIC) | **MAC** addresses (frames) | Delivers frames inside **one** network |
| **3** Network | Router (and layer 3 switch) | **IP** addresses (packets) | Moves packets **between** networks |
| Up to 7 | Gateway (protocol converter) | Can work at every layer | Joins networks that use **different protocols** |

```
 Layer 3   ROUTER          knows WHERE (which network)  → IP address
 Layer 2   SWITCH, BRIDGE  knows WHO   (which device)   → MAC address
 Layer 1   HUB, REPEATER   knows NOTHING, just repeats bits
```

**NIC (Network Interface Card):** the card or chip in each device (Wi-Fi chip, Ethernet port) that connects it to the network. It has the device's **MAC address** (Lesson 13).

---

## 2. Why do we need them?
- A cable joins only **two** devices → to connect **many** devices we need a hub or (today) a **switch**.
- Signals get weaker with distance → a **repeater** regenerates them.
- Sending everything to everyone wastes bandwidth and causes collisions → **bridges and switches** send frames only where needed.
- Your network must reach **other networks** (the internet) → a **router**.
- Your provider's line uses a different kind of signal → a **modem** (or **ONT** for fibre).
- Phones and laptops need to connect without cables → an **access point**.
- Two networks speak completely different protocols → a **gateway**.

---

## 3. How does it work?

### 3.1 Repeater 🟡 (layer 1)
- **Attenuation:** a signal gets **weaker and noisier** as it travels. A normal copper Ethernet run is limited to about **100 metres**.
- A **repeater** has **2 ports**. It receives the weak signal, **regenerates** the original bits and sends them on at full strength → the network can reach further.
- **Regenerate ≠ amplify:** an amplifier also boosts the noise; a repeater rebuilds clean 1s and 0s.
- It reads **no addresses**, does no filtering, and does not reduce collisions.
```
 PC A ───── weak ──▶ [REPEATER] ── fresh, full strength ──▶ PC B
```

### 3.2 Hub 🔴 (layer 1, "multiport repeater")
- Many ports. Whatever comes in on one port is copied out of **every other port**.
- It **cannot read MAC addresses**. Every device receives every frame; the wrong NICs just drop it.
- All ports share one channel → if two devices send together, the signals **collide**. A hub = **1 collision domain + 1 broadcast domain**.
- **Half duplex** (send **or** receive, not both), **shared bandwidth**, **no privacy**. **Obsolete** today; switches replaced hubs.
```
            PC B (drops it)
              │
 PC A ──▶  [ HUB ]  ──▶ copies to ALL ports
              │    \
     PC D (drops)   PC C (keeps it)
```

### 3.3 Bridge 🟡 (layer 2)
- Joins **two LAN segments** (of the same type) and reads **MAC addresses**.
- Learns which MACs are on each side. Destination on the **same side → filter** (don't forward). Destination on the **other side → forward**.
- Each side becomes its **own collision domain**; both sides remain **one broadcast domain**.
- A **switch = multiport bridge** with fast hardware. Bridges are mostly replaced by switches.

### 3.4 Switch 🔴 (layer 2, "multiport bridge")
Connects devices **inside one network** (LAN). It keeps a **MAC address table** (also called the **CAM table**): MAC address → port.

| Step | What the switch does |
|---|---|
| **1. Learn** | Frame arrives → record "**source** MAC is on this port" |
| **2. Look up** | Search the table for the **destination** MAC |
| **3a. Forward** | Found → send out of **that one port only** |
| **3b. Flood** | Unknown destination (unknown unicast) or **broadcast** → send out of **all ports except the incoming one** |
| **3c. Filter** | Destination is on the same port it came from → drop it |
| **4. Age out** | Unused entries are removed after a while (Cisco default **300 seconds**) |

```
 Switch just turned on, table empty. A (port 1) sends to C (port 3):
   1. LEARN   A → port 1
   2. FLOOD   C unknown → send to ports 2, 3, 4 (B and D drop it)
 C replies to A:
   3. LEARN   C → port 3
   4. FORWARD A is known → only port 1
 From now on A ↔ C go straight to the right port.
```
- **Full duplex:** each port is its own link, so send and receive happen at the same time → **no collisions**, and **each port is its own collision domain**.
- **One broadcast domain** by default (broadcasts like an ARP request go to every port). **VLANs** can split it.
- 🟢 **Managed vs unmanaged:** unmanaged = plug and play (home); managed = configurable (VLANs, port security), used in offices.
- 🟢 **Layer 3 switch:** a switch that can **also route** between VLANs/subnets using IP addresses, in hardware. Used in campus and data-centre networks.

### 3.5 Router 🔴 (layer 3)
- Connects **different networks** (home network ↔ provider ↔ internet) and forwards **packets** using the **destination IP address**.
- **Routing table:** "destination network → interface / next router". The router uses the **most specific match**; if nothing matches, the **default route** (e.g. towards the internet). See your PC's table with `route print` (Windows) or `ip route` (Linux).
- **Chooses the best path** when many paths exist. Routes are static (typed by an admin) or learned by **routing protocols** like OSPF and BGP (Lessons 22–23).
- **Does not forward broadcasts** → **separates broadcast domains**. **Each router interface is its own broadcast domain** (and its own collision domain).
- MAC addresses change at every router hop; IP addresses stay (Lessons 8 and 13).
- Often also does **NAT** (Lesson 14), **DHCP** (Lesson 30) and basic firewall rules.
```
  Network 1 (192.168.1.0/24)              Network 2 (10.0.0.0/24)
  PC1 ─┐                                         ┌─ Server
       ├─ [SWITCH] ── if1 [ROUTER] if2 ── [SWITCH]┤
  PC2 ─┘                  │                      └─ PC3
                       Internet (default route)
  Routing table: 192.168.1.0/24 → if1 · 10.0.0.0/24 → if2 · anything else → internet
```

### 3.6 Modem 🟡
- **Modem = MOdulator–DEModulator.** Modulation = putting digital data onto an analog carrier signal; demodulation = getting it back.
- Converts **digital ↔ analog** for a **telephone line (DSL modem)** or a **cable-TV line (cable modem)**.
- **Fibre:** the box is an **ONT** (Optical Network Terminal, also called **ONU**). It converts **light ↔ electrical** signals. Strictly it is **not** a modem, but it plays the same role, so people call it "the modem". Many fibre plans give **one box** that combines the ONT, a router and Wi-Fi.

### 3.7 Access point (AP) 🟡
- Gives **Wi-Fi access to a wired network**: devices connect by radio, the AP connects to a switch/router by cable.
- Works mainly at **layer 2** (bridges Wi-Fi frames onto Ethernet). An AP alone does **not** route or do NAT.

### 3.8 Your home "Wi-Fi router" is a combo box 🔴
```
                ┌──────────── "Wi-Fi router" box ─────────────┐
 Provider line ─┤ [Modem / ONT] ── [Router: DHCP, NAT, gateway] │
 (fibre/DSL/    │                     │              │          │
  cable)        │           [Switch: LAN ports]  [Access point] │
                └─────────────────────┼──────────────┼──────────┘
                                  Desktop, TV      Phone, laptop (Wi-Fi)
```
| Part | Job |
|---|---|
| **Modem / ONT** (sometimes a separate box) | Talks to the provider's line |
| **Router** | Home network ↔ internet; DHCP; NAT; it is your **default gateway** (often 192.168.1.1 or 192.168.0.1) |
| **Switch** | The LAN ports at the back |
| **Access point** | The Wi-Fi radio |

In offices these are **separate devices**: an edge router or firewall, many switches, many access points.

### 3.9 Gateway: two different meanings 🔴
| | Meaning 1: Gateway (protocol converter) | Meaning 2: Default gateway |
|---|---|---|
| What | Connects networks using **different protocols** and **translates** between them | The **router** a device sends packets to when the destination is **outside** its network |
| Layer | Can work at **any layer, up to 7** | Layer 3 (a router's IP address) |
| Example | Mainframe ↔ TCP/IP network; email gateway; IoT gateway (Zigbee/Bluetooth sensors → IP) | `ipconfig` → "Default Gateway: 192.168.1.1" |

- **Gateway vs router:** a router joins networks that use the **same** protocol (IP); a gateway joins **different** kinds of networks and converts protocols.
- Older TCP/IP documents used "gateway" to mean "router". That is why the router's IP is called the **default gateway**.

### 3.10 Collision domain vs broadcast domain 🔴
- **Collision domain** = the part of a network where frames sent at the same time can **collide**.
- **Broadcast domain** = all devices that receive a **broadcast** frame.

| Device | Collision domains | Broadcast domains |
|---|---|---|
| **Hub** (any ports) | **1** (all ports share it) | **1** |
| **Bridge** (2 ports) | **2** | **1** |
| **Switch** (N ports in use) | **N** (one per port) | **1** (without VLANs) |
| **Router** (K interfaces in use) | **K** | **K** (one per interface) |

**How to count in a diagram:** collision domains = links that end at a switch, bridge or router port (a whole hub = 1). Broadcast domains = router interfaces in use (+ each VLAN).

### 3.11 VLAN 🟢 (awareness)
- A **VLAN (Virtual LAN)** splits one switch (or many) into **separate logical networks**, e.g. HR = VLAN 10, Sales = VLAN 20.
- Each VLAN is its **own broadcast domain** → less broadcast traffic, better security, no rewiring when people move.
- Different VLANs need a **router or layer 3 switch** to talk.

---

## 4. Real-world example: from your phone at home to a company's server
| Step | Device | What happens |
|---|---|---|
| 1 | Phone's **NIC** (Wi-Fi chip) | Sends a Wi-Fi frame with its MAC address |
| 2 | **Access point** (in the home box) | Passes it from radio onto the wired side |
| 3 | **Router** (in the home box) | Default gateway: reads the destination IP, does NAT, sends it out |
| 4 | **ONT / modem** | Converts data into light (fibre) or line signals (DSL/cable) |
| 5 | Provider **routers** | Each picks the next hop by destination IP |
| 6 | Company **firewall → load balancer** | Checks traffic, picks one of many servers (Lessons 38, 41) |
| 7 | Data-centre **switches** | Deliver the frame to the server's port by MAC address |

---

## 5. Practical relevance (for a software engineer)
- `ipconfig` / `ip route` shows your **default gateway**. If you can't ping it, the problem is in your local network (Wi-Fi, cable, switch), not the internet.
- **Cloud networks** use the same ideas in software: AWS/Azure **VPC subnets** behave like VLANs/networks, **route tables** are routing tables, and **internet gateways / NAT gateways** connect them to the internet.
- **Docker** creates a virtual **bridge** (`docker0`) that works like a software switch between containers.
- Big websites put **load balancers** and **firewalls** in front of servers (Lessons 38, 41).
- On a shared network (hub, open Wi-Fi), others may capture traffic: always use **HTTPS**.

---

## 6. Important differences

### 6.1 All devices at a glance 🔴
| Device | OSI layer | Address used | Sends data to | Collision domains | Broadcast domains | Example use |
|---|---|---|---|---|---|---|
| NIC | 1–2 | Has a MAC | The network | n/a | n/a | Wi-Fi chip in a laptop |
| Repeater | 1 | None | The other port | Does not split | Does not split | Extend a long cable run |
| Hub | 1 | None | **All** other ports | 1 for the whole hub | 1 | Old LANs (obsolete) |
| Bridge | 2 | MAC | Other side only if needed | 1 per port | 1 | Join two LAN segments |
| Switch | 2 | MAC | **One** port (floods if unknown/broadcast) | 1 per port | 1 (no VLANs) | Office / home LAN ports |
| Layer 3 switch 🟢 | 2 + 3 | MAC + IP | One port; routes between VLANs | 1 per port | 1 per VLAN | Campus core |
| Router | 3 | IP | Best next hop / network | 1 per interface | 1 per interface | Home ↔ internet |
| Access point | 2 (mainly) | MAC | Wireless ↔ wired | n/a (Wi-Fi shares the air) | Extends the LAN's | Office Wi-Fi |
| Modem | 1 (conversion) | None for forwarding | Provider's line | n/a | n/a | DSL / cable broadband |
| Gateway | Up to 7 | Depends on protocols | Another type of network | Each side is a separate network | Each side is a separate network | Protocol translation |

### 6.2 Hub vs Switch vs Router 🔴 (the classic question)
| Feature | Hub | Switch | Router |
|---|---|---|---|
| Layer | 1 Physical | 2 Data Link | 3 Network |
| Reads | Nothing (bits) | MAC address | IP address |
| Sends to | All ports | Only the right port | Right network / next hop |
| Connects | Devices in one LAN | Devices in one LAN | Different networks |
| Data unit | Bits | Frames | Packets |
| Table | None | MAC address table | Routing table |
| Collision domains | 1 | 1 per port | 1 per interface |
| Broadcast domains | 1 | 1 | 1 per interface |
| Duplex | Half | Full | Full |

### 6.3 Switch vs Router 🔴
| | Switch | Router |
|---|---|---|
| Job | Connects devices **within** a network | Connects **different** networks |
| Layer / address | 2 / MAC | 3 / IP |
| Broadcasts | Forwards (1 broadcast domain) | Blocks (separates broadcast domains) |
| Extras | VLANs (managed) | NAT, DHCP, firewall rules, best path |

### 6.4 Bridge vs Switch 🟡
| | Bridge | Switch |
|---|---|---|
| Ports | Usually 2 | Many ("multiport bridge") |
| Connects | Two LAN segments | Individual devices |
| Speed | Slower, often software | Fast hardware (ASICs) |
| Same | Layer 2, MAC learning, filtering, splits collision domains, 1 broadcast domain | |

### 6.5 Modem vs Router 🟡
| | Modem | Router |
|---|---|---|
| Job | Converts signals for the provider's line | Forwards packets between networks |
| Layer | 1 | 3 |
| DHCP / NAT / Wi-Fi | No (unless combo box) | Yes (Wi-Fi if it has an AP inside) |

- **Repeater vs hub:** both layer 1; repeater = 2 ports (distance), hub = many ports (connects many devices).
- **Access point vs router:** AP adds Wi-Fi to a network (layer 2); router joins networks (layer 3).

### 6.6 Previews 🟢
- **Brouter:** old bridge + router combo (routes routable protocols, bridges the rest).
- **Firewall:** allows/blocks traffic by rules (Lesson 38). **Load balancer:** spreads requests over many servers (Lesson 41).

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "A hub is a layer 1 device that copies every frame to all ports, so all devices share one collision domain. A switch is a layer 2 device that learns MAC addresses and forwards each frame only to the destination's port, so every port is its own collision domain. A router is a layer 3 device that connects different networks and forwards packets by IP address using a routing table; it also separates broadcast domains."

### 🗣️ 30-second answer: "Hub vs switch vs router?"
> "All three connect devices, but at different layers. A hub works at layer 1; it can't read addresses, so it repeats every signal to every port. That causes collisions, it's half duplex, and it's obsolete now. A switch works at layer 2. It learns which MAC address is on which port from the source address of each frame, and then forwards frames only to the right port; unknown destinations and broadcasts are flooded. So each port is its own collision domain, but it's still one broadcast domain. A router works at layer 3. It connects different networks, like my home network and the internet, and forwards packets by destination IP using its routing table. It doesn't forward broadcasts, so it separates broadcast domains. My home Wi-Fi router actually combines a router, a switch, an access point and often a modem."

### ❓ Most asked questions
**Q1. Hub vs switch vs router?** Layer 1 / 2 / 3; all ports / one port / right network; nothing / MAC / IP; domains 1+1 / per port+1 / per interface.

**Q2. What is a switch? How does it learn?** Layer 2; learns the source MAC → port; forwards known, floods unknown and broadcast; full duplex.

**Q3. What is a router?** Layer 3; connects different networks; routing table; best path; blocks broadcasts.

**Q4. Switch vs router?** Within a network vs between networks; MAC vs IP; 1 broadcast domain vs separates them.

**Q5. Collision vs broadcast domains, per device?** Hub 1/1; switch N/1; router K/K.

**Q6. What is a VLAN?** A logical split of a switched network into separate broadcast domains; needs a router / layer 3 switch between VLANs.

**Q7. What is a gateway? vs router?** Protocol converter (up to layer 7) vs same-protocol forwarding (layer 3). "Default gateway" = your router's IP.

**Q8. What does a modem do?** Digital ↔ analog for DSL/cable lines; fibre uses an ONT (light ↔ electrical).

### 🔁 Follow-up questions
- "What does a switch do with an unknown destination MAC?" → Floods it to all ports except the incoming one, then learns from the reply.
- "Does a switch forward broadcasts? A router?" → Switch yes (within the VLAN); router no.
- "Is your home Wi-Fi router really a router?" → It's a combo: router + switch + AP (+ modem/ONT), with DHCP and NAT.
- "Why did switches replace hubs?" → No collisions, full duplex, full bandwidth per port, privacy.
- "What is a layer 3 switch?" → A switch that can also route between VLANs/subnets.
- "Bridge vs switch?" → Switch = multiport bridge in fast hardware.

### ⚠️ Common mistakes
- Saying a switch uses **IP** addresses (only a layer 3 switch also does).
- Saying a switch **separates broadcast domains** (it separates **collision** domains).
- Saying a switch "always sends to one port" (it **floods** unknown and broadcast frames).
- Calling the home box "just a router" or "just a modem".
- Mixing up **gateway** (protocol converter) and **default gateway** (router's IP).
- Saying a repeater "amplifies" (it **regenerates**).

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **Switching methods:** store-and-forward (whole frame + CRC check, then forward), cut-through (forward after reading the destination MAC), fragment-free (first 64 bytes).
- **Transparent bridges** learn MACs by themselves (backward learning). Loops are prevented by **STP (Spanning Tree Protocol, IEEE 802.1D)**.
- **Counting:** 3 hubs (4 PCs each) on one switch → **3** collision domains, **1** broadcast domain. Two switches joined by a router → **2** broadcast domains.
- **VLAN tag:** IEEE **802.1Q**, 4-byte tag, **12-bit** VLAN ID (4096 values; 0 and 4095 reserved).
- Typical MCQ: repeater/hub → physical; bridge/switch → data link; router → network; gateway → all layers.
- Hub-based Ethernet used **CSMA/CD** for collisions (Lesson 21).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/) | Voiced animations: repeater, hub collision, bridge filtering, switch MAC learning, router + routing table, inside the home Wi-Fi box, collision vs broadcast domains |
| [Practical Networking: Network Devices (Lesson 1b)](https://www.youtube.com/watch?v=H7-NR3Q3BeI) | Builds up from repeater → hub → bridge → switch → router, the same order as this lesson. Link taken from Practical Networking's own course page. |
| [Practical Networking: Everything Switches do (Lesson 4a)](https://www.youtube.com/watch?v=AhOU2eOpmX0) | How a switch learns, floods and forwards, with the MAC table |
| [Practical Networking: Key Players](https://www.practicalnetworking.net/series/packet-traveling/key-players/) | Diagrams: switch = within networks, router = between networks |
| [Cloudflare: What is a network switch?](https://www.cloudflare.com/learning/network-layer/what-is-a-network-switch/) | Short article comparing switches and routers |
| [YouTube search: "collision domain vs broadcast domain"](https://www.youtube.com/results?search_query=collision+domain+vs+broadcast+domain+hub+switch+router) | ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **Layer 1:** repeater (2 ports, regenerates), hub (multiport repeater, sends to all). **Layer 2:** bridge (2 segments), switch (multiport bridge), both use **MAC**. **Layer 3:** router, uses **IP**.
2. **Switch:** learn source MAC → forward to one port if known → flood if unknown or broadcast. Full duplex.
3. **Router:** connects different networks, routing table, best path, blocks broadcasts; it is your default gateway.
4. **Domains:** hub 1/1 · switch 1 per port / 1 · router 1 broadcast domain per interface. VLANs also split broadcast domains.
5. **Home Wi-Fi router** = router + switch + AP (+ modem/ONT). **Modem** = digital ↔ analog; fibre uses an **ONT**. **Gateway** = protocol converter; **default gateway** = your router's IP.

---

## 11. Practice
👉 Open [practice.md](practice.md). For the full question bank (65 questions), use the [website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/16-networking-devices/questions.html).
