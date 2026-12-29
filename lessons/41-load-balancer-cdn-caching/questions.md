# Lesson 41 Question Bank: Load Balancer, CDN and Caching

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Core questions: asked again and again

Ordered by how many pages we found them on. Load balancer (7 pages) came first, then CDN (5), caching (4) and scaling (4). Practise these out loud.

**Q1.** What is load balancing? What is a load balancer?  
<sub>✅ Seen in a prep list · Source: PrepInsta (Intermediate and Advanced Q7: "What is load balancing?"); GUVI (Q34: "What is load balancing?"); Unstop (Q23: "What is a load balancer?"); upGrad system design (Beginner Q3: "What is a load balancer?"); Internshala system design (Basic Q5: "Explain the concept of a load balancer in system design.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#lb)</sub>

**Q2.** How do load balancers work, and what are their benefits in a network?  
<sub>✅ Seen in a prep list · Source: Cognizant GenC page, placementpreparation.io (Networking and Protocols Q6: "How do load balancers work, and what are their benefits in a network?"); roadmap.sh system design (Beginner: "What are load balancers, and why are they used?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#lb)</sub>

**Q3.** What is a CDN, and what is the benefit of using one?  
<sub>✅ Seen in a prep list · Source: h5bp Front-end Developer Interview Questions (Network: "What is a CDN and what is the benefit of using one?"); Internshala system design (Basic Q8: "What is a CDN, and how does it help in system design?"); roadmap.sh system design (Beginner: "Explain CDN (Content Delivery Network) and when to use it.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

**Q4.** How does a CDN work? What does it cache?  
<sub>✅ Seen in a prep list · Source: upGrad system design (Beginner Q6: "How does a Content Delivery Network work?"); underratedcoder (Q26: "What is a CDN and what does it cache?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

**Q5.** What is caching? How does it improve system performance?  
<sub>✅ Seen in a prep list · Source: upGrad system design (Beginner Q5: "What is caching?"); Internshala system design (Basic Q6: "How does caching improve system performance?"); Coursera ("What is caching?" / "Why is caching important?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#caching)</sub>

**Q6.** Where would you place a cache in a system?  
<sub>✅ Seen in a prep list · Source: roadmap.sh system design (Beginner: "What is caching? Where would you place a cache in a system?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#levels)</sub>

**Q7.** What is the difference between horizontal and vertical scaling?  
<sub>✅ Seen in a prep list · Source: Internshala system design (Basic Q4: "What is the difference between horizontal and vertical scaling in system design?"); roadmap.sh (Beginner: "Explain the difference between vertical scaling and horizontal scaling."); upGrad (Beginner Q2: "Explain the difference between horizontal and vertical scaling."); Coursera ("Explain the difference between horizontal and vertical scaling.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#scaling)</sub>

**Q8.** Is a load balancer a reverse proxy?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q25: "What is a reverse proxy vs forward proxy?", follow-up: "Is a load balancer a reverse proxy?"); roadmap.sh system design (Intermediate: "Explain the role of reverse proxies.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#l4l7)</sub>

**Q9.** How do you ensure high availability and fault tolerance in cloud-based systems?  
<sub>✅ Seen in a prep list · Source: Deloitte page, placementpreparation.io (Cloud and DevOps Q12: "How do you ensure high availability and fault tolerance in cloud-based systems?", hint: "Explain load balancing, auto-scaling, and redundancy strategies."); Accenture page, placementpreparation.io (Cloud and DevOps Q12, same question) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#lb)</sub>

**Q10.** Explain the HTTP caching headers Cache-Control and ETag.  
<sub>✅ Seen in a prep list · Source: h5bp Front-end Developer Interview Questions (Network: "Explain the following request and response headers: … Cache-Control … ETag"); Skill-Lync ("Explain HTTP caching headers and their behavior.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache)</sub>

**Q11.** What is the difference between CDN caching and DNS caching?  
<sub>✅ Seen in a prep list · Source: Coursera system design questions ("What's the difference between CDN and DNS caching?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#levels)</sub>

**Q12.** How does anycast routing work, and why do CDNs use it?  
<sub>✅ Seen in a prep list · Source: Unstop (Q86: "How does Anycast routing work?"; its answer says anycast is commonly used for DNS servers and CDNs); underratedcoder (company table: "CDN anycast" in the Tier-1 product and cloud interview focus) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

## B. Load balancers: how they work, algorithms, layers

The follow-ups that come right after "What is a load balancer?".

**Q13.** What is a health check? What happens when a server fails it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#lb)</sub>

**Q14.** Which load balancing algorithms do you know?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

**Q15.** Explain round robin and weighted round robin with an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

**Q16.** When is least connections better than round robin?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

**Q17.** What is IP hash load balancing, and where is it useful?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

**Q18.** What are sticky sessions? What is their downside?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

**Q19.** What is the difference between a layer 4 and a layer 7 load balancer?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#l4l7)</sub>

**Q20.** Name some load balancers used in real systems. Hardware or software?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#l4l7)</sub>

**Q21.** Is the load balancer itself a single point of failure? How is that avoided?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#lb)</sub>

## C. Caching and CDN: hit, miss, TTL, headers, invalidation

Know the vocabulary exactly. These are short definition questions.

**Q22.** What are a cache hit, a cache miss and the hit ratio?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#caching)</sub>

**Q23.** What is TTL in caching? How do you choose it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#caching)</sub>

**Q24.** What is stale data? Give an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#invalidation)</sub>

**Q25.** What is cache invalidation? Name four ways to keep caches correct.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#invalidation)</sub>

**Q26.** Explain the cache-aside pattern.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#caching)</sub>

**Q27.** What are Redis and Memcached used for?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#levels)</sub>

**Q28.** What are an origin server and an edge server in a CDN?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

**Q29.** What should and should not be served from a CDN cache?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

**Q30.** How does a CDN help against DDoS attacks?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

**Q31.** What is the difference between Cache-Control: no-cache and no-store?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache)</sub>

**Q32.** What is an ETag? When does a server reply 304 Not Modified?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache)</sub>

**Q33.** Why do websites put a version or hash in static file names, like bundle.v123.js?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#invalidation)</sub>

## D. Scenarios: "What would you do?"

Give the problem, the tool, and one reason.

**Q34.** Your site slows down every evening. The only server's CPU is at 100%. What would you do, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#why)</sub>

**Q35.** You deployed a new CSS file, but users still see the old design. Why, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#invalidation)</sub>

**Q36.** A user logs in, but the next request lands on another server and they appear logged out. Why? Give two fixes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

**Q37.** Users in Chennai say product images load slowly from your server in the USA. What do you add, and what changes for them?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

**Q38.** Trace one visit to a shopping site through the browser cache, DNS, CDN, load balancer, app cache and database.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#flow)</sub>

**Q39.** After a price change, some users see the old price for about a minute. Explain and fix it.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#caching)</sub>

## E. Differences and follow-ups

Short, confident answers.

**Q40.** Load balancer vs CDN vs cache: what does each solve?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#differences)</sub>

**Q41.** What is the difference between a private cache and a shared cache?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#levels)</sub>

**Q42.** What is a cache stampede? How can it be prevented?  
<sub>✅ Seen in a prep list · Source: roadmap.sh system design (Intermediate: "How do you prevent a cache stampede or cache avalanche?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#invalidation)</sub>

**Q43.** Why should app servers behind a load balancer be stateless?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

## F. MCQs

Placement-test style. Two are taken from Testbook.

**Q44.** In HTTP, ______ server is a computer that keeps copies of responses to recent requests.  
<sub>✅ Seen in a prep list · Source: Testbook, Client Server Model MCQs (Q5: "In HTTP, ______ server is a computer that keeps copies of responses to recent requests.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#levels)</sub>

- (a) a regular
- (b) a proxy
- (c) an auxiliary
- (d) a remote

**Q45.** Which server protects web servers from attacks and can provide performance and reliability benefits?  
<sub>✅ Seen in a prep list · Source: Testbook, RRB Officer Scale-I Mains 2022 memory-based paper ("Which server protects web servers from attacks and can provide performance and reliability benefits?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#l4l7)</sub>

- (a) Closed proxy
- (b) Open proxy
- (c) Reverse proxy
- (d) Both closed and open proxy

**Q46.** Which algorithm sends the next request to the server with the fewest active connections?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

- (a) Round robin
- (b) IP hash
- (c) Least connections
- (d) Weighted round robin

**Q47.** When no method is configured, NGINX load balances using:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

- (a) Least connections
- (b) Round robin
- (c) IP hash
- (d) Random

**Q48.** An AWS Application Load Balancer, which can route by URL path, works at which OSI layer?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#l4l7)</sub>

- (a) Layer 2
- (b) Layer 3
- (c) Layer 4
- (d) Layer 7

**Q49.** In a CDN, the server that holds the original copy of the content is called the:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

- (a) Edge server
- (b) Origin server
- (c) Proxy client
- (d) Resolver

**Q50.** Which Cache-Control directive tells caches not to store the response at all?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache)</sub>

- (a) no-cache
- (b) max-age=0
- (c) no-store
- (d) public

**Q51.** A browser sends If-None-Match with an ETag and gets 304 Not Modified. What happens next?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache)</sub>

- (a) The browser downloads the full file again
- (b) The browser reuses its stored copy
- (c) The browser deletes its cache
- (d) The server redirects to a new URL

**Q52.** Adding more servers that run the same application, behind a load balancer, is called:  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#scaling)</sub>

- (a) Vertical scaling
- (b) Horizontal scaling
- (c) Caching
- (d) Sharding

**Q53.** Which of these is an in-memory store commonly used as an application cache?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#levels)</sub>

- (a) Redis
- (b) HAProxy
- (c) CloudFront
- (d) BGP

## G. GATE / Govt numericals and facts

Read once. Exam-style practice numericals written for this lesson (not past-paper questions).

**Q54.** A CDN edge served 39 requests from its cache and had to go to the origin for 2. What is its cache hit ratio?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#gate)</sub>

- (a) About 4.9%
- (b) About 51%
- (c) About 95.1%
- (d) 100%

**Q55.** Hit ratio 0.9. A hit takes 2 ms. A miss costs the 2 ms cache check plus a 50 ms database read. What is the average response time?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#gate)</sub>

- (a) 5 ms
- (b) 6.8 ms
- (c) 7 ms
- (d) 50 ms

**Q56.** Three servers with weights 5 : 3 : 2 receive 1,000 requests by weighted round robin. How many go to the second server?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#gate)</sub>

- (a) 200
- (b) 300
- (c) 333
- (d) 500

**Q57.** Plain round robin over 3 servers, starting with server 1. Which server gets request number 10?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#gate)</sub>

- (a) Server 1
- (b) Server 2
- (c) Server 3
- (d) Cannot be determined

**Q58.** A response is stored at 10:00:00 with Cache-Control: max-age=600 and an ETag. What happens to requests at 10:07:00 and at 10:12:00 if the file has not changed?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#gate)</sub>

## H. True or False: common misconceptions

These catch the most common mistakes.

**Q59.** Round robin always gives every server the same amount of work.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

- True / False

**Q60.** Cache-Control: no-cache means the response is never stored.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#httpcache)</sub>

- True / False

**Q61.** With a CDN, the origin server is no longer needed.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#cdn)</sub>

- True / False

**Q62.** Vertical scaling removes the single point of failure.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#scaling)</sub>

- True / False

**Q63.** With IP hash, the same client normally keeps reaching the same server.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#algorithms)</sub>

- True / False

**Q64.** A cache can show users stale data.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/41-load-balancer-cdn-caching/#invalidation)</sub>

- True / False
