<!-- Folder: Lesson 17 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is a transmission medium? Guided (wired) vs unguided (wireless) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#media) |
| 2. Twisted pair: why twisting the wires cancels noise | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#twisted) |
| 3. Fibre optic: light bouncing inside the core (total internal reflection) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#fibre) |
| 4. Attenuation and noise: the signal fades, a repeater restores it | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#terms) |
| 5. Radio vs microwave vs infrared: range, walls and line of sight | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#wireless) |
| 6. Choosing the right medium: four real scenarios | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#choose) |
| 📋 **Question bank: 65 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 17: Transmission Media (wired vs wireless) 🟢 AWARENESS

## 0. In one line
A **transmission medium** is the **physical path** a signal travels on, from sender to receiver. **Guided (wired)** media keep the signal inside a cable: **twisted pair, coaxial, fibre optic**. **Unguided (wireless)** media send it through air or space: **radio waves, microwaves, infrared**.

> Connects to earlier lessons: Lesson 1 named the **medium** as one part of every network. Lesson 6 put it under the **Physical layer** (layer 1), which turns bits into signals. Lesson 16 gave us the **repeater**, which fixes weak signals on long cables.

> 📌 **How important is this?** Honestly: **low for company technical interviews**. None of the fresher lists we checked (GUVI, underratedcoder, SoftwareTestingHelp) had a transmission-media question, and the mass-recruiter topic lists don't mention it. But it is **common in MCQ rounds and government/bank exams** (IBPS SO IT lists "Data Communication"), and some prep lists do ask short questions: "types of transmission media" (IndiaBIX), "why are cables shielded and twisted?", "advantages of fibre", "maximum UTP length", "straight-through vs crossover" (Guru99, Tecmint), "Tell us about UTP cable" (Simplilearn). Learn the **two categories, the three cables, the three wireless types and the key terms**. Skip deep physics.

> 📌 **Asked as:** "What are the categories of Transmission media?" (IndiaBIX Q41) · "What are the types of Transmission media?" (IndiaBIX Q94) · "What is the purpose of cables being shielded and having twisted pairs?" (Guru99 Q31) · "What advantages does fiber optics have over other media?" (Guru99 Q63) · "What is the maximum length allowed for a UTP cable?" (Guru99 Q10) · "Tell us about UTP cable." (Simplilearn) · "When do you Need a Crossover Cable?" (Tecmint Q16) · "What is bandwidth?" (Unstop Q20, IndiaBIX Q93) · "Tell us the maximum segment length of the 100Base-FX network." (Simplilearn; Guru99 Q100).

---

## 1. What is it? 🔴 (know the two categories)

Inside a computer, data is just bits (1s and 0s). To reach another device, bits must travel as a **signal**:
- an **electric pulse** (in copper wire),
- a **flash of light** (in glass fibre), or
- an **electromagnetic wave** (through the air).

The path the signal travels on is the **transmission medium**. It is part of the **Physical layer** picture (layer 1). Some textbooks put the medium itself just below layer 1 and call it "layer 0"; either way, it is the bottom of the stack.

```
                     Transmission media
                  ┌──────────┴───────────┐
          Guided (wired)          Unguided (wireless)
       ┌───────┼────────┐        ┌───────┼──────────┐
  Twisted   Coaxial   Fibre    Radio  Microwave  Infrared
   pair      cable    optic    waves  (+satellite)
  (copper)  (copper)  (light)
```

| | Guided (wired, bounded) | Unguided (wireless, unbounded) |
|---|---|---|
| Signal travels | Inside a cable | Through air, water or space |
| Signal form | Electric current (copper) or light (fibre) | Electromagnetic waves |
| Types | Twisted pair, coaxial, fibre optic | Radio waves, microwaves, infrared |
| Example | Ethernet cable, cable TV wire, home fibre | Wi-Fi, mobile data, Bluetooth, TV remote |

---

## 2. Why do we need different media?
Every medium trades off **speed (bandwidth), distance, cost, noise protection and mobility**:
- **Copper twisted pair** is cheap and easy, but limited to about 100 m and affected by electrical noise.
- **Fibre** is very fast and goes kilometres, but costs more to install.
- **Wireless** gives freedom to move, but is slower, less stable and easier to eavesdrop on.

So real networks **mix** them: phone → Wi-Fi → router → Cat6 cable → switch → fibre → ISP → undersea fibre → another country.

---

## 3. How does each one work?

### 3.1 Twisted pair cable 🟡 (the Ethernet cable)
Copper wires twisted together in **pairs**. A normal Ethernet cable has **4 pairs = 8 wires**.

**Why twist the wires?** 🔴
- Motors, power cables and other wires create **electromagnetic interference (EMI)**: unwanted electrical noise.
- If the two wires of a pair ran straight, the **nearer wire would pick up more noise**. The two wires would no longer match → errors.
- Twisting makes the wires **swap places again and again**, so **both pick up about the same noise**.
- The receiver reads the **difference** between the two wires → the equal noise **cancels out**.
- Twisting also reduces **crosstalk** (signal leaking from one pair into the next pair). Different pairs use different twist rates for this reason.

```
 straight:  ═══════════════   ⚡ noise hits the top wire more → mismatch ✖
            ───────────────

 twisted:   ╲╱╲╱╲╱╲╱╲╱╲╱╲╱   ⚡ noise hits both wires equally → cancels ✔
            ╱╲╱╲╱╲╱╲╱╲╱╲╱╲
```

**UTP vs STP** 🟡

| | UTP (Unshielded Twisted Pair) | STP (Shielded Twisted Pair) |
|---|---|---|
| Shield | None | Foil or braided metal around pairs and/or the whole cable |
| Noise protection | Good (twisting only) | Better (twisting + shield) |
| Cost, handling | Cheaper, thinner, easier | Costlier, stiffer, shield must be grounded |
| Used in | **Most home/office Ethernet**, phone lines | Factories, near heavy machinery |

**Categories** 🟢 (checked on reference pages; speeds depend on the devices too)

| Category | Rated frequency | Typical Ethernet speed | Max length |
|---|---|---|---|
| Cat5e | 100 MHz | 1 Gbps (up to 2.5 Gbps) | 100 m |
| Cat6 | 250 MHz | 1 Gbps at 100 m; **10 Gbps only up to ~55 m** | 100 m |
| Cat6a | 500 MHz | 10 Gbps | 100 m |

- **100 m** per run (usually 90 m fixed cable + 10 m patch cords). Longer → switch/repeater (Lesson 16) or fibre.
- ⚠️ **Sources differ** on Cat6 at 10 Gbps: 55 m is the common figure; some guidance says 37–55 m depending on crosstalk.
- **Connector:** **RJ-45** (8 pins) for Ethernet; **RJ-11** (smaller) for telephone cables.
- 🟢 **Straight-through vs crossover:** straight-through connects **different** devices (PC → switch); crossover swaps send/receive wires to connect **similar** devices (PC → PC). Modern ports have **Auto-MDI-X** and adjust automatically, so straight-through works almost everywhere.

### 3.2 Coaxial cable 🟢
```
  ┌─ outer plastic jacket
  │ ┌─ metal braid / foil shield   (blocks outside noise)
  │ │ ┌─ insulating layer
  │ │ │ ┌─ central copper conductor (carries the signal)
  ▼ ▼ ▼ ▼
 ( ( ( ● ) ) )      "co-axial" = all layers share the same axis
```
- Good noise protection thanks to the shield.
- **Used for:** **cable TV**, **cable broadband**, CCTV. **Older Ethernet** (10BASE2 "thinnet", 10BASE5 "thicknet") used coax in a **bus topology** (Lesson 4).
- **Today:** not used for office LANs any more (twisted pair and fibre replaced it). Some prep sites say coax is "no longer used" in networks; better: "not for LANs, but cable-internet connections still run on coax."
- Connectors: **BNC** (old Ethernet, CCTV), **F-type** (cable TV).

### 3.3 Fibre-optic cable 🟡
- Data travels as **pulses of light** in very thin glass (sometimes plastic). **Light on = 1, off = 0.** A **laser or LED** sends; a light detector receives.
- **Structure:** **core** (glass that carries the light) → **cladding** (glass with a **lower refractive index**, i.e. it bends light less) → protective coating and jacket.
- **Total internal reflection:** when light hits the core–cladding boundary at a shallow enough angle (beyond the **critical angle**), **all of it reflects back** into the core. The light zig-zags along and stays trapped.

```
  cladding  ═══════════════════════════════════════
  core      💡 ╲    ╱╲    ╱╲    ╱╲    ╱ → detector
               ╲  ╱  ╲  ╱  ╲  ╱  ╲  ╱
  cladding  ═══════════════════════════════════════
            light bounces off the boundary = total internal reflection
```

| | Single-mode (SMF) | Multi-mode (MMF) |
|---|---|---|
| Core | Very thin, about **8–10 µm** | Wider, **50 or 62.5 µm** |
| Light paths | **One** | **Many**, arriving at different times (modal dispersion) → pulses smear |
| Source | Laser | LED or low-cost laser (VCSEL) |
| Distance | **Long**: 10 km, 40 km and more | **Short**: hundreds of metres (10 Gbps ≈ 300–400 m on newer grades) |
| Used in | ISP backbones, **undersea cables**, home fibre | Inside buildings, campuses, data centres |

- ✅ **Advantages:** very **high bandwidth**; **low attenuation** → **long distance**; **immune to EMI** (light is not affected by electrical noise); hard to tap; thin and light.
- ❌ **Disadvantages:** costlier to install; fragile (no sharp bends); splicing needs special tools.
- **FTTH (Fibre To The Home):** fibre runs into your house and ends in a small box (often called an **ONT**) that converts light to Ethernet/Wi-Fi.
- **Undersea fibre cables** join countries and carry most international internet traffic: see the [TeleGeography Submarine Cable Map](https://www.submarinecablemap.com/).

### 3.4 Unguided media: radio, microwave, infrared 🟡

| | Radio waves | Microwaves | Infrared |
|---|---|---|---|
| Frequency (textbook ranges*) | Lowest: ~3 kHz – 1 GHz | ~1 – 300 GHz | ~300 GHz – 400 THz |
| Direction | **Omnidirectional** | **Unidirectional** (narrow beam) | Short directional beam |
| Line of sight? | No | **Yes** | **Yes** |
| Through walls? | **Yes** | Poorly | **No** |
| Range | Long | Long (tower to tower, limited by the horizon; satellites) | One room |
| Examples | FM/AM radio, Wi-Fi, mobile, Bluetooth | Tower links, satellite TV/internet | TV remote |

```
 RADIO:      📶 )))  ((( 📶     spreads all around, through the wall │ → 📱 ✔
 MICROWAVE:  🗼 ───────────▶ 📡  narrow beam, towers must "see" each other
 SATELLITE:  📡 ──▶ 🛰️ ──▶ 📡   microwave relay in space (remote village, ship)
 INFRARED:   🔘 ──▶ │wall│  📺  blocked ✖ (works only in the same room)
```

- ⚠️ ***Sources differ** on the exact boundaries. The ranges above are the common textbook (Forouzan-style) ones. Other references define microwaves as 300 MHz – 300 GHz and treat them as **part of radio**. By the textbook ranges, Wi-Fi (2.4/5 GHz) falls in the microwave band, yet most explanations say "Wi-Fi uses radio waves". **Safe answer:** "Wi-Fi uses radio waves in the 2.4, 5 and 6 GHz bands." Remember the **pattern**: lower frequency → longer range, through walls; higher frequency → line of sight, shorter range, more capacity.
- 🟢 **Satellite:** geostationary satellites are about 36,000 km up → long path → **high latency**. Low-Earth-orbit satellites fly much lower → less delay.

### 3.5 Wi-Fi bands: 2.4 GHz vs 5 GHz 🟢

| | 2.4 GHz | 5 GHz |
|---|---|---|
| Range, walls | **Longer**, passes walls better | **Shorter**, absorbed more by walls |
| Speed | Lower | **Higher** (wider channels) |
| Crowding | Crowded: few channels, shared with Bluetooth, microwave ovens | Many more channels |

- A router showing "Home_5G" means the **5 GHz band**, not 5G mobile.
- Newer Wi-Fi 6E / Wi-Fi 7 also use **6 GHz**.
- One-liner: **"2.4 GHz = range, 5 GHz = speed."**

### 3.6 Key terms 🟡 (common MCQ words)

| Term | Meaning | Example / fix |
|---|---|---|
| **Attenuation** | Signal gets **weaker** as it travels (measured in dB) | Keep within max length; **repeaters** (Lesson 16); fibre has the lowest |
| **Noise** | **Unwanted** signal added on the way | Too much → bits read wrongly |
| **Interference / EMI** | Noise from motors, power lines, microwave ovens, other Wi-Fi | Twisting, shielding, fibre |
| **Crosstalk** | One pair's signal leaking into a neighbouring pair | Twisting, shielding |
| **Bandwidth** | **Maximum** data a link can carry per second (bps); in physics, a range of frequencies (Hz) | Fibre > copper |
| **Throughput** 🟢 | Data **actually** delivered per second | Lower than bandwidth |
| **Latency** 🟢 | **Delay** (ms) | Geostationary satellite = high |
| **Line of sight** | Straight, unblocked path between sender and receiver | Microwave, infrared |

```
 sender ███ ▇▇ ▅▅ ▃▃ ▂▂ ▁ receiver ✖ too weak (attenuation + noise)
 sender ███ ▇▇ ▅▅ [REPEATER] ███ ▇▇ ▅▅ receiver ✔ signal regenerated
```

---

## 4. Real-world example: one WhatsApp video call from Pune to London
| Step | Medium |
|---|---|
| Your phone → home router | **Wi-Fi** (radio, 5 GHz if you're close) |
| Router → ISP | **Fibre** (FTTH) or older copper/coax |
| Inside the ISP / data centre | **Fibre** backbones, **Cat6** to servers |
| India → Europe | **Undersea fibre cables** (landing in Mumbai) |
| Your friend's laptop at a desk | **Cat6 Ethernet** to the switch |
| A ship at sea joining the call | **Satellite** (microwave), with more delay |

---

## 5. Practical relevance (for a software engineer)
- **Lag in a video call or game?** Wired Ethernet is more stable than Wi-Fi; on Wi-Fi, 5 GHz near the router beats 2.4 GHz through walls.
- **Cloud regions** are linked by fibre; the physical distance (speed of light in glass) sets a floor on latency, so apps put servers close to users (CDNs, later lessons).
- **Satellite users** see high latency: design apps to tolerate delay.
- **Security:** wireless needs encryption (WPA2/WPA3, HTTPS) because anyone in range can receive the signal.

---

## 6. Important differences

### 6.1 Twisted pair vs coaxial vs fibre optic 🔴

| Feature | Twisted pair | Coaxial | Fibre optic |
|---|---|---|---|
| Carries | Electric signals (copper) | Electric signals (copper) | **Light** (glass) |
| Bandwidth | Medium (Cat6a: 10 Gbps) | Medium–high | **Highest** |
| Distance per run | 100 m (Ethernet) | Hundreds of metres (old Ethernet: 185 m / 500 m) | **Kilometres** (single-mode) |
| Noise / EMI | Affected; twisting/shield help | Better (shield) | **Immune** |
| Cost | **Cheapest** | Moderate | Highest to install |
| Installation | Easiest | Moderate | Hardest |
| Tapping | Easier | Easier | **Hard** |
| Typical use | Office/home LAN, phone | Cable TV, cable broadband, CCTV | Backbones, data centres, FTTH, undersea |

### 6.2 Guided vs unguided 🔴

| Feature | Guided (wired) | Unguided (wireless) |
|---|---|---|
| Path | Cable | Air / space |
| Speed, reliability | Usually higher, more stable | Lower; varies with distance, walls, interference |
| Security | Better (needs physical access) | Weaker (anyone in range; needs encryption) |
| Mobility | None | Full |
| Setup | Cabling work | Quick, easy to expand |

### 6.3 Choosing the right medium 🟡

| Situation | Choice | Why |
|---|---|---|
| Data-centre backbone, between buildings | **Fibre** | Bandwidth, distance, no EMI |
| Office desks to a switch | **Cat6 UTP** | Cheap, easy, fine within 100 m |
| Laptops/phones roaming | **Wi-Fi** | Mobility |
| Remote village, ship | **Satellite / microwave** | No cables over long distance |
| Factory with heavy motors | **STP or fibre** | Strong EMI |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
> "A transmission medium is the physical path through which signals travel from sender to receiver. It is of two types: guided or wired media, like twisted pair, coaxial cable and fibre optic, where the signal stays inside a cable; and unguided or wireless media, like radio waves, microwaves and infrared, where the signal travels through air or space."

### 🗣️ 30-second answer: "Explain the types of transmission media"
> "Guided media use cables. Twisted pair is copper wire twisted in pairs to cancel interference; it's the Ethernet cable, cheap, good up to 100 metres. Coaxial cable has a central conductor with a shield; it's used for cable TV. Fibre optic carries light using total internal reflection; it has the highest bandwidth, goes many kilometres and is immune to electromagnetic interference, so it's used for backbones and undersea cables. Unguided media are wireless: radio waves go in all directions and through walls, like Wi-Fi; microwaves need line of sight, like tower and satellite links; infrared is short range and blocked by walls, like a TV remote."

### ❓ Most asked questions
**Q1. Types of transmission media?** Guided: twisted pair, coax, fibre. Unguided: radio, microwave (satellite), infrared.

**Q2. Why are wires twisted / shielded?** Twisting → equal noise on both wires → cancels; less crosstalk. Shield (STP) → blocks outside EMI.

**Q3. Advantages of fibre?** Highest bandwidth, low attenuation (long distance), immune to EMI, hard to tap. Costly, fragile.

**Q4. Max UTP length?** 100 m per run.

**Q5. UTP vs STP?** No shield, cheap, most LANs vs shielded, costlier, high-EMI places.

**Q6. What is attenuation? Fix?** Signal weakening over distance; repeaters/amplifiers, stay within limits, or fibre.

**Q7. What is bandwidth?** Max data per second; throughput = actual; latency = delay.

### 🔁 Follow-up questions
- "Single-mode vs multi-mode?" → thin core, one path, laser, long vs wide core, many paths, LED, short.
- "Why is fibre immune to EMI?" → it carries light; glass doesn't conduct.
- "Which wireless media need line of sight?" → microwave and infrared.
- "Why doesn't the TV remote work from another room?" → infrared can't pass walls.
- "Straight-through vs crossover?" → different vs similar devices; Auto-MDI-X today.
- "2.4 vs 5 GHz?" → range vs speed.
- "Is coax still used?" → not for LANs, yes for cable TV/broadband.

### ⚠️ Common mistakes
- Saying fibre carries **electricity**. It carries **light**.
- Saying wires are twisted "for strength". It's to **cancel noise and crosstalk**.
- Saying infrared passes walls or radio needs line of sight. It's the other way round.
- Mixing up **bandwidth** (capacity), **throughput** (actual) and **latency** (delay).
- Reading "Home_5G" Wi-Fi as 5G mobile. It's the **5 GHz band**.
- Saying single-mode is for short distances. **Single-mode = long.**

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **10BASE-T** = 10 Mbps, **BASE**band, **T**wisted pair. 100BASE-TX = 100 Mbps over Cat5+, 100 m. 1000BASE-T uses all 4 pairs. F/FX = fibre. Coax: **10BASE2** (thinnet, 185 m), **10BASE5** (thicknet, 500 m).
- **100BASE-FX max segment length:** prep sites say **412 m**. That is the **half-duplex** limit (for collision detection); full duplex over multi-mode fibre reaches about **2 km**. In an MCQ, answer 412 m.
- **Baseband** = one signal uses the whole channel (Ethernet). **Broadband** = many signals on different frequencies (cable TV).
- **Light in fibre** ≈ **2 × 10⁸ m/s** (about 2/3 of c; refractive index ≈ 1.5). Used in propagation-delay numericals.
- **TIR condition:** from higher index (core) to lower index (cladding), angle of incidence > critical angle.
- **Fibre sizes** (core/cladding, µm): 9/125 single-mode; 50/125 and 62.5/125 multi-mode. Wavelengths: 850/1300 nm (MMF), 1310/1550 nm (SMF).
- **Impedance:** UTP 100 Ω; coax 50 Ω (old Ethernet) or 75 Ω (cable TV).
- Twisted pair was invented by **Alexander Graham Bell** (1881).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [Interactive lesson on the site](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/) | Voiced animations: guided vs unguided, noise on straight vs twisted wires, light bouncing in a fibre core, attenuation and a repeater, radio vs microwave vs infrared, choosing a medium |
| [TeleGeography Submarine Cable Map](https://www.submarinecablemap.com/) | Interactive world map of undersea fibre cables. Click India to see the cables landing in Mumbai and Chennai. |
| [PhET: Bending Light](https://phet.colorado.edu/en/simulations/bending-light) | Free optics simulation. Shine a laser from a denser material into a less dense one and tilt it: past a steep angle, all the light reflects back (total internal reflection), the trick behind fibre. |
| [ComputerNetworkingNotes: Twisted pair cable](https://www.computernetworkingnotes.com/ccna-study-guide/twisted-pairs-cable-types-works-and-functions.html) | Text article: why pairs are twisted (crosstalk), UTP vs STP table. |
| [YouTube search: PowerCert "network cables"](https://www.youtube.com/results?search_query=PowerCert+network+cables+twisted+pair+coaxial+fiber) | Short animated cable explainers. ⚠️ **Search link**: a specific video was not verified. |
| [YouTube search: "how fibre optics works animation"](https://www.youtube.com/results?search_query=how+fiber+optic+cable+works+total+internal+reflection+animation) | Light bouncing in a fibre core. ⚠️ **Search link**: a specific video was not verified. |

---

## 10. Quick revision
1. **Transmission medium** = physical path for signals (Physical layer, bottom of the stack). **Guided:** twisted pair, coax, fibre. **Unguided:** radio, microwave, infrared.
2. **Twisted pair:** twisting cancels noise + crosstalk. **UTP** (no shield, most LANs) vs **STP** (shielded). Cat5e 1 Gbps · Cat6 10 Gbps to ~55 m · Cat6a 10 Gbps to 100 m. **100 m max. RJ-45.**
3. **Coax:** central conductor + shield; cable TV/broadband; old bus Ethernet.
4. **Fibre:** light + **total internal reflection**; core/cladding. **Single-mode = thin, laser, long**; multi-mode = wide, LED, short. Highest bandwidth, **immune to EMI**.
5. **Radio** = all directions, through walls (Wi-Fi). **Microwave** = line of sight (towers, satellite). **Infrared** = short, blocked by walls (remote). **Attenuation** → repeater. **2.4 GHz = range, 5 GHz = speed.**

---

## 11. Practice
👉 Open [practice.md](practice.md), or the [question bank: 65 questions](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/17-transmission-media/questions.html) (interactive, with model answers).
