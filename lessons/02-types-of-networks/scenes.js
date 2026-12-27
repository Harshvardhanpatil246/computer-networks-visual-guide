/* Lesson 2: Types of Networks: animated scenes */
const SMALL = { w: 64, h: 54, iconSize: 24 };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'sizes',
  title: 'Network sizes: PAN → LAN → MAN → WAN',
  build(s) {
    const cx = 400, cy = 215;
    s.ring('r-wan', cx, cy, 203, 'WAN: country / world', '#f59e0b');
    s.ring('r-man', cx, cy, 153, 'MAN: city', '#a78bfa');
    s.ring('r-lan', cx, cy, 103, 'LAN: building', '#22d3ee');
    s.ring('r-pan', cx, cy, 55, 'PAN', '#f472b6');
    s.node('me', cx, cy + 8, '🧑', '', { w: 50, h: 46, iconSize: 24 });
    s.tag('i-pan', cx, cy + 42, '📱 ⌚ 🎧', 'plain');
    s.tag('i-lan', cx, cy + 82, '🖥️ 🖨️ 📶', 'plain');
    s.tag('i-man', cx, cy + 132, '🏦 🏢 🏫', 'plain');
    s.tag('i-wan', cx, cy + 182, '🌍 🛰️ 🌊', 'plain');
    s.tag('t1', 92, 150, 'P → L → M → W', 'note');
    s.tag('t2', 92, 185, 'smallest → largest', 'plain');
    s.tag('a1', 708, 120, 'Area ⬆', 'note');
    s.tag('a2', 708, 165, 'Cost ⬆', 'note');
    s.tag('a3', 708, 210, 'Delay ⬆', 'note');
    s.tag('a4', 708, 255, 'Speed ⬇ (usually)', 'note');
  },
  steps: [
    { text: '<b>PAN (Personal Area Network):</b> devices around <b>one person</b>. Your phone, smartwatch and earbuds talking over Bluetooth.',
      run(s) { s.show('r-pan'); s.show('me'); s.show('i-pan'); } },
    { text: '<b>LAN (Local Area Network):</b> devices in <b>one building</b>: home Wi-Fi, an office, a college lab.',
      run(s) { s.show('r-lan'); s.show('i-lan'); } },
    { text: '<b>MAN (Metropolitan Area Network):</b> covers a <b>city</b>, usually by connecting many LANs, e.g. all branches of a bank in Pune.',
      run(s) { s.show('r-man'); s.show('i-man'); } },
    { text: '<b>WAN (Wide Area Network):</b> covers a <b>country, continent or the world</b>. The <b>Internet is the largest WAN</b>.',
      run(s) { s.show('r-wan'); s.show('i-wan'); } },
    { text: 'Memory trick: <b>P-L-M-W</b>, smallest to largest. As the area grows, <b>cost and delay go up</b> and speed usually goes down.',
      async run(s, a) { s.show('t1'); s.show('t2'); for (const t of ['a1', 'a2', 'a3', 'a4']) { s.show(t); await s.wait(300, a); } } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pan',
  title: 'PAN: Personal Area Network',
  build(s) {
    s.ring('range', 400, 220, 165, 'PAN range: a few metres', '#f472b6');
    s.node('you', 400, 220, '🧑', 'You', SMALL);
    s.node('phone', 300, 140, '📱', 'Phone', SMALL);
    s.node('watch', 510, 140, '⌚', 'Smartwatch', SMALL);
    s.node('buds', 300, 305, '🎧', 'Earbuds', SMALL);
    s.node('laptop', 515, 305, '💻', 'Laptop', SMALL);
    s.link('l-w', 'phone', 'watch');
    s.link('l-b', 'phone', 'buds');
    s.link('l-l', 'phone', 'laptop');
    s.tag('bt', 405, 120, 'Bluetooth', 'plain');
    s.tag('hs', 470, 245, 'Hotspot', 'plain');
    s.packet('notif', '🔔 msg', '#fbbf24');
    s.packet('song', '🎵 song', '#4ade80');
    s.packet('net', '🌐 data', '#38bdf8');
    s.tag('out', 150, 395, '❌ Out of range: disconnected', 'bad');
  },
  steps: [
    { text: 'A <b>PAN</b> is a tiny network around <b>one person</b>. It covers only a few metres around you.',
      run(s) { s.show('range'); s.show('you'); } },
    { text: 'Your phone sends a WhatsApp notification to your <b>smartwatch</b> over <b>Bluetooth</b>.',
      async run(s, a) { s.show('phone'); s.show('watch'); s.show('l-w'); s.show('bt');
        s.at('notif', 'phone'); s.show('notif'); await s.move('notif', ['phone', 'watch'], 1300, a); s.hide('notif'); } },
    { text: 'Music streams from your phone to your <b>earbuds</b>. Also Bluetooth, also part of your PAN.',
      async run(s, a) { s.show('buds'); s.show('l-b');
        s.at('song', 'phone'); s.show('song'); await s.move('song', ['phone', 'buds'], 1300, a); s.hide('song'); } },
    { text: 'You turn on <b>mobile hotspot</b> to give Internet to your laptop. Phone ↔ laptop is also a PAN.',
      async run(s, a) { s.show('laptop'); s.show('l-l'); s.show('hs');
        s.at('net', 'phone'); s.show('net'); await s.move('net', ['phone', 'laptop'], 1500, a); s.hide('net'); } },
    { text: 'Walk away with the earbuds and they <b>disconnect</b>. A PAN works only at <b>short range</b>; about 10 m is often quoted for Bluetooth, but it varies by device.',
      async run(s, a) { s.hide('l-b'); await s.move('buds', ['buds', [130, 345]], 1500, a); s.show('out'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'lan',
  title: 'LAN: Local Area Network (an office)',
  build(s) {
    s.area('office', 320, 215, 580, 360, 'Office building: one LAN', '');
    s.node('pc1', 110, 120, '🖥️', 'PC 1', SMALL);
    s.node('pc2', 110, 310, '🖥️', 'PC 2', SMALL);
    s.node('printer', 320, 335, '🖨️', 'Printer', SMALL);
    s.node('sw', 320, 200, '🔀', 'Switch', { w: 80, h: 60, iconSize: 28 });
    s.node('ap', 520, 110, '📶', 'Wi-Fi point', SMALL);
    s.node('laptop', 530, 310, '💻', 'Laptop (Wi-Fi)', SMALL);
    s.node('router', 705, 200, '📡', 'Router', SMALL);
    s.node('inet', 705, 60, '🌐', 'Internet', { w: 70, h: 50, iconSize: 26 });
    s.link('k1', 'pc1', 'sw'); s.link('k2', 'pc2', 'sw'); s.link('k3', 'printer', 'sw'); s.link('k4', 'ap', 'sw');
    s.link('k5', 'ap', 'laptop', { dashed: true });
    s.link('k6', 'sw', 'router'); s.link('k7', 'router', 'inet');
    s.tag('fast', 215, 215, '⚡ very fast, very low delay', 'good');
    s.tag('wlan', 620, 225, 'Wi-Fi part = WLAN', 'note');
    s.tag('down', 705, 130, '❌ Internet down', 'bad');
    s.tag('still', 320, 395, '✅ LAN still works without the Internet', 'good');
    s.packet('file', '📄 file', '#fbbf24');
    s.packet('print', '🖨️ print', '#a78bfa');
    s.packet('web', '🌐 web', '#38bdf8');
  },
  steps: [
    { text: 'An office: PCs and a printer in <b>one building</b>, owned by <b>one company</b>. This is a <b>LAN</b>.',
      run(s) { ['office', 'pc1', 'pc2', 'printer'].forEach(n => s.show(n)); } },
    { text: 'The PCs connect with Ethernet cables to a <b>switch</b>, a box that connects devices inside a LAN and passes data between them (Lesson 16).',
      async run(s, a) { s.show('sw'); for (const k of ['k1', 'k2', 'k3']) { s.show(k); await s.wait(250, a); } } },
    { text: 'PC 1 sends a file to PC 2. Inside a LAN this is <b>very fast</b> with <b>very low delay</b> (one source says under a millisecond).',
      async run(s, a) { s.at('file', 'pc1'); s.show('file'); await s.move('file', ['pc1', 'sw', 'pc2'], 1400, a); s.hide('file'); s.show('fast'); } },
    { text: 'Laptops and phones join using a <b>Wi-Fi access point</b>. A LAN that uses Wi-Fi is called a <b>WLAN</b> (Wireless LAN). The laptop prints.',
      async run(s, a) { s.hide('fast'); s.show('ap'); s.show('k4'); s.show('laptop'); s.show('k5'); s.show('wlan');
        s.at('print', 'laptop'); s.show('print'); await s.move('print', ['laptop', 'ap', 'sw', 'printer'], 1900, a); s.hide('print'); } },
    { text: 'A <b>router</b> connects the LAN to the <b>Internet</b>, so PC 2 can open websites.',
      async run(s, a) { s.hide('wlan'); s.show('router'); s.show('k6'); s.show('inet'); s.show('k7');
        s.at('web', 'pc2'); s.show('web'); await s.move('web', ['pc2', 'sw', 'router', 'inet'], 1900, a); s.hide('web'); } },
    { text: 'The Internet goes down, but PC 1 can still send files to PC 2. <b>A LAN works without the Internet.</b>',
      async run(s, a) { s.hide('k7'); s.show('down');
        s.at('file', 'pc1'); s.show('file'); await s.move('file', ['pc1', 'sw', 'pc2'], 1400, a); s.hide('file'); s.show('still'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'man',
  title: 'MAN: Metropolitan Area Network (one city)',
  build(s) {
    s.area('city', 400, 215, 740, 380, 'City of Pune: one MAN', '');
    const B = [['b1', 155, 110, 'Branch A (LAN)'], ['b2', 155, 320, 'Branch B (LAN)'], ['b3', 645, 110, 'Branch C (LAN)'], ['b4', 645, 320, 'Branch D (LAN)']];
    B.forEach(([id, x, y, t]) => s.area(id, x, y, 170, 90, t, '🏦 🖥️ 🖨️'));
    s.node('hq', 400, 215, '🏢', 'Regional office', { w: 90, h: 66, iconSize: 30 });
    const E = { b1: [240, 110], b2: [240, 320], b3: [560, 110], b4: [560, 320] };
    Object.entries(E).forEach(([id, p]) => s.link('f-' + id, p, 'hq'));
    s.tag('fibre', 400, 120, 'Fibre-optic links across the city', 'note');
    s.tag('sum', 400, 392, 'MAN = many LANs connected across one city', 'big');
    s.packet('t1', '💰 txns', '#4ade80');
    s.packet('t2', '💰 txns', '#fbbf24');
  },
  steps: [
    { text: 'A bank branch has its own <b>LAN</b>: its PCs, printers and passbook machine inside one building.',
      run(s) { s.show('city'); s.show('b1'); } },
    { text: 'The bank has branches <b>all over the city</b>. Each one is a separate LAN, too far apart for normal LAN cables.',
      run(s) { ['b2', 'b3', 'b4'].forEach(b => s.show(b)); } },
    { text: 'Connect all these LANs to the regional office using <b>links across the city</b> (often fibre, often rented from a service provider). This city-wide network is a <b>MAN</b>.',
      async run(s, a) { s.show('hq'); s.show('fibre'); for (const b of ['b1', 'b2', 'b3', 'b4']) { s.show('f-' + b); await s.wait(250, a); } } },
    { text: 'At the end of the day, branches send their transactions to the regional office over the MAN.',
      async run(s, a) { s.hide('fibre'); s.at('t1', [240, 110]); s.at('t2', [560, 320]); s.show('t1'); s.show('t2');
        await Promise.all([s.move('t1', [[240, 110], 'hq'], 1700, a), s.move('t2', [[560, 320], 'hq'], 1700, a)]);
        s.hide('t1'); s.hide('t2'); s.hl('hq'); } },
    { text: '<b>MAN</b>: bigger than a LAN, smaller than a WAN. It usually <b>connects many LANs inside one city</b>. Another example: a city-wide cable-TV / broadband network.',
      run(s) { s.hl('hq', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'wan',
  title: 'WAN: Wide Area Network (country / world)',
  build(s) {
    s.node('pune', 85, 95, '🏢', 'Pune office', SMALL);
    s.node('delhi', 85, 320, '🏧', 'Delhi ATM', SMALL);
    s.node('dc', 250, 210, '🗄️', 'Mumbai data centre', { w: 80, h: 62, iconSize: 28 });
    s.node('isp', 430, 210, '🏗️', 'Telecom / ISP\nlong-distance links', { w: 80, h: 62, iconSize: 28 });
    s.node('london', 700, 95, '🏢', 'London office', SMALL);
    s.node('ny', 700, 320, '🏢', 'New York office', SMALL);
    s.link('w1', 'pune', 'isp'); s.link('w2', 'delhi', 'isp'); s.link('w3', 'dc', 'isp');
    s.link('w4', 'isp', 'london'); s.link('w5', 'isp', 'ny');
    s.tag('far', 400, 40, 'Hundreds or thousands of km apart', 'note');
    s.tag('sea', 600, 210, '🌊 undersea cables / 🛰️ satellites', 'note');
    s.tag('cash', 85, 395, '💵 Cash dispensed!', 'good');
    s.tag('lanD', 220, 385, 'LAN delay: under a millisecond', 'good');
    s.tag('wanD', 560, 385, 'WAN delay: tens of milliseconds or more', 'bad');
    s.tag('src', 400, 412, 'Delay figures as given by one interview-prep source (underratedcoder)', 'plain');
    s.tag('big', 400, 40, 'The Internet = the LARGEST WAN', 'big');
    s.packet('req', '₹ withdraw?', '#fbbf24');
    s.packet('ok', '✅ OK', '#4ade80');
    s.packet('rep', '📊 report', '#f472b6');
  },
  steps: [
    { text: 'A bank has offices and ATMs in <b>different cities and countries</b>. They are far too far apart for a LAN or MAN.',
      run(s) { ['pune', 'delhi', 'dc', 'london', 'ny', 'far'].forEach(n => s.show(n)); } },
    { text: '<b>Telecom companies / ISPs</b> provide long-distance links (fibre networks, <b>leased lines</b> = private lines rented from a telecom company). Connecting all sites this way makes a <b>WAN</b>.',
      async run(s, a) { s.hide('far'); s.show('isp'); for (const w of ['w1', 'w2', 'w3']) { s.show(w); await s.wait(250, a); } } },
    { text: 'You withdraw cash at a <b>Delhi ATM</b> from your Pune account. The request travels over the bank\'s WAN to the <b>Mumbai data centre</b>, and the answer comes back.',
      async run(s, a) { s.at('req', 'delhi'); s.show('req'); await s.move('req', ['delhi', 'isp', 'dc'], 1900, a); s.hide('req');
        s.at('ok', 'dc'); s.show('ok'); await s.move('ok', ['dc', 'isp', 'delhi'], 1900, a); s.hide('ok'); s.show('cash'); } },
    { text: 'WANs can cross <b>continents</b> using <b>undersea cables</b> and satellites. Now London and New York join the same network.',
      async run(s, a) { s.hide('cash'); s.show('w4'); s.show('w5'); s.show('sea'); } },
    { text: 'Data travels very far through many devices, so a WAN has <b>much more delay</b> than a LAN. That is why a server in another country feels slower.',
      async run(s, a) { s.hide('sea'); s.at('rep', 'ny'); s.show('rep'); await s.move('rep', ['ny', 'isp', 'dc'], 3000, a); s.hide('rep');
        s.show('lanD'); s.show('wanD'); s.show('src'); } },
    { text: 'WANs are usually <b>built and owned by telecom companies</b>, and organisations <b>rent</b> them. The biggest WAN of all is the <b>Internet</b>.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'intranet',
  title: 'Internet vs Intranet vs Extranet',
  build(s) {
    s.area('co', 270, 195, 460, 310, 'Company private network', '');
    s.node('hr', 170, 125, '🗄️', 'HR portal\n(intranet)', SMALL);
    s.node('sp', 370, 125, '📦', 'Supplier portal\n(extranet)', SMALL);
    s.node('emp', 170, 280, '👤', 'Employee', SMALL);
    s.node('gate', 500, 195, '🔐', 'Login check', SMALL);
    s.node('stranger', 720, 70, '🕵️', 'Stranger', SMALL);
    s.node('supplier', 720, 195, '🚚', 'Supplier', SMALL);
    s.node('web', 560, 345, '🌐', 'company.com', SMALL);
    s.node('anyone', 720, 345, '🌍', 'Anyone', SMALL);
    s.link('e1', 'emp', 'hr'); s.link('e2', 'gate', 'sp'); s.link('e3', 'stranger', 'gate');
    s.link('e4', 'supplier', 'gate'); s.link('e5', 'anyone', 'web');
    s.tag('okI', 360, 280, '✅ Intranet: employees only', 'good');
    s.tag('no', 600, 120, '❌ Blocked', 'bad');
    s.tag('okE', 260, 388, '✅ Extranet: selected partners, with login', 'good');
    s.tag('noHR', 175, 218, '🚫 Supplier cannot see HR', 'bad');
    s.tag('okP', 640, 400, '✅ Internet: open to everyone', 'good');
    s.packet('p1', 'leave form', '#4ade80');
    s.packet('p2', 'hack?', '#f87171');
    s.packet('p3', 'orders?', '#fbbf24');
    s.packet('p4', 'visit', '#38bdf8');
  },
  steps: [
    { text: '<b>Intranet</b>: a private network for a company\'s <b>employees only</b>. Example: an employee applies for leave on the HR portal.',
      async run(s, a) { ['co', 'hr', 'emp', 'e1'].forEach(n => s.show(n));
        s.at('p1', 'emp'); s.show('p1'); await s.move('p1', ['emp', 'hr'], 1300, a); s.hide('p1'); s.show('okI'); } },
    { text: 'A stranger from outside tries to open the company\'s internal systems. <b>Blocked</b>: no valid login, no access.',
      async run(s, a) { s.show('gate'); s.show('stranger'); s.show('e3');
        s.at('p2', 'stranger'); s.show('p2'); await s.move('p2', ['stranger', 'gate'], 1300, a); s.hide('p2'); s.show('no'); } },
    { text: '<b>Extranet</b>: part of the private network opened to <b>selected outsiders</b> (suppliers, partners) <b>with a login</b>. The supplier checks orders, but cannot see HR data.',
      async run(s, a) { s.hide('no'); s.show('sp'); s.show('e2'); s.show('supplier'); s.show('e4');
        s.at('p3', 'supplier'); s.show('p3'); await s.move('p3', ['supplier', 'gate', 'sp'], 1700, a); s.hide('p3'); s.show('okE'); s.show('noHR'); } },
    { text: '<b>Internet</b>: the public network. <b>Anyone</b> can visit the company\'s public website, with no login needed.',
      async run(s, a) { s.show('web'); s.show('anyone'); s.show('e5');
        s.at('p4', 'anyone'); s.show('p4'); await s.move('p4', ['anyone', 'web'], 1300, a); s.hide('p4'); s.show('okP'); } },
  ]
},

];
