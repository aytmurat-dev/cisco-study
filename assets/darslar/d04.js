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

  need: [[2, 'kabel tanlash va port belgilari'], [3, 'bitta tarmoqqa IP manzillar berish']],

  goals: [
    'Switch yordamida bir nechta kompyuterdan iborat LAN qurasiz',
    'Switch <b>MAC manzillar jadvali</b>ni qanday to‘ldirishini tushuntirasiz',
    'Switchning CLI rejimlariga kirib, nom berasiz va jadvalni ko‘rasiz',
    'Sozlamani saqlashni (<code>copy running-config startup-config</code>) bilasiz'
  ],

  result: 'ikki switch va olti kompyuterdan iborat, hamma bir-biriga ping qiladigan maktab tarmog‘i.',

  analogy: {t: 'O‘xshatish: maktab qorovuli', p: 'Yangi qorovul birinchi kuni hech kimni tanimaydi: xat kelsa, <b>hamma sinfga</b> «Bu kimniki?» deb aylanadi. Lekin har safar kim qaysi sinfdan chiqqanini daftariga yozib boradi. Bir haftadan keyin u xatni to‘g‘ri sinfga olib boradi. Switch ham shunday: daftari — <b>MAC manzillar jadvali</b>.'},

  steps: [
    {t: 'Switch bilan LAN quramiz', sc: 0,
      h: `<p>Ikki kompyuterni bitta kabel bog‘laydi. Uchinchisi qo‘shilsa, markazga <b>switch</b> kerak. Biz <b>2960</b> modelidan foydalanamiz. Uning portlari:</p>
<ul><li><code>Fa0/1</code> – <code>Fa0/24</code>: FastEthernet, 100 Mbit/s. Kompyuterlar uchun.</li><li><code>G0/1</code>, <code>G0/2</code>: GigabitEthernet, 1000 Mbit/s. Boshqa switch yoki router uchun.</li></ul>
<p>PC, server va printer switchga <b>Straight-Through</b> kabel bilan ulanadi.</p>`,
      k: 'Oddiy LAN uchun switchni sozlash shart emas: kabelni ulang va portlar yashil bo‘lishini kuting.',
      q: {q: 'PC endigina switchga ulandi, switch tomoni sariq ●. Nima qilasiz?', a: ['Kabelni almashtiraman', 'Taxminan 30 soniya kutaman', 'Switchga IP beraman'], c: 1, w: 'Port tarmoqda halqa yo‘qligini tekshiryapti, keyin o‘zi yashil bo‘ladi.'}},
    {t: 'Switch kerakli portni qanday topadi?', sc: 1, cli: [2, 0],
      h: `<p>Switch IP manzilga emas, <b>MAC manzil</b>ga qaraydi. Qaysi MAC qaysi portda ekanini u <b>MAC jadvaliga</b> yozib boradi. Tartib doim bir xil:</p>
<ol><li><b>O‘rganish</b>: kadr keldi — yuboruvchining MAC manzili va porti jadvalga yoziladi.</li><li><b>Yo‘naltirish</b>: qabul qiluvchi jadvalda bor — kadr faqat o‘sha portga ketadi.</li><li><b>Tarqatish (flooding)</b>: jadvalda yo‘q — kadr kelgan portdan tashqari hamma portga ketadi.</li></ol>
<p>Kompyuter qo‘shnisining IP manzilini biladi, lekin MAC manzilini bilmaydi. Shuning uchun u avval hammaga savol beradi: «192.168.1.12 kimda?». Bu so‘rov <b>ARP</b> deyiladi.</p>`,
      k: 'Switch <b>yuboruvchidan</b> o‘rganadi, <b>qabul qiluvchiga</b> qarab yuboradi.',
      q: {q: 'PC1 dan kadr keldi. Switch jadvalga kimning manzilini yozadi?', a: ['PC1 ning MAC manzilini', 'Qabul qiluvchining MAC manzilini', 'PC1 ning IP manzilini'], c: 0, w: 'Kadr qaysi portdan kelgan bo‘lsa, yuboruvchi o‘sha tomonda.'}},
    {t: 'Switchga CLI orqali kiramiz', sc: 2, cli: 1,
      h: `<p>Switchga nom berish yoki uni himoyalash uchun <b>CLI</b> (buyruqlar qatori) kerak. Packet Tracer’da switchni bosing va <b>CLI</b> yorlig‘ini oching. CLI da <b>rejimlar</b> bor. Qaysi rejimda ekaningizni buyruq oldidagi belgi ko‘rsatadi:</p>
<div class="tbl"><table><thead><tr><th>Belgi</th><th>Rejim</th><th>Qanday kiriladi</th><th>Nima qilinadi</th></tr></thead><tbody>
<tr><td><code>Switch&gt;</code></td><td>Foydalanuvchi</td><td>boshlanishida</td><td>oddiy ko‘rish</td></tr>
<tr><td><code>Switch#</code></td><td>Imtiyozli</td><td><code>enable</code></td><td><code>show</code> va saqlash</td></tr>
<tr><td><code>Switch(config)#</code></td><td>Global sozlash</td><td><code>configure terminal</code></td><td>nom, parol va boshqa sozlamalar</td></tr></tbody></table></div>
<p>Sozlama avval <b>running-config</b> ga tushadi (operativ xotira). Switch o‘chsa, u yo‘qoladi. Doimiy saqlash uchun uni <b>startup-config</b> ga nusxalaymiz.</p>`,
      k: 'Ish oxirida doim: <code>copy running-config startup-config</code>.',
      q: {q: '<code>hostname SW1</code> yozdingiz va xato chiqdi. Ekranda <code>Switch#</code>. Sabab?', a: ['Nom noto‘g‘ri', 'Rejim noto‘g‘ri: avval <code>configure terminal</code> kerak', 'Switch buzilgan'], c: 1, w: 'Nom faqat (config)# rejimida beriladi.'}},
    {t: 'Ikkita switchni bog‘laymiz',
      h: `<p>Portlar yetmasa yoki xonalar uzoq bo‘lsa, yana bitta switch qo‘shamiz. Switchlar <code>G0/1</code> portlari orqali <b>Cross-Over</b> kabel bilan ulanadi. Hamma kompyuter baribir <b>bitta LAN</b> da qoladi.</p>
<p>Birinchi switch ikkinchi switch orqasidagi barcha kompyuterlarni bitta port orqali ko‘radi. Shuning uchun uning jadvalida <code>Gig0/1</code> qatorida bir nechta MAC bo‘ladi.</p>`,
      k: 'Jadvalda bitta portda bir nechta MAC bo‘lsa, o‘sha port orqasida boshqa switch bor.',
      q: {q: 'SW1 jadvalida <code>Gig0/1</code> portida 3 ta MAC ko‘rindi. Bu nimani bildiradi?', a: ['Xato: bitta portda bitta MAC bo‘ladi', 'O‘sha port orqasida boshqa switch bor'], c: 1, w: 'Kompyuterlar SW2 ga ulangan, SW1 ularni G0/1 orqali ko‘radi.'}}
  ],

  scenes: [
    {
      title: 'LAN qurish: switch va to‘rtta kompyuter',
      hh: 420, mh: 640, devs: devs(),
      links: links('stp').map(l => Object.assign(l, {hid: 1})),
      zones: [{id: 'Z1', x: .01, y: .03, w: .98, h: .94, n: 'LAN 192.168.1.0/24', c: 'a', hid: 1}],
      steps: [
        {t: '<b>2960</b> switch va to‘rtta PC. Har bir PC da IP bor, tarmoq kartasida esa zavod <b>MAC manzili</b> yozilgan.', a: []},
        {t: 'PC larni switchning <code>Fa0/1</code>–<code>Fa0/4</code> portlariga <b>to‘g‘ri</b> kabel bilan ulaymiz. Switch tomoni sariq.', a: [{add: ['L1', 'L2', 'L3', 'L4']}]},
        {t: 'Taxminan 30 soniyadan keyin portlar yashil: switch tayyor. Uni sozlash shart emas.', a: [{wait: 500}, {led: ['L1', 'b', 'up']}, {led: ['L2', 'b', 'up']}, {led: ['L3', 'a', 'up']}, {led: ['L4', 'a', 'up']}, {add: 'Z1'}]},
        {t: 'Switchda 24 ta <b>FastEthernet</b> (<code>Fa0/1</code>–<code>Fa0/24</code>) va 2 ta <b>GigabitEthernet</b> (<code>G0/1</code>, <code>G0/2</code>) port bor.', a: [{hi: 'SW1'}, {say: ['SW1', '24 × Fa + 2 × G']}]}
      ]
    },
    {
      title: 'Switch o‘rganadi: MAC jadvali',
      hh: 420, mh: 640, devs: devs(), links: links(),
      steps: [
        {t: 'Switch endi yoqildi, uning MAC jadvali <b>bo‘sh</b>.', a: [{hi: 'SW1'}, {say: ['SW1', 'MAC jadvali: bo‘sh']}]},
        {t: 'PC1 PC3 ga ping qilmoqchi, lekin uning MAC manzilini bilmaydi. U ARP so‘rovi yuboradi. Switch <b>yuboruvchini</b> yozib oladi: «…1A01 — Fa0/1 da».', a: [{pkt: {p: ['PC1', 'SW1'], c: 'arp', l: 'ARP: 192.168.1.12 kimda?'}}, {say: ['SW1', '…1A01 → Fa0/1']}]},
        {t: 'ARP so‘rovi «hammaga» atalgan. Switch uni kelgan portdan tashqari <b>barcha portlarga</b> tarqatadi.', a: [{pkt: {p: ['SW1', 'PC2'], c: 'arp', l: 'ARP'}}, {pkt: {p: ['SW1', 'PC3'], c: 'arp', l: 'ARP'}}, {pkt: {p: ['SW1', 'PC4'], c: 'arp', l: 'ARP'}}]},
        {t: 'PC2 va PC4 jim turadi: bu ularning manzili emas. PC3 javob beradi va o‘z MAC manzilini aytadi. Switch yana yozadi: «…3C03 — Fa0/3 da».', a: [{pkt: {p: ['PC3', 'SW1'], c: 'arp', l: 'MAC …3C03'}}, {say: ['SW1', '…3C03 → Fa0/3']}]},
        {t: 'Javobni switch faqat <b>Fa0/1</b> ga yuboradi: PC1 qayerdaligini u biladi.', a: [{pkt: {p: ['SW1', 'PC1'], c: 'arp', l: 'MAC …3C03'}}, {say: ['PC1', 'PC3 ning MAC manzilini bildim', 'ok']}]},
        {t: 'Endi ping <b>to‘g‘ridan-to‘g‘ri</b> Fa0/3 ga boradi. PC2 va PC4 uni ko‘rmaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC3'], back: true, l: 'ping'}}, {say: ['SW1', 'Fa0/1 ↔ Fa0/3', 'ok']}]}
      ]
    },
    {
      title: 'Switchni sozlash: nom berish va saqlash',
      hh: 340, mh: 520,
      devs: [
        {id: 'PC1', t: 'pc', x: .14, y: .5, n: 'Admin PC'},
        {id: 'SW1', t: 'switch', x: .7, y: .5, n: 'Switch'}
      ],
      links: [{id: 'LC', k: 'con', a: ['PC1', 'RS 232', 'con'], b: ['SW1', 'Console', 'con']}],
      steps: [
        {t: 'Switchni sozlash uchun Packet Tracer’da uni bosib <b>CLI</b> yorlig‘ini ochish kifoya. Haqiqiy hayotda esa kompyuter <b>console</b> kabel bilan ulanadi.', a: [{hi: 'SW1'}]},
        {t: 'Birinchi rejim — <b>foydalanuvchi rejimi</b>: <code>Switch&gt;</code>. Bu yerda faqat ko‘rish mumkin.', a: [{say: ['SW1', 'Switch>']}]},
        {t: '<code>enable</code> — <b>imtiyozli rejim</b>: <code>Switch#</code>. Barcha <code>show</code> buyruqlari ishlaydi.', a: [{say: ['SW1', 'Switch#']}]},
        {t: '<code>configure terminal</code> — <b>sozlash rejimi</b>: <code>Switch(config)#</code>. <code>hostname SW1</code> — nom almashdi.', a: [{say: ['SW1', 'SW1(config)#']}, {tag: ['SW1', '_', 'nomi: SW1']}]},
        {t: '<code>end</code>, keyin <code>copy running-config startup-config</code>: sozlama xotiraga yozildi va o‘chib-yonganda yo‘qolmaydi.', a: [{say: ['SW1', '[OK] saqlandi', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'SW1: MAC jadvalini ko‘rish', p: 'Pingdan keyin switchda yozuvlar paydo bo‘ladi. Switchni bosing → <b>CLI</b>.', dev: 'Switch', end: 'Switch#', lines: [
      {p: 'Switch>', c: 'enable', n: 'Imtiyozli rejimga o‘tish'},
      {p: 'Switch#', c: 'show mac address-table', n: 'Qaysi MAC qaysi portda', o: MAC([['0001.c94a.1a01', 'Fa0/1'], ['0060.5c3a.3c03', 'Fa0/3'], ['00d0.ba8e.4d04', 'Fa0/4']])}
    ]},
    {title: 'Switch: nom berish va saqlash', dev: 'Switch', end: 'SW1#', lines: [
      {p: 'Switch>', c: 'enable'},
      {p: 'Switch#', c: 'configure terminal', n: 'Sozlash rejimi', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
      {p: 'Switch(config)#', c: 'hostname SW1', n: 'Belgi darhol o‘zgaradi'},
      {p: 'SW1(config)#', c: 'end', n: 'Imtiyozli rejimga qaytish', o: '%SYS-5-CONFIG_I: Configured from console by console'},
      {p: 'SW1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], n: 'Saqlash', o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
    ]},
    {title: 'PC1: avval ping yuboramiz', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.12', n: 'PC3', o: O.ping('192.168.1.12', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.13', n: 'PC4', o: O.ping('192.168.1.13', 128)},
      {p: 'C:\\>', c: 'arp -a', n: 'PC1 bilib olgan MAC manzillar', o: '  Internet Address      Physical Address      Type\n  192.168.1.12          0060.5c3a.3c03        dynamic\n  192.168.1.13          00d0.ba8e.4d04        dynamic'}
    ]}
  ],

  mistakes: [
    ['<code>show mac address-table</code> bo‘sh', 'Hali hech kim ma’lumot yubormagan yoki 5 daqiqa o‘tib yozuvlar o‘chgan', 'Avval ping qiling, keyin qayta ko‘ring'],
    ['<code>% Invalid input detected at \'^\' marker.</code>', 'Buyruq noto‘g‘ri rejimda yozilgan (masalan <code>hostname</code> imtiyozli rejimda)', 'Belgiga qarang: <code>hostname</code> uchun <code>(config)#</code> kerak'],
    ['Ikki switch ikkita kabel bilan ulangan va bitta port doim sariq ●', 'Halqa hosil bo‘lgan. Switch uni to‘sib turibdi (STP protokoli), bu xato emas', 'Darslarda switchlar orasida bitta kabel qoldiring'],
    ['Switch o‘chirib-yoqilgach nomi yo‘qoldi', 'Sozlama saqlanmagan', '<code>copy running-config startup-config</code>'],
    ['Switchga IP berilmagan, lekin PC lar ishlayapti — bu xatomi?', 'Yo‘q. Switch MAC bo‘yicha ishlaydi, unga IP shart emas', 'Switchga IP faqat uni masofadan boshqarish uchun kerak'],
    ['<code>Translating "shw"...domain server (255.255.255.255)</code> va kutish', 'Xato yozilgan so‘zni switch qurilma nomi deb o‘yladi', '<b>Ctrl+Shift+6</b> bosib to‘xtating va to‘g‘ri yozing']
  ],

  practice: {
    title: 'Ikki qavatli maktab tarmog‘i',
    html: `<p><b>Vaziyat:</b> maktabning 1-qavatida 3 ta, 2-qavatida 3 ta kompyuter bor. Har qavatda o‘z switchi. Barcha kompyuterlar bitta LAN da bo‘lishi kerak.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP (maska 255.255.255.0)</th><th>Qayerga ulanadi</th></tr></thead><tbody>
<tr><td>PC1, PC2, PC3</td><td>192.168.1.11, .12, .13</td><td>SW1: Fa0/1, Fa0/2, Fa0/3</td></tr>
<tr><td>PC4, PC5, PC6</td><td>192.168.1.21, .22, .23</td><td>SW2: Fa0/1, Fa0/2, Fa0/3</td></tr>
<tr><td>SW1 – SW2</td><td>—</td><td>G0/1 – G0/1</td></tr></tbody></table></div>`,
    steps: [
      ['Ikkita 2960 switch va 6 ta PC ni joylashtirib, PC larni jadval bo‘yicha Straight-Through kabel bilan ulang.', '30 soniyadan keyin barcha belgilar yashil'],
      ['SW1 va SW2 ni G0/1 portlari orqali Cross-Over kabel bilan ulang.', 'bu kabelda ham ikkala uch yashil'],
      ['Kompyuterlarga IP va maska bering.', 'olti xil manzil, hammasi <code>192.168.1.</code> bilan boshlanadi'],
      ['PC1 dan <code>ping 192.168.1.23</code>.', '4 ta <code>Reply from 192.168.1.23</code>'],
      ['Har bir switchga CLI da nom bering: SW1, SW2.', 'belgi <code>SW1(config)#</code> ga o‘zgaradi'],
      ['SW1 da <code>end</code>, keyin <code>show mac address-table</code>.', 'PC1 — <code>Fa0/1</code>, PC6 — <code>Gig0/1</code>'],
      ['Ikkala switchda sozlamani saqlang.', '<code>[OK]</code>']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>Switch–Switch: <b>Cross-Over</b> kabel.</li><li>PC1 → PC6 ping ishlaydi: hammasi 192.168.1.0/24 da.</li><li>SW1 jadvalida PC6 ning MAC manzili <b>G0/1</b> portida ko‘rinadi: SW1 uchun PC6 «G0/1 orqasida», ya’ni SW2 tomonda.</li><li>Shu portda notanish MAC ham ko‘rinishi mumkin: bu SW2 ning o‘z porti. Switchlar ham bir-biriga xizmat xabarlari yuboradi.</li></ul>`,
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
          {id: 'L7', k: 'x', a: ['SW1', 'G0/1', 'stp'], b: ['SW2', 'G0/1', 'stp'], hid: 1}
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

  sum: [
    'Switch MAC manzilga qarab ishlaydi, unga IP shart emas.',
    'O‘rganish → yo‘naltirish → kerak bo‘lsa tarqatish (flooding).',
    'Rejimlar: <code>&gt;</code> → <code>enable</code> → <code>#</code> → <code>configure terminal</code> → <code>(config)#</code>.',
    'Saqlash: <code>copy running-config startup-config</code>.'
  ],

  terms: [['MAC manzil', 'tarmoq kartasining zavod manzili'], ['Kadr (frame)', 'LAN ichida yuradigan ma’lumot bo‘lagi, unda MAC manzillar yozilgan'], ['ARP', 'IP manzil bo‘yicha MAC manzilni so‘rash'], ['Flooding', 'kadrni kelgan portdan tashqari hamma portga yuborish'], ['CLI', 'buyruqlar yoziladigan oyna']],

  quiz: [
    {q: 'Switch qaror qabul qilishda qaysi manzildan foydalanadi?', a: ['IP manzil', 'MAC manzil', 'Sayt manzili', 'Port raqami'], c: 1, s: 2, w: 'Switch LAN ichida MAC manzil bilan ishlaydi.'},
    {q: 'Switch MAC jadvaliga nimani yozadi?', a: ['Qabul qiluvchi IP', 'Yuboruvchi MAC va u kelgan port', 'Kompyuter nomi', 'Paket hajmi'], c: 1, s: 2, w: 'Yuboruvchining qaysi portda ekani shunday o‘rganiladi.'},
    {q: 'Qabul qiluvchi MAC jadvalda bo‘lmasa, switch nima qiladi?', a: ['Kadrni tashlab yuboradi', 'Routerga yuboradi', 'Kelgan portdan tashqari barcha portlarga yuboradi', 'Kutib turadi'], c: 2, s: 2, w: 'Bu flooding deyiladi.'},
    {q: 'Imtiyozli rejimga qaysi buyruq bilan o‘tiladi?', a: ['<code>configure terminal</code>', '<code>enable</code>', '<code>exit</code>', '<code>hostname</code>'], c: 1, s: 3, w: '<code>enable</code> dan keyin belgi <code>#</code> ga o‘zgaradi.'},
    {q: '<code>Switch(config)#</code> belgisi qaysi rejimni bildiradi?', a: ['Foydalanuvchi', 'Imtiyozli', 'Global sozlash', 'Interfeys'], c: 2, s: 3, w: 'Belgidagi <code>(config)</code> so‘ziga qarang.'},
    {q: 'Switchga nom berish buyrug‘i qaysi?', a: ['<code>name SW1</code>', '<code>hostname SW1</code>', '<code>set name SW1</code>', '<code>switch SW1</code>'], c: 1, s: 3, w: 'Buyruq <code>(config)#</code> rejimida yoziladi.'},
    {q: 'Sozlamani saqlash buyrug‘i qaysi?', a: ['<code>save</code>', '<code>copy running-config startup-config</code>', '<code>show running-config</code>', '<code>end</code>'], c: 1, s: 3, w: 'Qisqa shakli — <code>write</code>.'},
    {q: 'Qurilma o‘chib-yoqilganda qaysi sozlama yo‘qoladi?', a: ['startup-config', 'running-config (saqlanmagan bo‘lsa)', 'Ikkalasi ham', 'Hech biri'], c: 1, s: 3, w: 'running-config operativ xotirada turadi.'},
    {q: 'Ikki switchni qaysi kabel bilan ulash kerak?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Serial'], c: 1, s: 4, w: 'Bir xil qurilmalar — kesishgan kabel.'},
    {q: 'Oddiy LAN ishlashi uchun switchga IP manzil berish shartmi?', a: ['Ha, aks holda ishlamaydi', 'Yo‘q, switch MAC bo‘yicha ishlaydi', 'Faqat Gigabit portlarga', 'Faqat 24 portli switchga'], c: 1, s: 2, w: 'Switchga IP faqat uni masofadan boshqarish uchun kerak.'}
  ],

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
  }
};
}
