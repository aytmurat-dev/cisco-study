// 10-dars: Router interfeyslari
{
const O = COURSE.out;
const hid = a => a.map(o => Object.assign({}, o, {hid: 1}));

// Ikki LAN topologiyasi (2-animatsiya va amaliy topshiriq uchun)
const D2 = [
  {id: 'PC1', t: 'pc', x: .08, y: .58},
  {id: 'SW1', t: 'switch', x: .29, y: .58},
  {id: 'R1', t: 'router', x: .5, y: .58},
  {id: 'SW2', t: 'switch', x: .71, y: .58},
  {id: 'PC2', t: 'pc', x: .92, y: .58}
];
const L2 = [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L3', a: ['R1', 'G0/1'], b: ['SW2', 'G0/1']},
  {id: 'L4', a: ['SW2', 'Fa0/1'], b: ['PC2', 'Fa0']}
];

const R1CFG = [
  {p: 'Would you like to enter the initial configuration dialog? [yes/no]: ', c: 'no', alt: ['n'], n: 'Yangi routerdagi savol: «no» deb javob beramiz'},
  {p: 'Router>', c: 'enable', n: 'Imtiyozli rejimga o‘tish (<code>&gt;</code> → <code>#</code>)'},
  {p: 'Router#', c: 'configure terminal', n: 'Global sozlash rejimi', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
  {p: 'Router(config)#', c: 'hostname R1', n: 'Routerga nom berish'},
  {p: 'R1(config)#', c: 'interface GigabitEthernet0/0', n: 'G0/0 interfeysiga kirish (qisqasi: <code>int g0/0</code>)'},
  {p: 'R1(config-if)#', c: 'description INFORMATIKA', n: 'Izoh: bu port qayerga ulangan'},
  {p: 'R1(config-if)#', c: 'ip address 192.168.10.1 255.255.255.0', n: 'IP manzil va maska'},
  {p: 'R1(config-if)#', c: 'no shutdown', n: 'Interfeysni yoqish', o: O.up('GigabitEthernet0/0')},
  {p: 'R1(config-if)#', c: 'exit', n: 'Bir pog‘ona orqaga: <code>(config)#</code>'},
  {p: 'R1(config)#', c: 'interface GigabitEthernet0/1', n: 'G0/1 interfeysiga kirish'},
  {p: 'R1(config-if)#', c: 'description KUTUBXONA', n: 'Izoh'},
  {p: 'R1(config-if)#', c: 'ip address 192.168.20.1 255.255.255.0', n: 'Ikkinchi tarmoq manzili'},
  {p: 'R1(config-if)#', c: 'no shutdown', n: 'Yoqish', o: O.up('GigabitEthernet0/1')},
  {p: 'R1(config-if)#', c: 'end', n: 'To‘g‘ri <code>#</code> rejimiga qaytish', o: '%SYS-5-CONFIG_I: Configured from console by console'},
  {p: 'R1#', c: 'show ip interface brief', n: 'Tekshirish', o: O.brief([
    ['GigabitEthernet0/0', '192.168.10.1', 'manual', 'up', 'up'],
    ['GigabitEthernet0/1', '192.168.20.1', 'manual', 'up', 'up'],
    ['GigabitEthernet0/2', 'unassigned', 'unset', 'administratively down', 'down'],
    ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']])},
  {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], n: 'Saqlash', o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
];

COURSE.lessons[10] = {
  lead: 'Router — bir nechta tarmoqni bog‘laydigan qurilma. Har bir tarmoq routerga alohida <b>interfeys</b> orqali ulanadi. Bugun interfeyslarni tanib olamiz, ularga IP manzil berib yoqamiz va holatini tekshiramiz.',
  goals: [
    'Interfeys turlarini va nomini o‘qiysiz: <code>GigabitEthernet0/1</code>',
    'Interfeysga IP manzil berasiz va <code>no shutdown</code> bilan yoqasiz',
    'Holatni <code>show ip interface brief</code> bilan tekshirasiz',
    'Sozlamani <code>copy running-config startup-config</code> bilan saqlaysiz'
  ],
  analogy: {t: 'O‘xshatish: router — ko‘p eshikli bino', p: 'Har bir eshik (interfeys) alohida ko‘chaga, ya’ni alohida tarmoqqa ochiladi. Yangi binoda hamma eshiklar qulflangan: bu <b>shutdown</b> holati. Administrator har bir eshikka raqam yozadi (<b>IP manzil</b>) va qulfini ochadi (<b>no shutdown</b>). Raqam yozilgan, lekin qulfi ochilmagan eshikdan hech kim o‘tolmaydi.'},

  scenes: [
    {
      title: 'Interfeysni yoqish: kabel belgisi qizildan yashilga',
      hh: 360, mh: 520,
      devs: [
        {id: 'PC1', t: 'pc', x: .14, y: .48, hid: 1},
        {id: 'SW1', t: 'switch', x: .47, y: .48, hid: 1},
        {id: 'R1', t: 'router', x: .82, y: .48, n: 'R1 (2911)'}
      ],
      links: [
        {id: 'L1', a: ['PC1', 'Fa0', 'up'], b: ['SW1', 'Fa0/1', 'stp'], hid: 1},
        {id: 'L2', a: ['SW1', 'G0/1', 'down'], b: ['R1', 'G0/0', 'down'], hid: 1}
      ],
      steps: [
        {t: 'Bu <b>Cisco 2911</b> router. Unda uchta GigabitEthernet interfeys bor: <code>G0/0</code>, <code>G0/1</code>, <code>G0/2</code>. Yangi routerda ularning <b>hammasi o‘chiq</b>.', a: [{hi: 'R1'}, {say: ['R1', 'G0/0, G0/1, G0/2 — hammasi o‘chiq']}]},
        {t: 'Switchni routerning <code>G0/0</code> portiga <b>Copper Straight-Through</b> kabel bilan ulaymiz.', a: [{add: 'SW1'}, {add: 'L2'}]},
        {t: 'Kabelning ikkala uchida <b>qizil</b> belgi: kabel bor, lekin aloqa yo‘q. Sababi: router interfeysi hali o‘chiq (<i>administratively down</i>).', a: [{hi: 'R1'}, {say: ['R1', 'G0/0: administratively down', 'err']}]},
        {t: 'Kompyuterni switchga ulaymiz. Switch portlari odatda yoqilgan: belgi avval <b>to‘q sariq</b> bo‘ladi, taxminan 30 soniyadan keyin esa <b>yashil</b>ga o‘tadi.', a: [{add: 'PC1'}, {add: 'L1'}, {wait: 1000}, {led: ['L1', 'b', 'up']}]},
        {t: 'Routerga kirib, <code>G0/0</code> interfeysiga IP manzil beramiz: <code>192.168.10.1</code>, maska <code>255.255.255.0</code>.', a: [{hi: 'R1'}, {say: ['R1', 'ip address 192.168.10.1 255.255.255.0']}, {tag: ['R1', 'g0', 'G0/0: 192.168.10.1/24']}]},
        {t: 'IP manzil berildi, lekin interfeys hali o‘chiq. <code>no shutdown</code> buyrug‘i uni yoqadi. Router tomoni darhol yashil bo‘ladi, switch tomoni esa avval to‘q sariq, keyin yashil.', a: [{say: ['R1', 'no shutdown']}, {led: ['L2', 'b', 'up']}, {led: ['L2', 'a', 'stp']}, {wait: 1100}, {led: ['L2', 'a', 'up']}]},
        {t: 'Aloqa bor! Kompyuter routerning interfeysiga <code>ping 192.168.10.1</code> yuboradi va javob oladi.', a: [{tag: ['PC1', '192.168.10.10/24']}, {pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.10.1', 'ok']}]}
      ]
    },
    {
      title: 'Har bir interfeys — alohida tarmoq',
      hh: 380, mh: 640,
      zones: [
        {id: 'Z1', x: .015, y: .06, w: .385, h: .9, n: '192.168.10.0/24', c: 'a', hid: 1},
        {id: 'Z2', x: .6, y: .06, w: .385, h: .9, n: '192.168.20.0/24', c: 'b', hid: 1}
      ],
      devs: D2, links: L2,
      steps: [
        {t: 'R1 ning ikkita interfeysi ishlatilgan: <code>G0/0</code> chapdagi switchga, <code>G0/1</code> o‘ngdagi switchga ulangan.', a: [{hi: 'R1'}]},
        {t: '<code>G0/0</code> ga <code>192.168.10.1/24</code> berilgan. Shu interfeys orqali router <b>192.168.10.0/24</b> tarmog‘iga ulanadi.', a: [{add: 'Z1'}, {tag: ['R1', 'g0', 'G0/0: 192.168.10.1']}]},
        {t: '<code>G0/1</code> ga <code>192.168.20.1/24</code> berilgan. Bu boshqa tarmoq: <b>192.168.20.0/24</b>.', a: [{add: 'Z2'}, {tag: ['R1', 'g1', 'G0/1: 192.168.20.1']}]},
        {t: 'Agar <code>G0/1</code> ga ham <code>192.168.10.2</code> bersak-chi? Router buni <b>rad etadi</b>: ikki interfeys bitta tarmoqda bo‘lolmaydi.', a: [{hi: 'R1'}, {say: ['R1', '% 192.168.10.0 overlaps with GigabitEthernet0/0', 'err']}]},
        {t: 'Qoida: <b>routerning har bir interfeysi — alohida tarmoq</b>. Router aynan shu tarmoqlarni bir-biriga bog‘laydi. Kompyuterlarda default gateway sozlangan bo‘lsa, PC1 dan PC2 ga ping o‘tadi.', a: [{tag: ['PC1', '192.168.10.10']}, {tag: ['PC2', '192.168.20.10']}, {pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.20.10', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Interfeys nima?</h3>
<p><b>Interfeys</b> — qurilmaning tarmoqqa ulanadigan porti va uning sozlamalari: nomi, IP manzili, holati. Kompyuterda odatda bitta tarmoq interfeysi bo‘ladi (<code>FastEthernet0</code>). Routerda esa bir nechta interfeys bo‘ladi.</p>
<p class="key">Routerning har bir interfeysi <b>alohida tarmoqqa</b> ulanadi va shu tarmoq uchun «chiqish eshigi» vazifasini bajaradi.</p>
</section>
<section><h3>Interfeys nomini o‘qish</h3>
<p><code>GigabitEthernet0/1</code> = <b>tur</b> + <b>slot</b>/<b>port</b>.</p>
<ul><li><b>GigabitEthernet</b> — interfeys turi (1000 Mbit/s)</li><li><b>0</b> — slot: platadagi joy raqami</li><li><b>1</b> — port: shu slotdagi ulagich raqami</li></ul>
<p>Hisoblash <b>0 dan</b> boshlanadi: birinchi port <code>G0/0</code>, ikkinchisi <code>G0/1</code>. <b>4331</b> routerda nom uch qismli bo‘ladi: <code>G0/0/0</code> (slot/modul/port).</p>
</section>
<section class="wide"><h3>Interfeys turlari</h3>
<div class="tbl"><table><thead><tr><th>Tur</th><th>Qisqa nomi</th><th>Tezlik</th><th>Qayerda uchraydi</th></tr></thead><tbody>
<tr><td>FastEthernet</td><td><code>Fa0/1</code></td><td>100 Mbit/s</td><td>2960 switch portlari, PC</td></tr>
<tr><td>GigabitEthernet</td><td><code>G0/0</code>, <code>Gi0/0</code></td><td>1000 Mbit/s</td><td>1941, 2911, 4331 routerlar, switchning G0/1–G0/2 portlari</td></tr>
<tr><td>Serial</td><td><code>S0/0/0</code></td><td>sekin, WAN uchun</td><td>Routerlar orasidagi uzoq aloqa. 2911 da yo‘q: router <b>o‘chirilib</b>, <b>HWIC-2T</b> moduli qo‘shiladi</td></tr>
<tr><td>Console</td><td><code>Con0</code></td><td>—</td><td>Faqat sozlash uchun: PC dagi Terminal orqali Console kabel bilan ulanadi</td></tr>
</tbody></table></div>
</section>
<section><h3>Packet Tracer routerlari</h3>
<div class="tbl"><table><thead><tr><th>Model</th><th>Ethernet interfeyslari</th></tr></thead><tbody>
<tr><td>1941</td><td><code>G0/0</code>, <code>G0/1</code></td></tr>
<tr><td>2911</td><td><code>G0/0</code>, <code>G0/1</code>, <code>G0/2</code></td></tr>
<tr><td>4331</td><td><code>G0/0/0</code>, <code>G0/0/1</code>, <code>G0/0/2</code></td></tr>
</tbody></table></div>
<p>Qaysi port qaysi kabelga ulanganini bilish uchun Packet Tracer’da sichqonchani kabel ustiga olib boring: ikki uchining port nomlari chiqadi.</p>
</section>
<section><h3>Interfeysni sozlash: 3 qadam</h3>
<ol><li><code>interface GigabitEthernet0/0</code> — interfeysga kirish. Prompt <code>R1(config-if)#</code> ga o‘zgaradi.</li><li><code>ip address 192.168.10.1 255.255.255.0</code> — IP manzil va maska.</li><li><code>no shutdown</code> — yoqish.</li></ol>
<p>Qo‘shimcha: <code>description MATN</code> — port haqida izoh. Bir necha oydan keyin «bu port qayerga ketgan?» degan savolga javob beradi.</p>
</section>
<section class="wide"><h3>Interfeys holatlari (<code>show ip interface brief</code>)</h3>
<div class="tbl"><table><thead><tr><th>Status / Protocol</th><th>Ma’nosi</th><th>Packet Tracer’dagi belgi</th><th>Nima qilish kerak</th></tr></thead><tbody>
<tr><td><code>up / up</code></td><td>Ishlayapti</td><td>Yashil</td><td>Hech narsa</td></tr>
<tr><td><code>administratively down / down</code></td><td>Interfeys o‘chirilgan (shutdown)</td><td>Qizil</td><td><code>no shutdown</code></td></tr>
<tr><td><code>down / down</code></td><td>Kabel ulanmagan yoki qarshi tomondagi qurilma o‘chiq</td><td>Qizil</td><td>Kabelni va qarshi tomonni tekshirish</td></tr>
<tr><td><code>up / down</code></td><td>Fizik aloqa bor, lekin protokol ishlamayapti</td><td>Qizil</td><td>Ko‘pincha Serial’da: <code>clock rate</code> yo‘q</td></tr>
</tbody></table></div>
<p><b>Status</b> — fizik qatlam: kabel va signal bormi. <b>Protocol</b> — ma’lumot almashinuvi ishlayaptimi. Ikkalasi <code>up</code> bo‘lsagina interfeys ishlaydi.</p>
</section>
<section><h3>CLI rejimlari (eslatma)</h3>
<div class="tbl"><table><tbody>
<tr><td><code>R1&gt;</code></td><td>Foydalanuvchi rejimi: faqat ko‘rish</td></tr>
<tr><td><code>R1#</code></td><td>Imtiyozli rejim: <code>show</code>, saqlash</td></tr>
<tr><td><code>R1(config)#</code></td><td>Global sozlash</td></tr>
<tr><td><code>R1(config-if)#</code></td><td>Interfeysni sozlash</td></tr>
</tbody></table></div>
<p><code>exit</code> bir pog‘ona orqaga qaytaradi, <code>end</code> (yoki Ctrl+Z) esa to‘g‘ri <code>#</code> ga qaytaradi.</p>
</section>
<section><h3>running-config va startup-config</h3>
<ul><li><b>running-config</b> — hozir ishlayotgan sozlama, operativ xotirada (RAM). Router o‘chsa, yo‘qoladi.</li><li><b>startup-config</b> — saqlangan sozlama (NVRAM). Router yonganda shundan o‘qiladi.</li></ul>
<p class="key">Har bir sozlashdan keyin: <code>copy running-config startup-config</code> (qisqasi <code>copy run start</code> yoki <code>wr</code>).</p>
</section>`,

  cli: [
    {title: '1. G0/0 interfeysini sozlash', p: 'Router: Cisco 2911. Packet Tracer’da routerni bosing → <b>CLI</b> yorlig‘i.', dev: 'Router (2911)', end: 'R1#', lines: R1CFG.slice(0, 8).concat([{p: 'R1(config-if)#', c: 'end', n: 'To‘g‘ri <code>#</code> rejimiga qaytish', o: '%SYS-5-CONFIG_I: Configured from console by console'}])},
    {title: '2. Tekshirish va saqlash', dev: 'R1', end: 'R1#', lines: [
      {p: 'R1#', c: 'show ip interface brief', n: 'Barcha interfeyslar: IP va holat', o: O.brief([
        ['GigabitEthernet0/0', '192.168.10.1', 'manual', 'up', 'up'],
        ['GigabitEthernet0/1', 'unassigned', 'unset', 'administratively down', 'down'],
        ['GigabitEthernet0/2', 'unassigned', 'unset', 'administratively down', 'down'],
        ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']])},
      {p: 'R1#', c: 'show interfaces GigabitEthernet0/0', n: 'Bitta interfeys haqida batafsil', o: 'GigabitEthernet0/0 is up, line protocol is up (connected)\n  Hardware is CN Gigabit Ethernet, address is 0060.3e5a.1101 (bia 0060.3e5a.1101)\n  Description: INFORMATIKA\n  Internet address is 192.168.10.1/24\n  MTU 1500 bytes, BW 1000000 Kbit, DLY 10 usec,\n     reliability 255/255, txload 1/255, rxload 1/255\n  Encapsulation ARPA, loopback not set\n  ...'},
      {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], n: 'Sozlamani saqlash (NVRAM)', o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
    ]}
  ],

  mistakes: [
    ['Kabel uchlari qizil, <code>administratively down</code>', '<code>no shutdown</code> yozilmagan', 'Interfeysga kirib <code>no shutdown</code> yozing'],
    ['<code>% Incomplete command.</code>', '<code>ip address</code> dan keyin maska yozilmagan', 'To‘liq yozing: <code>ip address 192.168.10.1 255.255.255.0</code>'],
    ['<code>ip address</code> da <code>% Invalid input</code>', 'Buyruq <code>(config)#</code> rejimida yozilgan, interfeysga kirilmagan', 'Avval <code>interface g0/0</code>, keyin <code>ip address</code>'],
    ['<code>% ... overlaps with GigabitEthernet0/0</code>', 'Ikki interfeysga bitta tarmoqdan manzil berilgan', 'Har bir interfeysga alohida tarmoq: <code>192.168.10.1</code> va <code>192.168.20.1</code>'],
    ['IP bor, <code>up/up</code>, lekin PC routerga ping qilolmaydi', 'Kabel boshqa portga ulangan: masalan, kabel G0/1 da, sozlangani esa G0/0', 'Kabel ustiga sichqonchani olib borib port nomini tekshiring'],
    ['Router qayta yongandan keyin sozlama yo‘q', 'Sozlama saqlanmagan', '<code>copy running-config startup-config</code>']
  ],

  practice: {
    title: 'Ikki xonani bitta routerga ulash',
    html: `<p><b>Vaziyat:</b> maktabda ikki xona bor: informatika xonasi (<code>192.168.10.0/24</code>) va kutubxona (<code>192.168.20.0/24</code>). Ular bitta router orqali ulanadi. Sizning vazifangiz — router interfeyslarini sozlash.</p>
<h4>Qurilmalar</h4><p>1 ta router <b>2911</b>, 2 ta switch <b>2960</b>, 2 ta <b>PC</b>. Barcha kabellar: <b>Copper Straight-Through</b>.</p>
<h4>Ulanish jadvali</h4>
<div class="tbl"><table><thead><tr><th>Qayerdan</th><th>Qayerga</th></tr></thead><tbody>
<tr><td>PC1 — FastEthernet0</td><td>SW1 — Fa0/1</td></tr><tr><td>SW1 — G0/1</td><td>R1 — G0/0</td></tr><tr><td>R1 — G0/1</td><td>SW2 — G0/1</td></tr><tr><td>SW2 — Fa0/1</td><td>PC2 — FastEthernet0</td></tr></tbody></table></div>
<h4>Manzillar jadvali</h4>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Interfeys</th><th>IP manzil</th><th>Maska</th><th>Gateway</th></tr></thead><tbody>
<tr><td>R1</td><td>G0/0</td><td>192.168.10.1</td><td>255.255.255.0</td><td>—</td></tr>
<tr><td>R1</td><td>G0/1</td><td>192.168.20.1</td><td>255.255.255.0</td><td>—</td></tr>
<tr><td>PC1</td><td>Fa0</td><td>192.168.10.10</td><td>255.255.255.0</td><td>192.168.10.1</td></tr>
<tr><td>PC2</td><td>Fa0</td><td>192.168.20.10</td><td>255.255.255.0</td><td>192.168.20.1</td></tr></tbody></table></div>
<h4>Bajarish tartibi</h4>
<ol><li>Topologiyani quring va kabellarni jadval bo‘yicha ulang.</li><li>Routerga <code>R1</code> nomini bering.</li><li><code>G0/0</code> va <code>G0/1</code> ga IP manzil bering, <code>description</code> yozing va yoqing.</li><li>PC larda IP sozlang: <b>Desktop → IP Configuration</b>.</li><li><code>show ip interface brief</code> bilan tekshiring.</li><li>PC1 dan <code>ping 192.168.10.1</code>, PC2 dan <code>ping 192.168.20.1</code> yuboring.</li><li>Sozlamani saqlang.</li></ol>
<h4>O‘zingizni tekshiring</h4>
<ul class="check"><li>Barcha kabel belgilari yashil</li><li><code>G0/0</code> va <code>G0/1</code> — <code>up / up</code></li><li>Ikkala ping javob qaytaradi</li><li>PC1 dan PC2 ga ham ping o‘tadi</li></ul>`,
    sol: {
      html: '<p>Asosiy nuqta: ikkala interfeysga <b>ikki xil tarmoqdan</b> manzil beriladi va ikkalasi <code>no shutdown</code> bilan yoqiladi. Quyida avval yechim animatsiyasi, keyin R1 dagi to‘liq buyruqlar.</p>',
      scene: {
        hh: 380, mh: 640, devs: hid(D2),
        links: [
          {id: 'L1', a: ['PC1', 'Fa0', 'up'], b: ['SW1', 'Fa0/1', 'stp'], hid: 1},
          {id: 'L2', a: ['SW1', 'G0/1', 'down'], b: ['R1', 'G0/0', 'down'], hid: 1},
          {id: 'L3', a: ['R1', 'G0/1', 'down'], b: ['SW2', 'G0/1', 'down'], hid: 1},
          {id: 'L4', a: ['SW2', 'Fa0/1', 'stp'], b: ['PC2', 'Fa0', 'up'], hid: 1}
        ],
        steps: [
          {t: '1. Qurilmalarni joylashtiramiz: 2911 router, ikkita 2960 switch, ikkita PC.', a: [{add: ['PC1', 'SW1', 'R1', 'SW2', 'PC2']}]},
          {t: '2. Jadval bo‘yicha kabellarni ulaymiz. Router portlari <b>qizil</b>, chunki ular hali o‘chiq.', a: [{add: ['L1', 'L2', 'L3', 'L4']}, {wait: 900}, {led: ['L1', 'b', 'up']}, {led: ['L4', 'a', 'up']}]},
          {t: '3. <code>G0/0</code>: <code>ip address 192.168.10.1 255.255.255.0</code> va <code>no shutdown</code>.', a: [{hi: 'R1'}, {tag: ['R1', 'g0', 'G0/0: 192.168.10.1']}, {led: ['L2', 'b', 'up']}, {led: ['L2', 'a', 'stp']}, {wait: 900}, {led: ['L2', 'a', 'up']}]},
          {t: '4. <code>G0/1</code>: <code>ip address 192.168.20.1 255.255.255.0</code> va <code>no shutdown</code>.', a: [{hi: 'R1'}, {tag: ['R1', 'g1', 'G0/1: 192.168.20.1']}, {led: ['L3', 'a', 'up']}, {led: ['L3', 'b', 'stp']}, {wait: 900}, {led: ['L3', 'b', 'up']}]},
          {t: '5. Kompyuterlarga IP, maska va gateway yozamiz (Desktop → IP Configuration).', a: [{tag: ['PC1', 'ip', '192.168.10.10']}, {tag: ['PC1', 'gw', 'GW 192.168.10.1']}, {tag: ['PC2', 'ip', '192.168.20.10']}, {tag: ['PC2', 'gw', 'GW 192.168.20.1']}]},
          {t: '6. Tekshiruv: PC1 → <code>ping 192.168.10.1</code>. Javob keldi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.10.1', 'ok']}]},
          {t: '7. PC2 → <code>ping 192.168.20.1</code>. Javob keldi. Topshiriq bajarildi!', a: [{pkt: {p: ['PC2', 'SW2', 'R1'], back: true, l: 'ping'}}, {say: ['PC2', 'Reply from 192.168.20.1', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: to‘liq sozlash', dev: 'Router (2911)', end: 'R1#', lines: R1CFG},
        {title: 'PC1: tekshiruv', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [{p: 'C:\\>', c: 'ping 192.168.10.1', n: 'O‘z gatewayiga ping', o: O.ping('192.168.10.1', 255)}]}
      ]
    }
  },

  homework: {
    title: 'O‘qituvchilar xonasini qo‘shing',
    html: `<p>Amaliy topshiriqdagi tarmoqqa uchinchi xona qo‘shiladi: <b>o‘qituvchilar xonasi</b>.</p>
<ol><li>Yangi switch <b>SW3</b> (2960) va <b>PC3</b> qo‘shing. SW3 ning <code>G0/1</code> portini R1 ning <code>G0/2</code> portiga ulang, PC3 ni SW3 ning <code>Fa0/1</code> portiga ulang.</li>
<li>R1 ning <code>G0/2</code> interfeysiga <code>192.168.30.1/24</code> bering, izoh <code>OQITUVCHILAR</code>, yoqing.</li>
<li>PC3: IP <code>192.168.30.10</code>, maska <code>255.255.255.0</code>, gateway <code>192.168.30.1</code>.</li>
<li><code>show ip interface brief</code> da uchta interfeys <code>up/up</code> bo‘lishi kerak. Sozlamani saqlang.</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>Yangi routerning interfeysi nega qizil ko‘rinadi?</li><li><code>show ip interface brief</code> dagi <b>Status</b> va <b>Protocol</b> ustunlarining farqi nima?</li><li>4331 routerda interfeys nomi nega uch raqamli (<code>G0/0/0</code>)?</li></ol>`,
    sol: {
      html: `<h4>Savollarga javoblar</h4><ol><li>Cisco routerlarda interfeyslar odatda <b>o‘chiq</b> (<code>shutdown</code>) holatda bo‘ladi. Ular <code>no shutdown</code> bilan qo‘lda yoqiladi.</li><li><b>Status</b> — fizik aloqa: kabel va signal bormi. <b>Protocol</b> — ma’lumot almashish ishlayaptimi. Ikkalasi <code>up</code> bo‘lsagina interfeys ishlaydi.</li><li>4331 da nom <b>slot/modul/port</b> ko‘rinishida: <code>G0/0/0</code> = 0-slot, 0-modul, 0-port.</li></ol>`,
      scene: {
        hh: 500, mh: 680,
        devs: [
          {id: 'PC1', t: 'pc', x: .08, y: .36, tag: {_: '192.168.10.10'}},
          {id: 'SW1', t: 'switch', x: .29, y: .36},
          {id: 'R1', t: 'router', x: .5, y: .36, up: 1, tag: {g0: 'G0/0: 192.168.10.1', g1: 'G0/1: 192.168.20.1'}},
          {id: 'SW2', t: 'switch', x: .71, y: .36},
          {id: 'PC2', t: 'pc', x: .92, y: .36, tag: {_: '192.168.20.10'}},
          {id: 'SW3', t: 'switch', x: .5, y: .64, hid: 1},
          {id: 'PC3', t: 'pc', x: .5, y: .86, hid: 1}
        ],
        links: L2.concat([
          {id: 'L5', a: ['R1', 'G0/2', 'down'], b: ['SW3', 'G0/1', 'down'], hid: 1},
          {id: 'L6', a: ['SW3', 'Fa0/1', 'stp'], b: ['PC3', 'Fa0', 'up'], hid: 1}
        ]),
        steps: [
          {t: 'Boshlanish: amaliy topshiriqdagi tayyor tarmoq. <code>G0/2</code> hali bo‘sh.', a: [{hi: 'R1'}]},
          {t: 'SW3 va PC3 ni qo‘shamiz, SW3 ni R1 ning <code>G0/2</code> portiga ulaymiz. Router tomoni qizil.', a: [{add: ['SW3', 'PC3']}, {add: ['L5', 'L6']}, {wait: 800}, {led: ['L6', 'a', 'up']}]},
          {t: '<code>interface g0/2</code> → <code>ip address 192.168.30.1 255.255.255.0</code> → <code>no shutdown</code>.', a: [{hi: 'R1'}, {tag: ['R1', 'g2', 'G0/2: 192.168.30.1']}, {led: ['L5', 'a', 'up']}, {led: ['L5', 'b', 'stp']}, {wait: 900}, {led: ['L5', 'b', 'up']}]},
          {t: 'PC3 ga IP va gateway beramiz, keyin <code>ping 192.168.30.1</code>.', a: [{tag: ['PC3', '192.168.30.10']}, {pkt: {p: ['PC3', 'SW3', 'R1'], back: true, l: 'ping'}}, {say: ['PC3', 'Reply from 192.168.30.1', 'ok']}]},
          {t: 'Bonus: PC3 dan PC1 ga ham ping o‘tadi. Router endi <b>uchta</b> tarmoqni bog‘laydi.', a: [{pkt: {p: ['PC3', 'SW3', 'R1', 'SW1', 'PC1'], back: true, l: 'ping'}}]}
        ]
      },
      cli: [
        {title: 'R1: G0/2 ni sozlash va saqlash', dev: 'R1', end: 'R1#', lines: [
          {p: 'R1>', c: 'enable'},
          {p: 'R1#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'R1(config)#', c: 'interface GigabitEthernet0/2', n: 'Uchinchi interfeys'},
          {p: 'R1(config-if)#', c: 'description OQITUVCHILAR'},
          {p: 'R1(config-if)#', c: 'ip address 192.168.30.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/2')},
          {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'R1#', c: 'show ip interface brief', n: 'Uchta interfeys ham up/up', o: O.brief([
            ['GigabitEthernet0/0', '192.168.10.1', 'manual', 'up', 'up'],
            ['GigabitEthernet0/1', '192.168.20.1', 'manual', 'up', 'up'],
            ['GigabitEthernet0/2', '192.168.30.1', 'manual', 'up', 'up'],
            ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']])},
          {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
        ]}
      ]
    }
  },

  quiz: [
    {q: 'Yangi Cisco routerda interfeyslar qanday holatda bo‘ladi?', a: ['up / up', 'administratively down', 'Avtomatik IP olgan', 'down / up'], c: 1, w: 'Router interfeyslari odatda o‘chiq bo‘ladi va <code>no shutdown</code> bilan yoqiladi.'},
    {q: '<code>GigabitEthernet0/1</code> nomidagi <b>0</b> va <b>1</b> nimani bildiradi?', a: ['Tarmoq va xost raqami', 'VLAN va port', 'Slot va port raqami', 'Tezlik va rejim'], c: 2, w: 'Nom tuzilishi: tur + slot/port. Hisoblash 0 dan boshlanadi.'},
    {q: 'Interfeysni yoqadigan buyruq qaysi?', a: ['<code>enable</code>', '<code>no shutdown</code>', '<code>interface up</code>', '<code>start</code>'], c: 1, w: '<code>enable</code> — imtiyozli rejimga o‘tish, interfeysni yoqmaydi.'},
    {q: '<code>ip address</code> buyrug‘i qaysi promptda yoziladi?', a: ['<code>R1&gt;</code>', '<code>R1#</code>', '<code>R1(config)#</code>', '<code>R1(config-if)#</code>'], c: 3, w: 'Avval <code>interface ...</code> bilan interfeys rejimiga kiriladi.'},
    {q: 'Barcha interfeyslarning IP manzili va holatini qisqa jadvalda qaysi buyruq ko‘rsatadi?', a: ['<code>show ip interface brief</code>', '<code>show version</code>', '<code>ipconfig</code>', '<code>show clock</code>'], c: 0, w: '<code>ipconfig</code> — kompyuter buyrug‘i, routerda ishlamaydi.'},
    {q: '<code>G0/0</code> = <code>192.168.10.1/24</code>. <code>G0/1</code> ga qaysi manzilni berib <b>bo‘lmaydi</b>?', a: ['<code>192.168.20.1</code>', '<code>192.168.10.2</code>', '<code>10.0.0.1</code>', '<code>172.16.0.1</code>'], c: 1, w: '192.168.10.2 ham 192.168.10.0/24 tarmog‘ida. Router «overlaps» xatosini beradi.'},
    {q: 'Status <code>administratively down</code> nimani bildiradi?', a: ['Kabel uzilgan', 'IP manzil noto‘g‘ri', 'Interfeys <code>shutdown</code> bilan o‘chirilgan', 'Router o‘chiq'], c: 2, w: 'Administrator (yoki zavod sozlamasi) uni o‘chirgan. Yechim: <code>no shutdown</code>.'},
    {q: 'Status <code>down</code>, Protocol <code>down</code> bo‘lsa, birinchi navbatda nimani tekshirasiz?', a: ['Kabel va qarshi tomondagi qurilmani', 'Routerning nomini', 'Parolni', 'DNS serverni'], c: 0, w: 'Interfeys yoqilgan, lekin fizik signal yo‘q.'},
    {q: 'Router o‘chib-yonganda sozlama yo‘qolmasligi uchun nima qilinadi?', a: ['<code>exit</code>', '<code>end</code>', '<code>copy running-config startup-config</code>', '<code>show running-config</code>'], c: 2, w: 'running-config (RAM) → startup-config (NVRAM).'},
    {q: '<code>G0/0/1</code> ko‘rinishidagi uch qismli nom qaysi routerda uchraydi?', a: ['1941', '2911', '4331', '2960'], c: 2, w: '4331 da slot/modul/port. 2960 esa switch.'}
  ]
};
}
