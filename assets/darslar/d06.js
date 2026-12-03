// 6-dars: Router bilan tanishuv
{
const O = COURSE.out;

const DOWN = O.brief([
  ['GigabitEthernet0/0', 'unassigned', 'unset', 'administratively down', 'down'],
  ['GigabitEthernet0/1', 'unassigned', 'unset', 'administratively down', 'down'],
  ['GigabitEthernet0/2', 'unassigned', 'unset', 'administratively down', 'down'],
  ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']]);
const VER = 'Cisco IOS Software, C2900 Software (C2900-UNIVERSALK9-M), Version 15.1(4)M4, RELEASE SOFTWARE (fc2)\nTechnical Support: http://www.cisco.com/techsupport\nCopyright (c) 1986-2012 by Cisco Systems, Inc.\n\nROM: System Bootstrap, Version 15.1(4)M4, RELEASE SOFTWARE (fc1)\n\nRouter uptime is 3 minutes\nSystem image file is "flash0:c2900-universalk9-mz.SPA.151-1.M4.bin"\n\nCisco CISCO2911/K9 (revision 1.0) with 491520K/32768K bytes of memory.\n3 Gigabit Ethernet interfaces\n255K bytes of non-volatile configuration memory.\n249856K bytes of ATA System CompactFlash 0 (Read/Write)\n\nConfiguration register is 0x2102';

COURSE.lessons[6] = {
  lead: 'Switch bitta tarmoq ichini bog‘laydi. Turli tarmoqlarni esa <b>router</b> bog‘laydi: u maktab tarmog‘ini Internetga, bir binoni boshqasiga ulaydi. Bugun router qanday tuzilganini, unga qanday ulanishni va uning CLI rejimlarini o‘rganamiz.',

  need: [[3, 'ikki kompyuter bitta tarmoqdami?'], [4, 'CLI rejimlari']],

  goals: [
    'Router va switch farqini aniq tushuntirasiz',
    'Console kabel orqali routerga ulanasiz',
    'To‘rtta CLI rejimi bo‘ylab adashmasdan yurasiz',
    'Routerga nom berasiz, interfeyslar holatini ko‘rasiz va sozlamani saqlaysiz'
  ],

  result: 'console orqali ulangan, nomi <code>MAKTAB-R1</code> bo‘lgan va o‘chib-yonganda ham nomini eslab qoladigan router.',

  analogy: {t: 'O‘xshatish: mahalla va shahar', p: 'Switch — mahalla ichidagi ko‘cha: u faqat o‘z mahallasidagi uylarni biladi. <b>Router</b> — mahallalarni bog‘laydigan katta chorraha va undagi yo‘l ko‘rsatkichlari: u «192.168.2-mahallaga shu yo‘ldan» deb paketni to‘g‘ri yo‘naltiradi. Har bir mahallaning chorrahaga chiqadigan alohida darvozasi bor — bu routerning <b>interfeysi</b>.'},

  steps: [
    {t: 'Router nima uchun kerak?', sc: 0,
      h: `<p>3-darsda ko‘rdik: har xil tarmoqdagi kompyuterlar bitta switchda tursa ham gaplasha olmaydi. <b>Router</b> aynan shu muammoni hal qiladi: u tarmoqlarni bog‘laydi va paketga yo‘l tanlaydi.</p>
<div class="tbl"><table><thead><tr><th></th><th>Switch</th><th>Router</th></tr></thead><tbody>
<tr><td>Nimani bog‘laydi</td><td>bitta tarmoq ichini</td><td>har xil tarmoqlarni</td></tr>
<tr><td>Qaysi manzilga qaraydi</td><td>MAC</td><td>IP</td></tr>
<tr><td>Portlari</td><td>ko‘p, yoqilgan</td><td>kam, <b>o‘chiq</b></td></tr>
<tr><td>Sozlash</td><td>shart emas</td><td><b>shart</b></td></tr></tbody></table></div>`,
      k: 'Tarmoq qismi bir xil — switch. Tarmoq qismi har xil — router.',
      q: {q: '<code>192.168.1.10/24</code> va <code>192.168.2.10/24</code> gaplashishi kerak. Nima yetishmaydi?', a: ['Yana bitta switch', 'Router', 'Uzunroq kabel'], c: 1, w: 'Ular har xil tarmoqda.'}},
    {t: 'Yangi router: portlari o‘chiq', sc: 1,
      h: `<p>Kursda <b>2911</b> router bilan ishlaymiz: <b>Network Devices → Routers → 2911</b>. Routerning tarmoq porti <b>interfeys</b> deyiladi. 2911 da uchta: <code>G0/0</code>, <code>G0/1</code>, <code>G0/2</code>.</p>
<p>Switch qutidan chiqqan zahoti ishlaydi, router esa yo‘q. Uning hamma interfeyslari o‘chiq va IP manzilsiz keladi.</p>`,
      k: 'Yangi router ulangan kabelda ikkala uch qizil ▼ bo‘ladi. Bu nosozlik emas, uni hali yoqmaganmiz.',
      q: {q: 'Yangi routerni switchga uladingiz, ikkala uch qizil. Eng ehtimoliy sabab?', a: ['Kabel buzuq', 'Router interfeysi hali yoqilmagan', 'Switch buzuq'], c: 1, w: 'Interfeysni 8-darsda <code>no shutdown</code> bilan yoqamiz.'}},
    {t: 'Console orqali ulanamiz', sc: 2, cli: 0,
      h: `<p>Yangi routerning IP manzili yo‘q, shuning uchun unga tarmoq orqali kirib bo‘lmaydi. Birinchi sozlash <b>Console</b> kabel orqali qilinadi:</p>
<ol><li><b>Connections → Console</b> (och ko‘k kabel).</li><li>PC da <code>RS 232</code>, routerda <code>Console</code> portini tanlang.</li><li>PC → <b>Desktop → Terminal → OK</b>, keyin Enter.</li><li>Dastlabki sozlash savoliga <code>no</code> deb javob bering.</li></ol>
<p>Packet Tracer’da tezroq yo‘l ham bor: routerni bosib, <b>CLI</b> yorlig‘ini ochish. Haqiqiy routerda bunday yorliq yo‘q.</p>`,
      k: 'Console kabel ma’lumot uzatish uchun emas, faqat <b>sozlash</b> uchun.',
      q: {q: 'Nega yangi routerga tarmoq kabeli orqali kirib bo‘lmaydi?', a: ['Uning IP manzili yo‘q va portlari o‘chiq', 'Kabel sekin', 'Router faqat telefon bilan sozlanadi'], c: 0, w: 'Shuning uchun birinchi sozlash console orqali bo‘ladi.'}},
    {t: 'To‘rtta rejim va interfeyslar ro‘yxati', cli: 1,
      h: `<p>Switchdagi uchta rejim routerda ham bor. Ularga to‘rtinchisi qo‘shiladi: <b>interfeys rejimi</b>.</p>
<div class="tbl"><table><thead><tr><th>Belgi</th><th>Rejim</th><th>Kirish</th><th>Bu yerda nima qilinadi</th></tr></thead><tbody>
<tr><td><code>Router&gt;</code></td><td>Foydalanuvchi</td><td>boshlanishida</td><td>oddiy ko‘rish</td></tr>
<tr><td><code>Router#</code></td><td>Imtiyozli</td><td><code>enable</code></td><td><code>show</code>, saqlash</td></tr>
<tr><td><code>Router(config)#</code></td><td>Global sozlash</td><td><code>configure terminal</code></td><td>nom, marshrutlar</td></tr>
<tr><td><code>Router(config-if)#</code></td><td>Interfeys</td><td><code>interface g0/0</code></td><td>bitta portning IP si va holati</td></tr></tbody></table></div>
<p><code>exit</code> — bir pog‘ona orqaga. <code>end</code> — to‘g‘ri <code>#</code> ga. Yordamchilar: <code>?</code> buyruqlar ro‘yxatini ko‘rsatadi, <b>Tab</b> so‘zni to‘ldiradi, ↑ oldingi buyruqni qaytaradi.</p>`,
      k: 'Buyruq ishlamasa, avval belgiga qarang: to‘g‘ri rejimdamisiz?',
      q: {q: 'Siz <code>R1(config-if)#</code> dasiz va <code>show ip interface brief</code> yozmoqchisiz. Avval nima qilasiz?', a: ['<code>end</code>', '<code>enable</code>', '<code>hostname</code>'], c: 0, w: '<code>show</code> buyruqlari <code>#</code> rejimida ishlaydi.'}},
    {t: 'Router nimani qayerda saqlaydi?',
      h: `<div class="tbl"><table><thead><tr><th>Xotira</th><th>Nima saqlanadi</th><th>Router o‘chsa</th></tr></thead><tbody>
<tr><td><b>RAM</b></td><td><code>running-config</code>: hozirgi sozlama</td><td>yo‘qoladi</td></tr>
<tr><td><b>NVRAM</b></td><td><code>startup-config</code>: saqlangan sozlama</td><td>qoladi</td></tr>
<tr><td><b>Flash</b></td><td>operatsion tizim: <b>Cisco IOS</b></td><td>qoladi</td></tr></tbody></table></div>
<p>Siz yozgan har bir buyruq darhol RAM ga tushadi va ishlay boshlaydi. NVRAM ga esa o‘zi o‘tmaydi.</p>`,
      k: '<code>copy running-config startup-config</code> = RAM dan NVRAM ga nusxa.',
      q: {q: 'Routerga nom berdingiz, lekin saqlamadingiz. Chiroq o‘chib yondi. Nom qanday?', a: ['Siz bergan nom', '<code>Router</code>: eski holat'], c: 1, w: 'running-config RAM da edi va yo‘qoldi.'}}
  ],

  scenes: [
    {
      title: 'Ikki tarmoqni faqat router bog‘lay oladi',
      hh: 440, mh: 700,
      devs: [
        {id: 'PC1', t: 'pc', x: .08, y: .5, tag: {ip: '192.168.1.10'}},
        {id: 'SW1', t: 'switch', x: .28, y: .5},
        {id: 'R1', t: 'router', x: .5, y: .5, hid: 1},
        {id: 'SW2', t: 'switch', x: .72, y: .5},
        {id: 'PC2', t: 'pc', x: .92, y: .5, tag: {ip: '192.168.2.10'}}
      ],
      links: [
        {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
        {id: 'L2', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0'], hid: 1},
        {id: 'L3', a: ['R1', 'G0/1'], b: ['SW2', 'G0/1'], hid: 1},
        {id: 'L4', a: ['SW2', 'Fa0/1'], b: ['PC2', 'Fa0']},
        {id: 'LX', k: 'x', a: ['SW1', 'G0/2'], b: ['SW2', 'G0/2'], hid: 1}
      ],
      zones: [
        {id: 'Z1', x: .01, y: .05, w: .38, h: .9, n: 'Tarmoq 192.168.1.0', c: 'a'},
        {id: 'Z2', x: .61, y: .05, w: .38, h: .9, n: 'Tarmoq 192.168.2.0', c: 'b'}
      ],
      steps: [
        {t: 'Ikki xil tarmoq: chapda 192.168.1.0, o‘ngda 192.168.2.0.', a: []},
        {t: 'Switchlarni to‘g‘ridan-to‘g‘ri ulasak-chi? PC1 PC2 ni baribir ko‘rmaydi: IP lar turli tarmoqda, switch esa tarmoqlarni «tanimaydi».', a: [{add: 'LX'}, {pkt: {p: ['PC1'], l: '?'}}, {say: ['PC1', 'Request timed out.', 'err']}]},
        {t: 'Kabelni olib tashlab, o‘rtaga <b>router</b> qo‘yamiz. Uning har bir porti alohida tarmoqqa qaraydi.', a: [{del: 'LX'}, {add: 'R1'}, {add: ['L2', 'L3']}]},
        {t: 'Router sozlangach (8-dars), PC1 → PC2 ping router orqali o‘tadi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.2.10', 'ok']}]}
      ]
    },
    {
      title: 'Yangi router: portlar o‘chiq',
      hh: 380, mh: 620,
      devs: [
        {id: 'SW1', t: 'switch', x: .15, y: .5},
        {id: 'R1', t: 'router', x: .5, y: .5, n: 'Router (2911)'},
        {id: 'SW2', t: 'switch', x: .85, y: .5}
      ],
      links: [
        {id: 'L1', a: ['SW1', 'G0/1', 'down'], b: ['R1', 'G0/0', 'down'], hid: 1},
        {id: 'L2', a: ['R1', 'G0/1', 'down'], b: ['SW2', 'G0/1', 'down'], hid: 1}
      ],
      steps: [
        {t: '<b>Network Devices → Routers → 2911</b>. Unda uchta port bor: <code>G0/0</code>, <code>G0/1</code>, <code>G0/2</code>.', a: [{hi: 'R1'}]},
        {t: 'Switchlarni to‘g‘ri kabel bilan routerga ulaymiz.', a: [{add: ['L1', 'L2']}]},
        {t: 'Kabelning ikkala uchi <b>qizil</b>: router interfeyslari zavoddan <b>o‘chirilgan</b> holda keladi (<code>administratively down</code>). Signal yo‘q, shuning uchun switch tomoni ham qizil.', a: [{say: ['R1', 'administratively down', 'err']}]},
        {t: 'Switchni sozlash shart emas edi. Routerni esa albatta <b>sozlash</b> kerak: IP berish va interfeysni yoqish. Buni 8-darsda qilamiz.', a: [{hi: 'R1'}, {say: ['R1', 'Meni sozlang!']}]}
      ]
    },
    {
      title: 'Console orqali ulanish va CLI rejimlari',
      hh: 340, mh: 520,
      devs: [
        {id: 'PC', t: 'pc', x: .15, y: .5, n: 'Admin PC'},
        {id: 'R1', t: 'router', x: .7, y: .5, n: 'Router'}
      ],
      links: [{id: 'LC', k: 'con', a: ['PC', 'RS 232', 'con'], b: ['R1', 'Console', 'con'], hid: 1}],
      steps: [
        {t: '<b>Console</b> (och ko‘k) kabel: PC dagi <code>RS 232</code> portdan routerning <code>Console</code> portiga.', a: [{add: 'LC'}]},
        {t: 'PC → <b>Desktop</b> → <b>Terminal</b> → OK. Router savol beradi: dastlabki sozlash dialogi kerakmi? Javob: <code>no</code>.', a: [{hi: 'R1'}, {say: ['R1', '[yes/no]: no']}]},
        {t: 'Foydalanuvchi rejimi: <code>Router&gt;</code>. Faqat oddiy ko‘rish.', a: [{say: ['R1', 'Router>']}]},
        {t: '<code>enable</code> → imtiyozli rejim: <code>Router#</code>.', a: [{say: ['R1', 'Router#']}]},
        {t: '<code>configure terminal</code> → global sozlash: <code>Router(config)#</code>. <code>hostname R1</code>.', a: [{say: ['R1', 'R1(config)#']}, {tag: ['R1', '_', 'hostname R1']}]},
        {t: '<code>interface g0/0</code> → interfeys rejimi: <code>R1(config-if)#</code>. Bu yerda port sozlanadi.', a: [{say: ['R1', 'R1(config-if)#', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'Birinchi yoqish va show version', p: 'Routerni bosing → <b>CLI</b> (yoki Console + Terminal).', dev: 'Router', end: 'Router#', lines: [
      {p: 'Would you like to enter the initial configuration dialog? [yes/no]: ', c: 'no', alt: ['n'], n: 'Dastlabki dialogdan voz kechish', o: '\nPress RETURN to get started!'},
      {p: 'Router>', c: 'enable', n: 'Imtiyozli rejim'},
      {p: 'Router#', c: 'show version', n: 'Model va IOS versiyasi', o: VER}
    ]},
    {title: 'Nom berish va interfeyslarni ko‘rish', dev: 'Router', end: 'R1#', lines: [
      {p: 'Router>', c: 'enable'},
      {p: 'Router#', c: 'show ip interface brief', n: 'Hamma port administratively down', o: DOWN},
      {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
      {p: 'Router(config)#', c: 'hostname R1', n: 'Nom berish'},
      {p: 'R1(config)#', c: 'interface GigabitEthernet0/0', n: 'Interfeys rejimiga kirish (hozircha hech narsa o‘zgartirmaymiz)'},
      {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
      {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], n: 'Saqlash', o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
    ]}
  ],

  mistakes: [
    ['Router ulanganda ikkala belgi qizil', 'Router portlari zavoddan o‘chiq', 'Bu normal. 8-darsda <code>no shutdown</code> bilan yoqamiz'],
    ['Terminal oynasida hech narsa yo‘q', 'Console kabel ulanmagan yoki Enter bosilmagan', 'Console: PC RS 232 → Router Console. Enter bosing'],
    ['<code>% Invalid input detected</code>', 'Buyruq boshqa rejim uchun: masalan <code>hostname</code> <code>Router#</code> da', 'Avval <code>configure terminal</code>'],
    ['<code>show</code> buyruqlari ishlamaydi', '<code>Router(config)#</code> rejimidasiz', '<code>end</code> bilan chiqing yoki oldiga <code>do</code> qo‘shing: <code>do show ip interface brief</code>'],
    ['Router dialog savollariga «yes» deb javob berildi', 'Dastlabki sozlash ustasi ochildi', '<b>Ctrl+C</b> bilan chiqing'],
    ['Nom o‘chib-yonganda yo‘qoldi', 'Saqlanmagan', '<code>copy running-config startup-config</code>']
  ],

  practice: {
    title: 'Routerni «tanishtirish»',
    html: `<p><b>Vazifa:</b> yangi 2911 routerga console orqali ulaning, u haqida ma’lumot to‘plang, nom bering va sozlama saqlanganini isbotlang.</p>`,
    steps: [
      ['2911 router va bitta PC qo‘ying. PC <code>RS 232</code> – Router <code>Console</code>: Console kabel.', 'kabel uchlarida qora nuqta'],
      ['PC → Desktop → Terminal → OK → Enter. Savolga <code>no</code>.', '<code>Router&gt;</code>'],
      ['<code>enable</code>, keyin <code>show version</code>. Model va IOS versiyasini daftarga yozing.', '<code>CISCO2911/K9</code> yozuvi topildi'],
      ['<code>show ip interface brief</code>.', 'uchta GigabitEthernet, hammasi <code>administratively down</code>'],
      ['<code>configure terminal</code>, <code>hostname MAKTAB-R1</code>.', 'belgi <code>MAKTAB-R1(config)#</code>'],
      ['<code>end</code>, <code>copy running-config startup-config</code>, Enter.', '<code>[OK]</code>'],
      ['Router → Physical → quvvat tugmasini o‘chirib-yoqing va Terminalga qayting.', '<code>MAKTAB-R1&gt;</code>: nom saqlangan']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>Model: <b>CISCO2911/K9</b>, IOS: <b>Version 15.1(4)M4</b>.</li><li>Uchta Gigabit interfeys (G0/0, G0/1, G0/2), hammasi <b>administratively down</b>.</li><li>Agar <code>copy running-config startup-config</code> bajarilgan bo‘lsa, nom o‘chib-yonganda saqlanib qoladi. Bajarilmagan bo‘lsa, router yana <code>Router</code> deb chiqadi.</li></ul>`,
      scene: {
        hh: 340, mh: 520,
        devs: [
          {id: 'PC', t: 'pc', x: .15, y: .5, n: 'PC0'},
          {id: 'R1', t: 'router', x: .7, y: .5, n: 'Router'}
        ],
        links: [{id: 'LC', k: 'con', a: ['PC', 'RS 232', 'con'], b: ['R1', 'Console', 'con'], hid: 1}],
        steps: [
          {t: 'Console kabel bilan ulaymiz va Terminalni ochamiz.', a: [{add: 'LC'}]},
          {t: 'Dialogga <code>no</code>, keyin <code>enable</code>.', a: [{say: ['R1', 'Router#']}]},
          {t: '<code>show version</code>: CISCO2911/K9, IOS 15.1.', a: [{say: ['R1', 'CISCO2911/K9 · 15.1(4)M4']}]},
          {t: 'Nom: <code>hostname MAKTAB-R1</code> va saqlash.', a: [{tag: ['R1', '_', 'MAKTAB-R1']}, {say: ['R1', '[OK]', 'ok']}]},
          {t: 'O‘chirib-yoqdik: startup-config yuklandi, nom joyida.', a: [{hi: 'R1'}, {say: ['R1', 'MAKTAB-R1>', 'ok']}]}
        ]
      },
      cli: [
        {title: 'Router: to‘liq yechim', dev: 'Router', end: 'MAKTAB-R1#', lines: [
          {p: 'Would you like to enter the initial configuration dialog? [yes/no]: ', c: 'no', alt: ['n'], o: '\nPress RETURN to get started!'},
          {p: 'Router>', c: 'enable'},
          {p: 'Router#', c: 'show version', o: VER},
          {p: 'Router#', c: 'show ip interface brief', o: DOWN},
          {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'Router(config)#', c: 'hostname MAKTAB-R1'},
          {p: 'MAKTAB-R1(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'MAKTAB-R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
        ]}
      ]
    }
  },

  sum: [
    'Router har xil tarmoqlarni bog‘laydi va IP manzilga qaraydi.',
    'Yangi router interfeyslari o‘chiq keladi.',
    'Birinchi ulanish — Console kabel va Terminal.',
    '<code>&gt;</code> → <code>#</code> → <code>(config)#</code> → <code>(config-if)#</code>.'
  ],

  terms: [['Interfeys', 'routerning tarmoqqa ulanadigan porti'], ['IOS', 'Cisco qurilmalarining operatsion tizimi'], ['RAM va NVRAM', 'vaqtinchalik va doimiy xotira'], ['administratively down', 'port buyruq bilan o‘chirilgan']],

  quiz: [
    {q: 'Router asosiy vazifasi nima?', a: ['Bitta tarmoq ichidagi kompyuterlarni ulash', 'Turli tarmoqlarni bog‘lash va paketga yo‘l tanlash', 'Faylni saqlash', 'Kabelni kuchaytirish'], c: 1, s: 1, w: 'Bitta tarmoq ichini switch bog‘laydi.'},
    {q: 'Router qaror qabul qilishda qaysi manzildan foydalanadi?', a: ['MAC', 'IP', 'Port raqami', 'Kompyuter nomi'], c: 1, s: 1, w: 'Switch MAC ga, router IP ga qaraydi.'},
    {q: 'Yangi routerning portlari qanday holatda keladi?', a: ['Yoqiq', 'O‘chiq (administratively down)', 'Avtomatik sozlangan', 'Portlari yo‘q'], c: 1, s: 2, w: 'Ular qo‘lda yoqiladi.'},
    {q: 'Routerni birinchi marta sozlash uchun qaysi kabel kerak?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Fiber'], c: 2, s: 3, w: 'Och ko‘k kabel: PC RS 232 – Router Console.'},
    {q: '<code>Router#</code> belgisi qaysi rejim?', a: ['Foydalanuvchi', 'Imtiyozli', 'Global sozlash', 'Interfeys'], c: 1, s: 4, w: '<code>&gt;</code> dan keyin <code>enable</code> yozilsa, <code>#</code> chiqadi.'},
    {q: 'Interfeys rejimiga qaysi buyruq bilan o‘tiladi?', a: ['<code>enable</code>', '<code>configure terminal</code>', '<code>interface g0/0</code>', '<code>hostname</code>'], c: 2, s: 4, w: 'Avval <code>(config)#</code> rejimida bo‘lish kerak.'},
    {q: '<code>startup-config</code> qayerda saqlanadi?', a: ['RAM', 'NVRAM', 'Flash', 'CPU'], c: 1, s: 5, w: 'RAM da running-config turadi.'},
    {q: 'Router operatsion tizimi (IOS) qayerda saqlanadi?', a: ['RAM', 'NVRAM', 'Flash', 'Console'], c: 2, s: 5, w: 'Router yonganda IOS Flash dan yuklanadi.'},
    {q: 'Dastlabki sozlash dialogiga qanday javob beriladi?', a: ['yes', 'no', 'enable', 'exit'], c: 1, s: 3, w: 'Sozlashni o‘zimiz qilamiz.'},
    {q: 'Qaysi buyruq routerning model va IOS versiyasini ko‘rsatadi?', a: ['<code>show version</code>', '<code>show ip route</code>', '<code>show mac address-table</code>', '<code>ipconfig</code>'], c: 0, s: 4, w: '<code>show version</code> imtiyozli rejimda ham, foydalanuvchi rejimida ham ishlaydi.'}
  ],

  homework: {
    title: 'CLI rejimlari xaritasi',
    html: `<ol><li>Daftaringizga CLI rejimlari «zinapoyasi»ni chizing: har bir pog‘onada belgi va u yerga o‘tish buyrug‘i bo‘lsin.</li><li>Quyidagi buyruqlar qaysi rejimda yoziladi? <code>hostname R1</code>, <code>show ip route</code>, <code>enable</code>, <code>interface g0/1</code>, <code>copy running-config startup-config</code></li><li>RAM va NVRAM farqini o‘z so‘zlaringiz bilan tushuntiring.</li><li>Packet Tracer’da <b>1941</b> routerini qo‘yib, <code>show ip interface brief</code> natijasini 2911 bilan solishtiring.</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li><code>Router&gt;</code> —enable→ <code>Router#</code> —configure terminal→ <code>Router(config)#</code> —interface g0/0→ <code>Router(config-if)#</code>.</li><li><code>hostname R1</code> — global sozlash (<code>(config)#</code>); <code>show ip route</code> — imtiyozli (<code>#</code>); <code>enable</code> — foydalanuvchi (<code>&gt;</code>); <code>interface g0/1</code> — global sozlash; <code>copy running-config startup-config</code> — imtiyozli.</li><li><b>RAM</b> — joriy ish xotirasi, unda <code>running-config</code>; router o‘chsa tozalanadi. <b>NVRAM</b> — doimiy xotira, unda <code>startup-config</code>; o‘chsa ham saqlanadi.</li><li>1941 da faqat <b>ikkita</b> Gigabit port: G0/0 va G0/1.</li></ol>`,
      scene: {
        hh: 360, mh: 560,
        devs: [
          {id: 'A', t: 'router', x: .1, y: .5, n: 'Router>', tag: {_: 'foydalanuvchi'}},
          {id: 'B', t: 'router', x: .37, y: .5, n: 'Router#', tag: {_: 'imtiyozli'}},
          {id: 'C', t: 'router', x: .63, y: .5, n: 'Router(config)#', tag: {_: 'global'}},
          {id: 'D', t: 'router', x: .9, y: .5, n: '(config-if)#', tag: {_: 'interfeys'}}
        ],
        links: [
          {id: 'L1', a: ['A', ''], b: ['B', ''], hid: 1},
          {id: 'L2', a: ['B', ''], b: ['C', ''], hid: 1},
          {id: 'L3', a: ['C', ''], b: ['D', ''], hid: 1}
        ],
        steps: [
          {t: 'Har bir «qurilma» — bitta rejim. Boshlanish: <code>Router&gt;</code>.', a: [{hi: 'A'}]},
          {t: '<code>enable</code>', a: [{add: 'L1'}, {pkt: {p: ['A', 'B'], l: 'enable'}}, {hi: 'B'}]},
          {t: '<code>configure terminal</code>', a: [{add: 'L2'}, {pkt: {p: ['B', 'C'], l: 'conf t'}}, {hi: 'C'}]},
          {t: '<code>interface g0/0</code>', a: [{add: 'L3'}, {pkt: {p: ['C', 'D'], l: 'int g0/0'}}, {hi: 'D'}]},
          {t: '<code>end</code> — istalgan sozlash rejimidan to‘g‘ri imtiyozli rejimga.', a: [{pkt: {p: ['D', 'C', 'B'], c: 'rep', l: 'end'}}, {hi: 'B'}, {say: ['B', 'Router#', 'ok']}]}
        ]
      }
    }
  }
};
}
