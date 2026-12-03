// 5-dars: Amaliy mashg‘ulot (1–4-darslar bo‘yicha)
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .07, y: .2, tag: {ip: '192.168.1.11'}},
  {id: 'PC2', t: 'pc', x: .07, y: .5, tag: {ip: '192.168.1.12'}},
  {id: 'PC3', t: 'pc', x: .07, y: .8, tag: {ip: '192.168.1.13'}},
  {id: 'SW1', t: 'switch', x: .33, y: .5, up: 1, n: 'SW1 (1-qavat)'},
  {id: 'SW2', t: 'switch', x: .67, y: .5, up: 1, n: 'SW2 (2-qavat)'},
  {id: 'PRN', t: 'printer', x: .93, y: .2, n: 'Printer', tag: {ip: '192.168.1.5'}},
  {id: 'PC4', t: 'pc', x: .93, y: .5, tag: {ip: '192.168.1.21'}},
  {id: 'PC5', t: 'pc', x: .93, y: .8, tag: {ip: '192.168.1.22'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = (o) => [
  {id: 'L1', a: ['PC1', ''], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', ''], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['PC3', ''], b: ['SW1', 'Fa0/3']},
  {id: 'L4', k: 'x', a: ['SW1', 'G0/1'], b: ['SW2', 'G0/1']},
  {id: 'L5', a: ['SW2', 'Fa0/24'], b: ['PRN', '']},
  {id: 'L6', a: ['SW2', 'Fa0/1'], b: ['PC4', '']},
  {id: 'L7', a: ['SW2', 'Fa0/2'], b: ['PC5', '']}
].map(l => Object.assign(l, (o || {})[l.id]));
const SZ = {hh: 460, mh: 720};

COURSE.lessons[5] = {
  lead: 'Bugun yangi mavzu yo‘q: 1–4-darslarda o‘rganganlarimizni bitta katta topshiriqda jamlaymiz. Ikki qavatli sinf tarmog‘ini <b>rejalashtiramiz</b>, <b>quramiz</b> va <b>tekshiramiz</b>. Keyin ataylab qo‘yilgan <b>xatolarni topamiz</b>.',

  need: [[2, 'kabel va ping'], [3, 'manzillar jadvali'], [4, 'switch va CLI']],

  goals: [
    'Tarmoq uchun manzillar jadvalini tuzasiz',
    'Switch, kompyuter va printerdan iborat LAN ni mustaqil qurasiz',
    'Nosozlikni tartib bilan izlaysiz: belgi → IP → ping',
    'Ishingizni saqlab, o‘qituvchiga topshirasiz'
  ],

  result: '5 ballik mezon bo‘yicha baholanadigan <code>Familiya_05.pkt</code>: ikki switch, besh kompyuter, bitta printer.',

  analogy: {t: 'O‘xshatish: shifokor tekshiruvi', p: 'Shifokor birdaniga murakkab tahlil buyurmaydi: avval harorat, keyin yurak urishi, keyin qon tahlili. Tarmoqchi ham shunday: avval <b>kabel va belgilar</b>, keyin <b>IP sozlamalari</b>, keyin <b>ping</b>.'},

  steps: [
    {t: 'Reja: avval jadval, keyin kabel',
      h: `<p>Tarmoqchi ishni sudrab qo‘yishdan emas, <b>jadvaldan</b> boshlaydi. Jadval xatolarni kamaytiradi, nosozlikni esa tez toptiradi. Manzillarni guruhlab bering:</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Port</th><th>IP (maska 255.255.255.0)</th></tr></thead><tbody>
<tr><td>Printer</td><td>SW2 Fa0/24</td><td>192.168.1.5</td></tr>
<tr><td>1-qavat: PC1, PC2, PC3</td><td>SW1 Fa0/1 – Fa0/3</td><td>192.168.1.11, .12, .13</td></tr>
<tr><td>2-qavat: PC4, PC5</td><td>SW2 Fa0/1 – Fa0/2</td><td>192.168.1.21, .22</td></tr></tbody></table></div>`,
      k: 'Manzilga qarab joyni bilish mumkin: .1x — 1-qavat, .2x — 2-qavat.',
      q: {q: '2-qavatga yana bitta kompyuter keldi. Qaysi manzil rejaga mos?', a: ['<code>192.168.1.23</code>', '<code>192.168.1.12</code>', '<code>192.168.2.23</code>'], c: 0, w: 'U bo‘sh, shu tarmoqda va 2-qavat oralig‘ida.'}},
    {t: 'Quramiz: reja asosida', sc: 0, cli: 1,
      h: `<p>Kabel qoidasini eslang: PC va printer switchga <b>Straight-Through</b> bilan, switch switchga <b>Cross-Over</b> bilan ulanadi. Printerga ham IP beriladi: printer → <b>Config</b> → <b>FastEthernet0</b>.</p><p>Qurib bo‘lgach, switchlarga nom bering va sozlamani saqlang.</p>`,
      k: 'Har bir qismni qurgandan keyin darhol tekshiring. Oxirida hammasini birdan tekshirish qiyinroq.',
      q: {q: 'Tarmoq printeriga IP kerakmi?', a: ['Ha, u ham tarmoqdagi host', 'Yo‘q, kabel yetarli'], c: 0, w: 'Kompyuter hujjatni printerning IP manziliga yuboradi.'}},
    {t: 'Nosozlikni tartib bilan izlaymiz', sc: 1, cli: 0,
      h: `<p>Biror narsa ishlamasa, taxmin qilmang. Pastdan yuqoriga tekshiring:</p>
<ol><li><b>Kabel</b>: ulanganmi? Ikkala uchi yashilmi?</li><li><b>IP</b>: <code>ipconfig</code>. Manzil bormi? Maska to‘g‘rimi? Boshqalar bilan bitta tarmoqdami?</li><li><b>Ping</b>: avval o‘sha switchdagi qo‘shniga, keyin uzoqroqqa.</li></ol>
<p>Bir vaqtda faqat <b>bitta</b> narsani o‘zgartiring va darhol qayta tekshiring. Aks holda nima yordam berganini bilmaysiz.</p>`,
      k: 'Kabel → IP → ping. Shu tartibni yil oxirigacha ishlatamiz.',
      q: {q: 'PC1 qo‘shnisi PC2 ga ping qiladi, lekin 2-qavatga yetmaydi. Xato qayerda bo‘lishi mumkin?', a: ['PC1 ning kabelida', 'SW1 va SW2 orasidagi kabelda', 'PC1 ning monitorida'], c: 1, w: 'PC1 ning kabeli va IP si ishlayapti, demak muammo undan keyingi joyda.'}}
  ],

  scenes: [
    {
      title: 'Reja asosida qurish',
      hh: SZ.hh, mh: SZ.mh,
      devs: devs({PC1: {hid: 1}, PC2: {hid: 1}, PC3: {hid: 1}, PC4: {hid: 1}, PC5: {hid: 1}, PRN: {hid: 1}}),
      links: links({L1: {hid: 1}, L2: {hid: 1}, L3: {hid: 1}, L4: {hid: 1}, L5: {hid: 1}, L6: {hid: 1}, L7: {hid: 1}}),
      zones: [{id: 'Z', x: .01, y: .03, w: .98, h: .94, n: 'LAN 192.168.1.0/24', c: 'a', hid: 1}],
      steps: [
        {t: 'Avval <b>reja</b>: har qavatda bitta switch. Tarmoq — <code>192.168.1.0/24</code>. Printer — <code>.5</code>, 1-qavat — <code>.11</code> dan, 2-qavat — <code>.21</code> dan.', a: [{add: 'Z'}]},
        {t: 'Switchlarni <b>Cross-Over</b> kabel bilan <code>G0/1</code> portlari orqali ulaymiz.', a: [{add: 'L4'}]},
        {t: '1-qavat kompyuterlari: to‘g‘ri kabel, IP <code>.11</code>–<code>.13</code>.', a: [{add: ['PC1', 'PC2', 'PC3']}, {add: ['L1', 'L2', 'L3']}]},
        {t: '2-qavat: ikkita PC va tarmoq printeri (printerga ham IP beriladi).', a: [{add: ['PC4', 'PC5', 'PRN']}, {add: ['L5', 'L6', 'L7']}]},
        {t: 'Tekshiruv: PC1 printerga hujjat yuboradi, PC3 esa PC5 ga ping qiladi.', a: [{pkt: {p: ['PC1', 'SW1', 'SW2', 'PRN'], l: 'hujjat'}}, {pkt: {p: ['PC3', 'SW1', 'SW2', 'PC5'], back: true, l: 'ping'}}, {say: ['PC3', 'Reply from 192.168.1.22', 'ok']}]}
      ]
    },
    {
      title: 'Uchta xatoni topamiz',
      hh: SZ.hh, mh: SZ.mh,
      devs: devs({PC2: {tag: {ip: '192.168.2.12'}}, PC3: {tag: {ip: 'IP yo‘q'}}}),
      links: links({L4: {hid: 1}}),
      steps: [
        {t: 'O‘qituvchi tarmoqqa <b>uchta xato</b> qo‘ydi. Shikoyat: «1-qavatdan 2-qavatga hech narsa bormayapti, PC2 va PC3 umuman ishlamayapti».', a: []},
        {t: '<b>1-qadam: kabel.</b> SW1 va SW2 orasida kabel yo‘q ekan!', a: [{hi: ['SW1', 'SW2']}, {say: ['SW1', 'G0/1 — bo‘sh', 'err']}]},
        {t: 'Switchlarni Cross-Over kabel bilan ulab, yashil belgilarni kutamiz.', a: [{add: 'L4'}, {say: ['SW1', '1-xato tuzatildi', 'ok']}]},
        {t: '<b>2-qadam: IP.</b> PC2 da <code>ipconfig</code>: <code>192.168.<b>2</b>.12</code> — boshqa tarmoq.', a: [{hi: 'PC2'}, {say: ['PC2', '192.168.2.12 — xato!', 'err']}]},
        {t: 'To‘g‘riladik: <code>192.168.1.12</code>.', a: [{tag: ['PC2', 'ip', '192.168.1.12']}, {say: ['PC2', '2-xato tuzatildi', 'ok']}]},
        {t: 'PC3 da esa <code>ipconfig</code> <code>0.0.0.0</code> ko‘rsatdi: unga IP berilmagan. Jadvaldagi <code>192.168.1.13</code> ni yozamiz.', a: [{hi: 'PC3'}, {tag: ['PC3', 'ip', '192.168.1.13']}, {say: ['PC3', '3-xato tuzatildi', 'ok']}]},
        {t: '<b>3-qadam: ping.</b> PC2 → PC5 va PC3 → printer. Hammasi ishlaydi!', a: [{pkt: {p: ['PC2', 'SW1', 'SW2', 'PC5'], back: true, l: 'ping'}}, {pkt: {p: ['PC3', 'SW1', 'SW2', 'PRN'], back: true, l: 'ping'}}, {say: ['PC3', 'Hammasi ishlayapti', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'PC3: tekshiruv ketma-ketligi', p: 'Nosozlik izlaganda shu tartibda yozing.', dev: 'PC3', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'O‘z sozlamam to‘g‘rimi?', o: O.ipconfig('192.168.1.13')},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'Eng yaqin qo‘shni (o‘sha switchda)', o: O.ping('192.168.1.11', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.22', n: 'Boshqa qavat (ikkinchi switch orqali)', o: O.ping('192.168.1.22', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.5', n: 'Printer', o: O.ping('192.168.1.5', 128)}
    ]},
    {title: 'SW2: nom, saqlash va jadval', dev: 'Switch', end: 'SW2#', lines: [
      {p: 'Switch>', c: 'enable'},
      {p: 'Switch#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
      {p: 'Switch(config)#', c: 'hostname SW2'},
      {p: 'SW2(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
      {p: 'SW2#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'},
      {p: 'SW2#', c: 'show mac address-table', n: '1-qavat qurilmalari G0/1 da ko‘rinadi', o: '          Mac Address Table\n-------------------------------------------\n\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n\n   1    0001.4211.0b13    DYNAMIC     Gig0/1\n   1    0060.2f84.5e05    DYNAMIC     Fa0/24'}
    ]}
  ],

  mhead: ['Belgi', 'Ehtimoliy sabab', 'Tekshirish va tuzatish'],

  mistakes: [
    ['Bir qavat ikkinchisini ko‘rmaydi', 'Switchlar orasidagi kabel noto‘g‘ri yoki ulanmagan', 'Port belgilariga qarang. Switch–Switch: Cross-Over'],
    ['Faqat bitta kompyuter hech kimni ko‘rmaydi', 'Kabeli yo‘q yoki IP boshqa tarmoqdan', 'Port belgisi, keyin <code>ipconfig</code>'],
    ['Printerga hujjat bormaydi', 'Printerga IP berilmagan', 'Printer → Config → FastEthernet0 → IP'],
    ['Ba’zan javob bor, ba’zan yo‘q', 'Ikki qurilmada bir xil IP', 'Manzillar jadvalini tekshiring'],
    ['Ping ishlaydi, lekin o‘qituvchi «saqlanmagan» dedi', 'Switch nomi <code>running-config</code>da qolgan', '<code>copy running-config startup-config</code> va .pkt faylni saqlash']
  ],

  practice: {
    title: 'Ikki qavatli sinf tarmog‘i',
    html: `<p><b>Vaziyat:</b> 1-qavatdagi informatika xonasida 3 ta kompyuter, 2-qavatdagi o‘qituvchilar xonasida 2 ta kompyuter va tarmoq printeri bor. Hammasi bitta LAN da bo‘lishi kerak: <code>192.168.1.0/24</code>.</p>
<h4>Baholash: har bir band 1 ball</h4>
<ul class="check"><li>Topologiya to‘g‘ri, hamma belgilar yashil</li><li>Manzillar jadvali daftarda to‘liq</li><li>Barcha qurilmalarda to‘g‘ri IP</li><li>Switchlarga nom berilgan va saqlangan</li><li>Barcha pinglar ishlaydi</li></ul>`,
    steps: [
      ['Manzillar jadvalini daftarga tuzing (1-qadamga qarang).', '6 ta qurilma, 6 ta har xil manzil'],
      ['Ikkita 2960 switch, 5 ta PC va bitta Printer-PT ni joylashtirib, ulang.', '30 soniyadan keyin barcha belgilar yashil'],
      ['Kompyuterlarga va printerga IP bering.', 'har bir PC da <code>ipconfig</code> jadvaldagi manzilni ko‘rsatadi'],
      ['Switchlarga <code>SW1</code>, <code>SW2</code> nomini bering va saqlang.', '<code>[OK]</code>'],
      ['Har bir kompyuterdan printerga <code>ping 192.168.1.5</code>.', '5 ta kompyuterning hammasida <code>Reply</code>'],
      ['Faylni <code>Familiya_05.pkt</code> nomi bilan saqlang.', 'fayl tayyor'],
      ['O‘rtog‘ingizdan tarmog‘ingizga yashirincha bitta xato qo‘yishni so‘rang va uni toping.', 'xatoni, uning belgisini va yechimini daftarga yozdingiz']
    ],
    sol: {
      html: `<h4>Javob: manzillar jadvali</h4>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Ulanish</th><th>IP / maska</th></tr></thead><tbody>
<tr><td>PRN</td><td>SW2 Fa0/24</td><td>192.168.1.5 / 255.255.255.0</td></tr>
<tr><td>PC1–PC3</td><td>SW1 Fa0/1–3</td><td>192.168.1.11–13 / 255.255.255.0</td></tr>
<tr><td>PC4–PC5</td><td>SW2 Fa0/1–2</td><td>192.168.1.21–22 / 255.255.255.0</td></tr>
<tr><td>SW1 ↔ SW2</td><td>G0/1 ↔ G0/1, Cross-Over</td><td>—</td></tr></tbody></table></div>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh,
        devs: devs({PC1: {tag: {}}, PC2: {tag: {}}, PC3: {tag: {}}, PC4: {tag: {}}, PC5: {tag: {}}, PRN: {tag: {}}}),
        links: links({L4: {hid: 1}}),
        steps: [
          {t: 'Qavatlar yig‘ildi, lekin hali bog‘lanmagan va IP yo‘q.', a: []},
          {t: 'Switchlarni Cross-Over kabel bilan ulaymiz.', a: [{add: 'L4'}]},
          {t: 'Jadval bo‘yicha IP beramiz.', a: [{tag: ['PRN', 'ip', '192.168.1.5']}, {tag: ['PC1', 'ip', '192.168.1.11']}, {tag: ['PC2', 'ip', '192.168.1.12']}, {tag: ['PC3', 'ip', '192.168.1.13']}, {tag: ['PC4', 'ip', '192.168.1.21']}, {tag: ['PC5', 'ip', '192.168.1.22']}]},
          {t: 'Nom berildi va saqlandi.', a: [{tag: ['SW1', '_', 'hostname SW1']}, {tag: ['SW2', '_', 'hostname SW2']}]},
          {t: 'Har bir kompyuterdan printerga ping.', a: [{pkt: {p: ['PC1', 'SW1', 'SW2', 'PRN'], back: true, l: 'ping'}}, {pkt: {p: ['PC4', 'SW2', 'PRN'], back: true, l: 'ping'}}, {say: ['PRN', 'Hammaga javob berdim', 'ok']}]}
        ]
      }
    }
  },

  sum: [
    'Tartib: jadval → kabel → IP → nom → tekshiruv → saqlash.',
    'Nosozlik tartibi: kabel → IP → ping.',
    'Bir vaqtda bitta narsani o‘zgartiring.',
    'Ping qayergacha yetsa, xato undan keyin.'
  ],

  terms: [['Manzillar jadvali', 'qaysi qurilma qaysi portda va qaysi IP bilan turganini ko‘rsatadigan hujjat'], ['Nosozlik izlash (troubleshooting)', 'xatoni tartib bilan topish va tuzatish'], ['Tarmoq printeri', 'o‘z IP manziliga ega printer']],

  quiz: [
    {q: 'Nosozlik izlashni nimadan boshlash kerak?', a: ['Routerni almashtirishdan', 'Kabel va port belgilarini tekshirishdan', 'Barcha IP larni o‘chirishdan', 'Switchni qayta yuklashdan'], c: 1, s: 3, w: 'Eng oddiy va eng ko‘p uchraydigan sabab — kabel.'},
    {q: 'PC1 o‘z qavatini ko‘radi, 2-qavatni esa ko‘rmaydi. Avval nimani tekshirasiz?', a: ['PC1 ning IP manzilini', 'Switchlar orasidagi kabelni', 'Switch nomini', 'MAC jadvalini'], c: 1, s: 3, w: 'Yaqin qo‘shni javob berdi, demak xato keyingi bo‘g‘inda.'},
    {q: 'PC2 da <code>192.168.2.12</code>, qolganlarida <code>192.168.1.x</code>. Nima bo‘ladi?', a: ['Hammasi ishlaydi', 'PC2 boshqalarni ko‘rmaydi', 'Faqat printer ishlamaydi', 'Switch o‘chadi'], c: 1, s: 3, w: 'Uchinchi son farq qiladi: boshqa tarmoq.'},
    {q: 'Tarmoq printeriga IP qayerda beriladi?', a: ['Desktop → Command Prompt', 'Config → FastEthernet0', 'CLI → enable', 'Printer IP olmaydi'], c: 1, s: 2, w: 'Printerda Desktop yorlig‘i yo‘q, sozlama Config da.'},
    {q: 'Manzillar jadvali nima uchun kerak?', a: ['Chiroyli ko‘rinish uchun', 'Xatolarni kamaytirish va nosozlikni tez topish uchun', 'Faqat o‘qituvchi uchun', 'Kabel tanlash uchun'], c: 1, s: 1, w: 'Jadval bo‘lmasa, takroriy manzil osongina paydo bo‘ladi.'},
    {q: '2960 switchda nechta FastEthernet port bor?', a: ['12', '22', '24', '48'], c: 2, s: 2, w: 'Fa0/1 – Fa0/24. Yana ikkita Gigabit port bor, ular odatda switch va router uchun.'},
    {q: 'Bir vaqtda nechta narsani o‘zgartirish tavsiya etiladi?', a: ['Hammasini birdan', 'Bittasini', 'Uchtasini', 'Farqi yo‘q'], c: 1, s: 3, w: 'Shunda qaysi o‘zgarish yordam berganini bilasiz.'},
    {q: 'Qaysi buyruq switch sozlamasini saqlaydi?', a: ['<code>show running-config</code>', '<code>copy running-config startup-config</code>', '<code>hostname</code>', '<code>ipconfig</code>'], c: 1, s: 2, w: 'Saqlanmagan sozlama o‘chib-yonganda yo‘qoladi.'},
    {q: 'Kompyuterning o‘z IP sozlamasini qaysi buyruq ko‘rsatadi?', a: ['<code>ping</code>', '<code>ipconfig</code>', '<code>show mac address-table</code>', '<code>enable</code>'], c: 1, s: 3, w: '<code>ping</code> aloqani, <code>ipconfig</code> sozlamani ko‘rsatadi.'},
    {q: 'SW2 jadvalida 1-qavat kompyuterlari qaysi portda ko‘rinadi?', a: ['Fa0/1', 'Fa0/24', 'Switchlar ulangan port (G0/1)', 'Ko‘rinmaydi'], c: 2, s: 2, w: 'SW2 ular bilan SW1 orqali, ya’ni G0/1 porti orqali gaplashadi.'}
  ],

  homework: {
    title: 'Kompyuter sinfi loyihasi: 16 ta o‘rin',
    html: `<p>Yangi kompyuter sinfi ochilmoqda: 16 ta o‘quvchi kompyuteri, 1 ta o‘qituvchi kompyuteri, 1 ta printer va 1 ta fayl server. Sizda 24 portli 2960 switchlar bor.</p>
<ol><li>Nechta switch kerak? Javobni hisoblab ko‘rsating.</li><li>Tarmoq <code>10.0.5.0/24</code>. Server, printer, o‘qituvchi va o‘quvchilar uchun manzillar oralig‘ini tanlang.</li><li>Manzillar jadvalini to‘liq yozing (kamida dastlabki 5 qatori va oxirgi qatori).</li><li>Packet Tracer’da kamida server, printer, o‘qituvchi va 4 ta o‘quvchi kompyuterini qurib, ping bilan tekshiring.</li></ol>`,
    sol: {
      html: `<h4>Namuna javob</h4><ol><li>Qurilmalar: 16 + 1 + 1 + 1 = <b>19 ta</b>. 24 portli switchga sig‘adi: <b>bitta switch</b> yetadi va 5 ta port zaxirada qoladi.</li><li>Masalan: server <code>10.0.5.2</code>, printer <code>10.0.5.3</code>, o‘qituvchi <code>10.0.5.10</code>, o‘quvchilar <code>10.0.5.11</code> – <code>10.0.5.26</code>.</li><li>Jadval: Server Fa0/1 10.0.5.2 · Printer Fa0/2 10.0.5.3 · O‘qituvchi Fa0/3 10.0.5.10 · PC1 Fa0/4 10.0.5.11 · PC2 Fa0/5 10.0.5.12 … PC16 Fa0/19 10.0.5.26. Maska hamma joyda 255.255.255.0.</li></ol>`,
      scene: {
        hh: 420, mh: 660,
        devs: [
          {id: 'SRV', t: 'server', x: .1, y: .25, n: 'Server', tag: {_: '10.0.5.2'}},
          {id: 'PRN', t: 'printer', x: .1, y: .75, n: 'Printer', tag: {_: '10.0.5.3'}},
          {id: 'SW', t: 'switch', x: .45, y: .5, up: 1, n: 'SW (24 port)'},
          {id: 'T', t: 'pc', x: .85, y: .15, n: 'O‘qituvchi', tag: {_: '10.0.5.10'}},
          {id: 'P1', t: 'pc', x: .85, y: .5, n: 'PC1', tag: {_: '10.0.5.11'}},
          {id: 'P16', t: 'pc', x: .85, y: .85, n: '… PC16', tag: {_: '10.0.5.26'}}
        ],
        links: [
          {id: 'L1', a: ['SRV', ''], b: ['SW', 'Fa0/1']}, {id: 'L2', a: ['PRN', ''], b: ['SW', 'Fa0/2']},
          {id: 'L3', a: ['SW', 'Fa0/3'], b: ['T', '']}, {id: 'L4', a: ['SW', 'Fa0/4'], b: ['P1', '']}, {id: 'L5', a: ['SW', 'Fa0/19'], b: ['P16', '']}
        ],
        steps: [
          {t: '19 ta qurilma bitta 24 portli switchga sig‘adi.', a: [{hi: 'SW'}, {say: ['SW', '19 band, 5 bo‘sh']}]},
          {t: 'O‘quvchi serverdan fayl oladi, o‘qituvchi esa printerga yuboradi.', a: [{pkt: {p: ['P1', 'SW', 'SRV'], back: true, l: 'so‘rov', bl: 'fayl'}}, {pkt: {p: ['T', 'SW', 'PRN'], l: 'hujjat'}}, {say: ['PRN', 'Chop etildi', 'ok']}]}
        ]
      }
    }
  }
};
}
