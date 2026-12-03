// 14-dars: DHCP asoslari
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .1, y: .18, tag: {ip: 'IP: yo‘q'}},
  {id: 'PC2', t: 'pc', x: .1, y: .5, tag: {ip: 'IP: yo‘q'}},
  {id: 'PC3', t: 'pc', x: .1, y: .82, tag: {ip: 'IP: yo‘q'}},
  {id: 'SW1', t: 'switch', x: .42, y: .5},
  {id: 'R1', t: 'router', x: .72, y: .3, up: 1, n: 'R1 (DHCP server)', tag: {_: 'G0/0: 192.168.10.1'}},
  {id: 'SRV', t: 'server', x: .72, y: .78, n: 'Server', tag: {ip: '192.168.10.5 (statik)'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['PC3', 'Fa0'], b: ['SW1', 'Fa0/3']},
  {id: 'L4', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L5', a: ['SW1', 'Fa0/24'], b: ['SRV', 'Fa0']}
];
const SZ = {hh: 440, mh: 680};
const bc = (lab) => [{pkt: {p: ['PC1', 'SW1'], c: 'arp', l: lab}}, {pkt: {p: ['SW1', 'R1'], c: 'arp', l: lab}}, {pkt: {p: ['SW1', 'PC2'], c: 'arp', l: lab}}];

const DHCP = [
  {p: 'R1(config)#', c: 'ip dhcp excluded-address 192.168.10.1 192.168.10.10', n: '.1–.10 tarqatilmaydi (router, server, printer uchun)'},
  {p: 'R1(config)#', c: 'ip dhcp pool LAN10', n: 'Hovuz (pool) yaratish', o: ''},
  {p: 'R1(dhcp-config)#', c: 'network 192.168.10.0 255.255.255.0', n: 'Qaysi tarmoqdan manzil beriladi'},
  {p: 'R1(dhcp-config)#', c: 'default-router 192.168.10.1', n: 'Kompyuterlarga gateway'},
  {p: 'R1(dhcp-config)#', c: 'dns-server 192.168.10.5', n: 'Kompyuterlarga DNS server'},
  {p: 'R1(dhcp-config)#', c: 'exit'}
];
const RENEW = (ip) => '\n   IP Address......................: ' + ip + '\n   Subnet Mask.....................: 255.255.255.0\n   Default Gateway.................: 192.168.10.1\n   DNS Server......................: 192.168.10.5';
const BIND = rows => 'IP address       Client-ID/              Lease expiration        Type\n                 Hardware address\n' + rows.map(r => r[0].padEnd(17) + r[1].padEnd(25) + '--                     Automatic').join('\n');

COURSE.lessons[14] = {
  lead: '30 ta kompyuterga birma-bir IP, maska, gateway va DNS yozish — uzoq va xatoga boy ish. <b>DHCP</b> buni avtomatik qiladi: kompyuter yoqiladi, «Menga manzil bering!» deydi va bir soniyada barcha sozlamani oladi. Bugun routerni DHCP server qilamiz.',
  goals: [
    'DHCP nima uchun kerakligini va <b>DORA</b> jarayonini tushuntirasiz',
    'Routerda DHCP hovuzi (pool) va istisno manzillarni sozlaysiz',
    'Kompyuterni DHCP ga o‘tkazib, olingan sozlamani tekshirasiz',
    '<code>169.254.x.x</code> manzil nimani bildirishini bilasiz'
  ],
  analogy: {t: 'O‘xshatish: mehmonxona qabulxonasi', p: 'Mehmonxonaga kelgan mehmon xonani o‘zi tanlamaydi: qabulxonaga boradi va kalit oladi. Qabulxona qaysi xonalar bo‘shligini biladi, bir xonani ikki kishiga bermaydi va ba’zi xonalarni (xodimlar uchun) hech kimga bermaydi. <b>DHCP server</b> — qabulxona, <b>IP manzil</b> — kalit, <b>istisno manzillar</b> — xodimlar xonalari.'},

  scenes: [
    {
      title: 'DORA: to‘rt qadamda manzil olish',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
      steps: [
        {t: 'PC1 ning IP Configuration oynasida <b>DHCP</b> tanlandi. PC1 da hali manzil yo‘q, u DHCP server qayerdaligini ham bilmaydi.', a: [{hi: 'PC1'}]},
        {t: '<b>D — Discover</b>: PC1 butun tarmoqqa (broadcast) baqiradi: «DHCP server bormi?»', a: bc('Discover').concat([{say: ['PC1', 'Kim DHCP server?']}])},
        {t: '<b>O — Offer</b>: R1 javob beradi: «Senga 192.168.10.11 ni taklif qilaman».', a: [{pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: 'Offer'}}, {say: ['R1', 'Taklif: 192.168.10.11']}]},
        {t: '<b>R — Request</b>: PC1 rozilik bildiradi: «Shu manzilni olaman».', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], c: 'arp', l: 'Request'}}]},
        {t: '<b>A — Acknowledge</b>: R1 tasdiqlaydi va sozlamalarni beradi: IP, maska, gateway, DNS.', a: [{pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: 'Ack'}}, {tag: ['PC1', 'ip', '192.168.10.11']}, {say: ['PC1', 'DHCP request successful.', 'ok']}]}
      ]
    },
    {
      title: 'Hovuz va istisno manzillar',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
      steps: [
        {t: 'R1 dagi hovuz: <code>192.168.10.0/24</code>. Lekin <code>.1</code>–<code>.10</code> <b>istisno</b>: ular router, server va printerlar uchun saqlab qo‘yilgan.', a: [{hi: 'R1'}, {say: ['R1', 'Beraman: .11 … .254']}]},
        {t: 'Serverda manzil <b>qo‘lda</b> yozilgan (192.168.10.5). Serverlar manzili o‘zgarmasligi kerak.', a: [{hi: 'SRV'}]},
        {t: 'PC1 birinchi bo‘sh manzilni oldi: <code>.11</code>.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: '.11'}}, {tag: ['PC1', 'ip', '192.168.10.11']}]},
        {t: 'PC2 — <code>.12</code>, PC3 — <code>.13</code>. Hech kimga bir xil manzil berilmaydi.', a: [{pkt: {p: ['PC2', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC2'], c: 'rep', l: '.12'}}, {tag: ['PC2', 'ip', '192.168.10.12']}, {pkt: {p: ['PC3', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC3'], c: 'rep', l: '.13'}}, {tag: ['PC3', 'ip', '192.168.10.13']}]},
        {t: 'Hammasi gateway va DNS ni ham oldi: PC3 serverga ping qila oladi.', a: [{pkt: {p: ['PC3', 'SW1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC3', 'Reply from 192.168.10.5', 'ok']}]}
      ]
    },
    {
      title: 'DHCP server javob bermasa',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs({R1: {n: 'R1 (pool yo‘q)'}}),
      steps: [
        {t: 'R1 da hovuz sozlanmagan. PC1 DHCP ga o‘tkazildi.', a: [{hi: 'R1'}]},
        {t: 'PC1 Discover yuboradi… hech kim javob bermaydi.', a: bc('Discover').concat([{say: ['R1', 'Pool yo‘q…', 'err']}])},
        {t: 'Packet Tracer: <code>DHCP request failed.</code> Kompyuter o‘ziga <code>169.254.x.x</code> manzil qo‘yadi (APIPA). Bu manzil bilan hech kimga ulanib bo‘lmaydi.', a: [{tag: ['PC1', 'ip', '169.254.17.42']}, {say: ['PC1', 'DHCP request failed.', 'err']}]},
        {t: 'Hovuz sozlandi. PC1 da DHCP ni qayta bosamiz (yoki <code>ipconfig /renew</code>) — manzil olindi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: 'Ack'}}, {tag: ['PC1', 'ip', '192.168.10.11']}, {say: ['PC1', 'DHCP request successful.', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>DHCP nima?</h3>
<p><b>DHCP</b> (Dynamic Host Configuration Protocol) — kompyuterlarga tarmoq sozlamalarini <b>avtomatik</b> beradigan xizmat. U beradi:</p>
<ul><li>IP manzil</li><li>maska</li><li>default gateway</li><li>DNS server</li></ul>
<p>Uydagi Wi-Fi router ham DHCP server: telefoningiz ulanganda manzilni shundan oladi.</p>
</section>
<section><h3>Nima uchun kerak?</h3>
<ul><li>Vaqt tejaladi: 30 ta kompyuterni qo‘lda sozlash shart emas.</li><li>Xato kamayadi: bir xil IP yoki xato gateway yozilmaydi.</li><li>Noutbuk va telefonlar boshqa tarmoqqa ko‘chganda ham ishlaydi.</li></ul>
<p class="key">Router, server, printer kabi qurilmalarga manzil <b>qo‘lda</b> (statik) beriladi va ular hovuzdan istisno qilinadi.</p>
</section>
<section class="wide"><h3>DORA jarayoni</h3>
<div class="tbl"><table><thead><tr><th>Qadam</th><th>Kimdan → kimga</th><th>Ma’nosi</th></tr></thead><tbody>
<tr><td><b>D</b>iscover</td><td>PC → hammaga (broadcast)</td><td>«DHCP server bormi?»</td></tr>
<tr><td><b>O</b>ffer</td><td>Server → PC</td><td>«Senga mana bu manzilni taklif qilaman»</td></tr>
<tr><td><b>R</b>equest</td><td>PC → server</td><td>«Shu manzilni olaman»</td></tr>
<tr><td><b>A</b>cknowledge</td><td>Server → PC</td><td>«Tasdiqlayman, mana barcha sozlamalar»</td></tr></tbody></table></div>
<p>Discover — broadcast, chunki PC da hali manzil yo‘q va server qayerdaligini bilmaydi. Shuning uchun DHCP server odatda shu LAN ichida bo‘ladi (boshqa LAN uchun DHCP — 20-darsda).</p>
</section>
<section><h3>Routerda DHCP sozlash</h3>
<ol><li><code>ip dhcp excluded-address 192.168.10.1 192.168.10.10</code> — tarqatilmaydigan manzillar.</li><li><code>ip dhcp pool LAN10</code> — hovuz nomi; belgi <code>(dhcp-config)#</code> ga o‘zgaradi.</li><li><code>network 192.168.10.0 255.255.255.0</code></li><li><code>default-router 192.168.10.1</code> — gateway.</li><li><code>dns-server 192.168.10.5</code></li></ol>
<p>Tekshirish: <code>show ip dhcp binding</code> — kimga qaysi manzil berilgan.</p>
</section>
<section><h3>Serverda DHCP (Packet Tracer)</h3>
<p>Server → <b>Services</b> → <b>DHCP</b> → <b>On</b>. Maydonlar: Default Gateway, DNS Server, Start IP Address, Subnet Mask, Maximum Number of Users. Keyin <b>Save</b>. Serverning o‘z manzili statik bo‘lishi kerak.</p>
<p>Bir tarmoqda faqat <b>bitta</b> DHCP server bo‘lgani yaxshi, aks holda kompyuterlar har xil sozlama olishi mumkin.</p>
</section>
<section><h3>Kompyuter tomonda</h3>
<ul><li>Desktop → IP Configuration → <b>DHCP</b>. Oynada <code>DHCP request successful.</code> chiqadi.</li><li>Command Prompt: <code>ipconfig /renew</code> — manzilni qayta so‘rash, <code>ipconfig /release</code> — manzildan voz kechish.</li></ul>
</section>
<section><h3>169.254.x.x — xavf belgisi</h3>
<p>Kompyuter DHCP serverdan javob olmasa, o‘ziga <code>169.254.x.x</code> manzil qo‘yadi (<b>APIPA</b>). Bu manzil bilan na gatewayga, na boshqa tarmoqqa chiqib bo‘ladi.</p>
<p class="key">ipconfig da 169.254 ko‘rdingizmi? DHCP server, hovuz va kabelni tekshiring.</p>
</section>`,

  cli: [
    {title: '1. R1: DHCP serverni sozlash', p: 'R1 ning <code>G0/0</code> porti allaqachon <code>192.168.10.1</code> bilan sozlangan va yoqilgan.', dev: 'R1', end: 'R1#', lines: [
      {p: 'R1>', c: 'enable'},
      {p: 'R1#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'}
    ].concat(DHCP, [
      {p: 'R1(config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
      {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
    ])},
    {title: '2. PC1: manzilni olish', p: 'Avval Desktop → IP Configuration → <b>DHCP</b> ni tanlang yoki buyruq bilan so‘rang.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig /renew', n: 'DHCP dan manzil so‘rash', o: RENEW('192.168.10.11')},
      {p: 'C:\\>', c: 'ping 192.168.10.1', n: 'Gateway ham kelganini tekshirish', o: O.ping('192.168.10.1', 255)}
    ]},
    {title: '3. R1: kimga nima berildi', dev: 'R1', end: 'R1#', lines: [
      {p: 'R1>', c: 'enable'},
      {p: 'R1#', c: 'show ip dhcp binding', n: 'Berilgan manzillar va MAC lar', o: BIND([['192.168.10.11', '0001.C94A.1A01'], ['192.168.10.12', '0002.1640.2B02'], ['192.168.10.13', '00D0.BA8E.3C03']])}
    ]}
  ],

  mistakes: [
    ['PC da <code>169.254.x.x</code>', 'DHCP server javob bermadi: pool yo‘q, router porti o‘chiq yoki kabel', 'Routerda <code>show running-config</code>, portda <code>no shutdown</code>'],
    ['PC manzil oldi, lekin boshqa tarmoqqa chiqolmaydi', 'Hovuzda <code>default-router</code> yozilmagan', 'Hovuzga <code>default-router 192.168.10.1</code>'],
    ['PC ga routerning o‘z manzili (.1) berildi va to‘qnashuv', '<code>excluded-address</code> yozilmagan', 'Statik manzillarni istisno qiling'],
    ['<code>network</code> buyrug‘i ishlamaydi', 'Hovuz rejimida emassiz', 'Avval <code>ip dhcp pool LAN10</code>, belgi <code>(dhcp-config)#</code>'],
    ['Serverning manzili har kuni o‘zgaradi', 'Serverga ham DHCP qo‘yilgan', 'Serverga statik IP'],
    ['Hovuzdagi tarmoq router porti tarmog‘idan farq qiladi', 'Router bu hovuzdan shu LAN ga manzil bera olmaydi', '<code>network</code> — router porti turgan tarmoq']
  ],

  practice: {
    title: 'Kompyuter sinfi uchun DHCP',
    html: `<p><b>Vaziyat:</b> Kompyuter sinfida 3 ta PC, 1 ta printer va 1 ta server bor. Router <code>G0/0</code> = <code>192.168.50.1/24</code>.</p>
<ol><li>Topologiyani quring va R1 ning G0/0 portini sozlang.</li><li>Server va printerga statik manzil bering: server <code>192.168.50.5</code>, printer <code>192.168.50.6</code> (gateway 192.168.50.1).</li><li>R1 da DHCP: <code>.1</code>–<code>.20</code> istisno, hovuz nomi <code>SINF</code>, gateway <code>192.168.50.1</code>, DNS <code>192.168.50.5</code>.</li><li>Uchala PC ni DHCP ga o‘tkazing. Har biri qanday manzil oldi?</li><li>R1 da <code>show ip dhcp binding</code>.</li><li>PC1 dan printer va serverga ping yuboring.</li></ol>`,
    sol: {
      html: `<h4>Javob</h4><ul><li>PC lar <code>192.168.50.21</code>, <code>.22</code>, <code>.23</code> ni oladi (istisnodan keyingi birinchi bo‘sh manzillar).</li><li><code>show ip dhcp binding</code> da 3 ta qator.</li><li>Ping’lar ishlaydi.</li></ul>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(),
        devs: devs({R1: {tag: {_: 'G0/0: 192.168.50.1'}}, SRV: {tag: {ip: '192.168.50.5'}}}),
        steps: [
          {t: 'Router sozlangan, server statik <code>192.168.50.5</code>.', a: [{hi: ['R1', 'SRV']}]},
          {t: 'R1 da hovuz <code>SINF</code>: .1–.20 istisno.', a: [{say: ['R1', 'Beraman: .21 … .254']}]},
          {t: 'PC lar DHCP ga o‘tkazildi va navbat bilan manzil oldi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: '.21'}}, {tag: ['PC1', 'ip', '192.168.50.21']}, {tag: ['PC2', 'ip', '192.168.50.22']}, {tag: ['PC3', 'ip', '192.168.50.23']}]},
          {t: 'PC1 → server: ishlaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.50.5', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: to‘liq sozlash', dev: 'Router', end: 'R1#', lines: [
          {p: 'Router>', c: 'enable'},
          {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'Router(config)#', c: 'hostname R1'},
          {p: 'R1(config)#', c: 'interface GigabitEthernet0/0', alt: ['int g0/0']},
          {p: 'R1(config-if)#', c: 'ip address 192.168.50.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/0')},
          {p: 'R1(config-if)#', c: 'exit'},
          {p: 'R1(config)#', c: 'ip dhcp excluded-address 192.168.50.1 192.168.50.20'},
          {p: 'R1(config)#', c: 'ip dhcp pool SINF'},
          {p: 'R1(dhcp-config)#', c: 'network 192.168.50.0 255.255.255.0'},
          {p: 'R1(dhcp-config)#', c: 'default-router 192.168.50.1'},
          {p: 'R1(dhcp-config)#', c: 'dns-server 192.168.50.5'},
          {p: 'R1(dhcp-config)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'},
          {p: 'R1#', c: 'show ip dhcp binding', o: BIND([['192.168.50.21', '0001.C94A.1A01'], ['192.168.50.22', '0002.1640.2B02'], ['192.168.50.23', '00D0.BA8E.3C03']])}
        ]}
      ]
    }
  },

  homework: {
    title: 'DHCP ni server orqali',
    html: `<ol><li>Amaliy topshiriqdagi tarmoqda routerdagi hovuzni o‘chiring: <code>no ip dhcp pool SINF</code>.</li><li>Shu vazifani <b>Server</b> bajarsin: Services → DHCP → On. To‘ldiring: Default Gateway <code>192.168.50.1</code>, DNS <code>192.168.50.5</code>, Start IP <code>192.168.50.100</code>, Mask <code>255.255.255.0</code>, Maximum Users <code>50</code> → Save.</li><li>PC larda DHCP ni qayta bosing. Endi qanday manzillar olindi?</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>DORA ning har bir harfini va kim kimga yuborishini yozing.</li><li>Nima uchun Discover broadcast bo‘ladi?</li><li>Bir tarmoqda ikkita DHCP server ishlasa, nima bo‘lishi mumkin?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>PC lar <code>192.168.50.100</code>, <code>.101</code>, <code>.102</code> manzillarini oladi.</li></ul>
<ol><li>Discover (PC → hammaga), Offer (server → PC), Request (PC → server), Acknowledge (server → PC).</li><li>PC da hali IP yo‘q va u serverning manzilini bilmaydi: hammaga so‘rashdan boshqa yo‘l yo‘q.</li><li>Kompyuterlar qaysi server birinchi javob bersa, o‘shandan oladi: har xil gateway yoki bir-biriga to‘g‘ri kelmaydigan manzillar olinishi mumkin.</li></ol>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, links: links(),
        devs: devs({R1: {n: 'R1', tag: {_: 'G0/0: 192.168.50.1'}}, SRV: {n: 'Server (DHCP)', tag: {ip: '192.168.50.5'}}}),
        steps: [
          {t: 'Endi DHCP xizmatini <b>server</b> beradi.', a: [{hi: 'SRV'}, {say: ['SRV', 'DHCP: On, start .100']}]},
          {t: 'PC1 Discover yuboradi, server javob beradi.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], c: 'arp', l: 'Discover'}}, {pkt: {p: ['SRV', 'SW1', 'PC1'], c: 'rep', l: 'Offer'}}, {pkt: {p: ['PC1', 'SW1', 'SRV'], c: 'arp', l: 'Request'}}, {pkt: {p: ['SRV', 'SW1', 'PC1'], c: 'rep', l: 'Ack'}}, {tag: ['PC1', 'ip', '192.168.50.100']}]},
          {t: 'PC2 va PC3 ham oldi.', a: [{tag: ['PC2', 'ip', '192.168.50.101']}, {tag: ['PC3', 'ip', '192.168.50.102']}, {say: ['SRV', '3 ta manzil berildi', 'ok']}]}
        ]
      }
    }
  },

  quiz: [
    {q: 'DHCP nima qiladi?', a: ['Saytlarni ochadi', 'Kompyuterlarga IP sozlamalarini avtomatik beradi', 'Paketlarni shifrlaydi', 'MAC jadvalini to‘ldiradi'], c: 1},
    {q: 'DHCP kompyuterga nimalarni beradi?', a: ['Faqat IP', 'IP, maska, gateway, DNS', 'Faqat MAC', 'Parol'], c: 1},
    {q: 'DORA ning birinchi qadami?', a: ['Offer', 'Request', 'Discover', 'Acknowledge'], c: 2},
    {q: 'Discover xabari kimga yuboriladi?', a: ['Faqat routerga', 'Hammaga (broadcast)', 'DNS serverga', 'Hech kimga'], c: 1},
    {q: 'Qaysi buyruq manzillarni tarqatishdan chiqarib qo‘yadi?', a: ['<code>ip dhcp pool</code>', '<code>ip dhcp excluded-address</code>', '<code>default-router</code>', '<code>no shutdown</code>'], c: 1},
    {q: 'Hovuzda kompyuterlarga gatewayni qaysi buyruq beradi?', a: ['<code>gateway 192.168.10.1</code>', '<code>default-router 192.168.10.1</code>', '<code>ip route 0.0.0.0</code>', '<code>dns-server</code>'], c: 1},
    {q: 'PC da <code>169.254.23.7</code> manzil. Bu nimani bildiradi?', a: ['DHCP to‘g‘ri ishladi', 'DHCP serverdan javob kelmadi', 'Bu Internet manzil', 'Gateway manzili'], c: 1},
    {q: 'Qaysi qurilmaga statik (qo‘lda) IP berish kerak?', a: ['O‘quvchi noutbuki', 'Server', 'Telefon', 'Mehmon kompyuteri'], c: 1},
    {q: 'Berilgan manzillarni routerda qaysi buyruq ko‘rsatadi?', a: ['<code>show ip route</code>', '<code>show ip dhcp binding</code>', '<code>show mac address-table</code>', '<code>show version</code>'], c: 1},
    {q: 'PC da manzilni qayta so‘rash buyrug‘i?', a: ['<code>ipconfig /renew</code>', '<code>ping /dhcp</code>', '<code>dhcp start</code>', '<code>tracert</code>'], c: 0}
  ]
};
}
