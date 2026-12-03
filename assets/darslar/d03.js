// 3-dars: IP manzil va subnet asoslari
{
const O = COURSE.out;

const lan = (o) => [
  {id: 'PC1', t: 'pc', x: .1, y: .22, tag: {ip: '192.168.1.10'}},
  {id: 'PC2', t: 'pc', x: .1, y: .78, tag: {ip: '192.168.1.11'}},
  {id: 'SW1', t: 'switch', x: .5, y: .5},
  {id: 'PC3', t: 'pc', x: .9, y: .5, tag: {ip: '192.168.1.12'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const lnk = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['SW1', 'Fa0/3'], b: ['PC3', 'Fa0']}
];

COURSE.lessons[3] = {
  lead: 'Har bir kompyuterning tarmoqdagi «uy manzili» — <b>IP manzil</b>. Bugun IP manzil qanday tuzilganini, <b>maska</b> (subnet mask) nima qilishini va ikki kompyuter qachon bir-birini «ko‘ra olishini» o‘rganamiz.',

  need: [[2, 'kompyuterga IP berish va <code>ping</code>']],

  goals: [
    'IP manzilning 4 ta oktetini va ularning chegarasini (0–255) bilasiz',
    'Maska yordamida <b>tarmoq qismi</b> va <b>host qismi</b>ni ajratasiz',
    'Tarmoq manzili, broadcast va ishlatsa bo‘ladigan manzillarni topasiz',
    'Ikki kompyuter bir tarmoqda yoki yo‘qligini aniqlaysiz'
  ],

  result: 'to‘rtta kompyuter uchun xatosiz manzillar jadvali va hammasi bir-biriga ping qiladigan tarmoq.',

  analogy: {t: 'O‘xshatish: ko‘cha va uy raqami', p: '<code>192.168.1.10</code> manzilini «Mustaqillik ko‘chasi, 10-uy» deb tasavvur qiling. <code>192.168.1</code> — <b>ko‘cha</b> (tarmoq), <code>10</code> — <b>uy raqami</b> (host). Bir ko‘chadagi qo‘shnilar bir-biriga to‘g‘ridan-to‘g‘ri boradi. Boshqa ko‘chaga borish uchun esa chorrahadan (router) o‘tish kerak. <b>Maska</b> manzilning qaysi qismi ko‘cha ekanini ko‘rsatadi.'},

  steps: [
    {t: 'IP manzil qanday tuzilgan?',
      h: `<p><b>IP manzil</b> — qurilmaning tarmoqdagi raqamli manzili. U nuqta bilan ajratilgan <b>4 ta sondan</b> iborat, masalan <code>192.168.1.10</code>. Har bir son <b>oktet</b> deyiladi.</p>
<p>Oktet 8 bitdan iborat, shuning uchun uning qiymati faqat <b>0 dan 255 gacha</b> bo‘ladi. 4 × 8 = 32 bit.</p>
<div class="tbl"><table><thead><tr><th>Manzil</th><th>To‘g‘rimi?</th><th>Nega</th></tr></thead><tbody>
<tr><td><code>192.168.1.10</code></td><td>✓</td><td>4 ta son, hammasi 0–255</td></tr>
<tr><td><code>192.168.1.256</code></td><td>✗</td><td>256 soni 255 dan katta</td></tr>
<tr><td><code>192.168.10</code></td><td>✗</td><td>faqat 3 ta son</td></tr></tbody></table></div>`,
      k: 'To‘g‘ri IPv4 manzil: 4 ta son, har biri 0 dan 255 gacha.',
      q: {q: 'Qaysi manzil to‘g‘ri yozilgan?', a: ['<code>10.0.0.300</code>', '<code>172.16.5.1</code>', '<code>192.168.1</code>'], c: 1, w: 'To‘rtta son bor va hammasi 255 dan katta emas.'}},
    {t: 'Maska: qaysi qism tarmoq, qaysi qism host?', sc: 0,
      h: `<p>Manzilning bir qismi «ko‘cha» (tarmoq), bir qismi «uy raqami» (host). Chegarani <b>maska</b> ko‘rsatadi. Maskada <b>255</b> turgan joy — tarmoq qismi, <b>0</b> turgan joy — host qismi.</p>
<div class="tbl"><table><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>
<tr><td>IP</td><td>192</td><td>168</td><td>1</td><td>10</td></tr>
<tr><td>Maska</td><td>255</td><td>255</td><td>255</td><td>0</td></tr>
<tr><td>Qism</td><td colspan="3"><b>tarmoq</b></td><td><b>host</b></td></tr></tbody></table></div>
<p><code>255.255.255.0</code> qisqacha <b>/24</b> deb yoziladi, chunki tarmoq qismi 24 bit (3 × 8). Xuddi shunday, <code>255.255.0.0</code> — /16, <code>255.0.0.0</code> — /8. Kursda deyarli hamma joyda /24 ishlatamiz.</p>`,
      k: '/24 da birinchi <b>uchta</b> son — tarmoq, oxirgi son — qurilmaning raqami.',
      q: {q: '<code>192.168.7.25/24</code> manzilida host qismi qaysi?', a: ['192', '7.25', '25'], c: 2, w: 'Tarmoq qismi 192.168.7, host raqami 25.'}},
    {t: 'Ikki kompyuter bitta tarmoqdami?', sc: 1, cli: [0, 1],
      h: `<p>Bu — kursdagi eng ko‘p kerak bo‘ladigan savol. Javobni ikki qadamda topamiz:</p>
<ol><li>Ikkala manzilning <b>tarmoq qismini</b> yozing (/24 da birinchi uchta son).</li><li>Bir xil bo‘lsa — bitta tarmoq, farq qilsa — har xil tarmoq.</li></ol>
<div class="tbl"><table><thead><tr><th>A</th><th>B</th><th>Natija (/24)</th></tr></thead><tbody>
<tr><td><b>192.168.1</b>.10</td><td><b>192.168.1</b>.200</td><td>✓ bitta tarmoq</td></tr>
<tr><td><b>192.168.1</b>.10</td><td><b>192.168.2</b>.10</td><td>✗ har xil tarmoq</td></tr></tbody></table></div>
<p>Kabel va switch bir xil bo‘lsa ham, har xil tarmoqdagi kompyuterlar bir-biriga javob bermaydi. Animatsiyada shuni ko‘ramiz.</p>`,
      k: 'Bitta tarmoq — switch yetarli. Har xil tarmoqlar — <b>router</b> kerak (8-dars).',
      q: {q: '<code>10.0.5.1/24</code> va <code>10.0.6.1/24</code> bitta tarmoqdami?', a: ['Ha, ikkalasi 10 bilan boshlanadi', 'Yo‘q, uchinchi son farq qiladi'], c: 1, w: 'Tarmoq qismlari: 10.0.5 va 10.0.6.'}},
    {t: 'Qurilmaga berilmaydigan ikkita manzil', sc: 2,
      h: `<p>/24 tarmoqda oxirgi son 0 dan 255 gacha bo‘ladi: jami 256 ta manzil. Ulardan ikkitasi band:</p>
<div class="tbl"><table><thead><tr><th>Oxirgi son</th><th>Nomi</th><th>Misol</th></tr></thead><tbody>
<tr><td><b>0</b></td><td><b>Tarmoq manzili</b>: tarmoqning nomi</td><td><code>192.168.1.0</code></td></tr>
<tr><td><b>1 – 254</b></td><td>Qurilmalarga beriladi</td><td><code>192.168.1.1</code> … <code>192.168.1.254</code></td></tr>
<tr><td><b>255</b></td><td><b>Broadcast</b>: «hammaga»</td><td><code>192.168.1.255</code></td></tr></tbody></table></div>`,
      k: '256 − 2 = <b>254</b> ta qurilma. Tarmoq manzili doim .0, broadcast doim .255 (faqat /24 da).',
      q: {q: 'Kompyuterga <code>192.168.4.255/24</code> berish mumkinmi?', a: ['Ha, u 254 tadan biri', 'Yo‘q, bu broadcast manzili'], c: 1, w: 'Bu manzilga yuborilgan xabar hammaga boradi.'}},
    {t: 'Manzillar rejasini tuzamiz',
      h: `<p>Administrator manzillarni tasodifan bermaydi. U avval jadval tuzadi. Odatdagi tartib:</p>
<div class="tbl"><table><thead><tr><th>Manzil</th><th>Kimga</th></tr></thead><tbody>
<tr><td><code>.1</code></td><td>Router</td></tr><tr><td><code>.2 – .9</code></td><td>Server va printerlar</td></tr><tr><td><code>.10</code> dan boshlab</td><td>Kompyuterlar</td></tr></tbody></table></div>
<p>Ichki tarmoqda <b>xususiy</b> manzillar ishlatiladi: <code>10.x.x.x</code>, <code>172.16.x.x – 172.31.x.x</code>, <code>192.168.x.x</code>. Ular Internetda ko‘rinmaydi, shuning uchun har bir maktab ulardan bemalol foydalanadi. Internetdagi <b>ommaviy</b> manzilni provayder beradi.</p>
<p>Kompyuterda yana <b>MAC manzil</b> bor. U tarmoq kartasiga zavodda yoziladi. MAC — pasport raqami, IP — yashash manzili. MAC bilan 4-darsda ishlaymiz.</p>`,
      k: 'Bitta tarmoqda ikkita bir xil IP bo‘lmasligi kerak. Jadval shu xatodan saqlaydi.',
      q: {q: 'Maktab kompyuterlariga qaysi manzillar mos keladi?', a: ['<code>192.168.9.10</code> dan boshlab', '<code>8.8.8.10</code> dan boshlab'], c: 0, w: '192.168.x.x — xususiy manzil. 8.8.8.x esa Internetda boshqa kompaniyaga tegishli.'}}
  ],

  scenes: [
    {
      title: 'IP manzil: tarmoq qismi + host qismi',
      hh: 400, mh: 600, devs: lan(), links: lnk(),
      zones: [{id: 'Z1', x: .01, y: .03, w: .98, h: .94, n: 'Tarmoq 192.168.1.0/24', c: 'a', hid: 1}],
      steps: [
        {t: 'Uchta kompyuter bitta switchga ulangan. Har birining IP manzili bor.', a: []},
        {t: 'IP manzil 4 ta sondan (oktet) iborat. Har bir son <b>0 dan 255 gacha</b>.', a: [{hi: 'PC1'}, {say: ['PC1', '192 . 168 . 1 . 10']}]},
        {t: 'Maska <code>255.255.255.0</code>: <b>255</b> turgan joylar — tarmoq qismi, <b>0</b> turgan joy — host qismi.', a: [{hi: 'PC1'}, {say: ['PC1', 'tarmoq: 192.168.1 | host: 10']}]},
        {t: 'Uchala kompyuterning tarmoq qismi bir xil — <code>192.168.1</code>. Demak ular <b>bitta tarmoqda</b>: 192.168.1.0/24.', a: [{add: 'Z1'}, {hi: ['PC1', 'PC2', 'PC3']}]},
        {t: 'Host qismi esa har xil (10, 11, 12). Bitta tarmoqda ikkita bir xil manzil bo‘lishi <b>mumkin emas</b>.', a: [{say: ['PC2', 'host: 11']}, {say: ['PC3', 'host: 12']}]}
      ]
    },
    {
      title: 'Bitta switch, lekin ikki xil tarmoq',
      hh: 400, mh: 600, devs: lan({PC3: {tag: {ip: '192.168.2.12'}}}), links: lnk(),
      steps: [
        {t: 'PC3 ga xato manzil berildi: <code>192.168.<b>2</b>.12</code>. Kabel bor, belgilar yashil.', a: [{hi: 'PC3'}]},
        {t: 'PC1 → PC2: tarmoq qismi bir xil (192.168.1). Ping ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.1.11', 'ok']}]},
        {t: 'PC1 → PC3: PC1 solishtiradi — <code>192.168.2</code> ≠ <code>192.168.1</code>. Bu <b>begona tarmoq</b>. Router yo‘q, paket kompyuterdan chiqmaydi.', a: [{say: ['PC1', '192.168.2.12 — boshqa tarmoq!']}, {wait: 600}, {pkt: {p: ['PC1'], fail: 1, l: '?'}}, {say: ['PC1', 'Request timed out.', 'err']}]},
        {t: 'PC3 manzilini <code>192.168.1.12</code> ga to‘g‘riladik. Endi u ham shu tarmoqda.', a: [{tag: ['PC3', 'ip', '192.168.1.12']}, {hi: 'PC3'}]},
        {t: 'PC1 → PC3: ping ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC3'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.1.12', 'ok']}]}
      ]
    },
    {
      title: 'Maxsus manzillar: tarmoq va broadcast',
      hh: 400, mh: 600, devs: lan(), links: lnk(),
      zones: [{id: 'Z1', x: .01, y: .03, w: .98, h: .94, n: '192.168.1.0/24: .1 … .254', c: 'c'}],
      steps: [
        {t: '/24 tarmoqda host qismi 0 dan 255 gacha: jami 256 ta raqam. Lekin ulardan ikkitasi kompyuterga berilmaydi.', a: []},
        {t: '<code>192.168.1.0</code> — <b>tarmoq manzili</b>, ya’ni tarmoqning «nomi». U hech qaysi qurilmaga berilmaydi.', a: [{hi: 'SW1'}, {say: ['SW1', '192.168.1.0 — tarmoq nomi']}]},
        {t: '<code>192.168.1.255</code> — <b>broadcast</b>: «hammaga!». Bu manzilga yuborilgan paket tarmoqdagi barcha qurilmaga boradi.', a: [{pkt: {p: ['PC1', 'SW1'], c: 'arp', l: 'hammaga'}}, {pkt: {p: ['SW1', 'PC2'], c: 'arp', l: 'hammaga'}}, {pkt: {p: ['SW1', 'PC3'], c: 'arp', l: 'hammaga'}}, {hi: ['PC2', 'PC3']}]},
        {t: 'Qolgan <code>.1</code> dan <code>.254</code> gacha — <b>254 ta</b> manzil kompyuter, printer va routerlarga beriladi.', a: [{say: ['PC1', '254 ta qurilma sig‘adi', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: '1. PC1: bir tarmoq va boshqa tarmoq', p: 'PC3 ga ataylab <code>192.168.2.12</code> berilgan.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'IP va maska: tarmoq qismi 192.168.1', o: O.ipconfig('192.168.1.10')},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'PC2: bir tarmoq — ishlaydi', o: O.ping('192.168.1.11', 128)},
      {p: 'C:\\>', c: 'ping 192.168.2.12', n: 'PC3: boshqa tarmoq — javob yo‘q', o: O.ping('192.168.2.12', 128, 4)}
    ]},
    {title: '2. PC3 to‘g‘rilangandan keyin', p: 'PC3 → Desktop → IP Configuration: <code>192.168.1.12</code>.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.12', n: 'Endi bir tarmoqda: ishlaydi', o: O.ping('192.168.1.12', 128)}
    ]}
  ],

  mistakes: [
    ['Kabel yashil, lekin ping yo‘q', 'Kompyuterlar turli tarmoqda: <code>192.168.1.10</code> va <code>192.168.2.12</code>', 'Tarmoq qismini bir xil qiling'],
    ['Packet Tracer «Invalid IP address» deydi', 'Oktet 255 dan katta yoki manzil to‘liq emas', 'Har bir son 0–255, jami 4 ta son'],
    ['Kompyuterga <code>192.168.1.0</code> yoki <code>192.168.1.255</code> berildi', 'Bu tarmoq va broadcast manzillari', 'Faqat <code>.1</code> – <code>.254</code>'],
    ['Ikki kompyuterda bir xil IP', 'Tarmoqda manzil to‘qnashuvi: javob noto‘g‘ri joyga boradi', 'Har bir qurilmaga alohida manzil, jadval tuzing'],
    ['Maska har xil yozilgan (<code>255.255.255.0</code> va <code>255.255.0.0</code>)', 'Kompyuterlar tarmoqni har xil tushunadi', 'Bir tarmoqda maska bir xil bo‘lishi shart']
  ],

  practice: {
    title: 'Manzillar jadvali va tekshiruv',
    html: `<p><b>Vaziyat:</b> to‘rtta kompyuter bitta switchga ulangan, lekin manzillar rejasiz berilgan. Maska hammasida <code>255.255.255.0</code>.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>Tarmoq manzili</th><th>Broadcast</th></tr></thead><tbody>
<tr><td>PC1</td><td>192.168.5.20</td><td>?</td><td>?</td></tr>
<tr><td>PC2</td><td>192.168.5.130</td><td>?</td><td>?</td></tr>
<tr><td>PC3</td><td>192.168.6.20</td><td>?</td><td>?</td></tr>
<tr><td>PC4</td><td>10.1.1.7</td><td>?</td><td>?</td></tr></tbody></table></div>`,
    steps: [
      ['Jadvalni daftarga ko‘chiring va «?» katakchalarni to‘ldiring.', 'tarmoq manzillari .0 bilan, broadcast .255 bilan tugaydi'],
      ['Qaysi kompyuterlar bitta tarmoqda ekanini belgilang.', 'faqat bitta juftlik chiqadi'],
      ['Packet Tracer’da 2960 switch va 4 ta PC ni Straight-Through kabel bilan ulang, jadvaldagi manzillarni bering.', '30 soniyadan keyin barcha belgilar yashil'],
      ['PC1 dan PC2, PC3 va PC4 ga ping yuboring.', 'faqat PC2 javob beradi'],
      ['PC3 va PC4 ga PC1 tarmog‘idan bo‘sh manzil bering.', 'to‘rttala manzil <code>192.168.5.</code> bilan boshlanadi va takrorlanmaydi'],
      ['Pinglarni takrorlang va faylni saqlang.', 'uchala kompyuter ham javob beradi']
    ],
    sol: {
      html: `<h4>A qism</h4>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Tarmoq</th><th>Broadcast</th></tr></thead><tbody>
<tr><td>PC1</td><td>192.168.5.0</td><td>192.168.5.255</td></tr>
<tr><td>PC2</td><td>192.168.5.0</td><td>192.168.5.255</td></tr>
<tr><td>PC3</td><td>192.168.6.0</td><td>192.168.6.255</td></tr>
<tr><td>PC4</td><td>10.1.1.0</td><td>10.1.1.255</td></tr></tbody></table></div>
<p>Bitta tarmoqda faqat <b>PC1 va PC2</b>.</p>
<h4>B qism</h4><p>PC1 → PC2 ✓, PC1 → PC3 ✗, PC1 → PC4 ✗. To‘g‘rilash: PC3 va PC4 ga <code>192.168.5.x</code> dan bo‘sh manzil bering, masalan <code>192.168.5.21</code> va <code>192.168.5.22</code>.</p>`,
      scene: {
        hh: 420, mh: 640,
        devs: [
          {id: 'PC1', t: 'pc', x: .1, y: .22, tag: {ip: '192.168.5.20'}},
          {id: 'PC2', t: 'pc', x: .1, y: .78, tag: {ip: '192.168.5.130'}},
          {id: 'SW1', t: 'switch', x: .5, y: .5},
          {id: 'PC3', t: 'pc', x: .9, y: .22, tag: {ip: '192.168.6.20'}},
          {id: 'PC4', t: 'pc', x: .9, y: .78, tag: {ip: '10.1.1.7'}}
        ],
        links: [
          {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
          {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
          {id: 'L3', a: ['SW1', 'Fa0/3'], b: ['PC3', 'Fa0']},
          {id: 'L4', a: ['SW1', 'Fa0/4'], b: ['PC4', 'Fa0']}
        ],
        steps: [
          {t: 'To‘rtta PC bitta switchda, lekin manzillari har xil tarmoqlardan.', a: []},
          {t: 'PC1 → PC2: ikkalasi 192.168.5.0 da. Ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'PC2: javob bor', 'ok']}]},
          {t: 'PC1 → PC3 (192.168.6.x) va PC4 (10.1.1.x): boshqa tarmoq, javob yo‘q.', a: [{pkt: {p: ['PC1'], l: '?'}}, {x: 'PC3'}, {x: 'PC4'}, {say: ['PC1', 'Request timed out.', 'err']}]},
          {t: 'PC3 va PC4 ga 192.168.5.0 tarmog‘idan manzil berdik.', a: [{tag: ['PC3', 'ip', '192.168.5.21']}, {tag: ['PC4', 'ip', '192.168.5.22']}, {hi: ['PC3', 'PC4']}]},
          {t: 'Endi PC1 hammaga yetib boradi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC3'], back: true, l: 'ping'}}, {pkt: {p: ['PC1', 'SW1', 'PC4'], back: true, l: 'ping'}}, {say: ['PC1', 'Hammasidan javob bor', 'ok']}]}
        ]
      }
    }
  },

  sum: [
    'IP manzil — 4 ta son, har biri 0–255.',
    'Maska tarmoq va host chegarasini ko‘rsatadi. <code>255.255.255.0</code> = /24.',
    'Tarmoq qismi bir xil bo‘lsa — bitta tarmoq. Farq qilsa — router kerak.',
    '/24 da .0 — tarmoq manzili, .255 — broadcast, 254 ta manzil qurilmalarga.'
  ],

  terms: [['Oktet', 'IP manzildagi bitta son (8 bit)'], ['Maska', 'tarmoq va host qismini ajratadigan son'], ['Tarmoq manzili', 'tarmoqning nomi, masalan 192.168.1.0'], ['Broadcast', 'tarmoqdagi hammaga yuboriladigan manzil'], ['Xususiy manzil', 'faqat ichki tarmoqda ishlatiladigan manzil']],

  quiz: [
    {q: 'IPv4 manzil nechta sondan (oktetdan) iborat?', a: ['2', '4', '6', '8'], c: 1, s: 1, w: 'IPv4 = 4 oktet = 32 bit.'},
    {q: 'Bitta oktetning eng katta qiymati qancha?', a: ['99', '128', '255', '256'], c: 2, s: 1, w: '8 bitga sig‘adigan eng katta son — 255.'},
    {q: 'Qaysi manzil noto‘g‘ri yozilgan?', a: ['10.0.0.1', '192.168.1.254', '172.16.0.5', '192.168.1.256'], c: 3, s: 1, w: 'Oxirgi son 255 dan katta.'},
    {q: 'Maska <code>255.255.255.0</code> qisqacha qanday yoziladi?', a: ['/8', '/16', '/24', '/32'], c: 2, s: 2, w: 'Tarmoq qismi 24 bit: uchta 255.'},
    {q: '<code>192.168.4.37/24</code> manzilining tarmoq manzili qaysi?', a: ['192.168.4.0', '192.168.0.0', '192.168.4.37', '192.168.4.255'], c: 0, s: 4, w: 'Host qismi o‘rniga 0 yoziladi.'},
    {q: '<code>192.168.4.0/24</code> tarmog‘ining broadcast manzili qaysi?', a: ['192.168.4.0', '192.168.4.1', '192.168.4.254', '192.168.4.255'], c: 3, s: 4, w: 'Host qismi o‘rniga 255 yoziladi.'},
    {q: '/24 tarmoqda nechta qurilmaga manzil berish mumkin?', a: ['24', '254', '255', '256'], c: 1, s: 4, w: '256 tadan tarmoq va broadcast manzili ayriladi.'},
    {q: 'Qaysi juftlik /24 da <b>bitta tarmoqda</b>?', a: ['192.168.1.5 va 192.168.2.5', '192.168.1.5 va 192.168.1.250', '10.0.0.1 va 10.0.1.1', '172.16.0.1 va 172.17.0.1'], c: 1, s: 3, w: 'Faqat shu juftlikda birinchi uchta son bir xil.'},
    {q: 'Bir switchga ulangan, lekin turli tarmoqdagi ikki kompyuter ping qilsa…', a: ['Ishlaydi', 'Javob kelmaydi', 'Switch o‘chadi', 'IP avtomatik o‘zgaradi'], c: 1, s: 3, w: 'Turli tarmoqlarni faqat router bog‘laydi.'},
    {q: 'Qaysi manzil <b>xususiy</b> (private)?', a: ['8.8.8.8', '192.168.0.15', '213.230.64.1', '1.1.1.1'], c: 1, s: 5, w: '192.168.x.x — ichki tarmoqlar uchun.'}
  ],

  homework: {
    title: 'IP manzillar bilan mashq',
    html: `<ol><li>Qaysi manzillar kompyuterga berilishi mumkin emas va nega? <code>192.168.10.0</code>, <code>192.168.10.77</code>, <code>192.168.10.255</code>, <code>192.168.10.300</code>, <code>10.0.0.1</code></li><li><code>172.16.4.0/24</code> tarmog‘ida birinchi va oxirgi ishlatsa bo‘ladigan manzil qaysi? Broadcast qaysi?</li><li>Sinfingizdagi 12 ta kompyuter uchun manzillar jadvalini tuzing (tarmoq <code>192.168.9.0/24</code>, router <code>192.168.9.1</code>, kompyuterlar <code>192.168.9.10</code> dan).</li><li>Uy kompyuteringizda yoki telefonda IP manzilni toping (Windows: <code>ipconfig</code>; telefon: Wi-Fi sozlamalari). U qaysi xususiy diapazonga kiradi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li>Berib bo‘lmaydi: <code>192.168.10.0</code> (tarmoq manzili), <code>192.168.10.255</code> (broadcast), <code>192.168.10.300</code> (300 > 255). Berish mumkin: <code>192.168.10.77</code>, <code>10.0.0.1</code>.</li><li>Birinchi: <code>172.16.4.1</code>, oxirgi: <code>172.16.4.254</code>, broadcast: <code>172.16.4.255</code>.</li><li>Router <code>192.168.9.1</code>, PC1 <code>192.168.9.10</code> … PC12 <code>192.168.9.21</code>, maska <code>255.255.255.0</code>.</li><li>Uy tarmoqlarida odatda <code>192.168.0.x</code> yoki <code>192.168.1.x</code>: bu <code>192.168.0.0/16</code> xususiy diapazon.</li></ol>`,
      scene: {
        hh: 400, mh: 600,
        devs: [
          {id: 'R', t: 'router', x: .5, y: .2, up: 1, n: 'Router', tag: {_: '192.168.9.1'}},
          {id: 'SW', t: 'switch', x: .5, y: .5},
          {id: 'P1', t: 'pc', x: .12, y: .8, n: 'PC1', tag: {_: '192.168.9.10'}},
          {id: 'P2', t: 'pc', x: .38, y: .8, n: 'PC2', tag: {_: '192.168.9.11'}},
          {id: 'P3', t: 'pc', x: .62, y: .8, n: 'PC3', tag: {_: '192.168.9.12'}},
          {id: 'P4', t: 'pc', x: .88, y: .8, n: '… PC12', tag: {_: '192.168.9.21'}}
        ],
        links: [
          {id: 'L0', a: ['R', ''], b: ['SW', '']},
          {id: 'L1', a: ['SW', ''], b: ['P1', '']},
          {id: 'L2', a: ['SW', ''], b: ['P2', '']},
          {id: 'L3', a: ['SW', ''], b: ['P3', '']},
          {id: 'L4', a: ['SW', ''], b: ['P4', '']}
        ],
        zones: [{id: 'Z', x: .01, y: .03, w: .98, h: .94, n: '192.168.9.0/24', c: 'a'}],
        steps: [
          {t: 'Router — <code>.1</code>, kompyuterlar — <code>.10</code> dan <code>.21</code> gacha. Hammasi 192.168.9.0/24 tarmog‘ida.', a: [{hi: 'R'}]},
          {t: 'Broadcast <code>192.168.9.255</code> ga yuborilgan paket hammaga boradi.', a: [{pkt: {p: ['P1', 'SW'], c: 'arp', l: 'hammaga'}}, {pkt: {p: ['SW', 'R'], c: 'arp', l: 'hammaga'}}, {pkt: {p: ['SW', 'P4'], c: 'arp', l: 'hammaga'}}, {hi: ['R', 'P2', 'P3', 'P4']}]}
        ]
      }
    }
  }
};
}
