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
  {id: 'L4', a: ['R1', 'G0/1'], b: ['SRV', 'Fa0']}
];
const zones = () => [
  {id: 'Z1', x: .01, y: .03, w: .44, h: .94, n: '192.168.1.0/24', c: 'a'},
  {id: 'Z2', x: .7, y: .03, w: .29, h: .94, n: '192.168.2.0/24', c: 'b'}
];
const SZ = {hh: 420, mh: 680};
const UNR = (ip, gw) => '\nPinging ' + ip + ' with 32 bytes of data:\n\n' + Array(4).fill('Reply from ' + gw + ': Destination host unreachable.').join('\n') + '\n\nPing statistics for ' + ip + ':\n    Packets: Sent = 4, Received = 0, Lost = 4 (100% loss),';

COURSE.lessons[7] = {
  lead: 'Kompyuter o‘z tarmog‘idan tashqariga chiqishi uchun «eshik» kerak. Bu eshik — <b>default gateway</b>. Bugun gatewayni sozlaymiz va <b>ping</b> natijalarini o‘qib, muammo qayerdaligini aniqlashni o‘rganamiz.',
  goals: [
    'Default gateway nima va u qayerga yoziladi — bilasiz',
    'Kompyuter va serverga to‘g‘ri gateway yozasiz',
    'Ping javoblarini (<code>Reply</code>, <code>Request timed out</code>, <code>Destination host unreachable</code>) farqlaysiz',
    '«Ping zinapoyasi» bilan muammoni bosqichma-bosqich topasiz'
  ],
  analogy: {t: 'O‘xshatish: maktab darvozasi', p: 'Sinfdoshingizga biror narsa berish uchun shunchaki uning partasiga borasiz. Boshqa maktabdagi do‘stingizga berish uchun esa <b>darvozadan</b> chiqishingiz kerak. Darvoza qayerdaligini bilmasangiz, maktab hovlisidan chiqa olmaysiz. Kompyuter uchun darvoza — <b>default gateway</b>, ya’ni routerning shu tarmoqqa qaragan porti.'},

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
        {t: '4-pog‘ona: routerning narigi porti — 192.168.2.1.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: '.2.1'}}, {say: ['PC1', 'Narigi port: OK', 'ok']}]},
        {t: '5-pog‘ona: manzil — server. <code>TTL=127</code>: bitta router orqali. Qaysi pog‘onada to‘xtasa, muammo <b>o‘sha yerda</b>.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC1', 'Server: OK  TTL=127', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Default gateway nima?</h3>
<p><b>Default gateway</b> (asosiy shlyuz) — kompyuter <b>o‘z tarmog‘ida bo‘lmagan</b> barcha manzillarga paketni topshiradigan qurilma. Bu — routerning shu LAN ga ulangan portining IP manzili.</p>
<p class="key">PC1 (192.168.1.10) uchun gateway — R1 ning <code>G0/0</code> manzili: <code>192.168.1.1</code>.</p>
</section>
<section><h3>Qayerga yoziladi</h3>
<ul><li><b>PC:</b> Desktop → IP Configuration → Default Gateway.</li><li><b>Server:</b> Desktop → IP Configuration yoki Config → Settings → Gateway.</li><li><b>Printer:</b> Config → Settings → Gateway.</li></ul>
<p>Serverga ham gateway kerak: u <b>javobni</b> boshqa tarmoqqa qaytarishi uchun.</p>
</section>
<section><h3>Gateway qoidalari</h3>
<ol><li>Gateway kompyuter bilan <b>bir tarmoqda</b> bo‘ladi.</li><li>Bitta LAN dagi barcha qurilmalarda gateway <b>bir xil</b>.</li><li>Gateway — <b>router</b> porti. Switch yoki boshqa PC gateway bo‘lolmaydi.</li><li>Odatda gatewayga <code>.1</code> beriladi.</li></ol>
</section>
<section class="wide"><h3>Ping javoblarini o‘qish</h3>
<div class="tbl"><table><thead><tr><th>Javob</th><th>Ma’nosi</th><th>Qayerdan izlash</th></tr></thead><tbody>
<tr><td><code>Reply from 192.168.2.10: … TTL=127</code></td><td>Aloqa bor</td><td>—</td></tr>
<tr><td><code>Request timed out.</code></td><td>Javob kelmadi</td><td>Kabel, qabul qiluvchi o‘chiq, qabul qiluvchining gatewayi xato</td></tr>
<tr><td><code>Reply from 192.168.1.1: Destination host unreachable.</code></td><td>Router bu tarmoqqa yo‘l bilmaydi</td><td>Manzil xato yoki routerda marshrut yo‘q (12-dars)</td></tr>
<tr><td>Birinchisi timeout, qolganlari Reply</td><td>ARP ishladi</td><td>Normal holat</td></tr></tbody></table></div>
</section>
<section><h3>TTL bo‘yicha xulosa</h3>
<ul><li><code>TTL=128</code> — javob o‘z LAN ingizdagi kompyuterdan.</li><li><code>TTL=127</code> — javob bitta router orqasidan.</li><li><code>TTL=255</code> — javobni routerning o‘zi berdi.</li></ul>
<p>Kompyuter TTL ni 128 dan boshlaydi, har bir router uni 1 ga kamaytiradi.</p>
</section>
<section><h3>Ping zinapoyasi</h3>
<ol><li><code>ping 127.0.0.1</code> — o‘zim</li><li><code>ping</code> qo‘shni PC — mening LAN im</li><li><code>ping</code> gateway — routergacha yo‘l</li><li><code>ping</code> routerning narigi porti</li><li><code>ping</code> manzil</li></ol>
<p class="key">To‘xtagan pog‘ona — muammoning joyi.</p>
</section>
<section><h3>ipconfig</h3>
<p><code>ipconfig</code> buyrug‘i kompyuterning IP manzili, maskasi va <b>Default Gateway</b> qatorini ko‘rsatadi. Gateway <code>0.0.0.0</code> bo‘lsa — u yozilmagan.</p>
</section>`,

  cli: [
    {title: '1. PC1: ping zinapoyasi', p: 'PC1 → Desktop → Command Prompt.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'Gateway yozilganmi?', o: O.ipconfig('192.168.1.10', '192.168.1.1')},
      {p: 'C:\\>', c: 'ping 127.0.0.1', n: '1. O‘zim', o: O.ping('127.0.0.1', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.1', n: '3. Gateway: TTL=255', o: O.ping('192.168.1.1', 255)},
      {p: 'C:\\>', c: 'ping 192.168.2.1', n: '4. Routerning narigi porti', o: O.ping('192.168.2.1', 255)},
      {p: 'C:\\>', c: 'ping 192.168.2.10', n: '5. Server: TTL=127', o: O.ping('192.168.2.10', 127, 1)}
    ]},
    {title: '2. Xato manzil va gatewaysiz kompyuter', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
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
    ['Serverga PC bilan to‘g‘ri kabel ulandi — qizil', 'Server–Router: bir oiladagi qurilmalar', 'Server ↔ Router: Cross-Over']
  ],

  practice: {
    title: 'Kutubxona serveriga yo‘l',
    html: `<p><b>Vaziyat:</b> R1 o‘qituvchi tomonidan sozlangan va tayyor faylda berilgan (yoki o‘zingiz CLI bo‘limidagi buyruqlar bilan sozlang): <code>G0/0</code> = 192.168.1.1, <code>G0/1</code> = 192.168.2.1. Kutubxona serveri R1 ning <code>G0/1</code> portiga to‘g‘ridan-to‘g‘ri ulangan.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>Gateway</th></tr></thead><tbody>
<tr><td>PC1</td><td>192.168.1.10</td><td>?</td></tr><tr><td>PC2</td><td>192.168.1.11</td><td>?</td></tr><tr><td>Server</td><td>192.168.2.10</td><td>?</td></tr></tbody></table></div>
<ol><li>Jadvaldagi <b>?</b> o‘rniga to‘g‘ri gatewaylarni yozing va qurilmalarga kiriting.</li><li>PC1 dan ping zinapoyasini bajaring (5 pog‘ona). Har birining natijasi va TTL ni yozing.</li><li>Serverdagi gatewayni o‘chiring. PC1 → Server ping qanday bo‘ldi? Nega?</li><li>Gatewayni qaytaring.</li></ol>`,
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
        {title: 'R1 tayyor sozlamasi (o‘qituvchi uchun)', dev: 'Router', end: 'R1#', lines: [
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

  homework: {
    title: 'Diagnost bo‘lib ko‘ring',
    html: `<p>Har bir holat uchun muammo <b>qayerda</b> ekanini yozing (PC1 = 192.168.1.10, gateway 192.168.1.1, server 192.168.2.10).</p>
<ol><li><code>ping 192.168.1.11</code> ✓, <code>ping 192.168.1.1</code> ✓, <code>ping 192.168.2.10</code> — Request timed out.</li><li><code>ping 192.168.1.11</code> ✓, <code>ping 192.168.1.1</code> — Request timed out.</li><li><code>ping 192.168.20.10</code> — <code>Reply from 192.168.1.1: Destination host unreachable.</code></li><li><code>ipconfig</code>: Default Gateway — <code>0.0.0.0</code>.</li><li><code>ping 127.0.0.1</code> ishlaydi, <code>ping 192.168.1.11</code> — Request timed out, PC1 chirog‘i qizil.</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ol><li>PC1 tomoni joyida. Muammo <b>server tomonda</b>: serverda gateway yo‘q/xato, server o‘chiq yoki R1–Server kabeli.</li><li>Gatewaygacha yo‘l yo‘q: R1 ning <code>G0/0</code> porti o‘chiq yoki IP xato, yoki SW1–R1 kabeli.</li><li>Javobni router (192.168.1.1) berdi: u <code>192.168.20.0</code> tarmog‘ini bilmaydi. Manzil <b>xato yozilgan</b> — server 192.168.2.10 da. To‘g‘ri manzilga ping qiling.</li><li>Gateway yozilmagan: o‘z LAN idan tashqariga chiqolmaydi.</li><li><b>Fizik</b> muammo: PC1 kabeli uzilgan yoki noto‘g‘ri kabel.</li></ol>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, zones: zones(), links: links(), devs: devs(),
        steps: [
          {t: '1-holat: PC1 → gateway ✓, server ✗ — muammo router ortida, server tomonda.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], back: true, l: 'ping'}}, {pkt: {p: ['PC1', 'SW1', 'R1', 'SRV'], l: 'ping', fail: 1}}, {say: ['SRV', 'Gateway? Kabel?', 'err']}]},
          {t: '2-holat: gatewaygacha ham yo‘q — muammo SW1–R1 yoki R1 ning G0/0 portida.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], l: 'ping', fail: 1}}, {say: ['R1', 'G0/0 o‘chiqmi?', 'err']}]},
          {t: '5-holat: qo‘shniga ham yo‘q, chiroq qizil — fizik muammo PC1 ning o‘zida.', a: [{pkt: {p: ['PC1'], l: '?', fail: 1}}, {say: ['PC1', 'Kabelni tekshir!', 'err']}]}
        ]
      }
    }
  },

  quiz: [
    {q: 'Default gateway — bu…', a: ['Switch manzili', 'Kompyuter tashqi tarmoqlarga paket yuboradigan router porti manzili', 'Serverning manzili', 'Broadcast manzil'], c: 1},
    {q: 'PC: 192.168.1.10/24. Qaysi gateway to‘g‘ri?', a: ['192.168.2.1', '192.168.1.1', '255.255.255.0', '192.168.1.255'], c: 1},
    {q: 'Gateway yozilmagan kompyuter kimga ping qila oladi?', a: ['Hech kimga', 'Faqat o‘z LAN idagilarga', 'Faqat Internetga', 'Hammaga'], c: 1},
    {q: '<code>Destination host unreachable</code> javobini kim yuboradi?', a: ['Qabul qiluvchi kompyuter', 'Router (yo‘l bilmasa)', 'Switch', 'Hech kim'], c: 1},
    {q: 'Ping javobida <code>TTL=255</code>. Javobni kim berdi?', a: ['O‘z LAN dagi kompyuter', 'Router', 'Bitta router ortidagi kompyuter', 'Internet'], c: 1},
    {q: '<code>ping 127.0.0.1</code> nimani tekshiradi?', a: ['Routerni', 'Kompyuterning o‘zini', 'Serverni', 'Internetni'], c: 1},
    {q: 'Serverga gateway nima uchun kerak?', a: ['Kerak emas', 'Boshqa tarmoqdagi kompyuterlarga javob qaytarish uchun', 'Saytni ochish uchun', 'Kabelni tanlash uchun'], c: 1},
    {q: 'PC → gateway ping bor, PC → server (boshqa tarmoq) yo‘q. Avval nimani tekshirasiz?', a: ['PC kabelini', 'Serverning IP va gatewayini', 'Switch nomini', 'PC maskasini'], c: 1},
    {q: '<code>ipconfig</code> da Default Gateway <code>0.0.0.0</code>. Bu…', a: ['Gateway yozilmagan', 'Gateway to‘g‘ri', 'Router o‘chiq', 'IP manzil yo‘q'], c: 0},
    {q: 'Server routerga to‘g‘ridan-to‘g‘ri qaysi kabel bilan ulanadi?', a: ['Straight-Through', 'Cross-Over', 'Console', 'Kerak emas'], c: 1}
  ]
};
}
