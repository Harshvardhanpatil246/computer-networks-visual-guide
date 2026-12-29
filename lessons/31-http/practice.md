# Lesson 31 Practice: HTTP: Methods, Status Codes, Headers (and HTTP versions)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive question bank](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/31-http/questions.html).

---

## Part A: Short answers

**Q1. (Definition)** What is HTTP? Why is it called stateless, and how do websites still remember that you are logged in?

**Q2. (Structure)** Write the request a browser would send for `http://example.com/search?q=tcp` (with two headers), and a possible response. Label the four parts of each.

**Q3. (Difference)** Give five differences between GET and POST. Which would you use for a login form, and why?

**Q4. (Scenario)** Which status code fits? (a) A new user account was created. (b) An API call has no token. (c) A logged-in normal user opens the admin delete page. (d) A page moved forever to a new URL. (e) The load balancer got no reply from the app server in time. (f) A client sent 100 OTP requests in a minute.

**Q5. (Concept)** Explain safe and idempotent with one example each. Why is PUT idempotent but POST not, and why does this matter for payments?

---

## Part B: MCQs

**M1.** Which HTTP method is NOT safe but IS idempotent?
- (a) GET  (b) POST  (c) DELETE  (d) PATCH

**M2.** A load balancer forwards a request, and the app server behind it sends back an invalid response because it crashed. Which code does the browser get?
- (a) 500 Internal Server Error  (b) 502 Bad Gateway  (c) 503 Service Unavailable  (d) 504 Gateway Timeout

**M3.** A browser with an empty cache uses non-persistent HTTP. The page has one HTML file and 4 very small images on the same server. Minimum number of TCP connections?
- (a) 1  (b) 4  (c) 5  (d) 8

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
