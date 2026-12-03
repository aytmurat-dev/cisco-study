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
  goals: [
    'Router va switch farqini aniq tushuntirasiz',
    'Router ichki xotiralari (RAM, NVRAM, Flash) nima saqlashini bilasiz',
    'Console kabel orqali routerga ulanib, CLI rejimlari bo‘ylab yurasiz',
    'Routerga nom berib, interfeyslar holatini ko‘rasiz'
  ],
  analogy: {t: 'O‘xshatish: mahalla va shahar', p: 'Switch — mahalla ichidagi ko‘cha: u faqat o‘z mahallasidagi uylarni biladi. <b>Router</b> — mahallalarni bog‘laydigan katta chorraha va undagi yo‘l ko‘rsatkichlari: u «192.168.2-mahallaga shu yo‘ldan» deb paketni to‘g‘ri yo‘naltiradi. Har bir mahallaning chorrahaga chiqadigan alohida darvozasi bor — bu routerning <b>interfeysi</b>.'},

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
        {id: 'LX', a: ['SW1', 'G0/2'], b: ['SW2', 'G0/2'], hid: 1}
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
        {id: 'L1', a: ['SW1', 'G0/1', 'up'], b: ['R1', 'G0/0', 'down'], hid: 1},
        {id: 'L2', a: ['R1', 'G0/1', 'down'], b: ['SW2', 'G0/1', 'up'], hid: 1}
      ],
      steps: [
        {t: '<b>Network Devices → Routers → 2911</b>. Unda uchta port bor: <code>G0/0</code>, <code>G0/1</code>, <code>G0/2</code>.', a: [{hi: 'R1'}]},
        {t: 'Switchlarni to‘g‘ri kabel bilan routerga ulaymiz.', a: [{add: ['L1', 'L2']}]},
        {t: 'Router tomoni <b>qizil</b>: router portlari zavoddan <b>o‘chirilgan</b> holda keladi (<code>administratively down</code>). Bu xavfsizlik uchun.', a: [{say: ['R1', 'administratively down', 'err']}]},
        {t: 'Switch esa aksincha: portlari yoqilgan holda keladi. Routerni albatta <b>sozlash</b> kerak: IP berish va portni yoqish. Buni 8-darsda qilamiz.', a: [{hi: ['SW1', 'SW2']}, {say: ['SW1', 'switch: yoqiq']}]}
      ]
    },
    {
      title: 'Console orqali ulanish va CLI rejimlari',
      hh: 340, mh: 520,
      devs: [
        {id: 'PC', t: 'pc', x: .15, y: .5, n: 'Admin PC'},
        {id: 'R1', t: 'router', x: .7, y: .5, n: 'Router'}
      ],
      links: [{id: 'LC', a: ['PC', 'RS232'], b: ['R1', 'Console'], hid: 1}],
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

  theory: `
<section><h3>Router nima?</h3>
<p><b>Router</b> (marshrutizator) — turli tarmoqlarni bog‘laydigan va paketga eng yaxshi yo‘lni tanlaydigan qurilma. U qaror qabul qilishda <b>IP manzil</b>dan foydalanadi.</p>
<p>Uydagi Wi-Fi «router» aslida bir nechta qurilma birlashmasi: router + switch + Wi-Fi nuqtasi.</p>
</section>
<section><h3>Switch va router</h3>
<div class="tbl"><table><thead><tr><th></th><th>Switch</th><th>Router</th></tr></thead><tbody>
<tr><td>Nimani bog‘laydi</td><td>Bitta tarmoq ichidagi qurilmalarni</td><td>Turli tarmoqlarni</td></tr>
<tr><td>Manzil</td><td>MAC</td><td>IP</td></tr>
<tr><td>Jadvali</td><td>MAC jadvali</td><td>Marshrutlash jadvali</td></tr>
<tr><td>Portlar</td><td>Ko‘p (24–48), yoqiq</td><td>Kam (2–4), <b>o‘chiq</b></td></tr>
<tr><td>Sozlash</td><td>Shart emas</td><td><b>Shart</b></td></tr></tbody></table></div>
</section>
<section><h3>Packet Tracer’dagi routerlar</h3>
<div class="tbl"><table><thead><tr><th>Model</th><th>Portlar</th></tr></thead><tbody>
<tr><td>1941</td><td>G0/0, G0/1</td></tr>
<tr><td>2911</td><td>G0/0, G0/1, G0/2</td></tr>
<tr><td>ISR4331</td><td>G0/0/0, G0/0/1, G0/0/2</td></tr></tbody></table></div>
<p>Kursda asosan <b>2911</b> ishlatamiz. Har bir portning <b>Console</b> va <b>AUX</b> boshqaruv portlari ham bor.</p>
</section>
<section><h3>Router ichida nima bor</h3>
<div class="tbl"><table><tbody>
<tr><td><b>CPU</b></td><td>Protsessor: buyruqlarni bajaradi</td></tr>
<tr><td><b>RAM</b></td><td><code>running-config</code>, marshrutlash jadvali. O‘chganda tozalanadi</td></tr>
<tr><td><b>NVRAM</b></td><td><code>startup-config</code>. O‘chganda saqlanadi</td></tr>
<tr><td><b>Flash</b></td><td>Operatsion tizim — <b>IOS</b></td></tr>
<tr><td><b>ROM</b></td><td>Yuklovchi dastur (bootstrap)</td></tr></tbody></table></div>
</section>
<section class="wide"><h3>Routerga ulanish usullari</h3>
<ol><li><b>Console</b> — console kabel bilan, eng birinchi sozlash uchun. Packet Tracer’da: Console kabel → PC <code>RS 232</code> → Router <code>Console</code>, keyin PC → Desktop → <b>Terminal</b>.</li><li><b>CLI yorlig‘i</b> — Packet Tracer’ning qulayligi: routerni bosib CLI ni ochish. Haqiqiy hayotda bunday yo‘q.</li><li><b>Telnet/SSH</b> — tarmoq orqali, masofadan (18-dars).</li></ol>
<p>Yangi router yoqilganda so‘raydi: <code>Would you like to enter the initial configuration dialog? [yes/no]:</code> — har doim <code>no</code> deb javob bering, sozlashni o‘zimiz qilamiz.</p>
</section>
<section class="wide"><h3>CLI rejimlari</h3>
<div class="tbl"><table><thead><tr><th>Rejim</th><th>Belgi</th><th>Kirish</th><th>Chiqish</th></tr></thead><tbody>
<tr><td>Foydalanuvchi</td><td><code>Router&gt;</code></td><td>—</td><td><code>exit</code></td></tr>
<tr><td>Imtiyozli</td><td><code>Router#</code></td><td><code>enable</code></td><td><code>disable</code></td></tr>
<tr><td>Global sozlash</td><td><code>Router(config)#</code></td><td><code>configure terminal</code></td><td><code>exit</code> / <code>end</code></td></tr>
<tr><td>Interfeys</td><td><code>Router(config-if)#</code></td><td><code>interface g0/0</code></td><td><code>exit</code> / <code>end</code></td></tr></tbody></table></div>
<p class="key">Rejimni har doim belgidan bilib oling. Buyruq ishlamasa, birinchi navbatda belgiga qarang.</p>
</section>
<section><h3>CLI yordamchilari</h3>
<ul><li><code>?</code> — shu rejimda qanday buyruqlar borligini ko‘rsatadi. <code>sh?</code> — «sh» bilan boshlanadiganlar.</li><li><b>Tab</b> — buyruqni oxirigacha to‘ldiradi: <code>conf</code> + Tab → <code>configure</code>.</li><li>Qisqartma: <code>en</code>, <code>conf t</code>, <code>sh ip int br</code>.</li><li>↑ — oldingi buyruqni qaytarish.</li></ul>
</section>
<section><h3>Muhim show buyruqlari</h3>
<div class="tbl"><table><tbody>
<tr><td><code>show version</code></td><td>Model, IOS versiyasi, xotira</td></tr>
<tr><td><code>show ip interface brief</code></td><td>Portlar: IP va holat</td></tr>
<tr><td><code>show running-config</code></td><td>Joriy sozlama</td></tr>
<tr><td><code>show ip route</code></td><td>Marshrutlash jadvali</td></tr></tbody></table></div>
</section>`,

  cli: [
    {title: '1. Birinchi yoqish va show version', p: 'Routerni bosing → <b>CLI</b> (yoki Console + Terminal).', dev: 'Router', end: 'Router#', lines: [
      {p: 'Would you like to enter the initial configuration dialog? [yes/no]: ', c: 'no', alt: ['n'], n: 'Dastlabki dialogdan voz kechish', o: '\nPress RETURN to get started!'},
      {p: 'Router>', c: 'enable', n: 'Imtiyozli rejim'},
      {p: 'Router#', c: 'show version', n: 'Model va IOS versiyasi', o: VER}
    ]},
    {title: '2. Nom berish va interfeyslarni ko‘rish', dev: 'Router', end: 'R1#', lines: [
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
    ['Router ulanganda chiroq qizil', 'Router portlari zavoddan o‘chiq', 'Bu normal. 8-darsda <code>no shutdown</code> bilan yoqamiz'],
    ['Terminal oynasida hech narsa yo‘q', 'Console kabel ulanmagan yoki Enter bosilmagan', 'Console: PC RS 232 → Router Console. Enter bosing'],
    ['<code>% Invalid input detected</code>', 'Buyruq boshqa rejim uchun: masalan <code>hostname</code> <code>Router#</code> da', 'Avval <code>configure terminal</code>'],
    ['<code>show</code> buyruqlari ishlamaydi', '<code>Router(config)#</code> rejimidasiz', '<code>end</code> bilan chiqing yoki oldiga <code>do</code> qo‘shing: <code>do show ip interface brief</code>'],
    ['Router dialog savollariga «yes» deb javob berildi', 'Dastlabki sozlash ustasi ochildi', '<b>Ctrl+C</b> bilan chiqing'],
    ['Nom o‘chib-yonganda yo‘qoldi', 'Saqlanmagan', '<code>copy running-config startup-config</code>']
  ],

  practice: {
    title: 'Routerni «tanishtirish»',
    html: `<ol><li>Packet Tracer’da bitta <b>2911</b> router va bitta PC qo‘ying.</li><li>PC ni routerga <b>Console</b> kabel bilan ulang, PC da <b>Terminal</b> ni oching.</li><li>Dastlabki dialogga <code>no</code> deb javob bering.</li><li><code>show version</code>: routerning modeli va IOS versiyasini yozib oling.</li><li><code>show ip interface brief</code>: nechta interfeys bor va ular qanday holatda?</li><li>Routerga <code>MAKTAB-R1</code> nomini bering va saqlang.</li><li>Routerni o‘chirib-yoqing (Physical → quvvat tugmasi). Nom saqlanib qoldimi?</li></ol>`,
    sol: {
      html: `<h4>Javob</h4><ul><li>Model: <b>CISCO2911/K9</b>, IOS: <b>Version 15.1(4)M4</b>.</li><li>Uchta Gigabit interfeys (G0/0, G0/1, G0/2), hammasi <b>administratively down</b>.</li><li>Agar <code>copy running-config startup-config</code> bajarilgan bo‘lsa, nom o‘chib-yonganda saqlanib qoladi. Bajarilmagan bo‘lsa, router yana <code>Router</code> deb chiqadi.</li></ul>`,
      scene: {
        hh: 340, mh: 520,
        devs: [
          {id: 'PC', t: 'pc', x: .15, y: .5, n: 'PC0'},
          {id: 'R1', t: 'router', x: .7, y: .5, n: 'Router'}
        ],
        links: [{id: 'LC', a: ['PC', 'RS232'], b: ['R1', 'Console'], hid: 1}],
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
  },

  quiz: [
    {q: 'Router asosiy vazifasi nima?', a: ['Bitta tarmoq ichidagi kompyuterlarni ulash', 'Turli tarmoqlarni bog‘lash va paketga yo‘l tanlash', 'Faylni saqlash', 'Kabelni kuchaytirish'], c: 1},
    {q: 'Router qaror qabul qilishda qaysi manzildan foydalanadi?', a: ['MAC', 'IP', 'Port raqami', 'Kompyuter nomi'], c: 1},
    {q: 'Yangi routerning portlari qanday holatda keladi?', a: ['Yoqiq', 'O‘chiq (administratively down)', 'Avtomatik sozlangan', 'Portlari yo‘q'], c: 1},
    {q: 'Routerni birinchi marta sozlash uchun qaysi kabel kerak?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Fiber'], c: 2},
    {q: '<code>Router#</code> belgisi qaysi rejim?', a: ['Foydalanuvchi', 'Imtiyozli', 'Global sozlash', 'Interfeys'], c: 1},
    {q: 'Interfeys rejimiga qaysi buyruq bilan o‘tiladi?', a: ['<code>enable</code>', '<code>configure terminal</code>', '<code>interface g0/0</code>', '<code>hostname</code>'], c: 2},
    {q: '<code>startup-config</code> qayerda saqlanadi?', a: ['RAM', 'NVRAM', 'Flash', 'CPU'], c: 1},
    {q: 'Router operatsion tizimi (IOS) qayerda saqlanadi?', a: ['RAM', 'NVRAM', 'Flash', 'Console'], c: 2},
    {q: 'Dastlabki sozlash dialogiga qanday javob beriladi?', a: ['yes', 'no', 'enable', 'exit'], c: 1},
    {q: 'Qaysi buyruq routerning model va IOS versiyasini ko‘rsatadi?', a: ['<code>show version</code>', '<code>show ip route</code>', '<code>show mac address-table</code>', '<code>ipconfig</code>'], c: 0}
  ]
};
}
