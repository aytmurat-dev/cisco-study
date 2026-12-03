// 4-dars: Switch orqali LAN qurish
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .1, y: .22, tag: {ip: '192.168.1.10', mac: 'MAC …1A01'}},
  {id: 'PC2', t: 'pc', x: .1, y: .78, tag: {ip: '192.168.1.11', mac: 'MAC …2B02'}},
  {id: 'SW1', t: 'switch', x: .5, y: .5, up: 1},
  {id: 'PC3', t: 'pc', x: .9, y: .22, tag: {ip: '192.168.1.12', mac: 'MAC …3C03'}},
  {id: 'PC4', t: 'pc', x: .9, y: .78, tag: {ip: '192.168.1.13', mac: 'MAC …4D04'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = (st) => [
  {id: 'L1', a: ['PC1', 'Fa0', 'up'], b: ['SW1', 'Fa0/1', st || 'up']},
  {id: 'L2', a: ['PC2', 'Fa0', 'up'], b: ['SW1', 'Fa0/2', st || 'up']},
  {id: 'L3', a: ['SW1', 'Fa0/3', st || 'up'], b: ['PC3', 'Fa0', 'up']},
  {id: 'L4', a: ['SW1', 'Fa0/4', st || 'up'], b: ['PC4', 'Fa0', 'up']}
];
const MAC = rows => '          Mac Address Table\n-------------------------------------------\n\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n\n' +
  rows.map(r => '   1    ' + r[0] + '    DYNAMIC     ' + r[1]).join('\n');

COURSE.lessons[4] = {
  lead: 'Ikkitadan ortiq kompyuterni ulash uchun markazda <b>switch</b> turadi. Bugun switch bilan LAN quramiz va eng qiziq savolga javob topamiz: switch paketni <b>qaysi portga</b> yuborishni qayerdan biladi?',
  goals: [
    'Switch yordamida bir nechta kompyuterdan iborat LAN qurasiz',
    'Switch <b>MAC manzillar jadvali</b>ni qanday to‘ldirishini tushuntirasiz',
    'Switchning CLI rejimlariga kirib, nom berasiz va jadvalni ko‘rasiz',
    'Sozlamani saqlashni (<code>copy running-config startup-config</code>) bilasiz'
  ],
  analogy: {t: 'O‘xshatish: maktab qorovuli', p: 'Yangi qorovul birinchi kuni hech kimni tanimaydi: xat kelsa, <b>hamma sinfga</b> «Bu kimniki?» deb aylanadi. Lekin har safar kim qaysi sinfdan chiqqanini daftariga yozib boradi. Bir haftadan keyin u xatni to‘g‘ri sinfga olib boradi. Switch ham shunday: daftari — <b>MAC manzillar jadvali</b>.'},

  scenes: [
    {
      title: 'LAN qurish: switch va to‘rtta kompyuter',
      hh: 420, mh: 640, devs: devs(),
      links: links('stp').map(l => Object.assign(l, {hid: 1})),
      zones: [{id: 'Z1', x: .01, y: .03, w: .98, h: .94, n: 'LAN 192.168.1.0/24', c: 'a', hid: 1}],
      steps: [
        {t: '<b>2960</b> switch va to‘rtta PC. Har bir PC da IP bor, tarmoq kartasida esa zavod <b>MAC manzili</b> yozilgan.', a: []},
        {t: 'PC larni switchning <code>Fa0/1</code>–<code>Fa0/4</code> portlariga <b>to‘g‘ri</b> kabel bilan ulaymiz. Switch tomoni sariq.', a: [{add: ['L1', 'L2', 'L3', 'L4']}]},
        {t: 'Bir necha soniyadan keyin portlar yashil: switch tayyor. Switchni sozlash shart emas, u «qutidan chiqqan zahoti» ishlaydi.', a: [{wait: 500}, {led: ['L1', 'b', 'up']}, {led: ['L2', 'b', 'up']}, {led: ['L3', 'a', 'up']}, {led: ['L4', 'a', 'up']}, {add: 'Z1'}]},
        {t: 'Switchda 24 ta <b>FastEthernet</b> (<code>Fa0/1</code>–<code>Fa0/24</code>) va 2 ta <b>GigabitEthernet</b> (<code>G0/1</code>, <code>G0/2</code>) port bor.', a: [{hi: 'SW1'}, {say: ['SW1', '24 × Fa + 2 × G']}]}
      ]
    },
    {
      title: 'Switch o‘rganadi: MAC jadvali',
      hh: 420, mh: 640, devs: devs(), links: links(),
      steps: [
        {t: 'Switch endi yoqildi, uning MAC jadvali <b>bo‘sh</b>.', a: [{hi: 'SW1'}, {say: ['SW1', 'MAC jadvali: bo‘sh']}]},
        {t: 'PC1 PC3 ga kadr yubordi. Switch kadrni qabul qilib, <b>yuboruvchini</b> yozib oladi: «…1A01 — Fa0/1 da».', a: [{pkt: {p: ['PC1', 'SW1'], l: '→PC3'}}, {say: ['SW1', '…1A01 → Fa0/1']}]},
        {t: 'PC3 qaysi portda — switch hali bilmaydi. Shuning uchun kadrni <b>barcha portlarga</b> yuboradi (kelgan portdan tashqari). Bu <b>flooding</b>.', a: [{pkt: {p: ['SW1', 'PC2'], c: 'arp', l: '?'}}, {pkt: {p: ['SW1', 'PC3'], c: 'arp', l: '?'}}, {pkt: {p: ['SW1', 'PC4'], c: 'arp', l: '?'}}]},
        {t: 'PC2 va PC4 kadrni tashlab yuboradi: ular uchun emas. PC3 esa javob beradi. Switch yana yozadi: «…3C03 — Fa0/3 da».', a: [{pkt: {p: ['PC3', 'SW1'], c: 'rep', l: 'javob'}}, {say: ['SW1', '…3C03 → Fa0/3']}]},
        {t: 'Javobni switch endi faqat <b>Fa0/1</b> ga yuboradi: PC1 qayerdaligini u biladi.', a: [{pkt: {p: ['SW1', 'PC1'], c: 'rep', l: 'javob'}}, {say: ['PC1', 'Javob keldi', 'ok']}]},
        {t: 'Keyingi safar PC1 → PC3 kadri <b>to‘g‘ridan-to‘g‘ri</b> boradi, boshqalar uni ko‘rmaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC3'], back: true, l: 'kadr'}}, {say: ['SW1', 'Fa0/1 ↔ Fa0/3', 'ok']}]}
      ]
    },
    {
      title: 'Switchni sozlash: nom berish va saqlash',
      hh: 340, mh: 520,
      devs: [
        {id: 'PC1', t: 'pc', x: .14, y: .5, n: 'Admin PC'},
        {id: 'SW1', t: 'switch', x: .7, y: .5, n: 'Switch'}
      ],
      links: [{id: 'LC', a: ['PC1', 'RS232'], b: ['SW1', 'Console']}],
      steps: [
        {t: 'Switchni sozlash uchun Packet Tracer’da uni bosib <b>CLI</b> yorlig‘ini ochish kifoya. Haqiqiy hayotda esa kompyuter <b>console</b> kabel bilan ulanadi.', a: [{hi: 'SW1'}]},
        {t: 'Birinchi rejim — <b>foydalanuvchi rejimi</b>: <code>Switch&gt;</code>. Bu yerda faqat ko‘rish mumkin.', a: [{say: ['SW1', 'Switch>']}]},
        {t: '<code>enable</code> — <b>imtiyozli rejim</b>: <code>Switch#</code>. Barcha <code>show</code> buyruqlari ishlaydi.', a: [{say: ['SW1', 'Switch#']}]},
        {t: '<code>configure terminal</code> — <b>sozlash rejimi</b>: <code>Switch(config)#</code>. <code>hostname SW1</code> — nom almashdi.', a: [{say: ['SW1', 'SW1(config)#']}, {tag: ['SW1', '_', 'nomi: SW1']}]},
        {t: '<code>end</code>, keyin <code>copy running-config startup-config</code>: sozlama xotiraga yozildi va o‘chib-yonganda yo‘qolmaydi.', a: [{say: ['SW1', '[OK] saqlandi', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Switch nima qiladi?</h3>
<p><b>Switch</b> (kommutator) — bitta LAN ichidagi qurilmalarni bog‘laydigan qurilma. U kelgan ma’lumotni (kadrni) <b>faqat kerakli portga</b> yuboradi.</p>
<p>Switch qaror qabul qilishda <b>MAC manzil</b>dan foydalanadi, IP manzilga qaramaydi. Shuning uchun oddiy LAN ishlashi uchun switchni sozlash shart emas.</p>
</section>
<section><h3>MAC manzillar jadvali</h3>
<p>Switch har bir kelgan kadrning <b>yuboruvchi</b> MAC manzilini va u kelgan portni jadvalga yozadi.</p>
<ol><li>Kadr keldi → yuboruvchi MAC + port jadvalga yoziladi (<b>o‘rganish</b>).</li><li>Qabul qiluvchi jadvalda bor → faqat o‘sha portga (<b>yo‘naltirish</b>).</li><li>Qabul qiluvchi jadvalda yo‘q → barcha portlarga (<b>flooding</b>).</li></ol>
<p>Jadvaldagi yozuv 5 daqiqa ishlatilmasa, o‘chiriladi.</p>
</section>
<section><h3>2960 switch portlari</h3>
<ul><li><code>FastEthernet0/1</code> – <code>0/24</code>: 100 Mbit/s, kompyuterlar uchun.</li><li><code>GigabitEthernet0/1</code>, <code>0/2</code>: 1000 Mbit/s, boshqa switch yoki routerga ulash uchun.</li></ul>
<p>Qisqa yozuv: <code>Fa0/1</code>, <code>G0/1</code>. <code>0/1</code> — «modul 0, port 1».</p>
</section>
<section><h3>Switchga nimalar ulanadi</h3>
<div class="tbl"><table><thead><tr><th>Ulanish</th><th>Kabel</th></tr></thead><tbody>
<tr><td>PC, Server, Printer → Switch</td><td>Straight-Through</td></tr>
<tr><td>Switch → Router</td><td>Straight-Through</td></tr>
<tr><td>Switch → Switch</td><td>Cross-Over</td></tr></tbody></table></div>
<p>Switchlarni ketma-ket ulab, tarmoqni kattalashtirish mumkin: masalan, har bir qavatda bitta switch.</p>
</section>
<section class="wide"><h3>CLI rejimlari (Cisco IOS)</h3>
<div class="tbl"><table><thead><tr><th>Rejim</th><th>Belgi</th><th>Qanday kiriladi</th><th>Nima qilsa bo‘ladi</th></tr></thead><tbody>
<tr><td>Foydalanuvchi</td><td><code>Switch&gt;</code></td><td>boshlanishida</td><td>Oddiy ko‘rish</td></tr>
<tr><td>Imtiyozli</td><td><code>Switch#</code></td><td><code>enable</code></td><td>Barcha <code>show</code> buyruqlari, saqlash</td></tr>
<tr><td>Global sozlash</td><td><code>Switch(config)#</code></td><td><code>configure terminal</code></td><td>Butun qurilma sozlamalari: nom, parol</td></tr></tbody></table></div>
<p>Orqaga: <code>exit</code> — bir pog‘ona, <code>end</code> — to‘g‘ri imtiyozli rejimga. Qisqartmalar ishlaydi: <code>en</code>, <code>conf t</code>. <code>?</code> — yordam.</p>
</section>
<section><h3>Ikki xil sozlama fayli</h3>
<ul><li><b>running-config</b> — hozir ishlayotgan sozlama (operativ xotirada). O‘chirib-yoqilsa, yo‘qoladi.</li><li><b>startup-config</b> — saqlangan sozlama (NVRAM). Yoqilganda shu yuklanadi.</li></ul>
<p class="key"><code>copy running-config startup-config</code> — sozlamani saqlash. Qisqasi: <code>write</code>.</p>
</section>
<section><h3>Foydali buyruqlar</h3>
<div class="tbl"><table><tbody>
<tr><td><code>show mac address-table</code></td><td>MAC jadvali</td></tr>
<tr><td><code>show running-config</code></td><td>Joriy sozlama</td></tr>
<tr><td><code>show ip interface brief</code></td><td>Portlar holati</td></tr>
<tr><td><code>hostname SW1</code></td><td>Qurilmaga nom berish</td></tr></tbody></table></div>
</section>`,

  cli: [
    {title: '1. SW1: MAC jadvalini ko‘rish', p: 'Avval kompyuterlar orasida bir-ikki ping qiling, aks holda jadval bo‘sh bo‘ladi. Switchni bosing → <b>CLI</b>.', dev: 'Switch', end: 'Switch#', lines: [
      {p: 'Switch>', c: 'enable', n: 'Imtiyozli rejimga o‘tish'},
      {p: 'Switch#', c: 'show mac address-table', n: 'Qaysi MAC qaysi portda', o: MAC([['0001.c94a.1a01', 'Fa0/1'], ['0002.1640.2b02', 'Fa0/2'], ['0060.5c3a.3c03', 'Fa0/3'], ['00d0.ba8e.4d04', 'Fa0/4']])}
    ]},
    {title: '2. Nom berish va saqlash', dev: 'Switch', end: 'SW1#', lines: [
      {p: 'Switch>', c: 'enable'},
      {p: 'Switch#', c: 'configure terminal', n: 'Sozlash rejimi', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
      {p: 'Switch(config)#', c: 'hostname SW1', n: 'Belgi darhol o‘zgaradi'},
      {p: 'SW1(config)#', c: 'end', n: 'Imtiyozli rejimga qaytish', o: '%SYS-5-CONFIG_I: Configured from console by console'},
      {p: 'SW1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], n: 'Saqlash', o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
    ]},
    {title: '3. PC1: hammaga ping', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.12', n: 'PC3', o: O.ping('192.168.1.12', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.13', n: 'PC4', o: O.ping('192.168.1.13', 128)}
    ]}
  ],

  mistakes: [
    ['<code>show mac address-table</code> bo‘sh', 'Hali hech kim ma’lumot yubormagan yoki 5 daqiqa o‘tib yozuvlar o‘chgan', 'Avval ping qiling, keyin qayta ko‘ring'],
    ['<code>% Invalid input detected at \'^\' marker.</code>', 'Buyruq noto‘g‘ri rejimda yozilgan (masalan <code>hostname</code> imtiyozli rejimda)', 'Belgiga qarang: <code>hostname</code> uchun <code>(config)#</code> kerak'],
    ['Switch–Switch ulanishi qizil', 'To‘g‘ri kabel ishlatilgan', 'Cross-Over kabel ishlating'],
    ['Switch o‘chirib-yoqilgach nomi yo‘qoldi', 'Sozlama saqlanmagan', '<code>copy running-config startup-config</code>'],
    ['Switchga IP berilmagan, lekin PC lar ishlayapti — bu xatomi?', 'Yo‘q. Switch MAC bo‘yicha ishlaydi, unga IP shart emas', 'Switchga IP faqat uni masofadan boshqarish uchun kerak'],
    ['<code>Translating "shw"...domain server (255.255.255.255)</code> va kutish', 'Xato yozilgan so‘zni switch qurilma nomi deb o‘yladi', '<b>Ctrl+Shift+6</b> bosib to‘xtating va to‘g‘ri yozing']
  ],

  practice: {
    title: 'Ikki qavatli maktab tarmog‘i',
    html: `<p><b>Vaziyat:</b> 1-qavatda 3 ta, 2-qavatda 3 ta kompyuter bor. Har qavatda o‘z switchi. Barcha kompyuterlar bitta LAN da bo‘lishi kerak.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>Ulanadi</th></tr></thead><tbody>
<tr><td>PC1, PC2, PC3</td><td>192.168.1.11–13</td><td>SW1 Fa0/1–3</td></tr>
<tr><td>PC4, PC5, PC6</td><td>192.168.1.21–23</td><td>SW2 Fa0/1–3</td></tr>
<tr><td>SW1 ↔ SW2</td><td>—</td><td>G0/1 ↔ G0/1</td></tr></tbody></table></div>
<ol><li>Topologiyani quring. Switchlarni qaysi kabel bilan ulaysiz?</li><li>IP manzillarni bering (maska <code>255.255.255.0</code>).</li><li>Switchlarga <code>SW1</code> va <code>SW2</code> nomini bering, saqlang.</li><li>PC1 dan PC6 ga ping yuboring.</li><li>SW1 da <code>show mac address-table</code>: PC6 ning MAC manzili qaysi portda ko‘rindi? Nega?</li></ol>`,
    sol: {
      html: `<h4>Javob</h4><ul><li>Switch–Switch: <b>Cross-Over</b> kabel.</li><li>PC1 → PC6 ping ishlaydi: hammasi 192.168.1.0/24 da.</li><li>SW1 jadvalida PC6 ning MAC manzili <b>G0/1</b> portida ko‘rinadi: SW1 uchun PC6 «G0/1 orqasida», ya’ni SW2 tomonda.</li></ul>`,
      scene: {
        hh: 440, mh: 700,
        devs: [
          {id: 'PC1', t: 'pc', x: .07, y: .2}, {id: 'PC2', t: 'pc', x: .07, y: .5}, {id: 'PC3', t: 'pc', x: .07, y: .8},
          {id: 'SW1', t: 'switch', x: .33, y: .5, up: 1},
          {id: 'SW2', t: 'switch', x: .67, y: .5, up: 1},
          {id: 'PC4', t: 'pc', x: .93, y: .2}, {id: 'PC5', t: 'pc', x: .93, y: .5}, {id: 'PC6', t: 'pc', x: .93, y: .8}
        ],
        links: [
          {id: 'L1', a: ['PC1', ''], b: ['SW1', '']}, {id: 'L2', a: ['PC2', ''], b: ['SW1', '']}, {id: 'L3', a: ['PC3', ''], b: ['SW1', '']},
          {id: 'L4', a: ['SW2', ''], b: ['PC4', '']}, {id: 'L5', a: ['SW2', ''], b: ['PC5', '']}, {id: 'L6', a: ['SW2', ''], b: ['PC6', '']},
          {id: 'L7', a: ['SW1', 'G0/1', 'stp'], b: ['SW2', 'G0/1', 'stp'], hid: 1}
        ],
        zones: [{id: 'Z1', x: .01, y: .03, w: .98, h: .94, n: '192.168.1.0/24 — bitta LAN', c: 'a', hid: 1}],
        steps: [
          {t: 'Ikki qavat: har birida switch va uchta PC. Hozircha qavatlar ulanmagan.', a: []},
          {t: 'SW1 va SW2 ni <b>Cross-Over</b> kabel bilan G0/1 portlari orqali ulaymiz.', a: [{add: 'L7'}, {wait: 600}, {led: ['L7', 'a', 'up']}, {led: ['L7', 'b', 'up']}]},
          {t: 'Nom beramiz: SW1, SW2. Endi oltita PC bitta LAN da.', a: [{tag: ['SW1', '_', 'hostname SW1']}, {tag: ['SW2', '_', 'hostname SW2']}, {add: 'Z1'}]},
          {t: 'PC1 → PC6 ping: ikki switch orqali.', a: [{pkt: {p: ['PC1', 'SW1', 'SW2', 'PC6'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.1.23', 'ok']}]},
          {t: 'SW1 jadvalida PC6 ning MAC manzili <b>G0/1</b> portida: u SW2 tomonda.', a: [{hi: 'SW1'}, {say: ['SW1', 'PC6 MAC → G0/1']}]}
        ]
      },
      cli: [
        {title: 'SW1: nom va jadval', dev: 'Switch', end: 'SW1#', lines: [
          {p: 'Switch>', c: 'enable'},
          {p: 'Switch#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'Switch(config)#', c: 'hostname SW1'},
          {p: 'SW1(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'SW1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'},
          {p: 'SW1#', c: 'show mac address-table', n: 'PC1 — Fa0/1, PC6 — G0/1', o: MAC([['0001.c94a.1a01', 'Fa0/1'], ['00e0.f7a1.6f06', 'Gig0/1']])}
        ]}
      ]
    }
  },

  homework: {
    title: 'Switch jadvalini «o‘qish»',
    html: `<p>SW1 da quyidagi jadval chiqdi:</p>
<pre class="code">Vlan    Mac Address       Type        Ports
   1    0001.1111.aaaa    DYNAMIC     Fa0/1
   1    0002.2222.bbbb    DYNAMIC     Fa0/2
   1    0003.3333.cccc    DYNAMIC     Gig0/1
   1    0004.4444.dddd    DYNAMIC     Gig0/1</pre>
<ol><li>SW1 ga to‘g‘ridan-to‘g‘ri nechta kompyuter ulangan?</li><li><code>Gig0/1</code> ortida nima bor deb o‘ylaysiz? Nega u yerda ikkita MAC bor?</li><li><code>0002.2222.bbbb</code> ga kadr kelsa, switch uni qaysi portga yuboradi?</li><li><code>0009.9999.eeee</code> ga kadr kelsa-chi?</li><li>Packet Tracer’da 2 ta switch va 4 ta PC bilan shunday jadval hosil qiling.</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li><b>Ikkita</b>: Fa0/1 va Fa0/2 dagi kompyuterlar.</li><li><code>Gig0/1</code> ga boshqa switch ulangan, uning orqasida ikkita kompyuter bor. Bitta portda bir nechta MAC — bu switch ortida yana qurilmalar borligining belgisi.</li><li>Faqat <b>Fa0/2</b> ga.</li><li>Bu MAC jadvalda yo‘q: switch kadrni kelgan portdan tashqari <b>barcha portlarga</b> yuboradi (flooding).</li></ol>`,
      scene: {
        hh: 400, mh: 640,
        devs: [
          {id: 'A', t: 'pc', x: .08, y: .25, n: 'PC …aaaa'},
          {id: 'B', t: 'pc', x: .08, y: .75, n: 'PC …bbbb'},
          {id: 'SW1', t: 'switch', x: .35, y: .5, up: 1},
          {id: 'SW2', t: 'switch', x: .65, y: .5, up: 1},
          {id: 'C', t: 'pc', x: .92, y: .25, n: 'PC …cccc'},
          {id: 'D', t: 'pc', x: .92, y: .75, n: 'PC …dddd'}
        ],
        links: [
          {id: 'L1', a: ['A', ''], b: ['SW1', 'Fa0/1']}, {id: 'L2', a: ['B', ''], b: ['SW1', 'Fa0/2']},
          {id: 'L3', a: ['SW1', 'G0/1'], b: ['SW2', 'G0/1']},
          {id: 'L4', a: ['SW2', ''], b: ['C', '']}, {id: 'L5', a: ['SW2', ''], b: ['D', '']}
        ],
        steps: [
          {t: 'SW1 ga ikkita PC ulangan, <code>G0/1</code> orqasida SW2 va yana ikkita PC.', a: [{hi: 'SW1'}]},
          {t: '…bbbb uchun kadr: SW1 uni faqat <b>Fa0/2</b> ga yuboradi.', a: [{pkt: {p: ['A', 'SW1', 'B'], l: '→bbbb'}}, {say: ['SW1', 'bbbb → Fa0/2', 'ok']}]},
          {t: '…cccc va …dddd uchun kadrlar <b>G0/1</b> orqali SW2 ga ketadi.', a: [{pkt: {p: ['A', 'SW1', 'SW2', 'C'], l: '→cccc'}}, {say: ['SW1', 'cccc, dddd → G0/1']}]},
          {t: 'Noma’lum MAC (…eeee): SW1 kadrni barcha portlarga yuboradi.', a: [{pkt: {p: ['A', 'SW1'], c: 'arp', l: '→eeee'}}, {pkt: {p: ['SW1', 'B'], c: 'arp', l: '?'}}, {pkt: {p: ['SW1', 'SW2'], c: 'arp', l: '?'}}, {say: ['SW1', 'Flooding', 'err']}]}
        ]
      }
    }
  },

  quiz: [
    {q: 'Switch qaror qabul qilishda qaysi manzildan foydalanadi?', a: ['IP manzil', 'MAC manzil', 'Sayt manzili', 'Port raqami'], c: 1},
    {q: 'Switch MAC jadvaliga nimani yozadi?', a: ['Qabul qiluvchi IP', 'Yuboruvchi MAC va u kelgan port', 'Kompyuter nomi', 'Paket hajmi'], c: 1},
    {q: 'Qabul qiluvchi MAC jadvalda bo‘lmasa, switch nima qiladi?', a: ['Kadrni tashlab yuboradi', 'Routerga yuboradi', 'Kelgan portdan tashqari barcha portlarga yuboradi', 'Kutib turadi'], c: 2, w: 'Bu flooding deyiladi.'},
    {q: 'Imtiyozli rejimga qaysi buyruq bilan o‘tiladi?', a: ['<code>configure terminal</code>', '<code>enable</code>', '<code>exit</code>', '<code>hostname</code>'], c: 1},
    {q: '<code>Switch(config)#</code> belgisi qaysi rejimni bildiradi?', a: ['Foydalanuvchi', 'Imtiyozli', 'Global sozlash', 'Interfeys'], c: 2},
    {q: 'Switchga nom berish buyrug‘i qaysi?', a: ['<code>name SW1</code>', '<code>hostname SW1</code>', '<code>set name SW1</code>', '<code>switch SW1</code>'], c: 1},
    {q: 'Sozlamani saqlash buyrug‘i qaysi?', a: ['<code>save</code>', '<code>copy running-config startup-config</code>', '<code>show running-config</code>', '<code>end</code>'], c: 1},
    {q: 'Qurilma o‘chib-yoqilganda qaysi sozlama yo‘qoladi?', a: ['startup-config', 'running-config (saqlanmagan bo‘lsa)', 'Ikkalasi ham', 'Hech biri'], c: 1},
    {q: 'Ikki switchni qaysi kabel bilan ulash kerak?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Serial'], c: 1},
    {q: 'Oddiy LAN ishlashi uchun switchga IP manzil berish shartmi?', a: ['Ha, aks holda ishlamaydi', 'Yo‘q, switch MAC bo‘yicha ishlaydi', 'Faqat Gigabit portlarga', 'Faqat 24 portli switchga'], c: 1}
  ]
};
}
