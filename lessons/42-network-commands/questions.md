# Lesson 42 Question Bank: Practical Network Commands

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation or section that explains it. Total: 64 questions.

## A. Core questions: asked again and again

Ordered by how many prep lists we found them in. Practise these out loud.

**Q1.** What is ping? How do you use it on Windows and on Linux?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q60: "What is Ping?"); Simplilearn (Q11: "Define ping."); Edureka (Q37: "What is a Ping?"); Unstop (Q29: "What is a ping command and its usage?"); lets-code ("What is Ping?"); underratedcoder (Q18: "…how does the ping command work?"); computernetworkingnotes fresher list (Q45: "What are ping and traceroute used for?"); freshersnow (Q39: "What is the syntax for checking the connectivity of a network device in Windows?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

**Q2.** A computer (or server) cannot reach the internet. Walk me through your troubleshooting, with the commands.  
<sub>✅ Seen in a prep list · Source: Tecmint (Q20: "A Server Can't Reach the Internet. Walk me Through your Troubleshooting."); computernetworkingnotes fresher list (Q46: "A user cannot access the internet. How would you troubleshoot the issue?"); computernetworkingnotes basic list (Q46: "A user's computer has no network connectivity. How would you troubleshoot it?"); computernetworkingnotes Top-100 (Q97: "How would you troubleshoot a computer that cannot access the network?"); PrepInsta (intermediate Q13: "What are some common troubleshooting steps for networking issues?"); mindmajix (Q8: "What are the steps for the network troubleshooting procedure?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#playbook)</sub>

**Q3.** What are ipconfig and ifconfig? What is the difference between them?  
<sub>✅ Seen in a prep list · Source: SoftwareTestingHelp (Q22: "What are Ipconfig and Ifconfig?"); Guru99 (Q70: "What is ipconfig?"); lets-code ("What is ipconfig?"; "What is the difference between ipconfig and ifconfig?"); mindmajix (Q13: "What is the Ipconfig command, and why is it used?"); tutorialspoint Linux networking (Q1: "What is the purpose of the ifconfig command, and how is it used?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q4.** What is netstat? Which options do you use most?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q55: "What is netstat?"); lets-code ("What is netstat?"); mindmajix (Q10: "What is Netstat utility?"); tutorialspoint Linux networking (Q5: "What is the purpose of the netstat command, and how is it used?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q5.** What is tracert / traceroute? How is it different from ping?  
<sub>✅ Seen in a prep list · Source: Guru99 (Q43: "What is tracert?"); Unstop (Q30: "What is a traceroute command?"); lets-code ("What is tracert?"); computernetworkingnotes fresher list (Q45: "What are ping and traceroute used for?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

**Q6.** A user can reach a remote IP address but cannot open a website by name. What do you check, and with which commands?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes fresher list (Q48) and basic list (Q48): "A user can reach a remote IP address but cannot open a website by name. What would you check?"; computernetworkingnotes Top-100 (Q98: "How would you diagnose a DNS problem?"); Tecmint (Q3: "What is DNS, and What Happens During a DNS lookup?": "dig, nslookup, or host") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

**Q7.** How do you see the routing table and the default gateway on Windows and Linux? How do you read the default route?  
<sub>✅ Seen in a prep list · Source: Tecmint (Q11: "What is a Default Gateway, and How do you Read a Routing Table?"); tutorialspoint Linux networking (Q2: "How do you check the routing table on a Linux system?"); freshersnow (Q43: "What is the syntax for displaying the routing table in Linux?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#arproute)</sub>

**Q8.** What tools would you use to debug "the site is slow"?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q28: "What tools would you use to debug "site is slow"?"); computernetworkingnotes fresher list (Q50: "How would you investigate intermittent slow network performance?"); computernetworkingnotes basic list (Q50: "How would you investigate a slow network connection?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#slow)</sub>

**Q9.** How do you check which ports are open (listening) on a machine, and which program owns each?  
<sub>✅ Seen in a prep list · Source: Tecmint, "Top 25 Network Ports You Must Know for Interviews" ("You'll often hear questions like: … How do you check open ports in Linux?"; answer: sudo ss -tulpn, sudo netstat -tulpn, nmap -sT localhost); Tecmint (Q20 step: "I'd use ss -tulpn to verify that it's listening on the expected port"); freshersnow (Q26: "What is the syntax for displaying active network connections in Linux?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q10.** ipconfig shows an address beginning with 169.254. What does it mean, and what do you do?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes fresher list (Q47: "A Windows computer has an address beginning with 169.254. What does it mean?") and basic list (Q47: "A computer has a 169.254.x.x IPv4 address. What does it mean?"); Tecmint (Q20: "If I see a 169.254.x.x address, it usually means DHCP failed.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#playbook)</sub>

**Q11.** Which commands should a fresher know for basic network troubleshooting?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes fresher list (Q49: "Which commands should a fresher know for basic network troubleshooting?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#comparison)</sub>

**Q12.** How do you release and renew a DHCP address on Windows? What happens to your connection?  
<sub>✅ Seen in a prep list · Source: freshersnow (Q79: "What is the syntax for releasing and renewing a DHCP lease in Windows?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q13.** What is Telnet? Why is it still used by network engineers today?  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes Top-100 (Q49: "What is Telnet?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q14.** What is a packet sniffer? Name two.  
<sub>✅ Seen in a prep list · Source: computernetworkingnotes Top-100 (Q57: "What is a packet sniffer?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#capture)</sub>

## B. "Which command would you use to…?"

The most common form of command question. Give the Windows and the Linux form.

**Q15.** Which command shows the MAC address of your network adapter on Windows? And on Linux?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q16.** Which command tells you which DNS servers your PC is using?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q17.** A website moved to a new server, but your Windows PC still connects to the old IP. Which command do you run?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q18.** Which command shows where on the path packet loss begins, not just the list of routers?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

**Q19.** Which command shows the mail servers of a domain?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

**Q20.** Your app says port 5000 is already in use on Windows. Which commands find and stop the program holding it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q21.** From an app server, how do you check whether port 5432 on the database server is reachable?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q22.** Which command shows only the HTTP status line and headers of a URL? Which one shows every stage of the request?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q23.** Which command displays the ARP table? What does "dynamic" and "static" mean in its output?  
<sub>✅ Seen in a prep list · Source: freshersnow (Q98: "What is the syntax for displaying the ARP table in Linux?"); Tecmint (Q12: "What is ARP?", answer names ip neigh) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#arproute)</sub>

**Q24.** You want to see the actual DNS packets leaving a Linux server. Which tool and filter?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#capture)</sub>

## C. Read the output

Real outputs from the lesson. Read every line before you answer.

**Q25.** ipconfig shows IPv4 Address 192.168.76.41, Subnet Mask 255.255.255.0, Default Gateway 192.168.76.135. Which addresses can the PC reach without the gateway, and where does a packet to 8.8.8.8 go first?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q26.** ip a on Linux shows inet 172.17.103.117/20 brd 172.17.111.255 scope global eth0. What are the subnet mask, the network address and the number of usable host addresses?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q27.** nslookup example.com starts with Server: UnKnown / Address: 192.168.76.135, then lists the addresses of example.com. Is DNS broken?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

**Q28.** nslookup no-such-host-xyz.invalid prints *** UnKnown can't find no-such-host-xyz.invalid: Non-existent domain. What does it mean, and how is it different from "timed out"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

**Q29.** Real netstat lines: TCP 127.0.0.1:3000 127.0.0.1:64174 ESTABLISHED 26060 and TCP 127.0.0.1:64174 127.0.0.1:3000 ESTABLISHED 26060. Why does the same connection appear twice?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q30.** TCP 127.0.0.1:64177 127.0.0.1:3000 TIME_WAIT 0. What is TIME_WAIT, which side is in it here, and why is the PID 0?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q31.** ss -tlnp prints LISTEN 0 5 0.0.0.0:8000 0.0.0.0:* users:(("python3",pid=439,fd=3)). Read the line.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q32.** Test-NetConnection example.com -Port 23 prints PingSucceeded : True and TcpTestSucceeded : False after about a minute. What do you conclude?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q33.** Real curl timing: dns=0.007258s connect=0.036262s tls=0.086646s first_byte=0.133408s total=0.133540s. How long did each stage take, and which stage was the biggest?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#slow)</sub>

**Q34.** Linux ping -c 3 8.8.8.8 prints PING 8.8.8.8 (8.8.8.8) 56(84) bytes of data. Where do 56 and 84 come from?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

## D. Troubleshooting scenarios

Interviewers like "what would you check?". Name the command, then what each result means.

**Q35.** ping to a web server fails, but the website opens in the browser. Why? What should you test instead?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q18 follow-up: "Why might ping fail and HTTPS still work?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q36.** You can ping your gateway but not 8.8.8.8. What failed, and what is your next command?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q20 follow-up: "You can ping the gateway but not 8.8.8.8. What failed?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#playbook)</sub>

**Q37.** curl shows the time to first byte is 2 seconds, but the download after it is fast. Where do you look?  
<sub>✅ Seen in a prep list · Source: underratedcoder (Q28 follow-up: "TTFB is two seconds and download is fast. Where do you look?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#slow)</sub>

**Q38.** Only one website fails to open; every other site works. Which commands do you run, in which order?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#playbook)</sub>

**Q39.** Your API works when you curl it on the server itself (curl http://localhost:3000), but not from your laptop. On the server, ss -tlnp shows LISTEN … 127.0.0.1:3000. What is wrong?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#example)</sub>

**Q40.** nc to port 8080 on a server says "Connection refused" immediately, while port 9090 says "timed out" after several seconds. What does each tell you?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q41.** How would you check from a script whether a list of websites is up or down?  
<sub>✅ Seen in a prep list · Source: Final Round AI (Q22: "Write a Bash script that checks the status of a list of websites and reports if they are up or down."; answer uses curl -s --head) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

## E. Differences and interviewer follow-ups

Short, precise answers.

**Q42.** ifconfig vs ip: why do modern Linux guides use ip a instead of ifconfig?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

**Q43.** nslookup vs dig?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

**Q44.** netstat vs ss?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

**Q45.** tracert vs pathping?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

**Q46.** ping vs Test-NetConnection -Port (or nc, telnet)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

**Q47.** curl vs wget?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

## F. MCQs and GATE / Govt practice

Placement tests and bank IT-officer practice sets use this pattern.

**Q48.** Which protocol does ping use?  
<sub>✅ Seen in a prep list · Source: affairscloud, Computer Networking Questions set 3 (Q2: "Which protocol does Ping use?"), IBPS SO IT / bank IT-officer practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#gate)</sub>

- (a) UDP
- (b) ICMP
- (c) TCP/IP
- (d) None

**Q49.** What command line utility can be used to resolve an IP address from a host name?  
<sub>✅ Seen in a prep list · Source: Professor Messer A+ pop quiz ("What command line utility can be used to resolve an IP address from a host name?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

- (a) IPCONFIG
- (b) TRACERT
- (c) NETSTAT
- (d) NSLOOKUP

**Q50.** What is the purpose of the -n option in the Linux traceroute command?  
<sub>✅ Seen in a prep list · Source: Adda247 question bank ("What is the purpose of the -n option in the Linux traceroute command?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

- (a) Show numeric IP addresses without resolving host names
- (b) Trace routes to the local network only
- (c) Resolve host names to domain names
- (d) Set the maximum number of hops

**Q51.** Which statement describes how traceroute uses ICMP and RTT?  
<sub>✅ Seen in a prep list · Source: Adda247 question bank ("Which of the following statements accurately describes how traceroute uses ICMP and RTT?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#gate)</sub>

- (a) TCP packets with increasing TTL; RTT between TCP acknowledgements
- (b) Probes with increasing TTL; RTT measured from the ICMP Time Exceeded reply from each hop
- (c) Echo requests with a fixed TTL; RTT from echo replies of the destination only
- (d) None of these

**Q52.** On Windows, netstat -r shows the same information as which command?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#arproute)</sub>

- (a) arp -a
- (b) route print
- (c) ipconfig /all
- (d) tracert

**Q53.** By default, how many echo requests does Windows ping send?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

- (a) 1
- (b) 3
- (c) 4
- (d) Until Ctrl+C

**Q54.** In netstat -ano, what does the -o option add?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

- (a) Only open ports
- (b) The process ID (PID) of each connection
- (c) The owner's user name
- (d) Output to a file

**Q55.** pathping finds 10 hops and uses its defaults (100 queries per hop, 250 ms between pings). About how long does "Computing statistics" take?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#gate)</sub>

- (a) 25 seconds
- (b) 100 seconds
- (c) 250 seconds
- (d) 1000 seconds

**Q56.** Which default TCP port does telnet host connect to when no port is given?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

- (a) 22
- (b) 23
- (c) 25
- (d) 80

## G. True or False: common misconceptions

These catch the most common mistakes.

**Q57.** ifconfig is the command to see your IP address in the Windows command prompt.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

- True / False

**Q58.** If a server does not reply to ping, it must be down.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

- True / False

**Q59.** ipconfig /flushdns clears the cache of your DNS server.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ipconfig)</sub>

- True / False

**Q60.** "Server: UnKnown" at the top of nslookup output means DNS is not working.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#dns)</sub>

- True / False

**Q61.** curl -I fetches only the HTTP headers of a URL, not the body.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

- True / False

**Q62.** ss is the modern Linux replacement for netstat.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#netstat)</sub>

- True / False

**Q63.** TcpTestSucceeded : True proves that the website returns correct pages.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#porttest)</sub>

- True / False

**Q64.** pathping gives its results faster than tracert.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/42-network-commands/#ping)</sub>

- True / False
