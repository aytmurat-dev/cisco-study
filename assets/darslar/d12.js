// 12-dars: Statik marshrutlash (2 router)
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .06, y: .5, tag: {ip: '192.168.10.10', gw: 'GW 192.168.10.1'}},
  {id: 'SW1', t: 'switch', x: .23, y: .5},
  {id: 'R1', t: 'router', x: .41, y: .5, up: 1, tag: {r: ''}},
  {id: 'R2', t: 'router', x: .59, y: .5, up: 1, tag: {r: ''}},
  {id: 'SW2', t: 'switch', x: .77, y: .5},
  {id: 'PC2', t: 'pc', x: .94, y: .5, tag: {ip: '192.168.20.10', gw: 'GW 192.168.20.1'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L3', k: 'x', a: ['R1', 'G0/1'], b: ['R2', 'G0/1']},
  {id: 'L4', a: ['R2', 'G0/0'], b: ['SW2', 'G0/1']},
  {id: 'L5', a: ['SW2', 'Fa0/1'], b: ['PC2', 'Fa0']}
];
const zones = () => [
  {id: 'Z1', x: .005, y: .06, w: .3, h: .88, n: '192.168.10.0/24', c: 'a'},
  {id: 'Z3', x: .345, y: .06, w: .31, h: .88, n: '10.0.0.0/24', c: 'c'},
  {id: 'Z2', x: .695, y: .06, w: .3, h: .88, n: '192.168.20.0/24', c: 'b'}
];
const SZ = {hh: 420, mh: 720};

const ifc = (r, lan, wan) => [
  {p: 'Router>', c: 'enable'},
  {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
  {p: 'Router(config)#', c: 'hostname ' + r},
  {p: r + '(config)#', c: 'interface GigabitEthernet0/0', alt: ['int g0/0'], n: 'LAN tomoni'},
  {p: r + '(config-if)#', c: 'ip address ' + lan + ' 255.255.255.0'},
  {p: r + '(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/0')},
  {p: r + '(config-if)#', c: 'interface GigabitEthernet0/1', alt: ['int g0/1'], n: 'Qo‘shni router tomoni'},
  {p: r + '(config-if)#', c: 'ip address ' + wan + ' 255.255.255.0'},
  {p: r + '(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/1')},
  {p: r + '(config-if)#', c: 'exit'}
];
const SAVE = r => [
  {p: r + '(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
  {p: r + '#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
];
const RT1 = O.route([['10.0.0.0', '10.0.0.1', 'GigabitEthernet0/1'], ['192.168.10.0', '192.168.10.1', 'GigabitEthernet0/0'], ['S', '192.168.20.0', '10.0.0.2']]);
const RT2 = O.route([['10.0.0.0', '10.0.0.2', 'GigabitEthernet0/1'], ['S', '192.168.10.0', '10.0.0.1'], ['192.168.20.0', '192.168.20.1', 'GigabitEthernet0/0']]);
const TR = (ip, hops) => 'Tracing route to ' + ip + ' over a maximum of 30 hops: \n\n' + hops.map((h, i) => '  ' + (i + 1) + '   0 ms      0 ms      0 ms      ' + h).join('\n') + '\n\nTrace complete.';

COURSE.lessons[12] = {
  lead: 'Router faqat o‘ziga <b>to‘g‘ridan-to‘g‘ri ulangan</b> tarmoqlarni biladi. Uzoqdagi tarmoqqa yo‘lni unga <b>biz o‘rgatishimiz</b> kerak. Bugun ikki routerli tarmoq quramiz va <code>ip route</code> buyrug‘i bilan statik marshrutlar yozamiz.',

  need: [[8, 'router interfeyslarini sozlash'], [11, 'marshrutlash jadvali va tracert']],

  goals: [
    'Router nega uzoqdagi tarmoqni bilmasligini tushuntirasiz',
    '<code>ip route</code> buyrug‘i bilan statik va default marshrut yozasiz',
    'Marshrut <b>ikki tomonga</b> kerakligini isbotlaysiz',
    '<code>show ip route</code> dagi <b>S</b> qatorini va <code>tracert</code> natijasini o‘qiysiz'
  ],

  result: 'ikki router orqali bog‘langan ikki maktab tarmog‘i.',

  analogy: {t: 'O‘xshatish: yo‘l ko‘rsatkichlari', p: 'Siz qishlog‘ingizdagi har bir ko‘chani bilasiz (ulangan tarmoqlar). Lekin qo‘shni tumandagi maktabga qanday borishni bilmaysiz. Yo‘l chetida ko‘rsatkich turibdi: «20-maktab → Ko‘prikdan o‘ting». <b>Statik marshrut</b> — routerga qo‘yilgan shunday ko‘rsatkich: «192.168.20.0 tarmog‘iga → 10.0.0.2 orqali». Qaytish yo‘li uchun esa narigi tomonda ham ko‘rsatkich kerak.'},

  steps: [
    {t: 'Muammo: router uzoqdagi tarmoqni bilmaydi', sc: 0,
      h: `<p>Router faqat o‘ziga <b>ulangan</b> tarmoqlarni biladi. Ikki router bo‘lsa, har biri narigi routerning LAN ini ko‘rmaydi.</p>
<div class="tbl"><table><thead><tr><th>Router</th><th>G0/0 (o‘z LAN i)</th><th>G0/1 (qo‘shni routerga)</th><th>Nimani bilmaydi</th></tr></thead><tbody>
<tr><td>R1</td><td>192.168.10.1</td><td>10.0.0.1</td><td><b>192.168.20.0</b></td></tr>
<tr><td>R2</td><td>192.168.20.1</td><td>10.0.0.2</td><td><b>192.168.10.0</b></td></tr></tbody></table></div>
<p>Routerlar orasidagi kabel ham alohida tarmoq: <code>10.0.0.0/24</code>. Kabel turi — Cross-Over.</p>`,
      k: 'Har bir router uchun so‘rang: «Qaysi tarmoq unga <b>ulanmagan</b>?» Aynan o‘shanga marshrut yoziladi.',
      q: {q: 'R1 ga qaysi tarmoq uchun marshrut kerak?', a: ['<code>10.0.0.0</code>', '<code>192.168.20.0</code>'], c: 1, w: '10.0.0.0 ga R1 o‘zi ulangan.'}},
    {t: 'Yechim: ip route buyrug‘i', cli: 0,
      h: `<p>Statik marshrut — administrator qo‘lda yozgan yo‘l:</p>
<pre class="code">ip route 192.168.20.0 255.255.255.0 10.0.0.2
         qayerga      maska         kim orqali</pre>
<p>Oxirgi manzil — <b>keyingi qadam</b> (next hop): qo‘shni routerning <b>bizga qaragan</b> porti.</p>`,
      k: 'O‘qilishi: «192.168.20.0 tarmog‘iga — 10.0.0.2 orqali».',
      q: {q: 'R2 dan <code>192.168.10.0</code> ga yo‘l. Keyingi qadam qaysi?', a: ['<code>10.0.0.1</code>', '<code>10.0.0.2</code>'], c: 0, w: '10.0.0.2 — R2 ning o‘zi. Keyingi qadam doim qo‘shni.'}},
    {t: 'Ikki tomon qoidasi', sc: 1, cli: 1,
      h: `<p>Ping — bu so‘rov <b>va</b> javob. So‘rov uchun R1 da yo‘l kerak, javob uchun R2 da.</p>
<div class="tbl"><table><thead><tr><th>R1 da yo‘l</th><th>R2 da yo‘l</th><th>PC1 → PC2</th></tr></thead><tbody>
<tr><td>yo‘q</td><td>—</td><td><code>Destination host unreachable.</code></td></tr>
<tr><td>bor</td><td>yo‘q</td><td><code>Request timed out.</code></td></tr>
<tr><td>bor</td><td>bor</td><td><code>Reply</code></td></tr></tbody></table></div>`,
      k: 'Borish yo‘lini yozdingizmi? Darhol <b>qaytish</b> yo‘lini ham yozing.',
      q: {q: 'R1 da marshrut bor, natija <code>Request timed out</code>. Avval qayerni tekshirasiz?', a: ['R2 marshrutini', 'PC1 kabelini'], c: 0, w: 'So‘rov ketgan, javob qaytmayapti.'}},
    {t: 'Tekshirish', cli: 2,
      h: `<p><code>show ip route</code> da yangi qator: <code>S 192.168.20.0/24 [1/0] via 10.0.0.2</code>. <b>S</b> — statik, <b>via</b> — orqali.</p>
<p>Kompyuterda: <code>TTL=126</code> (128 − 2 router). <code>tracert</code> qaysi routerda to‘xtasa, o‘sha routerning va undan keyingisining jadvalini tekshiring.</p>`,
      k: 'Jadvalda <b>S</b> yo‘q bo‘lsa, marshrut yozilmagan.',
      q: {q: 'Javobda <code>TTL=126</code>. Paket nechta routerdan o‘tgan?', a: ['1', '2', '3'], c: 1, w: '128 − 126 = 2.'}},
    {t: 'Default marshrut: qolgan hammasi shu yoqqa', sc: 2,
      h: `<p>Routerdan tashqariga yo‘l bitta bo‘lsa, har bir tarmoqni alohida yozish shart emas:</p>
<pre class="code">ip route 0.0.0.0 0.0.0.0 10.0.0.2</pre>
<p>Jadvalda u <code>S*</code> bilan belgilanadi. Maktab yoki uy routeri Internetga aynan shunday chiqadi.</p>`,
      k: 'Default marshrut — routerning «default gatewayi».',
      q: {q: 'R1 ortida faqat R2 bor, R2 ortida 10 ta tarmoq. R1 ga eng kamida nechta marshrut yetadi?', a: ['1 ta default', '10 ta statik'], c: 0, w: 'Hammasiga yo‘l bitta — R2 orqali.'}}
  ],

  scenes: [
    {
      title: 'Router uzoqdagi tarmoqni bilmaydi',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: 'Uchta tarmoq: ikkita LAN va routerlar orasidagi <code>10.0.0.0/24</code>. Interfeyslar sozlangan va yoqilgan, PC larda gateway bor.', a: []},
        {t: 'R1 jadvali: faqat <b>ulangan</b> tarmoqlar — 192.168.10.0 va 10.0.0.0. R2 da ham faqat o‘zinikilar.', a: [{tag: ['R1', 'r', 'C 192.168.10.0']}, {tag: ['R1', 's', 'C 10.0.0.0']}, {tag: ['R2', 'r', 'C 192.168.20.0']}, {tag: ['R2', 's', 'C 10.0.0.0']}]},
        {t: 'PC1 → PC2 ping. Paket gatewayga — R1 ga boradi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], l: 'ping'}}, {hi: 'R1'}]},
        {t: 'R1: «192.168.20.0? Jadvalimda yo‘q». Paket tashlanadi, PC1 ga xabar qaytadi.', a: [{say: ['R1', '192.168.20.0 — yo‘l yo‘q!', 'err']}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'arp', l: 'yo‘l yo‘q'}}, {say: ['PC1', 'Destination host unreachable.', 'err']}]}
      ]
    },
    {
      title: 'Statik marshrut: ikki tomonga',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: 'R1 ga ko‘rsatkich qo‘yamiz: <code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code> — «192.168.20.0 ga — R2 orqali».', a: [{hi: 'R1'}, {tag: ['R1', 'r', 'S 192.168.20.0']}, {tag: ['R1', 's', '→ 10.0.0.2']}]},
        {t: 'PC1 → PC2: paket R1 dan R2 ga, u yerdan PC2 ga yetib bordi!', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], l: 'ping'}}, {hi: 'PC2'}]},
        {t: 'PC2 javob qaytaradi. Javob R2 ga keladi. R2: «192.168.10.0? Bilmayman». Javob <b>yo‘qoladi</b>.', a: [{pkt: {p: ['PC2', 'SW2', 'R2'], c: 'rep', l: 'javob'}}, {say: ['R2', '192.168.10.0 — yo‘l yo‘q!', 'err']}, {say: ['PC1', 'Request timed out.', 'err']}]},
        {t: 'Bu eng ko‘p uchraydigan xato: marshrut faqat <b>bir tomonga</b> yozilgan. R2 ga ham ko‘rsatkich: <code>ip route 192.168.10.0 255.255.255.0 10.0.0.1</code>.', a: [{hi: 'R2'}, {tag: ['R2', 'r', 'S 192.168.10.0']}, {tag: ['R2', 's', '→ 10.0.0.1']}]},
        {t: 'Endi so‘rov ham, javob ham yetib boradi. <code>TTL=126</code>: ikki router orqali.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.20.10  TTL=126', 'ok']}]}
      ]
    },
    {
      title: 'Default marshrut: «qolgan hammasi — shu yoqqa»',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: 'R1 dan chiqish yo‘li faqat bitta — R2. Har bir uzoq tarmoqqa alohida qator yozish shart emas.', a: [{hi: 'R1'}]},
        {t: '<code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code> — <b>default marshrut</b>: jadvalda topilmagan har qanday manzil R2 ga yuboriladi.', a: [{tag: ['R1', 'r', 'S* 0.0.0.0/0']}, {tag: ['R1', 's', '→ 10.0.0.2']}, {say: ['R1', 'Gateway of last resort: 10.0.0.2']}]},
        {t: 'R2 da esa aniq marshrut turibdi: <code>192.168.10.0 → 10.0.0.1</code>.', a: [{tag: ['R2', 'r', 'S 192.168.10.0']}, {tag: ['R2', 's', '→ 10.0.0.1']}, {hi: 'R2'}]},
        {t: 'Ping ishlaydi. Default marshrut — xuddi kompyuterning default gatewayi, faqat router uchun.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.20.10', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'R1: interfeyslar va statik marshrut', dev: 'Router', end: 'R1#', lines: ifc('R1', '192.168.10.1', '10.0.0.1').concat([
      {p: 'R1(config)#', c: 'ip route 192.168.20.0 255.255.255.0 10.0.0.2', n: '20-tarmoqqa R2 orqali'}
    ], SAVE('R1'), [
      {p: 'R1#', c: 'show ip route', n: 'C, L va S qatorlar', o: RT1}
    ])},
    {title: 'R2: teskari yo‘nalish', dev: 'Router', end: 'R2#', lines: ifc('R2', '192.168.20.1', '10.0.0.2').concat([
      {p: 'R2(config)#', c: 'ip route 192.168.10.0 255.255.255.0 10.0.0.1', n: '10-tarmoqqa R1 orqali'}
    ], SAVE('R2'), [
      {p: 'R2#', c: 'show ip route', o: RT2}
    ])},
    {title: 'PC1: tekshiruv', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.20.10', n: 'TTL=126', o: O.ping('192.168.20.10', 126, 1)},
      {p: 'C:\\>', c: 'tracert 192.168.20.10', n: '3 qadam', o: TR('192.168.20.10', ['192.168.10.1', '10.0.0.2', '192.168.20.10'])}
    ]}
  ],

  mistakes: [
    ['<code>Destination host unreachable</code> (javob R1 dan)', 'R1 da uzoq tarmoqqa marshrut yo‘q', 'R1 da <code>ip route …</code>'],
    ['<code>Request timed out</code>, lekin R1 da marshrut bor', 'R2 da qaytish marshruti yo‘q', 'R2 da ham <code>ip route</code>: ikki tomon qoidasi'],
    ['<code>ip route</code> da keyingi qadam sifatida o‘z porti yozilgan (<code>10.0.0.1</code> R1 da)', 'Keyingi qadam — <b>qo‘shni</b> routerning porti', 'R1 da <code>… 10.0.0.2</code>'],
    ['Tarmoq o‘rniga host yozilgan: <code>ip route 192.168.20.10 255.255.255.0 …</code>', 'Router <code>%Inconsistent address and mask</code> deydi', 'Tarmoq manzili: <code>192.168.20.0</code>'],
    ['R1–R2 ulanishi qizil', 'Port o‘chiq yoki kabel turi noto‘g‘ri', 'Router–Router: Cross-Over; ikkala portda <code>no shutdown</code>'],
    ['R1 → R2 ga ping yo‘q (10.0.0.2)', 'Routerlar orasidagi tarmoq IP lari har xil tarmoqda', 'Ikkala port: <code>10.0.0.x 255.255.255.0</code>']
  ],

  practice: {
    title: 'Ikki maktab: statik marshrutlash',
    html: `<p><b>Vaziyat:</b> 1-maktab va 2-maktab tarmoqlari routerlar orqali bog‘lanishi kerak. Maska hamma joyda <code>255.255.255.0</code>.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Port</th><th>IP</th><th>Gateway</th></tr></thead><tbody>
<tr><td>R1</td><td>G0/0 (SW1 ga)</td><td>192.168.1.1</td><td>—</td></tr><tr><td>R1</td><td>G0/1 (R2 G0/1 ga, Cross-Over)</td><td>10.1.1.1</td><td>—</td></tr>
<tr><td>R2</td><td>G0/0 (SW2 ga)</td><td>192.168.2.1</td><td>—</td></tr><tr><td>R2</td><td>G0/1 (R1 G0/1 ga)</td><td>10.1.1.2</td><td>—</td></tr>
<tr><td>PC1</td><td>SW1 da</td><td>192.168.1.10</td><td>192.168.1.1</td></tr><tr><td>PC2</td><td>SW2 da</td><td>192.168.2.10</td><td>192.168.2.1</td></tr></tbody></table></div>`,
    steps: [
      ['Topologiyani quring, interfeys va kompyuterlarni sozlang.', 'barcha belgilar yashil'],
      ['R1: <code>ping 10.1.1.2</code>.', '<code>.!!!!</code> yoki <code>!!!!!</code> (nuqta — ARP sababli)'],
      ['PC1 → PC2 ga ping (hali marshrut yo‘q).', '<code>Destination host unreachable.</code>'],
      ['<b>Faqat R1</b> ga statik marshrut yozing. Yana ping.', '<code>Request timed out.</code> Nega? Yozing'],
      ['R2 ga ham marshrut yozing. Yana ping.', '<code>Reply</code>, TTL=126'],
      ['PC1: <code>tracert 192.168.2.10</code>.', '3 qator'],
      ['Ikkala routerni saqlang, fayl — <code>Familiya_12.pkt</code>.', '<code>[OK]</code> ikki marta']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>3-qadamda <code>Request timed out.</code>: so‘rov PC2 ga yetadi, lekin R2 javobni 192.168.1.0 ga qaytarishni bilmaydi.</li><li>R1: <code>ip route 192.168.2.0 255.255.255.0 10.1.1.2</code></li><li>R2: <code>ip route 192.168.1.0 255.255.255.0 10.1.1.1</code></li><li>Ping: TTL=126. <code>tracert</code>: 192.168.1.1 → 10.1.1.2 → 192.168.2.10.</li></ul>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(),
        zones: [{id: 'Z1', x: .005, y: .06, w: .3, h: .88, n: '192.168.1.0/24', c: 'a'}, {id: 'Z3', x: .345, y: .06, w: .31, h: .88, n: '10.1.1.0/24', c: 'c'}, {id: 'Z2', x: .695, y: .06, w: .3, h: .88, n: '192.168.2.0/24', c: 'b'}],
        devs: devs({PC1: {tag: {ip: '192.168.1.10', gw: 'GW 192.168.1.1'}}, PC2: {tag: {ip: '192.168.2.10', gw: 'GW 192.168.2.1'}}}),
        steps: [
          {t: 'Interfeyslar sozlangan. R1 → R2 (10.1.1.2) ping ishlaydi: bu ulangan tarmoq.', a: [{pkt: {p: ['R1', 'R2'], back: true, l: 'ping'}}, {say: ['R1', '10.1.1.2: OK', 'ok']}]},
          {t: 'Faqat R1 da marshrut: so‘rov boradi, javob R2 da yo‘qoladi.', a: [{tag: ['R1', 'r', 'S 192.168.2.0']}, {tag: ['R1', 's', '→ 10.1.1.2']}, {pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], l: 'ping'}}, {pkt: {p: ['PC2', 'SW2', 'R2'], c: 'rep', l: 'javob'}}, {say: ['R2', '192.168.1.0 ?', 'err']}, {say: ['PC1', 'Request timed out.', 'err']}]},
          {t: 'R2 ga ham marshrut: <code>192.168.1.0 via 10.1.1.1</code>.', a: [{tag: ['R2', 'r', 'S 192.168.1.0']}, {tag: ['R2', 's', '→ 10.1.1.1']}, {hi: 'R2'}]},
          {t: 'Ping ishlaydi, TTL=126.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.2.10  TTL=126', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1', dev: 'Router', end: 'R1#', lines: ifc('R1', '192.168.1.1', '10.1.1.1').concat([
          {p: 'R1(config)#', c: 'ip route 192.168.2.0 255.255.255.0 10.1.1.2'}], SAVE('R1'))},
        {title: 'R2', dev: 'Router', end: 'R2#', lines: ifc('R2', '192.168.2.1', '10.1.1.2').concat([
          {p: 'R2(config)#', c: 'ip route 192.168.1.0 255.255.255.0 10.1.1.1'}], SAVE('R2'))}
      ]
    }
  },

  sum: [
    'Router ulanmagan tarmoqni o‘zi bilmaydi.',
    '<code>ip route</code> tarmoq, maska, keyingi qadam.',
    'Marshrut ikki tomonga ham kerak.',
    'Chiqish yo‘li bitta bo‘lsa, default marshrut yetadi.'
  ],

  terms: [['Statik marshrut', 'qo‘lda yozilgan yo‘l'], ['Keyingi qadam (next hop)', 'qo‘shni routerning bizga qaragan porti'], ['Default marshrut', 'jadvalda topilmagan barcha manzillar uchun yo‘l'], ['S va S*', 'jadvalda statik va default marshrut belgisi']],

  quiz: [
    {q: 'Router qaysi tarmoqlarni o‘zi (sozlamasiz) biladi?', a: ['Barcha Internet tarmoqlarini', 'Faqat o‘ziga to‘g‘ridan-to‘g‘ri ulangan tarmoqlarni', 'Hech qaysini', 'Qo‘shni routerning tarmoqlarini'], c: 1, s: 1, w: 'Qolganlariga yo‘lni biz yozamiz.'},
    {q: 'Statik marshrut buyrug‘i qaysi?', a: ['<code>route add 192.168.20.0</code>', '<code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code>', '<code>ip address 192.168.20.0 255.255.255.0</code>', '<code>static 192.168.20.0</code>'], c: 1, s: 2, w: 'Tartibi: tarmoq, maska, keyingi qadam.'},
    {q: '<code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code> da <code>10.0.0.2</code> nima?', a: ['Manzil tarmog‘i', 'Maska', 'Keyingi qadam (qo‘shni router porti)', 'PC2 manzili'], c: 2, s: 2, w: 'Paket shu manzilga uzatiladi.'},
    {q: 'R1 da marshrut bor, R2 da qaytish marshruti yo‘q. PC1 → PC2 ping natijasi?', a: ['Ishlaydi', 'Request timed out', 'TTL=126', 'Invalid command'], c: 1, s: 3, w: 'So‘rov yetadi, javob R2 da yo‘qoladi.'},
    {q: '<code>show ip route</code> dagi <b>S</b> harfi?', a: ['Switch', 'Statik marshrut', 'Server', 'Shutdown'], c: 1, s: 4, w: 'S — static.'},
    {q: 'Default marshrut qanday yoziladi?', a: ['<code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code>', '<code>ip route default 10.0.0.2</code>', '<code>ip default-gateway 10.0.0.2</code>', '<code>ip route 255.255.255.255 0.0.0.0</code>'], c: 0, s: 5, w: '0.0.0.0 0.0.0.0 — «istalgan manzil».'},
    {q: 'Ikki router orqali kelgan javobda TTL qancha?', a: ['128', '127', '126', '255'], c: 2, s: 4, w: '128 − 2 = 126.'},
    {q: 'Ikki router bir-biriga qaysi kabel bilan ulanadi?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Kerak emas'], c: 1, s: 1, w: 'Bir xil turdagi qurilmalar — Cross-Over.'},
    {q: '<code>Reply from 192.168.10.1: Destination host unreachable</code> chiqdi. Qayerdan izlaysiz?', a: ['PC2 gatewayi', 'R1 marshrutlash jadvali', 'SW2 kabeli', 'PC1 maskasi'], c: 1, s: 3, w: 'Bu xabarni R1 qaytardi: u manzil tarmog‘ini bilmaydi.'},
    {q: '<code>Gateway of last resort is 10.0.0.2</code> nimani bildiradi?', a: ['Default marshrut sozlangan', 'Router ishlamayapti', 'PC gatewayi xato', 'DHCP yoqilgan'], c: 0, s: 5, w: 'Topilmagan manzillar 10.0.0.2 ga yuboriladi.'}
  ],

  homework: {
    title: 'Default marshrut bilan',
    html: `<ol><li>Amaliy topshiriqdagi tarmoqda R1 dagi statik marshrutni o‘chiring: <code>no ip route 192.168.2.0 255.255.255.0 10.1.1.2</code>.</li><li>O‘rniga default marshrut yozing. <code>show ip route</code> da qanday qator paydo bo‘ldi? <code>Gateway of last resort</code> qatori nima deydi?</li><li>PC1 → PC2 ping ishlaydimi?</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>R2 ortida to‘rtta tarmoq bor. R1 ga nechta statik yoki nechta default marshrut kerak?</li><li>Nima uchun R2 da ham default marshrut yozish yaxshi fikr emas, agar R2 ning o‘zi Internetga ulangan bo‘lsa?</li><li><code>ip route</code> da «keyingi qadam» qaysi qurilmaning qaysi porti bo‘ladi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>R1: <code>ip route 0.0.0.0 0.0.0.0 10.1.1.2</code>. Jadvalda: <code>S*   0.0.0.0/0 [1/0] via 10.1.1.2</code> va <code>Gateway of last resort is 10.1.1.2 to network 0.0.0.0</code>. Ping ishlaydi.</li></ul>
<ol><li>4 ta statik qator yoki <b>1 ta</b> default marshrut.</li><li>R2 ning default marshruti Internet tomonga qarashi kerak. Agar u R1 ga qaratilsa, noma’lum paketlar R1 va R2 o‘rtasida aylanib qoladi (TTL tugaguncha).</li><li>Qo‘shni routerning <b>bizga qaragan</b> porti IP manzili.</li></ol>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(),
        zones: [{id: 'Z1', x: .005, y: .06, w: .3, h: .88, n: '192.168.1.0/24', c: 'a'}, {id: 'Z3', x: .345, y: .06, w: .31, h: .88, n: '10.1.1.0/24', c: 'c'}, {id: 'Z2', x: .695, y: .06, w: .3, h: .88, n: '192.168.2.0/24', c: 'b'}],
        devs: devs({PC1: {tag: {ip: '192.168.1.10', gw: 'GW 192.168.1.1'}}, PC2: {tag: {ip: '192.168.2.10', gw: 'GW 192.168.2.1'}}, R1: {tag: {r: 'S 192.168.2.0', s: '→ 10.1.1.2'}}, R2: {tag: {r: 'S 192.168.1.0', s: '→ 10.1.1.1'}}}),
        steps: [
          {t: 'Boshlanish: ikkala routerda aniq statik marshrut.', a: []},
          {t: 'R1 dagi marshrutni o‘chirib, default marshrut yozdik.', a: [{hi: 'R1'}, {tag: ['R1', 'r', 'S* 0.0.0.0/0']}, {tag: ['R1', 's', '→ 10.1.1.2']}, {say: ['R1', 'Gateway of last resort is 10.1.1.2']}]},
          {t: 'PC1 → PC2: ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.2.10', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: default marshrutga o‘tish', dev: 'R1', end: 'R1#', lines: [
          {p: 'R1>', c: 'enable'},
          {p: 'R1#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'R1(config)#', c: 'no ip route 192.168.2.0 255.255.255.0 10.1.1.2', n: 'Eski marshrutni o‘chirish'},
          {p: 'R1(config)#', c: 'ip route 0.0.0.0 0.0.0.0 10.1.1.2', n: 'Default marshrut'},
          {p: 'R1(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'R1#', c: 'show ip route', n: 'S* qatori', o: O.route([['S', '0.0.0.0', '10.1.1.2'], ['10.1.1.0', '10.1.1.1', 'GigabitEthernet0/1'], ['192.168.1.0', '192.168.1.1', 'GigabitEthernet0/0']], '10.1.1.2')}
        ]}
      ]
    }
  }
};
}
