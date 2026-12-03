// 13-dars: Amaliy mashg‘ulot (8–12-darslar bo‘yicha): uch router zanjiri
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .06, y: .5, tag: {ip: '192.168.1.10'}},
  {id: 'SW1', t: 'switch', x: .2, y: .5},
  {id: 'R1', t: 'router', x: .35, y: .5, up: 1, tag: {r: ''}},
  {id: 'R2', t: 'router', x: .5, y: .5, up: 1, tag: {r: ''}},
  {id: 'R3', t: 'router', x: .65, y: .5, up: 1, tag: {r: ''}},
  {id: 'SW3', t: 'switch', x: .8, y: .5},
  {id: 'PC3', t: 'pc', x: .94, y: .5, tag: {ip: '192.168.3.10'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = (o) => [
  {id: 'L1', a: ['PC1', ''], b: ['SW1', '']},
  {id: 'L2', a: ['SW1', ''], b: ['R1', 'G0/0']},
  {id: 'L3', k: 'x', a: ['R1', 'G0/1'], b: ['R2', 'G0/0']},
  {id: 'L4', k: 'x', a: ['R2', 'G0/1'], b: ['R3', 'G0/0']},
  {id: 'L5', a: ['R3', 'G0/1'], b: ['SW3', '']},
  {id: 'L6', a: ['SW3', ''], b: ['PC3', '']}
].map(l => Object.assign(l, (o || {})[l.id]));
const SZ = {hh: 380, mh: 760};
const FULL = {R1: {tag: {r: 'S* → 10.0.12.2'}}, R2: {tag: {r: 'S 192.168.1.0', s: 'S 192.168.3.0'}}, R3: {tag: {r: 'S* → 10.0.23.2'}}};
const P = ['PC1', 'SW1', 'R1', 'R2', 'R3', 'SW3', 'PC3'];

const cfg = (r, g0, g1, routes) => [
  {p: 'Router>', c: 'enable'},
  {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
  {p: 'Router(config)#', c: 'hostname ' + r},
  {p: r + '(config)#', c: 'interface GigabitEthernet0/0', alt: ['int g0/0']},
  {p: r + '(config-if)#', c: 'ip address ' + g0 + ' 255.255.255.0'},
  {p: r + '(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/0')},
  {p: r + '(config-if)#', c: 'interface GigabitEthernet0/1', alt: ['int g0/1']},
  {p: r + '(config-if)#', c: 'ip address ' + g1 + ' 255.255.255.0'},
  {p: r + '(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/1')},
  {p: r + '(config-if)#', c: 'exit'}
].concat(routes.map(x => ({p: r + '(config)#', c: 'ip route ' + x[0] + ' ' + x[1] + ' ' + x[2], n: x[3]})), [
  {p: r + '(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
  {p: r + '#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
]);
const TR = (ip, hops) => 'Tracing route to ' + ip + ' over a maximum of 30 hops: \n\n' + hops.map((h, i) => '  ' + (i + 1) + '   ' + (h === '*' ? '*         *         *         Request timed out.' : '0 ms      0 ms      0 ms      ' + h)).join('\n') + '\n\nTrace complete.';

COURSE.lessons[13] = {
  lead: 'Amaliy mashg‘ulot: <b>uchta router</b>dan iborat zanjir quramiz. O‘rtadagi router ikki chekka tarmoqqa ham yo‘lni bilishi kerak. Rejalash, sozlash, tekshirish va nosozlik topish — hammasi bitta ishda.',

  need: [[12, 'statik va default marshrut'], [11, 'tracert']],

  goals: [
    'To‘rt tarmoqli manzillar rejasini tuzasiz',
    'Chekka routerlarga <b>default</b>, o‘rtadagi routerga <b>aniq</b> marshrut yozasiz',
    'Har bir routerdan keyin qo‘shnisini tekshirib borasiz',
    '<code>tracert</code> bilan paket qayerda to‘xtaganini aniqlaysiz'
  ],

  result: 'uch routerli ishlaydigan tarmoq. Ish 5 ballik mezon bilan baholanadi.',

  analogy: {t: 'O‘xshatish: estafeta', p: 'Estafetada tayoqcha uch yuguruvchidan o‘tadi. Har bir yuguruvchi tayoqchani <b>keyingisiga</b> qanday uzatishni bilishi kerak. O‘rtadagi yuguruvchi esa ikki tomonni ham bilishi kerak: borish va qaytish. Bitta yuguruvchi adashsa, tayoqcha manzilga yetmaydi.'},

  steps: [
    {t: 'Reja: to‘rt tarmoq, uch router', sc: 0,
      h: `<p>Buyruq yozishdan oldin reja tuziladi. Har bir kabel bo‘lagi — alohida tarmoq. Maska hamma joyda <code>255.255.255.0</code>.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>G0/0</th><th>G0/1</th></tr></thead><tbody>
<tr><td>R1</td><td>192.168.1.1 (LAN1)</td><td>10.0.12.1 (R2 ga)</td></tr>
<tr><td>R2</td><td>10.0.12.2 (R1 ga)</td><td>10.0.23.2 (R3 ga)</td></tr>
<tr><td>R3</td><td>10.0.23.3 (R2 ga)</td><td>192.168.3.1 (LAN3)</td></tr>
<tr><td>PC1</td><td colspan="2">192.168.1.10, gateway 192.168.1.1</td></tr>
<tr><td>PC3</td><td colspan="2">192.168.3.10, gateway 192.168.3.1</td></tr></tbody></table></div>`,
      k: 'Raqamlar yordam beradi: 10.0.<b>12</b>.0 — R<b>1</b> va R<b>2</b> orasi, oxirgi son — router raqami.',
      q: {q: 'Zanjirda nechta alohida tarmoq bor?', a: ['3', '4', '5'], c: 1, w: 'LAN1, R1–R2, R2–R3, LAN3.'}},
    {t: 'Qaysi routerga qanday marshrut?', cli: 0,
      h: `<div class="tbl"><table><thead><tr><th>Router</th><th>Chiqish yo‘llari</th><th>Marshrut</th></tr></thead><tbody>
<tr><td>R1 (chekka)</td><td>bitta: R2</td><td><code>0.0.0.0 0.0.0.0 10.0.12.2</code></td></tr>
<tr><td>R2 (o‘rtada, «tranzit»)</td><td>ikkita: R1 va R3</td><td><code>192.168.1.0 … 10.0.12.1</code><br><code>192.168.3.0 … 10.0.23.3</code></td></tr>
<tr><td>R3 (chekka)</td><td>bitta: R2</td><td><code>0.0.0.0 0.0.0.0 10.0.23.2</code></td></tr></tbody></table></div>`,
      k: 'Yo‘l bitta — default. Yo‘l ikkita — aniq marshrutlar.',
      q: {q: 'R2 ga default marshrut R1 tomonga yozilsa, qaysi tarmoq ishlamaydi?', a: ['LAN1', 'LAN3'], c: 1, w: 'LAN3 ga ketadigan paketlar ham R1 ga yuboriladi.'}},
    {t: 'Qo‘shnidan qo‘shniga tekshirish', cli: 1,
      h: `<p>Hammasini yozib, oxirida tekshirmang. Har bir routerdan keyin qo‘shnisiga ping qiling: xato darhol ko‘rinadi.</p>
<p>Router pingi belgilar bilan javob beradi: <code>!</code> — javob keldi, <code>.</code> — kelmadi. Birinchi ping ko‘pincha <code>.!!!!</code> bo‘ladi: nuqta ARP sababli.</p>`,
      k: '<code>.!!!!</code> — ishlaydi. <code>.....</code> — to‘xtang va shu kabelni tekshiring.',
      q: {q: 'R1 → R2 pingi <code>.!!!!</code>. Davom etasizmi?', a: ['Ha', 'Yo‘q, xato bor'], c: 0, w: 'Birinchi nuqta — ARP, keyingilari yetib borgan.'}},
    {t: 'Uchdan uchga: TTL va tracert', sc: 2, cli: 2,
      h: `<p><code>tracert</code> paketlarni TTL = 1, 2, 3… bilan yuboradi. TTL qaysi routerda tugasa, o‘sha router javob beradi va ro‘yxatga tushadi.</p>
<p>PC1 → PC3 yo‘lida 3 ta router bor: ping javobida <code>TTL = 128 − 3 = 125</code>.</p>`,
      k: 'TTL qanchalik kichik bo‘lsa, yo‘lda shuncha ko‘p router bor.',
      q: {q: '<code>tracert 192.168.3.10</code> nechta qator chiqaradi?', a: ['3', '4'], c: 1, w: 'Uchta router va manzilning o‘zi.'}},
    {t: 'Nosozlikni topamiz', sc: 1,
      h: `<p>R2 da bitta marshrut yetishmasa, so‘rov manzilga yetadi, javob esa R2 da yo‘qoladi. Buni <b>ikkala tomondan</b> <code>tracert</code> qilib topamiz.</p>`,
      k: 'Bir tomondan ko‘rinmasa, ikkinchi tomondan tekshiring.',
      q: {q: 'PC1 → PC3 <code>Request timed out</code>. R2 da faqat <code>192.168.3.0</code> ga yo‘l bor. Nima yetishmaydi?', a: ['R2 da 192.168.1.0 ga yo‘l', 'R1 da default marshrut'], c: 0, w: 'Javob 192.168.1.0 ga qaytishi kerak.'}}
  ],

  scenes: [
    {
      title: 'Reja: to‘rt tarmoq, uch router',
      hh: SZ.hh, mh: SZ.mh, devs: devs(), links: links(),
      steps: [
        {t: 'Zanjir: LAN1 — R1 — R2 — R3 — LAN3. Har bir ulanish — <b>alohida tarmoq</b>.', a: []},
        {t: 'LAN1: <code>192.168.1.0/24</code>, R1 G0/0 = <code>192.168.1.1</code>.', a: [{hi: ['PC1', 'R1']}, {tag: ['R1', 'r', 'G0/0 192.168.1.1']}]},
        {t: 'R1–R2: <code>10.0.12.0/24</code> (R1 — 10.0.12.1, R2 — 10.0.12.2). R2–R3: <code>10.0.23.0/24</code> (R2 — 10.0.23.2, R3 — 10.0.23.3). Nomlar eslab qolishni osonlashtiradi: «12» — R1 bilan R2 orasida.', a: [{hi: ['R1', 'R2', 'R3']}, {say: ['R2', '10.0.12.2 | 10.0.23.2']}]},
        {t: 'LAN3: <code>192.168.3.0/24</code>, R3 G0/1 = <code>192.168.3.1</code>.', a: [{hi: ['R3', 'PC3']}, {tag: ['R3', 'r', 'G0/1 192.168.3.1']}]},
        {t: 'Marshrutlar: R1 va R3 dan chiqish yo‘li bitta — <b>default</b>. R2 ga esa ikki tomon uchun <b>aniq</b> marshrut.', a: [{tag: ['R1', 'r', 'S* → 10.0.12.2']}, {tag: ['R3', 'r', 'S* → 10.0.23.2']}, {tag: ['R2', 'r', 'S 192.168.1.0']}, {tag: ['R2', 's', 'S 192.168.3.0']}]},
        {t: 'PC1 → PC3: uch router, <code>TTL=125</code>.', a: [{pkt: {p: P, back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.3.10  TTL=125', 'ok']}]}
      ]
    },
    {
      title: 'Nosozlik: tranzit router «yarim» sozlangan',
      hh: SZ.hh, mh: SZ.mh, devs: devs(Object.assign({}, FULL, {R2: {tag: {r: 'S 192.168.3.0'}}})), links: links(),
      steps: [
        {t: 'R2 da faqat LAN3 ga marshrut yozilgan, LAN1 ga yo‘q. PC1 → PC3 ping.', a: [{hi: 'R2'}]},
        {t: 'So‘rov manzilga yetadi: R1 (default) → R2 (192.168.3.0 bor) → R3 → PC3.', a: [{pkt: {p: P, l: 'ping'}}, {hi: 'PC3'}]},
        {t: 'Javob: R3 default bo‘yicha R2 ga beradi. R2 esa 192.168.1.0 ni bilmaydi — javob tashlanadi.', a: [{pkt: {p: ['PC3', 'SW3', 'R3', 'R2'], c: 'rep', l: 'javob'}}, {say: ['R2', '192.168.1.0 — yo‘l yo‘q', 'err']}, {say: ['PC1', 'Request timed out.', 'err']}]},
        {t: 'PC3 dan <code>tracert 192.168.1.10</code>: 1-qadam R3, 2-qadam R2, keyin R2 <code>Destination host unreachable</code> qaytaradi. Muammo — R2 da.', a: [{hi: 'R2'}, {say: ['PC3', '1 ✓  2 ✓  3: R2 — unreachable', 'err']}]},
        {t: 'R2: <code>ip route 192.168.1.0 255.255.255.0 10.0.12.1</code>. Hammasi ishlaydi.', a: [{tag: ['R2', 'r', 'S 192.168.1.0']}, {tag: ['R2', 's', 'S 192.168.3.0']}, {pkt: {p: P, back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.3.10', 'ok']}]}
      ]
    },
    {
      title: 'tracert: qadamma-qadam',
      hh: SZ.hh, mh: SZ.mh, devs: devs(FULL), links: links(),
      steps: [
        {t: '<code>tracert 192.168.3.10</code> avval <code>TTL=1</code> li paket yuboradi: birinchi router uni o‘chiradi va «men shu yerdaman» deb javob beradi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'TTL=1'}}, {say: ['PC1', '1  192.168.1.1']}]},
        {t: '<code>TTL=2</code> — ikkinchi router javob beradi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2'], back: true, l: 'TTL=2'}}, {say: ['PC1', '2  10.0.12.2']}]},
        {t: '<code>TTL=3</code> — uchinchi router.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'R2', 'R3'], back: true, l: 'TTL=3'}}, {say: ['PC1', '3  10.0.23.3']}]},
        {t: '<code>TTL=4</code> — manzil. Jami 4 qadam.', a: [{pkt: {p: P, back: true, l: 'TTL=4'}}, {say: ['PC1', '4  192.168.3.10 — Trace complete.', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'R2 (tranzit): to‘liq sozlash', dev: 'Router', end: 'R2#', lines: cfg('R2', '10.0.12.2', '10.0.23.2', [['192.168.1.0', '255.255.255.0', '10.0.12.1', 'LAN1 ga — R1 orqali'], ['192.168.3.0', '255.255.255.0', '10.0.23.3', 'LAN3 ga — R3 orqali']])},
    {title: 'R2: jadvalni ko‘rish va qo‘shnilarga ping', dev: 'R2', end: 'R2#', lines: [
      {p: 'R2>', c: 'enable'},
      {p: 'R2#', c: 'show ip route', n: '2 ta C, 2 ta S', o: O.route([['10.0.12.0', '10.0.12.2', 'GigabitEthernet0/0'], ['10.0.23.0', '10.0.23.2', 'GigabitEthernet0/1'], ['S', '192.168.1.0', '10.0.12.1'], ['S', '192.168.3.0', '10.0.23.3']]).replace(/     10\.0\.0\.0\/8 is variably subnetted, 2 subnets, 2 masks\n/g, '').replace('C       10.0.12.0', '     10.0.0.0/8 is variably subnetted, 4 subnets, 2 masks\nC       10.0.12.0')},
      {p: 'R2#', c: 'ping 10.0.12.1', n: 'R1 ga', o: 'Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 10.0.12.1, timeout is 2 seconds:\n.!!!!\nSuccess rate is 80 percent (4/5), round-trip min/avg/max = 0/0/1 ms'},
      {p: 'R2#', c: 'ping 10.0.23.3', n: 'R3 ga', o: 'Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 10.0.23.3, timeout is 2 seconds:\n.!!!!\nSuccess rate is 80 percent (4/5), round-trip min/avg/max = 0/0/1 ms'}
    ]},
    {title: 'PC1: uchdan uchga', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.3.10', n: 'TTL=125', o: O.ping('192.168.3.10', 125, 1)},
      {p: 'C:\\>', c: 'tracert 192.168.3.10', n: '4 qadam', o: TR('192.168.3.10', ['192.168.1.1', '10.0.12.2', '10.0.23.3', '192.168.3.10'])}
    ]}
  ],

  mhead: ['Belgi', 'Sabab', 'Qanday topiladi va tuzatiladi'],

  mistakes: [
    ['PC1 → PC3: <code>Request timed out</code>, PC1 → 10.0.12.2 ishlaydi', 'R2 yoki R3 da qaytish yo‘li yo‘q', 'PC3 dan <code>tracert 192.168.1.10</code>: qaysi qadamda to‘xtaydi'],
    ['<code>Destination host unreachable</code> 192.168.1.1 dan', 'R1 da default marshrut yo‘q', 'R1: <code>ip route 0.0.0.0 0.0.0.0 10.0.12.2</code>'],
    ['R1 dan <code>ping 10.0.12.2</code> — <code>.....</code>', 'R1–R2 kabeli, port o‘chiq yoki IP lar turli tarmoqda', 'Ikkala tomonda <code>show ip interface brief</code>'],
    ['R2 da default marshrut R1 ga qaratilgan, LAN3 ishlamaydi', 'Default faqat bitta tomonga ishlaydi', 'Tranzit routerda aniq marshrutlar'],
    ['Paketlar R1 va R2 orasida aylanadi, <code>TTL expired in transit</code>', 'R1 default → R2, R2 default → R1: halqa', 'R2 dagi defaultni olib, aniq marshrut yozing'],
    ['O‘qituvchi tekshirganda hammasi o‘chib ketgan', 'Saqlanmagan', 'Har bir routerda <code>copy running-config startup-config</code>']
  ],

  practice: {
    title: 'Tuman maktablari zanjiri',
    html: `<p><b>Vaziyat:</b> 1-maktab, tuman markazi va 3-maktab ketma-ket ulangan. Tuman markazida (R2) o‘z kompyuterlari yo‘q. Manzillar — 1-qadamdagi reja bo‘yicha. Routerlar orasidagi kabel — Cross-Over.</p>
<h4>Baholash</h4>
<div class="tbl"><table><tbody>
<tr><td>Kabellar va manzillar rejaga mos</td><td>1 ball</td></tr>
<tr><td>Uchala router interfeyslari <code>up/up</code></td><td>1 ball</td></tr>
<tr><td>Marshrutlar ikki tomonga to‘g‘ri</td><td>1 ball</td></tr>
<tr><td>PC1 ↔ PC3 ping va tracert</td><td>1 ball</td></tr>
<tr><td>Nosozlik sababini tushuntirdi</td><td>1 ball</td></tr></tbody></table></div>`,
    steps: [
      ['Rejani daftarga ko‘chiring. 3 ta 2911, 2 ta 2960 va 2 ta PC ni ulang.', 'topologiya rejaga mos'],
      ['R1 ni sozlang (interfeyslar + default).', 'R1 da G0/0 — <code>up up</code>'],
      ['R2 ni sozlang (interfeyslar + 2 ta marshrut). R2: <code>ping 10.0.12.1</code>.', '<code>.!!!!</code>'],
      ['R3 ni sozlang. R3: <code>ping 10.0.23.2</code>.', '<code>.!!!!</code>'],
      ['Kompyuterlarni sozlang. PC1: <code>ping 192.168.3.10</code>.', '<code>Reply</code>, TTL=125'],
      ['PC1: <code>tracert 192.168.3.10</code>.', '4 qator'],
      ['R2: <code>no ip route 192.168.1.0 255.255.255.0 10.0.12.1</code>. PC1 va PC3 dan <code>tracert</code> qiling.', 'ikkalasi ham oxirigacha bormaydi. Sababini yozing'],
      ['Marshrutni qaytaring, uchala routerni saqlang, fayl — <code>Familiya_13.pkt</code>.', 'ping yana ishlaydi']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>Ping: <code>TTL=125</code>. Tracert: 192.168.1.1 → 10.0.12.2 → 10.0.23.3 → 192.168.3.10.</li><li>6-qadam: PC1 → PC3 so‘rovi yetib boradi, lekin javob R2 da yo‘qoladi: <code>Request timed out</code>. PC1 dan tracert: faqat 1-qadam (R1) chiqadi, 2-qadamdan boshlab <code>* * *</code>: R2 va undan keyingilarning javobi PC1 ga qaytolmaydi, chunki R2 192.168.1.0 ga yo‘lni bilmaydi. PC3 dan tracert: 192.168.3.1 ✓, 10.0.23.2 da R2 PC3 ga <code>Destination host unreachable</code> qaytaradi.</li></ul>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
        steps: [
          {t: 'Topologiya yig‘ildi, interfeyslar sozlandi va yoqildi. Marshrutlar hali yo‘q.', a: []},
          {t: 'Qo‘shnidan qo‘shniga ping ishlaydi: bu ulangan tarmoqlar.', a: [{pkt: {p: ['R1', 'R2'], back: true, l: 'ping'}}, {pkt: {p: ['R2', 'R3'], back: true, l: 'ping'}}, {say: ['R2', '.!!!!', 'ok']}]},
          {t: 'Marshrutlar: R1, R3 — default; R2 — ikkita aniq.', a: [{tag: ['R1', 'r', 'S* → 10.0.12.2']}, {tag: ['R2', 'r', 'S 192.168.1.0']}, {tag: ['R2', 's', 'S 192.168.3.0']}, {tag: ['R3', 'r', 'S* → 10.0.23.2']}]},
          {t: 'PC1 → PC3: TTL=125.', a: [{pkt: {p: P, back: true, l: 'ping'}}, {say: ['PC1', 'TTL=125', 'ok']}]},
          {t: 'R2 dan <code>192.168.1.0</code> o‘chirildi: javob R2 da yo‘qoladi.', a: [{tag: ['R2', 'r', '192.168.1.0 ✗']}, {pkt: {p: P, l: 'ping'}}, {pkt: {p: ['PC3', 'SW3', 'R3', 'R2'], c: 'rep', l: 'javob'}}, {say: ['R2', '192.168.1.0 ?', 'err']}]},
          {t: 'Marshrut qaytarildi va saqlandi.', a: [{tag: ['R2', 'r', 'S 192.168.1.0']}, {tag: ['R2', 's', 'S 192.168.3.0']}, {pkt: {p: P, back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.3.10', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1', dev: 'Router', end: 'R1#', lines: cfg('R1', '192.168.1.1', '10.0.12.1', [['0.0.0.0', '0.0.0.0', '10.0.12.2', 'Default: hammasi R2 ga']])},
        {title: 'R3', dev: 'Router', end: 'R3#', lines: cfg('R3', '10.0.23.3', '192.168.3.1', [['0.0.0.0', '0.0.0.0', '10.0.23.2', 'Default: hammasi R2 ga']])},
        {title: 'PC1: R2 da marshrut yo‘qligida', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'tracert 192.168.3.10', n: '2-qadamdan * * * (Ctrl+C bilan to‘xtatiladi)', o: TR('192.168.3.10', ['192.168.1.1', '*', '*', '*']).replace('\n\nTrace complete.', '\n^C')}
        ]}
      ]
    }
  },

  sum: [
    'Avval reja, keyin buyruq.',
    'Chekka routerga default, o‘rtadagiga aniq marshrutlar.',
    'Har bir routerdan keyin qo‘shnisiga ping.',
    '<code>tracert</code> ni ikkala tomondan qiling.'
  ],

  terms: [['Tranzit router', 'boshqa tarmoqlar paketini o‘tkazib beradigan o‘rtadagi router'], ['Chekka router', 'tashqariga bitta yo‘li bor router'], ['Halqa (loop)', 'paket ikki router orasida aylanib qolishi']],

  quiz: [
    {q: 'Uch routerli zanjirda nechta alohida tarmoq bor (ikki chekka LAN bilan)?', a: ['2', '3', '4', '5'], c: 2, s: 1, w: 'LAN1, R1–R2, R2–R3, LAN3.'},
    {q: 'Chekka router (R1) uchun eng qulay marshrut qaysi?', a: ['Har bir tarmoqqa alohida', 'Bitta default marshrut', 'Marshrut kerak emas', 'Faqat C qatorlar'], c: 1, s: 2, w: 'Hamma narsa R2 orqali ketadi.'},
    {q: 'Tranzit router (R2) ga nima uchun default emas, aniq marshrutlar yoziladi?', a: ['Default ishlamaydi', 'Unda yo‘l ikki tomonga bor, default esa faqat bitta tomonga', 'Aniq marshrut tezroq', 'Farqi yo‘q'], c: 1, s: 2, w: 'R2 dan paket R1 ga ham, R3 ga ham ketishi mumkin.'},
    {q: 'PC1 → PC3 (uch router) ping’ida TTL qancha?', a: ['128', '127', '126', '125'], c: 3, s: 4, w: '128 − 3 = 125.'},
    {q: '<code>tracert</code> qanday ishlaydi?', a: ['TTL ni 1, 2, 3… qilib paket yuboradi va har bir router javobini yozadi', 'Faqat oxirgi qurilmaga ping qiladi', 'MAC jadvalini o‘qiydi', 'Routerlarni qayta yuklaydi'], c: 0, s: 4, w: 'TTL tugagan router o‘zi haqida xabar beradi.'},
    {q: 'Router ichidan ping natijasi <code>!!!!!</code>. Bu…', a: ['5 ta javob keldi', '5 ta xato', 'Router o‘chiq', 'Ping boshlanmadi'], c: 0, s: 3, w: 'Har bir ! — bitta javob.'},
    {q: 'R2 da LAN1 ga marshrut yo‘q. PC1 → PC3 ping natijasi?', a: ['Ishlaydi', 'Request timed out (javob R2 da yo‘qoladi)', 'Destination host unreachable R1 dan', 'TTL=125'], c: 1, s: 5, w: 'So‘rov yetadi, javob uchun yo‘l yo‘q.'},
    {q: 'R1 default → R2, R2 default → R1. Noma’lum manzilga paket nima bo‘ladi?', a: ['Manzilga yetadi', 'Routerlar o‘rtasida TTL tugaguncha aylanadi', 'Switch to‘xtatadi', 'PC ga qaytadi'], c: 1, s: 2, w: 'Bu halqa (loop) deyiladi.'},
    {q: 'Router–Router kabeli qaysi?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Kerak emas'], c: 1, s: 1, w: 'Bir xil turdagi qurilmalar — Cross-Over.'},
    {q: 'Routerlarni sozlashda eng yaxshi tartib?', a: ['Hammasini yozib, oxirida tekshirish', 'Har bir routerdan keyin qo‘shnisiga ping', 'Avval PC lar, keyin routerlar', 'Tartib muhim emas'], c: 1, s: 3, w: 'Xato qaysi kabelda ekani darhol ko‘rinadi.'}
  ],

  homework: {
    title: 'To‘rtinchi tarmoq: tuman markazi LAN i',
    html: `<p>Tuman markaziga o‘z kompyuter xonasi kerak bo‘ldi: R2 ning <code>G0/2</code> portiga <code>192.168.2.0/24</code> tarmog‘i ulanadi.</p>
<ol><li>R2 ga qanday buyruqlar yoziladi?</li><li>R1 va R3 ga yangi marshrut yozish kerakmi? Nega?</li><li>PC2 (<code>192.168.2.10</code>) dan PC1 va PC3 ga ping’da TTL qancha bo‘ladi?</li><li>Agar R1 da default emas, aniq marshrutlar ishlatilganida nechta qator kerak bo‘lardi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li><code>int g0/2</code> → <code>ip address 192.168.2.1 255.255.255.0</code> → <code>no shutdown</code>. Yangi tarmoq R2 ga ulangan, shuning uchun R2 uni o‘zi biladi (C).</li><li><b>Yo‘q</b>: R1 va R3 da default marshrut bor, ular noma’lum hamma narsani R2 ga yuboradi. Default marshrutning foydasi shunda.</li><li>PC2 → PC1: ikkita router (R2 va R1) — <code>TTL=126</code>. PC2 → PC3 ham R2 va R3: <code>TTL=126</code>.</li><li>R1 da: 10.0.23.0, 192.168.2.0, 192.168.3.0 — <b>3 ta</b> aniq qator (default o‘rniga).</li></ol>`,
      scene: {
        hh: 480, mh: 760,
        devs: devs(Object.assign({}, FULL, {R2: {y: .4, up: 1, tag: {r: 'S 192.168.1.0', s: 'S 192.168.3.0'}}, R1: {y: .4, up: 1, tag: {r: 'S*'}}, R3: {y: .4, up: 1, tag: {r: 'S*'}}, PC1: {y: .4}, SW1: {y: .4}, SW3: {y: .4}, PC3: {y: .4}})).concat([
          {id: 'SW2', t: 'switch', x: .5, y: .66, hid: 1},
          {id: 'PC2', t: 'pc', x: .5, y: .84, hid: 1, tag: {ip: '192.168.2.10'}}
        ]),
        links: links().concat([
          {id: 'L7', a: ['R2', 'G0/2', 'down'], b: ['SW2', '', 'down'], hid: 1},
          {id: 'L8', a: ['SW2', ''], b: ['PC2', ''], hid: 1}
        ]),
        steps: [
          {t: 'R2 ning G0/2 portiga yangi LAN ulanadi.', a: [{add: ['SW2', 'PC2']}, {add: ['L7', 'L8']}]},
          {t: 'R2: <code>int g0/2</code>, IP 192.168.2.1, <code>no shutdown</code>.', a: [{led: ['L7', 'a', 'up']}, {led: ['L7', 'b', 'stp']}, {wait: 800}, {led: ['L7', 'b', 'up']}, {say: ['R2', 'C 192.168.2.0 → G0/2', 'ok']}]},
          {t: 'R1 va R3 ga hech narsa yozilmaydi: default marshrut buni ham qamraydi.', a: [{hi: ['R1', 'R3']}]},
          {t: 'PC2 → PC1 va PC2 → PC3: TTL=126.', a: [{pkt: {p: ['PC2', 'SW2', 'R2', 'R1', 'SW1', 'PC1'], back: true, l: 'ping'}}, {pkt: {p: ['PC2', 'SW2', 'R2', 'R3', 'SW3', 'PC3'], back: true, l: 'ping'}}, {say: ['PC2', 'TTL=126', 'ok']}]}
        ]
      }
    }
  }
};
}
