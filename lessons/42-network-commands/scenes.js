/* Lesson 42: Practical network commands: animated scenes
 * Terminal lines are REAL output from a Windows 11 PC and from Ubuntu 26.04 in WSL2 on the same PC (Dec 2026),
 * except where a line says "replaced" (MAC addresses, public IPv6 addresses) or "example".
 * 192.168.76.x is the PC's private network behind a phone hotspot (gateway 192.168.76.135).
 * example.com and 8.8.8.8 are public servers. Router icon 📡 as in Lessons 16, 22 and 24.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
const RED = '#fb923c', BLUE = '#38bdf8', GREEN = '#4ade80', PURPLE = '#a78bfa';

/* Terminal: a dark box plus left-aligned monospace lines (plain tags) */
function terminal(s, id, x, y, w, h) { s.bar(id, x, y, w, h, '', '#0b1220'); }
function term(s, id, x, y, text = '') {
  s.tag(id, x, y, text, 'plain');
  const t = s.items[id].g.querySelector('text');
  t.style.textAnchor = 'start'; t.style.whiteSpace = 'pre';
  t.style.fontFamily = 'Consolas, "Courier New", monospace'; t.style.fill = '#a7f3d0'; t.style.fontSize = '13px';
}
function line(s, id, text) { s.setText(id, text); s.show(id); }
/* Highlight one terminal line in yellow (or back to green) */
function mark(s, id, on) { s.items[id].g.querySelector('text').style.fill = on ? '#fde68a' : '#a7f3d0'; }
function clear(s, ids) { ids.forEach(n => { mark(s, n, false); s.hide(n); }); }
function linkHl(s, ids, on = true) { ids.forEach(l => s.hl(l, on)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'toolbox',
  title: 'Which command tests which part of the path?',
  build(s) {
    s.node('pc', 80, 85, '💻', 'Your PC', SM);
    s.node('gw', 245, 85, '📡', 'Gateway\n(home router)', SM);
    s.node('net', 420, 85, '☁️', 'Routers on\nthe internet', SM);
    s.node('dns', 590, 85, '📖', 'DNS server', SM);
    s.node('sv', 735, 85, '🗄️', 'Web server\nport 443', SM);
    s.link('l1', 'pc', 'gw'); s.link('l2', 'gw', 'net'); s.link('l3', 'net', 'dns', { dashed: true }); s.link('l4', 'dns', 'sv', { dashed: true });
    s.packet('pk', 'test', BLUE);
    const R = [
      ['1. Your PC\'s own settings', 'ipconfig  ·  ip a  ·  hostname  ·  getmac'],
      ['2. The local link', 'ping <gateway>  ·  arp -a  ·  ip neigh'],
      ['3. Routers to the internet', 'ping 8.8.8.8  ·  tracert / traceroute  ·  pathping  ·  route print'],
      ['4. Names (DNS)', 'nslookup  ·  dig  ·  Resolve-DnsName'],
      ['5. The server\'s port', 'Test-NetConnection -Port  ·  nc -zv  ·  telnet host port'],
      ['6. The app itself', 'curl -I  ·  curl -v  ·  wget  ·  browser DevTools'],
    ];
    R.forEach(([p, c], i) => { s.tag('p' + i, 150, 175 + 37 * i, p, 'plain'); s.tag('c' + i, 510, 175 + 37 * i, c, 'note'); });
    s.tag('rule', 400, 398, 'On the server: netstat / ss show which ports are really listening', 'good');
  },
  steps: [
    { text: 'When a network problem happens, do not guess. Every command on this page tests <b>one part</b> of the path from your PC to a website. Let us map them, from near to far.',
      run(s) { showAll(s, ['pc', 'gw', 'net', 'dns', 'sv', 'l1', 'l2', 'l3', 'l4']); } },
    { text: 'First, your own PC. <b>ipconfig</b> on Windows, or <b>ip a</b> on Linux, shows your IP address, subnet mask, gateway and DNS servers. <b>hostname</b> and <b>getmac</b> show the computer\'s name and MAC address.',
      run(s) { s.hl('pc'); showAll(s, ['p0', 'c0']); } },
    { text: 'Next, the local link. Ping the gateway to test your Wi-Fi or cable. The ARP table shows which MAC address your PC learned for each local IP, as in Lesson 13.',
      async run(s, a) { s.hl('pc', false); showAll(s, ['p1', 'c1']); s.hl('l1'); s.hl('gw');
        s.at('pk', 'pc'); s.show('pk'); await s.move('pk', ['pc', 'gw', 'pc'], 1400, a); s.hide('pk'); } },
    { text: 'Then the routers beyond the gateway. Ping a public IP like 8.8.8.8. Trace route lists every router on the way, as in Lesson 24, and <b>pathping</b> adds the loss at each hop. <b>route print</b> shows your own routing table.',
      async run(s, a) { s.hl('gw', false); showAll(s, ['p2', 'c2']); linkHl(s, ['l1', 'l2']); s.hl('net');
        s.at('pk', 'pc'); s.show('pk'); await s.move('pk', ['pc', 'gw', 'net', 'gw', 'pc'], 2000, a); s.hide('pk'); } },
    { text: 'Names need DNS. <b>nslookup</b>, or <b>dig</b> on Linux, asks a DNS server directly for the IP address of a name. If an IP works but the name does not, this is where you look.',
      async run(s, a) { s.hl('net', false); showAll(s, ['p3', 'c3']); s.hl('l3'); s.hl('dns');
        s.at('pk', 'pc'); s.show('pk'); await s.move('pk', ['pc', 'gw', 'net', 'dns'], 1600, a); s.hide('pk'); } },
    { text: 'A server can be up and still refuse your app. Ping does not use ports, so test the <b>port</b> itself. Use Test Net Connection on Windows, <b>nc</b> on Linux, or telnet.',
      async run(s, a) { s.hl('dns', false); showAll(s, ['p4', 'c4']); s.hl('l4'); s.hl('sv');
        s.at('pk', 'pc'); s.show('pk'); await s.move('pk', ['pc', 'gw', 'net', 'dns', 'sv'], 1800, a); s.hide('pk'); } },
    { text: 'Last, the app. <b>curl</b> sends a real web request and shows the response, and verbose mode shows every stage. On the server side, netstat or <b>ss</b> show which ports are really listening.',
      run(s) { showAll(s, ['p5', 'c5', 'rule']); s.hl('pc'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ipconfig',
  title: 'ipconfig (Windows) and ip a (Linux): read your own IP settings',
  build(s) {
    terminal(s, 'tm', 400, 140, 760, 250);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10'].forEach((id, i) => term(s, id, 35, 32 + 21 * i));
    s.tag('t1', 400, 300, 'IPv4 Address = this PC on this network (private, Lessons 9 and 10)', 'note');
    s.tag('t2', 400, 335, 'Subnet Mask = which addresses are local (Lesson 11)', 'note');
    s.tag('t3', 400, 370, 'Default Gateway = the router for every other network (Lesson 22)', 'note');
    s.tag('t4', 400, 300, '/all adds: MAC address, DHCP server and lease, DNS servers', 'good');
    s.tag('t5', 400, 340, 'DHCP Enabled: Yes + a DHCP Server → the address came from DHCP (Lesson 30)', 'plain');
    s.tag('t6', 400, 300, '/release and /renew change your address: your connection drops for a moment', 'bad');
    s.tag('t7', 400, 340, 'On this PC, /flushdns and /displaydns needed an Administrator terminal', 'plain');
    s.tag('t8', 400, 300, 'Linux: ip a = addresses, MAC, state  ·  ip route = default gateway', 'good');
    s.tag('t9', 400, 340, 'ifconfig is the older tool. This Ubuntu did not even have it installed.', 'plain');
    s.tag('t10', 400, 380, 'MAC address and the PC\'s public IPv6 address are replaced in this lesson', 'plain');
  },
  steps: [
    { text: 'The first command in any network check is <b>ipconfig</b>. It shows the IP settings of every network adapter. Here is the real output for the Wi-Fi adapter of the PC used for this lesson.',
      run(s) { s.show('tm'); line(s, 'L0', 'C:\\> ipconfig'); line(s, 'L1', 'Wireless LAN adapter Wi-Fi:');
        line(s, 'L2', '   IPv4 Address. . . . . . . . . . . : 192.168.76.41'); line(s, 'L3', '   Subnet Mask . . . . . . . . . . . : 255.255.255.0');
        line(s, 'L4', '   Default Gateway . . . . . . . . . : 192.168.76.135'); } },
    { text: 'Read three lines. The <b>IPv4 address</b> is this PC on its network. The <b>subnet mask</b> says which addresses are local. The <b>default gateway</b> is the router that carries everything else.',
      run(s) { mark(s, 'L2', true); mark(s, 'L3', true); mark(s, 'L4', true); showAll(s, ['t1', 't2', 't3']); } },
    { text: 'Add slash all for the full details: the adapter\'s <b>MAC address</b>, whether the address came from <b>DHCP</b>, which DHCP server gave it, when the lease ends, and which <b>DNS servers</b> the PC uses.',
      run(s) { mark(s, 'L2', false); mark(s, 'L3', false); mark(s, 'L4', false); hideAll(s, ['t1', 't2', 't3']); line(s, 'L0', 'C:\\> ipconfig /all');
        line(s, 'L2', '   Physical Address. . . . . . . . . : AA-BB-CC-DD-EE-FF   (MAC, replaced)'); line(s, 'L3', '   DHCP Enabled. . . . . . . . . . . : Yes');
        line(s, 'L4', '   IPv4 Address. . . . . . . . . . . : 192.168.76.41(Preferred)'); line(s, 'L5', '   Lease Expires . . . . . . . . . . : 29 December 2026 12:13:05');
        line(s, 'L6', '   Default Gateway . . . . . . . . . : 192.168.76.135'); line(s, 'L7', '   DHCP Server . . . . . . . . . . . : 192.168.76.135');
        line(s, 'L8', '   DNS Servers . . . . . . . . . . . : 192.168.76.135'); [2, 3, 7, 8].forEach(i => mark(s, 'L' + i, true)); showAll(s, ['t4', 't5']); } },
    { text: 'ipconfig can also fix things. Release gives the address back to DHCP, and renew asks for a new one. Flush DNS empties the PC\'s saved DNS answers, so the next lookup asks the server again.',
      run(s) { hideAll(s, ['t4', 't5']); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10']);
        line(s, 'L0', 'C:\\> ipconfig /release      ← give the DHCP address back');
        line(s, 'L1', 'C:\\> ipconfig /renew        ← ask DHCP for an address again');
        line(s, 'L2', 'C:\\> ipconfig /displaydns   ← show the DNS cache');
        line(s, 'L3', 'C:\\> ipconfig /flushdns     ← empty the DNS cache');
        line(s, 'L5', 'C:\\> ipconfig /flushdns     (real run, normal window, on this PC)');
        line(s, 'L6', 'The requested operation requires elevation.'); mark(s, 'L6', true); showAll(s, ['t6', 't7']); } },
    { text: 'On Linux, the modern command is <b>ip a</b>, short for ip address. It shows each interface, its state, its MAC address after link ether, and its address with the prefix length. ip route shows the default gateway.',
      run(s) { hideAll(s, ['t6', 't7']); clear(s, ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10']);
        line(s, 'L0', '$ ip a                                   (Ubuntu 26.04 in WSL, trimmed)');
        line(s, 'L1', '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1410 qdisc mq state UP group default qlen 1000');
        line(s, 'L2', '    link/ether aa:bb:cc:dd:ee:02 brd ff:ff:ff:ff:ff:ff        (MAC, replaced)');
        line(s, 'L3', '    inet 172.17.103.117/20 brd 172.17.111.255 scope global eth0');
        line(s, 'L5', '$ ip route'); line(s, 'L6', 'default via 172.17.96.1 dev eth0 proto kernel');
        line(s, 'L7', '172.17.96.0/20 dev eth0 proto kernel scope link src 172.17.103.117');
        mark(s, 'L3', true); mark(s, 'L6', true); showAll(s, ['t8']); } },
    { text: 'The older Linux and Mac command is <b>ifconfig</b>. Red Hat calls it deprecated, and this Ubuntu did not even have it installed. So for interviews: ipconfig on Windows, ifconfig or ip a on Linux.',
      run(s) { line(s, 'L9', '$ ifconfig'); line(s, 'L10', 'ifconfig: command not found'); mark(s, 'L10', true); showAll(s, ['t9', 't10']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dns',
  title: 'nslookup and dig: ask a DNS server directly',
  build(s) {
    s.node('pc', 90, 85, '💻', 'Your PC', SM);
    s.node('d1', 400, 85, '📡', 'Default DNS server\n192.168.76.135', SM);
    s.node('d2', 700, 85, '📖', 'Google DNS\n8.8.8.8', SM);
    s.link('l1', 'pc', 'd1'); s.link('l2', [90, 50], [400, 22], { dashed: true }); s.link('l3', [400, 22], [700, 50], { dashed: true });
    s.packet('q', 'example.com ?', BLUE);
    s.packet('r', '104.20.23.154 …', GREEN);
    terminal(s, 'tm', 400, 300, 760, 200);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'].forEach((id, i) => term(s, id, 35, 216 + 22 * i));
    s.tag('n1', 400, 180, 'Server / Address = the DNS server that answered', 'note');
    s.tag('n2', 400, 180, '"UnKnown" = that server has no name record of its own (harmless)', 'note');
    s.tag('n3', 400, 180, 'Non-existent domain = the name does not exist in DNS', 'bad');
    s.tag('n4', 400, 180, 'Linux: dig example.com  ·  dig +short  ·  dig @8.8.8.8 example.com', 'good');
  },
  steps: [
    { text: '<b>nslookup</b> is the DNS question tool. It sends one question to a DNS server: what is the IP address of this name? By default it asks the DNS server from ipconfig.',
      async run(s, a) { showAll(s, ['pc', 'd1', 'd2', 'l1', 'tm']); line(s, 'L0', 'C:\\> nslookup example.com'); s.hl('l1');
        s.at('q', 'pc'); s.show('q'); await s.move('q', ['pc', 'd1'], 1300, a); s.hide('q');
        s.at('r', 'd1'); s.show('r'); await s.move('r', ['d1', 'pc'], 1300, a); s.hide('r'); } },
    { text: 'The first two lines name the DNS server that answered. Then come the <b>addresses</b> for the name. Non authoritative means the answer came from a resolver, not from the domain\'s own DNS server. Lesson 29 explains why.',
      run(s) { s.hide('q'); s.hide('r'); line(s, 'L1', 'Server:  UnKnown'); line(s, 'L2', 'Address:  192.168.76.135'); line(s, 'L3', 'Non-authoritative answer:');
        line(s, 'L4', 'Name:    example.com'); line(s, 'L5', 'Addresses:  2606:4700:90d5:72db:f2c5:56d:ef6b:ff98'); line(s, 'L6', '          104.20.23.154');
        line(s, 'L7', '          172.66.147.243'); mark(s, 'L5', true); mark(s, 'L6', true); mark(s, 'L7', true); s.show('n1'); } },
    { text: 'Why does it say <b>UnKnown</b>? nslookup also tries to find the DNS server\'s own name. This phone hotspot has no name record, so it shows unknown. It is harmless: the answer below is still correct.',
      run(s) { ['L5', 'L6', 'L7'].forEach(n => mark(s, n, false)); mark(s, 'L1', true); s.hide('n1'); s.show('n2'); } },
    { text: 'You can choose the server. Put a second address after the name, here 8.8.8.8. This server has a name record, so the first line says dns dot google. Comparing two servers shows if one of them is the problem.',
      async run(s, a) { s.hide('n2'); mark(s, 'L1', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7']); s.hl('l1', false);
        showAll(s, ['l2', 'l3']); linkHl(s, ['l2', 'l3']); line(s, 'L0', 'C:\\> nslookup example.com 8.8.8.8');
        s.at('q', 'pc'); s.show('q'); await s.move('q', ['pc', [90, 50], [400, 22], [700, 50], 'd2'], 1700, a); s.hide('q');
        s.at('r', 'd2'); s.show('r'); await s.move('r', ['d2', [700, 50], [400, 22], [90, 50], 'pc'], 1700, a); s.hide('r');
        line(s, 'L1', 'Server:  dns.google'); line(s, 'L2', 'Address:  8.8.8.8'); line(s, 'L3', 'Name:    example.com'); line(s, 'L4', 'Addresses:  … 172.66.147.243'); line(s, 'L5', '          104.20.23.154'); mark(s, 'L1', true); } },
    { text: 'Ask for other record types too. Type MX asks which mail servers handle a domain\'s email. And if the name does not exist, nslookup says <b>non-existent domain</b>.',
      run(s) { linkHl(s, ['l2', 'l3'], false); mark(s, 'L1', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7']);
        line(s, 'L0', 'C:\\> nslookup -type=MX gmail.com'); line(s, 'L1', 'gmail.com   MX preference = 10, mail exchanger = alt1.gmail-smtp-in.l.google.com');
        line(s, 'L2', 'gmail.com   MX preference = 20, mail exchanger = alt2.gmail-smtp-in.l.google.com'); line(s, 'L3', '…  3 more lines (preferences 30, 5 and 40)');
        line(s, 'L5', 'C:\\> nslookup no-such-host-xyz.invalid'); line(s, 'L6', '*** UnKnown can\'t find no-such-host-xyz.invalid: Non-existent domain');
        mark(s, 'L6', true); s.show('n3'); } },
    { text: 'On Linux and Mac, engineers usually use <b>dig</b>. dig plus short prints only the addresses, and an at sign chooses the server. In PowerShell, <b>Resolve-DnsName</b> does the same job.',
      run(s) { s.hide('n3'); mark(s, 'L6', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7']); s.show('n4');
        line(s, 'L0', 'PS> Resolve-DnsName example.com -Type A');
        line(s, 'L1', 'Name                                           Type   TTL   Section    IPAddress');
        line(s, 'L2', 'example.com                                    A      221   Answer     104.20.23.154');
        line(s, 'L3', 'example.com                                    A      221   Answer     172.66.147.243');
        line(s, 'L5', '$ dig example.com +short        ← addresses only (Linux / macOS)');
        line(s, 'L6', '$ dig @8.8.8.8 example.com MX   ← choose the server and the record type');
        line(s, 'L7', '$ dig -x 8.8.8.8                ← reverse lookup: IP → name'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'netstat',
  title: 'netstat -ano and ss: which ports are open, and who owns them?',
  build(s) {
    s.area('lap', 400, 95, 760, 150, '💻 This PC', '');
    s.node('srv', 105, 105, '🟩', 'node.exe\nPID 26060', { w: 70, h: 50, iconSize: 24 });
    s.bar('door', 290, 105, 150, 44, '🚪 port 3000', '#1d4ed8');
    s.node('cli', 520, 105, '🔌', 'client socket\nport 64174', { w: 70, h: 50, iconSize: 24 });
    s.node('curl', 700, 105, '🌀', 'curl\n(finished)', { w: 70, h: 50, iconSize: 24 });
    s.link('k0', 'srv', [215, 105]); s.link('k1', [365, 105], 'cli');
    s.packet('syn', 'connect', BLUE);
    s.tag('st', 290, 52, 'LISTENING', 'good');
    terminal(s, 'tm', 400, 300, 760, 196);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'].forEach((id, i) => term(s, id, 35, 216 + 22 * i));
  },
  steps: [
    { text: '<b>netstat</b> lists the network connections and listening ports of your PC. Dash a means all, dash n means numbers instead of names, and dash o adds the <b>process ID</b> of the program. Here a test web server runs on port 3000.',
      run(s) { showAll(s, ['lap', 'srv', 'door', 'k0', 'tm']); line(s, 'L0', 'C:\\> netstat -ano | findstr :3000');
        line(s, 'L1', '  Proto  Local Address          Foreign Address        State           PID'); } },
    { text: 'The first line says <b>LISTENING</b>. A program is waiting for connections on port 3000. Local address 0.0.0.0 means every address of this PC. The foreign address is empty, because nobody is connected yet.',
      run(s) { s.show('st'); line(s, 'L2', '  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       26060'); mark(s, 'L2', true); } },
    { text: 'Now a client connects. Each live connection shows as <b>ESTABLISHED</b>, with a local address and port on one side and the foreign address and port on the other. The client was on this same PC, so both ends appear.',
      async run(s, a) { mark(s, 'L2', false); showAll(s, ['cli', 'k1']); s.hl('k1'); s.at('syn', 'cli'); s.show('syn'); await s.move('syn', ['cli', [365, 105]], 1100, a); s.hide('syn');
        line(s, 'L3', '  TCP    127.0.0.1:3000         127.0.0.1:64174        ESTABLISHED     26060');
        line(s, 'L4', '  TCP    127.0.0.1:64174        127.0.0.1:3000         ESTABLISHED     26060'); mark(s, 'L3', true); mark(s, 'L4', true); } },
    { text: 'curl made two quick requests and closed them. Those connections now wait in <b>TIME WAIT</b> for a short time, as in Lesson 26. The side that closed first does the waiting. No program owns them, so the process ID is zero.',
      run(s) { mark(s, 'L3', false); mark(s, 'L4', false); s.show('curl');
        line(s, 'L5', '  TCP    127.0.0.1:64177        127.0.0.1:3000         TIME_WAIT       0');
        line(s, 'L6', '  TCP    127.0.0.1:64179        127.0.0.1:3000         TIME_WAIT       0'); mark(s, 'L5', true); mark(s, 'L6', true); } },
    { text: 'The last column is the key to <b>port already in use</b> errors. Look up the process ID with tasklist, and you know the program. Here it is node dot exe. Stop it with taskkill, as in Lesson 15.',
      run(s) { mark(s, 'L5', false); mark(s, 'L6', false); s.hl('srv'); ['L3', 'L4', 'L5', 'L6'].forEach(n => s.hide(n));
        line(s, 'L3', 'C:\\> tasklist /FI "PID eq 26060"'); line(s, 'L4', 'Image Name                     PID Session Name        Session#    Mem Usage');
        line(s, 'L5', 'node.exe                     26060 Console                    1     61,280 K'); mark(s, 'L5', true); mark(s, 'L2', true); } },
    { text: 'On Linux, the modern tool is <b>ss</b>. The netstat manual itself says ss replaces it. The options t, l, n and p mean TCP, listening only, numbers, and the process. Add u for UDP as well.',
      run(s) { s.hl('srv', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7']);
        line(s, 'L0', '$ ss -tlnp | grep :8000                  (Ubuntu 26.04 in WSL, a python3 test server)');
        line(s, 'L1', 'LISTEN 0      5             0.0.0.0:8000       0.0.0.0:*    users:(("python3",pid=439,fd=3))');
        line(s, 'L3', '$ ss -tulpn        ← TCP + UDP, listening, numeric, with process (Tecmint\'s open-ports command)');
        line(s, 'L4', '$ lsof -i :3000    ← Linux / macOS: who uses port 3000');
        line(s, 'L5', 'PS> Get-NetTCPConnection -LocalPort 3000   ← PowerShell: OwningProcess = PID'); mark(s, 'L1', true); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'porttest',
  title: 'Ping works, the app fails: test the port, then the app',
  build(s) {
    s.node('pc', 80, 90, '💻', 'Your PC', SM);
    s.node('net', 300, 90, '☁️', 'Internet', SM);
    s.node('sv', 540, 90, '🗄️', 'example.com', SM);
    s.bar('p443', 715, 55, 130, 36, 'port 443 ✔', '#15803d');
    s.bar('p23', 715, 125, 130, 36, 'port 23 ✖', '#b91c1c');
    s.link('l1', 'pc', 'net'); s.link('l2', 'net', 'sv'); s.link('l3', 'sv', [650, 55]); s.link('l4', 'sv', [650, 125], { dashed: true });
    s.packet('ic', 'ICMP echo', BLUE);
    s.packet('tc', 'TCP connect', PURPLE);
    s.packet('ok', 'accepted', GREEN);
    s.packet('ht', 'GET /', PURPLE);
    s.packet('pg', '200 OK', GREEN);
    s.tag('x', 600, 165, 'no answer', 'bad');
    terminal(s, 'tm', 400, 300, 760, 196);
    ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'].forEach((id, i) => term(s, id, 35, 216 + 22 * i));
  },
  steps: [
    { text: 'Ping only proves that the host answers ICMP. Apps use <b>ports</b>. So when an app fails, test its port. In PowerShell, Test Net Connection with dash port tries a real TCP connection.',
      async run(s, a) { showAll(s, ['pc', 'net', 'sv', 'p443', 'l1', 'l2', 'l3', 'tm']); linkHl(s, ['l1', 'l2', 'l3']);
        line(s, 'L0', 'PS> Test-NetConnection example.com -Port 443');
        s.at('tc', 'pc'); s.show('tc'); await s.move('tc', ['pc', 'net', 'sv', [650, 55]], 1800, a); s.hide('tc');
        s.at('ok', [650, 55]); s.show('ok'); await s.move('ok', [[650, 55], 'sv', 'net', 'pc'], 1600, a); s.hide('ok');
        line(s, 'L1', 'RemotePort       : 443'); line(s, 'L2', 'SourceAddress    : 2001:db8::11     (public IPv6, replaced)'); line(s, 'L3', 'TcpTestSucceeded : True'); mark(s, 'L3', true); } },
    { text: 'Now port 23. The same host still answers ping, but the port test fails after a long wait. So the host is up, but nothing answers on that port, or a firewall drops it.',
      async run(s, a) { s.hide('tc'); s.hide('ok'); mark(s, 'L3', false); showAll(s, ['p23', 'l4']); s.hl('l4'); clear(s, ['L1', 'L2', 'L3']);
        line(s, 'L0', 'PS> Test-NetConnection example.com -Port 23');
        s.at('tc', 'pc'); s.show('tc'); await s.move('tc', ['pc', 'net', 'sv', [650, 125]], 1800, a); s.hide('tc'); s.show('x');
        line(s, 'L1', 'WARNING: TCP connect to (104.20.23.154 : 23) failed'); line(s, 'L2', 'PingSucceeded          : True');
        line(s, 'L3', 'TcpTestSucceeded       : False'); mark(s, 'L2', true); mark(s, 'L3', true); } },
    { text: 'On Linux, use <b>nc</b>, also called netcat. Dash z only checks the port without sending data, and dash v prints the result. These are real runs against the same two ports.',
      run(s) { s.hide('tc'); mark(s, 'L2', false); mark(s, 'L3', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5']);
        line(s, 'L0', '$ nc -zv example.com 443'); line(s, 'L1', 'Connection to example.com (104.20.23.154) 443 port [tcp/https] succeeded!');
        line(s, 'L3', '$ nc -zv -w 5 example.com 23'); line(s, 'L4', 'nc: connect to example.com (104.20.23.154) port 23 (tcp) timed out: Operation now in progress');
        mark(s, 'L1', true); mark(s, 'L4', true); } },
    { text: 'The old way is telnet with a host and a port. On Windows the telnet client must be installed first, and it was missing on this PC. Telnet sends plain text, so use it only as a quick port test.',
      run(s) { mark(s, 'L1', false); mark(s, 'L4', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5']);
        line(s, 'L0', 'C:\\> telnet example.com 443        ← connects = port open; fails = closed or blocked');
        line(s, 'L1', '# On this PC telnet was not installed (Windows: add the "Telnet Client" feature first)'); } },
    { text: 'An open port still does not prove the app works. <b>curl</b> sends a real HTTP request. Dash capital I asks for the headers only. Status 200 OK means the web server answered correctly.',
      async run(s, a) { s.hide('x'); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5']);
        line(s, 'L0', 'C:\\> curl -I https://example.com');
        s.at('ht', 'pc'); s.show('ht'); await s.move('ht', ['pc', 'net', 'sv', [650, 55]], 1700, a); s.hide('ht');
        s.at('pg', [650, 55]); s.show('pg'); await s.move('pg', [[650, 55], 'sv', 'net', 'pc'], 1600, a); s.hide('pg');
        line(s, 'L1', 'HTTP/1.1 200 OK'); line(s, 'L2', 'Content-Type: text/html; charset=utf-8'); line(s, 'L3', 'Server: cloudflare'); mark(s, 'L1', true); } },
    { text: 'Dash v, verbose, shows every stage: which IP it tried, the connection, the request with a greater than sign, and the response with a less than sign. So test in three steps: ping for IP, a port test for TCP, and curl for the app.',
      run(s) { s.hide('ht'); s.hide('pg'); mark(s, 'L1', false); clear(s, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7']);
        line(s, 'L0', 'C:\\> curl -v -s -o NUL https://example.com                 (trimmed)');
        line(s, 'L1', '*   Trying 104.20.23.154:443...'); line(s, 'L2', '* Established connection to example.com (104.20.23.154 port 443) from 192.168.76.41 port 64080');
        line(s, 'L3', '> GET / HTTP/1.1'); line(s, 'L4', '> Host: example.com'); line(s, 'L5', '< HTTP/1.1 200 OK'); line(s, 'L6', '< Server: cloudflare');
        line(s, 'L7', '# ping → IP works   ·   port test → TCP works   ·   curl → the app works'); mark(s, 'L7', true); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'slow',
  title: '"The site is slow": split the wait with curl timings',
  build(s) {
    terminal(s, 'tm', 400, 50, 760, 64);
    term(s, 'L0', 35, 36); term(s, 'L1', 35, 62);
    const X = ms => 90 + ms * 4.8;                       // 0 ms at x = 90, 130 ms ≈ x = 714
    s.link('ax', [90, 205], [730, 205]);
    [0, 25, 50, 75, 100, 125].forEach(ms => s.tag('ax' + ms, X(ms), 220, ms + ' ms', 'plain'));
    const B = [['bD', 0, 7.3, '#7c3aed', ''], ['bC', 7.3, 36.3, '#1d4ed8', 'TCP connect 29 ms'], ['bT', 36.3, 86.6, '#0e7490', 'TLS 50 ms'], ['bW', 86.6, 133.4, '#b45309', 'wait for first byte 47 ms']];
    B.forEach(([id, a0, a1, c, lab]) => s.bar(id, (X(a0) + X(a1)) / 2, 170, X(a1) - X(a0), 40, lab, c));
    s.tag('dD', 110, 125, 'DNS 7 ms', 'note');
    s.tag('tot', 640, 125, 'total 134 ms · download < 1 ms', 'good');
    s.tag('m0', 400, 265, 'Each curl number counts from the START, so subtract to get each stage', 'note');
    const M = [['Big DNS part', 'DNS server slow → nslookup, try another DNS server'], ['Big connect part', 'network delay or loss → ping, tracert, pathping'],
      ['Big TLS part', 'TLS handshake to a far server (Lesson 32)'], ['Big wait for first byte', 'the server, app or database is slow → app logs'],
      ['Big download part', 'low bandwidth or a huge response (Lesson 40)']];
    M.forEach(([k, v], i) => { s.tag('k' + i, 135, 262 + 30 * i, k, 'plain'); s.tag('v' + i, 500, 262 + 30 * i, v, 'note'); });
    s.bar('bX', 400, 170, 640, 40, 'example only: wait for first byte 2000 ms (not to scale)', '#b45309');
    s.tag('ex', 400, 125, 'underratedcoder: "TTFB is two seconds and download is fast. Where do you look?"', 'note');
  },
  steps: [
    { text: 'A user says the site is slow. Before guessing, <b>split the wait</b> into stages. curl can print a timer for each stage with dash w. This is a real run against example dot com.',
      run(s) { showAll(s, ['tm', 'ax', 'ax0', 'ax25', 'ax50', 'ax75', 'ax100', 'ax125']);
        line(s, 'L0', 'C:\\> curl -s -o NUL -w "dns=%{time_namelookup} connect=%{time_connect} …" https://example.com'); } },
    { text: 'The output: the DNS lookup finished at 7 milliseconds. The TCP connection was ready at 36. The TLS handshake finished at 87. The first byte of the answer arrived at 133, and everything at 134.',
      async run(s, a) { line(s, 'L1', 'dns=0.007258s connect=0.036262s tls=0.086646s first_byte=0.133408s total=0.133540s code=200');
        for (const [b, t] of [['bD', 'dD'], ['bC', ''], ['bT', ''], ['bW', 'tot']]) { s.show(b); if (t) s.show(t); await s.wait(500, a); } } },
    { text: 'Each number counts from the start. So subtract. The connection took about 29 milliseconds, roughly one round trip. TLS took about 50, and the server took about 47 before sending the first byte.',
      run(s) { showAll(s, ['bD', 'dD', 'bC', 'bT', 'bW', 'tot', 'm0']); } },
    { text: 'The biggest stage tells you where to look. Slow DNS: check the DNS server. Slow connect: network delay or loss, so ping and trace route. Slow first byte: the server or its database.',
      run(s) { s.hide('m0'); [0, 1, 2, 3, 4].forEach(i => { s.show('k' + i); s.show('v' + i); }); s.hl('v3'); } },
    { text: 'An interviewer may ask: the time to first byte is two seconds, but the download is fast. Where do you look? The network delivered the bytes quickly, so look at the <b>server</b>: the app, a lock, or the database.',
      run(s) { s.hl('v3', false); hideAll(s, ['bD', 'dD', 'bC', 'bT', 'bW', 'tot']); [0, 1, 2, 3, 4].forEach(i => { s.hide('k' + i); s.hide('v' + i); });
        hideAll(s, ['ax', 'ax0', 'ax25', 'ax50', 'ax75', 'ax100', 'ax125']); showAll(s, ['bX', 'ex']); s.show('k3'); s.show('v3'); s.hl('v3'); } },
    { text: 'In a browser, the developer tools Network tab shows the same split for every request, as a waterfall. Use curl when you need numbers you can repeat and compare.',
      run(s) { s.hl('v3', false); hideAll(s, ['bX', 'ex']); showAll(s, ['ax', 'ax0', 'ax25', 'ax50', 'ax75', 'ax100', 'ax125', 'bD', 'dD', 'bC', 'bT', 'bW', 'tot']); [0, 1, 2, 3, 4].forEach(i => { s.show('k' + i); s.show('v' + i); }); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'playbook',
  title: 'Playbook: "No internet" → run the commands in order',
  build(s) {
    const C = [['1', 'ipconfig  (or ip a)', 'Do I have a valid IP and a gateway?'], ['2', 'ping <gateway>', 'Does my Wi-Fi / cable work?'], ['3', 'ping 8.8.8.8', 'Does the internet route work?'],
      ['4', 'nslookup google.com', 'Does DNS answer?'], ['5', 'Test-NetConnection host -Port 443  ·  curl -I', 'Does the service answer?']];
    C.forEach(([n, c, q], i) => { s.bar('c' + i, 215, 48 + 62 * i, 370, 34, n + '.  ' + c, '#1e3a8a'); s.tag('q' + i, 215, 76 + 62 * i, q, 'plain'); });
    const F = ['✖ 169.254.x.x / no gateway → DHCP', '✖ no reply → Wi-Fi, cable, router', '✖ fails → router / ISP: tracert',
      '✖ name fails → DNS server problem', '✖ False / error → service, port, firewall'];
    F.forEach((f, i) => s.tag('f' + i, 620, 48 + 62 * i, f, 'bad'));
    for (let i = 0; i < 4; i++) s.link('a' + i, [22, 65 + 62 * i], [22, 93 + 62 * i]);
    s.packet('me', '▶', '#fde68a');
    s.tag('ok', 400, 362, '✔ All pass → the network is fine. Look at the app: logs, DevTools, curl -v', 'good');
    s.tag('rule', 400, 396, 'Near to far · stop at the first failure · change one thing at a time', 'note');
  },
  steps: [
    { text: 'A user says: no internet. Follow a fixed order, from near to far. This is the order Tecmint and computer networking notes give. Step one: run <b>ipconfig</b>. Do you have a real IP address and a default gateway?',
      async run(s, a) { s.show('c0'); s.show('q0'); s.at('me', [428, 20]); s.show('me'); await s.move('me', [[428, 20], [428, 48]], 700, a); s.show('f0'); } },
    { text: 'If the address starts with 169 dot 254, the PC gave itself an address because DHCP did not answer. That is Lessons 10 and 30. If the address looks fine, step two: ping the gateway.',
      async run(s, a) { showAll(s, ['a0', 'c1', 'q1']); await s.move('me', [[428, 48], [428, 110]], 700, a); s.show('f1'); } },
    { text: 'If the gateway does not answer, the problem is local: Wi-Fi, the cable, or the router. If it answers, step three: ping a public IP like 8.8.8.8. Using an IP keeps DNS out of the test.',
      async run(s, a) { showAll(s, ['a1', 'c2', 'q2']); await s.move('me', [[428, 110], [428, 172]], 700, a); s.show('f2'); } },
    { text: 'If the gateway works but 8.8.8.8 fails, the problem is beyond your router. Trace route shows the last hop that answers. If 8.8.8.8 works, step four: test DNS with nslookup.',
      async run(s, a) { showAll(s, ['a2', 'c3', 'q3']); await s.move('me', [[428, 172], [428, 234]], 700, a); s.show('f3'); } },
    { text: 'If the IP works but the name fails, it is a <b>DNS</b> problem. Check the DNS servers in ipconfig slash all, and ask another server, like 8.8.8.8. If DNS works, step five: test the service itself.',
      async run(s, a) { showAll(s, ['a3', 'c4', 'q4']); await s.move('me', [[428, 234], [428, 296]], 700, a); s.show('f4'); } },
    { text: 'Test the port, and send a real request with curl. If that fails, the service is down, the port is wrong, or a firewall blocks it. If everything passes, the network is fine, and the problem is in the app.',
      run(s) { s.at('me', [428, 296]); s.show('ok'); } },
    { text: 'Three rules. Go from near to far. Stop at the first step that fails, because the problem is in the part that step added. And change one thing at a time, so you know what fixed it.',
      run(s) { s.hide('me'); s.show('rule'); } },
  ]
},

];
