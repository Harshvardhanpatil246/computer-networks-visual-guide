/* Roadmap data. Set `path` when a lesson is published. */
const PRIORITY = {
  must: ['must', '🔴 Must learn'],
  imp: ['imp', '🟡 Important'],
  aware: ['aware', '🟢 Awareness'],
  gate: ['gate', '🎯 GATE / Govt'],
};
const MODULES = [
  { title: 'Module 1: Foundations', lessons: [
    [1, 'Introduction to Computer Networks', 'must', 'lessons/01-introduction-to-computer-networks/'],
    [2, 'Types of Networks (PAN, LAN, MAN, WAN)', 'must', 'lessons/02-types-of-networks/'],
    [3, 'Network Architecture (Client-Server vs P2P)', 'must', 'lessons/03-network-architecture/'],
    [4, 'Network Topologies', 'imp', 'lessons/04-network-topologies/'],
    [5, 'Network Protocols', 'must', 'lessons/05-network-protocols/'],
    [6, 'OSI Model', 'must', 'lessons/06-osi-model/'],
    [7, 'TCP/IP Model', 'must', 'lessons/07-tcp-ip-model/'],
    [8, 'Encapsulation & Decapsulation', 'imp', 'lessons/08-encapsulation-decapsulation/'],
  ]},
  { title: 'Module 2: Addressing', lessons: [
    [9, 'IP Address basics + IPv4', 'must', 'lessons/09-ip-address-ipv4/'],
    [10, 'IPv4 Classes, Public vs Private IP', 'must', 'lessons/10-ipv4-classes-public-private/'],
    [11, 'Subnetting, Subnet Mask, CIDR', 'imp', 'lessons/11-subnetting-cidr/'],
    [12, 'IPv6 and IPv4 vs IPv6', 'must', 'lessons/12-ipv6/'],
    [13, 'MAC Address and ARP', 'must', 'lessons/13-mac-address-arp/'],
    [14, 'NAT', 'imp', 'lessons/14-nat/'],
    [15, 'Ports and Sockets', 'must', 'lessons/15-ports-sockets/'],
  ]},
  { title: 'Module 3: Devices, Physical & Data Link', lessons: [
    [16, 'Networking Devices (Hub, Switch, Router…)', 'must', 'lessons/16-networking-devices/'],
    [17, 'Transmission Media', 'aware', 'lessons/17-transmission-media/'],
    [18, 'Circuit vs Packet Switching', 'imp', 'lessons/18-circuit-packet-switching/'],
    [19, 'Framing & Error Detection (Parity, CRC)', 'gate', 'lessons/19-framing-error-detection/'],
    [20, 'Flow Control: Stop-and-Wait, Sliding Window', 'gate', 'lessons/20-flow-control-sliding-window/'],
    [21, 'Ethernet, Wi-Fi, CSMA/CD vs CSMA/CA', 'gate', 'lessons/21-ethernet-wifi-csma/'],
  ]},
  { title: 'Module 4: Network Layer (Routing)', lessons: [
    [22, 'Routing basics, Static vs Dynamic', 'imp', 'lessons/22-routing-basics/'],
    [23, 'RIP, OSPF, BGP (overview)', 'gate', 'lessons/23-rip-ospf-bgp/'],
    [24, 'ICMP, ping, traceroute', 'imp', 'lessons/24-icmp-ping-traceroute/'],
  ]},
  { title: 'Module 5: Transport Layer', lessons: [
    [25, 'Role of the Transport Layer', 'must', 'lessons/25-transport-layer/'],
    [26, 'TCP & 3-way Handshake', 'must', 'lessons/26-tcp-handshake/'],
    [27, 'UDP and TCP vs UDP', 'must', 'lessons/27-udp-tcp-vs-udp/'],
    [28, 'Flow Control vs Congestion Control', 'imp', 'lessons/28-flow-vs-congestion-control/'],
  ]},
  { title: 'Module 6: Application Layer & Web', lessons: [
    [29, 'DNS', 'must', 'lessons/29-dns/'],
    [30, 'DHCP', 'must', 'lessons/30-dhcp/'],
    [31, 'HTTP: Methods, Status Codes, Headers', 'must', 'lessons/31-http/'],
    [32, 'HTTPS, SSL/TLS', 'must', 'lessons/32-https-tls/'],
    [33, 'Cookies, Sessions, Tokens', 'imp', 'lessons/33-cookies-sessions-tokens/'],
    [34, 'FTP, SMTP, POP3, IMAP, SSH', 'imp', 'lessons/34-ftp-smtp-ssh/'],
    [35, 'APIs, REST, WebSockets', 'must', 'lessons/35-apis-rest-websockets/'],
    [36, 'What happens when you type a URL', 'must', 'lessons/36-type-a-url/'],
  ]},
  { title: 'Module 7: Security', lessons: [
    [37, 'Encryption & Hashing basics', 'imp', 'lessons/37-encryption-hashing/'],
    [38, 'Firewall, VPN, Proxy', 'must', 'lessons/38-firewall-vpn-proxy/'],
    [39, 'Common Attacks (DoS, MITM, Phishing…)', 'imp', 'lessons/39-network-attacks/'],
  ]},
  { title: 'Module 8: Performance & Practical', lessons: [
    [40, 'Bandwidth, Latency, Throughput, Jitter', 'imp', 'lessons/40-bandwidth-latency/'],
    [41, 'Load Balancer, CDN, Caching', 'imp', 'lessons/41-load-balancer-cdn-caching/'],
    [42, 'Commands: ping, ipconfig, nslookup, tracert', 'imp', 'lessons/42-network-commands/'],
    [43, 'Final Revision: Top CN Interview Q&A', 'must', 'lessons/43-final-revision/'],
  ]},
];

function renderRoadmap(root) {
  let ready = 0, total = 0;
  root.innerHTML = MODULES.map(m => `
    <div class="module"><h2>${m.title}</h2><div class="grid">
      ${m.lessons.map(([n, t, p, path]) => {
        total++; if (path) ready++;
        const [cls, label] = PRIORITY[p];
        return `<a class="card ${path ? '' : 'locked'}" ${path ? `href="${path}"` : ''}>
          <div class="num">LESSON ${String(n).padStart(2, '0')}</div>
          <h3>${t}</h3>
          <div class="meta"><span class="pill ${cls}">${label}</span>
          <span class="status ${path ? 'ready' : ''}">${path ? '▶ Interactive lesson ready' : 'Coming soon'}</span></div>
        </a>`;
      }).join('')}
    </div></div>`).join('');
  const c = document.getElementById('count');
  if (c) c.textContent = `${ready} of ${total} lessons published`;
}
