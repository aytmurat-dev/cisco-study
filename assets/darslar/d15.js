// 15-dars: DNS va Web server
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .1, y: .25, tag: {ip: '192.168.10.11', dns: 'DNS 192.168.10.5'}},
  {id: 'PC2', t: 'pc', x: .1, y: .75, tag: {ip: '192.168.10.12', dns: 'DNS 192.168.10.5'}},
  {id: 'SW1', t: 'switch', x: .45, y: .5},
  {id: 'DNS', t: 'server', x: .85, y: .22, n: 'DNS server', tag: {ip: '192.168.10.5'}},
  {id: 'WEB', t: 'server', x: .85, y: .78, n: 'Web server', tag: {ip: '192.168.10.6'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['SW1', 'Fa0/23'], b: ['DNS', 'Fa0']},
  {id: 'L4', a: ['SW1', 'Fa0/24'], b: ['WEB', 'Fa0']}
];
const SZ = {hh: 440, mh: 660};
const NS = (name, ip) => 'Server: [192.168.10.5]\nAddress:  192.168.10.5\n\nNon-authoritative answer:\nName:   ' + name + '\nAddress:  ' + ip;
const NOHOST = name => 'Ping request could not find host ' + name + '. Please check the name and try again.';

COURSE.lessons[15] = {
  lead: 'Saytni ochganda biz <code>www.maktab.uz</code> deb yozamiz, raqam emas. Lekin tarmoq faqat IP manzilni tushunadi. Nomni manzilga <b>DNS</b> aylantiradi, sahifani esa <b>Web server</b> beradi. Bugun ikkalasini sozlab, o‘z maktab saytimizni ochamiz.',

  need: [[4, 'switch orqali LAN'], [14, 'DNS manzilini DHCP beradi']],

  goals: [
    'DNS qanday ishlashini (nom → IP) tushuntirasiz',
    'Packet Tracer serverida <b>HTTP</b> va <b>DNS</b> xizmatlarini sozlaysiz',
    'Kompyuterga DNS server manzilini yozib, saytni nom bilan ochasiz',
    '<code>nslookup</code> va <code>ping</code> bilan DNS ni tekshirasiz'
  ],

  result: 'o‘zingiz yozgan maktab sahifasi <code>www.maktab.uz</code> nomi bilan ochiladi.',

  analogy: {t: 'O‘xshatish: telefon kitobchasi', p: 'Do‘stingizga qo‘ng‘iroq qilish uchun uning raqamini yodlamaysiz: telefoningizdagi kontaktlardan «Aziz» ni bosasiz, telefon esa raqamni o‘zi topadi. <b>DNS</b> — Internetning kontaktlar kitobchasi: <code>www.maktab.uz</code> → <code>192.168.10.6</code>. Raqam topilgach, «qo‘ng‘iroq» — ya’ni sahifa so‘rovi — <b>Web server</b>ga ketadi.'},

  steps: [
    {t: 'DNS: nomdan manzilga', sc: 0,
      h: `<p>Odamga nom qulay, tarmoqqa esa IP manzil kerak. <b>DNS server</b> nom va manzillar ro‘yxatini saqlaydi.</p>
<p>Ro‘yxatdagi bitta qator <b>A yozuvi</b> deyiladi: <code>www.maktab.uz → 192.168.10.6</code>.</p>
<p>Nom o‘ngdan chapga o‘qiladi: <code>uz</code> — mamlakat, <code>maktab</code> — tashkilot, <code>www</code> — undagi xizmat.</p>`,
      k: 'DNS sahifani bermaydi. U faqat «<b>manzili qaysi?</b>» savoliga javob beradi.',
      q: {q: 'PC1 DNS serverdan nima oladi?', a: ['Sahifani', 'IP manzilni'], c: 1, w: 'Sahifani web server beradi.'}},
    {t: 'HTTP: sahifani olish', sc: 1,
      h: `<p>Manzil topilgach, brauzer <b>web server</b>ga HTTP so‘rov yuboradi va <code>index.html</code> sahifasini oladi.</p>
<p>Bitta serverda bir nechta xizmat ishlashi mumkin. Ularni <b>port raqami</b> ajratadi:</p>
<div class="tbl"><table><thead><tr><th>Xizmat</th><th>Port</th><th>Vazifasi</th></tr></thead><tbody>
<tr><td>DNS</td><td>53</td><td>nom → IP</td></tr><tr><td>HTTP</td><td>80</td><td>sahifa</td></tr><tr><td>HTTPS</td><td>443</td><td>shifrlangan sahifa</td></tr></tbody></table></div>`,
      k: 'Tartib doim bir xil: avval <b>DNS</b>, keyin <b>HTTP</b>.',
      q: {q: 'Brauzerga nom o‘rniga IP yozildi. Qaysi qadam kerak emas?', a: ['DNS', 'HTTP'], c: 0, w: 'Manzil allaqachon ma’lum.'}},
    {t: 'Packet Tracer’da sozlaymiz',
      h: `<ol><li><b>Serverlar</b> → Desktop → IP Configuration: statik manzil.</li>
<li><b>Web server</b> → Services → <b>HTTP</b>: On. <code>index.html</code> qatorida <b>edit</b> → matnni o‘zgartiring → <b>Save</b>.</li>
<li><b>DNS server</b> → Services → <b>DNS</b>: <b>On</b>. Name: <code>www.maktab.uz</code>, Type: <b>A Record</b>, Address: <code>192.168.10.6</code> → <b>Add</b>.</li>
<li><b>PC</b> → Desktop → IP Configuration → DNS Server: <code>192.168.10.5</code>.</li>
<li><b>PC</b> → Desktop → <b>Web Browser</b>: <code>www.maktab.uz</code> → <b>Go</b>.</li></ol>`,
      k: 'A yozuvidagi manzil — <b>web server</b>niki, DNS serverniki emas.',
      q: {q: 'PC dagi «DNS Server» maydoniga qaysi manzil yoziladi?', a: ['192.168.10.5 (DNS server)', '192.168.10.6 (Web server)'], c: 0, w: 'PC nomni shu serverdan so‘raydi.'}},
    {t: 'Sayt ochilmasa: qayerdan boshlaymiz?', sc: 2, cli: [0, 1],
      h: `<p>Bitta savol muammoni ikkiga ajratadi: <b>IP bilan ochiladimi?</b></p>
<div class="tbl"><table><thead><tr><th>Nom bilan</th><th>IP bilan</th><th>Muammo</th></tr></thead><tbody>
<tr><td>✗</td><td>✓</td><td><b>DNS</b>: PC dagi manzil, xizmat yoki A yozuvi</td></tr>
<tr><td>✗</td><td>✗</td><td>tarmoq yoki <b>HTTP</b>: ping va Services → HTTP</td></tr></tbody></table></div>
<p><code>nslookup www.maktab.uz</code> DNS serverning javobini alohida ko‘rsatadi.</p>`,
      k: 'IP bilan ochilsa, tarmoq joyida. Faqat DNS ni tekshiring.',
      q: {q: 'IP bilan ham ochilmadi, lekin serverga ping o‘tyapti. Nimani tekshirasiz?', a: ['DNS yozuvini', 'HTTP xizmatini'], c: 1, w: 'Tarmoq bor, sahifa beradigan xizmat javob bermayapti.'}}
  ],

  scenes: [
    {
      title: 'Nomdan manzilga: DNS so‘rovi',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
      steps: [
        {t: 'PC1 → Desktop → <b>Web Browser</b>: <code>http://www.maktab.uz</code>. Lekin paket yuborish uchun <b>IP manzil</b> kerak.', a: [{hi: 'PC1'}, {say: ['PC1', 'www.maktab.uz — manzili qaysi?']}]},
        {t: 'PC1 o‘z sozlamasidagi DNS serverga (<code>192.168.10.5</code>) so‘rov yuboradi.', a: [{pkt: {p: ['PC1', 'SW1', 'DNS'], c: 'arp', l: 'DNS?'}}, {hi: 'DNS'}]},
        {t: 'DNS server o‘z yozuvlaridan topadi: <b>A yozuvi</b> <code>www.maktab.uz → 192.168.10.6</code>.', a: [{say: ['DNS', 'A: www.maktab.uz = 192.168.10.6']}]},
        {t: 'Javob PC1 ga qaytadi. Endi PC1 manzilni biladi.', a: [{pkt: {p: ['DNS', 'SW1', 'PC1'], c: 'rep', l: '192.168.10.6'}}, {say: ['PC1', 'www.maktab.uz = 192.168.10.6', 'ok']}]}
      ]
    },
    {
      title: 'Sahifani olish: HTTP',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
      steps: [
        {t: 'PC1 Web serverga (<code>192.168.10.6</code>) <b>HTTP so‘rov</b> yuboradi: «<code>index.html</code> ni bering». Port — <b>80</b>.', a: [{pkt: {p: ['PC1', 'SW1', 'WEB'], l: 'HTTP GET'}}, {hi: 'WEB'}]},
        {t: 'Web server <code>index.html</code> faylini topadi.', a: [{say: ['WEB', 'index.html — bor']}]},
        {t: 'Sahifa PC1 ga qaytadi va brauzerda ochiladi.', a: [{pkt: {p: ['WEB', 'SW1', 'PC1'], c: 'rep', l: 'sahifa'}}, {say: ['PC1', '«Maktabimiz sayti» ochildi', 'ok']}]},
        {t: 'Xulosa: avval <b>DNS</b> (nom → IP), keyin <b>HTTP</b> (sahifa). Ikkala server bitta kompyuterda ham bo‘lishi mumkin.', a: [{hi: ['DNS', 'WEB']}]}
      ]
    },
    {
      title: 'DNS yozilmagan kompyuter',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs({PC2: {tag: {ip: '192.168.10.12', dns: 'DNS: yo‘q'}}}),
      steps: [
        {t: 'PC2 da <b>DNS Server</b> maydoni bo‘sh.', a: [{hi: 'PC2'}]},
        {t: 'Brauzerda <code>www.maktab.uz</code>: PC2 kimdan so‘rashni bilmaydi. Natija: <code>Host Name Unresolved</code>.', a: [{pkt: {p: ['PC2'], l: 'DNS?'}}, {say: ['PC2', 'Host Name Unresolved', 'err']}]},
        {t: 'Lekin <code>http://192.168.10.6</code> deb yozilsa, sahifa ochiladi: DNS kerak emas. Demak muammo tarmoqda emas, aynan <b>DNS</b> da.', a: [{pkt: {p: ['PC2', 'SW1', 'WEB'], back: true, l: 'HTTP', bl: 'sahifa'}}, {say: ['PC2', 'IP bilan ochildi', 'ok']}]},
        {t: 'IP Configuration → DNS Server: <code>192.168.10.5</code>. Endi nom bilan ham ochiladi.', a: [{tag: ['PC2', 'dns', 'DNS 192.168.10.5']}, {pkt: {p: ['PC2', 'SW1', 'DNS'], c: 'arp', l: 'DNS?'}}, {pkt: {p: ['DNS', 'SW1', 'PC2'], c: 'rep', l: '192.168.10.6'}}, {pkt: {p: ['PC2', 'SW1', 'WEB'], back: true, l: 'HTTP', bl: 'sahifa'}}, {say: ['PC2', 'www.maktab.uz ochildi', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'PC1: DNS ni tekshirish', p: 'PC1 da DNS Server = <code>192.168.10.5</code>, DNS serverda A yozuvi qo‘shilgan.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'nslookup www.maktab.uz', n: 'Nom → IP', o: NS('www.maktab.uz', '192.168.10.6')},
      {p: 'C:\\>', c: 'ping www.maktab.uz', n: 'Ping nom bilan: avval DNS, keyin ping', o: O.ping('192.168.10.6', 128)}
    ]},
    {title: 'PC2: DNS yozilmaganda', dev: 'PC2', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping www.maktab.uz', n: 'Nom topilmaydi', o: NOHOST('www.maktab.uz')},
      {p: 'C:\\>', c: 'ping 192.168.10.6', n: 'IP bilan ishlaydi: tarmoq joyida', o: O.ping('192.168.10.6', 128)}
    ]}
  ],

  mistakes: [
    ['Brauzerda <code>Host Name Unresolved</code>', 'PC da DNS server yozilmagan yoki DNS xizmati o‘chiq', 'PC: DNS Server maydoni; serverda DNS — On'],
    ['IP bilan ochiladi, nom bilan yo‘q', 'DNS da A yozuvi yo‘q yoki nom xato (masalan <code>www.maktab.uz </code> bo‘sh joy bilan)', 'Services → DNS: yozuvni tekshiring, Add bosilganmi'],
    ['IP bilan ham ochilmaydi', 'HTTP xizmati o‘chiq yoki tarmoq muammosi', 'Avval <code>ping 192.168.10.6</code>, keyin HTTP — On'],
    ['A yozuvi noto‘g‘ri IP ga qaratilgan', 'Masalan DNS serverning o‘z manzili yozilgan, lekin u yerda HTTP yo‘q', 'A yozuvi — web server IP si'],
    ['Sahifadagi o‘zgarish ko‘rinmayapti', '<code>index.html</code> tahririda Save bosilmagan', 'Edit → Save, brauzerda Go'],
    ['Boshqa LAN dagi PC saytni ocholmaydi', 'Serverda gateway yo‘q', 'Serverga gateway yozing (7-dars)']
  ],

  practice: {
    title: 'Maktab sayti',
    html: `<p><b>Vaziyat:</b> maktab o‘z ichki saytini ochmoqchi. Bitta server ham DNS, ham web vazifasini bajaradi. Maska — <code>255.255.255.0</code>.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Switch porti</th><th>IP</th><th>DNS Server</th></tr></thead><tbody>
<tr><td>Server0</td><td>Fa0/24</td><td>192.168.10.5</td><td>—</td></tr><tr><td>PC1</td><td>Fa0/1</td><td>192.168.10.11</td><td>192.168.10.5</td></tr><tr><td>PC2</td><td>Fa0/2</td><td>192.168.10.12</td><td>192.168.10.5</td></tr></tbody></table></div>`,
    steps: [
      ['Qurilmalarni ulang va manzillarni yozing. PC1 dan serverga ping.', '<code>Reply</code>'],
      ['Server: HTTP — On. <code>index.html</code> ga maktab va sinfingiz nomini yozing, Save.', 'PC1 brauzerida <code>192.168.10.5</code> ochiladi'],
      ['PC1 brauzerida <code>www.maktab.uz</code> ni oching (hali DNS yo‘q).', 'ochilmaydi'],
      ['Server: DNS — On. <code>www.maktab.uz</code> → A → <code>192.168.10.5</code>, Add.', 'yozuv ro‘yxatda'],
      ['PC1 da saytni nom bilan qayta oching.', 'sahifangiz chiqadi'],
      ['Yana bir yozuv qo‘shing: <code>kutubxona.maktab.uz</code> → shu manzil. PC2 dan oching.', 'o‘sha sahifa. Nega? Yozing'],
      ['PC2: <code>nslookup www.maktab.uz</code>. Saqlang: <code>Familiya_15.pkt</code>.', 'javobda 192.168.10.5']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>Ikkala nom ham bitta IP ga (<code>192.168.10.5</code>) qaraydi, shuning uchun ikkalasida bir xil sahifa ochiladi. Bitta server bir nechta nomga ega bo‘lishi mumkin.</li><li><code>nslookup</code>: <code>Name: www.maktab.uz, Address: 192.168.10.5</code>.</li></ul>`,
      scene: {
        hh: 400, mh: 600,
        devs: [
          {id: 'PC1', t: 'pc', x: .1, y: .25, tag: {ip: '192.168.10.11'}},
          {id: 'PC2', t: 'pc', x: .1, y: .75, tag: {ip: '192.168.10.12'}},
          {id: 'SW1', t: 'switch', x: .48, y: .5},
          {id: 'SRV', t: 'server', x: .86, y: .5, n: 'Server0', tag: {ip: '192.168.10.5', s: 'DNS + HTTP'}}
        ],
        links: [
          {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
          {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
          {id: 'L3', a: ['SW1', 'Fa0/24'], b: ['SRV', 'Fa0']}
        ],
        steps: [
          {t: 'Serverda HTTP va DNS yoqildi, ikkita A yozuvi qo‘shildi.', a: [{hi: 'SRV'}, {say: ['SRV', 'www, kutubxona → 192.168.10.5']}]},
          {t: 'PC larda DNS Server = <code>192.168.10.5</code>.', a: [{tag: ['PC1', 'd', 'DNS 192.168.10.5']}, {tag: ['PC2', 'd', 'DNS 192.168.10.5']}]},
          {t: 'PC1: <code>www.maktab.uz</code> — DNS so‘rovi, keyin HTTP.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], c: 'arp', l: 'DNS?', back: true, bl: '192.168.10.5'}}, {pkt: {p: ['PC1', 'SW1', 'SRV'], back: true, l: 'HTTP', bl: 'sahifa'}}, {say: ['PC1', 'Sayt ochildi', 'ok']}]},
          {t: 'PC2: <code>ping kutubxona.maktab.uz</code> → <code>Pinging 192.168.10.5</code>.', a: [{pkt: {p: ['PC2', 'SW1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC2', 'Reply from 192.168.10.5', 'ok']}]}
        ]
      },
      cli: [
        {title: 'PC2: tekshiruv', dev: 'PC2', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'nslookup www.maktab.uz', o: NS('www.maktab.uz', '192.168.10.5')},
          {p: 'C:\\>', c: 'ping kutubxona.maktab.uz', o: O.ping('192.168.10.5', 128)}
        ]}
      ]
    }
  },

  sum: [
    'DNS nomni IP manzilga aylantiradi.',
    'Web server sahifani HTTP orqali beradi.',
    'PC ga DNS server manzili yozilishi kerak.',
    'IP bilan ochilib, nom bilan ochilmasa — muammo DNS da.'
  ],

  terms: [['DNS', 'nomlarni IP manzilga aylantiradigan xizmat'], ['A yozuvi', 'nom va IPv4 manzil juftligi'], ['HTTP', 'sahifalarni yuborish qoidasi'], ['Port raqami', 'bitta serverdagi xizmatlarni ajratadigan son'], ['Web server', 'sahifalarni saqlab, so‘raganda beradigan server']],

  quiz: [
    {q: 'DNS nima qiladi?', a: ['IP manzil tarqatadi', 'Domen nomini IP manzilga aylantiradi', 'Sahifani saqlaydi', 'Paketni shifrlaydi'], c: 1, s: 1, w: 'Nom kiradi, manzil chiqadi.'},
    {q: 'Web sahifalar qaysi protokol orqali yuboriladi?', a: ['DHCP', 'HTTP', 'DNS', 'ARP'], c: 1, s: 2, w: 'DHCP manzil beradi, DNS nomni aylantiradi.'},
    {q: 'HTTP qaysi portdan foydalanadi?', a: ['53', '80', '443', '25'], c: 1, s: 2, w: '53 — DNS, 443 — HTTPS.'},
    {q: 'DNS so‘rovlari qaysi portdan yuboriladi?', a: ['53', '80', '21', '443'], c: 0, s: 2, w: '80 — HTTP, 443 — HTTPS.'},
    {q: 'Nomni IPv4 manzilga bog‘laydigan DNS yozuvi?', a: ['MX', 'CNAME', 'A', 'NS'], c: 2, s: 1, w: 'A — address, ya’ni manzil.'},
    {q: 'Kompyuterga DNS server manzili qayerda yoziladi?', a: ['Desktop → IP Configuration → DNS Server', 'Services → HTTP', 'CLI → enable', 'Physical'], c: 0, s: 3, w: 'Kompyuter DNS server manzilini shu oynadan oladi.'},
    {q: 'Sayt IP bilan ochiladi, nom bilan yo‘q. Muammo qayerda?', a: ['Kabelda', 'Web serverda', 'DNS da', 'Switchda'], c: 2, s: 4, w: 'IP bilan ochilyapti, demak tarmoq va HTTP joyida.'},
    {q: 'Packet Tracer’da serverda DNS yozuvi qayerda qo‘shiladi?', a: ['Desktop → Command Prompt', 'Services → DNS', 'Config → Settings', 'Physical'], c: 1, s: 3, w: 'Xizmatlar ro‘yxati Services yorlig‘ida.'},
    {q: 'Brauzer sahifani ochishda qaysi tartibda ishlaydi?', a: ['Avval HTTP, keyin DNS', 'Avval DNS, keyin HTTP', 'Faqat HTTP', 'Faqat DNS'], c: 1, s: 2, w: 'Manzilsiz so‘rov yuborib bo‘lmaydi.'},
    {q: '<code>nslookup www.maktab.uz</code> nimani ko‘rsatadi?', a: ['Sahifa matnini', 'Nomga mos IP manzilni va qaysi DNS server javob berganini', 'MAC jadvalini', 'Marshrutni'], c: 1, s: 4, w: 'Sayt ochilmasa, DNS javobini alohida tekshirishga yordam beradi.'}
  ],

  homework: {
    title: 'DNS va DHCP birga',
    html: `<ol><li>Amaliy topshiriqdagi tarmoqqa router qo‘shing (G0/0 = <code>192.168.10.1</code>) va unda DHCP ni sozlang (14-dars). Hovuzga <code>dns-server 192.168.10.5</code> ni albatta qo‘shing.</li><li>PC larni DHCP ga o‘tkazing. Ular DNS ni ham oldimi? Saytni nom bilan ochib tekshiring.</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>Brauzerga <code>www.maktab.uz</code> yozilgandan sahifa ochilguncha bo‘ladigan 4 qadamni yozing.</li><li>DNS, HTTP va HTTPS qaysi portlardan foydalanadi?</li><li>Sayt nom bilan ochilmayapti. Muammo DNS da ekanini qanday aniqlaysiz?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>Hovuzda <code>dns-server</code> bo‘lsa, PC lar DNS manzilini ham avtomatik oladi va sayt nom bilan ochiladi.</li></ul>
<ol><li>(1) Brauzer DNS serverga nomni so‘raydi; (2) DNS IP manzilni qaytaradi; (3) Brauzer shu IP ga HTTP so‘rov yuboradi; (4) Web server sahifani qaytaradi.</li><li>DNS — 53, HTTP — 80, HTTPS — 443.</li><li>Saytni IP manzil bilan ochib ko‘ring (yoki <code>nslookup</code>). IP bilan ochilsa, nom bilan ochilmasa — muammo DNS da.</li></ol>`,
      scene: {
        hh: 420, mh: 640,
        devs: [
          {id: 'PC1', t: 'pc', x: .1, y: .25, tag: {ip: 'IP: DHCP'}},
          {id: 'PC2', t: 'pc', x: .1, y: .75, tag: {ip: 'IP: DHCP'}},
          {id: 'SW1', t: 'switch', x: .45, y: .5},
          {id: 'R1', t: 'router', x: .82, y: .22, up: 1, n: 'R1 (DHCP)', tag: {_: '192.168.10.1'}},
          {id: 'SRV', t: 'server', x: .82, y: .78, n: 'Server0', tag: {ip: '192.168.10.5'}}
        ],
        links: [
          {id: 'L1', a: ['PC1', ''], b: ['SW1', '']},
          {id: 'L2', a: ['PC2', ''], b: ['SW1', '']},
          {id: 'L3', a: ['SW1', ''], b: ['R1', 'G0/0']},
          {id: 'L4', a: ['SW1', ''], b: ['SRV', '']}
        ],
        steps: [
          {t: 'PC1 DHCP dan IP, gateway va <b>DNS</b> ni oladi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: 'Ack'}}, {tag: ['PC1', 'ip', '192.168.10.11']}, {tag: ['PC1', 'd', 'DNS 192.168.10.5']}]},
          {t: '1–2: DNS so‘rovi va javobi.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], c: 'arp', l: 'DNS?', back: true, bl: '192.168.10.5'}}]},
          {t: '3–4: HTTP so‘rovi va sahifa.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], l: 'HTTP', back: true, bl: 'sahifa'}}, {say: ['PC1', 'www.maktab.uz ochildi', 'ok']}]}
        ]
      }
    }
  }
};
}
