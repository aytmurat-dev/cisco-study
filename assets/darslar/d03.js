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
  goals: [
    'IP manzilning 4 ta oktetini va ularning chegarasini (0–255) bilasiz',
    'Maska yordamida <b>tarmoq qismi</b> va <b>host qismi</b>ni ajratasiz',
    'Tarmoq manzili, broadcast va ishlatsa bo‘ladigan manzillarni topasiz',
    'Ikki kompyuter bir tarmoqda yoki yo‘qligini aniqlaysiz'
  ],
  analogy: {t: 'O‘xshatish: ko‘cha va uy raqami', p: '<code>192.168.1.10</code> manzilini «Mustaqillik ko‘chasi, 10-uy» deb tasavvur qiling. <code>192.168.1</code> — <b>ko‘cha</b> (tarmoq), <code>10</code> — <b>uy raqami</b> (host). Bir ko‘chadagi qo‘shnilar bir-biriga to‘g‘ridan-to‘g‘ri boradi. Boshqa ko‘chaga borish uchun esa chorrahadan (router) o‘tish kerak. <b>Maska</b> manzilning qaysi qismi ko‘cha ekanini ko‘rsatadi.'},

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
        {t: 'PC3 ga xato manzil berildi: <code>192.168.<b>2</b>.12</code>. Kabel bor, chiroqlar yashil.', a: [{hi: 'PC3'}]},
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

  theory: `
<section><h3>IP manzil nima?</h3>
<p><b>IP manzil</b> (IPv4) — tarmoqdagi qurilmaning raqamli manzili. U nuqta bilan ajratilgan 4 ta sondan iborat: <code>192.168.1.10</code>.</p>
<ul><li>Har bir son — <b>oktet</b> (8 bit). Qiymati <b>0 dan 255 gacha</b>.</li><li>Jami 4 × 8 = <b>32 bit</b>.</li><li>Kompyuter uni ikkilik shaklda saqlaydi: <code>192</code> = <code>11000000</code>.</li></ul>
<p class="key"><code>192.168.1.256</code> — noto‘g‘ri manzil: 256 > 255.</p>
</section>
<section><h3>Maska (subnet mask)</h3>
<p>Maska IP manzilning qaysi qismi <b>tarmoq</b>, qaysi qismi <b>host</b> (qurilma) ekanini ko‘rsatadi.</p>
<div class="tbl"><table><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>
<tr><td>IP</td><td>192</td><td>168</td><td>1</td><td>10</td></tr>
<tr><td>Maska</td><td>255</td><td>255</td><td>255</td><td>0</td></tr>
<tr><td>Qism</td><td colspan="3">tarmoq</td><td>host</td></tr></tbody></table></div>
<p><code>255.255.255.0</code> qisqacha <b>/24</b> deb yoziladi: maskada 24 ta bir (1) bor.</p>
</section>
<section><h3>Bir tarmoqdami?</h3>
<p>Ikki qurilma <b>bitta tarmoqda</b> bo‘lishi uchun maska bir xil bo‘lishi va tarmoq qismi mos kelishi kerak.</p>
<div class="tbl"><table><thead><tr><th>A</th><th>B</th><th>/24 da</th></tr></thead><tbody>
<tr><td>192.168.1.10</td><td>192.168.1.200</td><td>✓ bir tarmoq</td></tr>
<tr><td>192.168.1.10</td><td>192.168.2.10</td><td>✗ har xil</td></tr>
<tr><td>10.0.0.5</td><td>10.0.0.6</td><td>✓ bir tarmoq</td></tr></tbody></table></div>
<p>Bir tarmoqdagi qurilmalar bir-biri bilan switch orqali to‘g‘ridan-to‘g‘ri gaplashadi. Har xil tarmoqlarni faqat <b>router</b> bog‘laydi (6–8-darslar).</p>
</section>
<section><h3>/24 tarmoqdagi manzillar</h3>
<div class="tbl"><table><tbody>
<tr><td><code>192.168.1.0</code></td><td><b>Tarmoq manzili</b> — tarmoq nomi, qurilmaga berilmaydi</td></tr>
<tr><td><code>192.168.1.1</code> … <code>.254</code></td><td>Qurilmalarga beriladi (<b>254 ta</b>)</td></tr>
<tr><td><code>192.168.1.255</code></td><td><b>Broadcast</b> — «hammaga», qurilmaga berilmaydi</td></tr></tbody></table></div>
<p>Odatda <code>.1</code> routerga beriladi, kompyuterlarga esa <code>.10</code> dan boshlab.</p>
</section>
<section><h3>Keng tarqalgan maskalar</h3>
<div class="tbl"><table><thead><tr><th>Maska</th><th>Qisqa</th><th>Tarmoq qismi</th><th>Qurilmalar soni</th></tr></thead><tbody>
<tr><td>255.0.0.0</td><td>/8</td><td>1 oktet</td><td>16 777 214</td></tr>
<tr><td>255.255.0.0</td><td>/16</td><td>2 oktet</td><td>65 534</td></tr>
<tr><td>255.255.255.0</td><td>/24</td><td>3 oktet</td><td>254</td></tr></tbody></table></div>
<p>Kursda deyarli hamma joyda <b>/24</b> ishlatamiz.</p>
</section>
<section><h3>Xususiy va ommaviy manzillar</h3>
<p><b>Xususiy</b> (private) manzillar faqat ichki tarmoqlarda (uy, maktab) ishlatiladi va Internetda takrorlanaveradi:</p>
<ul><li><code>10.0.0.0</code> – <code>10.255.255.255</code></li><li><code>172.16.0.0</code> – <code>172.31.255.255</code></li><li><code>192.168.0.0</code> – <code>192.168.255.255</code></li></ul>
<p><b>Ommaviy</b> (public) manzillar Internetda yagona bo‘ladi va ularni provayder beradi.</p>
</section>
<section class="wide"><h3>IP va MAC manzil</h3>
<p><b>MAC manzil</b> — tarmoq kartasiga zavodda «yozib qo‘yilgan» manzil: <code>0001.C94A.1A01</code>. U o‘zgarmaydi, xuddi pasport raqamiga o‘xshaydi. <b>IP manzil</b> esa yashash manziliga o‘xshaydi: kompyuter boshqa tarmoqqa ko‘chsa, unga yangi IP beriladi. Switch qurilmalarni MAC bo‘yicha, router esa tarmoqlarni IP bo‘yicha ajratadi.</p>
</section>`,

  cli: [
    {title: '1. PC1: bir tarmoq va boshqa tarmoq', p: 'PC3 ga ataylab <code>192.168.2.12</code> berilgan.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'IP va maska: tarmoq qismi 192.168.1', o: O.ipconfig('192.168.1.10')},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'PC2: bir tarmoq — ishlaydi', o: O.ping('192.168.1.11', 128)},
      {p: 'C:\\>', c: 'ping 192.168.2.12', n: 'PC3: boshqa tarmoq — javob yo‘q', o: O.ping('192.168.2.12', 128, 4)}
    ]},
    {title: '2. PC3 to‘g‘rilangandan keyin', p: 'PC3 → Desktop → IP Configuration: <code>192.168.1.12</code>.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.12', n: 'Endi bir tarmoqda: ishlaydi', o: O.ping('192.168.1.12', 128, 1)}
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
    html: `<h4>A qism: daftarda</h4>
<p>Quyidagi manzillar (/24) uchun tarmoq manzili va broadcastni yozing. Qaysilari <b>bitta tarmoqda</b>?</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>Tarmoq manzili</th><th>Broadcast</th></tr></thead><tbody>
<tr><td>PC1</td><td>192.168.5.20</td><td></td><td></td></tr>
<tr><td>PC2</td><td>192.168.5.130</td><td></td><td></td></tr>
<tr><td>PC3</td><td>192.168.6.20</td><td></td><td></td></tr>
<tr><td>PC4</td><td>10.1.1.7</td><td></td><td></td></tr></tbody></table></div>
<h4>B qism: Packet Tracer’da</h4>
<ol><li>Switch va 4 ta PC ni ulang, jadvaldagi manzillarni bering (maska <code>255.255.255.0</code>).</li><li>PC1 dan qolgan uchtasiga ping yuboring. Natijani yozing.</li><li>PC3 va PC4 manzilini shunday o‘zgartiringki, to‘rttala PC bir-birini ko‘rsin.</li></ol>`,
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

  homework: {
    title: 'IP manzillar bilan mashq',
    html: `<ol><li>Qaysi manzillar kompyuterga berilishi mumkin emas va nega? <code>192.168.10.0</code>, <code>192.168.10.77</code>, <code>192.168.10.255</code>, <code>192.168.10.300</code>, <code>10.0.0.1</code></li><li><code>172.16.4.0/24</code> tarmog‘ida birinchi va oxirgi ishlatsa bo‘ladigan manzil qaysi? Broadcast qaysi?</li><li>Sinfingizdagi 12 ta kompyuter uchun manzillar jadvalini tuzing (tarmoq <code>192.168.9.0/24</code>, router <code>.1</code>, kompyuterlar <code>.10</code> dan).</li><li>Uy kompyuteringizda yoki telefonda IP manzilni toping (Windows: <code>ipconfig</code>; telefon: Wi-Fi sozlamalari). U qaysi xususiy diapazonga kiradi?</li></ol>`,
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
  },

  quiz: [
    {q: 'IPv4 manzil nechta sondan (oktetdan) iborat?', a: ['2', '4', '6', '8'], c: 1},
    {q: 'Bitta oktetning eng katta qiymati qancha?', a: ['99', '128', '255', '256'], c: 2},
    {q: 'Qaysi manzil noto‘g‘ri yozilgan?', a: ['10.0.0.1', '192.168.1.254', '172.16.0.5', '192.168.1.256'], c: 3},
    {q: 'Maska <code>255.255.255.0</code> qisqacha qanday yoziladi?', a: ['/8', '/16', '/24', '/32'], c: 2},
    {q: '<code>192.168.4.37/24</code> manzilining tarmoq manzili qaysi?', a: ['192.168.4.0', '192.168.0.0', '192.168.4.37', '192.168.4.255'], c: 0},
    {q: '<code>192.168.4.0/24</code> tarmog‘ining broadcast manzili qaysi?', a: ['192.168.4.0', '192.168.4.1', '192.168.4.254', '192.168.4.255'], c: 3},
    {q: '/24 tarmoqda nechta qurilmaga manzil berish mumkin?', a: ['24', '254', '255', '256'], c: 1, w: '256 tadan tarmoq va broadcast manzili ayriladi.'},
    {q: 'Qaysi juftlik /24 da <b>bitta tarmoqda</b>?', a: ['192.168.1.5 va 192.168.2.5', '192.168.1.5 va 192.168.1.250', '10.0.0.1 va 10.0.1.1', '172.16.0.1 va 172.17.0.1'], c: 1},
    {q: 'Bir switchga ulangan, lekin turli tarmoqdagi ikki kompyuter ping qilsa…', a: ['Ishlaydi', 'Javob kelmaydi', 'Switch o‘chadi', 'IP avtomatik o‘zgaradi'], c: 1, w: 'Turli tarmoqlarni faqat router bog‘laydi.'},
    {q: 'Qaysi manzil <b>xususiy</b> (private)?', a: ['8.8.8.8', '192.168.0.15', '213.230.64.1', '1.1.1.1'], c: 1}
  ]
};
}
