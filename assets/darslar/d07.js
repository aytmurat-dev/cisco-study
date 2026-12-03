// 7-dars: Default gateway va ping
{
const O = COURSE.out;

// Bitta LAN + router + boshqa tarmoqdagi server. Router o‘qituvchi tomonidan sozlangan.
const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .08, y: .25, tag: {ip: '192.168.1.10', gw: 'GW 192.168.1.1'}},
  {id: 'PC2', t: 'pc', x: .08, y: .75, tag: {ip: '192.168.1.11', gw: 'GW 192.168.1.1'}},
  {id: 'SW1', t: 'switch', x: .3, y: .5},
  {id: 'R1', t: 'router', x: .56, y: .5, tag: {g0: 'G0/0: 192.168.1.1', g1: 'G0/1: 192.168.2.1'}},
  {id: 'SRV', t: 'server', x: .9, y: .5, n: 'Server', tag: {ip: '192.168.2.10', gw: 'GW 192.168.2.1'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L4', k: 'x', a: ['R1', 'G0/1'], b: ['SRV', 'Fa0']}
];
const zones = () => [
  {id: 'Z1', x: .01, y: .03, w: .44, h: .94, n: '192.168.1.0/24', c: 'a'},
  {id: 'Z2', x: .7, y: .03, w: .29, h: .94, n: '192.168.2.0/24', c: 'b'}
];
const SZ = {hh: 420, mh: 680};
const UNR = (ip, gw) => '\nPinging ' + ip + ' with 32 bytes of data:\n\n' + Array(4).fill('Reply from ' + gw + ': Destination host unreachable.').join('\n') + '\n\nPing statistics for ' + ip + ':\n    Packets: Sent = 4, Received = 0, Lost = 4 (100% loss),';

COURSE.lessons[7] = {
  lead: 'Kompyuter o‘z tarmog‘idan tashqariga chiqishi uchun «eshik» kerak. Bu eshik — <b>default gateway</b>. Bugun gatewayni sozlaymiz va <b>ping</b> natijalarini o‘qib, muammo qayerdaligini aniqlashni o‘rganamiz.',

  need: [[3, 'bitta tarmoqmi yoki har xilmi?'], [6, 'router va interfeys']],

  goals: [
    'Default gateway nima ekanini va qaysi manzil yozilishini bilasiz',
    'Kompyuter va serverga gateway yozasiz',
    'Ping javoblarini farqlaysiz: <code>Reply</code>, <code>Request timed out</code>, <code>unreachable</code>',
    '«Ping zinapoyasi» bilan muammo qayerdaligini topasiz'
  ],

  result: 'boshqa tarmoqdagi serverga yetadigan kompyuterlar va to‘ldirilgan diagnostika jadvali.',

  analogy: {t: 'O‘xshatish: maktab darvozasi', p: 'Sinfdoshingizga biror narsa berish uchun shunchaki uning partasiga borasiz. Boshqa maktabdagi do‘stingizga berish uchun esa <b>darvozadan</b> chiqishingiz kerak. Darvoza qayerdaligini bilmasangiz, maktab hovlisidan chiqa olmaysiz. Kompyuter uchun darvoza — <b>default gateway</b>, ya’ni routerning shu tarmoqqa qaragan porti.'},

  steps: [
    {t: 'Tashqariga chiqadigan eshik: default gateway', sc: 0,
      h: `<p>Kompyuter har bir paketdan oldin o‘ziga savol beradi: «Bu manzil mening tarmog‘imdami?»</p>
<ul><li><b>Ha</b> — paket switch orqali to‘g‘ri qo‘shniga boradi.</li><li><b>Yo‘q</b> — paket <b>default gateway</b>ga topshiriladi.</li></ul>
<p>Default gateway — routerning <b>shu tarmoqqa ulangan interfeysi</b>ning IP manzili. Bu darsda router tayyor sozlangan. Uni o‘zimiz sozlashni 8-darsda o‘rganamiz.</p>`,
      k: 'O‘z tarmog‘i uchun gateway kerak emas. Boshqa tarmoq uchun gateway <b>shart</b>.',
      q: {q: 'PC1 da gateway yozilmagan. U o‘z LAN idagi PC2 ga ping qila oladimi?', a: ['Ha', 'Yo‘q'], c: 0, w: 'PC2 shu tarmoqda, paket routerga bormaydi.'}},
    {t: 'Qaysi manzilni gateway qilib yozamiz?',
      h: `<p>Kompyuterda: <b>Desktop → IP Configuration → Default Gateway</b>. Uchta qoida:</p>
<ol><li>Gateway kompyuter bilan <b>bitta tarmoqda</b> bo‘ladi.</li><li>Bitta LAN dagi hamma qurilmaga <b>bir xil</b> gateway yoziladi.</li><li>Serverga ham gateway kerak: aks holda u javobni boshqa tarmoqqa qaytara olmaydi.</li></ol>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>To‘g‘ri gateway</th></tr></thead><tbody>
<tr><td>PC1</td><td><b>192.168.1</b>.10</td><td><b>192.168.1</b>.1 (R1 G0/0)</td></tr>
<tr><td>Server</td><td><b>192.168.2</b>.10</td><td><b>192.168.2</b>.1 (R1 G0/1)</td></tr></tbody></table></div>`,
      k: 'Gatewayni tekshirish: tarmoq qismi kompyuterniki bilan bir xilmi?',
      q: {q: 'PC manzili <code>10.0.4.15/24</code>. Qaysi gateway to‘g‘ri bo‘lishi mumkin?', a: ['<code>10.0.5.1</code>', '<code>10.0.4.1</code>', '<code>192.168.1.1</code>'], c: 1, w: 'Faqat u 10.0.4 tarmog‘ida.'}},
    {t: 'Ping javobini o‘qiymiz', sc: 1, cli: 1,
      h: `<p>Ping faqat «ishladi» yoki «ishlamadi» demaydi. Javob matni muammoning joyini ham aytadi:</p>
<div class="tbl"><table><thead><tr><th>Javob</th><th>Ma’nosi</th><th>Nimani tekshirasiz</th></tr></thead><tbody>
<tr><td><code>Reply from 192.168.2.10</code></td><td>Aloqa bor</td><td>—</td></tr>
<tr><td><code>Request timed out.</code></td><td>Hech kim javob bermadi</td><td>Kabel, IP, ikkala tomondagi gateway</td></tr>
<tr><td><code>Destination host unreachable.</code></td><td>Router bu tarmoqqa yo‘l bilmaydi</td><td>Manzilni to‘g‘ri yozdingizmi?</td></tr></tbody></table></div>
<p>Boshqa tarmoqqa <b>birinchi</b> so‘rov yo‘qolishi mumkin: router qabul qiluvchining MAC manzilini so‘rayotgan (ARP) bo‘ladi. Keyingi so‘rovlar o‘tsa, hammasi joyida.</p>`,
      k: 'Javob <b>kimdan</b> kelganiga qarang: <code>Reply from 192.168.1.1: … unreachable</code> — bu routerning gapi.',
      q: {q: 'Birinchi so‘rov <code>Request timed out.</code>, qolgan uchtasi <code>Reply</code>. Nima qilasiz?', a: ['Kabelni almashtiraman', 'Hech narsa: aloqa ishlayapti'], c: 1, w: 'Birinchisi ARP sababli yo‘qolgan.'}},
    {t: 'Ping zinapoyasi: muammoni topish usuli', sc: 2, cli: 0,
      h: `<p>Uzoq serverga birdaniga ping qilmang. Yaqindan boshlab, pog‘onama-pog‘ona uzoqlashing: <b>o‘zim → qo‘shni → gateway → routerning narigi porti → manzil</b>.</p>
<p>Javobdagi <b>TTL</b> soni paket nechta routerdan o‘tganini ko‘rsatadi. Packet Tracer kompyuterlari 128 dan boshlaydi, har bir router 1 ni ayiradi. Router o‘zi javob bersa, 255 bo‘ladi.</p>
<div class="tbl"><table><thead><tr><th>TTL</th><th>Javob kimdan</th></tr></thead><tbody><tr><td>128</td><td>o‘z LAN imdagi kompyuter</td></tr><tr><td>127</td><td>bitta router ortidagi kompyuter</td></tr><tr><td>255</td><td>routerning o‘zi</td></tr></tbody></table></div>`,
      k: 'Qaysi pog‘onada to‘xtasa, muammo <b>o‘sha yerda</b>.',
      q: {q: 'Qo‘shni javob beradi, gateway javob bermaydi. Muammo qayerda?', a: ['Serverda', 'Switch va router orasida yoki router interfeysida', 'PC ning tarmoq kartasida'], c: 1, w: 'Qo‘shnigacha hammasi ishlayapti, gatewayda to‘xtadi.'}}
  ],

  scenes: [
    {
      title: 'Gatewaysiz kompyuter tashqariga chiqolmaydi',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(),
      devs: devs({PC1: {tag: {ip: '192.168.1.10', gw: 'GW: yo‘q'}}}),
      steps: [
        {t: 'Router allaqachon sozlangan: <code>G0/0</code> — 192.168.1.1, <code>G0/1</code> — 192.168.2.1. Server boshqa tarmoqda: 192.168.2.10.', a: [{hi: 'R1'}]},
        {t: 'PC1 da gateway <b>yozilmagan</b>. PC1 serverga ping yuboradi: 192.168.2.10 — begona tarmoq.', a: [{hi: 'PC1'}, {say: ['PC1', 'Begona tarmoq. Eshik qayerda?']}]},
        {t: 'Gateway yo‘q — paket kompyuterdan chiqmaydi.', a: [{pkt: {p: ['PC1'], fail: 1, l: '?'}}, {say: ['PC1', 'Request timed out.', 'err']}]},
        {t: 'PC1 → Desktop → IP Configuration → <b>Default Gateway</b>: <code>192.168.1.1</code>.', a: [{tag: ['PC1', 'gw', 'GW 192.168.1.1']}, {hi: 'PC1'}]},
        {t: 'Endi paket «eshik»ka — routerga boradi, router uni serverga uzatadi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], l: 'ping'}}, {hi: 'SRV'}]},
        {t: 'Server javobini <b>o‘z gatewayi</b> (192.168.2.1) orqali qaytaradi. Javob keldi!', a: [{pkt: {p: ['SRV', 'R1', 'SW1', 'PC1'], c: 'rep', l: 'javob'}}, {say: ['PC1', 'Reply from 192.168.2.10  TTL=127', 'ok']}]}
      ]
    },
    {
      title: 'Ping nima deyapti?',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: '<code>Reply from 192.168.2.10</code> — javob keldi, yo‘l butun.', a: [{pkt: {p: ['PC2', 'SW1', 'R1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC2', 'Reply from …', 'ok']}]},
        {t: '<code>ping 192.168.3.10</code> — bunday tarmoq routerda yo‘q. Paket routergacha boradi…', a: [{pkt: {p: ['PC2', 'SW1', 'R1'], l: 'ping'}}, {hi: 'R1'}, {say: ['R1', '192.168.3.0? Bilmayman']}]},
        {t: '…router o‘zi javob qaytaradi: <code>Reply from 192.168.1.1: Destination host unreachable.</code> — «bu manzilga yo‘l bilmayman».', a: [{pkt: {p: ['R1', 'SW1', 'PC2'], c: 'arp', l: 'yo‘l yo‘q'}}, {say: ['PC2', 'Destination host unreachable.', 'err']}]},
        {t: '<code>Request timed out.</code> — umuman javob kelmadi: qurilma o‘chiq, kabel uzilgan yoki narigi tomonda sozlama xato.', a: [{x: 'SRV'}, {pkt: {p: ['PC2', 'SW1', 'R1', 'SRV'], l: 'ping', fail: 1}}, {say: ['PC2', 'Request timed out.', 'err']}]}
      ]
    },
    {
      title: 'Ping zinapoyasi: yaqindan uzoqqa',
      hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
      steps: [
        {t: '1-pog‘ona: <code>ping 127.0.0.1</code> — kompyuterning o‘zi (tarmoq kartasi va dasturlari ishlayaptimi).', a: [{hi: 'PC1'}, {pkt: {p: ['PC1'], l: '127.0.0.1'}}, {say: ['PC1', 'O‘zim: OK', 'ok']}]},
        {t: '2-pog‘ona: o‘z LAN idagi qo‘shni — PC2.', a: [{pkt: {p: ['PC1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Qo‘shni: OK', 'ok']}]},
        {t: '3-pog‘ona: <b>gateway</b> — 192.168.1.1. Javobda <code>TTL=255</code>: javobni routerning o‘zi berdi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {say: ['PC1', 'Gateway: OK  TTL=255', 'ok']}]},
        {t: '4-pog‘ona: routerning narigi porti — 192.168.2.1.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping 192.168.2.1'}}, {say: ['PC1', 'Narigi port: OK', 'ok']}]},
        {t: '5-pog‘ona: manzil — server. <code>TTL=127</code>: bitta router orqali. Qaysi pog‘onada to‘xtasa, muammo <b>o‘sha yerda</b>.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC1', 'Server: OK  TTL=127', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'PC1: ping zinapoyasi', p: 'PC1 → Desktop → Command Prompt.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'Gateway yozilganmi?', o: O.ipconfig('192.168.1.10', '192.168.1.1')},
      {p: 'C:\\>', c: 'ping 127.0.0.1', n: '1. O‘zim', o: O.ping('127.0.0.1', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: '2. Qo‘shni PC2: TTL=128', o: O.ping('192.168.1.11', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.1', n: '3. Gateway: TTL=255', o: O.ping('192.168.1.1', 255)},
      {p: 'C:\\>', c: 'ping 192.168.2.1', n: '4. Routerning narigi porti', o: O.ping('192.168.2.1', 255)},
      {p: 'C:\\>', c: 'ping 192.168.2.10', n: '5. Server: TTL=127', o: O.ping('192.168.2.10', 127, 1)}
    ]},
    {title: 'PC1: xato manzil va gatewaysiz kompyuter', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.3.10', n: 'Router bu tarmoqni bilmaydi', o: UNR('192.168.3.10', '192.168.1.1')},
      {p: 'C:\\>', c: 'ipconfig', n: 'Gateway o‘chirilgandan keyin: 0.0.0.0', o: O.ipconfig('192.168.1.10')},
      {p: 'C:\\>', c: 'ping 192.168.2.10', n: 'Gatewaysiz: javob yo‘q', o: O.ping('192.168.2.10', 128, 4)}
    ]}
  ],

  mistakes: [
    ['O‘z LAN ga ping bor, serverga yo‘q', 'PC da gateway yozilmagan', '<code>ipconfig</code>: Default Gateway <code>0.0.0.0</code> bo‘lsa, yozing'],
    ['Gatewayga ping bor, serverga <code>Request timed out</code>', 'Serverda gateway yo‘q: so‘rov boradi, javob qaytmaydi', 'Serverning IP Configuration’ini tekshiring'],
    ['<code>Destination host unreachable</code>', 'Manzil xato yozilgan yoki router bunday tarmoqni bilmaydi', 'Manzilni tekshiring'],
    ['Gateway sifatida <code>192.168.2.1</code> yozilgan (PC 192.168.1.10)', 'Gateway PC bilan bir tarmoqda emas', 'Shu LAN ga qaragan port: <code>192.168.1.1</code>'],
    ['Gateway sifatida switch manzili yozilgan', 'Switch boshqa tarmoqqa olib o‘tmaydi', 'Faqat router porti manzili'],
    ['Router va server orasidagi belgilar qizil', 'Router interfeysi yoqilmagan yoki kabel turi noto‘g‘ri', 'Router matnini qayta qo‘ying, kabel — Cross-Over']
  ],

  practice: {
    title: 'Kutubxona serveriga yo‘l',
    html: `<p><b>Vaziyat:</b> kutubxona serveri boshqa tarmoqda. O‘quvchilar unga yetishi kerak.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Ulanish</th><th>IP (maska 255.255.255.0)</th><th>Gateway</th></tr></thead><tbody>
<tr><td>PC1</td><td>SW1 Fa0/1</td><td>192.168.1.10</td><td>?</td></tr><tr><td>PC2</td><td>SW1 Fa0/2</td><td>192.168.1.11</td><td>?</td></tr>
<tr><td>R1 G0/0</td><td>SW1 G0/1</td><td>192.168.1.1</td><td>—</td></tr><tr><td>R1 G0/1</td><td>Server Fa0 (Cross-Over)</td><td>192.168.2.1</td><td>—</td></tr><tr><td>Server</td><td>R1 G0/1</td><td>192.168.2.10</td><td>?</td></tr></tbody></table></div>
<p><b>Routerni tayyorlash:</b> 2911 → CLI → savolga <code>no</code>. Keyin quyidagi matnni nusxalab, CLI oynasiga qo‘ying (<b>Paste</b> tugmasi). Har bir qatorning ma’nosini keyingi darsda o‘rganamiz.</p>
<pre class="code">enable
configure terminal
hostname R1
interface GigabitEthernet0/0
ip address 192.168.1.1 255.255.255.0
no shutdown
interface GigabitEthernet0/1
ip address 192.168.2.1 255.255.255.0
no shutdown
end</pre>`,
    steps: [
      ['Topologiyani jadval bo‘yicha ulang va router matnini qo‘ying.', '30 soniyadan keyin barcha belgilar yashil'],
      ['«?» o‘rniga gatewaylarni toping va qurilmalarga yozing.', 'gateway va IP ning birinchi uchta soni bir xil'],
      ['PC1: <code>ping 127.0.0.1</code>, keyin <code>ping 192.168.1.11</code>.', '<code>Reply</code>, TTL=128'],
      ['PC1: <code>ping 192.168.1.1</code>, keyin <code>ping 192.168.2.1</code>.', '<code>Reply</code>, TTL=255'],
      ['PC1: <code>ping 192.168.2.10</code>.', '<code>Reply</code>, TTL=127 (birinchisi yo‘qolishi mumkin)'],
      ['Serverdagi gatewayni o‘chiring va 5-qadamni takrorlang. Sababini yozing.', '<code>Request timed out.</code>'],
      ['Gatewayni qaytaring, yana ping qiling va faylni saqlang.', 'aloqa tiklandi']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>PC1, PC2 gatewayi — <code>192.168.1.1</code>; Server gatewayi — <code>192.168.2.1</code>.</li><li>Zinapoya: 127.0.0.1 ✓ (TTL 128) · PC2 ✓ (128) · 192.168.1.1 ✓ (255) · 192.168.2.1 ✓ (255) · 192.168.2.10 ✓ (127).</li><li>Server gatewaysiz: <code>Request timed out.</code> So‘rov serverga yetib boradi, lekin server javobni boshqa tarmoqqa qanday qaytarishni bilmaydi.</li></ul>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(),
        devs: devs({PC1: {tag: {ip: '192.168.1.10'}}, PC2: {tag: {ip: '192.168.1.11'}}, SRV: {tag: {ip: '192.168.2.10'}}}),
        steps: [
          {t: 'Gatewaylar hali yozilmagan.', a: []},
          {t: 'PC larga <code>192.168.1.1</code>, serverga <code>192.168.2.1</code>.', a: [{tag: ['PC1', 'gw', 'GW 192.168.1.1']}, {tag: ['PC2', 'gw', 'GW 192.168.1.1']}, {tag: ['SRV', 'gw', 'GW 192.168.2.1']}]},
          {t: 'Ping zinapoyasi: gateway — TTL=255.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {say: ['PC1', 'TTL=255', 'ok']}]},
          {t: 'Server — TTL=127.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC1', 'TTL=127', 'ok']}]},
          {t: 'Server gatewayi o‘chirildi: so‘rov boradi, javob qaytmaydi.', a: [{tag: ['SRV', 'gw', 'GW: yo‘q']}, {pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], l: 'ping'}}, {pkt: {p: ['SRV'], l: '?'}}, {say: ['PC1', 'Request timed out.', 'err']}]},
          {t: 'Gateway qaytarildi — hammasi ishlaydi.', a: [{tag: ['SRV', 'gw', 'GW 192.168.2.1']}, {pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.2.10', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: tayyor sozlama qatorma-qator', dev: 'Router', end: 'R1#', lines: [
          {p: 'Router>', c: 'enable'},
          {p: 'Router#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'Router(config)#', c: 'hostname R1'},
          {p: 'R1(config)#', c: 'interface GigabitEthernet0/0'},
          {p: 'R1(config-if)#', c: 'ip address 192.168.1.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/0')},
          {p: 'R1(config-if)#', c: 'interface GigabitEthernet0/1'},
          {p: 'R1(config-if)#', c: 'ip address 192.168.2.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/1')},
          {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'}
        ]},
        {title: 'PC1: server gatewaysiz bo‘lganda', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'ping 192.168.2.1', n: 'Routergacha yo‘l butun', o: O.ping('192.168.2.1', 255)},
          {p: 'C:\\>', c: 'ping 192.168.2.10', n: 'Javob qaytmaydi', o: O.ping('192.168.2.10', 128, 4)}
        ]}
      ]
    }
  },

  sum: [
    'Default gateway — routerning shu LAN dagi interfeysi manzili.',
    'Gateway kompyuter bilan bitta tarmoqda bo‘lishi shart.',
    'Serverga ham gateway kerak: javob qaytishi uchun.',
    'Ping zinapoyasi: o‘zim → qo‘shni → gateway → narigi port → manzil.'
  ],

  terms: [['Default gateway', 'boshqa tarmoqlarga chiqish manzili'], ['127.0.0.1 (loopback)', 'kompyuterning o‘zi'], ['TTL', 'paketning «umri»: har bir router 1 ga kamaytiradi'], ['Diagnostika', 'muammo joyini tartib bilan aniqlash']],

  quiz: [
    {q: 'Default gateway — bu…', a: ['Switch manzili', 'Kompyuter tashqi tarmoqlarga paket yuboradigan router porti manzili', 'Serverning manzili', 'Broadcast manzil'], c: 1, s: 1, w: 'Kompyuter begona manzilga ketadigan paketni shu yerga topshiradi.'},
    {q: 'PC: 192.168.1.10/24. Qaysi gateway to‘g‘ri?', a: ['192.168.2.1', '192.168.1.1', '255.255.255.0', '192.168.1.255'], c: 1, s: 2, w: 'Faqat u 192.168.1 tarmog‘ida va oddiy host manzili.'},
    {q: 'Gateway yozilmagan kompyuter kimga ping qila oladi?', a: ['Hech kimga', 'Faqat o‘z LAN idagilarga', 'Faqat Internetga', 'Hammaga'], c: 1, s: 1, w: 'O‘z tarmog‘idagilar bilan switch orqali gaplashadi.'},
    {q: '<code>Destination host unreachable</code> javobini kim yuboradi?', a: ['Qabul qiluvchi kompyuter', 'Router (yo‘l bilmasa)', 'Switch', 'Hech kim'], c: 1, s: 3, w: 'Javob boshidagi manzilga qarang: u routerniki.'},
    {q: 'Ping javobida <code>TTL=255</code>. Javobni kim berdi?', a: ['O‘z LAN dagi kompyuter', 'Router', 'Bitta router ortidagi kompyuter', 'Internet'], c: 1, s: 4, w: 'Router javobni TTL=255 bilan yuboradi.'},
    {q: '<code>ping 127.0.0.1</code> nimani tekshiradi?', a: ['Routerni', 'Kompyuterning o‘zini', 'Serverni', 'Internetni'], c: 1, s: 4, w: '127.0.0.1 — kompyuterning o‘zi.'},
    {q: 'Serverga gateway nima uchun kerak?', a: ['Kerak emas', 'Boshqa tarmoqdagi kompyuterlarga javob qaytarish uchun', 'Saytni ochish uchun', 'Kabelni tanlash uchun'], c: 1, s: 2, w: 'Gateway bo‘lmasa, so‘rov boradi, javob qaytmaydi.'},
    {q: 'PC → gateway ping bor, PC → server (boshqa tarmoq) yo‘q. Avval nimani tekshirasiz?', a: ['PC kabelini', 'Serverning IP va gatewayini', 'Switch nomini', 'PC maskasini'], c: 1, s: 4, w: 'Gatewaygacha yo‘l butun, demak muammo undan keyin.'},
    {q: '<code>ipconfig</code> da Default Gateway <code>0.0.0.0</code>. Bu…', a: ['Gateway yozilmagan', 'Gateway to‘g‘ri', 'Router o‘chiq', 'IP manzil yo‘q'], c: 0, s: 2, w: '0.0.0.0 — «berilmagan» degani.'},
    {q: 'Server routerga to‘g‘ridan-to‘g‘ri qaysi kabel bilan ulanadi?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Kerak emas'], c: 1, s: 2, w: 'Server ham kompyuter kabi: PC–Router juftligi Cross-Over (2-dars).'}
  ],

  homework: {
    title: 'Diagnost bo‘lib ko‘ring',
    html: `<p>Har bir holat uchun muammo <b>qayerda</b> ekanini yozing (PC1 = 192.168.1.10, gateway 192.168.1.1, server 192.168.2.10).</p>
<ol><li><code>ping 192.168.1.11</code> ✓, <code>ping 192.168.1.1</code> ✓, <code>ping 192.168.2.10</code> — Request timed out.</li><li><code>ping 192.168.1.11</code> ✓, <code>ping 192.168.1.1</code> — Request timed out.</li><li><code>ping 192.168.20.10</code> — <code>Reply from 192.168.1.1: Destination host unreachable.</code></li><li><code>ipconfig</code>: Default Gateway — <code>0.0.0.0</code>.</li><li><code>ping 127.0.0.1</code> ishlaydi, <code>ping 192.168.1.11</code> — Request timed out, PC1 belgisi qizil.</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li>PC1 tomoni joyida. Muammo <b>server tomonda</b>: serverda gateway yo‘q/xato, server o‘chiq yoki R1–Server kabeli.</li><li>Gatewaygacha yo‘l yo‘q: R1 ning <code>G0/0</code> porti o‘chiq yoki IP xato, yoki SW1–R1 kabeli.</li><li>Javobni router (192.168.1.1) berdi: u <code>192.168.20.0</code> tarmog‘ini bilmaydi. Manzil <b>xato yozilgan</b> — server 192.168.2.10 da. To‘g‘ri manzilga ping qiling.</li><li>Gateway yozilmagan: o‘z LAN idan tashqariga chiqolmaydi.</li><li><b>Fizik</b> muammo: PC1 kabeli uzilgan yoki noto‘g‘ri kabel.</li></ol>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
        steps: [
          {t: '1-holat: PC1 → gateway ✓, server ✗ — muammo router ortida, server tomonda.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], l: 'ping', fail: 1}}, {say: ['SRV', 'Gateway? Kabel?', 'err']}]},
          {t: '2-holat: gatewaygacha ham yo‘q — muammo SW1–R1 yoki R1 ning G0/0 portida.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], l: 'ping', fail: 1}}, {say: ['R1', 'G0/0 o‘chiqmi?', 'err']}]},
          {t: '5-holat: qo‘shniga ham yo‘q, belgi qizil — fizik muammo PC1 ning o‘zida.', a: [{pkt: {p: ['PC1'], l: '?', fail: 1}}, {say: ['PC1', 'Kabelni tekshir!', 'err']}]}
        ]
      }
    }
  }
};
}
