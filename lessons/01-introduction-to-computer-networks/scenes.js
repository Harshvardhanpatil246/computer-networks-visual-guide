/* Lesson 1: Introduction to Computer Networks: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what-is-network',
  title: 'What is a computer network?',
  build(s) {
    s.node('laptop', 400, 200, '💻', 'Laptop');
    s.node('phone', 150, 95, '📱', 'Phone');
    s.node('printer', 150, 305, '🖨️', 'Printer');
    s.node('server', 650, 200, '🗄️', 'Server');
    s.link('l1', 'laptop', 'phone');
    s.link('l2', 'laptop', 'printer');
    s.link('l3', 'laptop', 'server');
    s.link('l4', 'phone', 'printer');
    s.tag('alone', 400, 100, '🔒 Can use only its own files & hardware', 'note');
    s.tag('notconn', 400, 380, '❌ Not connected: cannot share anything', 'bad');
    s.tag('sum', 400, 385, 'NETWORK  =  NODES  +  LINKS', 'big');
    s.tag('node-tag', 650, 95, 'Each device = NODE', 'note');
    s.tag('link-tag', 275, 200, 'Each connection = LINK', 'note');
    s.packet('doc', '📄 doc', '#fbbf24');
    s.packet('img', '🖼️ photo', '#4ade80');
    s.tag('print-ok', 150, 385, '🖨️ Printing… (shared printer)', 'good');
    s.tag('photo-ok', 150, 20, '📱 Photo received!', 'good');
  },
  steps: [
    { text: 'This is <b>one computer</b>. On its own, it can use only <b>its own</b> files, storage and hardware.',
      run(s) { s.show('laptop'); s.show('alone'); } },
    { text: 'Here are more devices: a phone, a printer and a server. They are <b>not connected</b>, so they <b>cannot share</b> anything.',
      run(s) { s.hide('alone'); ['phone', 'printer', 'server', 'notconn'].forEach(n => s.show(n)); } },
    { text: 'Now we connect them with <b>links</b> (a cable or Wi-Fi). Devices connected so they can share data form a <b>computer network</b>.',
      async run(s, a) { s.hide('notconn'); for (const l of ['l1', 'l2', 'l3', 'l4']) { s.show(l); await s.wait(300, a); } } },
    { text: 'Every device on a network is called a <b>node</b>. Laptop, phone, printer and server are all nodes.',
      run(s) { ['laptop', 'phone', 'printer', 'server'].forEach(n => s.hl(n)); s.show('node-tag'); } },
    { text: 'Every connection between two nodes is called a <b>link</b>. So remember: <b>Network = Nodes + Links</b>.',
      run(s) { ['laptop', 'phone', 'printer', 'server'].forEach(n => s.hl(n, false)); s.hide('node-tag');
        ['l1', 'l2', 'l3', 'l4'].forEach(l => s.hl(l)); s.show('link-tag'); s.show('sum'); } },
    { text: '<b>Resource sharing:</b> the laptop sends a document to the printer. In an office, 50 people can share <b>one</b> printer.',
      async run(s, a) { ['l1', 'l2', 'l3', 'l4'].forEach(l => s.hl(l, false)); s.hide('link-tag'); s.hide('sum');
        s.at('doc', 'laptop'); s.show('doc'); await s.move('doc', ['laptop', 'printer'], 1600, a);
        s.hide('doc'); s.hl('printer'); s.show('print-ok'); } },
    { text: '<b>Data sharing / communication:</b> the laptop sends a photo to the phone instantly. No pen drive needed.',
      async run(s, a) { s.hl('printer', false); s.hide('print-ok');
        s.at('img', 'laptop'); s.show('img'); await s.move('img', ['laptop', 'phone'], 1600, a);
        s.hide('img'); s.hl('phone'); s.show('photo-ok'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'five-components',
  title: 'The 5 components of data communication',
  build(s) {
    s.node('sender', 130, 240, '📱', '1. SENDER\n(your phone)');
    s.node('receiver', 670, 240, '📱', '2. RECEIVER\n(friend\'s phone)');
    s.link('medium', 'sender', 'receiver');
    s.tag('medium-tag', 400, 275, '4. TRANSMISSION MEDIUM: Wi-Fi / mobile network / cables', 'note');
    s.tag('proto', 400, 70, '📘 5. PROTOCOL: rules both sides agree on', 'note');
    s.link('pl1', [400, 85], [130, 200], { dashed: true });
    s.link('pl2', [400, 85], [670, 200], { dashed: true });
    s.tag('msg-tag', 130, 150, '3. MESSAGE: the data', 'note');
    s.packet('msg', 'Hi! 👋', '#38bdf8');
    s.tag('confused', 670, 150, '😕 "#@!%?" Cannot understand!', 'bad');
    s.tag('understood', 670, 150, '😊 "Hi! 👋" Understood!', 'good');
    s.tag('noproto', 400, 70, '⚠️ No protocol: no shared rules', 'bad');
    s.tag('sum', 400, 380, 'Sender · Receiver · Message · Medium · Protocol', 'big');
  },
  steps: [
    { text: '<b>1. Sender:</b> the device that <b>sends</b> the data. Example: your phone sending a WhatsApp message.',
      run(s) { s.show('sender'); s.hl('sender'); } },
    { text: '<b>2. Receiver:</b> the device that <b>receives</b> the data. Example: your friend\'s phone.',
      run(s) { s.hl('sender', false); s.show('receiver'); s.hl('receiver'); } },
    { text: '<b>3. Message:</b> the actual data being sent: text, photo, video, file…',
      run(s) { s.hl('receiver', false); s.at('msg', [130, 185]); s.show('msg'); s.show('msg-tag'); } },
    { text: '<b>4. Transmission medium:</b> the <b>path</b> the data travels on. Wired (cables) or wireless (Wi-Fi, mobile signal).',
      run(s) { s.hide('msg-tag'); s.show('medium'); s.hl('medium'); s.show('medium-tag'); } },
    { text: 'What if both phones do <b>NOT</b> follow the same rules? The data arrives… but the receiver <b>cannot understand it</b>.',
      async run(s, a) { s.hl('medium', false); s.show('noproto');
        await s.move('msg', [[130, 185], [670, 185]], 1800, a);
        s.setText('msg', '#@!%?'); s.show('confused'); } },
    { text: '<b>5. Protocol:</b> a set of <b>rules</b> both sides follow: data format, order, how to start and end. Like two people agreeing to speak the <b>same language</b>.',
      run(s) { s.hide('noproto'); s.hide('confused'); s.setText('msg', 'Hi! 👋'); s.at('msg', [130, 185]);
        s.show('proto'); s.show('pl1'); s.show('pl2'); } },
    { text: 'Now both follow the same protocol. The message travels and is <b>understood</b> correctly. ✅',
      async run(s, a) { await s.move('msg', [[130, 185], [670, 185]], 1800, a); s.show('understood'); } },
    { text: 'Remember all 5: <b>Sender, Receiver, Message, Medium, Protocol</b>. Interviewers often ask this, and people forget <b>protocol</b>!',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'message-journey',
  title: 'How two computers communicate: the journey of a message',
  build(s) {
    s.node('A', 80, 200, '💻', 'Computer A');
    s.node('B', 720, 200, '💻', 'Computer B');
    s.node('R1', 260, 200, '📡', 'Router', { w: 76, h: 60, iconSize: 26 });
    s.node('R2', 480, 95, '📡', 'Router', { w: 76, h: 60, iconSize: 26 });
    s.node('R3', 480, 305, '📡', 'Router', { w: 76, h: 60, iconSize: 26 });
    s.link('a1', 'A', 'R1'); s.link('a2', 'R1', 'R2'); s.link('a3', 'R1', 'R3');
    s.link('a4', 'R2', 'B'); s.link('a5', 'R3', 'B');
    s.tag('typed', 120, 110, '⌨️ "GOOD MORNING"', 'note');
    s.tag('bits', 160, 110, '01000111 01001111 01001111 …', 'note');
    s.tag('addr', 175, 395, '📮 Each packet: To: B · Packet no. 1/2/3', 'note');
    s.tag('ooo', 600, 395, 'Arrived out of order: 2, 3, 1', 'bad');
    s.tag('sorted', 610, 395, 'Re-arranged: 1, 2, 3 ✅', 'good');
    s.tag('final', 680, 110, '🖥️ "GOOD MORNING"', 'good');
    s.tag('lost', 480, 240, '❌ Packet 2 lost!', 'bad');
    s.tag('resend', 480, 395, 'B: "Please send packet 2 again"', 'note');
    s.packet('p1', 'GOOD', '#38bdf8');
    s.packet('p2', 'MORN', '#a78bfa');
    s.packet('p3', 'ING', '#4ade80');
    s.packet('nack', '↩ need #2', '#f87171');
  },
  steps: [
    { text: 'You type a message on <b>Computer A</b>: "GOOD MORNING". It must reach <b>Computer B</b> through the network (routers in between).',
      run(s) { ['A', 'B', 'R1', 'R2', 'R3', 'a1', 'a2', 'a3', 'a4', 'a5', 'typed'].forEach(n => s.show(n)); } },
    { text: 'Computers only understand <b>0s and 1s</b> (called <b>bits</b>). So the message is converted into bits.',
      run(s) { s.hide('typed'); s.show('bits'); } },
    { text: 'Big data is split into small pieces called <b>packets</b>. Small pieces are easier to send and can take different roads.',
      async run(s, a) { s.hide('bits');
        const P = [['p1', 'GOOD'], ['p2', 'MORN'], ['p3', 'ING']];
        for (let k = 0; k < 3; k++) { s.at(P[k][0], [80, 110]); s.show(P[k][0]); await s.move(P[k][0], [[80, 110], [40 + k * 50, 290]], 600, a); } } },
    { text: 'Each packet gets an <b>address</b> (where it must go: B) and a <b>number</b> (1, 2, 3) so B can put them back in order. Like the address on a letter.',
      run(s) { s.setText('p1', '1 GOOD'); s.setText('p2', '2 MORN'); s.setText('p3', '3 ING'); s.show('addr'); } },
    { text: 'Packets travel through the medium. <b>Routers</b> (devices that forward data towards its destination) send them on <b>different paths</b>. They may arrive <b>out of order</b>.',
      async run(s, a) { s.hide('addr');
        await Promise.all([
          s.move('p1', [[40, 290], 'R1', 'R2', 'B', [720, 360]], 3000, a),
          s.move('p2', [[90, 290], 'R1', 'R3', 'B', [720, 290]], 1900, a),
          s.move('p3', [[140, 290], 'R1', 'R3', 'B', [720, 325]], 2400, a),
        ]);
        s.show('ooo'); } },
    { text: 'Computer B uses the packet numbers to <b>put them back in the correct order</b>: 1, 2, 3.',
      async run(s, a) { s.hide('ooo');
        await Promise.all([s.move('p1', [[720, 360], [720, 290]], 900, a), s.move('p2', [[720, 290], [720, 325]], 900, a), s.move('p3', [[720, 325], [720, 360]], 900, a)]);
        s.show('sorted'); } },
    { text: 'The bits are converted back into text, and B shows <b>"GOOD MORNING"</b>. Communication complete! ✅',
      run(s) { s.hide('sorted'); s.show('final'); ['p1', 'p2', 'p3'].forEach(p => s.hide(p)); } },
    { text: 'Why packets? What if one gets <b>lost</b> on the way? Let\'s send again: packet 2 gets lost at a router…',
      async run(s, a) { s.hide('final');
        s.at('p1', [40, 290]); s.at('p2', [90, 290]); s.at('p3', [140, 290]);
        ['p1', 'p2', 'p3'].forEach(p => s.show(p));
        await Promise.all([
          s.move('p1', [[40, 290], 'R1', 'R2', 'B', [720, 290]], 2200, a),
          s.move('p2', [[90, 290], 'R1', 'R3'], 1700, a).then(() => { s.hide('p2'); s.show('lost'); }),
          s.move('p3', [[140, 290], 'R1', 'R2', 'B', [720, 360]], 2600, a),
        ]); } },
    { text: 'B notices packet 2 is missing and asks for it again. <b>Only the lost piece is re-sent</b>, not the whole message. That is a big advantage of packets.',
      async run(s, a) { s.hide('lost'); s.show('resend');
        s.at('nack', 'B'); s.show('nack'); await s.move('nack', ['B', 'R2', 'R1', 'A'], 1800, a); s.hide('nack');
        s.at('p2', [90, 290]); s.show('p2'); await s.move('p2', [[90, 290], 'R1', 'R2', 'B', [720, 325]], 2000, a);
        s.hide('resend'); s.show('final'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'internet',
  title: 'The Internet = a network of networks',
  build(s) {
    s.area('home', 120, 80, 180, 100, 'Home network', '💻 📱 📶');
    s.area('college', 120, 210, 180, 100, 'College network (LAN)', '🖥️ 🖥️ 🖨️');
    s.area('office', 120, 340, 180, 100, 'Office network (LAN)', '💻 🗄️ 🖨️');
    s.area('google', 680, 120, 180, 100, 'Google\'s network', '🗄️ 🗄️ 🗄️');
    s.area('netflix', 680, 300, 180, 100, 'Netflix\'s network', '🗄️ 🗄️ 🗄️');
    s.node('cloud', 400, 210, '🌐', 'THE INTERNET', { w: 130, h: 100, iconSize: 50 });
    // Links start at the edge of each network box, so they don't cross the icons
    const edge = { home: [210, 80], college: [210, 210], office: [210, 340], google: [590, 120], netflix: [590, 300] };
    Object.entries(edge).forEach(([n, p]) => s.link('c-' + n, p, 'cloud'));
    s.tag('alone', 400, 40, 'Each network works on its own, but cannot reach the others', 'bad');
    s.tag('sum', 400, 395, 'Internet = a NETWORK OF NETWORKS', 'big');
    s.packet('req', '▶ movie', '#f472b6');
  },
  steps: [
    { text: 'Your <b>home network</b>: your laptop and phone connected through your Wi-Fi router. It is a small network.',
      run(s) { s.show('home'); } },
    { text: 'Your college and an office also have their own networks. These small private networks are called <b>LANs</b> (Local Area Networks, Lesson 2). An office LAN can work even <b>without</b> the Internet.',
      run(s) { s.show('college'); s.show('office'); } },
    { text: 'Big companies like Google and Netflix have their own huge networks of <b>servers</b> (computers that store and serve data).',
      run(s) { s.show('google'); s.show('netflix'); s.show('alone'); } },
    { text: 'Now connect <b>all these networks together</b>. This giant connection of networks is the <b>Internet</b>.',
      async run(s, a) { s.hide('alone'); s.show('cloud');
        for (const n of ['home', 'college', 'office', 'google', 'netflix']) { s.show('c-' + n); await s.wait(220, a); }
        s.show('sum'); } },
    { text: 'Now your home network can reach Netflix\'s network <b>through the Internet</b>. Every Internet is a network, but <b>not every network is the Internet</b>.',
      async run(s, a) { s.at('req', [210, 80]); s.show('req'); await s.move('req', [[210, 80], 'cloud', [590, 300]], 2200, a);
        await s.move('req', [[590, 300], 'cloud', [210, 80]], 2200, a); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'youtube',
  title: 'Real-world example: opening a YouTube video',
  build(s) {
    const y = 190;
    s.node('laptop', 75, y, '💻', 'Your browser\n(CLIENT)');
    s.node('wifi', 230, y, '📶', 'Wi-Fi router', { w: 80, h: 64, iconSize: 28 });
    s.node('isp', 400, y, '🏢', 'ISP\n(Jio / Airtel)', { w: 80, h: 64, iconSize: 28 });
    s.node('net', 565, y, '🌐', 'Internet\n(undersea cables)', { w: 80, h: 64, iconSize: 28 });
    s.node('yt', 725, y, '🗄️', 'YouTube\n(SERVER)');
    s.link('y1', 'laptop', 'wifi'); s.link('y2', 'wifi', 'isp'); s.link('y3', 'isp', 'net'); s.link('y4', 'net', 'yt');
    s.tag('t-client', 120, 70, 'CLIENT = the one who ASKS', 'note');
    s.tag('t-isp', 400, 70, 'ISP = company that connects you to the Internet', 'note');
    s.tag('t-server', 680, 70, 'SERVER = the one who GIVES', 'note');
    s.packet('req', 'GET video', '#fbbf24');
    ['v1', 'v2', 'v3', 'v4'].forEach((v, k) => s.packet(v, '▶ ' + (k + 1), '#f87171'));
    s.tag('found', 725, 300, '🔎 Found the video!', 'good');
    s.tag('playing', 90, 300, '▶️ Video playing!', 'good');
    s.tag('roles', 400, 385, 'First the laptop is the SENDER, then the server is the SENDER', 'big');
  },
  steps: [
    { text: 'You click a video. Your browser is the <b>client</b>: the program that <b>asks</b> for something.',
      run(s) { s.show('laptop'); s.hl('laptop'); s.show('t-client'); } },
    { text: 'The request first goes to your <b>Wi-Fi router</b>, which connects your home devices.',
      run(s) { s.hl('laptop', false); s.show('wifi'); s.show('y1'); } },
    { text: 'Then to your <b>ISP</b> (Internet Service Provider), the company that connects you to the Internet, e.g. Jio, Airtel, BSNL.',
      run(s) { s.hide('t-client'); s.show('isp'); s.show('y2'); s.show('t-isp'); } },
    { text: 'Then across the <b>Internet</b>, through many routers and even <b>undersea fibre cables</b> between countries.',
      run(s) { s.show('net'); s.show('y3'); } },
    { text: 'Finally it reaches YouTube\'s <b>server</b>, a powerful computer that stores videos and <b>gives</b> them to clients.',
      run(s) { s.hide('t-isp'); s.show('yt'); s.show('y4'); s.hl('yt'); s.show('t-server'); } },
    { text: 'Your laptop (the <b>sender</b> now) sends a request: "GET this video". It travels hop by hop to the server.',
      async run(s, a) { s.hl('yt', false); s.hide('t-server'); s.at('req', 'laptop'); s.show('req');
        await s.move('req', ['laptop', 'wifi', 'isp', 'net', 'yt'], 2600, a); s.hide('req'); s.show('found'); } },
    { text: 'The server (now the <b>sender</b>) sends the video back as <b>many small packets</b>, along the same kind of path.',
      async run(s, a) { s.hide('found');
        await Promise.all(['v1', 'v2', 'v3', 'v4'].map((v, k) => {
          s.at(v, 'yt'); s.show(v);
          return s.wait(k * 450, a).then(() => s.move(v, ['yt', 'net', 'isp', 'wifi', 'laptop'], 2400, a)).then(() => s.hide(v));
        })); } },
    { text: 'Your browser puts the packets together and the video plays. 🎉 Notice: both devices act as <b>sender</b> and <b>receiver</b> at different times.',
      run(s) { s.show('playing'); s.show('roles'); s.hl('laptop'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'modes',
  title: 'Data flow modes: simplex, half-duplex, full-duplex',
  build(s) {
    const rows = [95, 225, 355];
    s.tag('m1', 400, rows[0] - 60, 'SIMPLEX: one way only', 'title');
    s.tag('m2', 400, rows[1] - 60, 'HALF-DUPLEX: both ways, one at a time', 'title');
    s.tag('m3', 400, rows[2] - 60, 'FULL-DUPLEX: both ways at the same time', 'title');
    s.node('tv1', 170, rows[0], '🗼', '', { w: 70, h: 56, iconSize: 26 });
    s.node('tv2', 630, rows[0], '📺', '', { w: 70, h: 56, iconSize: 26 });
    s.node('w1', 170, rows[1], '📟', '', { w: 70, h: 56, iconSize: 26 });
    s.node('w2', 630, rows[1], '📟', '', { w: 70, h: 56, iconSize: 26 });
    s.node('f1', 170, rows[2], '📱', '', { w: 70, h: 56, iconSize: 26 });
    s.node('f2', 630, rows[2], '📱', '', { w: 70, h: 56, iconSize: 26 });
    s.link('k1', 'tv1', 'tv2'); s.link('k2', 'w1', 'w2'); s.link('k3', 'f1', 'f2');
    s.tag('e1', 60, rows[0], 'TV broadcast', 'plain');
    s.tag('e2', 60, rows[1], 'Walkie-talkie', 'plain');
    s.tag('e3', 60, rows[2], 'Phone call', 'plain');
    s.packet('s1', '📡 show', '#38bdf8');
    s.packet('s2', '❓ reply', '#f87171');
    s.tag('noback', 400, rows[0] + 32, '❌ TV cannot send data back', 'bad');
    s.packet('h1', 'Hello, over', '#a78bfa');
    s.packet('h2', 'Hi, over', '#fbbf24');
    s.tag('wait', 400, rows[1] + 32, 'One talks, the other waits ("over")', 'note');
    s.packet('d1', 'Hello', '#4ade80');
    s.packet('d2', 'Hi!', '#f472b6');
    s.tag('both', 400, rows[2] + 32, 'Both talk at the same time ✅', 'good');
  },
  steps: [
    { text: '<b>Simplex:</b> data flows in <b>one direction only</b>, always. Example: TV broadcast, keyboard → computer.',
      async run(s, a) { ['m1', 'tv1', 'tv2', 'k1', 'e1'].forEach(n => s.show(n));
        s.at('s1', 'tv1'); s.show('s1'); await s.move('s1', ['tv1', 'tv2'], 1600, a); s.hide('s1'); } },
    { text: 'Can the TV send something back to the station? <b>No.</b> In simplex the reverse direction does not exist.',
      async run(s, a) { s.at('s2', 'tv2'); s.show('s2'); await s.move('s2', ['tv2', [470, 95]], 900, a); s.hide('s2'); s.show('noback'); } },
    { text: '<b>Half-duplex:</b> data can flow <b>both ways</b>, but only <b>one direction at a time</b>. Example: walkie-talkie. You say "over" to let the other person talk.',
      async run(s, a) { ['m2', 'w1', 'w2', 'k2', 'e2', 'wait'].forEach(n => s.show(n));
        s.at('h1', 'w1'); s.show('h1'); await s.move('h1', ['w1', 'w2'], 1600, a); s.hide('h1');
        await s.wait(300, a);
        s.at('h2', 'w2'); s.show('h2'); await s.move('h2', ['w2', 'w1'], 1600, a); s.hide('h2'); } },
    { text: '<b>Full-duplex:</b> data flows <b>both ways at the same time</b>. Example: phone call or video call. Both can speak together.',
      async run(s, a) { ['m3', 'f1', 'f2', 'k3', 'e3'].forEach(n => s.show(n));
        s.at('d1', 'f1'); s.at('d2', 'f2'); s.show('d1'); s.show('d2');
        await Promise.all([s.move('d1', ['f1', 'f2'], 1800, a), s.move('d2', ['f2', 'f1'], 1800, a)]);
        s.hide('d1'); s.hide('d2'); s.show('both'); } },
    { text: 'Quick memory trick: <b>TV</b> = simplex, <b>walkie-talkie</b> = half-duplex, <b>phone call</b> = full-duplex.',
      run(s) { ['k1', 'k2', 'k3'].forEach(k => s.hl(k)); } },
  ]
},

];
