/* Lesson 40: Bandwidth, Latency, Throughput, Jitter (and packet loss): animated scenes
 * Facts used: Kurose & Ross Ch.1 slides (four delays: d_nodal = d_proc + d_queue + d_trans + d_prop;
 * d_trans = L/R, d_prop = d/s, s ~ 2x10^8 m/s; processing typically < 1 ms; queuing depends on congestion;
 * throughput limited by the bottleneck link, min(Rs, Rc)); Forouzan 3.6 Performance (bandwidth = capacity,
 * throughput, latency = propagation + transmission + queuing + processing); High Performance Browser
 * Networking ch.1 (light in fibre ~200,000 km/s; latency, not bandwidth, is the bottleneck for most websites);
 * RFC 3551 s4.2 (audio packetization interval 20 ms by default); RFC 5481 (de-jitter buffers);
 * Cisco ENSA Module 9 QoS slides (voice: latency < 150 ms, jitter < 30 ms, loss < 1%; QoS acts only under
 * congestion; classification and marking; best-effort internet); Riot Games "Peeking into VALORANT's Netcode"
 * (35 ms ping for 70% of players, servers around the world).
 * Distances Mumbai to Singapore / Frankfurt / Ashburn (US East) are great-circle values computed with the
 * haversine formula (3,904 / 6,564 / 12,854 km); round-trip floors use 200,000 km/s. Other numbers are
 * illustrative examples, re-checked by a script.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id from a to b (ids or points) and hide it at the end */
async function fly(s, id, from, to, ms, a, keep) { s.at(id, from); s.show(id); await s.move(id, [from, to], ms, a); if (!keep) s.hide(id); }
/* move along a multi-point path, then hide */
async function path(s, id, pts, ms, a) { s.at(id, pts[0]); s.show(id); await s.move(id, pts, ms, a); s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'pipe',
  title: 'Bandwidth, latency, throughput: a water pipe answers three different questions',
  build(s) {
    s.tag('t0', 400, 40, 'Three numbers, three different questions', 'title');
    s.node('src', 75, 190, '🚰', 'Sender', SM);
    s.node('dst', 725, 190, '🪣', 'Receiver', SM);
    s.bar('pipe', 400, 190, 540, 56, '', '#0c4a6e');
    ['w1', 'w2', 'w3', 'w4', 'w5'].forEach(id => s.packet(id, '💧 data', '#38bdf8'));
    s.tag('bw', 400, 125, 'Bandwidth = how WIDE the pipe is (e.g. 100 Mbps, the maximum)', 'note');
    s.tag('wx', 470, 245, '✖ lost', 'bad');
    s.tag('lat', 400, 285, 'Latency = how LONG one drop takes to arrive (e.g. 20 ms)', 'plain');
    s.tag('thr', 400, 320, 'Throughput = how much ACTUALLY arrives per second (e.g. 70 Mbps)', 'good');
    s.tag('big', 400, 395, 'Bandwidth = max · Throughput = actual · Latency = delay', 'big');
  },
  steps: [
    { text: 'Three numbers describe how a network performs: <b>bandwidth</b>, <b>latency</b> and <b>throughput</b>. They sound alike, but each one answers a different question. Let us picture the network as a water pipe.',
      run(s) { showAll(s, ['t0', 'src', 'dst', 'pipe']); } },
    { text: '<b>Bandwidth</b> is how <b>wide</b> the pipe is: the most data the link can carry per second. It is measured in bits per second, for example 100 megabits per second. It is a maximum, a capacity.',
      run(s) { s.show('bw'); s.hl('pipe'); } },
    { text: '<b>Latency</b> is how <b>long</b> one drop takes to get from one end to the other. It is a delay, measured in milliseconds. A wider pipe carries more water at once, but each drop still has to travel the whole length.',
      async run(s, a) { s.hl('pipe', false); s.show('lat'); await fly(s, 'w1', [130, 190], [670, 190], 2600, a); s.hl('dst'); } },
    { text: '<b>Throughput</b> is how much water <b>actually comes out</b> at the far end each second. It is what you really get, and it is usually <b>lower</b> than the bandwidth: the pipe is shared, headers take space, and some drops are lost on the way.',
      async run(s, a) { s.hl('dst', false);
        const go = async (id, d, lost) => { await s.wait(d, a);
          if (lost) { await fly(s, id, [130, 190], [470, 190], 1100, a); s.show('wx'); }
          else await fly(s, id, [130, 190], [670, 190], 1800, a); };
        await Promise.all([go('w2', 0), go('w3', 350, true), go('w4', 700), go('w5', 1050)]);
        s.show('thr'); } },
    { text: 'So: bandwidth is the <b>maximum</b>, throughput is the <b>actual</b> rate, and latency is the <b>delay</b>. In an interview, give all three with their units: bits per second, bits per second, and milliseconds.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'units',
  title: 'Units: bits vs bytes. Why a 100 Mbps plan downloads at about 12 MB/s',
  build(s) {
    s.tag('t0', 400, 38, 'Small b = bits · Capital B = bytes', 'title');
    ['0', '1', '1', '0', '1', '0', '0', '1'].forEach((b, i) => s.bar('b' + i, 260 + i * 40, 92, 34, 34, b, '#334155'));
    s.tag('byte', 400, 136, '8 bits = 1 byte', 'note');
    s.node('plan', 120, 235, '📶', 'Internet plan, speed test:\nMbps (megabits per second)', SM);
    s.node('dl', 680, 235, '⬇️', 'Browser download:\nMB/s (megabytes per second)', SM);
    s.link('ln', 'plan', 'dl', { dashed: true });
    s.packet('pk', '100 Mbps', '#38bdf8');
    s.tag('div', 400, 196, '÷ 8', 'big');
    s.tag('res', 400, 278, '100 Mbps ÷ 8 = 12.5 MB/s at most', 'good');
    s.tag('file', 400, 330, '1 GB = 8,000 megabits → at 100 Mbps: at least 80 s', 'plain');
    s.tag('ms', 400, 362, 'Latency is a time, not a rate: milliseconds (1 ms = 1/1000 s)', 'plain');
    s.tag('big', 400, 395, 'Mbps ÷ 8 = MB/s', 'big');
  },
  steps: [
    { text: 'First, the units, because they confuse almost everyone. A small <b>b</b> means <b>bits</b>. A capital <b>B</b> means <b>bytes</b>. One byte is eight bits.',
      run(s) { showAll(s, ['t0', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'byte']); } },
    { text: 'Internet plans and speed tests measure in <b>bits</b> per second, like 100 megabits per second. But a browser download usually shows <b>bytes</b> per second, like megabytes per second.',
      run(s) { showAll(s, ['plan', 'dl', 'ln']); } },
    { text: 'So, to compare them, divide by eight. A 100 megabits per second plan can download at most 12.5 megabytes per second. In practice a little less, because headers and other overhead also use the link.',
      async run(s, a) { s.show('div'); s.setText('pk', '100 Mbps');
        await fly(s, 'pk', 'plan', [400, 235], 1200, a, true);
        s.setText('pk', '12.5 MB/s'); await s.move('pk', [[400, 235], [585, 235]], 1200, a); s.show('res'); } },
    { text: 'Example: a one gigabyte file is eight thousand megabits. At 100 megabits per second, it needs at least 80 seconds, even on a perfect line.',
      run(s) { s.show('file'); } },
    { text: 'Latency is different. It is not a rate at all. It is a <b>time</b>, measured in <b>milliseconds</b>, thousandths of a second. The megabits per second of a plan tell you nothing about its delay.',
      run(s) { s.show('ms'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bottleneck',
  title: 'Why throughput is lower than bandwidth: the slowest link, sharing, overhead and loss',
  build(s) {
    s.tag('t0', 400, 38, 'Your download crosses many links. Which one decides the speed?', 'title');
    s.node('pc', 60, 190, '💻', 'Your laptop', SM);
    s.node('wr', 220, 190, '📡', 'Home Wi-Fi router', SM);
    s.node('isp', 400, 190, '🏢', 'Your ISP', SM);
    s.node('net', 580, 190, '☁️', 'Internet backbone', SM);
    s.node('sv', 740, 190, '🗄️', 'Video server', SM);
    s.link('l1', 'pc', 'wr'); s.link('l2', 'wr', 'isp'); s.link('l3', 'isp', 'net'); s.link('l4', 'net', 'sv');
    s.tag('k1', 140, 140, 'Wi-Fi 300 Mbps', 'plain');
    s.tag('k2', 310, 140, 'Plan 100 Mbps', 'note');
    s.tag('k3', 490, 140, 'Backbone 10 Gbps', 'plain');
    s.tag('k4', 660, 140, 'Server 1 Gbps', 'plain');
    ['f1', 'f2', 'f3', 'f4'].forEach(id => s.packet(id, 'video', '#4ade80'));
    s.node('tv', 220, 335, '📺', 'Family 4K TV', SM);
    s.link('ltv', 'wr', 'tv');
    s.packet('ftv', '4K', '#fbbf24');
    s.tag('fx', 310, 218, '✖ lost', 'bad');
    s.tag('min', 400, 285, 'Throughput ≤ the slowest link on the path = 100 Mbps (the bottleneck)', 'note');
    s.tag('share', 545, 330, 'Shared: the TV now takes part of the 100 Mbps', 'bad');
    s.tag('over', 545, 362, 'Overhead: headers and ACKs also use the link', 'plain');
    s.tag('loss', 545, 394, 'Loss: a dropped packet is sent again', 'bad');
    s.tag('big', 400, 92, 'Bandwidth = what you buy · Throughput = what you get', 'big');
  },
  steps: [
    { text: 'Your video download travels over several links, and each one has its own bandwidth: your home Wi-Fi, your internet plan, the provider\'s backbone, and the server\'s own link.',
      run(s) { showAll(s, ['t0', 'pc', 'wr', 'isp', 'net', 'sv', 'l1', 'l2', 'l3', 'l4', 'k1', 'k2', 'k3', 'k4']); } },
    { text: 'Data can never flow faster than the <b>slowest link</b> on the path. That link is called the <b>bottleneck</b>. Here it is your 100 megabits per second plan, so your throughput is at most 100, even though the other links are faster.',
      async run(s, a) { s.hl('l2'); s.show('min');
        const go = async (id, d) => { await s.wait(d, a); await path(s, id, ['sv', 'net', 'isp', 'wr', 'pc'], 2200, a); };
        await Promise.all([go('f1', 0), go('f2', 500), go('f3', 1000)]); } },
    { text: 'Now someone at home starts streaming 4K video on the same connection. The 100 megabits are <b>shared</b>, so your download gets only part of them. Busy links inside the internet are shared in the same way. When too much traffic wants the same link, that is <b>congestion</b>.',
      async run(s, a) { showAll(s, ['tv', 'ltv', 'share']);
        await Promise.all([path(s, 'ftv', ['sv', 'net', 'isp', 'wr', 'tv'], 2200, a), (async () => { await s.wait(300, a); await path(s, 'f1', ['sv', 'net', 'isp', 'wr', 'pc'], 2200, a); })()]); } },
    { text: 'Even the part you get is not all file data. Every packet carries <b>headers</b>, and TCP sends acknowledgements back. And when a packet is <b>lost</b>, it has to be sent again, and TCP slows down. Lesson 28 explains how.',
      async run(s, a) { s.show('over'); await path(s, 'f4', ['sv', 'net', 'isp', [310, 190]], 1600, a); s.show('fx'); s.show('loss'); } },
    { text: 'So throughput is at most the bandwidth of the slowest link, and usually lower. Remember: bandwidth is what you buy, throughput is what you actually get.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'delays',
  title: 'One hop, four delays: processing, queuing, transmission, propagation',
  build(s) {
    s.tag('t0', 400, 38, 'One hop, four delays', 'title');
    s.node('A', 60, 180, '💻', 'Sender', SM);
    s.node('R', 230, 180, '🔀', 'Router', SM);
    s.node('B', 740, 180, '🗄️', 'Next router', SM);
    s.link('l1', 'A', 'R'); s.link('l2', 'R', 'B');
    s.area('buf', 360, 180, 170, 50, '', '');
    s.tag('bufT', 360, 140, 'Output queue (buffer)', 'plain');
    s.packet('q1', 'other', '#94a3b8'); s.packet('q2', 'other', '#94a3b8');
    s.packet('me', 'ours', '#38bdf8');
    ['1', '0', '1', '1'].forEach((b, i) => s.packet('b' + (i + 1), b, '#38bdf8'));
    s.tag('nt', 420, 100, '', 'note');
    s.tag('L1', 400, 272, '① Processing: read header, check errors, pick the link (µs)', 'plain');
    s.tag('L2', 400, 300, '② Queuing: wait behind other packets (varies: 0 to many ms)', 'plain');
    s.tag('L3', 400, 328, '③ Transmission: push all L bits onto the link = L ÷ R', 'plain');
    s.tag('L4', 400, 356, '④ Propagation: the bits travel the distance = d ÷ s', 'plain');
    s.tag('big', 400, 395, 'Per hop: processing + queuing + transmission + propagation', 'big');
  },
  steps: [
    { text: 'A packet going from your laptop to the next router meets <b>four kinds of delay</b> at every hop. Latency is the total of all of them, added up hop by hop along the path.',
      run(s) { showAll(s, ['t0', 'A', 'R', 'B', 'l1', 'l2', 'buf', 'bufT']); s.at('q1', [415, 180]); s.at('q2', [360, 180]); s.show('q1'); s.show('q2'); } },
    { text: 'One, <b>processing</b>. The packet arrives, and the router reads its header, checks it for errors and decides which link it must leave on. In a router this is fast, usually microseconds.',
      async run(s, a) { await fly(s, 'me', 'A', 'R', 1300, a, true); s.hl('R'); s.setText('nt', 'Reading the header, choosing the output link…'); s.show('nt'); s.show('L1'); } },
    { text: 'Two, <b>queuing</b>. Two packets are already waiting for that link, so ours waits its turn in the router\'s buffer. This delay changes all the time with traffic: zero on a quiet link, large on a busy one.',
      async run(s, a) { s.hl('R', false); s.setText('nt', 'Waiting behind 2 packets…'); s.show('nt');
        await s.move('me', ['R', [305, 180]], 700, a); s.show('L2');
        await fly(s, 'q1', [415, 180], [700, 180], 900, a);
        await s.move('q2', [[360, 180], [415, 180]], 300, a); await fly(s, 'q2', [415, 180], [700, 180], 900, a);
        await s.move('me', [[305, 180], [415, 180]], 400, a); } },
    { text: 'Three, <b>transmission</b>. Now the router pushes our packet\'s bits onto the link, one after another. The time to push them all out is the packet size divided by the link\'s bandwidth. A 1500-byte packet on a 100 megabits per second link takes 120 microseconds.',
      async run(s, a) { s.setText('nt', '1500 bytes = 12,000 bits ÷ 100 Mbps = 120 µs'); s.show('nt'); s.hide('me');
        for (let k = 0; k < 4; k++) {
          for (let j = 0; j <= k; j++) s.at('b' + (j + 1), [470 + (k - j) * 45, 180]);
          s.show('b' + (k + 1)); await s.wait(450, a);
        }
        s.show('L3'); } },
    { text: 'Four, <b>propagation</b>. Each bit then travels along the cable. In fibre, light covers about two hundred thousand kilometres per second, so 2,000 kilometres takes 10 milliseconds. This depends only on distance, not on bandwidth.',
      async run(s, a) { s.setText('nt', '2,000 km ÷ 200,000 km/s = 10 ms'); s.show('nt');
        await Promise.all([1, 2, 3, 4].map(async k => { const x = 470 + (4 - k) * 45; await s.wait((k - 1) * 150, a); await s.move('b' + k, [[x, 180], [700, 180]], 1300, a); s.hide('b' + k); }));
        s.show('L4'); s.hl('B'); } },
    { text: 'Add them up: processing, plus queuing, plus transmission, plus propagation. That is the delay for one hop, and a packet repeats it at every router. Queuing is the part that keeps changing, and that change is called <b>jitter</b>.',
      run(s) { s.hl('B', false); s.hide('nt'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'distance',
  title: 'Why a far game server lags: distance sets latency, more bandwidth does not fix it',
  build(s) {
    s.node('me', 80, 150, '🎮', 'You, in Mumbai', SM);
    s.tag('plan', 80, 232, 'Plan: 50 Mbps', 'note');
    s.node('sg', 700, 70, '🗄️', 'Singapore', SM);
    s.node('fr', 700, 170, '🗄️', 'Frankfurt', SM);
    s.node('us', 700, 270, '🗄️', 'US East (Virginia)', SM);
    s.link('l1', 'me', 'sg', { dashed: true }); s.link('l2', 'me', 'fr', { dashed: true }); s.link('l3', 'me', 'us', { dashed: true });
    ['p1', 'p2', 'p3'].forEach(id => s.packet(id, 'ping', '#38bdf8'));
    s.tag('r1', 500, 42, 'Singapore ≈ 3,900 km → round trip ≥ 39 ms', 'plain');
    s.tag('r2', 480, 140, 'Frankfurt ≈ 6,600 km → round trip ≥ 66 ms', 'plain');
    s.tag('r3', 470, 294, 'US East ≈ 12,900 km → round trip ≥ 128 ms', 'plain');
    s.tag('tiny', 400, 326, 'A 100-byte game packet: 16 µs at 50 Mbps → 1.6 µs at 500 Mbps', 'plain');
    s.tag('same', 400, 357, 'Round trip to Frankfurt: still ≥ 66 ms. The distance did not change.', 'bad');
    s.tag('file', 400, 326, '2 GB download: 320 s at 50 Mbps → 32 s at 500 Mbps', 'good');
    s.tag('rule', 400, 357, 'Big downloads: bandwidth matters · Small, chatty traffic: latency matters', 'note');
    s.tag('big', 400, 395, 'More bandwidth cannot beat the speed of light', 'big');
  },
  steps: [
    { text: 'You are in Mumbai, playing an online game. The game has servers in Singapore, in Frankfurt, and on the east coast of the United States. Your <b>ping</b>, the round trip time, is very different to each one.',
      run(s) { showAll(s, ['me', 'plan', 'sg', 'fr', 'us', 'l1', 'l2', 'l3']); } },
    { text: 'Light in fibre covers about two hundred thousand kilometres per second. So <b>distance alone</b> sets a minimum round trip: about 39 milliseconds to Singapore, 66 to Frankfurt, and 128 to the United States. Real cables are longer than a straight line, so real pings are higher.',
      async run(s, a) {
        const ping = async (id, srv, ms, tag) => { s.at(id, 'me'); s.show(id); await s.move(id, ['me', srv], ms / 2, a); await s.move(id, [srv, 'me'], ms / 2, a); s.hide(id); s.show(tag); };
        await Promise.all([ping('p1', 'sg', 1000, 'r1'), ping('p2', 'fr', 1700, 'r2'), ping('p3', 'us', 3200, 'r3')]); } },
    { text: 'Now you upgrade your plan from 50 to 500 megabits per second. Does the far server stop lagging? <b>No.</b> A small game packet of, say, 100 bytes is now pushed out in 1.6 microseconds instead of 16. That is nothing next to 66 milliseconds of travel.',
      run(s) { s.setText('plan', 'Plan: 500 Mbps ⬆'); s.show('tiny'); s.show('same'); s.hl('fr'); s.hl('l2'); } },
    { text: 'Bandwidth does matter for <b>big</b> transfers. A two gigabyte download takes 320 seconds at 50 megabits per second, and only 32 seconds at 500. So big files are limited by bandwidth, while small, chatty traffic like games, calls and web requests is limited by latency.',
      run(s) { s.hl('fr', false); s.hl('l2', false); s.hide('tiny'); s.hide('same'); s.show('file'); s.show('rule'); } },
    { text: 'That is why game companies put servers near players. Riot Games says it set up VALORANT servers around the world to give 70 percent of its players a ping of 35 milliseconds. More bandwidth cannot beat the speed of light. A closer server can.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'jitter',
  title: 'Jitter: packets leave evenly, arrive unevenly, and a jitter buffer smooths them out',
  build(s) {
    s.node('tx', 70, 150, '📱', 'Friend\'s phone', SM);
    s.node('buf', 540, 150, '📥', 'Jitter buffer', SM);
    s.node('spk', 730, 150, '🔊', 'Your speaker', SM);
    s.link('l0', 'tx', 'spk', { dashed: true });
    s.link('l1', 'tx', 'buf', { dashed: true }); s.link('l2', 'buf', 'spk');
    ['1', '2', '3', '4', '5'].forEach(n => s.packet('p' + n, 'P' + n, '#4ade80'));
    s.tag('sent', 300, 70, 'Sent every 20 ms: perfectly steady', 'note');
    s.tag('dl', 330, 232, 'Delays: P1 40 · P2 42 · P3 41 · P4 70 · P5 43 ms', 'plain');
    s.tag('jit', 400, 264, 'Jitter = how much the delay varies (here: 40 to 70 ms)', 'bad');
    s.tag('play', 400, 294, 'The buffer holds packets briefly, then plays one every 20 ms', 'good');
    s.tag('late', 400, 324, 'Arrives after its turn? Dropped → a tiny gap in the sound', 'bad');
    s.tag('cisco', 400, 354, 'Voice target (Cisco): delay < 150 ms, jitter < 30 ms, loss < 1%', 'plain');
    s.tag('big', 400, 395, 'Latency = the delay · Jitter = how much it varies', 'big');
  },
  steps: [
    { text: 'On a voice call, your friend\'s phone sends a small audio packet every 20 milliseconds, at a perfectly steady pace. Each packet carries a tiny slice of sound.',
      run(s) { showAll(s, ['tx', 'spk', 'l0', 'sent']); } },
    { text: 'But each packet meets different queues on the way, so each one takes a different time: 40, 42 and 41 milliseconds, then 70, then 43. Packet 4 is so late that packet 5 arrives before it. Packets that left evenly now arrive unevenly.',
      async run(s, a) { s.show('dl');
        const D = [1000, 1050, 1025, 1750, 1075];
        await Promise.all(D.map(async (ms, i) => { await s.wait(i * 400, a); await fly(s, 'p' + (i + 1), 'tx', 'spk', ms, a); })); } },
    { text: 'This change in delay from packet to packet is called <b>jitter</b>. Latency is how long a packet takes. Jitter is how much that time varies. If the speaker played each packet the moment it arrived, the voice would sound choppy.',
      run(s) { s.show('jit'); s.hl('spk'); } },
    { text: 'The fix is a <b>jitter buffer</b>. The receiver holds the packets for a short time, puts them back in order, and plays them out at a steady pace, one every 20 milliseconds. The price is a little extra delay.',
      async run(s, a) { s.hl('spk', false); s.hide('l0'); showAll(s, ['buf', 'l1', 'l2']);
        const D = [800, 840, 820, 1400, 860];
        await Promise.all(D.map(async (ms, i) => { await s.wait(i * 320, a); await fly(s, 'p' + (i + 1), 'tx', 'buf', ms, a); }));
        s.hl('buf'); await s.wait(400, a);
        for (let i = 1; i <= 5; i++) { await fly(s, 'p' + i, 'buf', 'spk', 380, a); await s.wait(120, a); }
        s.hl('buf', false); s.show('play'); } },
    { text: 'If a packet arrives after its turn has passed, the buffer must drop it, and you hear a tiny gap. A lost packet sounds the same. For voice, Cisco\'s guideline is under 150 milliseconds of one-way delay, under 30 of jitter, and under one percent loss.',
      run(s) { s.show('late'); s.show('cisco'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'qos',
  title: 'QoS: when the link is congested, the router lets voice packets go first',
  build(s) {
    s.node('lan', 70, 190, '🏢', 'Office network', SM);
    s.node('rt', 250, 190, '🔀', 'Router', SM);
    s.node('wan', 730, 190, '🌐', 'Internet link\nfull (congested)', SM);
    s.link('l1', 'lan', 'rt'); s.link('l2', 'rt', 'wan');
    s.area('fifo', 490, 190, 300, 62, '', '');
    s.tag('fifoT', 490, 145, 'One queue, first come first served', 'plain');
    s.area('pq', 490, 118, 300, 54, '', '');
    s.tag('pqT', 490, 75, 'Priority queue: voice', 'good');
    s.area('nq', 490, 250, 300, 54, '', '');
    s.tag('nqT', 490, 293, 'Normal queue: everything else', 'plain');
    ['d1', 'd2', 'd3', 'd4'].forEach(id => s.packet(id, 'data', '#60a5fa'));
    s.packet('v1', 'voice', '#fbbf24'); s.packet('v2', 'voice', '#fbbf24');
    s.tag('cong', 400, 40, 'The link is full: packets must wait in the router\'s queue', 'note');
    s.tag('noq', 400, 329, 'No QoS: the call waits behind big downloads → delay and jitter', 'bad');
    s.tag('cls', 400, 329, 'QoS: classify voice, mark it, serve its queue first', 'good');
    s.tag('cant', 400, 359, 'QoS cannot create bandwidth. It only decides who waits.', 'plain');
    s.tag('big', 400, 395, 'QoS = priority for time-sensitive traffic', 'big');
  },
  steps: [
    { text: '<b>QoS</b>, or quality of service, matters only when a link is <b>congested</b>, when more traffic arrives than the link can send. Then the router must hold packets in a queue, and someone has to wait.',
      run(s) { showAll(s, ['lan', 'rt', 'wan', 'l1', 'l2', 'cong']); } },
    { text: 'Without QoS, there is one queue: first come, first served. A voice packet from a call lands behind four big download packets, so it has to wait for all of them. The call gets delay and jitter.',
      async run(s, a) { showAll(s, ['fifo', 'fifoT']);
        const X = { d1: 600, d2: 545, d3: 490, d4: 435, v1: 375 };
        for (const id of ['d1', 'd2', 'd3', 'd4', 'v1']) { s.at(id, 'lan'); s.show(id); await s.move(id, ['lan', 'rt', [X[id], 190]], 500, a); }
        for (const id of ['d1', 'd2', 'd3', 'd4']) await path(s, id, [[X[id], 190], [650, 190], 'wan'], 450, a);
        await path(s, 'v1', [[375, 190], [650, 190], 'wan'], 700, a);
        s.show('noq'); } },
    { text: 'With QoS, the router first <b>classifies</b> each packet: is it voice, or a download? Voice packets are <b>marked</b> as urgent, with a priority value in the IP header, and go into a separate <b>priority queue</b>.',
      async run(s, a) { hideAll(s, ['fifo', 'fifoT', 'noq']); showAll(s, ['pq', 'pqT', 'nq', 'nqT', 'cls']);
        [['d1', 600], ['d2', 545], ['d3', 490], ['d4', 435]].forEach(([id, x]) => { s.at(id, [x, 250]); s.show(id); });
        for (const [id, x] of [['v1', 600], ['v2', 540]]) { s.at(id, 'lan'); s.show(id); await s.move(id, ['lan', 'rt', [x, 118]], 700, a); } } },
    { text: 'The router always sends from the priority queue first. The voice packets go straight out, and the downloads wait a few milliseconds longer, which they hardly notice.',
      async run(s, a) {
        await path(s, 'v1', [[600, 118], [660, 190], 'wan'], 500, a);
        await path(s, 'v2', [[540, 118], [660, 190], 'wan'], 600, a);
        await path(s, 'd1', [[600, 250], [660, 190], 'wan'], 500, a);
        await path(s, 'd2', [[545, 250], [660, 190], 'wan'], 600, a); } },
    { text: 'Remember: QoS <b>cannot create bandwidth</b>. It only decides who waits when the link is full. The internet\'s basic design is best effort, with no guarantees, so QoS is set up by a network\'s owner on its own routers.',
      run(s) { showAll(s, ['cant', 'big']); } },
  ]
},

];
