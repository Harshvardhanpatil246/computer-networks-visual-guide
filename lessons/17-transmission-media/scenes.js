/* Lesson 17: Transmission Media (wired vs wireless): animated scenes
 * Signal-strength bars in the attenuation scene are an illustration, not measured values.
 * Cable figures (Cat5e / Cat6 / Cat6a, fibre core sizes) are checked against reference pages; see the lesson notes.
 */
const SM = { w: 80, h: 60, iconSize: 28 };            // small node
const XS = { w: 60, h: 50, iconSize: 24 };            // extra-small node (icon only)
// Colour a line drawn with s.link (the engine draws all links in one colour)
const paint = (s, id, c) => { s.items[id].g.style.stroke = c; };
// Zig-zag path of light bouncing inside the fibre core
const ZZ = [[140, 140], [210, 112], [290, 168], [370, 112], [450, 168], [530, 112], [610, 168], [700, 140]];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'overview',
  title: 'What is a transmission medium? Guided (wired) vs unguided (wireless)',
  build(s) {
    s.node('snd', 90, 115, '💻', 'Sender', SM);
    s.node('rcv', 710, 115, '🖥️', 'Receiver', SM);
    s.link('path', [132, 115], [668, 115]);
    s.packet('bits', '1 0 1 1 0', '#fbbf24');
    s.tag('pl', 400, 35, 'Physical layer (Layer 1): bits → signals on a medium', 'note');
    s.tag('def', 400, 160, 'Transmission medium = the physical path the signal travels on', 'good');
    s.tag('g', 220, 222, 'Guided (wired)', 'title');
    s.tag('u', 580, 222, 'Unguided (wireless)', 'title');
    [['tp', 110, 'Twisted pair', '#b45309'], ['cx', 220, 'Coaxial', '#475569'], ['fo', 330, 'Fibre optic', '#0e7490']]
      .forEach(([id, x, l, c]) => s.bar(id, x, 270, 104, 36, l, c));
    [['ra', 470, 'Radio', '#7c3aed'], ['mw', 580, 'Microwave', '#be185d'], ['ir', 690, 'Infrared', '#b91c1c']]
      .forEach(([id, x, l, c]) => s.bar(id, x, 270, 104, 36, l, c));
    s.tag('gs', 220, 322, '⚡ electric signals in copper · 💡 light in glass', 'plain');
    s.tag('gs2', 220, 350, 'The signal stays inside the cable', 'plain');
    s.tag('us', 580, 322, '📡 electromagnetic waves through air or space', 'plain');
    s.tag('us2', 580, 350, 'No cable: the signal spreads out', 'plain');
    s.tag('sum', 400, 393, 'Wired: fast, secure, stable  ·  Wireless: mobile, easy to set up', 'good');
  },
  steps: [
    { text: 'Every network needs a path for the signal. A <b>transmission medium</b> is that physical path between a sender and a receiver. It can be a cable, or just the air.',
      async run(s, a) { ['snd', 'rcv', 'path', 'def'].forEach(n => s.show(n));
        s.at('bits', 'snd'); s.show('bits'); await s.move('bits', ['snd', 'rcv'], 1800, a); s.hide('bits'); } },
    { text: 'It belongs to the <b>Physical layer</b>, layer 1, from Lessons 1 and 6. That layer turns bits into signals: electric pulses, flashes of light, or radio waves.',
      run(s) { s.hide('bits'); s.show('pl'); s.hl('path'); } },
    { text: 'There are two kinds of media. <b>Guided</b>, or wired, media keep the signal inside a cable. The three you must know are <b>twisted pair</b>, <b>coaxial cable</b> and <b>fibre optic</b>.',
      run(s) { s.hl('path', false); ['g', 'tp', 'cx', 'fo', 'gs', 'gs2'].forEach(n => s.show(n)); } },
    { text: '<b>Unguided</b>, or wireless, media send the signal through air or space, with no cable. The three types are <b>radio waves</b>, <b>microwaves</b> and <b>infrared</b>.',
      run(s) { ['u', 'ra', 'mw', 'ir', 'us', 'us2'].forEach(n => s.show(n)); } },
    { text: 'Wired media give speed, security and stability. Wireless media give freedom to move. Real networks use both: your phone reaches the router by Wi-Fi, and the router connects onward by cable.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'twisted',
  title: 'Twisted pair: why twisting the wires cancels noise',
  build(s) {
    s.node('emi', 400, 42, '⚡', '', { w: 56, h: 44, iconSize: 24 });
    s.tag('emiT', 590, 42, 'Noise source: motor, power cable (EMI)', 'note');
    // Straight pair
    s.tag('st', 115, 115, 'Straight wires', 'title');
    s.link('sa', [210, 100], [700, 100]); s.link('sb', [210, 130], [700, 130]);
    paint(s, 'sa', '#f97316'); paint(s, 'sb', '#e2e8f0');
    s.tag('sr', 455, 165, 'Wire A gets more noise than wire B → data corrupted ✖', 'bad');
    // Twisted pair: the two wires swap places every 50 px
    s.tag('tt', 115, 255, 'Twisted pair', 'title');
    for (let i = 0; i < 10; i++) {
      const x1 = 210 + i * 49, x2 = x1 + 49, up = i % 2 === 0;
      s.link('ta' + i, [x1, up ? 235 : 275], [x2, up ? 275 : 235]); paint(s, 'ta' + i, '#f97316');
      s.link('tb' + i, [x1, up ? 275 : 235], [x2, up ? 235 : 275]); paint(s, 'tb' + i, '#e2e8f0');
    }
    s.tag('tr', 455, 308, 'Both wires get equal noise → receiver takes the difference → noise cancels ✔', 'good');
    ['n1', 'n2', 'n3', 'n4'].forEach(n => s.packet(n, '⚡ noise', '#fbbf24'));
    s.tag('utp', 215, 352, 'UTP: no shield · cheap · homes, offices', '');
    s.tag('stp', 590, 352, 'STP: foil or braid shield · high-EMI places', '');
    s.tag('cat', 400, 393, 'Cat5e 1 Gbps · Cat6 10 Gbps up to 55 m · Cat6a 10 Gbps up to 100 m · plug: RJ-45', 'note');
  },
  steps: [
    { text: 'A <b>twisted pair</b> cable carries data as electric signals on copper wires, arranged in pairs. Nearby motors and power cables create <b>electromagnetic interference</b>, which is a kind of noise.',
      run(s) { ['emi', 'emiT', 'st', 'sa', 'sb'].forEach(n => s.show(n)); } },
    { text: 'If the two wires run straight, side by side, the wire closer to the noise picks up <b>more</b> of it. The two wires no longer match, and the data gets corrupted.',
      async run(s, a) { s.at('n1', 'emi'); s.at('n2', 'emi'); s.show('n1'); s.show('n2');
        await Promise.all([s.move('n1', ['emi', [330, 96]], 1300, a), s.move('n2', ['emi', [500, 96]], 1300, a)]);
        s.hide('n1'); s.hide('n2'); s.hl('sa'); s.show('sr'); } },
    { text: 'Now <b>twist</b> the two wires around each other. Along the cable, each wire keeps swapping places, so on average <b>both wires pick up the same noise</b>.',
      async run(s, a) { s.hide('n1'); s.hide('n2'); s.hl('sa', false); s.show('tt');
        for (let i = 0; i < 10; i++) { s.show('ta' + i); s.show('tb' + i); }
        s.at('n3', 'emi'); s.at('n4', 'emi'); s.show('n3'); s.show('n4');
        await Promise.all([s.move('n3', ['emi', [308, 230]], 1500, a), s.move('n4', ['emi', [455, 230]], 1500, a)]);
        s.hide('n3'); s.hide('n4'); } },
    { text: 'The receiver reads the <b>difference</b> between the two wires, so equal noise on both cancels out. Twisting also reduces <b>crosstalk</b>, which is noise leaking from one pair into the pair next to it.',
      run(s) { s.hide('n3'); s.hide('n4'); s.show('tr'); } },
    { text: '<b>UTP</b> means unshielded twisted pair. It has no metal shield, it is cheap, and it is used for most home and office Ethernet. <b>STP</b>, shielded twisted pair, adds foil or braid for places with heavy interference.',
      run(s) { s.show('utp'); s.show('stp'); } },
    { text: 'Ethernet cables come in categories. Cat 5e commonly runs at 1 gigabit per second. Cat 6 can reach 10 gigabits, but only up to 55 metres. Cat 6a reaches 10 gigabits over the full 100 metres. The plug at the end is called <b>RJ-45</b>.',
      run(s) { s.show('cat'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fibre',
  title: 'Fibre optic: light bouncing inside the core (total internal reflection)',
  build(s) {
    s.tag('bits', 420, 28, 'Light ON = 1  ·  Light OFF = 0', 'note');
    s.node('las', 78, 140, '🔦', 'Laser / LED', SM);
    s.node('det', 750, 140, '👁️', 'Detector', { w: 64, h: 60, iconSize: 26 });
    s.bar('cl1', 420, 90, 560, 30, 'cladding (glass)', '#334155');
    s.bar('cl2', 420, 190, 560, 30, 'cladding (glass)', '#334155');
    s.bar('core', 420, 140, 560, 70, '', '#0b3b5c');
    s.tag('coreL', 290, 124, 'core');
    ZZ.forEach((pt, i) => { if (i) { s.link('z' + i, ZZ[i - 1], pt, { dashed: true }); paint(s, 'z' + i, '#fde047'); } });
    s.tag('struct', 420, 245, 'Core (thin glass) → cladding (glass) → protective jacket', '');
    s.tag('tir', 420, 245, 'Hits the edge at a shallow angle → reflected back fully: total internal reflection', 'good');
    s.tag('ri', 420, 276, 'The core has a higher refractive index than the cladding, so light stays in the core', 'plain');
    s.tag('ben', 420, 245, 'Huge bandwidth · low loss over long distance · immune to EMI · hard to tap', 'good');
    s.tag('ben2', 420, 276, 'But: costlier to install, fragile, needs special tools to join', 'plain');
    s.packet('lt', '💡', '#fde047');
    // Multi-mode vs single-mode
    s.tag('mmT', 80, 320, 'Multi-mode', 'title');
    s.link('mm1', [160, 300], [585, 300]); s.link('mm2', [160, 340], [585, 340]);
    s.tag('mmI', 708, 320, 'wide core · LED · short', '');
    s.packet('m1', '1', '#fb923c'); s.packet('m2', '1', '#fde047');
    s.tag('mmX', 380, 362, 'different paths arrive at different times → signal smears', 'plain');
    s.tag('smT', 80, 392, 'Single-mode', 'title');
    s.link('sm1', [160, 384], [585, 384]); s.link('sm2', [160, 400], [585, 400]);
    s.tag('smI', 708, 392, 'thin core · laser · km', '');
    s.packet('s1', '1', '#fde047');
    ['mm1', 'mm2', 'sm1', 'sm2'].forEach(n => paint(s, n, '#22d3ee'));
  },
  steps: [
    { text: '<b>Fibre optic</b> cable carries data as <b>light</b>. A laser or LED flashes on and off very fast. Light on means one, and light off means zero.',
      async run(s, a) { ['bits', 'las', 'det', 'cl1', 'cl2', 'core'].forEach(n => s.show(n));
        s.at('lt', [140, 140]); s.show('lt'); await s.move('lt', [[140, 140], [700, 140]], 1500, a); s.hide('lt'); } },
    { text: 'The thin glass centre is the <b>core</b>. Around it is the <b>cladding</b>, another layer of glass. Outside that is a protective jacket.',
      run(s) { s.hide('lt'); s.hl('core'); s.show('coreL'); s.show('struct'); } },
    { text: 'The light travels by bouncing. When it hits the edge of the core at a shallow angle, all of it is reflected back in. This is called <b>total internal reflection</b>, and it keeps the light trapped in the core.',
      async run(s, a) { s.hl('core', false); s.hide('struct'); s.show('tir'); s.show('ri');
        s.at('lt', [140, 140]); s.show('lt');
        await s.move('lt', ZZ, 3200, a);
        s.hide('lt'); s.hl('det'); for (let i = 1; i < ZZ.length; i++) s.show('z' + i); } },
    { text: '<b>Multi-mode</b> fibre has a wider core, so the light takes many paths. Paths of different lengths arrive at different times, and the signal smears. So it is used for short links, inside a building or a data centre.',
      async run(s, a) { s.hide('lt'); s.hl('det', false); ['mmT', 'mm1', 'mm2', 'mmI', 'mmX'].forEach(n => s.show(n));
        s.at('m1', [160, 320]); s.at('m2', [160, 320]); s.show('m1'); s.show('m2');
        await Promise.all([
          s.move('m1', [[160, 320], [215, 305], [270, 335], [325, 305], [380, 335], [435, 305], [490, 335], [545, 305], [565, 320]], 3000, a),
          s.move('m2', [[160, 320], [565, 320]], 1700, a)]); } },
    { text: '<b>Single-mode</b> fibre has a very thin core, only about 8 to 10 micrometres wide, so light takes one straight path. It is used with lasers for long distances, many kilometres, up to the undersea cables between countries.',
      async run(s, a) { s.at('m1', [565, 320]); s.at('m2', [565, 320]); ['smT', 'sm1', 'sm2', 'smI'].forEach(n => s.show(n));
        s.at('s1', [160, 392]); s.show('s1'); await s.move('s1', [[160, 392], [565, 392]], 1600, a); } },
    { text: 'Light is not affected by electrical noise, so fibre is <b>immune to electromagnetic interference</b>. It has huge bandwidth and low loss. The costs: it is more expensive to install, and it needs special tools to join.',
      run(s) { s.hide('tir'); s.hide('ri'); s.show('ben'); s.show('ben2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'atten',
  title: 'Attenuation and noise: the signal fades with distance, a repeater restores it',
  build(s) {
    const COL = ['#22c55e', '#84cc16', '#eab308', '#f59e0b', '#f97316', '#ef4444'];
    // Row 1: long cable, no repeater
    s.tag('r1', 400, 26, 'Long cable, no repeater', 'title');
    s.node('a1', 60, 140, '💻', '', XS); s.node('b1', 740, 140, '🖥️', '', XS);
    s.link('c1', [92, 140], [708, 140]);
    [80, 58, 42, 30, 21, 14].forEach((h, i) => s.bar('h' + i, 160 + i * 96, 136 - h / 2, 36, h, '', COL[i]));
    s.tag('s0', 160, 162, 'strong', 'plain'); s.tag('s5', 640, 162, 'too weak', 'plain');
    s.packet('p1', '1 0 1 1', '#38bdf8');
    s.tag('nz', 300, 196, '〰 noise adds up along the way', 'note');
    s.tag('x1', 620, 196, '✖ receiver can\'t read it', 'bad');
    s.tag('bw', 400, 196, 'Bandwidth = the most data a medium can carry per second', 'note');
    // Row 2: same cable with a repeater
    s.tag('r2', 400, 232, 'Same cable with a repeater in the middle (Lesson 16)', 'title');
    s.node('a2', 60, 345, '💻', '', XS); s.node('b2', 740, 345, '🖥️', '', XS);
    s.node('rep', 400, 345, '🔁', '', { w: 64, h: 50, iconSize: 24 });
    s.link('c2a', [92, 345], [368, 345]); s.link('c2b', [432, 345], [708, 345]);
    [80, 58, 42].forEach((h, i) => { s.bar('k' + i, 150 + i * 85, 341 - h / 2, 36, h, '', COL[i]); s.bar('m' + i, 490 + i * 85, 341 - h / 2, 36, h, '', COL[i]); });
    s.packet('p2', '1 0 1 1', '#38bdf8');
    s.tag('regen', 400, 393, 'The repeater regenerates a clean, full-strength signal', 'good');
  },
  steps: [
    { text: '<b>Attenuation</b> means a signal gets weaker as it travels. Copper, glass and air all lose some energy along the way. The longer the path, the weaker the signal.',
      async run(s, a) { ['r1', 'a1', 'b1', 'c1', 's0', 's5'].forEach(n => s.show(n));
        for (let i = 0; i < 6; i++) { s.show('h' + i); await s.wait(220, a); } } },
    { text: '<b>Noise</b> is unwanted signal added on the way, from interference, other cables, or even heat. When the signal becomes too weak, the noise wins, and the receiver cannot tell ones from zeros.',
      async run(s, a) { s.show('nz'); s.setText('p1', '1 0 1 1'); s.at('p1', 'a1'); s.show('p1');
        await s.move('p1', ['a1', [400, 140]], 1300, a); s.setText('p1', '1 0 ? 1');
        await s.move('p1', [[400, 140], 'b1', [740, 100]], 1400, a); s.setText('p1', '? ? ? ?'); s.show('x1'); } },
    { text: 'The fix is a <b>repeater</b>, from Lesson 16. It receives the weak signal and regenerates it at full strength, so the data can go further. This is why twisted pair Ethernet has a limit of 100 metres per cable run.',
      run(s) { ['r2', 'a2', 'b2', 'rep', 'c2a', 'c2b'].forEach(n => s.show(n)); for (let i = 0; i < 3; i++) { s.show('k' + i); s.show('m' + i); } s.hl('rep'); } },
    { text: 'Watch the signal: weak before the repeater, clean and strong after it. Fibre has much lower attenuation than copper, so it can run for kilometres before the signal needs a boost.',
      async run(s, a) { s.setText('p2', '1 0 1 1'); s.at('p2', 'a2'); s.show('p2');
        await s.move('p2', ['a2', 'rep'], 1400, a); s.setText('p2', '1 0 1 1 ✔');
        await s.move('p2', ['rep', 'b2', [740, 305]], 1500, a); s.hl('rep', false); s.show('regen'); } },
    { text: 'One more key term: <b>bandwidth</b>, the maximum amount of data a medium can carry per second. Among common media, fibre has the highest bandwidth.',
      run(s) { s.hl('rep', false); s.hide('nz'); s.hide('x1'); s.show('bw'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'wireless',
  title: 'Radio vs microwave vs infrared: range, walls and line of sight',
  build(s) {
    s.link('d1', [265, 50], [265, 375], { dashed: true }); s.link('d2', [530, 50], [530, 375], { dashed: true });
    s.tag('tR', 135, 26, '📻 Radio waves', 'title');
    s.tag('tM', 398, 26, '📡 Microwaves', 'title');
    s.tag('tI', 662, 26, '🔦 Infrared', 'title');
    // Radio
    s.ring('rg', 115, 180, 104, '', '#7c3aed');
    s.node('wr', 100, 180, '📶', 'Wi-Fi router', { w: 70, h: 56, iconSize: 26 });
    s.bar('wall1', 178, 180, 10, 110, '', '#94a3b8');
    s.node('ph', 228, 180, '📱', '', { w: 44, h: 50, iconSize: 22 });
    ['w1', 'w2', 'w3'].forEach(n => s.packet(n, '〰', '#c4b5fd'));
    s.tag('r1', 135, 305, 'Spreads in all directions', 'plain');
    s.tag('r2', 135, 328, 'Goes through walls', 'plain');
    s.tag('r3', 135, 351, 'Wi-Fi · mobile · Bluetooth · FM', 'plain');
    // Microwave
    s.node('sat', 398, 85, '🛰️', '', { w: 56, h: 48, iconSize: 24 });
    s.node('tA', 310, 225, '🗼', 'Tower', { w: 48, h: 56, iconSize: 26 });
    s.node('tB', 488, 225, '📡', 'Dish', { w: 48, h: 56, iconSize: 26 });
    s.packet('b1', 'beam', '#f9a8d4'); s.packet('b2', 'beam', '#f9a8d4');
    s.tag('m1', 398, 305, 'Narrow straight beam', 'plain');
    s.tag('m2', 398, 328, 'Needs line of sight', 'plain');
    s.tag('m3', 398, 351, 'Tower links · satellite links', 'plain');
    // Infrared
    s.node('rm', 578, 180, '🔘', 'Remote', XS);
    s.node('tv', 745, 180, '📺', 'TV', XS);
    s.bar('wall2', 662, 180, 10, 110, '', '#94a3b8');
    s.packet('ir', 'IR', '#f87171');
    s.tag('blk', 662, 252, '✖ blocked', 'bad');
    s.tag('i1', 662, 305, 'Short range, line of sight', 'plain');
    s.tag('i2', 662, 328, 'Cannot pass through walls', 'plain');
    s.tag('i3', 662, 351, 'TV remote · some sensors', 'plain');
    s.tag('sum', 400, 395, 'Lower frequency → longer range, passes walls  ·  Higher frequency → needs line of sight', 'good');
  },
  steps: [
    { text: '<b>Radio waves</b> spread out in <b>all directions</b>, and they can pass through walls. That is why your phone gets Wi-Fi in the next room. Wi-Fi, mobile networks, Bluetooth and FM radio all use radio waves.',
      async run(s, a) { ['d1', 'd2', 'tR', 'rg', 'wr', 'wall1', 'ph', 'r1', 'r2', 'r3'].forEach(n => s.show(n));
        ['w1', 'w2', 'w3'].forEach(n => { s.at(n, 'wr'); s.show(n); });
        await Promise.all([s.move('w1', ['wr', 'ph'], 1600, a), s.move('w2', ['wr', [100, 96]], 1600, a), s.move('w3', ['wr', [60, 262]], 1600, a)]);
        ['w1', 'w2', 'w3'].forEach(n => s.hide(n)); s.hl('ph'); } },
    { text: '<b>Microwaves</b> have a higher frequency. They travel in a narrow, straight beam, so the two dish antennas must see each other. This is called <b>line of sight</b>. Towers are built tall because the Earth curves.',
      async run(s, a) { ['w1', 'w2', 'w3'].forEach(n => s.hide(n)); s.hl('ph', false); ['tM', 'tA', 'tB', 'm1', 'm2', 'm3'].forEach(n => s.show(n));
        s.at('b1', 'tA'); s.show('b1'); await s.move('b1', ['tA', 'tB'], 1500, a); s.hide('b1'); } },
    { text: 'A <b>satellite</b> is a microwave relay in the sky. A dish sends the signal up, and the satellite sends it back down to a far place, like a remote village or a ship at sea.',
      async run(s, a) { s.hide('b1'); s.show('sat'); s.at('b2', 'tA'); s.show('b2');
        await s.move('b2', ['tA', 'sat', 'tB'], 2200, a); s.hide('b2'); s.hl('tB'); } },
    { text: '<b>Infrared</b> has an even higher frequency. It works only over a short distance and in line of sight, like your TV remote.',
      async run(s, a) { s.hide('b2'); s.hl('tB', false); ['tI', 'rm', 'tv', 'i1', 'i2', 'i3'].forEach(n => s.show(n));
        s.at('ir', 'rm'); s.show('ir'); await s.move('ir', ['rm', 'tv'], 1400, a); s.hide('ir'); s.hl('tv'); } },
    { text: 'Put a wall in the way, and infrared is blocked completely. That is also a small security plus: the signal stays inside the room.',
      async run(s, a) { s.hl('tv', false); s.show('wall2'); s.at('ir', 'rm'); s.show('ir');
        await s.move('ir', ['rm', [646, 180]], 1100, a); s.show('blk'); } },
    { text: 'The pattern to remember: lower frequency travels further and passes through walls. Higher frequency needs line of sight and has a shorter range, but it can carry more data.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'choose',
  title: 'Choosing the right medium: four real scenarios',
  build(s) {
    const R = [
      ['1', 65, '🏢', 'Data-centre backbone between racks', 'Fibre optic', 'Highest bandwidth, long reach, no EMI'],
      ['2', 150, '🖥️', 'Office desks wired to a switch', 'Cat6 twisted pair (UTP)', 'Cheap, easy, up to 100 m per run'],
      ['3', 235, '💻', 'Laptops and phones moving around', 'Wi-Fi (radio waves)', 'Mobility, no cables to the device'],
      ['4', 320, '🏞️', 'Remote village, far from cables', 'Satellite or microwave link', 'No trenches to dig; covers long distances'],
    ];
    R.forEach(([k, y, ic, sc, ans, why]) => {
      s.node('n' + k, 50, y, ic, '', XS);
      s.tag('q' + k, 235, y, sc, '');
      s.link('l' + k, [388, y], [452, y]);
      s.tag('a' + k, 600, y, ans, 'good');
      s.tag('w' + k, 600, y + 27, why, 'plain');
    });
    s.tag('rule', 400, 392, 'Speed + distance → fibre · Low cost in a building → copper · Mobility → wireless', 'note');
  },
  steps: [1, 2, 3, 4].map(k => ({
    text: [
      'Scenario one: the backbone of a data centre, joining racks of servers at very high speed. Choose <b>fibre optic</b>: the highest bandwidth, long reach, and no electrical interference.',
      'Scenario two: office desks connected to a switch in the same building. Choose <b>Cat 6 twisted pair</b>. It is cheap, easy to install, and fine up to 100 metres per cable run.',
      'Scenario three: laptops and phones that move around a campus. Choose <b>Wi-Fi</b>, which uses radio waves. Here, mobility matters more than the last bit of speed.',
      'Scenario four: a remote village in the hills, far from any cable. A <b>satellite</b> or <b>microwave</b> link reaches it without digging long trenches.',
    ][k - 1],
    async run(s, a) {
      for (let j = 1; j < k; j++) ['n', 'q', 'l', 'a', 'w'].forEach(p => s.show(p + j));
      for (let j = 1; j < k; j++) s.hl('n' + j, false);
      ['n', 'q', 'l'].forEach(p => s.show(p + k)); s.hl('n' + k);
      await s.wait(900, a); s.show('a' + k); s.show('w' + k);
    },
  })).concat([
    { text: 'The rule of thumb: for speed and distance, choose fibre. For low cost inside a building, choose copper. For mobility, choose wireless. Most real networks mix all three.',
      run(s) { s.hl('n4', false); s.show('rule'); } },
  ]),
},

];
