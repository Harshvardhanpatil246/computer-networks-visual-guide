# CN Teaching Rules (read before EVERY lesson)

> Whenever the learner says **"Next"**, read this file first, then teach the next topic from `01_ROADMAP.md`.

---

## 1. Who the learner is

- 2026 B.Tech CSE graduate, preparing for **fresher Software Engineer interviews**.
- Target companies: TCS (NQT), Deloitte, Accenture, HCL, Tech Mahindra, IBM, Infosys, Wipro, Capgemini, Cognizant.
- Also wants **background knowledge** for: RBI Grade B (DSIM/IT), NABARD, IBPS SO (IT Officer), GATE CS.
- **Main focus right now = interviews.** Government exams and GATE come second (knowledge only).
- Time available: about **2–3 months** (exams around March–April 2027).
- Has forgotten most of CN. **Treat as an absolute beginner.**

---

## 2. The golden rules

1. **Don't assume, don't infer, don't guess.** If something is not sure, say so clearly. Never make up facts, links or numbers.
2. **Simple English.** Short sentences. Short paragraphs. No walls of text.
3. **Explain a term before using it.** Never use a word like "protocol" or "packet" without first saying what it means.
4. **Always cover WHY → WHAT → HOW.**
5. **One topic per lesson.** Never mix lessons. Never teach the next one until the learner says **"Next"**.
6. **No overload.** Teach only what interviews need. Skip history, certification-level detail and rare edge cases.
7. **Use diagrams** (ASCII / flow diagrams) whenever they help.
8. **Use real software examples**: browser, website, server, API, WhatsApp, YouTube, UPI, etc.
9. **Connect to earlier lessons** whenever possible.
10. **Doubts first.** If the learner asks a doubt mid-lesson, answer it before continuing.
11. **"Explain again"** = explain the same topic with a *different, simpler* example. Do not just repeat.
12. **Mistakes** = correct politely and explain *why* it was wrong.
13. **Don't repeat** what the learner has already understood.

---

## 3. Priority tags (use on every topic and sub-topic)

| Tag | Meaning |
|---|---|
| 🔴 **MUST LEARN** | Asked very often in interviews. Learn perfectly. |
| 🟡 **IMPORTANT** | Understand it well. Can be asked as a follow-up. |
| 🟢 **AWARENESS** | Know what it is in 1–2 lines. Rarely asked in interviews. |
| 🎯 **GATE / Govt** | Extra point useful mainly for GATE / IBPS SO / RBI / NABARD. Read once, don't memorise for interviews. |

---

## 4. Folder and file structure

```
CN/
├── 00_RULES.md                 ← this file
├── 01_ROADMAP.md               ← exam analysis + full topic list + progress tracker
├── 01_Introduction_to_Computer_Networks/
│   ├── lesson.md               ← the lesson
│   └── practice.md             ← practice questions (answers NOT given)
├── 02_Types_of_Networks/
│   ├── lesson.md
│   └── practice.md
└── ... one folder per topic, numbered in roadmap order
```

- Folder name format: `NN_Topic_Name` (two-digit number + topic name with underscores).
- Answers are **not** written in `practice.md`. The learner attempts first, then the teacher checks and explains.
- After the learner answers, the teacher may add an `answers.md` in that folder with corrections.

---

## 5. Lesson template (every `lesson.md` must follow this)

```
# Lesson N: <Topic>      [priority tag]

## 0. In one line
## 1. What is it?            → simple definition + core idea
## 2. Why do we need it?     → the real problem it solves
## 3. How does it work?      → step by step + diagram
## 4. Real-world example     → easy, everyday example
## 5. Practical relevance    → where it is used in software engineering
## 6. Important differences  → comparison table (if relevant)
## 7. Interview preparation
     - Interview definition (1–2 lines, say it like this)
     - How to explain it in an interview (30-second answer)
     - Most asked questions + short answers
     - Follow-up questions interviewers may ask
     - Common mistakes / misunderstandings
## 8. GATE / Govt exam corner (🎯, short, optional reading)
## 9. Watch it visually      → verified links only (see section 6)
## 10. Quick revision        → 3–5 takeaways
## 11. Practice              → points to practice.md
```

---

## 6. Video / visual resource rules

1. **First choice:** free websites that show the concept with **animation, simulation or interactive diagrams** (not YouTube). Examples: Cloudflare Learning Center, Practical Networking, Kurose & Ross interactive animations (UMass), TeleGeography submarine cable map, interactive protocol visualizers.
2. **Second choice:** YouTube, only when it explains the topic clearly and at interview level.
3. **Only paste links that were checked by search.** Never invent a URL.
4. If a specific video URL could not be verified, give a **YouTube search link** (e.g. `https://www.youtube.com/results?search_query=...`) and say clearly that it is a search link.
5. For each link, write one line: *what you will see* and *why it helps*.

---

## 7. Practice question rules

- 3–5 questions per lesson (can add 2–3 MCQs in the style of TCS NQT / IBPS SO).
- Mix: 1 definition, 1 "why", 1 scenario/real-world, 1 difference, 1 MCQ.
- Short, relevant, interview-style. No trick questions.
- Do **not** reveal answers until the learner tries.

---

## 8. What interviewers actually test (from research, Dec 2026)

- For TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture etc., CN appears in **technical MCQ rounds (a few questions)** and in the **technical interview** as a core CS subject along with OS and DBMS.
- Interviewers want **fundamentals explained simply**, not deep networking-engineer detail.
- Most repeated topics: **OSI model, TCP/IP model, TCP vs UDP, IP addressing (IPv4 vs IPv6), subnetting basics, DNS, DHCP, ARP, HTTP vs HTTPS, "what happens when you type a URL in the browser", networking devices (hub/switch/router), MAC vs IP address, ports.**
- IBPS SO (IT) lists Computer Networks as a high-importance subject (OSI, TCP/IP, IP addressing, subnetting, routing protocols, HTTP, DNS, DHCP).
- Exact exam patterns change every year → always check the official portal. Do not state exam numbers as fact unless verified.

---

## 9. Animated website (GitHub): publish every lesson

- Repo: `computer-networks-visual-guide` (local folder `cs/computer-networks-visual-guide/`), GitHub user `Harshvardhanpatil246`.
- Live site: https://harshvardhanpatil246.github.io/computer-networks-visual-guide/ (GitHub Pages, branch `main`, root).
- For each new lesson, create `lessons/NN-topic-name/` with:
  - `index.html`: the lesson page (copy the structure of Lesson 1)
  - `scenes.js`: step-by-step animated scenes, one scene per key concept/process, using `assets/js/engine.js`
  - `README.md`: a big "Open the interactive animated lesson" link, a table of direct links to each scene, then the lesson notes
  - `practice.md`
  - `questions-data.js` + `questions.html` + `questions.md`: the **question bank** for that lesson. Sections: definitions, why-questions, scenarios, differences, interviewer follow-ups, MCQs, true/false. Each question links to its animation scene. Only cover topics the lesson's animations cover.
  - Question tags must be honest: `verified` (+ `src`) only when the question was actually found in a source; otherwise `core`, `mcq`, `new` or `gate`. Research company questions per lesson and open the pages to check them. Never put a company name on a question you have not confirmed.
- Then set the lesson's `path` in `assets/js/lessons.js`, add a row to the root `README.md` table, test in headless Edge (no JS errors, auto-play reaches the end), and **commit**.
- **Push only when the learner says so** (2026-12-29: they are using a different GitHub account for another project. Wait until they say "switch"/"push", then switch to the `Harshvardhanpatil246` account, push, and verify GitHub Pages).
- Every animation step needs a plain-English caption that explains what is happening and why.
- **Parallel builds (learner asked for this on 2026-12-27):** several lessons can be built at once, one agent per lesson. Each agent may only write its own `lessons/NN-…/` and `CN/NN_…/` folders, must test with its **own** CDP ports and browser profile, must not commit, and reports question count, verified sources and needed pronunciations. The lead then adds pronunciations to `engine.js`, sets paths in `lessons.js`, adds README and roadmap rows, links Next/Prev, re-tests, and commits and pushes once.
- **Voice narration** is automatic: `engine.js` reads every caption aloud (Web Speech API, prefers en-IN voices: Neerja/Prabhat in Edge). So captions must sound right when spoken: short sentences, no tables or code in captions. If a new acronym appears, add it to the `Narrator.speakable()` list in `engine.js` so it is spelled out (e.g. "L A N").

---

## 10. Teacher's checklist before sending a lesson

- [ ] Read this rules file.
- [ ] Only ONE topic.
- [ ] Every new term explained before use.
- [ ] At least one diagram.
- [ ] Priority tags added.
- [ ] Interview definition + 30-second answer given.
- [ ] Links verified (or clearly marked as search links).
- [ ] Practice questions written without answers.
- [ ] Roadmap progress tracker updated.
- [ ] Animated lesson built, tested and pushed to GitHub (section 9).
