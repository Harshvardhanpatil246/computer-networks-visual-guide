# Lesson 33 Practice: Cookies, Sessions and Tokens (JWT)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/33-cookies-sessions-tokens/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What is a cookie? Which header sets it and which header sends it back? Name three cookie attributes that improve security and say what each does.

**Q2. (Why)** HTTP is stateless. Explain what that means, and how a server-side session uses a cookie to remember a logged-in user. What must the server do when the user logs out?

**Q3. (Structure)** A JWT has three parts. Name them, say what each contains, and explain why anyone can read the payload but nobody can change it without being caught.

**Q4. (Scenario)** You are building (a) a classic shopping website with one backend server and (b) a mobile app that calls ten microservices. Would you use sessions or JWTs for each? Give one reason, and one drawback of your choice.

**Q5. (Difference)** Compare cookies, localStorage and sessionStorage: size, lifetime, sent to the server or not, and readable by JavaScript or not. Where would you store a user's dark-mode setting, and where should a session ID go?

---

## Part B: MCQs

**M1.** Which cookie attribute stops JavaScript (for example `document.cookie`) from reading the cookie?
- (a) Secure  (b) HttpOnly  (c) SameSite=Strict  (d) Path=/

**M2.** The payload of a standard signed JWT is:
- (a) encrypted with AES, so only the server can read it  (b) hashed, so it cannot be read back  (c) Base64URL-encoded, so anyone holding the token can read it  (d) compressed, and must be unzipped with the secret key

**M3.** A user closes one browser tab and opens the same site in a new tab. Which data from the old tab is gone?
- (a) localStorage  (b) sessionStorage  (c) a persistent cookie with Max-Age=86400  (d) all three

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
