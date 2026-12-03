// 5-dars: Amaliy mashg‘ulot (1–4-darslar bo‘yicha)
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .07, y: .2, tag: {ip: '192.168.1.11'}},
  {id: 'PC2', t: 'pc', x: .07, y: .5, tag: {ip: '192.168.1.12'}},
  {id: 'PC3', t: 'pc', x: .07, y: .8, tag: {ip: '192.168.1.13'}},
  {id: 'SW1', t: 'switch', x: .33, y: .5, up: 1, n: 'SW1 (1-qavat)'},
  {id: 'SW2', t: 'switch', x: .67, y: .5, up: 1, n: 'SW2 (2-qavat)'},
  {id: 'PRN', t: 'server', x: .93, y: .2, n: 'Printer', tag: {ip: '192.168.1.5'}},
  {id: 'PC4', t: 'pc', x: .93, y: .5, tag: {ip: '192.168.1.21'}},
  {id: 'PC5', t: 'pc', x: .93, y: .8, tag: {ip: '192.168.1.22'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = (o) => [
  {id: 'L1', a: ['PC1', ''], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', ''], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['PC3', ''], b: ['SW1', 'Fa0/3']},
  {id: 'L4', a: ['SW1', 'G0/1'], b: ['SW2', 'G0/1']},
  {id: 'L5', a: ['SW2', 'Fa0/24'], b: ['PRN', '']},
  {id: 'L6', a: ['SW2', 'Fa0/1'], b: ['PC4', '']},
  {id: 'L7', a: ['SW2', 'Fa0/2'], b: ['PC5', '']}
].map(l => Object.assign(l, (o || {})[l.id]));
const SZ = {hh: 460, mh: 720};

COURSE.lessons[5] = {
  lead: 'Bugun yangi mavzu yo‘q: 1–4-darslarda o‘rganganlarimizni bitta katta topshiriqda jamlaymiz. Ikki qavatli sinf tarmog‘ini <b>rejalashtiramiz</b>, <b>quramiz</b> va ataylab qo‘yilgan <b>xatolarni topamiz</b>.',
  goals: [
    'Tarmoq uchun manzillar jadvalini tuzasiz',
    'Switch, kompyuter va printerdan iborat LAN ni mustaqil qurasiz',
    'Nosozlikni tartib bilan izlaysiz: chiroq → IP → ping',
    'Ishingizni saqlab, o‘qituvchiga ko‘rsatishga tayyorlaysiz'
  ],
  analogy: {t: 'O‘xshatish: shifokor tekshiruvi', p: 'Shifokor bemorni ko‘rganda birdaniga murakkab tahlil buyurmaydi: avval harorat, keyin yurak urishi, keyin qon tahlili. Tarmoqchi ham shunday: avval <b>kabel va chiroqlar</b>, keyin <b>IP sozlamalari</b>, keyin <b>ping</b>. Pastdan yuqoriga.'},
  mhead: ['Belgi', 'Ehtimoliy sabab', 'Tekshirish va tuzatish'],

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
      devs: devs({PC2: {tag: {ip: '192.168.2.12'}}}),
      links: links({L4: {a: ['SW1', 'G0/1', 'down'], b: ['SW2', 'G0/1', 'down']}, L3: {hid: 1}}),
      steps: [
        {t: 'O‘qituvchi tarmoqqa <b>uchta xato</b> qo‘ydi. Shikoyat: «1-qavatdan 2-qavatga hech narsa bormayapti, PC2 va PC3 umuman ishlamayapti».', a: []},
        {t: '<b>1-qadam: chiroqlar.</b> SW1–SW2 ulanishi qizil! Kabel <b>to‘g‘ri</b> (straight) ekan.', a: [{hi: ['SW1', 'SW2']}, {say: ['SW1', 'G0/1 — qizil', 'err']}]},
        {t: 'Kabelni Cross-Over bilan almashtirdik: yashil.', a: [{led: ['L4', 'a', 'up']}, {led: ['L4', 'b', 'up']}, {say: ['SW1', 'Tuzatildi', 'ok']}]},
        {t: 'PC3 ning umuman kabeli yo‘q ekan! Uni <code>Fa0/3</code> ga ulaymiz.', a: [{hi: 'PC3'}, {add: 'L3'}]},
        {t: '<b>2-qadam: IP.</b> PC2 da <code>ipconfig</code>: <code>192.168.<b>2</b>.12</code> — boshqa tarmoq.', a: [{hi: 'PC2'}, {say: ['PC2', '192.168.2.12 — xato!', 'err']}]},
        {t: 'To‘g‘riladik: <code>192.168.1.12</code>.', a: [{tag: ['PC2', 'ip', '192.168.1.12']}, {say: ['PC2', 'Tuzatildi', 'ok']}]},
        {t: '<b>3-qadam: ping.</b> PC2 → PC5 va PC3 → printer. Hammasi ishlaydi!', a: [{pkt: {p: ['PC2', 'SW1', 'SW2', 'PC5'], back: true, l: 'ping'}}, {pkt: {p: ['PC3', 'SW1', 'SW2', 'PRN'], back: true, l: 'ping'}}, {say: ['PC3', 'Hammasi ishlayapti', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Takrorlash: qurilmalar</h3>
<ul><li><b>Switch</b> — bitta LAN ichini bog‘laydi, MAC jadvali bilan ishlaydi, sozlamasiz ham ishlaydi.</li><li><b>Router</b> — turli tarmoqlarni bog‘laydi (6-darsdan boshlab).</li><li><b>PC, printer, server</b> — har biriga alohida IP manzil kerak.</li></ul>
</section>
<section><h3>Takrorlash: kabellar</h3>
<div class="tbl"><table><tbody>
<tr><td>Har xil qurilmalar (PC–Switch, Switch–Router)</td><td><b>Straight-Through</b></td></tr>
<tr><td>Bir xil qurilmalar (PC–PC, Switch–Switch, PC–Router)</td><td><b>Cross-Over</b></td></tr>
<tr><td>Kompyuterdan qurilmani sozlash</td><td><b>Console</b></td></tr></tbody></table></div>
</section>
<section><h3>Takrorlash: IP qoidalari</h3>
<ul><li>4 ta son, har biri 0–255.</li><li>/24 da bir tarmoqdagi qurilmalarning <b>dastlabki uch soni bir xil</b>.</li><li><code>.0</code> va <code>.255</code> qurilmalarga berilmaydi.</li><li>Bir tarmoqda ikki qurilmaga bir xil IP berilmaydi.</li></ul>
</section>
<section><h3>Takrorlash: switch CLI</h3>
<p><code>enable</code> → <code>configure terminal</code> → <code>hostname SW1</code> → <code>end</code> → <code>copy running-config startup-config</code>. Ko‘rish: <code>show mac address-table</code>.</p>
</section>
<section class="wide"><h3>Manzillar jadvali — tarmoqning hujjati</h3>
<p>Haqiqiy tarmoqchi qurishdan <b>oldin</b> jadval tuzadi. Jadval xatolarni kamaytiradi va keyin nosozlik izlashni osonlashtiradi.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Port</th><th>IP</th><th>Maska</th><th>Izoh</th></tr></thead><tbody>
<tr><td>PRN</td><td>SW2 Fa0/24</td><td>192.168.1.5</td><td>255.255.255.0</td><td>Tarmoq printeri</td></tr>
<tr><td>PC1</td><td>SW1 Fa0/1</td><td>192.168.1.11</td><td>255.255.255.0</td><td>1-qavat</td></tr>
<tr><td>PC4</td><td>SW2 Fa0/1</td><td>192.168.1.21</td><td>255.255.255.0</td><td>2-qavat</td></tr></tbody></table></div>
<p>Qulay odat: qurilma turiga qarab manzillar oralig‘ini ajrating (printer va serverlar <code>.2</code>–<code>.9</code>, 1-qavat <code>.11</code>–<code>.19</code>, 2-qavat <code>.21</code>–<code>.29</code>).</p>
</section>
<section class="wide"><h3>Nosozlik izlash tartibi: pastdan yuqoriga</h3>
<ol><li><b>Fizik qatlam:</b> kabel ulanganmi? Kabel turi to‘g‘rimi? Chiroqlar yashilmi?</li><li><b>Sozlama:</b> <code>ipconfig</code> — IP va maska to‘g‘rimi? Boshqalar bilan bir tarmoqdami? Takrorlanmayaptimi?</li><li><b>Aloqa:</b> eng yaqin qo‘shniga, keyin uzoqroqqa ping.</li><li>Har bir topilgan xatodan keyin <b>qayta tekshiring</b>: bitta belgining ortida bir nechta xato bo‘lishi mumkin.</li></ol>
<p class="key">Bir vaqtda faqat bitta narsani o‘zgartiring. Aks holda qaysi o‘zgarish yordam berganini bilmaysiz.</p>
</section>
<section><h3>Baholash mezonlari</h3>
<div class="tbl"><table><tbody>
<tr><td>Topologiya to‘g‘ri, kabellar to‘g‘ri tanlangan</td><td>1 ball</td></tr>
<tr><td>Manzillar jadvali to‘liq</td><td>1 ball</td></tr>
<tr><td>Barcha qurilmalarga to‘g‘ri IP berilgan</td><td>1 ball</td></tr>
<tr><td>Switchlarga nom berilgan va saqlangan</td><td>1 ball</td></tr>
<tr><td>Barcha ping’lar ishlaydi, xatolar tushuntirilgan</td><td>1 ball</td></tr></tbody></table></div>
</section>`,

  cli: [
    {title: '1. PC3: tekshiruv ketma-ketligi', p: 'Nosozlik izlaganda shu tartibda yozing.', dev: 'PC3', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'O‘z sozlamam to‘g‘rimi?', o: O.ipconfig('192.168.1.13')},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'Eng yaqin qo‘shni (o‘sha switchda)', o: O.ping('192.168.1.11', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.22', n: 'Boshqa qavat (ikkinchi switch orqali)', o: O.ping('192.168.1.22', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.5', n: 'Printer', o: O.ping('192.168.1.5', 128)}
    ]},
    {title: '2. SW2: nom va jadval', dev: 'Switch', end: 'SW2#', lines: [
      {p: 'Switch>', c: 'enable'},
      {p: 'Switch#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
      {p: 'Switch(config)#', c: 'hostname SW2'},
      {p: 'SW2(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
      {p: 'SW2#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'},
      {p: 'SW2#', c: 'show mac address-table', n: '1-qavat qurilmalari G0/1 da ko‘rinadi', o: '          Mac Address Table\n-------------------------------------------\n\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n\n   1    0001.4211.0b13    DYNAMIC     Gig0/1\n   1    0060.2f84.5e05    DYNAMIC     Fa0/24'}
    ]}
  ],

  mistakes: [
    ['Bir qavat ikkinchisini ko‘rmaydi', 'Switchlar orasidagi kabel noto‘g‘ri yoki ulanmagan', 'Chiroqqa qarang. Switch–Switch: Cross-Over'],
    ['Faqat bitta kompyuter hech kimni ko‘rmaydi', 'Kabeli yo‘q yoki IP boshqa tarmoqdan', 'Chiroq, keyin <code>ipconfig</code>'],
    ['Printerga hujjat bormaydi', 'Printerga IP berilmagan', 'Printer → Config → FastEthernet0 → IP'],
    ['Ba’zan javob bor, ba’zan yo‘q', 'Ikki qurilmada bir xil IP', 'Manzillar jadvalini tekshiring'],
    ['Ping ishlaydi, lekin o‘qituvchi «saqlanmagan» dedi', 'Switch nomi <code>running-config</code>da qolgan', '<code>copy running-config startup-config</code> va .pkt faylni saqlash']
  ],

  practice: {
    title: 'Ikki qavatli sinf tarmog‘i',
    html: `<p><b>Vaziyat:</b> 1-qavatdagi informatika xonasida 3 ta kompyuter, 2-qavatdagi o‘qituvchilar xonasida 2 ta kompyuter va tarmoq printeri bor. Hammasi bitta LAN da bo‘lishi kerak.</p>
<ol><li>Daftarga manzillar jadvalini tuzing (tarmoq <code>192.168.1.0/24</code>, printer <code>.5</code>, 1-qavat <code>.11</code> dan, 2-qavat <code>.21</code> dan).</li><li>Packet Tracer’da topologiyani quring (2 ta 2960 switch, 5 ta PC, 1 ta Printer-PT).</li><li>Barcha qurilmalarga IP bering. Printer: <b>Config</b> → <b>FastEthernet0</b>.</li><li>Switchlarga <code>SW1</code>, <code>SW2</code> nomini bering va saqlang.</li><li>Har bir kompyuterdan printerga ping yuboring.</li><li>Faylni <code>Familiya_05.pkt</code> nomi bilan saqlang.</li></ol>
<h4>Qo‘shimcha (tez tugatganlar uchun)</h4><p>Partangizdagi o‘rtoqqa faylingizni bering: u sizning tarmog‘ingizga bitta xato qo‘ysin, siz esa uni toping.</p>`,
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
          {id: 'PRN', t: 'server', x: .1, y: .75, n: 'Printer', tag: {_: '10.0.5.3'}},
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
  },

  quiz: [
    {q: 'Nosozlik izlashni nimadan boshlash kerak?', a: ['Routerni almashtirishdan', 'Kabel va chiroqlarni tekshirishdan', 'Barcha IP larni o‘chirishdan', 'Switchni qayta yuklashdan'], c: 1},
    {q: 'Switch–Switch ulanishi qizil. Eng ehtimoliy sabab?', a: ['IP xato', 'Straight kabel ishlatilgan', 'Switchda nom yo‘q', 'MAC jadval bo‘sh'], c: 1},
    {q: 'PC2 da <code>192.168.2.12</code>, qolganlarida <code>192.168.1.x</code>. Nima bo‘ladi?', a: ['Hammasi ishlaydi', 'PC2 boshqalarni ko‘rmaydi', 'Faqat printer ishlamaydi', 'Switch o‘chadi'], c: 1},
    {q: 'Tarmoq printeriga IP qayerda beriladi?', a: ['Desktop → Command Prompt', 'Config → FastEthernet0', 'CLI → enable', 'Printer IP olmaydi'], c: 1},
    {q: 'Manzillar jadvali nima uchun kerak?', a: ['Chiroyli ko‘rinish uchun', 'Xatolarni kamaytirish va nosozlikni tez topish uchun', 'Faqat o‘qituvchi uchun', 'Kabel tanlash uchun'], c: 1},
    {q: '24 portli switchga eng ko‘pi bilan nechta kompyuter ulash mumkin (boshqa switchsiz)?', a: ['12', '22', '24', '48'], c: 2, w: 'Fa0/1–Fa0/24 portlari; yana 2 ta G port boshqa switchlar uchun.'},
    {q: 'Bir vaqtda nechta narsani o‘zgartirish tavsiya etiladi?', a: ['Hammasini birdan', 'Bittasini', 'Uchtasini', 'Farqi yo‘q'], c: 1},
    {q: 'Qaysi buyruq switch sozlamasini saqlaydi?', a: ['<code>show running-config</code>', '<code>copy running-config startup-config</code>', '<code>hostname</code>', '<code>ipconfig</code>'], c: 1},
    {q: 'Kompyuterning o‘z IP sozlamasini qaysi buyruq ko‘rsatadi?', a: ['<code>ping</code>', '<code>ipconfig</code>', '<code>show mac address-table</code>', '<code>enable</code>'], c: 1},
    {q: 'SW2 jadvalida 1-qavat kompyuterlari qaysi portda ko‘rinadi?', a: ['Fa0/1', 'Fa0/24', 'Switchlar ulangan port (G0/1)', 'Ko‘rinmaydi'], c: 2}
  ]
};
}
