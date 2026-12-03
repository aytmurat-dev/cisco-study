// 12-dars: Statik marshrutlash (2 router)
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .06, y: .5, tag: {ip: '192.168.10.10', gw: 'GW .10.1'}},
  {id: 'SW1', t: 'switch', x: .23, y: .5},
  {id: 'R1', t: 'router', x: .41, y: .5, up: 1, tag: {r: ''}},
  {id: 'R2', t: 'router', x: .59, y: .5, up: 1, tag: {r: ''}},
  {id: 'SW2', t: 'switch', x: .77, y: .5},
  {id: 'PC2', t: 'pc', x: .94, y: .5, tag: {ip: '192.168.20.10', gw: 'GW .20.1'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L3', a: ['R1', 'G0/1'], b: ['R2', 'G0/1']},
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
  goals: [
    'Router nega uzoqdagi tarmoqni bilmasligini tushuntirasiz',
    '<code>ip route</code> buyrug‘i bilan statik va default marshrut yozasiz',
    'Marshrut <b>ikki tomonga</b> kerakligini isbotlaysiz',
    '<code>show ip route</code> dagi <b>S</b> qatorini va <code>tracert</code> natijasini o‘qiysiz'
  ],
  analogy: {t: 'O‘xshatish: yo‘l ko‘rsatkichlari', p: 'Siz qishlog‘ingizdagi har bir ko‘chani bilasiz (ulangan tarmoqlar). Lekin qo‘shni tumandagi maktabga qanday borishni bilmaysiz. Yo‘l chetida ko‘rsatkich turibdi: «20-maktab → Ko‘prikdan o‘ting». <b>Statik marshrut</b> — routerga qo‘yilgan shunday ko‘rsatkich: «192.168.20.0 tarmog‘iga → 10.0.0.2 orqali». Qaytish yo‘li uchun esa narigi tomonda ham ko‘rsatkich kerak.'},

  scenes: [
    {
      title: 'Router uzoqdagi tarmoqni bilmaydi',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: 'Uchta tarmoq: ikkita LAN va routerlar orasidagi <code>10.0.0.0/24</code>. Interfeyslar sozlangan va yoqilgan, PC larda gateway bor.', a: []},
        {t: 'R1 jadvali: faqat <b>ulangan</b> tarmoqlar — 192.168.10.0 va 10.0.0.0. R2 da ham faqat o‘zinikilar.', a: [{tag: ['R1', 'r', 'C .10.0, C 10.0.0.0']}, {tag: ['R2', 'r', 'C .20.0, C 10.0.0.0']}]},
        {t: 'PC1 → PC2 ping. Paket gatewayga — R1 ga boradi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], l: 'ping'}}, {hi: 'R1'}]},
        {t: 'R1: «192.168.20.0? Jadvalimda yo‘q». Paket tashlanadi, PC1 ga xabar qaytadi.', a: [{say: ['R1', '192.168.20.0 — yo‘l yo‘q!', 'err']}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'arp', l: 'yo‘l yo‘q'}}, {say: ['PC1', 'Destination host unreachable.', 'err']}]}
      ]
    },
    {
      title: 'Statik marshrut: ikki tomonga',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: 'R1 ga ko‘rsatkich qo‘yamiz: <code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code> — «20-tarmoqqa R2 orqali».', a: [{hi: 'R1'}, {tag: ['R1', 'r', 'S .20.0 via 10.0.0.2']}]},
        {t: 'PC1 → PC2: paket R1 dan R2 ga, u yerdan PC2 ga yetib bordi!', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], l: 'ping'}}, {hi: 'PC2'}]},
        {t: 'PC2 javob qaytaradi. Javob R2 ga keladi. R2: «192.168.10.0? Bilmayman». Javob <b>yo‘qoladi</b>.', a: [{pkt: {p: ['PC2', 'SW2', 'R2'], c: 'rep', l: 'javob'}}, {say: ['R2', '192.168.10.0 — yo‘l yo‘q!', 'err']}, {say: ['PC1', 'Request timed out.', 'err']}]},
        {t: 'Bu eng ko‘p uchraydigan xato: marshrut faqat <b>bir tomonga</b> yozilgan. R2 ga ham ko‘rsatkich: <code>ip route 192.168.10.0 255.255.255.0 10.0.0.1</code>.', a: [{hi: 'R2'}, {tag: ['R2', 'r', 'S .10.0 via 10.0.0.1']}]},
        {t: 'Endi so‘rov ham, javob ham yetib boradi. <code>TTL=126</code>: ikki router orqali.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.20.10  TTL=126', 'ok']}]}
      ]
    },
    {
      title: 'Default marshrut: «qolgan hammasi — shu yoqqa»',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: 'R1 dan chiqish yo‘li faqat bitta — R2. Har bir uzoq tarmoqqa alohida qator yozish shart emas.', a: [{hi: 'R1'}]},
        {t: '<code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code> — <b>default marshrut</b>: jadvalda topilmagan har qanday manzil R2 ga yuboriladi.', a: [{tag: ['R1', 'r', 'S* 0.0.0.0/0 via 10.0.0.2']}, {say: ['R1', 'Gateway of last resort: 10.0.0.2']}]},
        {t: 'R2 da esa aniq marshrut turibdi: <code>192.168.10.0 → 10.0.0.1</code>.', a: [{tag: ['R2', 'r', 'S .10.0 via 10.0.0.1']}, {hi: 'R2'}]},
        {t: 'Ping ishlaydi. Default marshrut — xuddi kompyuterning default gatewayi, faqat router uchun.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.20.10', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Marshrutlash jadvali</h3>
<p>Router paketni faqat o‘z <b>marshrutlash jadvali</b>da bor tarmoqlarga yuboradi. Jadvalga yozuvlar uch yo‘l bilan tushadi:</p>
<ul><li><b>C</b> — ulangan (connected): interfeysga IP berilganda avtomatik.</li><li><b>S</b> — statik: administrator <code>ip route</code> bilan yozadi.</li><li><b>R, O, D</b> — dinamik: routerlar bir-biridan o‘rganadi (RIP, OSPF, EIGRP).</li></ul>
</section>
<section><h3>ip route buyrug‘i</h3>
<p><code>ip route</code> <b>tarmoq</b> <b>maska</b> <b>keyingi_qadam</b></p>
<p class="key"><code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code></p>
<ul><li><b>tarmoq</b> — qayerga (manzil tarmog‘i, <code>.0</code> bilan tugaydi);</li><li><b>maska</b> — tarmoq maskasi;</li><li><b>keyingi qadam</b> (next hop) — qo‘shni routerning <b>bizga qaragan</b> porti IP si.</li></ul>
<p>Global sozlash rejimida (<code>R1(config)#</code>) yoziladi. O‘chirish: oldiga <code>no</code>.</p>
</section>
<section><h3>Ikki tomon qoidasi</h3>
<p>Ping — bu <b>so‘rov</b> va <b>javob</b>. So‘rov yetib borishi uchun R1 da 20-tarmoqqa yo‘l kerak, javob qaytishi uchun R2 da 10-tarmoqqa yo‘l kerak.</p>
<p class="key">Bir tomondagi marshrut yo‘q bo‘lsa — <code>Request timed out.</code></p>
</section>
<section><h3>Default marshrut</h3>
<p><code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code> — «qolgan barcha manzillar». Jadvalda <code>S*</code> bilan belgilanadi va <code>Gateway of last resort is 10.0.0.2</code> yoziladi.</p>
<p>Qachon kerak: routerdan tashqariga yo‘l <b>bitta</b> bo‘lsa (filial, maktab → provayder, uy routeri → Internet).</p>
</section>
<section class="wide"><h3>Manzillar rejasi</h3>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Port</th><th>IP</th><th>Statik marshrut</th></tr></thead><tbody>
<tr><td rowspan="2">R1</td><td>G0/0</td><td>192.168.10.1</td><td rowspan="2"><code>192.168.20.0 → 10.0.0.2</code></td></tr>
<tr><td>G0/1</td><td>10.0.0.1</td></tr>
<tr><td rowspan="2">R2</td><td>G0/0</td><td>192.168.20.1</td><td rowspan="2"><code>192.168.10.0 → 10.0.0.1</code></td></tr>
<tr><td>G0/1</td><td>10.0.0.2</td></tr>
<tr><td>PC1</td><td>Fa0</td><td>192.168.10.10</td><td>GW 192.168.10.1</td></tr>
<tr><td>PC2</td><td>Fa0</td><td>192.168.20.10</td><td>GW 192.168.20.1</td></tr></tbody></table></div>
<p>Routerlarni bir-biriga <b>Cross-Over</b> kabel bilan ulang. Routerlar orasidagi tarmoq ham alohida tarmoq: unga ham IP rejasi kerak. Real tarmoqlarda bu yerga faqat 2 ta manzilli kichik tarmoq (<code>/30</code>) ishlatiladi, biz soddalik uchun /24 oldik.</p>
</section>
<section><h3>show ip route dagi S qatori</h3>
<p><code>S    192.168.20.0/24 [1/0] via 10.0.0.2</code></p>
<ul><li><b>S</b> — statik;</li><li><b>[1/0]</b> — ishonchlilik (statik uchun 1) va masofa;</li><li><b>via 10.0.0.2</b> — keyingi qadam.</li></ul>
</section>
<section><h3>Tekshirish</h3>
<ul><li><code>tracert 192.168.20.10</code> — 3 qadam: 192.168.10.1 → 10.0.0.2 → 192.168.20.10.</li><li><code>TTL=126</code> — ikki router (128 − 2).</li><li>Qaysi qadamda <code>tracert</code> to‘xtasa, o‘sha routerda marshrutni tekshiring.</li></ul>
</section>
<section><h3>Statik va dinamik</h3>
<p><b>Statik</b>: oddiy, ishonchli, routerni yuklamaydi; lekin tarmoq o‘zgarsa qo‘lda tuzatiladi. Kichik tarmoqlar uchun qulay. <b>Dinamik</b> (RIP, OSPF): routerlar yo‘llarni o‘zlari topadi, katta tarmoqlar uchun.</p>
</section>`,

  cli: [
    {title: '1. R1: interfeyslar va statik marshrut', dev: 'Router', end: 'R1#', lines: ifc('R1', '192.168.10.1', '10.0.0.1').concat([
      {p: 'R1(config)#', c: 'ip route 192.168.20.0 255.255.255.0 10.0.0.2', n: '20-tarmoqqa R2 orqali'}
    ], SAVE('R1'), [
      {p: 'R1#', c: 'show ip route', n: 'C, L va S qatorlar', o: RT1}
    ])},
    {title: '2. R2: teskari yo‘nalish', dev: 'Router', end: 'R2#', lines: ifc('R2', '192.168.20.1', '10.0.0.2').concat([
      {p: 'R2(config)#', c: 'ip route 192.168.10.0 255.255.255.0 10.0.0.1', n: '10-tarmoqqa R1 orqali'}
    ], SAVE('R2'), [
      {p: 'R2#', c: 'show ip route', o: RT2}
    ])},
    {title: '3. PC1: tekshiruv', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.20.10', n: 'TTL=126', o: O.ping('192.168.20.10', 126, 1)},
      {p: 'C:\\>', c: 'tracert 192.168.20.10', n: '3 qadam', o: TR('192.168.20.10', ['192.168.10.1', '10.0.0.2', '192.168.20.10'])}
    ]}
  ],

  mistakes: [
    ['<code>Destination host unreachable</code> (javob R1 dan)', 'R1 da uzoq tarmoqqa marshrut yo‘q', 'R1 da <code>ip route …</code>'],
    ['<code>Request timed out</code>, lekin R1 da marshrut bor', 'R2 da qaytish marshruti yo‘q', 'R2 da ham <code>ip route</code>: ikki tomon qoidasi'],
    ['<code>ip route</code> da keyingi qadam sifatida o‘z porti yozilgan (<code>10.0.0.1</code> R1 da)', 'Keyingi qadam — <b>qo‘shni</b> routerning porti', 'R1 da <code>… 10.0.0.2</code>'],
    ['Tarmoq o‘rniga host yozilgan: <code>ip route 192.168.20.10 255.255.255.0 …</code>', 'Router <code>%Inconsistent address and mask</code> deydi', 'Tarmoq manzili: <code>192.168.20.0</code>'],
    ['R1–R2 ulanishi qizil', 'To‘g‘ri kabel yoki port o‘chiq', 'Router–Router: Cross-Over; ikkala portda <code>no shutdown</code>'],
    ['R1 → R2 ga ping yo‘q (10.0.0.2)', 'Routerlar orasidagi tarmoq IP lari har xil tarmoqda', 'Ikkala port: <code>10.0.0.x 255.255.255.0</code>']
  ],

  practice: {
    title: 'Ikki maktab: statik marshrutlash',
    html: `<p><b>Vaziyat:</b> 1-maktab va 2-maktab tarmoqlari routerlar orqali bog‘lanishi kerak.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Port</th><th>IP / maska</th></tr></thead><tbody>
<tr><td>R1</td><td>G0/0 (1-maktab LAN)</td><td>192.168.1.1 /24</td></tr><tr><td>R1</td><td>G0/1 (R2 ga)</td><td>10.1.1.1 /24</td></tr>
<tr><td>R2</td><td>G0/0 (2-maktab LAN)</td><td>192.168.2.1 /24</td></tr><tr><td>R2</td><td>G0/1 (R1 ga)</td><td>10.1.1.2 /24</td></tr>
<tr><td>PC1</td><td>1-maktab</td><td>192.168.1.10, GW 192.168.1.1</td></tr><tr><td>PC2</td><td>2-maktab</td><td>192.168.2.10, GW 192.168.2.1</td></tr></tbody></table></div>
<ol><li>Topologiyani quring (routerlar o‘rtasida Cross-Over).</li><li>Interfeyslarni sozlang. R1 dan <code>ping 10.1.1.2</code> ishlashini tekshiring.</li><li>Faqat R1 ga statik marshrut yozing. PC1 → PC2 ping natijasini yozing va tushuntiring.</li><li>R2 ga ham marshrut yozing. Ping va <code>tracert</code> natijasini yozing.</li></ol>`,
    sol: {
      html: `<h4>Javob</h4><ul><li>3-qadamda <code>Request timed out.</code>: so‘rov PC2 ga yetadi, lekin R2 javobni 192.168.1.0 ga qaytarishni bilmaydi.</li><li>R1: <code>ip route 192.168.2.0 255.255.255.0 10.1.1.2</code></li><li>R2: <code>ip route 192.168.1.0 255.255.255.0 10.1.1.1</code></li><li>Ping: TTL=126. <code>tracert</code>: 192.168.1.1 → 10.1.1.2 → 192.168.2.10.</li></ul>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(),
        zones: [{id: 'Z1', x: .005, y: .06, w: .3, h: .88, n: '192.168.1.0/24', c: 'a'}, {id: 'Z3', x: .345, y: .06, w: .31, h: .88, n: '10.1.1.0/24', c: 'c'}, {id: 'Z2', x: .695, y: .06, w: .3, h: .88, n: '192.168.2.0/24', c: 'b'}],
        devs: devs({PC1: {tag: {ip: '192.168.1.10', gw: 'GW .1.1'}}, PC2: {tag: {ip: '192.168.2.10', gw: 'GW .2.1'}}}),
        steps: [
          {t: 'Interfeyslar sozlangan. R1 → R2 (10.1.1.2) ping ishlaydi: bu ulangan tarmoq.', a: [{pkt: {p: ['R1', 'R2'], back: true, l: 'ping'}}, {say: ['R1', '10.1.1.2: OK', 'ok']}]},
          {t: 'Faqat R1 da marshrut: so‘rov boradi, javob R2 da yo‘qoladi.', a: [{tag: ['R1', 'r', 'S .2.0 via 10.1.1.2']}, {pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'SW2', 'PC2'], l: 'ping'}}, {pkt: {p: ['PC2', 'SW2', 'R2'], c: 'rep', l: 'javob'}}, {say: ['R2', '192.168.1.0 ?', 'err']}, {say: ['PC1', 'Request timed out.', 'err']}]},
          {t: 'R2 ga ham marshrut: <code>192.168.1.0 via 10.1.1.1</code>.', a: [{tag: ['R2', 'r', 'S .1.0 via 10.1.1.1']}, {hi: 'R2'}]},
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

  homework: {
    title: 'Default marshrut bilan',
    html: `<ol><li>Amaliy topshiriqdagi tarmoqda R1 dagi statik marshrutni o‘chiring: <code>no ip route 192.168.2.0 255.255.255.0 10.1.1.2</code>.</li><li>O‘rniga default marshrut yozing. <code>show ip route</code> da qanday qator paydo bo‘ldi? <code>Gateway of last resort</code> qatori nima deydi?</li><li>PC1 → PC2 ping ishlaydimi?</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>R1 ga to‘rtta uzoq tarmoq ulangan bo‘lsa va ularning hammasiga yo‘l R2 orqali bo‘lsa, nechta statik qator yoki nechta default qator kerak?</li><li>Nima uchun R2 da ham default marshrut yozish yaxshi fikr emas, agar R2 ning o‘zi Internetga ulangan bo‘lsa?</li><li><code>ip route</code> da «keyingi qadam» qaysi qurilmaning qaysi porti bo‘ladi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>R1: <code>ip route 0.0.0.0 0.0.0.0 10.1.1.2</code>. Jadvalda: <code>S*   0.0.0.0/0 [1/0] via 10.1.1.2</code> va <code>Gateway of last resort is 10.1.1.2 to network 0.0.0.0</code>. Ping ishlaydi.</li></ul>
<ol><li>4 ta statik qator yoki <b>1 ta</b> default marshrut.</li><li>R2 ning default marshruti Internet tomonga qarashi kerak. Agar u R1 ga qaratilsa, noma’lum paketlar R1 va R2 o‘rtasida aylanib qoladi (TTL tugaguncha).</li><li>Qo‘shni routerning <b>bizga qaragan</b> porti IP manzili.</li></ol>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(),
        zones: [{id: 'Z1', x: .005, y: .06, w: .3, h: .88, n: '192.168.1.0/24', c: 'a'}, {id: 'Z3', x: .345, y: .06, w: .31, h: .88, n: '10.1.1.0/24', c: 'c'}, {id: 'Z2', x: .695, y: .06, w: .3, h: .88, n: '192.168.2.0/24', c: 'b'}],
        devs: devs({PC1: {tag: {ip: '192.168.1.10', gw: 'GW .1.1'}}, PC2: {tag: {ip: '192.168.2.10', gw: 'GW .2.1'}}, R1: {tag: {r: 'S .2.0 via 10.1.1.2'}}, R2: {tag: {r: 'S .1.0 via 10.1.1.1'}}}),
        steps: [
          {t: 'Boshlanish: ikkala routerda aniq statik marshrut.', a: []},
          {t: 'R1 dagi marshrutni o‘chirib, default marshrut yozdik.', a: [{hi: 'R1'}, {tag: ['R1', 'r', 'S* 0.0.0.0/0 via 10.1.1.2']}, {say: ['R1', 'Gateway of last resort is 10.1.1.2']}]},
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
  },

  quiz: [
    {q: 'Router qaysi tarmoqlarni o‘zi (sozlamasiz) biladi?', a: ['Barcha Internet tarmoqlarini', 'Faqat o‘ziga to‘g‘ridan-to‘g‘ri ulangan tarmoqlarni', 'Hech qaysini', 'Qo‘shni routerning tarmoqlarini'], c: 1},
    {q: 'Statik marshrut buyrug‘i qaysi?', a: ['<code>route add 192.168.20.0</code>', '<code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code>', '<code>ip address 192.168.20.0 255.255.255.0</code>', '<code>static 192.168.20.0</code>'], c: 1},
    {q: '<code>ip route 192.168.20.0 255.255.255.0 10.0.0.2</code> da <code>10.0.0.2</code> nima?', a: ['Manzil tarmog‘i', 'Maska', 'Keyingi qadam (qo‘shni router porti)', 'PC2 manzili'], c: 2},
    {q: 'R1 da marshrut bor, R2 da qaytish marshruti yo‘q. PC1 → PC2 ping natijasi?', a: ['Ishlaydi', 'Request timed out', 'TTL=126', 'Invalid command'], c: 1},
    {q: '<code>show ip route</code> dagi <b>S</b> harfi?', a: ['Switch', 'Statik marshrut', 'Server', 'Shutdown'], c: 1},
    {q: 'Default marshrut qanday yoziladi?', a: ['<code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code>', '<code>ip route default 10.0.0.2</code>', '<code>ip default-gateway 10.0.0.2</code>', '<code>ip route 255.255.255.255 0.0.0.0</code>'], c: 0},
    {q: 'Ikki router orqali kelgan javobda TTL qancha?', a: ['128', '127', '126', '255'], c: 2},
    {q: 'Ikki routerni bir-biriga qaysi kabel bilan ulanadi?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Kerak emas'], c: 1},
    {q: '<code>Reply from 192.168.10.1: Destination host unreachable</code> chiqdi. Qayerdan izlaysiz?', a: ['PC2 gatewayi', 'R1 marshrutlash jadvali', 'SW2 kabeli', 'PC1 maskasi'], c: 1, w: 'Bu xabarni R1 qaytardi: u manzil tarmog‘ini bilmaydi.'},
    {q: '<code>Gateway of last resort is 10.0.0.2</code> nimani bildiradi?', a: ['Default marshrut sozlangan', 'Router ishlamayapti', 'PC gatewayi xato', 'DHCP yoqilgan'], c: 0}
  ]
};
}
