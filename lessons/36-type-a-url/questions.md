# Lesson 36 Question Bank: What happens when you type a URL and press Enter

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation or section that explains it. Total: 64 questions.

## A. Core questions: asked again and again

Ordered by how many pages we found them on. Q1 is the question; Q2 and Q3 are the 60-second and 2-minute ways to answer it. Practise them out loud.

**Q1.** What happens when you type a URL (for example www.google.com) in the browser and press Enter?  
<sub>✅ Seen in a prep list · Source: PrepInsta, TCS Computer Network Questions (Q6: "What happens when you type www.google.com in a browser?"); heynatively TCS technical interview guide ("What happens when you type a website address into a browser?"); underratedcoder (Q17: "What exactly happens when you type a URL in a browser?"); Masai School (Q21: "What happens when you type a URL and press Enter?"); GeeksforGeeks Networking Interview Questions (Q46: "Explain What Happens When You Enter a URL in a Browser"); Hyring (Q23: "What happens when you type a URL into a browser and press enter?"); AlgoMaster (Q1); Bosscoder Academy (Q6: "What happens when you type a URL in the browser?"); freshershunt Accenture interview experiences (candidate-reported: "What happens when you type a URL in the browser?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#overview)</sub>

**Q2.** Give the 60-second spoken version of "what happens when you type a URL".  
<sub>✅ Seen in a prep list · Source: Masai School (Q21 note: "It is the most asked question here, so practise saying it in 60 seconds.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#answer)</sub>

**Q3.** Explain it end to end in about 2 minutes: what extra detail do you add to the 60-second version?  
<sub>✅ Seen in a prep list · Source: Bosscoder Academy (Q31: "What happens when you open google.com in your browser? Explain end-to-end."); GitHub alex/what-happens-when ("This repository is an attempt to answer the age-old interview question") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#answer)</sub>

**Q4.** In what order do the DNS lookup, TCP connection, TLS handshake, HTTP request and response happen? Why that order?  
<sub>✅ Seen in a prep list · Source: heynatively TCS technical interview guide (model answer: "DNS lookup, a TCP connection, TLS, the HTTP request and the response, in order."); freshershunt Accenture page ("Know the sequence: DNS lookup, TCP connection, HTTP request, server response, rendering."); GATE CSE 2014 Set 1 (order 4, 2, 1, 3) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#overview)</sub>

**Q5.** Walk me through how you would diagnose a "website won't load" problem.  
<sub>✅ Seen in a prep list · Source: Hyring CN interview questions (Q50: "Walk me through how you'd diagnose a 'website won't load' problem.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#fail)</sub>

**Q6.** Where does the time go if the HTML is tiny but the page is still slow?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q17 follow-up: "Where does the time go if the HTML is tiny but the page is slow?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#fail)</sub>

**Q7.** Walk through what happens during the DNS lookup in this flow. (Full detail: Lesson 29.)  
<sub>✅ Seen in a prep list · Source: Tecmint (Q3: "What is DNS, and What Happens During a DNS lookup?"); Hyring (Q22: "Walk through what happens during a DNS lookup."); Masai School (Q22: "How does DNS work?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns)</sub>

**Q8.** What does the TLS handshake achieve in this flow? (Full detail: Lesson 32.)  
<sub>✅ Seen in a prep list · Source: Masai School (Q28: "What does a TLS handshake achieve?"); Hyring (Q34: "What happens during a TLS handshake?"); underratedcoder (Q24: "What happens in a TLS handshake (simplified)?"); GeeksforGeeks (Q47: "Why Does HTTPS Use TLS Instead of Plain HTTP?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect)</sub>

**Q9.** Where does a CDN fit into this journey? What does it change?  
<sub>✅ Seen in a prep list · Source: Hyring (Q40: "How does a CDN work, and what problems does it solve?"); underratedcoder (Q26: "What is a CDN and what does it cache?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server)</sub>

**Q10.** Where does the load balancer sit in this flow, and what does it do?  
<sub>✅ Seen in a prep list · Source: Cognizant GenC page, placementpreparation.io (Topic 5 Q6: "How do load balancers work, and what are their benefits in a network?"); Unstop (Q23: "What is a load balancer?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server)</sub>

**Q11.** How do cookies keep a stateless protocol stateful? Where are they sent in this journey?  
<sub>✅ Seen in a prep list · Source: Hyring (Q35: "How do HTTP cookies keep a stateless protocol stateful?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#request)</sub>

**Q12.** Using the URL journey, how would you make a page load faster (reduce latency)?  
<sub>✅ Seen in a prep list · Source: Hyring (Q46: "How do you reduce latency in a networked application?"; answer: "reuse connections instead of opening new ones per request") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#reuse)</sub>

## B. Step by step: what happens at each step

One question per step. Short, exact answers; each one links to the lesson that goes deeper.

**Q13.** Name the parts of https://www.google.com/search?q=networks#top and say what each one does.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

**Q14.** What is HSTS, and at which step does the browser use it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

**Q15.** Which caches are checked before any DNS packet is sent? What is the hosts file?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns)</sub>

**Q16.** What does the recursive resolver do? Which servers does it ask?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns)</sub>

**Q17.** How does the laptop decide whether to send the packet straight to the destination or to the default gateway?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

**Q18.** Where does ARP fit in the URL journey? Whose MAC address does the laptop look up?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

**Q19.** What does the home router do to your packet, and how does the reply find your laptop?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

**Q20.** What happens to the packet at each router on the way across the Internet? What changes and what stays the same?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

**Q21.** What does the browser check in the server's certificate during TLS?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect)</sub>

**Q22.** What is inside the HTTP request the browser sends? Why is the Host header needed?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#request)</sub>

**Q23.** What happens on the server side before the response comes back?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server)</sub>

**Q24.** What is in the HTTP response? What do 200, 301, 404, 500 and 503 mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server)</sub>

**Q25.** How does the browser turn the HTML into the page you see?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#render)</sub>

**Q26.** Why does the browser make more requests after the first HTML arrives?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#render)</sub>

**Q27.** What is keep-alive (a persistent connection), and why does it matter in this journey?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#reuse)</sub>

## C. Scenarios: "What changes if…?"

Interviewers twist the question. Say which step changes and why.

**Q28.** You open the same site again one minute later. Which steps are skipped or shorter?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#reuse)</sub>

**Q29.** You type http://github.com. What changes in the journey?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

**Q30.** The server is on your own LAN (say a printer page at 192.168.1.50). What changes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

**Q31.** The site supports HTTP/3. What changes in steps 5 and 6?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect)</sub>

**Q32.** The certificate's name does not match the site. What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect)</sub>

**Q33.** You type google.com (without www). In our curl test, https://google.com/ answered 301 with Location: https://www.google.com/. What does the browser do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server)</sub>

**Q34.** A logo in the HTTP cache is stale. What does the browser do? What is a 304?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#reuse)</sub>

**Q35.** Chrome shows ERR_NAME_NOT_RESOLVED. Which step failed, and what would you check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#fail)</sub>

**Q36.** ERR_CONNECTION_REFUSED vs ERR_CONNECTION_TIMED_OUT: which step failed, and what is the difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#fail)</sub>

**Q37.** You get 502 Bad Gateway. Which part of the journey failed?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#fail)</sub>

## D. Follow-ups and differences

The short "why" and "what is the difference" questions that come right after the main answer.

**Q38.** DNS cache vs HTTP cache: what does each store?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns)</sub>

**Q39.** During the journey, which address changes at every hop and which stays the same: the MAC or the IP?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

**Q40.** With HTTPS over TCP and TLS 1.3, and the IP already cached, how many round trips until the first byte of the page arrives? With HTTP/3?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect)</sub>

**Q41.** With HTTPS, can your ISP see which page you open?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#request)</sub>

**Q42.** Does the DNS lookup use TCP or UDP? Which port?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns)</sub>

**Q43.** In the real response headers of www.google.com, what do Set-Cookie, "Cache-Control: private, max-age=0" and "Alt-Svc: h3" tell the browser?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#example)</sub>

## E. MCQs

Placement-test and govt-exam style. Two are previous-year questions published on Testbook.

**Q44.** Select the option that lists components for a cyberspace address (URL) in the correct order from beginning to end:  
<sub>✅ Seen in a prep list · Source: UGC NET, 4 Dec 2019 (Shift 2), as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

- (a) Protocol, Domain name of the host, Path/file
- (b) Path/file, Protocol, Domain name of the host
- (c) Protocol, Path/file, Domain name of the host
- (d) Domain name of the host, Protocol, Path/file

**Q45.** The protocol (http), the DNS name of the host, and the file name are identified through the:  
<sub>✅ Seen in a prep list · Source: UPSC ESE 2019 Paper 1, as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

- (a) Uniform Resource Locator
- (b) Web browser
- (c) Web server
- (d) IP address

**Q46.** Which part of https://shop.example.com/cart?id=7#pay is never sent to the server?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

- (a) /cart
- (b) ?id=7
- (c) #pay
- (d) shop.example.com

**Q47.** If no port is written in an https:// URL, the browser connects to port:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

- (a) 80
- (b) 443
- (c) 53
- (d) 8080

**Q48.** To reach a web server on another network, the laptop uses ARP to find the MAC address of:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

- (a) The web server
- (b) The DNS server
- (c) Its default gateway
- (d) The ISP's DNS resolver

**Q49.** Which HTTP status code class means an error on the server side?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#server)</sub>

- (a) 2xx
- (b) 3xx
- (c) 4xx
- (d) 5xx

**Q50.** The browser combines the DOM and the CSSOM into the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#render)</sub>

- (a) Render tree
- (b) Routing table
- (c) NAT table
- (d) Certificate chain

## F. GATE / Govt numericals and facts

Read once. Timing questions use the textbook model: one round trip (RTT) per handshake or request, transmission time ignored. Every number here was re-checked by a script.

**Q51.** Order these: (1) the browser requests a webpage using HTTP; (2) the browser establishes a TCP connection with the web server; (3) the web server sends the requested webpage using HTTP; (4) the browser resolves the domain name using DNS.  
<sub>✅ Seen in a prep list · Source: GATE CSE 2014 Set 1 (GATE Overflow lists it as Q25), as published on Testbook · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#gate)</sub>

- (a) 4, 2, 1, 3
- (b) 1, 2, 3, 4
- (c) 4, 1, 2, 3
- (d) 2, 4, 1, 3

**Q52.** All caches are empty. The browser opens one TCP connection to fetch a page with an index file and embedded images. In what order do these leave the computer: (i) HTTP GET for the index page, (ii) DNS request, (iii) HTTP GET for an image, (iv) TCP SYN?  
<sub>✅ Seen in a prep list · Source: GATE CSE 2024 Set 1, as published on ExamSide · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#gate)</sub>

- (a) (iv), (ii), (iii), (i)
- (b) (ii), (iv), (iii), (i)
- (c) (ii), (iv), (i), (iii)
- (d) (iv), (ii), (i), (iii)

**Q53.** The IP is not cached; three DNS servers are visited with RTTs 20, 30 and 50 ms. The RTT to the web server is 40 ms. Using plain HTTP (no TLS) and ignoring transmission time, how long from Enter until the small HTML file arrives?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#gate)</sub>

- (a) 140 ms
- (b) 180 ms
- (c) 220 ms
- (d) 100 ms

**Q54.** Same as the previous question, but over HTTPS with TLS 1.3 (one extra round trip after TCP). How long until the HTML arrives?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#gate)</sub>

- (a) 180 ms
- (b) 220 ms
- (c) 260 ms
- (d) 140 ms

**Q55.** Continue the 180 ms example: the HTML references 8 small images on the same server. Find the total time with (a) non-persistent HTTP, one object at a time; (b) persistent HTTP without pipelining; (c) persistent HTTP with all 8 requests sent together.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#gate)</sub>

**Q56.** Match each step of the URL journey to its layer (TCP/IP model): HTTP request, TCP handshake, router forwarding by IP, ARP and Wi-Fi frames, DNS query.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#gate)</sub>

## G. True or False: common misconceptions

These catch the most common mistakes in this answer.

**Q57.** The browser always sends a DNS query when you open a website.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#dns)</sub>

- True / False

**Q58.** To reach www.google.com, the laptop sends an ARP request for Google's server's MAC address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

- True / False

**Q59.** For HTTPS over TCP, the TLS handshake happens after the TCP handshake.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#connect)</sub>

- True / False

**Q60.** The #fragment part of a URL is sent to the server in the HTTP request.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

- True / False

**Q61.** With keep-alive, the images of a page can be fetched over the same TCP connection as the HTML.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#render)</sub>

- True / False

**Q62.** HTTPS hides the IP address of the server you are talking to.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#request)</sub>

- True / False

**Q63.** Every router on the path rewrites the destination IP address.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#nexthop)</sub>

- True / False

**Q64.** HSTS makes the browser switch to HTTPS before it sends anything to the site.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/36-type-a-url/#parse)</sub>

- True / False
