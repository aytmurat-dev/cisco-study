// 8-dars: Router orqali ikki LAN’ni ulash
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .08, y: .25, tag: {ip: '192.168.1.10', gw: 'GW 192.168.1.1'}},
  {id: 'PC2', t: 'pc', x: .08, y: .75, tag: {ip: '192.168.1.11', gw: 'GW 192.168.1.1'}},
  {id: 'SW1', t: 'switch', x: .28, y: .5},
  {id: 'R1', t: 'router', x: .5, y: .5, tag: {g0: 'G0/0: 192.168.1.1', g1: 'G0/1: 192.168.2.1'}},
  {id: 'SW2', t: 'switch', x: .72, y: .5},
  {id: 'PC3', t: 'pc', x: .92, y: .25, tag: {ip: '192.168.2.10', gw: 'GW 192.168.2.1'}},
  {id: 'PC4', t: 'pc', x: .92, y: .75, tag: {ip: '192.168.2.11', gw: 'GW 192.168.2.1'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = (o) => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L4', a: ['R1', 'G0/1'], b: ['SW2', 'G0/1']},
  {id: 'L5', a: ['SW2', 'Fa0/1'], b: ['PC3', 'Fa0']},
  {id: 'L6', a: ['SW2', 'Fa0/2'], b: ['PC4', 'Fa0']}
].map(l => Object.assign(l, (o || {})[l.id]));
const zones = (hid) => [
  {id: 'Z1', x: .01, y: .03, w: .39, h: .94, n: 'LAN A: 192.168.1.0/24', c: 'a', hid},
  {id: 'Z2', x: .6, y: .03, w: .39, h: .94, n: 'LAN B: 192.168.2.0/24', c: 'b', hid}
];
const SZ = {hh: 440, mh: 700};
const bare = {PC1: {tag: {}}, PC2: {tag: {}}, PC3: {tag: {}}, PC4: {tag: {}}, R1: {tag: {}}};
const off = {L3: {a: ['SW1', 'G0/1', 'down'], b: ['R1', 'G0/0', 'down']}, L4: {a: ['R1', 'G0/1', 'down'], b: ['SW2', 'G0/1', 'down']}};

const CFG = [
  {p: 'Router>', c: 'enable', n: 'Imtiyozli rejim'},
  {p: 'Router#', c: 'configure terminal', n: 'Global sozlash', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
  {p: 'Router(config)#', c: 'hostname R1', n: 'Nom'},
  {p: 'R1(config)#', c: 'interface GigabitEthernet0/0', alt: ['int g0/0'], n: 'LAN A ga qaragan port'},
  {p: 'R1(config-if)#', c: 'ip address 192.168.1.1 255.255.255.0', n: 'LAN A gatewayi'},
  {p: 'R1(config-if)#', c: 'no shutdown', n: 'Portni yoqish', o: O.up('GigabitEthernet0/0')},
  {p: 'R1(config-if)#', c: 'interface GigabitEthernet0/1', alt: ['int g0/1'], n: 'LAN B ga qaragan port'},
  {p: 'R1(config-if)#', c: 'ip address 192.168.2.1 255.255.255.0', n: 'LAN B gatewayi'},
  {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/1')},
  {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
  {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], n: 'Saqlash', o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
];
const BRIEF = O.brief([
  ['GigabitEthernet0/0', '192.168.1.1', 'manual', 'up', 'up'],
  ['GigabitEthernet0/1', '192.168.2.1', 'manual', 'up', 'up'],
  ['GigabitEthernet0/2', 'unassigned', 'unset', 'administratively down', 'down'],
  ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']]);
const ROUTE = O.route([['192.168.1.0', '192.168.1.1', 'GigabitEthernet0/0'], ['192.168.2.0', '192.168.2.1', 'GigabitEthernet0/1']]);

COURSE.lessons[8] = {
  lead: 'Bugun birinchi marta routerni <b>o‘zimiz sozlaymiz</b>: uning ikki portiga IP beramiz, portlarni yoqamiz va ikki alohida LAN ni bitta tarmoqqa aylantiramiz. Bu — tarmoq administratorining eng asosiy ishi.',

  need: [[6, 'CLI rejimlari'], [7, 'default gateway']],

  goals: [
    'Ikki LAN va routerdan iborat topologiyani to‘g‘ri kabellar bilan qurasiz',
    'Router interfeysiga <code>ip address</code> berib, <code>no shutdown</code> bilan yoqasiz',
    '<code>show ip interface brief</code> va <code>show ip route</code> bilan natijani tekshirasiz',
    'Ikki LAN o‘rtasida ping o‘tkazasiz'
  ],

  result: 'o‘zingiz sozlagan router orqali ikki qavat kompyuterlari bir-biriga ping qiladi.',

  analogy: {t: 'O‘xshatish: ikki qishloq o‘rtasidagi ko‘prik', p: 'Ikki qishloq daryo bilan ajralgan. Ko‘prik qurildi (router qo‘yildi), lekin ikki uchida <b>darvoza yopiq</b> (port o‘chiq) va <b>manzil lavhasi yo‘q</b> (IP yo‘q). Har bir darvozaga lavha osamiz (<code>ip address</code>) va darvozani ochamiz (<code>no shutdown</code>). Shundan keyin ikki qishloq odamlari bir-biriga bora oladi.'},

  steps: [
    {t: 'Reja va topologiya', sc: 0,
      h: `<p>Har bir LAN ning o‘z tarmog‘i bo‘ladi. Routerning har bir interfeysi o‘sha LAN dagi <b>birinchi manzilni</b> (.1) oladi. Bu manzil kompyuterlar uchun gateway bo‘ladi.</p>
<div class="tbl"><table><thead><tr><th>LAN</th><th>Router interfeysi</th><th>Kompyuterlar</th><th>Ularning gatewayi</th></tr></thead><tbody>
<tr><td>A: 192.168.1.0/24</td><td>G0/0 = 192.168.1.1</td><td>192.168.1.10, .11</td><td>192.168.1.1</td></tr>
<tr><td>B: 192.168.2.0/24</td><td>G0/1 = 192.168.2.1</td><td>192.168.2.10, .11</td><td>192.168.2.1</td></tr></tbody></table></div>`,
      k: 'Routerning <b>har bir interfeysi — alohida tarmoq</b>. Bitta tarmoqni ikki interfeysga berib bo‘lmaydi.',
      q: {q: 'G0/0 = 192.168.1.1/24. G0/1 ga qaysi manzil mumkin?', a: ['<code>192.168.1.2</code>', '<code>192.168.2.1</code>'], c: 1, w: '192.168.1.2 G0/0 bilan bitta tarmoqda, router uni rad etadi.'}},
    {t: 'Interfeysni sozlash: uchta buyruq', sc: 1, cli: 0,
      h: `<p>Har bir interfeys uchun bir xil uch qadam takrorlanadi:</p>
<ol><li><code>interface g0/0</code> — qaysi portni sozlayapman?</li><li><code>ip address 192.168.1.1 255.255.255.0</code> — manzil va maska, orasida bo‘sh joy.</li><li><code>no shutdown</code> — portni yoq.</li></ol>`,
      k: 'Tanla → manzil ber → yoq. Eng ko‘p unutiladigani — <code>no shutdown</code>.',
      q: {q: 'IP berdingiz, lekin belgilar hali qizil. Qaysi buyruq yetishmaydi?', a: ['<code>enable</code>', '<code>no shutdown</code>', '<code>hostname R1</code>'], c: 1, w: 'IP berish portni yoqmaydi.'}},
    {t: 'Routerni tekshiramiz', cli: 1,
      h: `<p>Kompyuterlarga o‘tishdan oldin router tayyorligini ikki buyruq bilan tekshiramiz:</p>
<ul><li><code>show ip interface brief</code> — ikkala port <code>up up</code> bo‘lishi kerak.</li><li><code>show ip route</code> — router biladigan tarmoqlar ro‘yxati. <b>C</b> (connected) — to‘g‘ridan-to‘g‘ri ulangan tarmoq, <b>L</b> (local) — routerning o‘z manzili.</li></ul>
<div class="tbl"><table><thead><tr><th>Status</th><th>Protocol</th><th>Ma’nosi</th></tr></thead><tbody><tr><td>up</td><td>up</td><td>ishlayapti</td></tr><tr><td>administratively down</td><td>down</td><td><code>no shutdown</code> yozilmagan</td></tr><tr><td>down</td><td>down</td><td>kabel yo‘q yoki narigi tomon o‘chiq</td></tr></tbody></table></div>`,
      k: 'Ikkita LAN ulangan bo‘lsa, jadvalda ikkita <b>C</b> qator bo‘ladi.',
      q: {q: '<code>show ip route</code> da faqat bitta C qator bor. Bu nimani bildiradi?', a: ['Ikkinchi interfeys ishlamayapti', 'Hammasi joyida'], c: 0, w: 'O‘chiq yoki IP siz interfeysning tarmog‘i jadvalga tushmaydi.'}},
    {t: 'Kompyuterlar va yakuniy ping', sc: 2, cli: 2,
      h: `<p>Endi har bir kompyuterga IP, maska va <b>o‘z LAN ining gatewayi</b> yoziladi. Keyin zinapoya bilan tekshiramiz: avval gateway, keyin boshqa LAN.</p>
<p>PC1 dan PC3 ga paket yo‘li: PC1 → gateway (G0/0) → router jadvaldan <code>192.168.2.0</code> ni topadi → G0/1 → PC3.</p>`,
      k: 'TTL=127 — paket bitta routerdan o‘tdi. Ikki LAN bog‘langanining isboti.',
      q: {q: 'PC1 gatewayga yetadi, PC3 ga yetmaydi. Router <code>up/up</code>. Avval nimani tekshirasiz?', a: ['PC3 ning IP va gatewayini', 'PC1 ning kabelini'], c: 0, w: 'PC1 tomoni ishlayapti. Javob PC3 dan qaytishi kerak.'}}
  ],

  scenes: [
    {
      title: 'Topologiyani yig‘ish',
      hh: SZ.hh, mh: SZ.mh, zones: zones(1),
      devs: devs(Object.assign({}, bare, {R1: {tag: {}, hid: 1}})),
      links: links(Object.assign({}, off, {L3: Object.assign({hid: 1}, off.L3), L4: Object.assign({hid: 1}, off.L4)})),
      steps: [
        {t: 'Ikki alohida LAN: har birida switch va ikkita PC. Hozir ular bir-biridan bexabar.', a: []},
        {t: 'O‘rtaga <b>2911</b> router qo‘yamiz.', a: [{add: 'R1'}]},
        {t: 'SW1 <code>G0/1</code> → R1 <code>G0/0</code>, R1 <code>G0/1</code> → SW2 <code>G0/1</code>. Kabel — <b>Straight-Through</b>.', a: [{add: ['L3', 'L4']}]},
        {t: 'Router kabellarida belgilar <b>qizil</b>: router portlari o‘chiq va IP yo‘q.', a: [{hi: 'R1'}, {say: ['R1', 'G0/0, G0/1 — down', 'err']}]},
        {t: 'Rejani belgilaymiz: chap LAN — 192.168.1.0/24, o‘ng LAN — 192.168.2.0/24. Router har bir LAN da <code>.1</code> manzilni oladi.', a: [{add: ['Z1', 'Z2']}]}
      ]
    },
    {
      title: 'Router interfeyslarini sozlash',
      hh: SZ.hh, mh: SZ.mh, zones: zones(0), links: links(off), devs: devs(bare),
      steps: [
        {t: 'CLI: <code>enable</code> → <code>configure terminal</code> → <code>hostname R1</code>.', a: [{hi: 'R1'}, {say: ['R1', 'R1(config)#']}]},
        {t: '<code>interface g0/0</code> → <code>ip address 192.168.1.1 255.255.255.0</code>.', a: [{hi: 'R1'}, {tag: ['R1', 'g0', 'G0/0: 192.168.1.1']}]},
        {t: '<code>no shutdown</code>: port yoqildi. Router tomoni darhol yashil, switch tomoni 30 soniya sariq turadi. CLI da <code>changed state to up</code> chiqadi.', a: [{led: ['L3', 'b', 'up']}, {led: ['L3', 'a', 'stp']}, {wait: 700}, {led: ['L3', 'a', 'up']}, {say: ['R1', 'G0/0 up', 'ok']}]},
        {t: '<code>interface g0/1</code> → <code>ip address 192.168.2.1 255.255.255.0</code> → <code>no shutdown</code>.', a: [{tag: ['R1', 'g1', 'G0/1: 192.168.2.1']}, {led: ['L4', 'a', 'up']}, {led: ['L4', 'b', 'stp']}, {wait: 700}, {led: ['L4', 'b', 'up']}, {say: ['R1', 'G0/1 up', 'ok']}]},
        {t: 'Router endi ikkala tarmoqni ham biladi. <code>show ip route</code>: ikkita <b>C</b> qator.', a: [{say: ['R1', 'C 192.168.1.0 → G0/0 · C 192.168.2.0 → G0/1']}]},
        {t: '<code>end</code> va <code>copy running-config startup-config</code> — saqlash.', a: [{say: ['R1', '[OK]', 'ok']}]}
      ]
    },
    {
      title: 'Kompyuterlar va tekshiruv',
      hh: SZ.hh, mh: SZ.mh, zones: zones(0), links: links(), devs: devs(Object.assign({}, bare, {R1: {}})),
      steps: [
        {t: 'LAN A kompyuterlari: IP <code>192.168.1.x</code>, gateway <code>192.168.1.1</code>.', a: [{tag: ['PC1', 'ip', '192.168.1.10']}, {tag: ['PC1', 'gw', 'GW 192.168.1.1']}, {tag: ['PC2', 'ip', '192.168.1.11']}, {tag: ['PC2', 'gw', 'GW 192.168.1.1']}]},
        {t: 'LAN B kompyuterlari: IP <code>192.168.2.x</code>, gateway <code>192.168.2.1</code>.', a: [{tag: ['PC3', 'ip', '192.168.2.10']}, {tag: ['PC3', 'gw', 'GW 192.168.2.1']}, {tag: ['PC4', 'ip', '192.168.2.11']}, {tag: ['PC4', 'gw', 'GW 192.168.2.1']}]},
        {t: 'PC1 → o‘z gatewayi: <code>TTL=255</code>.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.1.1  TTL=255', 'ok']}]},
        {t: 'PC1 → PC3 (boshqa LAN): router orqali, <code>TTL=127</code>. Ikki LAN bog‘landi!', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC3'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.2.10  TTL=127', 'ok']}]},
        {t: 'PC4 → PC2: teskari yo‘nalishda ham ishlaydi.', a: [{pkt: {p: ['PC4', 'SW2', 'R1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC4', 'Reply from 192.168.1.11', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'R1 ni to‘liq sozlash', p: 'Uzun buyruqlar o‘rniga qisqartmalar ham bo‘ladi: <code>int g0/0</code>, <code>ip add 192.168.1.1 255.255.255.0</code>, <code>no shut</code>.', dev: 'Router', end: 'R1#', lines: CFG},
    {title: 'R1: tekshirish', dev: 'R1', end: 'R1#', lines: [
      {p: 'R1>', c: 'enable'},
      {p: 'R1#', c: 'show ip interface brief', n: 'G0/0 va G0/1 up/up', o: BRIEF},
      {p: 'R1#', c: 'show ip route', n: 'Ikkita C qator', o: ROUTE}
    ]},
    {title: 'PC1: ikkinchi LAN ga ping', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.1', n: 'Gateway', o: O.ping('192.168.1.1', 255)},
      {p: 'C:\\>', c: 'ping 192.168.2.10', n: 'PC3: TTL=127. Birinchisi ARP sababli yo‘qoldi', o: O.ping('192.168.2.10', 127, 1)}
    ]}
  ],

  mistakes: [
    ['Router porti qizil, <code>administratively down</code>', '<code>no shutdown</code> yozilmagan', 'Interfeysga kirib <code>no shutdown</code>'],
    ['<code>% Invalid input detected</code> — <code>ip address</code> da', 'Interfeys rejimida emassiz yoki maska yozilmagan', 'Belgi <code>(config-if)#</code> bo‘lsin; IP va maskani bo‘sh joy bilan'],
    ['<code>% … overlaps with GigabitEthernet0/0</code>', 'Ikkinchi portga ham 192.168.1.x berildi', 'Har bir portga alohida tarmoq'],
    ['PC1 gatewayga ping qila oladi, PC3 ga yo‘q', 'PC3 da gateway yo‘q yoki xato', 'PC3 da <code>ipconfig</code>'],
    ['Port <code>up/down</code> yoki <code>down/down</code>', 'Kabel ulanmagan yoki noto‘g‘ri portga ulangan', 'Kabel va port nomini tekshiring'],
    ['Router o‘chib-yongach hammasi yo‘qoldi', 'Saqlanmagan', '<code>copy running-config startup-config</code>']
  ],

  practice: {
    title: 'Ikki qavatni router bilan bog‘lash',
    html: `<p><b>Vaziyat:</b> 1-qavat (o‘quvchilar) va 2-qavat (ma’muriyat) alohida tarmoqlarda bo‘lishi, lekin bir-biri bilan bog‘lana olishi kerak. Maska hamma joyda <code>255.255.255.0</code>.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>Gateway</th></tr></thead><tbody>
<tr><td>R1 G0/0 (SW1 ga)</td><td>10.10.10.1</td><td>—</td></tr><tr><td>R1 G0/1 (SW2 ga)</td><td>10.10.20.1</td><td>—</td></tr>
<tr><td>PC1, PC2 (1-qavat, SW1)</td><td>10.10.10.11, 10.10.10.12</td><td>?</td></tr>
<tr><td>PC3, PC4 (2-qavat, SW2)</td><td>10.10.20.11, 10.10.20.12</td><td>?</td></tr></tbody></table></div>`,
    steps: [
      ['2911 router, ikkita 2960 switch va 4 ta PC ni Straight-Through kabel bilan ulang.', 'PC belgilari yashil, router kabellari qizil'],
      ['R1 ga nom bering, <code>G0/0</code> ga IP bering va yoqing.', '<code>changed state to up</code> xabari'],
      ['<code>G0/1</code> uchun ham shuni takrorlang.', 'barcha belgilar yashil'],
      ['<code>end</code>, <code>show ip interface brief</code>.', 'G0/0 va G0/1 — <code>up up</code>'],
      ['<code>show ip route</code>.', 'ikkita C qator: 10.10.10.0 va 10.10.20.0'],
      ['Kompyuterlarga IP, maska va to‘g‘ri gateway yozing.', 'har bir PC o‘z gatewayiga ping qiladi (TTL=255)'],
      ['PC1 → PC4 va PC3 → PC2 ga ping.', '<code>Reply</code>, TTL=127'],
      ['Router sozlamasini va faylni saqlang.', '<code>[OK]</code> va <code>Familiya_08.pkt</code>']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>PC1, PC2 gatewayi — <code>10.10.10.1</code>; PC3, PC4 gatewayi — <code>10.10.20.1</code>.</li><li><code>show ip route</code>: <code>C 10.10.10.0/24 → G0/0</code>, <code>C 10.10.20.0/24 → G0/1</code> va ikkita L qator.</li><li>Ping’lar ishlaydi, TTL=127.</li></ul>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(off),
        zones: [{id: 'Z1', x: .01, y: .03, w: .39, h: .94, n: '1-qavat: 10.10.10.0/24', c: 'a'}, {id: 'Z2', x: .6, y: .03, w: .39, h: .94, n: '2-qavat: 10.10.20.0/24', c: 'b'}],
        devs: devs(bare),
        steps: [
          {t: 'Topologiya yig‘ildi. Router portlari o‘chiq.', a: [{hi: 'R1'}]},
          {t: 'R1: <code>G0/0</code> = 10.10.10.1, <code>no shutdown</code>.', a: [{tag: ['R1', 'g0', 'G0/0: 10.10.10.1']}, {led: ['L3', 'b', 'up']}, {led: ['L3', 'a', 'stp']}, {wait: 700}, {led: ['L3', 'a', 'up']}]},
          {t: 'R1: <code>G0/1</code> = 10.10.20.1, <code>no shutdown</code>.', a: [{tag: ['R1', 'g1', 'G0/1: 10.10.20.1']}, {led: ['L4', 'a', 'up']}, {led: ['L4', 'b', 'stp']}, {wait: 700}, {led: ['L4', 'b', 'up']}]},
          {t: 'Kompyuterlar: IP va gateway.', a: [{tag: ['PC1', 'ip', '10.10.10.11']}, {tag: ['PC1', 'gw', 'GW 10.10.10.1']}, {tag: ['PC2', 'ip', '10.10.10.12']}, {tag: ['PC2', 'gw', 'GW 10.10.10.1']}, {tag: ['PC3', 'ip', '10.10.20.11']}, {tag: ['PC3', 'gw', 'GW 10.10.20.1']}, {tag: ['PC4', 'ip', '10.10.20.12']}, {tag: ['PC4', 'gw', 'GW 10.10.20.1']}]},
          {t: 'PC1 → PC4 va PC3 → PC2: ikkalasi ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC4'], back: true, l: 'ping'}}, {pkt: {p: ['PC3', 'SW2', 'R1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC3', 'Reply from 10.10.10.12', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: sozlash', dev: 'Router', end: 'R1#', lines: [
          {p: 'Router>', c: 'enable'},
          {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'Router(config)#', c: 'hostname R1'},
          {p: 'R1(config)#', c: 'interface GigabitEthernet0/0', alt: ['int g0/0']},
          {p: 'R1(config-if)#', c: 'ip address 10.10.10.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/0')},
          {p: 'R1(config-if)#', c: 'interface GigabitEthernet0/1', alt: ['int g0/1']},
          {p: 'R1(config-if)#', c: 'ip address 10.10.20.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/1')},
          {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
        ]}
      ]
    }
  },

  sum: [
    'Interfeys: <code>interface</code> → <code>ip address</code> → <code>no shutdown</code>.',
    'Har bir interfeys — alohida tarmoq va shu tarmoqning gatewayi.',
    '<code>show ip interface brief</code> — portlar, <code>show ip route</code> — tarmoqlar.',
    'Tekshirish tartibi: gateway → boshqa LAN.'
  ],

  terms: [['ip address', 'interfeysga IP va maska berish buyrug‘i'], ['no shutdown', 'interfeysni yoqish buyrug‘i'], ['Marshrutlash jadvali', 'router biladigan tarmoqlar ro‘yxati'], ['C (connected)', 'routerga to‘g‘ridan-to‘g‘ri ulangan tarmoq']],

  quiz: [
    {q: 'Router portiga IP berish buyrug‘i qaysi?', a: ['<code>ip 192.168.1.1</code>', '<code>ip address 192.168.1.1 255.255.255.0</code>', '<code>address 192.168.1.1/24</code>', '<code>set ip 192.168.1.1</code>'], c: 1, s: 2, w: 'Manzildan keyin maska ham yoziladi.'},
    {q: '<code>ip address</code> buyrug‘i qaysi rejimda yoziladi?', a: ['<code>R1#</code>', '<code>R1(config)#</code>', '<code>R1(config-if)#</code>', '<code>R1&gt;</code>'], c: 2, s: 2, w: 'Avval <code>interface g0/0</code> yoziladi.'},
    {q: 'Router portini yoqish buyrug‘i?', a: ['<code>enable</code>', '<code>no shutdown</code>', '<code>start</code>', '<code>up</code>'], c: 1, s: 2, w: '<code>enable</code> faqat rejimni almashtiradi.'},
    {q: '<code>administratively down</code> nimani bildiradi?', a: ['Kabel yo‘q', 'Port <code>shutdown</code> holatida', 'IP xato', 'Router buzilgan'], c: 1, s: 3, w: 'Yechim: interfeysga kirib <code>no shutdown</code>.'},
    {q: 'Routerning G0/0 va G0/1 portlariga bir xil tarmoqdan IP berish mumkinmi?', a: ['Ha', 'Yo‘q, har bir port — alohida tarmoq', 'Faqat 2911 da', 'Faqat Vlan1 da'], c: 1, s: 1, w: 'Aks holda <code>overlaps</code> xatosi chiqadi.'},
    {q: 'LAN B (192.168.2.0/24) dagi kompyuterlar uchun gateway?', a: ['192.168.1.1', '192.168.2.1', '192.168.2.255', '255.255.255.0'], c: 1, s: 1, w: 'LAN B ga qaragan interfeys manzili.'},
    {q: 'Switch routerga qaysi kabel bilan ulanadi?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Serial'], c: 0, s: 1, w: 'Har xil qurilmalar — to‘g‘ri kabel.'},
    {q: 'Port holati <code>up / up</code>. Bu…', a: ['Port ishlayapti', 'Port o‘chiq', 'Kabel yo‘q', 'IP yo‘q'], c: 0, s: 3, w: 'Status va Protocol ikkalasi ham up.'},
    {q: 'Router ikkala portini sozlagach <code>show ip route</code> da nechta <b>C</b> qator chiqadi?', a: ['0', '1', '2', '4'], c: 2, s: 3, w: 'Har bir ishlayotgan interfeys uchun bittadan.'},
    {q: 'PC1 → PC3 (boshqa LAN) ping’ida TTL qancha?', a: ['128', '127', '255', '126'], c: 1, s: 4, w: '128 dan boshlanadi, bitta router 1 ni ayiradi.'}
  ],

  homework: {
    title: 'Uchta xatoni toping',
    html: `<p>O‘quvchi R1 ni sozladi, lekin LAN A dan LAN B ga ping o‘tmayapti. Uning yozganlari:</p>
<pre class="code">interface GigabitEthernet0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface GigabitEthernet0/1
 ip address 192.168.2.1 255.255.255.0
!
PC1: IP 192.168.1.10  Gateway 192.168.1.254
PC3: IP 192.168.3.10  Gateway 192.168.2.1</pre>
<ol><li>Uchta xatoni toping va har birini qanday tuzatishni yozing.</li><li>Har bir xato <code>show ip interface brief</code> yoki <code>ipconfig</code> da qanday ko‘rinadi?</li><li>Packet Tracer’da xatoli variantni qurib, keyin tuzating.</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li><b>G0/1 da <code>no shutdown</code> yo‘q</b> — <code>show ip interface brief</code>da <code>administratively down</code>. Tuzatish: <code>int g0/1</code> → <code>no shutdown</code>.</li><li><b>PC1 gatewayi xato</b> (192.168.1.254 — bunday qurilma yo‘q) — <code>ipconfig</code>da ko‘rinadi. Tuzatish: <code>192.168.1.1</code>.</li><li><b>PC3 IP manzili boshqa tarmoqdan</b> (192.168.3.10, gatewayi esa 192.168.2.1) — PC3 gatewayini «ko‘rmaydi». Tuzatish: <code>192.168.2.10</code>.</li></ol>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, zones: zones(0),
        links: links({L4: off.L4}),
        devs: devs({R1: {tag: {g0: 'G0/0: 192.168.1.1', g1: 'G0/1: 192.168.2.1'}}, PC1: {tag: {ip: '192.168.1.10', gw: 'GW 192.168.1.254'}}, PC3: {tag: {ip: '192.168.3.10', gw: 'GW 192.168.2.1'}}}),
        steps: [
          {t: 'Xatoli tarmoq: R1 ning G0/1 porti qizil.', a: [{hi: 'R1'}, {say: ['R1', 'G0/1: administratively down', 'err']}]},
          {t: '1-tuzatish: <code>no shutdown</code> — G0/1 yashil.', a: [{led: ['L4', 'a', 'up']}, {led: ['L4', 'b', 'stp']}, {wait: 700}, {led: ['L4', 'b', 'up']}, {say: ['R1', 'G0/1 up', 'ok']}]},
          {t: '2-tuzatish: PC1 gatewayi <code>192.168.1.1</code>.', a: [{hi: 'PC1'}, {tag: ['PC1', 'gw', 'GW 192.168.1.1']}]},
          {t: '3-tuzatish: PC3 IP <code>192.168.2.10</code>.', a: [{hi: 'PC3'}, {tag: ['PC3', 'ip', '192.168.2.10']}]},
          {t: 'Tekshiruv: PC1 → PC3 ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC3'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.2.10', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: xatoni ko‘rish va tuzatish', dev: 'R1', end: 'R1#', lines: [
          {p: 'R1>', c: 'enable'},
          {p: 'R1#', c: 'show ip interface brief', n: 'G0/1: administratively down', o: O.brief([
            ['GigabitEthernet0/0', '192.168.1.1', 'manual', 'up', 'up'],
            ['GigabitEthernet0/1', '192.168.2.1', 'manual', 'administratively down', 'down'],
            ['GigabitEthernet0/2', 'unassigned', 'unset', 'administratively down', 'down'],
            ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']])},
          {p: 'R1#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'R1(config)#', c: 'interface GigabitEthernet0/1', alt: ['int g0/1']},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/1')},
          {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
        ]}
      ]
    }
  }
};
}
