/* Lesson 34: FTP, SMTP, POP3, IMAP, SSH (and Telnet): animated scenes
 * Facts used: RFC 959 (FTP: control connection on port 21, server default data port L-1 = 20, PORT h1,h2,h3,h4,p1,p2,
 * PASV + "227 Entering Passive Mode", reply codes 230/226), RFC 1579 (PASV makes the data channel an outgoing call
 * through a firewall), RFC 3022 s4.4 (NAT needs an FTP ALG to rewrite PORT/PASV), Kurose & Ross 2.3 (control
 * connection stays open; a new data connection per file; "out-of-band"), RFC 6409 (submission port 587, authentication),
 * RFC 5321 (relay on port 25; MX lookup), RFC 1939 (POP3 port 110; "normally, mail is downloaded and then deleted"),
 * RFC 9051 (IMAP 143 / 993; mail kept and manipulated on the server; \Seen flag), RFC 8314 (993, 995, 465 implicit TLS),
 * RFC 4251/4253 (SSH: secure remote login over an insecure network; port 22; host key), RFC 4252 s7 (public key
 * method: signature over data that includes the session identifier), OpenSSH man pages ssh, scp, sftp, ssh-keygen
 * (known_hosts, authorized_keys), RFC 854 (Telnet over TCP; no encryption in the protocol).
 * 203.0.113.10 is a documentation address; 192.168.1.10 is a private address; names and passwords are made up.
 */
const SM = { w: 80, h: 60, iconSize: 28 };
const XS = { w: 70, h: 54, iconSize: 26 };
const showAll = (s, ids) => ids.forEach(n => s.show(n));
const hideAll = (s, ids) => ids.forEach(n => s.hide(n));
/* send packet id along a path (ids or points) and hide it at the end */
async function fly(s, id, path, ms, a, keep) { s.at(id, path[0]); s.show(id); await s.move(id, path, ms, a); if (!keep) s.hide(id); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'ftp',
  title: 'FTP: one session, two TCP connections (control on 21, data on 20)',
  build(s) {
    s.tag('t0', 400, 40, 'FTP = File Transfer Protocol · application layer · runs over TCP', 'title');
    s.node('cl', 100, 200, '💻', 'Your laptop\n(FTP client)', { w: 90, h: 130, iconSize: 30 });
    s.node('sv', 700, 200, '🗄️', 'FTP server\n(files.example.com)', { w: 90, h: 130, iconSize: 30 });
    s.link('ctl', [145, 165], [655, 165]);
    s.link('dat', [145, 235], [655, 235], { dashed: true });
    s.tag('ctlT', 400, 136, 'Control connection · server port 21 · commands and replies', 'note');
    s.tag('datT', 400, 263, 'Data connection · opened for this transfer, then closed', 'good');
    s.packet('login', 'USER + PASS (log in)', '#fbbf24');
    s.packet('r230', '230 User logged in', '#fde68a');
    s.packet('list', 'LIST', '#fbbf24');
    s.packet('dir', '📂 file list', '#4ade80');
    s.packet('retr', 'RETR report.pdf', '#fbbf24');
    s.packet('file', '📄 report.pdf', '#4ade80');
    s.packet('r226', '226 Transfer complete', '#fde68a');
    s.tag('cnt', 400, 321, '', 'plain');
    s.tag('oob', 400, 353, 'Commands travel apart from the data: "out-of-band" (HTTP keeps both on one connection)', 'plain');
    s.tag('big', 400, 388, '21 = control (stays open) · 20 = data (active mode)', 'big');
  },
  steps: [
    { text: '<b>FTP</b>, the <b>File Transfer Protocol</b>, copies files between a client and a server. It runs over TCP. Its special feature is that one FTP session uses <b>two separate TCP connections</b>.',
      run(s) { showAll(s, ['t0', 'cl', 'sv']); } },
    { text: 'First, the client opens the <b>control connection</b> to server <b>port 21</b>. Commands and replies travel here as short text lines. The user logs in with a user name and a password, and the server replies: logged in.',
      async run(s, a) { showAll(s, ['ctl', 'ctlT']);
        await fly(s, 'login', [[200, 165], [600, 165]], 1500, a); await fly(s, 'r230', [[600, 165], [200, 165]], 1300, a); } },
    { text: 'The user asks for a list of files. The list does not come back on the control connection. A separate <b>data connection</b> is opened, the list travels on it, and then it is closed. Who opens it depends on the mode, as the next scene shows.',
      async run(s, a) { s.hide('dat'); s.hide('datT');
        await fly(s, 'list', [[200, 165], [600, 165]], 1200, a);
        showAll(s, ['dat', 'datT']); await fly(s, 'dir', [[600, 235], [200, 235]], 1400, a);
        s.hide('dat'); s.setText('cnt', 'Data connection 1: file list → closed'); s.show('cnt'); } },
    { text: 'Now the user downloads a report with the retrieve command. A <b>brand new</b> data connection opens, carries the file, and closes. On the control connection the server reports: transfer complete.',
      async run(s, a) { await fly(s, 'retr', [[200, 165], [600, 165]], 1200, a);
        s.show('dat'); await fly(s, 'file', [[600, 235], [200, 235]], 1600, a); s.hide('dat');
        s.setText('cnt', 'Data connection 2: report.pdf → closed · control connection still open');
        await fly(s, 'r226', [[600, 165], [200, 165]], 1200, a); } },
    { text: 'So the control connection stays open for the whole session, and a new data connection is made for <b>every file or listing</b>. Textbooks say FTP sends its control information <b>out of band</b>. HTTP sends headers and data on one connection instead.',
      run(s) { s.hide('cnt'); s.hl('ctl'); s.show('dat'); s.setText('datT', 'Data connection · a new one for every file or listing · then closed'); s.show('datT'); s.show('oob'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'modes',
  title: 'Active vs passive FTP: who opens the data connection?',
  build(s) {
    s.node('lap', 95, 150, '💻', 'Laptop\n192.168.1.10', SM);
    s.node('rt', 285, 150, '🧱', 'Home router\n(NAT + firewall)', SM);
    s.node('sv', 700, 150, '🗄️', 'FTP server\n203.0.113.10', SM);
    s.link('l1', 'lap', 'rt'); s.link('l2', 'rt', 'sv');
    s.packet('c21', 'control → port 21', '#fbbf24');
    s.packet('port', 'PORT: my port 50000', '#fbbf24');
    s.packet('in20', 'data from port 20', '#f87171');
    s.packet('pasv', 'PASV', '#fbbf24');
    s.packet('r227', '227: use port 51000', '#fde68a');
    s.packet('out', 'data → port 51000', '#4ade80');
    s.packet('file', '📄 file', '#4ade80');
    s.tag('ok21', 520, 100, 'Control: laptop → port 21 · outgoing, allowed ✔', 'good');
    s.tag('xr', 275, 95, '✖ dropped', 'bad');
    s.tag('modeT', 400, 240, '', 'title');
    s.tag('l1T', 400, 275, '', 'plain');
    s.tag('l2T', 400, 308, '', 'bad');
    s.tag('l3T', 400, 340, '', 'plain');
    s.tag('big', 400, 388, 'Active: server → client · Passive: client → server', 'big');
  },
  steps: [
    { text: 'Your laptop sits behind a home router that does <b>NAT</b>, as in Lesson 14. The control connection to port 21 works, because the laptop started it, going outwards.',
      async run(s, a) { showAll(s, ['lap', 'rt', 'sv', 'l1', 'l2']); await fly(s, 'c21', ['lap', 'rt', 'sv'], 1600, a); s.show('ok21'); } },
    { text: '<b>Active mode.</b> The client sends the PORT command, which says: connect to me, at my address, on port 50000. Then the <b>server</b> opens the data connection, from its port 20, inwards to the client.',
      async run(s, a) { s.setText('modeT', 'ACTIVE mode (PORT): the server opens the data connection'); s.show('modeT');
        s.setText('l1T', 'PORT 192,168,1,10,195,80 = IP 192.168.1.10, port 195 × 256 + 80 = 50000'); s.show('l1T');
        await fly(s, 'port', ['lap', 'rt', 'sv'], 1600, a);
        await fly(s, 'in20', ['sv', 'rt'], 1500, a, true); } },
    { text: 'But the router has no entry for this incoming connection, so NAT and the firewall <b>drop it</b>. Also, the client announced its <b>private</b> address, which cannot be reached from the Internet. The transfer fails or hangs.',
      run(s) { s.at('in20', 'rt'); s.hide('in20'); s.show('xr');
        s.setText('l2T', '✖ Unsolicited incoming connection → dropped by NAT / firewall'); s.show('l2T');
        s.setText('l3T', '✖ And 192.168.1.10 is a private address: unreachable from the Internet'); s.show('l3T'); } },
    { text: '<b>Passive mode</b> fixes this. The client sends the passive command. The server answers: I am listening on port 51000, you connect to me.',
      async run(s, a) { s.hide('xr'); s.hide('l2T'); s.hide('l3T');
        s.setText('modeT', 'PASSIVE mode (PASV): the client opens the data connection');
        s.setText('l1T', '227 Entering Passive Mode (203,0,113,10,199,56) → port 199 × 256 + 56 = 51000');
        await fly(s, 'pasv', ['lap', 'rt', 'sv'], 1400, a); await fly(s, 'r227', ['sv', 'rt', 'lap'], 1500, a); } },
    { text: 'Now the <b>client</b> opens the data connection itself, outwards, like any normal connection. The router allows it, and the file comes back on that same connection. So passive mode works through NAT and firewalls. It is the usual choice today, and popular clients like FileZilla use it by default.',
      async run(s, a) { await fly(s, 'out', ['lap', 'rt', 'sv'], 1500, a); await fly(s, 'file', ['sv', 'rt', 'lap'], 1500, a);
        s.setText('l2T', '✔ Outgoing connection from the laptop: NAT and firewall allow it'); s.show('l2T');
        s.setText('l3T', 'The server\'s firewall must allow its range of passive ports'); s.show('l3T'); } },
    { text: 'Remember it like this. Active: the server connects to the client. Passive: the client connects to the server. Port 21 is used in both modes. Port 20 is used only in active mode.',
      run(s) { s.setText('modeT', 'Who opens the data connection?'); s.setText('l1T', 'Port 21 (control) in both modes · port 20 only in active mode');
        s.setText('l2T', '✖ Active (PORT): server connects in from port 20 → blocked by NAT / firewall'); s.show('l2T');
        s.setText('l3T', '✔ Passive (PASV): client connects out to the port the server picked → works'); s.show('l3T'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'email',
  title: 'The journey of one email: submit (587), find MX, relay (25), then read (IMAP / POP3)',
  build(s) {
    s.node('ph', 70, 125, '📱', 'Priya\'s phone\n(mail app)', XS);
    s.node('s1', 285, 125, '🏢', 'Priya\'s server\n(gmail.com)', XS);
    s.node('s2', 540, 125, '🏢', 'Rahul\'s server\n(example.org)', XS);
    s.node('lap', 730, 125, '💻', 'Rahul\'s laptop', XS);
    s.node('ph2', 730, 265, '📱', 'Rahul\'s phone', XS);
    s.node('dns', 285, 270, '📖', 'DNS', XS);
    s.link('a1', 'ph', 's1'); s.link('a2', 's1', 's2'); s.link('a3', 's2', 'lap'); s.link('a4', 's2', 'ph2');
    s.link('ad', [285, 203], 'dns', { dashed: true });
    s.tag('to', 215, 40, '✉ To: rahul@example.org', 'note');
    s.tag('h1', 178, 98, '① SMTP 587', 'note');
    s.tag('h2', 355, 215, '② MX lookup', 'note');
    s.tag('h3', 412, 98, '③ SMTP 25', 'note');
    s.tag('h4', 635, 98, '④ IMAP', 'good');
    s.tag('mb', 520, 215, '📥 stored in Rahul\'s mailbox', 'good');
    s.packet('m1', '✉ email', '#fbbf24');
    s.packet('mxq', 'MX of example.org?', '#a78bfa');
    s.packet('mxa', 'MX → mail.example.org', '#c4b5fd');
    s.packet('m2', '✉ email', '#fbbf24');
    s.packet('m3', '✉ email', '#4ade80');
    s.packet('m4', '✉ email', '#4ade80');
    s.tag('b1', 400, 350, '', 'plain');
    s.tag('big', 400, 388, 'SMTP pushes (587 submit, 25 relay) · IMAP / POP3 pull', 'big');
  },
  steps: [
    { text: 'Priya writes an email to Rahul at example.org, in the mail app on her phone. That app is called the <b>mail user agent</b>. Let us follow the email, hop by hop.',
      run(s) { showAll(s, ['ph', 's1', 's2', 'lap', 'ph2', 'dns', 'a1', 'a2', 'a3', 'a4', 'ad', 'to']); } },
    { text: 'Hop one is <b>submission</b>. The app hands the email to Priya\'s own mail server using <b>SMTP</b>, on <b>port 587</b>. She must log in, and the connection is protected with TLS.',
      async run(s, a) { s.show('h1'); s.setText('b1', 'Submission: SMTP to port 587 + login + TLS (or port 465: TLS from the first byte)'); s.show('b1');
        await fly(s, 'm1', ['ph', 's1'], 1500, a); s.hl('s1'); } },
    { text: 'Next, Priya\'s server must find Rahul\'s mail server. It asks <b>DNS</b> for the <b>MX record</b> of example.org. MX means mail exchanger. DNS answers with the name of the receiving mail server. Lesson 29 covers DNS.',
      async run(s, a) { s.hl('s1', false); s.show('h2'); s.setText('b1', 'MX record = "mail for example.org goes to mail.example.org"');
        await fly(s, 'mxq', ['s1', 'dns'], 1300, a); await fly(s, 'mxa', ['dns', 's1'], 1300, a); } },
    { text: 'Hop three is the <b>relay</b>. Priya\'s server opens an SMTP connection to Rahul\'s server on <b>port 25</b>, and pushes the email across. Mail servers talk to each other on port 25.',
      async run(s, a) { s.show('h3'); s.setText('b1', 'Relay: server-to-server SMTP on port 25 (may pass through more than one server)');
        await fly(s, 'm2', ['s1', 's2'], 1600, a); s.hl('s2'); } },
    { text: 'Rahul\'s server stores the email in his <b>mailbox</b>. Notice that SMTP only pushes mail towards the receiver. It never fetches mail for the person reading it.',
      run(s) { s.hl('s2', false); s.show('mb'); s.setText('b1', 'SMTP has now finished its job: the email waits in the mailbox'); } },
    { text: 'Finally, Rahul reads it. His laptop and phone <b>pull</b> the email from the mailbox using an access protocol: <b>IMAP</b>, or the older <b>POP3</b>. So, SMTP pushes, and IMAP or POP3 pull.',
      async run(s, a) { s.show('h4'); s.setText('b1', 'Access: IMAP (143, TLS 993) or POP3 (110, TLS 995) · webmail in a browser uses HTTPS');
        await Promise.all([fly(s, 'm3', ['s2', 'lap'], 1400, a, true), fly(s, 'm4', ['s2', 'ph2'], 1600, a, true)]);
        s.at('m3', 'lap'); s.at('m4', 'ph2'); s.hide('m3'); s.hide('m4'); s.hl('lap'); s.hl('ph2'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'popimap',
  title: 'POP3 vs IMAP with two devices: download-and-delete vs keep-and-sync',
  build(s) {
    s.area('pa', 400, 100, 770, 160, 'POP3: download, then (by default) delete from the server', '');
    s.area('ia', 400, 282, 770, 160, 'IMAP: mail stays on the server, every device syncs', '');
    s.node('srvP', 100, 108, '🗄️', 'Mail server', XS);
    s.node('lapP', 450, 108, '💻', 'Laptop', XS);
    s.node('phP', 690, 108, '📱', 'Phone', XS);
    s.node('srvI', 100, 290, '🗄️', 'Mail server', XS);
    s.node('lapI', 450, 290, '💻', 'Laptop', XS);
    s.node('phI', 690, 290, '📱', 'Phone', XS);
    s.tag('boxP', 100, 58, '📬 3 emails', 'note');
    s.tag('lapPt', 450, 58, '', 'good');
    s.tag('phPt', 690, 58, '', 'bad');
    s.tag('boxI', 135, 240, '📬 3 emails', 'note');
    s.tag('lapIt', 450, 240, '', 'good');
    s.tag('phIt', 690, 240, '', 'good');
    s.packet('e1', '✉✉✉ download all', '#fbbf24');
    s.packet('q', 'any mail?', '#94a3b8');
    s.packet('none', '0 emails', '#f87171');
    s.packet('e2', '✉ read 1 email', '#38bdf8');
    s.packet('e3', '✉✉✉ same inbox', '#4ade80');
    s.tag('big', 400, 388, 'POP3 = one device, offline · IMAP = many devices, synced', 'big');
  },
  steps: [
    { text: 'Rahul reads mail on a laptop and a phone. The top lane uses <b>POP3</b>, the Post Office Protocol. The bottom lane uses <b>IMAP</b>, the Internet Message Access Protocol. Both mailboxes start with three emails.',
      run(s) { showAll(s, ['pa', 'ia', 'srvP', 'lapP', 'phP', 'srvI', 'lapI', 'phI', 'boxP', 'boxI']); } },
    { text: 'With POP3, the laptop connects, downloads all three emails, and by default the server then <b>deletes</b> them. The mail now lives only on the laptop, where it can be read offline.',
      async run(s, a) { await fly(s, 'e1', ['srvP', 'lapP'], 1600, a);
        s.setText('boxP', '📭 empty'); s.setText('lapPt', '3 emails stored here'); s.show('lapPt'); } },
    { text: 'Later, Rahul opens his phone. It asks the same server for mail, but the mailbox is <b>empty</b>. So POP3 suits <b>one device</b>, not many. Many apps offer a leave a copy on the server option, but they still do not sync what you read.',
      async run(s, a) { await fly(s, 'q', ['phP', [570, 150], [230, 150], 'srvP'], 1600, a); await fly(s, 'none', ['srvP', [230, 150], [570, 150], 'phP'], 1600, a);
        s.setText('phPt', 'phone sees nothing'); s.show('phPt'); } },
    { text: 'With IMAP, the emails <b>stay on the server</b>. The laptop shows the inbox, and Rahul reads one email. IMAP marks it as <b>seen</b>, on the server itself.',
      async run(s, a) { await fly(s, 'e2', ['srvI', 'lapI'], 1500, a);
        s.setText('boxI', '📬 3 emails · 1 marked Seen'); s.setText('lapIt', 'inbox: 3 · 1 read'); s.show('lapIt'); } },
    { text: 'When the phone connects, it sees the <b>same three emails</b>, with the same one already read. Folders, deletes and read marks all sync, because the master copy lives on the server.',
      async run(s, a) { await fly(s, 'e3', ['srvI', [270, 335], [570, 335], 'phI'], 1700, a);
        s.setText('phIt', 'same inbox · 1 read'); s.show('phIt'); } },
    { text: 'The trade-off: POP3 is simple and works offline, but ties your mail to one device. IMAP needs server storage, and works best online, though apps keep a copy for offline reading. Most people today use IMAP, like Gmail on many devices.',
      run(s) { s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ssh',
  title: 'An SSH session: verify the server, encrypt everything, then work',
  build(s) {
    s.tag('cmd', 400, 42, '$ ssh priya@203.0.113.10', 'title');
    s.node('lap', 95, 190, '💻', 'Your laptop\n(ssh client)', SM);
    s.node('sv', 705, 190, '☁️', 'Cloud server\n(sshd on port 22)', SM);
    s.link('ln', 'lap', 'sv', { dashed: true });
    s.bar('tun', 400, 190, 532, 52, '🔒 encrypted SSH channel', '#0e7490');
    s.packet('tcp', 'TCP → port 22', '#94a3b8');
    s.packet('hk', '🔑 server host key', '#fbbf24');
    s.packet('login', '🔒 login', '#fde68a');
    s.packet('c1', '🔒 command', '#38bdf8');
    s.packet('o1', '🔒 output', '#4ade80');
    s.packet('f1', '🔒 scp app.zip', '#a78bfa');
    s.tag('eve', 400, 125, 'On the wire: only scrambled bytes', 'good');
    s.tag('fp', 400, 285, '', 'note');
    s.tag('kh', 400, 315, '', 'plain');
    s.tag('use', 400, 345, '', 'plain');
    s.tag('big', 400, 388, 'SSH: encrypted login, commands, file copies · port 22', 'big');
  },
  steps: [
    { text: '<b>SSH</b>, the <b>Secure Shell</b>, lets you log in to a remote computer and run commands on it, safely, over a network you do not trust. You type the SSH command, followed by user at host. The client connects to <b>port 22</b>.',
      async run(s, a) { showAll(s, ['cmd', 'lap', 'sv', 'ln']); await fly(s, 'tcp', ['lap', 'sv'], 1400, a); } },
    { text: 'First, the two sides agree on encryption keys, and the <b>server proves who it is</b> with its host key. On the very first connection, the client shows that key\'s fingerprint and asks you to confirm it. After that, it remembers the key.',
      async run(s, a) { await fly(s, 'hk', ['sv', 'lap'], 1500, a);
        s.setText('fp', 'First time: the client shows the host key fingerprint and asks yes or no'); s.show('fp');
        s.setText('kh', 'Remembered in ~/.ssh/known_hosts · if the key later changes, ssh warns you'); s.show('kh'); } },
    { text: 'Now everything travels inside an <b>encrypted channel</b>. Next you log in, with a password, or better, with a key, as the next scene shows. Even the password travels encrypted.',
      async run(s, a) { s.hide('ln'); s.show('tun'); await fly(s, 'login', ['lap', 'sv'], 1400, a); } },
    { text: 'You type commands, and see their output, just as if you were sitting at the server. Anyone capturing the traffic sees only scrambled bytes, and cannot change them without being detected.',
      async run(s, a) { s.hide('ln'); s.show('tun'); await fly(s, 'c1', ['lap', 'sv'], 1300, a); await fly(s, 'o1', ['sv', 'lap'], 1300, a); s.show('eve'); } },
    { text: 'The same secure connection also copies files. <b>SCP</b> and <b>SFTP</b> both run over SSH, on the same port 22. This is how developers deploy code, edit settings and fetch logs on cloud servers.',
      async run(s, a) { s.hide('ln'); s.show('tun'); await fly(s, 'f1', ['lap', 'sv'], 1500, a);
        s.setText('use', 'scp file priya@host:/path  ·  sftp priya@host  ·  both use the SSH login and encryption'); s.show('use'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'keys',
  title: 'Key-based SSH login: the private key never leaves your laptop',
  build(s) {
    s.tag('gen', 400, 42, '$ ssh-keygen -t ed25519   →   two matching files', 'title');
    s.node('lap', 110, 175, '💻', 'Your laptop', SM);
    s.node('sv', 690, 175, '🗄️', 'Server', SM);
    s.link('ln', 'lap', 'sv', { dashed: true });
    s.tag('priv', 215, 285, '🔑 Private key: id_ed25519 (secret, stays here)', 'bad');
    s.tag('pub', 215, 320, '🔓 Public key: id_ed25519.pub (safe to share)', 'good');
    s.tag('ak', 590, 285, 'authorized_keys: 🔓 your public key', 'good');
    s.tag('cp', 400, 82, 'Copy only the .pub file into the server\'s ~/.ssh/authorized_keys', 'plain');
    s.tag('sigT', 400, 125, 'Laptop signs data that includes this session\'s unique ID', 'note');
    s.tag('chk', 400, 352, 'Server checks the signature with your public key → it matches → logged in', 'good');
    s.tag('why', 590, 320, 'A stolen public key is useless', 'plain');
    s.packet('pubk', '🔓 public key', '#4ade80');
    s.packet('sig', '✍ signature', '#fbbf24');
    s.packet('ok', '✔ welcome', '#4ade80');
    s.tag('big', 400, 388, 'No password crosses the network · private key never leaves', 'big');
  },
  steps: [
    { text: 'Passwords can be guessed, reused or stolen. SSH has a safer way to log in: a <b>key pair</b>. A key generator tool makes two matching keys on your laptop. A <b>private key</b>, which you keep secret, and a <b>public key</b>, which you may share.',
      run(s) { showAll(s, ['gen', 'lap', 'sv', 'ln', 'priv', 'pub']); } },
    { text: 'You copy <b>only the public key</b> to the server, into a file called authorized keys. The private key never leaves your laptop.',
      async run(s, a) { s.show('cp'); await fly(s, 'pubk', ['lap', 'sv'], 1500, a); s.show('ak'); } },
    { text: 'When you log in, your laptop uses the private key to <b>sign</b> some data that includes a value unique to this session. It sends only the signature.',
      async run(s, a) { s.hide('cp'); s.show('sigT'); await fly(s, 'sig', ['lap', 'sv'], 1500, a); } },
    { text: 'The server checks the signature using your public key. If it matches, you are in. No password, and no private key, ever crossed the network.',
      async run(s, a) { s.show('chk'); await fly(s, 'ok', ['sv', 'lap'], 1300, a); s.hl('lap'); } },
    { text: 'Why is this safer? There is no password to guess or steal, and a copy of the public key is useless to an attacker. Just protect the private key, ideally with a passphrase. Lesson 37 explains the cryptography behind it.',
      run(s) { s.hl('lap', false); s.show('why'); s.show('big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sniff',
  title: 'Café Wi-Fi: Telnet (and plain FTP) show your password, SSH does not',
  build(s) {
    s.area('ta', 400, 104, 770, 164, 'Telnet (port 23): everything in plain text', '');
    s.area('sa', 400, 288, 770, 155, 'SSH (port 22): everything encrypted', '');
    s.node('tl', 85, 95, '💻', '', XS); s.node('ts', 715, 95, '🗄️', '', XS);
    s.node('sl', 85, 275, '💻', '', XS); s.node('ss', 715, 275, '🗄️', '', XS);
    s.link('lt', 'tl', 'ts', { dashed: true }); s.link('ls', 'sl', 'ss', { dashed: true });
    s.tag('ev1', 400, 133, '🕵️ someone on the same Wi-Fi captures packets', 'plain');
    s.tag('ev2', 400, 313, '🕵️ same eavesdropper, same Wi-Fi', 'plain');
    s.tag('capT', 400, 165, '', 'bad');
    s.tag('capS', 400, 343, '', 'good');
    s.tag('ftpT', 400, 63, 'Plain FTP on port 21 is the same: USER and PASS in clear text', 'note');
    s.packet('t1', 'login: priya', '#f87171');
    s.packet('t2', 'Password: cricket123', '#f87171');
    s.packet('s1', '🔒 a7 f3 9c 0e …', '#4ade80');
    s.packet('s2', '🔒 5b d2 18 c4 …', '#4ade80');
    s.tag('big', 400, 389, 'Telnet 23: plain text · SSH 22: encrypted + server verified', 'big');
  },
  steps: [
    { text: 'Same task, two protocols. Priya logs in to a server from a café\'s public Wi-Fi. Someone on the same network is capturing every packet, with a tool like Wireshark.',
      run(s) { showAll(s, ['ta', 'sa', 'tl', 'ts', 'sl', 'ss', 'lt', 'ls', 'ev1', 'ev2']); } },
    { text: 'Top lane: <b>Telnet</b>, on port 23. Telnet sends everything as <b>plain text</b>. The captured packets show her user name and her password, letter by letter.',
      async run(s, a) { await fly(s, 't1', ['tl', 'ts'], 1300, a); await fly(s, 't2', ['tl', 'ts'], 1400, a);
        s.setText('capT', '✖ Captured: login priya · Password cricket123'); s.show('capT'); } },
    { text: 'Plain old <b>FTP</b>, on port 21, has the same problem. Its login commands, and the files themselves, travel unencrypted.',
      run(s) { s.show('ftpT'); } },
    { text: 'Bottom lane: <b>SSH</b>, on port 22. The same login is encrypted before it leaves the laptop. The eavesdropper captures only random-looking bytes.',
      async run(s, a) { await fly(s, 's1', ['sl', 'ss'], 1300, a); await fly(s, 's2', ['sl', 'ss'], 1300, a);
        s.setText('capS', '✔ Captured: a7 f3 9c 0e 5b d2 … (unreadable)'); s.show('capS'); } },
    { text: 'SSH also checks the server\'s identity with its host key, so a fake server can be detected. Telnet checks nothing. That is why Telnet is usually switched off on servers and routers today, and SSH is used instead.',
      run(s) { s.show('big'); } },
  ]
},

];
