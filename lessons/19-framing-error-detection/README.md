<!-- Folder: Lesson 19 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON (with voice)](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Framing: where does one frame end and the next begin? | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#framing) |
| 2. Bit stuffing: add a 0 after five 1s, remove it at the receiver | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#stuffing) |
| 3. Errors: single-bit vs burst, and detection (resend) vs correction (fix) | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#errors) |
| 4. Parity check: one extra bit catches one flip, but misses two | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#parity) |
| 5. Checksum: add the words, wrap the carry around, flip the bits | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#checksum) |
| 6. CRC: modulo-2 division, append the remainder, receiver checks for remainder 0 | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#crc) |
| 7. Hamming code (awareness): parity bits at positions 1, 2, 4 point to the wrong bit | [▶ Watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#hamming) |
| 📋 **Question bank: 65 questions** (interview, scenario, MCQ, GATE drills, true/false) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

# Lesson 19: Framing & Error Detection (Parity, Checksum, CRC) 🟢 AWARENESS · 🎯 GATE numericals

## 0. In one line
The data link layer cuts the bit stream into **frames** and marks where each one starts and ends (**framing**: flags with **byte stuffing** or **bit stuffing**). It adds a few **extra check bits** so the receiver can tell if noise changed any bit (**error detection**: **parity, checksum, CRC**). Damaged frames are thrown away and sent again. Codes like **Hamming** can even **fix** a bad bit.

> Connects to earlier lessons: Lesson 6 said the **Data Link layer** (layer 2) does framing, MAC addressing and error detection. Lesson 8 showed the Ethernet frame ending with a 4-byte **FCS**; here you learn it is a **CRC-32**. Lesson 17 showed how **noise** and interference damage a signal; this lesson is how the receiver notices.

> 📌 **How important is this?** Honestly: **low for company technical interviews**. Guru99, Unstop, Simplilearn, GUVI, SoftwareTestingHelp and underratedcoder had **no** question on parity, checksum, CRC or stuffing (Guru99 only has three short Hamming-code questions). The questions do appear in **definition lists**: IndiaBIX has a whole run (Q42–Q66), Masai School asks "How are transmission errors detected?", and PrepInsta's Infosys section asks "What is the use of the Data Link Layer?". It is **heavier in MCQ rounds and GATE**: CRC, bit-stuffing and Hamming numericals appear in GATE CSE papers (2014, 2017, 2021, 2026). For interviews: the **three detection methods in one line each**, **detection vs correction**, and **bit stuffing**. Do the calculations only for GATE/MCQs.

> 📌 **Asked as:** "What is Error Detection? What are its methods?" (IndiaBIX Q43) · "How are transmission errors detected?" (Masai School Q31) · "What is CRC?" (IndiaBIX Q47) · "What is Checksum?" and "List the steps involved in creating the checksum." (IndiaBIX Q48, Q49) · "Compare Error Detection and Error Correction" (IndiaBIX Q51) · "What is VRC?" / "What is LRC?" (IndiaBIX Q45, Q46) · "What is Bit Stuffing?" / "Define Character Stuffing?" / "What is Framing?" (IndiaBIX Q63, Q62, Q60) · "What are the types of errors?" (IndiaBIX Q42) · "What is a Hamming code?" (Guru99 Q123) · "What is the use of the Data Link Layer?" (PrepInsta, Infosys section).

---

## 1. What is it?

**Terms first:**
- **Frame:** the data link layer's unit of data: a header (MAC addresses), the data, and a trailer (the error check).
- **Framing:** splitting the stream of bits into frames and **marking where each frame starts and ends**.
- **Error:** a bit that changed on the way (0 → 1 or 1 → 0) because of noise.
- **Redundant bits:** extra bits calculated from the data and sent with it, only for checking.
- **Error detection:** the receiver finds out **that** data was damaged. **Error correction:** it also finds out **which** bit, and fixes it.

```
 Physical layer gives:  0110100111010010111001010110...   (where does a frame end?)

 With flags:   [01111110][ header | data | check ][01111110][ header | data | check ][01111110]
                  flag          frame 1              flag          frame 2              flag
```

---

## 2. Why do we need it?
- **Framing 🟡:** without boundaries, the receiver cannot tell where one frame (with its own addresses and check) ends and the next begins. Framing also limits damage: one error spoils one frame, and only that frame is resent.
- **Error detection 🟡:** noise, interference and attenuation (Lesson 17) flip bits. Without a check, a wrong bit in a bank transfer or a file would be silently accepted.

---

## 3. How does it work?

### 3.1 Framing methods 🟡

| Method | How the boundary is marked | Weak point / where used |
|---|---|---|
| **Fixed-size framing** | Every frame is the same size; the size is the boundary | No markers needed. Example: ATM cells (53 bytes) |
| **Character (byte) count** | A header field says how many bytes the frame has | If the count is corrupted, the receiver loses its place for every later frame |
| **Flag byte + byte stuffing** | A special flag byte at both ends; an ESC byte protects look-alike bytes | PPP on serial links (flag 0x7E, escape 0x7D) 🟢 |
| **Flag bits + bit stuffing** | Flag **01111110** at both ends; a 0 is stuffed after five 1s | HDLC 🟢 |

**Ethernet** 🟢 doesn't use stuffing: a 7-byte **preamble** (1010… for clock sync) + 1-byte **Start Frame Delimiter** mark the start; a 4-byte **FCS** (CRC-32) ends the frame; the physical layer detects where transmission stops.

### 3.2 Bit stuffing 🟡 (the favourite)
Flag = `01111110` (a 0, six 1s, a 0). The data must never contain six 1s in a row.
- **Sender:** after **five consecutive 1s** in the data, always insert a **0**.
- **Receiver:** after five 1s, look at the next bit: **0** → stuffed, delete it; **1** → it's a flag.

```
 Data:    0 1 1 1 1 1 1 0
 Sent:    01111110 | 0 1 1 1 1 1 [0] 1 0 | 01111110       ← [0] = stuffed bit
 Receiver removes the 0 after five 1s → 0 1 1 1 1 1 1 0  (original data)
```
More (checked with a script): `0111111111100` → `011111`**0**`11111`**0**`00`.

### 3.3 Byte (character) stuffing 🟡
Before any **FLAG** or **ESC** byte inside the data, insert an **ESC** byte. The receiver removes each ESC and keeps the next byte as data.
```
 Data:  A  FLAG  B  ESC  C
 Sent:  A  ESC FLAG  B  ESC ESC  C
```

### 3.4 Types of errors 🟡
- **Single-bit error:** one bit of the data unit changes.
- **Burst error:** two or more bits change. **Burst length** = first wrong bit to last wrong bit. Bursts are **more common**, since a noise spike lasts longer than one bit.

```
 Sent:        1 0 1 1 0 0 1 0
 Single-bit:  1 0 1 0 0 0 1 0      (bit 4 changed)
 Burst:       1 0 0 0 0 1 1 0      (bits 3, 4, 6 changed → burst length 4)
```

### 3.5 Error detection vs correction 🟡
- **Detection:** receiver knows *that* there is an error → discards → data is **sent again** (**ARQ**, Automatic Repeat reQuest). Few extra bits. Parity, checksum, CRC.
- **Correction:** receiver knows *which* bit → **fixes it**, no resend (**FEC**, Forward Error Correction). Many more extra bits. Hamming code.

### 3.6 Parity check (VRC) and 2D parity (LRC) 🟡
- **Even parity:** add one bit so the total number of 1s is **even**. **Odd parity:** make it odd.
- Example: `1011011` has five 1s → even parity bit `1` → sent `10110111`.
- Detects **any odd number** of flipped bits (so all single-bit errors). **Misses any even number.** Cannot correct.

```
 Sent      1011011 + 1  → six 1s (even)  → receiver: OK
 1 flip    1111011 + 1  → seven 1s (odd) → error detected ✔
 2 flips   1111111 + 1  → eight 1s (even)→ error MISSED ✖
```
- **Two-dimensional parity:** a parity bit for every row and every column (the column-parity row is the **LRC**). Detects all 1-, 2- and 3-bit errors; a single bad bit fails one row and one column, so it can be **located and fixed**.

### 3.7 Checksum (the Internet checksum) 🟡
**Sender:** split data into **16-bit words** → add with **one's complement** addition (a carry out of the left **wraps around** to the right) → **complement** the sum → that's the checksum.
**Receiver:** add all words **+ checksum** → all 1s → complement = 0 → accept; otherwise discard.

Worked example with 8-bit words (checked with a script):
```
   10110011
 + 01101010
 ----------
 1 00011101    ← 9 bits: carry out
 + 1           ← wrap the carry around
 ----------
   00011110    → flip every bit → checksum = 11100001

 Receiver: 10110011 + 01101010 + 11100001 = 11111111 → flip → 00000000 ✔
```
- **Used by:** **IPv4 header** (header only), **TCP**, **UDP**, **ICMP**. The **IPv6 header has none**. Routers recompute the IPv4 header checksum at each hop (TTL changes).
- Weaker than CRC: for example, it cannot notice two words that swapped places.

### 3.8 CRC: cyclic redundancy check 🟡 (most asked method) 🎯
- **Generator:** a fixed bit pattern both sides agree on, written as a polynomial: `1011` = x³ + x + 1 (degree 3).
- **Modulo-2 arithmetic** = **XOR**: 0⊕0 = 0, 1⊕1 = 0, 1⊕0 = 1. No carries, no borrows.

**Steps:** 1) append **r zeros** (r = degree); 2) XOR-divide by the generator; 3) the **r-bit remainder** is the CRC; 4) send data + remainder; 5) receiver divides the whole frame: remainder **0** = accept.

```
 Data 1101, generator 1011 → 1101000 ÷ 1011

        1101000
  XOR   1011
         1100        ← bring down the next bit
  XOR    1011
          1110
  XOR     1011
           1010
  XOR      1011
            001      ← remainder (3 bits)

 Sent:     1101001
 Receiver: 1101001 ÷ 1011 → 000 → accept ✔
 Bit flip: 1111001 ÷ 1011 → 110 → discard ✖     (all checked with a script)
```
- Catches all single-bit errors, all odd numbers of errors when (x + 1) divides the generator, and **all bursts of length ≤ r**. Cheap in hardware.
- **Ethernet FCS = CRC-32** (4 bytes over addresses, type, data, padding; bad frames are dropped). Wi-Fi frames also end with a CRC-32. ZIP and PNG files use CRC-32 too.
- CRC only **detects**.

### 3.9 Hamming code 🟢 (awareness) 🎯
- Richard Hamming, Bell Labs, 1950. Parity bits at positions **1, 2, 4, 8…**; data bits fill the rest; each parity bit checks its own group.
- Receiver: the **positions of the failing parity bits add up to the wrong bit's position** → flip it back. Corrects **1-bit errors** (or detects 2-bit). With an extra overall parity bit (SECDED): corrects 1 and detects 2.

```
 Hamming(7,4), data 1011:
 position:  1   2   3   4   5   6   7
 bit:      P=0 P=1 D=1 P=0 D=0 D=1 D=1        → 0110011
 P1 checks 1,3,5,7   P2 checks 2,3,6,7   P4 checks 4,5,6,7
 Bit 5 flips → P1 fails, P2 passes, P4 fails → 1 + 4 = 5 → flip bit 5 back
```
- **Parity bits needed:** smallest r with **2^r ≥ m + r + 1** (m = data bits). m = 4 → 3; m = 8 → 4.
- Used in **ECC memory** (server RAM). Network links use CRC + resend instead.

---

## 4. Real-world example: one file download
You download a PDF over Wi-Fi and Ethernet:
1. Every **Wi-Fi/Ethernet hop** checks the frame's **CRC-32** (FCS). A damaged frame is dropped right there.
2. **TCP** at your laptop checks its **16-bit checksum** (end to end). A segment that is missing or fails the check is retransmitted (sender's timer or duplicate ACKs).
3. Many download pages also show a **SHA-256 hash**, so you can verify the whole file. (A hash is a stronger check made for files, not a link-layer method.)
4. Your laptop's **RAM** may use **ECC** (Hamming-style) to fix single flipped bits silently.

---

## 5. Practical relevance (for a software engineer)
- Reading packet captures (Wireshark): you'll see "Frame check sequence" on Ethernet frames and "Checksum" fields in IP/TCP/UDP headers. (With offloading, the network card fills these in, so captures on the sender may show "incorrect checksum": that's normal.)
- File formats you use (ZIP, PNG) store a CRC-32 to detect corruption.
- Cloud servers use ECC RAM; storage systems use stronger correcting codes (RAID parity, Reed–Solomon).

---

## 6. Important differences

### 6.1 The detection methods 🔴 (MCQ favourite)
| Method | Extra bits | Detects | Corrects? | Used in |
|---|---|---|---|---|
| **Simple parity (VRC)** | 1 | Odd numbers of bit errors only | No | Old serial links, memory parity |
| **2D parity (LRC + VRC)** | 1 per row + 1 per column | All 1-, 2-, 3-bit errors | Single-bit, yes | Textbook; idea used in RAID |
| **Checksum** | 16 (Internet) | Most errors; misses swapped words | No | **IPv4 header, TCP, UDP, ICMP** |
| **CRC** | r (Ethernet: 32) | All bursts ≤ r and much more: **strongest** | No | **Ethernet/Wi-Fi FCS**, ZIP, PNG |
| **Hamming** | r with 2^r ≥ m + r + 1 | 2-bit errors | **Single-bit, yes** | ECC memory |

### 6.2 Detection vs correction 🟡
| | Detection | Correction |
|---|---|---|
| Receiver knows | That an error happened | Which bit is wrong |
| Then | Discard + resend (ARQ) | Fix at receiver (FEC) |
| Extra bits | Few | Many |
| Examples | Parity, checksum, CRC | Hamming, Reed–Solomon |
| Where | Most network links | Memory, satellite/deep-space links |

### 6.3 Byte stuffing vs bit stuffing 🟢
| | Byte stuffing | Bit stuffing |
|---|---|---|
| Unit | Bytes | Bits |
| Added | ESC before FLAG/ESC bytes | 0 after five 1s |
| Used by | PPP | HDLC |

---

## 7. Interview preparation

### ✅ Interview definition: say it like this
"Error detection means adding a few redundant bits to the data, so the receiver can tell if any bit changed on the way. The common methods are the parity check, the checksum, and the CRC, the cyclic redundancy check. Ethernet uses a 32-bit CRC in every frame, and IP, TCP and UDP use a 16-bit checksum. If an error is detected, the data is discarded and sent again."

### 🗣️ 30-second answer: "How are transmission errors detected?"
"The sender calculates some extra bits from the data and sends them along; the receiver calculates them again and compares. A parity bit makes the number of ones even or odd: cheap, but it catches only an odd number of bit errors. A checksum adds the data words with one's complement addition and sends the complement of the sum; IP, TCP and UDP use it. CRC divides the data by a fixed generator using XOR division and sends the remainder; the receiver must get remainder zero. CRC is the strongest, and Ethernet uses CRC-32 in the FCS field. These only detect errors; correcting them needs codes like Hamming code."

### ❓ Most asked questions (ordered by how often they appeared across the sources)
| # | Question | Seen in | Short answer |
|---|---|---|---|
| 1 | What is error detection? Its methods? | IndiaBIX Q43, Hitbullseye, Masai Q31 | Redundant bits; parity (VRC), 2D parity (LRC), checksum, CRC |
| 2 | What is CRC? | IndiaBIX Q47, Hitbullseye; MCQ banks; GATE 2017/2021/2026 | Append r zeros, XOR-divide by generator, send remainder; receiver remainder 0 = OK; Ethernet CRC-32 |
| 3 | What is checksum? Steps to create it? | IndiaBIX Q48–49, Hitbullseye | 16-bit words, one's complement sum, complement; IPv4/TCP/UDP |
| 4 | Error detection vs correction? (FEC?) | IndiaBIX Q51–52, Hitbullseye | Detect → resend (ARQ); correct → fix at receiver (FEC), more bits |
| 5 | What is VRC (parity)? LRC? | IndiaBIX Q45–46, Hitbullseye | 1 bit makes 1s even/odd, catches odd errors only; LRC = column parity row |
| 6 | What is bit stuffing? | IndiaBIX Q63, Hitbullseye; GATE 2014 | 0 after five 1s; flag 01111110; HDLC |
| 7 | What is framing? Character stuffing? Fixed-size framing? | IndiaBIX Q60–62, Hitbullseye | Mark frame boundaries; ESC before FLAG/ESC; size = boundary |
| 8 | Types of errors? | IndiaBIX Q42 | Single-bit vs burst |
| 9 | What is a Hamming code? Uses? Benefits? | Guru99 Q123–125 | Corrects 1-bit errors; parity bits at 1, 2, 4…; ECC memory |
| 10 | Responsibilities / use of the data link layer? | IndiaBIX Q33; PrepInsta (Infosys) | Framing, MAC addressing, error control, flow control, access control |

Note: Hitbullseye copies IndiaBIX's list word for word, so treat them as one source family.

### 🔁 Follow-up questions
- **Checksum or CRC: which is stronger?** CRC (catches bursts up to its length, swapped words; cheap in hardware).
- **Ethernet has a CRC; why does TCP also have a checksum?** CRC is per link (rebuilt at every hop); TCP's checksum is end to end, catching damage inside routers too.
- **Does IPv6 have a header checksum?** No.
- **Why stuff after five 1s?** The flag has six 1s; after stuffing, six 1s can only be a flag.
- **When is FEC better than resending?** Slow or impossible resend: deep space, satellite, broadcasts, memory.
- **What happens to an Ethernet frame with a bad FCS?** Dropped by the NIC; TCP (if used) retransmits the missing data later.

### ⚠️ Common mistakes
- "Parity detects all errors." It misses every **even** number of flips.
- "CRC/checksum corrects errors." They only **detect**.
- "Bit stuffing is error detection." It is **framing**.
- Stuffing a 1, or after six 1s. It's a **0 after five 1s**.
- "TCP uses CRC; Ethernet uses checksum." Reverse: **Ethernet = CRC-32**, **IP/TCP/UDP = checksum**.
- CRC: appending as many zeros as the generator's **length**. Append **degree = length − 1** zeros.
- Normal subtraction in CRC division. Use **XOR**.

---

## 8. 🎯 GATE / Govt exam corner (read once)
- **CRC numericals** (GATE CSE 2017, 2021, 2026). GATE CSE 2017: message `01011011`, generator x³ + x + 1 → transmitted `01011011101`. Message `11000`, same generator → remainder `100` → `11000100`. (Checked.)
- **Bit stuffing reverse** (GATE CSE 2014): output `01111100101` → input `0111110101`. (Checked.)
- **Hamming bits:** 2^r ≥ m + r + 1 → m = 4 → 3; m = 7 → 4; m = 8 → 4 (12-bit codeword, as in GATE CSE 2021); m = 11 → 4; m = 12 → 5.
- **Hamming distance:** detect d errors → minimum distance d + 1; correct t errors → 2t + 1.
- **CRC properties:** remainder bits = generator bits − 1 (CRC-32 has a 33-bit generator); detects all bursts ≤ degree; all odd-count errors if (x + 1) is a factor.
- **Checksum (4-bit, Forouzan-style):** 7, 11, 12, 0, 6 → sum 36 → wrap → 6 → checksum 9. (Checked.)
- **Burst length** counts first to last corrupted bit.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [3Blue1Brown: "But what are Hamming codes? The origin of error correction"](https://www.youtube.com/watch?v=X8jsijhllIA) | ~20 min animation: parity checks on chosen groups pinpoint the flipped bit. Best for 3.9. |
| [Ben Eater: error detection series](https://eater.net/crc) | Page of five videos: parity, checksums and Hamming distance, how CRCs work, hardware CRC. Long and deep; optional. |
| [Ben Eater: "How do CRCs work?"](https://www.youtube.com/watch?v=izG7qT0EpBw) | Polynomial (XOR) division step by step; why CRC catches bursts. |
| [Ben Eater: "Error detection: Parity checking"](https://www.youtube.com/watch?v=MgkhrBSjhag) | Parity on real hardware, and the two-flip case it misses. |
| [UNB EE4253: Error Detection with the CRC](https://www.ece.unb.ca/tervo/ee4253/crc.shtml) | Text page with a fully worked CRC division and the zero-remainder check. |
| [YouTube search: "bit stuffing byte stuffing framing"](https://www.youtube.com/results?search_query=bit+stuffing+byte+stuffing+framing+data+link+layer) | ⚠️ **Search link**: a specific video was not verified. |

Animated version of this lesson: [Lesson 19 on the CN Visual Guide](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/).

---

## 10. Quick revision
1. **Framing** = mark frame boundaries. Fixed size, character count (fragile), **byte stuffing** (flag + ESC, PPP), **bit stuffing** (01111110, **0 after five 1s**, HDLC). Ethernet: preamble + SFD.
2. **Errors:** single-bit vs **burst** (more common). **Detection** → resend (ARQ); **correction** → fix (FEC), more bits.
3. **Parity:** 1 bit, even/odd; detects **odd** numbers of errors only. 2D parity can fix one bit.
4. **Checksum:** 16-bit one's complement sum, complemented; receiver gets all 1s. IPv4 header, TCP, UDP, ICMP; none in the IPv6 header.
5. **CRC:** append r zeros, XOR-divide, send the r-bit remainder; receiver remainder 0 = OK. **Ethernet FCS = CRC-32.** **Hamming** corrects 1 bit; 2^r ≥ m + r + 1.

---

## 11. Practice
👉 Go to [practice.md](practice.md). Try every question yourself first; answers are not given there. For 65 more questions with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/19-framing-error-detection/questions.html).
