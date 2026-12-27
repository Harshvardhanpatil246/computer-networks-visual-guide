# Lesson 21 Question Bank: Ethernet, Wi-Fi, CSMA/CD vs CSMA/CA

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Core questions: asked again and again

These are the questions found in interview lists. "CSMA/CD vs CSMA/CA" and "role of the IEEE" are the favourites.

**Q1.** What is the difference between CSMA/CD and CSMA/CA?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io Deloitte interview questions (Networking and Security sample question: "What is the difference between CSMA/CD and CSMA/CA in Computer Networks?"); Guru99 (Q79: "What is the difference between CSMA/CD and CSMA/CA?"); Edureka (Q43: same wording); lets-code.co.in (Advanced Networking Q2: same wording) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#differences)</sub>

**Q2.** What is the IEEE? What is its role in computer networking?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io Deloitte interview questions (sample question: "What is the role of the IEEE in computer networking?"); Guru99 (Q93: same wording); lets-code.co.in (Security Q10: same wording); Edureka (Q28: "What is IEEE?"); SoftwareTestingHelp (Q49: "Define IEEE in the networking world."); computernetworkingnotes fresher list ("What are ISO, IEEE, and W3C?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ieee)</sub>

**Q3.** What is Ethernet?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q77: "Describe Ethernet"); SoftwareTestingHelp (Q51: "Brief Ethernet?"); Edureka (Q41: "What do you mean by Ethernet?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

**Q4.** Which mechanism does Ethernet use to handle collisions? Explain how it works.  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes: Networking Interview Questions for Fresher ("Which mechanism does Ethernet use to handle collisions?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

**Q5.** Which access method does an IEEE 802.11 (Wi-Fi) wireless LAN use, and why not CSMA/CD?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes: Networking Interview Questions for Fresher ("Which access method does an IEEE 802.11b wireless LAN use?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

**Q6.** Why are the LAN standards called "802.xx"? (Prep sites word it as "Why is the OSI model known as 802.xx?")  
<sub>✅ Seen in a prep list · Source: Guru99 (Q108: "Why the standard OSI model is known as 802.xx?"); SoftwareTestingHelp (Q45: "Why the standard of an OSI model is termed 802.xx?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ieee)</sub>

**Q7.** In which unit is Ethernet speed measured? Name some common Ethernet speeds.  
<sub>✅ Seen in a prep list · Source: Guru99 (Q112: "Which measurement unit is used to measure the transmission speed of Ethernet?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

**Q8.** Explain half duplex and full duplex. How do they relate to collisions in Ethernet?  
<sub>✅ Seen in a prep list · Source: Unstop Top 100 Networking Interview Questions (Q33: "Explain half-duplex and full-duplex communication.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

**Q9.** What is Wi-Fi, and how does it let your computer connect without wires?  
<sub>✅ Seen in a prep list · Source: Adaface Computer Networking interview questions (juniors Q4: "What is Wi-Fi, and how does it let your computer connect to the internet without wires?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi)</sub>

## B. The multiple-access problem and Ethernet frames

Know why rules are needed, and be able to draw the frame.

**Q10.** What is the multiple-access problem? Why do we need a multiple access (MAC) protocol?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#access)</sub>

**Q11.** What is a collision in a network?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#access)</sub>

**Q12.** Draw the Ethernet frame. What does each field do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

**Q13.** What are the minimum and maximum sizes of an Ethernet frame?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

**Q14.** What happens if an application sends only 10 bytes of data in an Ethernet frame?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

**Q15.** What is the FCS in an Ethernet frame? Does Ethernet fix errors?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

## C. CSMA/CD and full-duplex Ethernet

Know the steps, the jam signal, backoff, and when CSMA/CD is NOT used.

**Q16.** What does CSMA/CD stand for? Explain each part of the name.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

**Q17.** Explain the steps of CSMA/CD.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

**Q18.** If a station listens before sending, how can a collision still happen?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

**Q19.** What is the jam signal in CSMA/CD and why is it sent?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

**Q20.** What is binary exponential backoff? Why is the waiting time random?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

**Q21.** Is CSMA/CD used in modern Ethernet networks?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

**Q22.** Two PCs send frames to the same switch port at the same time. Is that a collision?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

**Q23.** Why must an Ethernet frame have a minimum size? Why 64 bytes?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

## D. Wi-Fi, the hidden node problem and CSMA/CA

Explain why Wi-Fi is different, then the CSMA/CA steps.

**Q24.** Why can't Wi-Fi use collision detection like Ethernet?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi)</sub>

**Q25.** What is the hidden node (hidden terminal) problem?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi)</sub>

**Q26.** Explain the steps of CSMA/CA in Wi-Fi.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

**Q27.** What is the role of the ACK in Wi-Fi? Does wired Ethernet send an ACK for each frame?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

**Q28.** What are RTS and CTS? Are they always used?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

**Q29.** In CSMA/CA, why does a station freeze its backoff counter instead of picking a new number when the channel becomes busy?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

**Q30.** Why is SIFS shorter than DIFS?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

**Q31.** What are Wi-Fi 4, 5, 6, 6E and 7?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#generations)</sub>

## E. Differences

Give at least three points of difference for each.

**Q32.** Ethernet vs Wi-Fi: give at least four differences.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#differences)</sub>

**Q33.** Collision detection vs collision avoidance: which one deals with collisions before they happen?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#differences)</sub>

**Q34.** Half duplex vs full duplex Ethernet: which one has collisions and which is faster in practice?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#differences)</sub>

## F. Scenarios and follow-ups

Interviewers like to test whether you understand where each method is really used.

**Q35.** Your office PCs are connected to a switch with Ethernet cables. Do they use CSMA/CD? Why or why not?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

**Q36.** Two laptops are in rooms at opposite ends of a house, with the Wi-Fi router in the middle. Their video calls keep breaking up. What problem could this be, and what could help?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi)</sub>

**Q37.** For an online exam or a gaming PC, would you recommend Wi-Fi or Ethernet? Justify using this lesson.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#differences)</sub>

**Q38.** Which IEEE standard covers each of these: your office LAN cable, your home Wi-Fi, your Bluetooth earbuds, VLAN tags on a switch trunk?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ieee)</sub>

## G. MCQs and GATE practice

Placement tests ask standard numbers and names. GATE asks ALOHA and frame-size numericals.

**Q39.** Which IEEE standard defines Ethernet?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ieee)</sub>

- (a) 802.3
- (b) 802.5
- (c) 802.11
- (d) 802.15

**Q40.** Which access method does IEEE 802.11 Wi-Fi use?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

- (a) CSMA/CD
- (b) CSMA/CA
- (c) Token passing
- (d) Pure ALOHA

**Q41.** In CSMA/CD Ethernet, what happens after a collision?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking › Internetworking (Q11: what Ethernet hosts do after a collision) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

- (a) The station that detected the collision resends first
- (b) All stations involved wait a random time, then have equal priority to send
- (c) Adding a hub stops further collisions
- (d) Both stations resend immediately

**Q42.** Which of these are carried in an Ethernet frame (not inside its payload)?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking › Internetworking (Q14: fields in an IEEE Ethernet frame header) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

- (a) Source and destination IP addresses
- (b) Source and destination MAC addresses, and the FCS
- (c) Port numbers
- (d) TTL

**Q43.** Compared with full-duplex Ethernet, half-duplex Ethernet:  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking › Internetworking (Q19: unique characteristics of half-duplex Ethernet) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

- (a) Works in a private collision domain
- (b) Works in a shared collision domain and has lower effective throughput
- (c) Has higher effective throughput
- (d) Never has collisions

**Q44.** Which link CANNOT run full-duplex Ethernet?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking › Internetworking (Q8: true statements about full-duplex Ethernet; Q12: which connections can use full duplex) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

- (a) Switch to switch
- (b) Host to switch
- (c) Host to host (direct cable)
- (d) Host to hub

**Q45.** The payload of a standard Ethernet frame is between:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

- (a) 0 and 1500 bytes
- (b) 46 and 1500 bytes
- (c) 64 and 1518 bytes
- (d) 46 and 9000 bytes

**Q46.** Two laptops can reach the access point but cannot hear each other. This is called the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi)</sub>

- (a) Exposed node problem
- (b) Hidden node problem
- (c) Count-to-infinity problem
- (d) Broadcast storm

**Q47.** In CSMA/CA, how does a Wi-Fi sender know its frame arrived?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

- (a) It detects no collision while sending
- (b) It receives an ACK
- (c) It receives a jam signal
- (d) It never knows

**Q48.** Wi-Fi 6 is the Wi-Fi Alliance name for:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#generations)</sub>

- (a) 802.11n
- (b) 802.11ac
- (c) 802.11ax
- (d) 802.11be

**Q49.** IEEE 802.11b works in which frequency band?  
<sub>✅ Seen in a prep list · Source: IndiaBIX Networking › Wireless Technologies (Q4: frequency range of IEEE 802.11b) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#generations)</sub>

- (a) 2.4 GHz
- (b) 5 GHz
- (c) 6 GHz
- (d) 60 GHz

**Q50.** The maximum throughput (efficiency) of pure ALOHA is about:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

- (a) 18.4%
- (b) 36.8%
- (c) 50%
- (d) 100%

**Q51.** The maximum throughput of slotted ALOHA is about:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

- (a) 18.4%
- (b) 36.8%
- (c) 50%
- (d) 73.6%

**Q52.** The vulnerable period of pure ALOHA and slotted ALOHA (T = frame time) is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

- (a) T and 2T
- (b) 2T and T
- (c) T and T
- (d) 2T and 2T

**Q53.** GATE IT 2005: A CSMA/CD network runs at 1 Gbps over a 1 km cable with no repeaters. Signal speed is 2 × 10⁸ m/s. The minimum frame size is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

- (a) 10000 bits
- (b) 10000 bytes
- (c) 5000 bits
- (d) 5000 bytes

**Q54.** In CSMA/CD with bandwidth 10 Mbps, the round-trip propagation time is 51.2 µs. The minimum frame size is:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

- (a) 32 bytes
- (b) 64 bytes
- (c) 128 bytes
- (d) 512 bytes

**Q55.** In CSMA/CD, after the 4th collision a station picks K from:  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

- (a) 0 to 3
- (b) 0 to 7
- (c) 0 to 15
- (d) 0 to 1023

**Q56.** If the minimum frame size is fixed, what happens to the maximum cable length when Ethernet speed increases 10 times? Why?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#gate)</sub>

## H. True or False: common misconceptions

These catch the most common mistakes.

**Q57.** Modern switched full-duplex Ethernet uses CSMA/CD for every frame.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#fullduplex)</sub>

- True / False

**Q58.** Wi-Fi uses CSMA/CD because it is a type of Ethernet.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#wifi)</sub>

- True / False

**Q59.** CSMA/CA completely removes all collisions.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

- True / False

**Q60.** In CSMA/CD the waiting time after a collision is random.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmacd)</sub>

- True / False

**Q61.** The minimum Ethernet frame size is 64 bytes, not counting the preamble.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

- True / False

**Q62.** RTS/CTS is used for every frame in Wi-Fi.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#csmaca)</sub>

- True / False

**Q63.** Ethernet corrects damaged frames using the FCS.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#ethernet)</sub>

- True / False

**Q64.** Wi-Fi 5 means Wi-Fi in the 5 GHz band.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/21-ethernet-wifi-csma/#generations)</sub>

- True / False
