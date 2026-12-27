/* Lesson 12: IPv6 and IPv4 vs IPv6: animated scenes
 * Captions are read aloud, so raw IPv6 addresses and "::" appear only in tags and packets, never in captions.
 * Example addresses use 2001:db8::/32, the range reserved for documentation (RFC 3849).
 */
const GX = i => 85 + i * 90;                 // x of group i in the 8-group row
const CX = i => 130 + i * 90;                // x of the colon after group i
const FULL = ['2001', '0db8', '0000', '0000', '0000', 'ff00', '0042', '8329'];
const GCOL = ['#38bdf8', '#a78bfa', '#5eead4', '#5eead4', '#5eead4', '#fbbf24', '#f472b6', '#86efac'];

function groupRow(s, y) {
  FULL.forEach((g, i) => { s.packet('g' + i, g, GCOL[i]); s.at('g' + i, [GX(i), y]); });
  for (let i = 0; i < 7; i++) s.tag('c' + i, CX(i), y, ':', 'title');
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'runout',
  title: 'Why IPv6? IPv4 addresses ran out',
  build(s) {
    s.tag('t32', 400, 32, 'IPv4 address = 32 bits → 2³² ≈ 4.3 billion addresses', 'big');
    for (let i = 0; i < 10; i++) s.bar('seg' + i, 130 + i * 60, 92, 54, 32, '', '#16a34a');
    s.tag('poolL', 400, 130, 'The pool of free IPv4 addresses', 'plain');
    const dev = [['💻', 'Laptop'], ['📱', 'Phone'], ['📺', 'Smart TV'], ['⌚', 'Watch'], ['📷', 'Camera'], ['🖨️', 'Printer'], ['🚗', 'Car'], ['💡', 'Bulb']];
    dev.forEach(([ic, lb], i) => s.node('d' + i, 105 + i * 84, 200, ic, lb, { w: 62, h: 52, iconSize: 24 }));
    s.tag('cnt', 400, 288, 'Addresses handed out: 0', 'note');
    s.tag('exh', 400, 326, '3 Feb 2011: the central IPv4 pool (IANA) handed out its last blocks', 'bad');
    s.tag('nat', 400, 362, 'Stop-gap: NAT lets many devices share one public IPv4 address (Lesson 14)', 'plain');
    s.tag('fix', 400, 398, 'Real fix: IPv6 → 128-bit addresses', 'good');
  },
  steps: [
    { text: 'Every device on the Internet needs an IP address. An <b>IPv4</b> address is <b>32 bits</b> long, so there are only 2 to the power 32 addresses: about <b>4.3 billion</b> in total.',
      run(s) { s.show('t32'); s.show('poolL'); for (let i = 0; i < 10; i++) s.show('seg' + i); } },
    { text: 'That looked like plenty in the early days. Then came laptops, phones, smart TVs, watches, cameras and even cars, all wanting addresses. Watch the pool empty.',
      async run(s, a) {
        s.show('cnt');
        const used = ['0.4', '0.9', '1.3', '1.7', '2.2', '2.6', '3.0', '3.5', '3.9', '4.3'];
        for (let i = 0; i < 10; i++) {
          if (i < 8) s.show('d' + i);
          s.hide('seg' + i);
          s.setText('cnt', 'Addresses handed out: about ' + used[i] + ' billion' + (i === 9 ? ' (pool empty)' : ''));
          await s.wait(350, a);
        }
      } },
    { text: 'On <b>3 February 2011</b>, the central pool that gives IPv4 blocks to the world\'s regions handed out its last blocks. Most regional registries have run out since then too.',
      run(s) { s.show('exh'); } },
    { text: 'As a stop-gap, <b>NAT</b> lets a whole home or office share <b>one public IPv4 address</b>. It helped a lot, but it is a patch, not a cure. You will learn NAT in Lesson 14.',
      run(s) { s.show('nat'); } },
    { text: 'The real fix is <b>IPv6</b>. Its addresses are <b>128 bits</b> long, which gives an enormous address space, so every device can have its own public address again.',
      run(s) { s.show('fix'); s.hl('fix'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'format',
  title: 'IPv6 address format: 8 groups of 4 hex digits',
  build(s) {
    s.tag('ttl', 400, 30, 'An IPv6 address: 8 groups of 4 hex digits, separated by colons', 'title');
    groupRow(s, 95);
    for (let i = 0; i < 8; i++) s.tag('b' + i, GX(i), 133, '16 bits', 'plain');
    s.tag('tot', 400, 180, '8 groups × 16 bits = 128 bits', 'big');
    s.tag('hex1', 400, 240, 'Hexadecimal digits: 0 1 2 3 4 5 6 7 8 9 a b c d e f   (a = 10 … f = 15)', 'note');
    s.tag('hex2', 400, 280, 'One hex digit = 4 bits:   0 = 0000,   8 = 1000,   f = 1111', 'plain');
    s.tag('v4', 400, 330, 'IPv4 for comparison: 192.168.1.10 → 4 decimal numbers with dots, 32 bits', 'plain');
    s.tag('n4', 400, 245, 'IPv4: 2³² = 4,294,967,296 addresses', 'plain');
    s.tag('n6', 400, 290, 'IPv6: 2¹²⁸ = 340,282,366,920,938,463,463,374,607,431,768,211,456', 'good');
    s.tag('ratio', 400, 335, 'That is 2⁹⁶ times more: about 79 thousand trillion trillion IPv6 addresses per IPv4 address', 'plain');
    s.tag('dig', 400, 375, 'A 39-digit number (about 3.4 × 10³⁸)', 'note');
  },
  steps: [
    { text: 'An <b>IPv6 address</b> is <b>128 bits</b> long. It is written as <b>8 groups</b>, separated by <b>colons</b>.',
      run(s) { s.show('ttl'); for (let i = 0; i < 8; i++) s.show('g' + i); for (let i = 0; i < 7; i++) s.show('c' + i); } },
    { text: 'Each group has 4 digits in <b>hexadecimal</b>, or hex. Hex uses sixteen symbols: 0 to 9, and then a to f, where a means 10 and f means 15.',
      run(s) { s.show('hex1'); s.hl('g5'); } },
    { text: 'One hex digit is exactly <b>4 bits</b>. So 4 hex digits make <b>16 bits</b> per group, and 8 groups make <b>128 bits</b>.',
      async run(s, a) { s.hl('g5', false); s.show('hex2'); for (let i = 0; i < 8; i++) { s.show('b' + i); await s.wait(120, a); } s.show('tot'); } },
    { text: 'Compare that with <b>IPv4</b>: it is written as 4 decimal numbers separated by dots, and it is only <b>32 bits</b> long.',
      run(s) { s.show('v4'); } },
    { text: 'How big is 2 to the power 128? It is a number with <b>39 digits</b>. For every single IPv4 address, IPv6 has about 79 thousand trillion trillion addresses.',
      run(s) { ['hex1', 'hex2', 'v4'].forEach(n => s.hide(n)); ['n4', 'n6', 'ratio', 'dig'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'shorten',
  title: 'Shortening an IPv6 address (and expanding it back)',
  build(s) {
    s.tag('full', 400, 32, 'Full form: 2001:0db8:0000:0000:0000:ff00:0042:8329', 'plain');
    groupRow(s, 85);
    s.packet('dc', '::', '#f87171');
    s.tag('r1', 400, 150, 'Rule 1: drop leading zeros in each group   (0db8 → db8,  0000 → 0,  0042 → 42)', 'note');
    s.tag('res1', 400, 185, '2001:db8:0:0:0:ff00:42:8329', 'plain');
    s.tag('r2', 400, 228, 'Rule 2: replace ONE run of consecutive all-zero groups with ::', 'note');
    s.tag('res2', 400, 265, '2001:db8::ff00:42:8329', 'big');
    s.tag('bad1', 400, 318, '✗ 2001:db8::1::2 is NOT allowed: ambiguous', 'bad');
    s.tag('amb', 400, 355, 'Could mean 2001:db8:0:1:0:0:0:2   or   2001:db8:0:0:0:1:0:2', 'plain');
    s.tag('ex1', 400, 150, 'Expand fe80::1 back to full form', 'title');
    s.tag('ex2', 400, 192, 'Groups you can see: fe80 and 1 → 2 groups, so :: hides 8 − 2 = 6 zero groups', 'note');
    s.tag('ex3', 400, 240, 'fe80:0000:0000:0000:0000:0000:0000:0001', 'big');
    s.tag('ex4', 400, 285, 'Then pad every group back to 4 digits (1 → 0001)', 'plain');
  },
  steps: [
    { text: 'Writing all 32 hex digits is long and easy to get wrong. So IPv6 has <b>two simple rules</b> to shorten an address. Here is a full address.',
      run(s) { s.show('full'); for (let i = 0; i < 8; i++) s.show('g' + i); for (let i = 0; i < 7; i++) s.show('c' + i); } },
    { text: '<b>Rule 1:</b> in each group, drop the zeros at the <b>front</b>. A group of four zeros becomes just one zero. Zeros at the end of a group must stay.',
      async run(s, a) {
        s.show('r1');
        const short = ['2001', 'db8', '0', '0', '0', 'ff00', '42', '8329'];
        for (const i of [1, 2, 3, 4, 6]) { s.hl('g' + i); await s.wait(300, a); s.setText('g' + i, short[i]); s.hl('g' + i, false); }
        s.show('res1');
      } },
    { text: '<b>Rule 2:</b> one run of back-to-back all-zero groups can be replaced by a <b>double colon</b>. Here three zero groups collapse into one double colon, and the address gets much shorter.',
      async run(s, a) {
        s.show('r2');
        [2, 3, 4].forEach(i => s.hide('g' + i)); [1, 2, 3, 4].forEach(i => s.hide('c' + i));
        s.at('dc', [GX(3), 85]); s.show('dc');
        await s.wait(400, a);
        // slide everything together and centre it
        const to = { g0: 230, c0: 268, g1: 308, dc: 360, g5: 410, c5: 450, g6: 488, c6: 524, g7: 566 };
        await Promise.all(Object.entries(to).map(([id, x]) => s.move(id, [s.p(id), [x, 85]], 900, a)));
        s.show('res2');
      } },
    { text: 'But the double colon can be used <b>only once</b> in an address. If it appeared twice, nobody could tell how many zero groups each one hides, so the address would be ambiguous.',
      run(s) { s.show('bad1'); s.show('amb'); } },
    { text: 'To <b>expand</b> a short address, count the groups you can see, and let the double colon stand for enough zero groups to make 8. Then pad every group back to 4 digits.',
      run(s) { ['r1', 'res1', 'r2', 'res2', 'bad1', 'amb'].forEach(n => s.hide(n)); ['ex1', 'ex2', 'ex3', 'ex4'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'types',
  title: 'IPv6 address types: unicast, multicast, anycast (no broadcast)',
  build(s) {
    s.node('src', 80, 205, '💻', 'You', { w: 64, h: 50, iconSize: 26 });
    s.node('rt', 280, 205, '📡', 'Router', { w: 64, h: 50, iconSize: 26 });
    s.link('ls', 'src', 'rt');
    const H = [[520, 60], [640, 120], [700, 210], [640, 300], [520, 350]];
    H.forEach(([x, y], i) => { s.node('h' + i, x, y, '💻', 'ABCDE'[i], { w: 58, h: 44, iconSize: 22 }); s.link('l' + i, 'rt', 'h' + i); });
    [['Mumbai', 0], ['Singapore', 2], ['London', 4]].forEach(([lb, k], j) => s.node('sv' + j, H[k][0], H[k][1], '🗄️', lb, { w: 58, h: 44, iconSize: 22 }));
    s.tag('m0', 590, 60, 'member', 'good'); s.tag('m1', 710, 120, 'member', 'good'); s.tag('m3', 710, 300, 'member', 'good');
    s.tag('near', 610, 25, 'nearest ✓', 'good');
    s.packet('p0', 'unicast', '#38bdf8');
    s.packet('q0', 'copy', '#a78bfa'); s.packet('q1', 'copy', '#a78bfa'); s.packet('q2', 'copy', '#a78bfa');
    s.packet('y0', 'anycast', '#fbbf24');
    s.tag('t1', 195, 300, 'Unicast: one → exactly one', 'note');
    s.tag('t2', 195, 300, 'Multicast: one → a group (starts with ff)', 'note');
    s.tag('t2b', 195, 335, 'Only group members get a copy', 'plain');
    s.tag('t3', 195, 300, 'Anycast: one address on many servers', 'note');
    s.tag('t3b', 195, 335, 'Routing delivers to the nearest one', 'plain');
    s.tag('t4', 195, 300, '✗ No broadcast in IPv6', 'bad');
    s.tag('t4b', 195, 335, 'Multicast does that job (all-nodes group ff02::1)', 'plain');
    s.tag('u1', 195, 295, 'Global unicast 2000::/3: public, worldwide', 'good');
    s.tag('u2', 195, 335, 'Link-local fe80::/10: only on this local link', 'note');
    s.tag('u3', 195, 375, 'Loopback ::1 = this computer (like 127.0.0.1)', 'plain');
  },
  steps: [
    { text: 'IPv6 addresses are grouped by <b>how a packet is delivered</b>. First, <b>unicast</b>: one sender to exactly one receiver. Opening a website is unicast.',
      async run(s, a) {
        ['src', 'rt', 'ls'].forEach(n => s.show(n)); for (let i = 0; i < 5; i++) { s.show('h' + i); s.show('l' + i); }
        s.show('t1'); s.at('p0', 'src'); s.show('p0');
        await s.move('p0', ['src', 'rt', 'h2'], 1600, a); s.hl('h2');
      } },
    { text: 'Second, <b>multicast</b>: one sender to a <b>group</b>. Only the devices that joined the group get a copy. IPv6 multicast addresses start with f f.',
      async run(s, a) {
        s.hide('p0'); s.hl('h2', false); s.hide('t1'); s.show('t2'); s.show('t2b');
        ['m0', 'm1', 'm3'].forEach(n => s.show(n)); [0, 1, 3].forEach(i => s.hl('h' + i));
        ['q0', 'q1', 'q2'].forEach(q => { s.at(q, 'src'); s.show(q); });
        await Promise.all([s.move('q0', ['src', 'rt'], 700, a), s.move('q1', ['src', 'rt'], 700, a), s.move('q2', ['src', 'rt'], 700, a)]);
        await Promise.all([s.move('q0', ['rt', 'h0'], 900, a), s.move('q1', ['rt', 'h1'], 900, a), s.move('q2', ['rt', 'h3'], 900, a)]);
      } },
    { text: 'Third, <b>anycast</b>: the <b>same address</b> is given to several servers in different places, and routing delivers your packet to the <b>nearest</b> one. Large DNS services use this to answer quickly.',
      async run(s, a) {
        ['q0', 'q1', 'q2', 'm0', 'm1', 'm3', 't2', 't2b'].forEach(n => s.hide(n)); [0, 1, 3].forEach(i => s.hl('h' + i, false));
        for (let i = 0; i < 5; i++) s.hide('h' + i); ['l1', 'l3'].forEach(n => s.hide(n));
        ['sv0', 'sv1', 'sv2', 't3', 't3b'].forEach(n => s.show(n));
        s.at('y0', 'src'); s.show('y0');
        await s.move('y0', ['src', 'rt', 'sv0'], 1600, a); s.hl('sv0'); s.show('near');
      } },
    { text: 'IPv6 has <b>no broadcast</b> at all. A broadcast disturbs every device on the network. IPv6 uses <b>multicast</b> instead, for example a group that means all devices on this link.',
      run(s) {
        ['y0', 'near', 'sv0', 'sv1', 'sv2', 't3', 't3b'].forEach(n => s.hide(n)); s.hl('sv0', false);
        for (let i = 0; i < 5; i++) { s.show('h' + i); s.show('l' + i); }
        s.show('t4'); s.show('t4b');
      } },
    { text: 'Unicast addresses come in a few kinds. <b>Global unicast</b> addresses are public and work across the Internet. <b>Link-local</b> addresses start with f e 8 0 and work only on the local link. <b>Loopback</b> means this same computer, like 127.0.0.1 in IPv4.',
      run(s) { s.hide('t4'); s.hide('t4b'); ['u1', 'u2', 'u3'].forEach(n => s.show(n)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'header',
  title: 'A simpler header: IPv4 (20–60 bytes) vs IPv6 (fixed 40 bytes)',
  build(s) {
    s.tag('h4', 200, 28, 'IPv4 header', 'title'); s.tag('h6', 600, 28, 'IPv6 header', 'title');
    const v4 = ['Version · IHL · ToS · Total Length', 'Identification · Flags · Fragment Offset', 'TTL · Protocol · Header Checksum',
      'Source address (32 bits)', 'Destination address (32 bits)', 'Options (0–40 bytes, optional)'];
    v4.forEach((t, i) => s.bar('a' + i, 200, 65 + i * 38, 350, 32, t, i === 5 ? '#475569' : '#b45309'));
    s.bar('b0', 600, 65, 350, 32, 'Version · Traffic Class · Flow Label', '#1d4ed8');
    s.bar('b1', 600, 103, 350, 32, 'Payload Length · Next Header · Hop Limit', '#1d4ed8');
    s.bar('b2', 600, 150, 350, 50, 'Source address (128 bits)', '#0e7490');
    s.bar('b3', 600, 206, 350, 50, 'Destination address (128 bits)', '#0e7490');
    s.tag('sz4', 200, 296, '20 to 60 bytes, about a dozen fields', 'note');
    s.tag('sz6', 600, 262, 'Always 40 bytes, only 8 fields', 'good');
    s.tag('rm', 200, 338, '✗ Checksum + fragment fields: gone in IPv6', 'bad');
    s.tag('hop', 600, 305, 'TTL → renamed Hop Limit', 'plain');
    s.packet('x0', 'IPv6 header', '#38bdf8'); s.packet('x1', 'Extension header (optional)', '#fbbf24'); s.packet('x2', 'TCP + data', '#86efac');
    s.tag('ar1', 285, 380, '→', 'plain'); s.tag('ar2', 520, 380, '→', 'plain');
    s.tag('sec', 400, 345, 'IPsec: designed in; at first a must-support, a recommendation (not mandatory) since 2011', 'note');
    s.tag('nd', 400, 385, 'Neighbor Discovery (part of ICMPv6) replaces ARP (Lesson 13)', 'plain');
  },
  steps: [
    { text: 'Every packet starts with a <b>header</b>: the label that routers read. The IPv4 header is <b>20 to 60 bytes</b>, because it can carry optional fields.',
      run(s) { s.show('h4'); for (let i = 0; i < 6; i++) s.show('a' + i); s.show('sz4'); } },
    { text: 'The <b>IPv6 header</b> is always <b>40 bytes</b>, with only 8 fields, even though its addresses are four times longer. A fixed size is simpler and faster for routers to handle.',
      run(s) { s.show('h6'); for (let i = 0; i < 4; i++) s.show('b' + i); s.show('sz6'); } },
    { text: 'Two things were removed. The <b>header checksum</b> is gone, and the <b>fragmentation fields</b> moved out. In IPv6, routers never split packets; only the sender can, as you saw in Lesson 8.',
      run(s) { s.hl('a1'); s.hl('a2'); s.show('rm'); } },
    { text: 'Extra features go into optional <b>extension headers</b>, chained one after another using the <b>Next Header</b> field. And IPv4\'s Time To Live is renamed <b>Hop Limit</b>.',
      run(s) { s.hl('a1', false); s.hl('a2', false); s.show('hop'); s.hl('b1');
        s.at('x0', [190, 380]); s.at('x1', [400, 380]); s.at('x2', [610, 380]); ['x0', 'x1', 'x2', 'ar1', 'ar2'].forEach(n => s.show(n)); } },
    { text: '<b>IPsec</b>, for encryption and authentication, was designed together with IPv6. At first every IPv6 device had to support it; since 2011 it is <b>recommended</b>, not mandatory. Also, <b>Neighbor Discovery</b> replaces ARP.',
      run(s) { s.hl('b1', false); ['rm', 'hop', 'x0', 'x1', 'x2', 'ar1', 'ar2'].forEach(n => s.hide(n)); s.show('sec'); s.show('nd'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'slaac',
  title: 'SLAAC: a phone configures its own IPv6 address',
  build(s) {
    s.node('ph', 180, 190, '📱', 'Your phone', { w: 70, h: 56, iconSize: 28 });
    s.node('wr', 640, 190, '📡', 'Wi-Fi router', { w: 70, h: 56, iconSize: 28 });
    s.link('lk', 'ph', 'wr');
    s.tag('ll', 200, 40, 'Link-local: fe80::5c1e:9a2b:73d4:e810', 'note');
    s.tag('dad', 200, 76, 'Checks no one else uses it', 'plain');
    s.packet('rs', 'RS: any routers here?', '#a78bfa');
    s.packet('ra', 'RA: prefix 2001:db8:1:2::/64', '#38bdf8');
    s.tag('preL', 250, 280, 'Network prefix: first 64 bits', 'plain');
    s.tag('iidL', 560, 280, 'Interface ID: last 64 bits', 'plain');
    s.packet('pre', '2001:db8:1:2', '#38bdf8');
    s.packet('iid', '5c1e:9a2b:73d4:e810', '#86efac');
    s.tag('plus', 405, 318, '+', 'title');
    s.tag('glob', 400, 372, 'Global address: 2001:db8:1:2:5c1e:9a2b:73d4:e810', 'good');
    s.tag('dh', 590, 40, 'Or DHCPv6: a server hands out addresses', 'note');
    s.tag('ndp', 590, 76, 'RS + RA = Neighbor Discovery messages', 'plain');
  },
  steps: [
    { text: 'Your phone joins a Wi-Fi network. First, it gives <b>itself</b> a <b>link-local address</b> that starts with f e 8 0, and checks that no other device is already using it.',
      run(s) { ['ph', 'wr', 'lk', 'll', 'dad'].forEach(n => s.show(n)); } },
    { text: 'Next, the phone asks: are there any routers here? It sends a <b>Router Solicitation</b> to the all-routers multicast group.',
      async run(s, a) { s.at('rs', [180, 140]); s.show('rs'); await s.move('rs', [[180, 140], [600, 140]], 1500, a); s.hl('wr'); } },
    { text: 'The router replies with a <b>Router Advertisement</b>. It announces the <b>network prefix</b>: the first 64 bits that every address on this network shares.',
      async run(s, a) { s.hide('rs'); s.hl('wr', false); s.at('ra', [600, 140]); s.show('ra'); await s.move('ra', [[600, 140], [240, 140]], 1500, a); s.hl('ph'); } },
    { text: 'The phone makes the last 64 bits, the <b>interface ID</b>, by itself. Modern phones pick it at random for privacy. Prefix plus interface ID gives a <b>global address</b>, and no server had to hand it out. This is <b>SLAAC</b>: stateless address autoconfiguration.',
      async run(s, a) {
        s.hide('ra'); s.hl('ph', false);
        ['preL', 'iidL', 'plus'].forEach(n => s.show(n));
        s.at('pre', [250, 318]); s.at('iid', [560, 318]); s.show('pre'); s.show('iid');
        await s.wait(500, a);
        await Promise.all([s.move('pre', [[250, 318], [320, 318]], 700, a), s.move('iid', [[560, 318], [500, 318]], 700, a)]);
        s.show('glob'); s.hl('glob');
      } },
    { text: '<b>Stateless</b> means the router keeps no list of who got which address. A network that wants central control can use <b>DHCPv6</b> instead, or alongside SLAAC. These router messages are part of <b>Neighbor Discovery</b>, which also replaces ARP.',
      run(s) { s.hl('glob', false); s.show('dh'); s.show('ndp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'transition',
  title: 'Moving from IPv4 to IPv6: dual stack, tunneling, translation',
  build(s) {
    // A: dual stack (top half)
    s.node('s4', 100, 110, '🌐', 'IPv4-only site', { w: 66, h: 52, iconSize: 26 });
    s.node('ds', 400, 110, '💻', 'Dual-stack laptop', { w: 66, h: 52, iconSize: 26 });
    s.node('s6', 700, 110, '🌐', 'IPv6 site', { w: 66, h: 52, iconSize: 26 });
    s.link('la', 's4', 'ds'); s.link('lb', 'ds', 's6');
    s.tag('a4', 400, 30, 'IPv4: 192.168.1.20', 'note');
    s.tag('a6', 400, 60, 'IPv6: 2001:db8:1::20', 'good');
    s.packet('pv4', 'IPv4', '#fbbf24'); s.packet('pv6', 'IPv6', '#38bdf8');
    // C: translation (replaces A in the last step)
    s.node('p6', 100, 110, '📱', 'IPv6-only phone', { w: 66, h: 52, iconSize: 26 });
    s.node('gw', 400, 110, '🔁', 'NAT64 translator', { w: 66, h: 52, iconSize: 26 });
    s.node('o4', 700, 110, '🌐', 'IPv4-only site', { w: 66, h: 52, iconSize: 26 });
    s.link('lc', 'p6', 'gw'); s.link('ld', 'gw', 'o4');
    s.packet('pt', 'IPv6', '#38bdf8');
    // B: tunnel (bottom half)
    s.node('i1', 100, 300, '🏢', 'IPv6 network A', { w: 66, h: 52, iconSize: 26 });
    s.area('mid', 400, 300, 300, 110, 'IPv4-only network in between', '☁️');
    s.node('i2', 700, 300, '🏢', 'IPv6 network B', { w: 66, h: 52, iconSize: 26 });
    s.link('le', 'i1', [250, 300]); s.link('lf', [550, 300], 'i2');
    s.packet('tp', 'IPv6', '#38bdf8');
    s.tag('wrap', 400, 228, 'Wrapped: IPv6 packet inside an IPv4 packet', 'note');
  },
  steps: [
    { text: 'The Internet cannot switch to IPv6 overnight, so both run side by side. The most common method is <b>dual stack</b>: a device runs IPv4 and IPv6 together, with an address of each kind.',
      run(s) { ['s4', 'ds', 's6', 'la', 'lb', 'a4', 'a6'].forEach(n => s.show(n)); } },
    { text: 'It talks <b>IPv4</b> to a site that only has IPv4, and <b>IPv6</b> to a site that supports IPv6. Your laptop and phone most likely already work like this.',
      async run(s, a) {
        s.at('pv4', 'ds'); s.at('pv6', 'ds'); s.show('pv4'); s.show('pv6');
        await Promise.all([s.move('pv4', ['ds', 's4'], 1400, a), s.move('pv6', ['ds', 's6'], 1400, a)]);
      } },
    { text: '<b>Tunneling</b>: when two IPv6 networks are joined only by an IPv4 network, the IPv6 packet is <b>wrapped inside an IPv4 packet</b>, carried across, and unwrapped at the other end. This is encapsulation, from Lesson 8.',
      async run(s, a) {
        ['i1', 'mid', 'i2', 'le', 'lf'].forEach(n => s.show(n));
        s.setText('tp', 'IPv6'); s.at('tp', 'i1'); s.show('tp');
        await s.move('tp', ['i1', [250, 300]], 700, a);
        s.setText('tp', 'IPv4 [ IPv6 ]'); s.show('wrap');
        await s.move('tp', [[250, 300], [550, 300]], 1400, a);
        s.setText('tp', 'IPv6');
        await s.move('tp', [[550, 300], 'i2'], 700, a);
      } },
    { text: '<b>Translation</b>: a device that has only IPv6 can still reach an IPv4-only site through a translator, called NAT 64, which converts between the two. Some mobile networks use this.',
      async run(s, a) {
        ['s4', 'ds', 's6', 'la', 'lb', 'a4', 'a6', 'pv4', 'pv6'].forEach(n => s.hide(n));
        ['p6', 'gw', 'o4', 'lc', 'ld'].forEach(n => s.show(n));
        s.setText('pt', 'IPv6'); s.at('pt', 'p6'); s.show('pt');
        await s.move('pt', ['p6', 'gw'], 1000, a);
        s.hl('gw'); await s.wait(400, a); s.setText('pt', 'IPv4'); s.hl('gw', false);
        await s.move('pt', ['gw', 'o4'], 1000, a);
      } },
  ]
},

];
