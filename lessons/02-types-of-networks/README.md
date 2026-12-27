<!-- Folder: Lesson 2 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/)
> Every concept below has a step-by-step animation that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Network sizes: PAN → LAN → MAN → WAN | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#what) |
| 2. PAN: phone, smartwatch, earbuds, hotspot, out of range | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#pan) |
| 3. LAN: office, switch, Wi-Fi (WLAN), router, works without the Internet | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#lan) |
| 4. MAN: a bank's branches across one city | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#man) |
| 5. WAN: ATM to data centre, undersea cables, delay | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#wan) |
| 6. Internet vs Intranet vs Extranet | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#intranet) |
| 📋 **Question bank: 69 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/#practice) |

📄 Text versions: [questions.md](questions.md) (all 69 questions, no answers) · [practice.md](practice.md)

---

# Lesson 2: Types of Networks 🔴 MUST LEARN

## 0. In one line
Networks are classified mainly by **how large an area they cover**: **PAN** (around one person) → **LAN** (a building) → **MAN** (a city) → **WAN** (a country or the whole world).

> Connects to Lesson 1: a network = nodes + links. This lesson asks: **how big is the network?**

---

## 1. What is it? 🔴

Networks come in different sizes. We group them by **geographical area** (how much physical space they cover).

| Type | Full form | Covers | Everyday example |
|---|---|---|---|
| **PAN** | Personal Area Network | Around **one person** | Phone ↔ smartwatch ↔ Bluetooth earbuds |
| **LAN** | Local Area Network | A **room, building or campus** | Home Wi-Fi, college computer lab, office |
| **MAN** | Metropolitan Area Network | A **city** | A bank connecting its branches in one city; a city cable-TV network |
| **WAN** | Wide Area Network | A **country, continent or the world** | The **Internet**; a bank connecting all its branches and ATMs across India |

```
   ┌──────────────────────────────────────────────────────────┐
   │ WAN  (country / world)                                   │
   │   ┌────────────────────────────────────────────┐         │
   │   │ MAN  (city)                                 │         │
   │   │   ┌──────────────────────────┐              │         │
   │   │   │ LAN  (building)          │              │         │
   │   │   │   ┌──────────────┐       │              │         │
   │   │   │   │ PAN (person) │       │              │         │
   │   │   │   └──────────────┘       │              │         │
   │   │   └──────────────────────────┘              │         │
   │   └────────────────────────────────────────────┘         │
   └──────────────────────────────────────────────────────────┘
        smaller area  ───────────────────────►  bigger area
```

**Memory trick:** **P**ersonal → **L**ocal → **M**etropolitan → **W**ide = **P-L-M-W**, from smallest to biggest.

---

## 2. Why do we need different types? 🟡

One design cannot fit every size:
- Connecting earbuds to a phone needs **tiny range, low power**: Bluetooth is enough.
- An office needs **very fast, cheap, private** connections between nearby PCs.
- Connecting Mumbai to London needs **long-distance links** (fibre, undersea cables, satellites) that **telecom companies** build and rent out.

As the area grows: **cost goes up**, **speed goes down**, **delay goes up**, and **ownership moves** from you → your organisation → service providers.

---

## 3. How does each type work?

### 3.1 PAN: Personal Area Network 🟡
- Connects devices **around one person**, usually within a few metres. (About 10 m is often quoted, but range varies by device.)
- Technologies: **Bluetooth**, USB, mobile hotspot.
- Example: phone → smartwatch (Bluetooth), phone → earbuds, phone hotspot → your laptop.

### 3.2 LAN: Local Area Network 🔴
- Connects devices in **one limited area**: a home, office, school or building.
- **Owned privately** by one person or organisation.
- **Very fast** and **very low delay**. One source puts LAN delay at under a millisecond.
- Devices connect using **Ethernet cables** to a **switch**, or wirelessly via **Wi-Fi**.
  - **Switch** = a box that connects many devices inside a LAN and passes data between them. (Lesson 16 covers it.)
  - **WLAN** (Wireless LAN) = a LAN that uses Wi-Fi instead of cables. Your home Wi-Fi is a WLAN.
- A **router** connects the LAN to the Internet. A LAN can work **without** the Internet.

```
   [PC1]──┐
   [PC2]──┼──[ SWITCH ]──[ ROUTER ]────► Internet
   [Printer]┘     │
           📶 Wi-Fi access point
           [Laptop] [Phone]     ← all of this = one LAN
```

### 3.3 MAN: Metropolitan Area Network 🔴
- Covers a **city** or a large town. It is bigger than a LAN and smaller than a WAN.
- Usually connects **many LANs** in different parts of a city (often by fibre-optic cable).
- Owned by a large organisation, the city, or a **service provider** that rents it.
- Example: a bank's 20 branch LANs in Pune connected to its Pune regional office; a city cable-TV / broadband network.

### 3.4 WAN: Wide Area Network 🔴
- Covers a **large area**: across states, countries or continents.
- Connects many LANs and MANs that are far apart.
- Uses **long-distance links**: fibre networks of telecom companies, **leased lines** (a private line rented from a telecom company), undersea cables, satellites.
- **Usually not owned by one user**: built by telecom companies / ISPs and rented.
- **Slower and higher delay** than a LAN, because data travels far through many devices. One source says WAN delay is tens of milliseconds or more.
- **The Internet is the largest WAN.**

---

## 4. Real-world example: one bank, all four types

```
 PAN : Manager's phone ↔ Bluetooth earbuds (on a call)
 LAN : All PCs, printers and the passbook machine inside ONE branch
 MAN : All branches in Pune connected to the Pune regional office
 WAN : All regional offices + ATMs across India connected to the
       head office data centre in Mumbai (and the Internet)
```

When you withdraw cash at an ATM in Delhi from your Pune account, your request travels over the bank's **WAN** to the central server and back.

---

## 5. Practical relevance (for a software engineer)

- **Testing on LAN:** you run a website on your laptop and open it from your phone using your laptop's local IP (e.g. `192.168.x.x`). That works because both are on the same **LAN**.
- **Why far-away servers feel slow:** an API in a US data centre answers slower than one in Mumbai because of **WAN delay**. Cloud companies offer **regions** near users for this reason.
- **Company intranet apps** (HR portal, leave system) run only inside the company network.
- **Office network vs home:** at home you often need a **VPN** to reach company systems (Lesson 38).

---

## 6. Important differences

### 6.1 LAN vs MAN vs WAN 🔴 (very common question)

| Feature | LAN | MAN | WAN |
|---|---|---|---|
| Area | Building / campus | City | Country / world |
| Ownership | Private (one person/org) | Org, city, or service provider | Mostly telecom companies / ISPs (rented) |
| Speed | Highest | Medium | Lowest (compared to LAN) |
| Delay | Lowest (under a millisecond, per one source) | Medium | Highest (tens of ms or more, per one source) |
| Errors / congestion | Lowest | Medium | Highest |
| Setup & maintenance cost | Lowest | Medium | Highest |
| Typical technology | Ethernet, Wi-Fi | Fibre-optic, cable networks | Fibre networks, leased lines, undersea cables, satellite |
| Example | Home Wi-Fi, office | City-wide bank branch network | Internet, nationwide bank network |

> ⚠️ **About numbers:** websites quote very different ranges and speeds (for example LAN "100–1000 m" or "up to 2 km", MAN "5–50 km" or "10–100 km"). There is **no single official number**. In interviews, describe the **area** (building / city / country) and the **trend** (bigger → slower, costlier, more delay) instead of exact figures.

### 6.2 PAN vs LAN 🟡
| PAN | LAN |
|---|---|
| Devices of **one person** | Devices of **many people** in one place |
| Range of a few metres | A room to a building/campus |
| Bluetooth, USB, hotspot | Ethernet, Wi-Fi |
| Phone + watch + earbuds | Office PCs + printer |

### 6.3 Other types you should know by name 🟢
| Type | Meaning | Example |
|---|---|---|
| **WLAN** | Wireless LAN (uses Wi-Fi) | Home Wi-Fi |
| **CAN** (Campus Area Network) | Several LANs connected across one campus (bigger than LAN, smaller than MAN) | University with many buildings |
| **SAN** (Storage Area Network) | A dedicated high-speed network connecting servers to storage devices | Data centre storage |
| **GAN** (Global Area Network) | A worldwide network, e.g. using satellite links | Global satellite networks |

### 6.4 Internet vs Intranet vs Extranet 🟡
| | Internet | Intranet | Extranet |
|---|---|---|---|
| Who can access | **Anyone** | **Only employees** of one organisation | Employees **+ selected outsiders** (suppliers, partners, customers) |
| Example | google.com | Company HR / leave portal | Supplier portal to check orders |
| Access control | Public | Private, inside the company network | Private, with login for partners |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "Computer networks are classified by the area they cover. A PAN connects devices around one person, like a phone and Bluetooth earbuds. A LAN covers a small area like an office or home. A MAN covers a city by connecting several LANs. A WAN covers a large area like a country or the whole world. The Internet is the largest WAN."

### 🗣️ 30-second answer: "Difference between LAN, MAN and WAN?"
> "The main difference is the area. A LAN covers a building, like an office or home Wi-Fi. It's privately owned, very fast and has very low delay. A MAN covers a city, for example a bank connecting all its branches in one city. A WAN covers countries or the whole world, like the Internet or a bank's nationwide network. WANs are usually built by telecom companies, so as we go from LAN to WAN, the cost and delay increase and the speed usually decreases."

### ❓ Most asked questions
**Q1. What are the types of computer networks?** By area: PAN, LAN, MAN, WAN. Others: WLAN, CAN, SAN, GAN.

**Q2. Difference between LAN, MAN and WAN?** Area (building / city / country-world), ownership (private / org-provider / telecom), speed (high → low), delay and cost (low → high).

**Q3. What is a PAN? Example?** A network around one person: phone + smartwatch + earbuds via Bluetooth.

**Q4. Is the Internet a LAN or a WAN?** A WAN. It is the largest WAN.

**Q5. What is a WLAN?** A LAN that uses Wi-Fi instead of cables.

**Q6. Intranet vs Internet vs Extranet?** Public to everyone / private to employees / private but shared with selected partners.

**Q7. Which network is fastest and why?** LAN: short distance, few devices in between, privately controlled.

### 🔁 Follow-up questions
- "Your home Wi-Fi is which type?" → **LAN** (specifically a **WLAN**).
- "Your phone's hotspot connected to your laptop?" → **PAN**.
- "Why is a WAN slower than a LAN?" → data travels much longer distances through many routers and shared provider links, so delay and chances of congestion and errors are higher.
- "Who owns a WAN?" → usually telecom companies / ISPs; organisations rent links (leased lines).
- "Can a LAN work without the Internet?" → Yes.

### ⚠️ Common mistakes
- Saying "the Internet is a LAN". It is a WAN.
- Giving exact distances as facts. Describe areas instead; numbers differ by source.
- Confusing **intranet** (private) with **Internet** (public).
- Thinking a MAN is just a "big LAN". It usually connects **many LANs** across a city.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **IEEE standards** (IEEE = the organisation that publishes networking standards):
  - **802.3** = **Ethernet** (wired LAN)
  - **802.11** = **Wi-Fi** (wireless LAN)
  - **802.15** = **Wireless PAN** (Bluetooth is based on 802.15.1)
- **Leased line** = a dedicated point-to-point link rented from a telecom company, often used to build a company WAN (connects to Lesson 1's point-to-point idea).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/) | Step-by-step animations of PAN, LAN, MAN, WAN and intranet/extranet |
| [TeleGeography Submarine Cable Map](https://www.submarinecablemap.com/) | The undersea cables that make the world's largest WAN (the Internet) possible |
| [YouTube search: PowerCert "LAN MAN WAN"](https://www.youtube.com/results?search_query=PowerCert+Animated+Videos+network+types+LAN+MAN+WAN) | Short animated explainers. ⚠️ **Search link**: the specific video was not verified. |

---

## 10. Quick revision
1. Classified by **area**: **PAN < LAN < MAN < WAN** (P-L-M-W).
2. **LAN** = building, private, fastest, lowest delay. **WLAN** = Wi-Fi LAN.
3. **MAN** = city, connects many LANs. **WAN** = country/world, rented from telecom companies.
4. **Internet = largest WAN.** Bigger network → more cost and delay, usually less speed.
5. **Intranet** = employees only; **Extranet** = employees + selected partners; **Internet** = everyone.

---

## 11. Practice
👉 Answer the questions in [practice.md](practice.md), or use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/02-types-of-networks/questions.html).
