/* Lesson 4: Network Topologies: animated scenes */
const SN = { w: 62, h: 52, iconSize: 22 };
const circle = (n, cx, cy, rx, ry, start = -Math.PI / 2) =>
  Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(start + (2 * Math.PI * i) / n), cy + ry * Math.sin(start + (2 * Math.PI * i) / n)]);

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'bus',
  title: 'Bus topology: one shared cable',
  build(s) {
    const X = [130, 265, 400, 535, 670], Y = 200;
    const pts = [60, ...X, 740];
    for (let i = 0; i < pts.length - 1; i++) s.link('seg' + i, [pts[i], Y], [pts[i + 1], Y]);
    s.tag('t1', 45, Y, '⏹', 'plain'); s.tag('t2', 755, Y, '⏹', 'plain');
    s.tag('term', 400, 395, '⏹ Terminators at both ends stop the signal bouncing back', 'plain');
    X.forEach((x, i) => {
      const y = i % 2 ? 315 : 85;
      s.node('pc' + i, x, y, '🖥️', 'PC ' + (i + 1), SN);
      s.link('drop' + i, [x, y + (i % 2 ? -26 : 26)], [x, Y]);
      s.tag('ig' + i, x, i % 2 ? 380 : 22, i === 3 ? '✅ for me!' : 'not for me', i === 3 ? 'good' : 'plain');
    });
    s.packet('sR', 'to PC 4', '#fbbf24'); s.packet('sL', 'to PC 4', '#fbbf24');
    s.packet('c1', 'data', '#38bdf8'); s.packet('c2', 'data', '#f472b6');
    s.tag('boom', 470, 160, '💥 Collision! Both must resend', 'bad');
    s.tag('cut', 335, 240, '✂️ Cable cut', 'bad');
    s.tag('dead', 400, 395, '❌ The whole network stops', 'bad');
  },
  steps: [
    { text: '<b>Bus topology:</b> all devices connect to <b>one main cable</b>, called the backbone. Terminators at both ends stop the signal from bouncing back.',
      async run(s, a) { for (let i = 0; i < 6; i++) s.show('seg' + i); s.show('t1'); s.show('t2'); s.show('term');
        for (let i = 0; i < 5; i++) { s.show('pc' + i); s.show('drop' + i); await s.wait(150, a); } } },
    { text: 'PC 1 sends data to PC 4. The signal travels along the <b>whole cable</b>, so <b>every device receives it</b>. Only PC 4 keeps it; the others ignore it.',
      async run(s, a) { s.hide('term'); s.at('sR', [130, 200]); s.at('sL', [130, 200]); s.show('sR'); s.show('sL');
        await Promise.all([s.move('sR', [[130, 200], [740, 200]], 2200, a), s.move('sL', [[130, 200], [60, 200]], 600, a)]);
        s.hide('sR'); s.hide('sL'); [1, 2, 3, 4].forEach(i => s.show('ig' + i)); } },
    { text: 'If two devices send <b>at the same time</b>, their signals crash into each other. This is a <b>collision</b>, and both must send again. More devices means more collisions.',
      async run(s, a) { [1, 2, 3, 4].forEach(i => s.hide('ig' + i));
        s.at('c1', [265, 200]); s.at('c2', [670, 200]); s.show('c1'); s.show('c2');
        await Promise.all([s.move('c1', [[265, 200], [450, 200]], 1300, a), s.move('c2', [[670, 200], [490, 200]], 1300, a)]);
        s.show('boom'); } },
    { text: 'If the backbone cable <b>breaks anywhere</b>, the <b>whole network stops</b>. Bus is cheap and uses the least cable, but it is fragile, and it is rarely used today.',
      run(s) { s.hide('boom'); s.hide('c1'); s.hide('c2'); s.hide('seg2'); s.show('cut'); s.show('dead'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'star',
  title: 'Star topology: everything through the centre',
  build(s) {
    s.node('sw', 400, 205, '🔀', 'Switch', { w: 84, h: 64, iconSize: 30 });
    s.node('swx', 400, 205, '💥', 'Switch DOWN', { w: 84, h: 64, iconSize: 30 });
    circle(6, 400, 200, 290, 128).forEach(([x, y], i) => { s.node('n' + i, x, y, i === 2 ? '🖨️' : '🖥️', i === 2 ? 'Printer' : 'PC ' + (i + 1), SN); s.link('k' + i, 'n' + i, 'sw'); });
    s.packet('d', 'data', '#38bdf8');
    s.tag('only', 650, 405, '✂️ Only this PC is offline', 'note');
    s.tag('ok', 170, 405, '✅ Everyone else still works', 'good');
    s.tag('all', 400, 405, '❌ Central device failed: everyone is offline', 'bad');
    s.tag('home', 400, 405, '🏠 Your home Wi-Fi works like this: all devices connect to the router', 'note');
  },
  steps: [
    { text: '<b>Star topology:</b> every device connects to <b>one central device</b>, a switch or hub. This is the <b>most common</b> topology today.',
      async run(s, a) { s.show('sw'); for (let i = 0; i < 6; i++) { s.show('n' + i); s.show('k' + i); await s.wait(150, a); } } },
    { text: 'PC 1 sends to PC 5. The data goes <b>through the centre</b>: PC 1 to the switch, then the switch to PC 5.',
      async run(s, a) { s.at('d', 'n0'); s.show('d'); await s.move('d', ['n0', 'sw', 'n4'], 1800, a); s.hide('d'); } },
    { text: 'One cable is cut. <b>Only that device</b> goes offline; everyone else keeps working. Easy to find the fault, and easy to add new devices.',
      async run(s, a) { s.hide('k2'); s.show('only'); s.at('d', 'n5'); s.show('d'); await s.move('d', ['n5', 'sw', 'n1'], 1600, a); s.hide('d'); s.show('ok'); } },
    { text: 'But if the <b>central switch fails</b>, <b>everyone</b> is offline. The centre is a <b>single point of failure</b>, just like the server in Lesson 3.',
      run(s) { s.hide('only'); s.hide('ok'); s.hide('sw'); s.show('swx'); s.show('all'); } },
    { text: 'Your <b>home Wi-Fi</b> is a star: phone, laptop and TV all connect to the router in the middle.',
      run(s) { s.hide('all'); s.hide('swx'); s.show('sw'); s.show('home'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ring',
  title: 'Ring topology: data goes around the circle',
  build(s) {
    const P = circle(6, 400, 200, 230, 130);
    const L = ['A', 'B', 'C', 'D', 'E', 'F'];
    P.forEach(([x, y], i) => s.node('r' + i, x, y, '🖥️', L[i], SN));
    P.forEach((_, i) => s.link('e' + i, 'r' + i, 'r' + ((i + 1) % 6)));
    s.tag('dir', 400, 200, '⟳ one direction', 'note');
    s.packet('data', 'A → D', '#fbbf24');
    s.packet('tok', '🎫 token', '#a78bfa');
    s.tag('pass', 400, 405, 'B and C pass the data on; D keeps a copy', 'plain');
    s.tag('rule', 400, 405, 'Only the device holding the token may send → no collisions', 'good');
    s.tag('brk', 400, 405, '❌ One break stops the whole ring', 'bad');
    s.tag('cut', 0, 0, '✂️', 'bad');
    s.tag('dual', 400, 405, 'Fix: a dual ring (second ring, opposite direction), as in FDDI', 'note');
  },
  steps: [
    { text: '<b>Ring topology:</b> each device connects to <b>exactly two neighbours</b>, forming a circle.',
      async run(s, a) { for (let i = 0; i < 6; i++) { s.show('r' + i); s.show('e' + i); await s.wait(150, a); } } },
    { text: 'Data travels in <b>one direction</b>, passing <b>through each device</b> until it reaches the destination. A sends to D: B and C simply pass it on.',
      async run(s, a) { s.show('dir'); s.at('data', 'r0'); s.show('data'); await s.move('data', ['r0', 'r1', 'r2', 'r3'], 2400, a); s.show('pass'); } },
    { text: 'Many rings use a <b>token</b>: a special message that travels around. <b>Only the device holding the token may send</b>, so there are <b>no collisions</b>. This is called token passing.',
      async run(s, a) { s.hide('pass'); s.hide('data'); s.at('tok', 'r0'); s.show('tok');
        await s.move('tok', ['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r0'], 3600, a); s.show('rule'); } },
    { text: 'The weakness: if <b>one link or device breaks</b>, the circle is broken and the <b>whole ring can stop</b>.',
      run(s) { s.hide('rule'); s.hide('tok'); s.hide('e2'); const it = s.items['e2']; s.at('cut', [it.x, it.y]); s.show('cut'); s.show('brk'); } },
    { text: 'A fix is a <b>dual ring</b>: a second ring in the opposite direction keeps data flowing if one link breaks. Ring networks were common in older Token Ring and FDDI networks.',
      run(s) { s.hide('brk'); s.show('dual'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mesh',
  title: 'Mesh topology: many paths, most reliable',
  build(s) {
    const P = circle(5, 400, 205, 210, 140);
    P.forEach(([x, y], i) => s.node('m' + i, x, y, '🖥️', 'ABCDE'[i], SN));
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { s.link('l' + i + j, 'm' + i, 'm' + j); }
    s.tag('count', 110, 40, 'Links: 0', 'note');
    s.tag('formula', 400, 405, 'Links = n × (n − 1) / 2  →  5 × 4 / 2 = 10', 'big');
    s.tag('cutt', 0, 0, '✂️', 'bad');
    s.tag('alt', 400, 405, '✅ Link A–C broken → data takes A → B → C', 'good');
    s.tag('cost', 690, 40, 'Each device needs 4 ports', 'bad');
    s.tag('use', 400, 405, 'Used where failure is not an option: Internet backbone routers (partial mesh)', 'note');
    s.packet('p', 'data', '#38bdf8');
  },
  steps: [
    { text: '<b>Mesh topology:</b> in a <b>full mesh</b>, every device is connected <b>directly to every other device</b>. Let us count the links for 5 devices.',
      async run(s, a) { for (let i = 0; i < 5; i++) s.show('m' + i); s.show('count'); let c = 0;
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { s.show('l' + i + j); s.setText('count', 'Links: ' + (++c)); await s.wait(220, a); } } },
    { text: 'The rule: links equal <b>n times n minus 1, divided by 2</b>. For 5 devices: 5 times 4, divided by 2, equals <b>10 links</b>. We divide by 2 because each link is shared by two devices.',
      run(s) { s.show('formula'); } },
    { text: 'A sends to C on the direct link. Now that link breaks. No problem: the data simply takes <b>another path</b>, A to B to C. That is why mesh is the <b>most reliable</b> topology.',
      async run(s, a) { s.hide('formula'); s.at('p', 'm0'); s.show('p'); await s.move('p', ['m0', 'm2'], 1200, a);
        s.hide('l02'); const it = s.items['l02']; s.at('cutt', [it.x, it.y]); s.show('cutt');
        s.at('p', 'm0'); await s.move('p', ['m0', 'm1', 'm2'], 1600, a); s.hide('p'); s.show('alt'); } },
    { text: 'The cost: lots of cables, and each device needs <b>n minus 1</b> ports, here 4. With 10 devices you would need 45 links! So full mesh is the <b>most expensive</b>.',
      run(s) { s.hide('alt'); s.show('cost'); } },
    { text: 'A <b>partial mesh</b>, where only important devices are interconnected, is common between routers in the <b>Internet backbone</b> and large WANs.',
      run(s) { s.show('use'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tree',
  title: 'Tree topology: a hierarchy of stars',
  build(s) {
    s.node('root', 400, 55, '🔀', 'Core switch (root)', { w: 76, h: 56, iconSize: 26 });
    s.node('A', 230, 180, '🔀', 'Floor 1 switch', SN); s.node('B', 570, 180, '🔀', 'Floor 2 switch', SN);
    s.node('Ax', 230, 180, '💥', 'Floor 1 switch', SN);
    s.node('rootx', 400, 55, '💥', 'Core switch DOWN', { w: 76, h: 56, iconSize: 26 });
    s.link('rA', 'root', 'A'); s.link('rB', 'root', 'B');
    const leaves = [['a1', 130], ['a2', 230], ['a3', 330], ['b1', 470], ['b2', 570], ['b3', 670]];
    leaves.forEach(([id, x]) => { s.node(id, x, 320, '🖥️', '', { w: 56, h: 46, iconSize: 20 }); s.link('k' + id, id, id[0] === 'a' ? 'A' : 'B'); });
    s.packet('p', 'data', '#38bdf8');
    s.tag('lost', 230, 395, '❌ Floor 1 cut off', 'bad');
    s.tag('fine', 570, 395, '✅ Floor 2 fine', 'good');
    s.tag('iso', 400, 395, 'Floors cannot reach each other; inside one floor still works', 'note');
  },
  steps: [
    { text: '<b>Tree topology:</b> a <b>hierarchy of stars</b>. A root switch connects branch switches, like one per floor, and each branch connects its own devices.',
      async run(s, a) { s.show('root'); await s.wait(200, a); ['A', 'B', 'rA', 'rB'].forEach(n => s.show(n)); await s.wait(300, a);
        ['a1', 'a2', 'a3', 'b1', 'b2', 'b3'].forEach(n => { s.show(n); s.show('k' + n); }); } },
    { text: 'A PC on floor 1 sends to a PC on floor 2. The data goes <b>up the tree</b> to the root, then <b>down</b> the other branch.',
      async run(s, a) { s.at('p', 'a1'); s.show('p'); await s.move('p', ['a1', 'A', 'root', 'B', 'b3'], 2600, a); s.hide('p'); } },
    { text: 'If a <b>branch switch</b> fails, every device <b>below it</b> is cut off, but the other branches keep working.',
      run(s) { s.hide('A'); s.show('Ax'); s.show('lost'); s.show('fine'); } },
    { text: 'If the <b>root</b> fails, the branches <b>cannot talk to each other</b>, though devices on the same floor still can. Tree is easy to expand and common in large organisations and campuses.',
      run(s) { s.hide('Ax'); s.show('A'); s.hide('lost'); s.hide('fine'); s.hide('root'); s.show('rootx'); s.show('iso'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hybrid',
  title: 'Hybrid topology: real networks mix shapes',
  build(s) {
    s.area('offA', 140, 210, 230, 250, 'Office A: star', '');
    s.node('swA', 140, 210, '🔀', 'Switch', SN);
    circle(4, 140, 215, 80, 85, -Math.PI / 4).forEach(([x, y], i) => { s.node('a' + i, x, y, '🖥️', '', { w: 44, h: 38, iconSize: 18 }); s.link('ka' + i, 'a' + i, 'swA'); });
    s.area('offB', 660, 210, 230, 250, 'Office B: star', '');
    s.node('swB', 660, 210, '🔀', 'Switch', SN);
    circle(4, 660, 215, 80, 85, -Math.PI / 4).forEach(([x, y], i) => { s.node('b' + i, x, y, '🖥️', '', { w: 44, h: 38, iconSize: 18 }); s.link('kb' + i, 'b' + i, 'swB'); });
    s.node('R1', 400, 90, '📡', '', { w: 50, h: 44, iconSize: 20 }); s.node('R2', 330, 300, '📡', '', { w: 50, h: 44, iconSize: 20 }); s.node('R3', 470, 300, '📡', '', { w: 50, h: 44, iconSize: 20 });
    s.link('rr1', 'R1', 'R2'); s.link('rr2', 'R2', 'R3'); s.link('rr3', 'R3', 'R1');
    s.link('ua', 'swA', 'R2'); s.link('ub', 'swB', 'R3');
    s.tag('meshT', 400, 210, 'Routers: mesh', 'note');
    s.tag('sum', 400, 395, 'Hybrid = mix of topologies. The Internet is the biggest hybrid.', 'big');
    s.packet('p', 'data', '#38bdf8');
  },
  steps: [
    { text: 'Office A uses a <b>star</b>: its PCs connect to one switch.',
      run(s) { ['offA', 'swA', 'a0', 'a1', 'a2', 'a3', 'ka0', 'ka1', 'ka2', 'ka3'].forEach(n => s.show(n)); } },
    { text: 'Office B, in another city, also uses a <b>star</b>.',
      run(s) { ['offB', 'swB', 'b0', 'b1', 'b2', 'b3', 'kb0', 'kb1', 'kb2', 'kb3'].forEach(n => s.show(n)); } },
    { text: 'The offices are joined through routers connected in a <b>mesh</b>, so there is always a backup path.',
      async run(s, a) { ['R1', 'R2', 'R3', 'rr1', 'rr2', 'rr3', 'meshT', 'ua', 'ub'].forEach(n => s.show(n));
        s.at('p', 'a0'); s.show('p'); await s.move('p', ['a0', 'swA', 'R2', 'R1', 'R3', 'swB', 'b2'], 3000, a); s.hide('p'); } },
    { text: 'Mixing two or more topologies is called a <b>hybrid topology</b>. Most real networks are hybrid, and the <b>Internet</b> is the biggest hybrid of all.',
      run(s) { s.show('sum'); } },
  ]
},

];
