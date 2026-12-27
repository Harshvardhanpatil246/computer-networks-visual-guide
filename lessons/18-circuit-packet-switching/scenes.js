/* Lesson 18: Circuit Switching vs Packet Switching: animated scenes
 * Icons: phone ☎️, exchange / switch 🔀, router 📡 (same as Lesson 16), laptop 💻, server 🖥️.
 * The numbers in the "why the Internet" scene are the classic textbook example (Kurose & Ross).
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const GREEN = '#4ade80', BLUE = '#38bdf8', ORANGE = '#fb923c', AMBER = '#fbbf24', RED = '#f87171';
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* colour a link (or reset it with color = '') */
const paint = (s, id, color) => { s.items[id].g.style.stroke = color; };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'switching',
  title: 'What is switching? Devices share links, and switches pass data from link to link',
  build(s) {
    s.node('h1', 80, 100, '💻', 'Laptop', SM);
    s.node('h2', 80, 320, '📱', 'Phone', SM);
    s.node('h3', 720, 100, '🖥️', 'Server', SM);
    s.node('h4', 720, 320, '📱', 'Phone', SM);
    [['d13', 'h1', 'h3'], ['d14', 'h1', 'h4'], ['d23', 'h2', 'h3'], ['d24', 'h2', 'h4'], ['d12', 'h1', 'h2'], ['d34', 'h3', 'h4']]
      .forEach(([id, a, b]) => s.link(id, a, b, { dashed: true }));
    s.tag('mesh', 400, 210, '✖ A cable from every device to every other? Impossible for billions', 'bad');
    s.node('S1', 250, 210, '🔀', 'Switch', SM);
    s.node('S2', 400, 120, '🔀', 'Switch', SM);
    s.node('S3', 400, 300, '🔀', 'Switch', SM);
    s.node('S4', 550, 210, '🔀', 'Switch', SM);
    [['k1', 'h1', 'S1'], ['k2', 'h2', 'S1'], ['k3', 'S1', 'S2'], ['k4', 'S1', 'S3'], ['k5', 'S2', 'S4'], ['k6', 'S3', 'S4'], ['k7', 'S4', 'h3'], ['k8', 'S4', 'h4']]
      .forEach(([id, a, b]) => s.link(id, a, b));
    s.tag('share', 400, 395, '✔ Each device has one link to a switch · switches share the links between them', 'good');
    s.packet('pk', 'data', BLUE);
    s.tag('def', 400, 40, 'Switching = at every switch, choosing the next link for the data', 'note');
    s.tag('cs', 400, 30, '🔒 Circuit switching: reserve a whole path first (a phone call)', 'note');
    s.tag('ps', 400, 62, '📦 Packet switching: send packets, links shared (the Internet)', 'good');
  },
  steps: [
    { text: 'Many devices want to talk to each other. Could we run a cable from <b>every</b> device to <b>every</b> other device? With billions of devices, that is impossible.',
      run(s) { showAll(s, ['h1', 'h2', 'h3', 'h4', 'd13', 'd14', 'd23', 'd24', 'd12', 'd34', 'mesh']); } },
    { text: 'So each device gets just one link to a nearby <b>switch</b>, and the switches are joined to each other. Now the links in the middle are <b>shared</b> by everyone.',
      run(s) { hideAll(s, ['d13', 'd14', 'd23', 'd24', 'd12', 'd34', 'mesh']);
        showAll(s, ['S1', 'S2', 'S3', 'S4', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8', 'share']); } },
    { text: 'When data arrives at a switch, the switch decides which link it should go out on next. Doing this at every switch, from sender to receiver, is called <b>switching</b>.',
      async run(s, a) { s.show('def'); s.at('pk', 'h1'); s.show('pk');
        for (const [from, to] of [['h1', 'S1'], ['S1', 'S2'], ['S2', 'S4'], ['S4', 'h3']]) {
          await s.move('pk', [from, to], 800, a); if (to[0] === 'S') { s.hl(to); await s.wait(350, a); s.hl(to, false); }
        }
        s.hide('pk'); s.hl('h3'); } },
    { text: 'There are two main ways to do it. <b>Circuit switching</b> reserves a whole path before talking, like an old phone call. <b>Packet switching</b> cuts data into packets that share the links, like the Internet. The routers from Lesson 16 are packet switches.',
      run(s) { s.hl('h3', false); s.hide('pk'); s.hide('def'); showAll(s, ['cs', 'ps']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'circuit',
  title: 'Circuit switching: set up a dedicated path, talk, then tear it down',
  build(s) {
    s.node('A', 70, 120, '☎️', 'Phone A', SM);
    s.node('C', 70, 300, '☎️', 'Phone C', SM);
    s.node('S1', 240, 210, '🔀', 'Exchange 1', SM);
    s.node('S2', 400, 210, '🔀', 'Exchange 2', SM);
    s.node('S3', 560, 210, '🔀', 'Exchange 3', SM);
    s.node('B', 730, 120, '☎️', 'Phone B', SM);
    s.node('D', 730, 300, '☎️', 'Phone D', SM);
    [['lA', 'A', 'S1'], ['lC', 'C', 'S1'], ['t1', 'S1', 'S2'], ['t2', 'S2', 'S3'], ['lB', 'S3', 'B'], ['lD', 'S3', 'D']]
      .forEach(([id, a, b]) => s.link(id, a, b));
    s.tag('phase', 400, 30, 'Circuit switching: the classic telephone network', 'title');
    s.packet('req', 'Call B?', AMBER);
    s.tag('ring', 690, 60, '🔔 B answers', 'good');
    s.tag('resv', 400, 160, '🔒 Reserved for A ↔ B only', 'note');
    for (let i = 0; i < 4; i++) s.packet('v' + i, '🔊', GREEN);
    s.tag('const', 400, 310, '✔ Same path, steady stream, same delay every time', 'good');
    s.tag('idle', 400, 310, '🤫 Silence: the path stays reserved but carries nothing → wasted', 'bad');
    s.packet('req2', 'Call D?', AMBER);
    s.tag('busy', 400, 350, '✖ All lines busy: the trunk is already reserved', 'bad');
    s.tag('cap', 400, 390, 'In this example each trunk link can carry only one call at a time', 'plain');
    s.packet('rel', 'Hang up', '#94a3b8');
    s.tag('free', 400, 310, '✔ Path released: now C can set up a call to D', 'good');
  },
  steps: [
    { text: 'Circuit switching works like a classic landline call. Phones are connected through telephone <b>exchanges</b>, which are the switches. Before anyone can talk, a path must be set up.',
      run(s) { showAll(s, ['A', 'C', 'S1', 'S2', 'S3', 'B', 'D', 'lA', 'lC', 't1', 't2', 'lB', 'lD', 'phase']); } },
    { text: 'Phase one: <b>setup</b>. A dials B. The call request goes hop by hop, and every exchange <b>reserves</b> a channel on the next link. When B answers, there is a dedicated path from end to end, for this call only.',
      async run(s, a) { s.setText('phase', 'Phase 1 · Setup: reserve the path hop by hop'); s.at('req', 'A'); s.show('req');
        for (const [from, to, ln] of [['A', 'S1', 'lA'], ['S1', 'S2', 't1'], ['S2', 'S3', 't2'], ['S3', 'B', 'lB']]) {
          await s.move('req', [from, to], 700, a); paint(s, ln, GREEN); s.hl(ln);
        }
        s.hide('req'); showAll(s, ['ring', 'resv']); } },
    { text: 'Phase two: <b>data transfer</b>. Voice flows as a steady stream along the same path. Nothing waits in a queue, so the delay is small and <b>the same every time</b>. That is why circuits are great for live voice.',
      async run(s, a) { s.setText('phase', 'Phase 2 · Data transfer'); s.hide('ring');
        const path = ['A', 'S1', 'S2', 'S3', 'B'];
        await Promise.all([0, 1, 2, 3].map(async i => { await s.wait(i * 450, a); s.at('v' + i, 'A'); s.show('v' + i); await s.move('v' + i, path, 2200, a); s.hide('v' + i); }));
        s.show('const'); } },
    { text: 'Now A and B stop talking for a while. The path is <b>still reserved</b>, but nothing flows on it. Nobody else can use that capacity. This waste is the biggest weakness of circuit switching.',
      run(s) { s.hide('const'); for (let i = 0; i < 4; i++) s.hide('v' + i); s.show('idle'); } },
    { text: 'Meanwhile, C tries to call D. The call needs the same trunk links, but they are already reserved for A and B. So C hears <b>busy</b>. The call is <b>blocked</b>, even though the line is silent.',
      async run(s, a) { s.at('req2', 'C'); s.show('req2'); await s.move('req2', ['C', 'S1'], 900, a); s.hl('S1');
        showAll(s, ['busy', 'cap']); await s.wait(500, a); await s.move('req2', ['S1', 'C'], 700, a); s.hide('req2'); } },
    { text: 'Phase three: <b>teardown</b>. A hangs up. A release message frees the reserved channels hop by hop. Only now can the links be given to another call, such as C to D.',
      async run(s, a) { s.setText('phase', 'Phase 3 · Teardown: release the path'); s.hl('S1', false); hideAll(s, ['idle', 'busy', 'cap', 'req2']);
        s.at('rel', 'A'); s.show('rel');
        for (const [from, to, ln] of [['A', 'S1', 'lA'], ['S1', 'S2', 't1'], ['S2', 'S3', 't2'], ['S3', 'B', 'lB']]) {
          await s.move('rel', [from, to], 600, a); paint(s, ln, ''); s.hl(ln, false);
        }
        s.hide('rel'); s.hide('resv'); s.show('free'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'packet',
  title: 'Packet switching: packets share the links, wait in queues and may take different paths',
  build(s) {
    s.node('A', 70, 110, '💻', 'Laptop A', SM);
    s.node('C', 70, 310, '📱', 'Phone C', SM);
    s.node('R1', 230, 210, '📡', 'Router 1', SM);
    s.node('R2', 400, 110, '📡', 'Router 2', SM);
    s.node('R3', 400, 310, '📡', 'Router 3', SM);
    s.node('R4', 570, 210, '📡', 'Router 4', SM);
    s.node('B', 730, 110, '🖥️', 'Server B', SM);
    s.node('D', 730, 310, '📱', 'Phone D', SM);
    [['a1', 'A', 'R1'], ['c1', 'C', 'R1'], ['r12', 'R1', 'R2'], ['r13', 'R1', 'R3'], ['r24', 'R2', 'R4'], ['r34', 'R3', 'R4'], ['r4b', 'R4', 'B'], ['r4d', 'R4', 'D']]
      .forEach(([id, a, b]) => s.link(id, a, b));
    [1, 2, 3].forEach(i => s.packet('p' + i, 'B·' + i, BLUE));
    [1, 2].forEach(i => s.packet('q' + i, 'D·' + i, ORANGE));
    s.tag('split', 490, 45, 'Photo split into packets · header: "to B", number 1, 2, 3', 'note');
    s.tag('share', 330, 45, 'No setup · links shared by everyone · each router picks the next link', 'good');
    s.area('buf', 225, 355, 200, 80, "Router 1's queue (buffer)", '');
    [0, 1, 2, 3].forEach(i => s.packet('x' + i, i % 2 ? 'D' : 'B', i % 2 ? ORANGE : BLUE));
    s.packet('x4', 'B', BLUE);
    s.tag('drop', 225, 290, '✖ Full → dropped', 'bad');
    s.tag('queue', 330, 45, 'Busy link → packets wait in a queue → the delay keeps changing', 'note');
    s.tag('order', 330, 45, 'B puts the packets back in order using their numbers', 'note');
    s.tag('photo', 680, 45, '✔ Photo rebuilt', 'good');
    s.tag('price', 330, 45, 'The price: delay varies and packets can be lost (TCP resends them)', 'note');
    s.tag('sum', 400, 395, '✔ This is how the Internet works · routers are packet switches (Lesson 16)', 'good');
  },
  steps: [
    { text: 'In packet switching, <b>no path is set up</b> and nothing is reserved. Laptop A cuts its photo into small <b>packets</b>. Each packet gets a header with the destination address and a sequence number, like the packets in Lesson 1.',
      run(s) { showAll(s, ['A', 'C', 'R1', 'R2', 'R3', 'R4', 'B', 'D', 'a1', 'c1', 'r12', 'r13', 'r24', 'r34', 'r4b', 'r4d', 'split']);
        [[1, 135], [2, 185], [3, 235]].forEach(([i, x]) => { s.at('p' + i, [x, 45]); s.show('p' + i); }); } },
    { text: 'The packets leave at once. Phone C is sending to D at the same time, and all their packets <b>share the same links</b>. Each router reads the destination and picks the next link, so packets of one photo can take <b>different paths</b>.',
      async run(s, a) { s.hide('split'); s.show('share');
        const go = async (id, path, delay, ms, park) => { await s.wait(delay, a); s.at(id, path[0]); s.show(id); await s.move(id, [...path, park], ms, a); };
        await Promise.all([
          go('p1', ['A', 'R1', 'R2', 'R4', 'B'], 0, 3000, [690, 45]),
          go('p2', ['A', 'R1', 'R3', 'R4', 'B'], 250, 2300, [640, 45]),
          go('p3', ['A', 'R1', 'R2', 'R4', 'B'], 600, 3000, [740, 45]),
          go('q1', ['C', 'R1', 'R3', 'R4', 'D'], 100, 2600, [600, 395]),
          go('q2', ['C', 'R1', 'R2', 'R4', 'D'], 450, 2800, [655, 395]),
        ]);
        s.hl('B'); } },
    { text: 'If many packets reach a router at the same moment, they wait in a <b>queue</b>, called a buffer, for their turn on the link. So the delay changes with traffic. If the queue is full, a new packet is <b>dropped</b>.',
      async run(s, a) { s.hl('B', false); s.hide('share'); hideAll(s, ['q1', 'q2']); showAll(s, ['queue', 'buf']); s.hl('R1');
        for (let i = 0; i < 4; i++) { s.at('x' + i, 'R1'); s.show('x' + i); await s.move('x' + i, ['R1', [160 + i * 45, 368]], 500, a); }
        s.at('x4', 'R1'); s.show('x4'); await s.move('x4', ['R1', [225, 300]], 500, a); s.hide('x4'); s.show('drop'); } },
    { text: 'Back at Server B, the packets arrived <b>out of order</b>: two came before one. B uses the sequence numbers to put them back in order and rebuilds the photo.',
      async run(s, a) { s.hl('R1', false); hideAll(s, ['queue', 'buf', 'drop', 'x0', 'x1', 'x2', 'x3', 'x4']); s.show('order');
        await Promise.all([s.move('p1', [[690, 45], [640, 80]], 700, a), s.move('p2', [[640, 45], [690, 80]], 700, a)]);
        await Promise.all([s.move('p1', [[640, 80], [640, 45]], 400, a), s.move('p2', [[690, 80], [690, 45]], 400, a)]);
        await s.wait(300, a); hideAll(s, ['p1', 'p2', 'p3']); s.show('photo'); s.hl('B'); } },
    { text: 'So in packet switching, links are used only when someone has data, and everyone shares them. That is very efficient, and it is how the Internet works. The price: delay can vary, and packets can be lost. TCP, in Lesson 26, resends lost packets.',
      run(s) { s.hide('order'); s.show('price'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'storeforward',
  title: 'Store-and-forward: a router receives the whole packet before sending it on',
  build(s) {
    s.node('A', 80, 110, '💻', 'A', SM);
    s.node('R1', 300, 110, '📡', 'Router 1', SM);
    s.node('R2', 520, 110, '📡', 'Router 2', SM);
    s.node('B', 730, 110, '🖥️', 'B', SM);
    s.link('k1', 'A', 'R1'); s.link('k2', 'R1', 'R2'); s.link('k3', 'R2', 'B');
    s.tag('n1', 190, 92, 'Link 1', 'plain'); s.tag('n2', 410, 92, 'Link 2', 'plain'); s.tag('n3', 625, 92, 'Link 3', 'plain');
    s.packet('P', 'Packet 1', BLUE);
    s.tag('wait', 400, 40, '⏳ The router waits for the last bit, checks the packet, then forwards it', 'note');
    // timeline: 5 time blocks of 120 px starting at x = 130
    [['L1', 250, 'Link 1'], ['L2', 295, 'Link 2'], ['L3', 340, 'Link 3']].forEach(([id, y, t]) => s.tag(id, 75, y, t, 'plain'));
    s.tag('axis', 430, 385, 'time →   (one block = time to push one whole packet onto one link)', 'plain');
    const C = [BLUE, GREEN, AMBER];
    for (let p = 0; p < 3; p++) for (let l = 0; l < 3; l++) s.bar('b' + p + l, 190 + (p + l) * 120, 250 + l * 45, 112, 32, 'P' + (p + 1), C[p]);
    s.tag('one', 400, 200, '1 packet over 3 links = 3 blocks of time', 'good');
    s.tag('three', 400, 200, '3 packets over 3 links = 5 blocks, not 9: the links work in parallel', 'good');
    s.tag('cmpC', 400, 22, 'Circuit switching: after setup, bits flow straight through, no waiting', 'note');
    s.tag('cmpM', 400, 54, 'Message switching: the whole message is stored at every hop (slowest)', 'bad');
  },
  steps: [
    { text: 'Routers use <b>store and forward</b>. A router first receives the <b>whole</b> packet and stores it. It checks it, and only then sends it on the next link. Watch it wait at every router.',
      async run(s, a) { showAll(s, ['A', 'R1', 'R2', 'B', 'k1', 'k2', 'k3', 'n1', 'n2', 'n3']); s.at('P', 'A'); s.show('P');
        for (const [from, to] of [['A', 'R1'], ['R1', 'R2'], ['R2', 'B']]) {
          await s.move('P', [from, to], 1000, a);
          if (to !== 'B') { s.hl(to); s.show('wait'); await s.wait(700, a); s.hl(to, false); }
        }
        s.hl('B'); } },
    { text: 'Pushing all the bits of a packet onto a link takes time. This is called the <b>transmission time</b>. Because of store and forward, one packet pays it again on <b>every</b> link. Three links means three blocks of time.',
      async run(s, a) { s.hl('B', false); s.hide('wait'); s.hide('P'); showAll(s, ['L1', 'L2', 'L3', 'axis']);
        for (let l = 0; l < 3; l++) { s.show('b0' + l); await s.wait(450, a); }
        s.show('one'); } },
    { text: 'Now send three packets. While packet one is on link two, packet two is already on link one. The links work in <b>parallel</b>, like an assembly line. So three packets need only five blocks, not nine. This is why data is cut into packets.',
      async run(s, a) { s.hide('one');
        for (let p = 1; p < 3; p++) for (let l = 0; l < 3; l++) { s.show('b' + p + l); await s.wait(250, a); }
        s.show('three'); } },
    { text: 'Compare the others. In a circuit, after setup, bits flow straight through the switches with no waiting. In old <b>message switching</b>, the whole message, not a packet, is stored at every hop, which is the slowest.',
      run(s) { showAll(s, ['cmpC', 'cmpM']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'whyinternet',
  title: 'Why the Internet uses packet switching: bursty data, more users, survives failures',
  build(s) {
    s.tag('t1', 400, 30, 'Internet traffic is bursty: short bursts, long gaps', 'title');
    s.tag('r1', 85, 100, 'You browsing', 'plain');
    s.tag('r2', 85, 160, 'Circuit', 'plain');
    s.tag('r3', 85, 220, 'Packet', 'plain');
    const B = [[200, 40], [330, 24], [520, 60], [660, 20]];
    B.forEach(([x, w], i) => { s.bar('u' + i, x, 100, w, 28, '', GREEN); s.bar('p' + i, x, 220, w, 28, '', BLUE); });
    s.bar('cfull', 450, 160, 580, 28, '', '#475569');
    s.tag('cnote', 450, 190, 'Circuit: reserved the whole time, mostly empty', 'plain');
    B.forEach(([x, w], i) => s.bar('cu' + i, x, 160, w, 20, '', GREEN));
    s.tag('pnote', 450, 258, 'The link is used only during bursts · others use the gaps', 'good');
    // users example
    s.tag('hdr', 400, 170, 'Link: 1 Mbps · each user needs 100 kbps while active · active 10% of the time', 'note');
    s.area('ca', 210, 300, 360, 170, 'Circuit switching', '');
    s.area('pa', 590, 300, 360, 170, 'Packet switching', '');
    s.tag('c10', 210, 280, '👤👤👤👤👤👤👤👤👤👤', 'plain');
    s.tag('c10t', 210, 330, '10 users at most (10 × 100 kbps)', '');
    s.tag('pu1', 590, 255, '👤👤👤👤👤👤👤👤👤👤👤👤', 'plain');
    s.tag('pu2', 590, 280, '👤👤👤👤👤👤👤👤👤👤👤👤', 'plain');
    s.tag('pu3', 590, 305, '👤👤👤👤👤👤👤👤👤👤👤', 'plain');
    ['c10', 'pu1', 'pu2', 'pu3'].forEach(id => { s.items[id].g.querySelector('text').style.fontSize = '20px'; });
    s.tag('p35', 590, 340, '35 users · more than 10 active at once: ~0.04%', 'good');
    s.tag('src', 400, 403, 'Classic example from the Kurose & Ross textbook', 'plain');
    // failure demo
    s.node('X', 110, 210, '💻', 'A', SM);
    s.node('Q1', 270, 210, '📡', 'Router 1', SM);
    s.node('Q2', 420, 120, '📡', 'Router 2', SM);
    s.node('Q3', 420, 300, '📡', 'Router 3', SM);
    s.node('Q4', 570, 210, '📡', 'Router 4', SM);
    s.node('Y', 720, 210, '🖥️', 'B', SM);
    [['f1', 'X', 'Q1'], ['f2', 'Q1', 'Q2'], ['f3', 'Q1', 'Q3'], ['f4', 'Q2', 'Q4'], ['f5', 'Q3', 'Q4'], ['f6', 'Q4', 'Y']].forEach(([id, a, b]) => s.link(id, a, b));
    s.tag('cut', 507, 150, '✂ broken', 'bad');
    s.tag('t2', 400, 40, 'A link breaks → routers simply send packets another way', 'good');
    [1, 2, 3].forEach(i => s.packet('g' + i, String(i), BLUE));
    s.tag('drop', 400, 395, 'A circuit through that link would cut off the call', 'bad');
    s.tag('price', 400, 395, 'The price: delay varies, packets can be lost → buffers and TCP handle it', 'note');
  },
  steps: [
    { text: 'Why did the Internet choose packet switching? First, Internet traffic is <b>bursty</b>. You click, a page loads in a short burst, and then you read for a long time. A circuit would stay reserved through all those gaps, mostly empty.',
      run(s) { showAll(s, ['t1', 'r1', 'r2', 'cfull', 'cnote', 'u0', 'u1', 'u2', 'u3', 'cu0', 'cu1', 'cu2', 'cu3']); } },
    { text: 'With packet switching, the link is used only during the bursts. In the gaps, other people\'s packets use it. Nothing sits reserved and idle.',
      run(s) { showAll(s, ['r3', 'p0', 'p1', 'p2', 'p3', 'pnote']); } },
    { text: 'A textbook example. A link of one megabit per second. Each user needs one hundred kilobits per second, but is active only ten percent of the time. Circuits can serve only <b>ten</b> users. Packet switching can serve about <b>thirty five</b>, because it is very unlikely that more than ten talk at once.',
      run(s) { hideAll(s, ['t1', 'r1', 'r2', 'r3', 'cfull', 'cnote', 'pnote', 'u0', 'u1', 'u2', 'u3', 'cu0', 'cu1', 'cu2', 'cu3', 'p0', 'p1', 'p2', 'p3']);
        showAll(s, ['hdr', 'ca', 'pa', 'c10', 'c10t', 'pu1', 'pu2', 'pu3', 'p35', 'src']); } },
    { text: 'Second, it <b>survives failures</b>. If a link breaks, routers just send the next packets another way. No call has to be set up again. A circuit through that broken link would simply be cut off.',
      async run(s, a) { hideAll(s, ['hdr', 'ca', 'pa', 'c10', 'c10t', 'pu1', 'pu2', 'pu3', 'p35', 'src']);
        showAll(s, ['X', 'Q1', 'Q2', 'Q3', 'Q4', 'Y', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'cut', 't2']); paint(s, 'f4', RED);
        await Promise.all([1, 2, 3].map(async i => { await s.wait((i - 1) * 500, a); s.at('g' + i, 'X'); s.show('g' + i); await s.move('g' + i, ['X', 'Q1', 'Q3', 'Q4', 'Y'], 2200, a); s.hide('g' + i); }));
        s.show('drop'); s.hl('Y'); } },
    { text: 'The price of packet switching: the delay is not fixed, and packets can be lost or arrive out of order. Video apps hide this with small buffers, and TCP resends lost data. The Internet accepted this price for efficiency and robustness.',
      run(s) { s.hl('Y', false); s.hide('drop'); [1, 2, 3].forEach(i => s.hide('g' + i)); s.show('price'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'vcdatagram',
  title: 'Two kinds of packet switching: datagram vs virtual circuit',
  build(s) {
    s.node('A', 80, 210, '💻', 'A', SM);
    s.node('R1', 250, 210, '📡', 'R1', SM);
    s.node('R2', 400, 110, '📡', 'R2', SM);
    s.node('R3', 400, 310, '📡', 'R3', SM);
    s.node('R4', 550, 210, '📡', 'R4', SM);
    s.node('B', 720, 210, '🖥️', 'B', SM);
    [['l1', 'A', 'R1'], ['l2', 'R1', 'R2'], ['l3', 'R1', 'R3'], ['l4', 'R2', 'R4'], ['l5', 'R3', 'R4'], ['l6', 'R4', 'B']].forEach(([id, a, b]) => s.link(id, a, b));
    s.tag('title', 400, 30, 'Datagram: every packet travels on its own (the Internet, IP)', 'title');
    [1, 2, 3].forEach(i => s.packet('d' + i, 'B·' + i, BLUE));
    s.tag('dnote', 400, 395, 'Full address in every packet · no setup · may arrive out of order', 'note');
    s.packet('su', 'Setup', AMBER);
    s.tag('t1', 195, 300, 'R1: VC 7 → R2', '');
    s.tag('t2', 400, 62, 'R2: VC 7 → R4', '');
    s.tag('t4', 625, 300, 'R4: VC 7 → B', '');
    [1, 2, 3].forEach(i => s.packet('v' + i, 'VC7·' + i, GREEN));
    s.packet('o', 'other', ORANGE);
    s.tag('vnote', 400, 395, 'Same path · in order · short VC number · links still shared', 'good');
    s.tag('ex', 400, 395, 'Virtual circuits: X.25, Frame Relay, ATM · The Internet (IP) uses datagrams', 'note');
  },
  steps: [
    { text: 'Packet switching comes in two styles. The first is <b>datagram</b>. Each packet carries the full destination address and is routed on its own. There is no setup, so packets may take different paths and arrive out of order. The Internet\'s IP works this way.',
      async run(s, a) { showAll(s, ['A', 'R1', 'R2', 'R3', 'R4', 'B', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'title']);
        const P = { 1: [['A', 'R1', 'R2', 'R4', 'B', [700, 150]], 0, 2600], 2: [['A', 'R1', 'R3', 'R4', 'B', [650, 150]], 300, 1900], 3: [['A', 'R1', 'R2', 'R4', 'B', [750, 150]], 600, 2600] };
        await Promise.all([1, 2, 3].map(async i => { const [path, d, ms] = P[i]; await s.wait(d, a); s.at('d' + i, 'A'); s.show('d' + i); await s.move('d' + i, path, ms, a); }));
        s.show('dnote'); } },
    { text: 'The second style is the <b>virtual circuit</b>. Before sending data, a setup message picks <b>one path</b>. Each router on the way writes a small table entry: packets with label seven go to this next link.',
      async run(s, a) { hideAll(s, ['d1', 'd2', 'd3', 'dnote']); s.setText('title', 'Virtual circuit: set up one path first, then every packet follows it');
        s.at('su', 'A'); s.show('su');
        for (const [from, to, ln, tb] of [['A', 'R1', 'l1', 't1'], ['R1', 'R2', 'l2', 't2'], ['R2', 'R4', 'l4', 't4'], ['R4', 'B', 'l6', null]]) {
          await s.move('su', [from, to], 650, a); s.hl(ln); if (tb) s.show(tb);
        }
        s.hide('su'); } },
    { text: 'Now every data packet carries only the short label, follows the <b>same path</b>, and arrives <b>in order</b>. But it is still packet switching: the links are shared with other traffic, and packets can still queue.',
      async run(s, a) { s.hide('su');
        await Promise.all([
          ...[1, 2, 3].map(async i => { await s.wait((i - 1) * 450, a); s.at('v' + i, 'A'); s.show('v' + i); await s.move('v' + i, ['A', 'R1', 'R2', 'R4', 'B', [590 + i * 56, 150]], 2400, a); }),
          (async () => { await s.wait(500, a); s.at('o', 'R1'); s.show('o'); await s.move('o', ['R1', 'R2', 'R4'], 1600, a); s.hide('o'); })(),
        ]);
        s.show('vnote'); } },
    { text: 'When the transfer ends, the virtual circuit is torn down. Old networks such as Frame Relay and ATM used virtual circuits. The Internet uses datagrams. Even TCP, which is connection oriented, runs over datagram IP. The routers do not keep any TCP connection state.',
      run(s) { s.hide('o'); s.hide('vnote'); s.show('ex'); ['l1', 'l2', 'l4', 'l6'].forEach(l => s.hl(l, false)); ['t1', 't2', 't4'].forEach(t => s.hide(t)); } },
  ]
},

];
