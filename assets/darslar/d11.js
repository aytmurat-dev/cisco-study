// 11-dars: Default gateway va LAN’lararo aloqa
{
const O = COURSE.out;

// Ikki LAN, har birida ikkita PC
const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .08, y: .27, tag: {ip: '192.168.10.10', gw: 'GW 192.168.10.1'}},
  {id: 'PC2', t: 'pc', x: .08, y: .73, tag: {ip: '192.168.10.11', gw: 'GW 192.168.10.1'}},
  {id: 'SW1', t: 'switch', x: .28, y: .5},
  {id: 'R1', t: 'router', x: .5, y: .5, tag: {g0: 'G0/0: 192.168.10.1', g1: 'G0/1: 192.168.20.1'}},
  {id: 'SW2', t: 'switch', x: .72, y: .5},
  {id: 'PC3', t: 'pc', x: .92, y: .27, tag: {ip: '192.168.20.10', gw: 'GW 192.168.20.1'}},
  {id: 'PC4', t: 'pc', x: .92, y: .73, tag: {ip: '192.168.20.11', gw: 'GW 192.168.20.1'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
  {id: 'L4', a: ['R1', 'G0/1'], b: ['SW2', 'G0/1']},
  {id: 'L5', a: ['SW2', 'Fa0/1'], b: ['PC3', 'Fa0']},
  {id: 'L6', a: ['SW2', 'Fa0/2'], b: ['PC4', 'Fa0']}
];
const zones = (hid) => [
  {id: 'Z1', x: .01, y: .03, w: .39, h: .94, n: '192.168.10.0/24', c: 'a', hid},
  {id: 'Z2', x: .6, y: .03, w: .39, h: .94, n: '192.168.20.0/24', c: 'b', hid}
];
const SZ = {hh: 440, mh: 700};

COURSE.lessons[11] = {
  lead: 'Kompyuter paketni qayerga yuborishini qanday hal qiladi? O‘z tarmog‘idagi manzilga to‘g‘ridan-to‘g‘ri, begona tarmoqqa esa <b>default gateway</b> orqali. Bugun ikki LAN o‘rtasida aloqa o‘rnatamiz va xatolarni topishni o‘rganamiz.',
  goals: [
    'Kompyuter paketni qachon to‘g‘ridan-to‘g‘ri, qachon gatewayga yuborishini tushuntirasiz',
    'PC larda gateway sozlab, ikki LAN o‘rtasida ping o‘tkazasiz',
    'Marshrutlash jadvalidagi <code>C</code> va <code>L</code> qatorlarini o‘qiysiz',
    '<code>ipconfig</code>, <code>ping</code>, <code>tracert</code> bilan xatoni topasiz'
  ],
  analogy: {t: 'O‘xshatish: maktabda xat tarqatish', p: 'Xat o‘z sinfingizdagi o‘quvchiga bo‘lsa, uni o‘zingiz qo‘lma-qo‘l berasiz. Boshqa sinfga bo‘lsa, <b>navbatchiga</b> topshirasiz, u xatni kerakli sinfga olib boradi. Navbatchi — bu <b>default gateway</b>. Navbatchi kimligini bilmasangiz, xat sinfdan chiqmaydi.'},

  scenes: [
    {
      title: 'O‘z tarmog‘i ichida: router kerak emas',
      hh: SZ.hh, mh: SZ.mh, devs: devs(), links: links(), zones: zones(0),
      steps: [
        {t: 'Ikki tarmoq: chapda <b>192.168.10.0/24</b>, o‘ngda <b>192.168.20.0/24</b>. Ularni R1 bog‘laydi. Har bir PC da IP, maska va gateway (GW) yozilgan.', a: []},
        {t: 'PC1 (<code>192.168.10.10</code>) PC2 ga (<code>192.168.10.11</code>) ping yubormoqchi. Avval solishtiradi: bu manzil <b>mening tarmog‘imdami</b>?', a: [{hi: 'PC1'}, {say: ['PC1', '192.168.10.11 — o‘z tarmog‘im!']}]},
        {t: 'Ha, ikkalasi 192.168.10.0/24 da. Paket faqat <b>switch</b> orqali boradi. Router umuman ishtirok etmaydi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.10.11  TTL=128', 'ok']}]},
        {t: 'Muhim: bir tarmoq ichida <b>gateway noto‘g‘ri bo‘lsa ham</b> ping ishlayveradi. Shuning uchun gateway xatosi faqat boshqa LAN ga ping qilganda bilinadi.', a: [{hi: ['PC1', 'PC2']}]}
      ]
    },
    {
      title: 'Boshqa tarmoqqa: paket gateway orqali',
      hh: SZ.hh, mh: SZ.mh, devs: devs(), links: links(), zones: zones(0),
      steps: [
        {t: 'Endi PC1 PC3 ga (<code>192.168.20.10</code>) ping yuboradi.', a: [{hi: ['PC1', 'PC3']}]},
        {t: 'Solishtiradi: <code>192.168.20.x</code> ≠ <code>192.168.10.x</code>. Bu <b>begona tarmoq</b>, uni o‘zi yetkaza olmaydi.', a: [{hi: 'PC1'}, {say: ['PC1', '192.168.20.10 — begona tarmoq. Gatewayga!']}]},
        {t: 'Begona tarmoq uchun paket <b>default gateway</b>ga — <code>192.168.10.1</code> ga, ya’ni R1 ning <code>G0/0</code> interfeysiga yuboriladi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], l: 'ping'}}, {hi: 'R1'}]},
        {t: 'R1 marshrutlash jadvaliga qaraydi: <code>192.168.20.0/24</code> tarmog‘i <code>G0/1</code> ga to‘g‘ridan-to‘g‘ri ulangan (<b>C</b>).', a: [{hi: 'R1'}, {say: ['R1', 'C 192.168.20.0/24 → G0/1']}]},
        {t: 'Router paketni <code>G0/1</code> orqali chiqaradi va u PC3 ga yetib boradi.', a: [{pkt: {p: ['R1', 'SW2', 'PC3'], l: 'ping'}}, {hi: 'PC3'}]},
        {t: 'PC3 javob qaytaradi. Javob ham begona tarmoqqa ketyapti, shuning uchun PC3 uni <b>o‘z gatewayi</b> — <code>192.168.20.1</code> ga yuboradi.', a: [{pkt: {p: ['PC3', 'SW2', 'R1', 'SW1', 'PC1'], c: 'rep', l: 'javob'}}, {say: ['PC1', 'Reply from 192.168.20.10  TTL=127', 'ok']}]},
        {t: '<b>TTL=127</b>: paket bitta routerdan o‘tdi. Kompyuter TTL ni 128 dan boshlaydi, har bir router uni 1 ga kamaytiradi.', a: [{hi: 'R1'}, {say: ['R1', 'TTL: 128 − 1 = 127']}]}
      ]
    },
    {
      title: 'Gateway yo‘q yoki noto‘g‘ri bo‘lsa',
      hh: SZ.hh, mh: SZ.mh, devs: devs({PC4: {tag: {ip: '192.168.20.11', gw: 'GW: yo‘q'}}}), links: links(), zones: zones(0),
      steps: [
        {t: 'PC4 da default gateway <b>yozilmagan</b>.', a: [{hi: 'PC4'}]},
        {t: 'PC4 PC1 ga ping yuboradi. Bu begona tarmoq, lekin gateway yo‘q: paket <b>kompyuterdan chiqmaydi</b>.', a: [{say: ['PC4', '192.168.10.10 — begona. Gateway?..']}, {wait: 700}, {pkt: {p: ['PC4'], fail: 1, l: '?'}}, {say: ['PC4', 'Request timed out.', 'err']}]},
        {t: 'Endi gateway <b>xato</b> yozildi: <code>192.168.20.254</code>. Bu manzilda hech qanday qurilma yo‘q.', a: [{tag: ['PC4', 'gw', 'GW 192.168.20.254']}, {hi: 'PC4'}]},
        {t: 'Gatewayga paket yuborishdan oldin PC4 uning MAC manzilini so‘raydi (<b>ARP</b>): «192.168.20.254 kim?» Hech kim javob bermaydi, ping o‘tmaydi.', a: [{pkt: {p: ['PC4', 'SW2'], c: 'arp', l: 'ARP', fail: 1}}, {say: ['PC4', 'Request timed out.', 'err']}]},
        {t: 'Gateway to‘g‘rilandi: <code>192.168.20.1</code>. Endi ping o‘tadi.', a: [{tag: ['PC4', 'gw', 'GW 192.168.20.1']}, {pkt: {p: ['PC4', 'SW2', 'R1', 'SW1', 'PC1'], back: true, l: 'ping'}}, {say: ['PC4', 'Reply from 192.168.10.10', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Default gateway nima?</h3>
<p><b>Default gateway</b> (asosiy shlyuz) — kompyuter <b>o‘z tarmog‘idan tashqaridagi</b> barcha manzillar uchun paketni topshiradigan qurilma. Odatda bu routerning shu LANga qaragan interfeysi manzili.</p>
<p class="key">PC1 (192.168.10.10) uchun gateway — R1 ning <code>G0/0</code> manzili: <code>192.168.10.1</code>.</p>
</section>
<section><h3>Kompyuter qanday qaror qiladi</h3>
<ol><li>O‘z IP va maskasidan o‘z tarmog‘ini aniqlaydi: <code>192.168.10.0/24</code>.</li><li>Qabul qiluvchining tarmog‘ini aniqlaydi.</li><li>Tarmoqlar <b>bir xil</b> bo‘lsa, paketni to‘g‘ridan-to‘g‘ri (switch orqali) yuboradi.</li><li><b>Har xil</b> bo‘lsa, paketni gatewayga yuboradi.</li></ol>
<div class="tbl"><table><thead><tr><th>PC1 → qayerga</th><th>Tarmog‘i (/24)</th><th>Yo‘l</th></tr></thead><tbody>
<tr><td>192.168.10.11</td><td>192.168.10.0</td><td>To‘g‘ridan-to‘g‘ri</td></tr>
<tr><td>192.168.20.10</td><td>192.168.20.0</td><td>Gateway orqali</td></tr></tbody></table></div>
</section>
<section><h3>Gateway qoidalari</h3>
<ul><li>Gateway kompyuter bilan <b>bir tarmoqda</b> bo‘lishi shart. 192.168.10.10 uchun 192.168.20.1 gateway bo‘lolmaydi.</li><li>Har bir LAN ning o‘z gatewayi bor: LAN 10 uchun <code>.10.1</code>, LAN 20 uchun <code>.20.1</code>.</li><li>Bitta LAN dagi barcha kompyuterlarda gateway bir xil.</li><li>Gatewayga odatda <code>.1</code> beriladi. Bu majburiy emas, lekin chalkashlikni kamaytiradi.</li></ul>
</section>
<section><h3>Router qayerdan biladi: marshrutlash jadvali</h3>
<p>Interfeysga IP berilib, u yoqilganda router o‘sha tarmoqni <b>avtomatik</b> ravishda jadvaliga qo‘shadi:</p>
<ul><li><b>C</b> (connected) — routerga to‘g‘ridan-to‘g‘ri ulangan tarmoq: <code>192.168.10.0/24</code></li><li><b>L</b> (local) — routerning o‘z interfeysi manzili: <code>192.168.10.1/32</code></li></ul>
<p>Router faqat jadvalida bor tarmoqlarga paket yetkaza oladi. Jadvalda yo‘q tarmoqqa kelgan paket tashlab yuboriladi. Uzoqdagi tarmoqlarni jadvalga qo‘shishni 12-darsda (statik marshrutlash) o‘rganamiz.</p>
</section>
<section class="wide"><h3>IP va MAC: konvert va kuryer</h3>
<p>IP manzil — paketning <b>oxirgi manzili</b>, u yo‘l davomida o‘zgarmaydi. MAC manzil — <b>keyingi qadam</b> manzili, u har bir routerda almashadi. Xatdagi o‘xshatish: konvert ustidagi manzil bir xil qoladi, lekin uni olib boradigan kuryer har bir pochta bo‘limida almashadi.</p>
<div class="tbl"><table><thead><tr><th>Bo‘lak</th><th>Manba IP</th><th>Qabul qiluvchi IP</th><th>Manba MAC</th><th>Qabul qiluvchi MAC</th></tr></thead><tbody>
<tr><td>PC1 → R1</td><td>192.168.10.10</td><td>192.168.20.10</td><td>PC1</td><td>R1 G0/0</td></tr>
<tr><td>R1 → PC3</td><td>192.168.10.10</td><td>192.168.20.10</td><td>R1 G0/1</td><td>PC3</td></tr></tbody></table></div>
<p>Kompyuter gatewayning MAC manzilini <b>ARP</b> so‘rovi orqali bilib oladi. Shuning uchun Packet Tracer’da <b>birinchi ping</b> ko‘pincha <code>Request timed out.</code> bilan boshlanadi: bu vaqtda ARP ishlayotgan bo‘ladi. Bu xato emas.</p>
</section>
<section><h3>TTL nima beradi</h3>
<p>TTL (Time To Live) — paketning «umri». Kompyuter uni 128 dan boshlaydi, har bir router 1 ga kamaytiradi. 0 ga yetgan paket o‘chiriladi: shunda u tarmoqda abadiy aylanib yurolmaydi.</p>
<ul><li><code>TTL=128</code> — javob o‘z LAN ingizdan keldi</li><li><code>TTL=127</code> — javob bitta router orqali keldi</li><li><code>TTL=255</code> — javobni routerning o‘zi berdi</li></ul>
</section>
<section><h3>Tekshirish vositalari</h3>
<div class="tbl"><table><tbody>
<tr><td><code>ipconfig</code></td><td>PC: IP, maska, gateway</td></tr>
<tr><td><code>ping</code></td><td>Aloqa bormi</td></tr>
<tr><td><code>tracert</code></td><td>Paket qaysi routerlardan o‘tadi</td></tr>
<tr><td><code>show ip route</code></td><td>Router biladigan tarmoqlar</td></tr>
<tr><td><code>show ip interface brief</code></td><td>Router interfeyslari holati</td></tr></tbody></table></div>
</section>
<section class="wide"><h3>Xatoni topish algoritmi (PC1 PC3 ga ping qilolmasa)</h3>
<ol><li><code>ipconfig</code>: IP, maska va gateway to‘g‘rimi?</li><li><code>ping 192.168.10.1</code>: o‘z gatewayiga yetib boryaptimi? Yo‘q bo‘lsa — kabel, switch yoki router interfeysi.</li><li><code>ping 192.168.20.1</code>: routerning narigi interfeysiga yetib boryaptimi?</li><li><code>ping 192.168.20.10</code>: PC3 ga yetib boryaptimi? Yo‘q bo‘lsa — <b>PC3 ning</b> IP yoki gateway sozlamasini tekshiring.</li></ol>
<p class="key">Qaysi qadamda ping to‘xtasa, muammo shu joyda.</p>
</section>`,

  cli: [
    {title: '1. PC1: sozlamani ko‘rish va ping', p: 'PC1 ni bosing → <b>Desktop</b> → <b>Command Prompt</b>. Kompyuter buyruqlari to‘liq yoziladi, qisqartmalar ishlamaydi.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'IP, maska va gatewayni ko‘rish', o: O.ipconfig('192.168.10.10', '192.168.10.1')},
      {p: 'C:\\>', c: 'ping 192.168.10.1', n: 'O‘z gatewayi: TTL=255 (javobni router berdi)', o: O.ping('192.168.10.1', 255)},
      {p: 'C:\\>', c: 'ping 192.168.20.10', n: 'Boshqa LAN: birinchisi ARP sababli timeout, TTL=127', o: O.ping('192.168.20.10', 127, 1)},
      {p: 'C:\\>', c: 'tracert 192.168.20.10', n: 'Yo‘l: avval gateway, keyin PC3', o: 'Tracing route to 192.168.20.10 over a maximum of 30 hops: \n\n  1   0 ms      0 ms      0 ms      192.168.10.1\n  2   0 ms      0 ms      0 ms      192.168.20.10\n\nTrace complete.'}
    ]},
    {title: '2. R1: marshrutlash jadvali', dev: 'R1', end: 'R1#', lines: [
      {p: 'R1>', c: 'enable', n: 'Imtiyozli rejim'},
      {p: 'R1#', c: 'show ip route', n: 'Ikkita C va ikkita L qator', o: O.route([['192.168.10.0', '192.168.10.1', 'GigabitEthernet0/0'], ['192.168.20.0', '192.168.20.1', 'GigabitEthernet0/1']])},
      {p: 'R1#', c: 'show ip interface brief', n: 'Ikkala interfeys up/up bo‘lishi kerak', o: O.brief([
        ['GigabitEthernet0/0', '192.168.10.1', 'manual', 'up', 'up'],
        ['GigabitEthernet0/1', '192.168.20.1', 'manual', 'up', 'up'],
        ['GigabitEthernet0/2', 'unassigned', 'unset', 'administratively down', 'down'],
        ['Vlan1', 'unassigned', 'unset', 'administratively down', 'down']])}
    ]}
  ],

  mistakes: [
    ['O‘z LAN ichida ping bor, boshqa LANga yo‘q', 'PC da gateway yozilmagan yoki xato', '<code>ipconfig</code> bilan tekshirib, to‘g‘ri gatewayni yozing'],
    ['Hatto gatewayga ham ping yo‘q', 'Router interfeysi o‘chiq yoki unga boshqa IP berilgan', 'R1 da <code>show ip interface brief</code>, kerak bo‘lsa <code>no shutdown</code>'],
    ['Birinchi ping <code>Request timed out</code>, qolganlari javob', 'ARP ishlayapti (gateway MAC manzili so‘ralmoqda)', 'Hech narsa: bu normal holat'],
    ['PC1 → PC3 ishlamaydi, lekin PC1 → 192.168.20.1 ishlaydi', 'Muammo PC3 da: uning gatewayi yo‘q yoki xato, shuning uchun javob qaytmaydi', 'PC3 da <code>ipconfig</code>'],
    ['Gateway sifatida boshqa tarmoq manzili yozilgan (PC 192.168.10.10, GW 192.168.20.1)', 'Gateway PC bilan bir tarmoqda emas', 'Gateway — shu LANga qaragan router interfeysi: <code>192.168.10.1</code>'],
    ['Gateway sifatida switch yoki boshqa PC manzili yozilgan', 'Switch va PC paketni boshqa tarmoqqa olib o‘tmaydi', 'Faqat router interfeysi manzili']
  ],

  practice: {
    title: 'Informatika xonasi va kutubxona o‘rtasida aloqa',
    html: `<p><b>Vaziyat:</b> R1 avvalgi darsdagidek sozlangan (<code>G0/0</code> = 192.168.10.1, <code>G0/1</code> = 192.168.20.1). Har bir xonada ikkitadan kompyuter bor. Barcha kompyuterlar bir-biri bilan bog‘lana olishi kerak.</p>
<h4>A qism: sozlash va tekshirish</h4>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP manzil</th><th>Maska</th><th>Gateway</th><th>Switch porti</th></tr></thead><tbody>
<tr><td>PC1</td><td>192.168.10.10</td><td>255.255.255.0</td><td>192.168.10.1</td><td>SW1 Fa0/1</td></tr>
<tr><td>PC2</td><td>192.168.10.11</td><td>255.255.255.0</td><td>192.168.10.1</td><td>SW1 Fa0/2</td></tr>
<tr><td>PC3</td><td>192.168.20.10</td><td>255.255.255.0</td><td>192.168.20.1</td><td>SW2 Fa0/1</td></tr>
<tr><td>PC4</td><td>192.168.20.11</td><td>255.255.255.0</td><td>192.168.20.1</td><td>SW2 Fa0/2</td></tr></tbody></table></div>
<ol><li>Topologiyani quring, R1 ni sozlang (10-dars).</li><li>To‘rtala PC ga IP, maska va gateway yozing.</li><li>Ping jadvalini to‘ldiring (✓ yoki ✗):</li></ol>
<div class="tbl"><table><thead><tr><th>Qayerdan → qayerga</th><th>Natija</th><th>TTL</th></tr></thead><tbody>
<tr><td>PC1 → PC2 (192.168.10.11)</td><td></td><td></td></tr><tr><td>PC1 → 192.168.10.1</td><td></td><td></td></tr><tr><td>PC1 → PC3 (192.168.20.10)</td><td></td><td></td></tr><tr><td>PC4 → PC2 (192.168.10.11)</td><td></td><td></td></tr></tbody></table></div>
<ol start="4"><li>PC1 dan <code>tracert 192.168.20.10</code> yozing. Nechta qadam (hop) chiqdi?</li></ol>
<h4>B qism: xatoni topish</h4>
<ol start="5"><li>PC4 da gatewayni ataylab <code>192.168.20.254</code> qilib qo‘ying.</li><li>PC4 → PC3 va PC4 → PC1 ga ping yuboring. Natijalarni yozing va <b>nega shunday</b> bo‘lganini tushuntiring.</li><li>Gatewayni to‘g‘rilab, qayta tekshiring.</li></ol>`,
    sol: {
      html: `<h4>A qism: javoblar</h4>
<div class="tbl"><table><thead><tr><th>Qayerdan → qayerga</th><th>Natija</th><th>TTL</th></tr></thead><tbody>
<tr><td>PC1 → PC2</td><td>✓</td><td>128 (bir LAN)</td></tr><tr><td>PC1 → 192.168.10.1</td><td>✓</td><td>255 (router javob berdi)</td></tr><tr><td>PC1 → PC3</td><td>✓ (birinchisi timeout bo‘lishi mumkin)</td><td>127 (bitta router)</td></tr><tr><td>PC4 → PC2</td><td>✓</td><td>127</td></tr></tbody></table></div>
<p><code>tracert</code>: <b>2 ta hop</b> — avval 192.168.10.1 (gateway), keyin 192.168.20.10.</p>
<h4>B qism: javob</h4>
<p>PC4 → PC3 <b>ishlaydi</b>, chunki ular bir tarmoqda va gateway kerak emas. PC4 → PC1 <b>ishlamaydi</b>: PC4 paketni 192.168.20.254 ga topshirmoqchi, lekin bunday qurilma yo‘q, ARP so‘roviga hech kim javob bermaydi. Xulosa: gateway xatosi faqat boshqa tarmoqqa ulanishda bilinadi.</p>`,
      scene: {
        hh: SZ.hh, mh: SZ.mh, zones: zones(1),
        devs: devs({PC1: {tag: {}}, PC2: {tag: {}}, PC3: {tag: {}}, PC4: {tag: {}}}), links: links(),
        steps: [
          {t: 'Boshlanish: R1 sozlangan, kompyuterlarda hali IP yo‘q.', a: [{hi: 'R1'}]},
          {t: 'Chap xonadagi PC larga 192.168.10.x va gateway <code>192.168.10.1</code> yozamiz.', a: [{add: 'Z1'}, {tag: ['PC1', 'ip', '192.168.10.10']}, {tag: ['PC1', 'gw', 'GW 192.168.10.1']}, {tag: ['PC2', 'ip', '192.168.10.11']}, {tag: ['PC2', 'gw', 'GW 192.168.10.1']}]},
          {t: 'O‘ng xonadagi PC larga 192.168.20.x va gateway <code>192.168.20.1</code> yozamiz.', a: [{add: 'Z2'}, {tag: ['PC3', 'ip', '192.168.20.10']}, {tag: ['PC3', 'gw', 'GW 192.168.20.1']}, {tag: ['PC4', 'ip', '192.168.20.11']}, {tag: ['PC4', 'gw', 'GW 192.168.20.1']}]},
          {t: 'PC1 → PC2: bir LAN, faqat switch orqali. TTL=128.', a: [{pkt: {p: ['PC1', 'SW1', 'PC2'], back: true, l: 'ping'}}, {say: ['PC1', 'TTL=128', 'ok']}]},
          {t: 'PC1 → PC3: gateway orqali. TTL=127.', a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC3'], back: true, l: 'ping'}}, {say: ['PC1', 'TTL=127', 'ok']}]},
          {t: 'B qism: PC4 gatewayi <code>192.168.20.254</code>. PC4 → PC3 baribir ishlaydi: ular bir LAN da.', a: [{tag: ['PC4', 'gw', 'GW 192.168.20.254']}, {pkt: {p: ['PC4', 'SW2', 'PC3'], back: true, l: 'ping'}}, {say: ['PC4', 'Reply from 192.168.20.10', 'ok']}]},
          {t: 'PC4 → PC1: ARP so‘roviga hech kim javob bermaydi, ping o‘tmaydi.', a: [{pkt: {p: ['PC4', 'SW2'], c: 'arp', l: 'ARP', fail: 1}}, {say: ['PC4', 'Request timed out.', 'err']}]},
          {t: 'Gateway to‘g‘rilandi: <code>192.168.20.1</code>. Endi barcha kompyuterlar bir-biri bilan bog‘lanadi.', a: [{tag: ['PC4', 'gw', 'GW 192.168.20.1']}, {pkt: {p: ['PC4', 'SW2', 'R1', 'SW1', 'PC1'], back: true, l: 'ping'}}, {say: ['PC4', 'Reply from 192.168.10.10', 'ok']}]}
        ]
      },
      cli: [
        {title: 'PC1: tekshiruv', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'ping 192.168.10.11', n: 'PC2: TTL=128', o: O.ping('192.168.10.11', 128)},
          {p: 'C:\\>', c: 'ping 192.168.20.10', n: 'PC3: TTL=127', o: O.ping('192.168.20.10', 127, 1)},
          {p: 'C:\\>', c: 'tracert 192.168.20.10', n: '2 ta hop', o: 'Tracing route to 192.168.20.10 over a maximum of 30 hops: \n\n  1   0 ms      0 ms      0 ms      192.168.10.1\n  2   0 ms      0 ms      0 ms      192.168.20.10\n\nTrace complete.'}
        ]},
        {title: 'PC4: noto‘g‘ri gateway bilan', dev: 'PC4', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'ipconfig', n: 'Gateway xato: 192.168.20.254', o: O.ipconfig('192.168.20.11', '192.168.20.254')},
          {p: 'C:\\>', c: 'ping 192.168.20.10', n: 'Bir LAN: ishlaydi', o: O.ping('192.168.20.10', 128)},
          {p: 'C:\\>', c: 'ping 192.168.10.10', n: 'Boshqa LAN: ishlamaydi', o: O.ping('192.168.10.10', 128, 4)}
        ]}
      ]
    }
  },

  homework: {
    title: 'Uchinchi LAN: o‘qituvchilar xonasi',
    html: `<p>Amaliy topshiriqdagi tarmoqqa uchinchi LAN qo‘shiladi.</p>
<ol><li>R1 ning <code>G0/2</code> interfeysiga <code>192.168.30.1/24</code> bering va yoqing.</li><li>SW3 va PC5 ni qo‘shing. PC5: IP <code>192.168.30.10</code>, maska <code>255.255.255.0</code>, gateway <code>192.168.30.1</code>.</li><li>PC5 dan PC1 va PC3 ga ping yuboring.</li><li>PC5 dan <code>tracert 192.168.10.10</code> yozing.</li><li>R1 da <code>show ip route</code>: nechta <b>C</b> qator chiqdi?</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>PC5 da gateway yozilmasa, <code>ping 192.168.30.1</code> va <code>ping 192.168.10.10</code> natijalari qanday bo‘ladi? Nega?</li><li>Ping javobida <code>TTL=255</code> va <code>TTL=127</code> qanday farq qiladi?</li><li>Nima uchun gateway kompyuter bilan bir tarmoqda bo‘lishi shart?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li><code>show ip route</code> da <b>3 ta C</b> qator (10, 20, 30 tarmoqlari) va 3 ta L qator chiqadi.</li><li><code>tracert</code>: 2 hop — 192.168.30.1, keyin 192.168.10.10.</li></ul>
<ol><li><code>ping 192.168.30.1</code> <b>ishlaydi</b>: bu manzil PC5 ning o‘z tarmog‘ida, gateway kerak emas. <code>ping 192.168.10.10</code> <b>ishlamaydi</b>: begona tarmoq, gateway yo‘q, paket kompyuterdan chiqmaydi.</li><li><code>TTL=255</code> — javobni routerning o‘zi berdi. <code>TTL=127</code> — javobni kompyuter berdi va u bitta routerdan o‘tdi.</li><li>Kompyuter gatewayga paketni switch orqali to‘g‘ridan-to‘g‘ri, ya’ni MAC manzil (ARP) bilan yetkazadi. Buni faqat o‘z tarmog‘idagi qurilma bilan qila oladi.</li></ol>`,
      scene: {
        hh: 540, mh: 700,
        devs: [
          {id: 'PC1', t: 'pc', x: .08, y: .36, tag: {ip: '192.168.10.10'}},
          {id: 'SW1', t: 'switch', x: .28, y: .36},
          {id: 'R1', t: 'router', x: .5, y: .36, up: 1, tag: {g0: 'G0/0: 192.168.10.1', g1: 'G0/1: 192.168.20.1'}},
          {id: 'SW2', t: 'switch', x: .72, y: .36},
          {id: 'PC3', t: 'pc', x: .92, y: .36, tag: {ip: '192.168.20.10'}},
          {id: 'SW3', t: 'switch', x: .5, y: .62, hid: 1},
          {id: 'PC5', t: 'pc', x: .5, y: .84, hid: 1}
        ],
        links: [
          {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
          {id: 'L3', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
          {id: 'L4', a: ['R1', 'G0/1'], b: ['SW2', 'G0/1']},
          {id: 'L5', a: ['SW2', 'Fa0/1'], b: ['PC3', 'Fa0']},
          {id: 'L7', a: ['R1', 'G0/2', 'down'], b: ['SW3', 'G0/1', 'down'], hid: 1},
          {id: 'L8', a: ['SW3', 'Fa0/1', 'stp'], b: ['PC5', 'Fa0', 'up'], hid: 1}
        ],
        steps: [
          {t: 'Boshlanish: ikki LAN ishlayapti (soddalik uchun har birida bitta PC ko‘rsatilgan).', a: [{hi: 'R1'}]},
          {t: 'SW3 va PC5 ni qo‘shamiz, SW3 ni R1 ning <code>G0/2</code> portiga ulaymiz.', a: [{add: ['SW3', 'PC5']}, {add: ['L7', 'L8']}, {wait: 800}, {led: ['L8', 'a', 'up']}]},
          {t: 'R1: <code>int g0/2</code> → <code>ip address 192.168.30.1 255.255.255.0</code> → <code>no shutdown</code>. Jadvalga yangi <b>C</b> qator qo‘shiladi.', a: [{hi: 'R1'}, {tag: ['R1', 'g2', 'G0/2: 192.168.30.1']}, {led: ['L7', 'a', 'up']}, {led: ['L7', 'b', 'stp']}, {wait: 900}, {led: ['L7', 'b', 'up']}, {say: ['R1', 'C 192.168.30.0/24 → G0/2']}]},
          {t: 'PC5: IP <code>192.168.30.10</code>, gateway <code>192.168.30.1</code>.', a: [{tag: ['PC5', 'ip', '192.168.30.10']}, {tag: ['PC5', 'gw', 'GW 192.168.30.1']}]},
          {t: 'PC5 → PC1: gateway orqali, javob keldi.', a: [{pkt: {p: ['PC5', 'SW3', 'R1', 'SW1', 'PC1'], back: true, l: 'ping'}}, {say: ['PC5', 'Reply from 192.168.10.10  TTL=127', 'ok']}]},
          {t: 'PC5 → PC3: bu ham ishlaydi. Router uchta tarmoqni bog‘laydi.', a: [{pkt: {p: ['PC5', 'SW3', 'R1', 'SW2', 'PC3'], back: true, l: 'ping'}}, {say: ['PC5', 'Reply from 192.168.20.10  TTL=127', 'ok']}]}
        ]
      },
      cli: [
        {title: 'R1: G0/2 va marshrutlash jadvali', dev: 'R1', end: 'R1#', lines: [
          {p: 'R1>', c: 'enable'},
          {p: 'R1#', c: 'configure terminal', o: 'Enter configuration commands, one per line.  End with CNTL/Z.'},
          {p: 'R1(config)#', c: 'interface GigabitEthernet0/2'},
          {p: 'R1(config-if)#', c: 'ip address 192.168.30.1 255.255.255.0'},
          {p: 'R1(config-if)#', c: 'no shutdown', o: O.up('GigabitEthernet0/2')},
          {p: 'R1(config-if)#', c: 'end', o: '%SYS-5-CONFIG_I: Configured from console by console'},
          {p: 'R1#', c: 'show ip route', n: '3 ta C qator', o: O.route([['192.168.10.0', '192.168.10.1', 'GigabitEthernet0/0'], ['192.168.20.0', '192.168.20.1', 'GigabitEthernet0/1'], ['192.168.30.0', '192.168.30.1', 'GigabitEthernet0/2']])},
          {p: 'R1#', c: 'copy running-config startup-config', alt: ['write memory', 'write'], o: 'Destination filename [startup-config]? \nBuilding configuration...\n[OK]'}
        ]},
        {title: 'PC5: tracert', dev: 'PC5', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'tracert 192.168.10.10', n: '2 hop', o: 'Tracing route to 192.168.10.10 over a maximum of 30 hops: \n\n  1   0 ms      0 ms      0 ms      192.168.30.1\n  2   0 ms      0 ms      0 ms      192.168.10.10\n\nTrace complete.'}
        ]}
      ]
    }
  },

  quiz: [
    {q: 'Default gateway nima?', a: ['Switchning IP manzili', 'Kompyuter begona tarmoqqa paket yuboradigan router interfeysi manzili', 'DNS server manzili', 'Kompyuterning MAC manzili'], c: 1},
    {q: 'PC1 (192.168.10.10/24) PC2 ga (192.168.10.20/24) ping yuborsa, paket qayerdan o‘tadi?', a: ['Faqat switch orqali', 'Switch va router orqali', 'Faqat router orqali', 'Internet orqali'], c: 0, w: 'Ikkalasi bitta tarmoqda: gateway kerak emas.'},
    {q: '192.168.10.10/24 manzilli PC uchun qaysi gateway to‘g‘ri?', a: ['192.168.20.1', '255.255.255.0', '192.168.10.1', '192.168.10.255'], c: 2, w: 'Gateway PC bilan bir tarmoqda bo‘lishi kerak. 192.168.10.255 — broadcast manzil.'},
    {q: 'Gatewayi yozilmagan kompyuter kimga ping qila oladi?', a: ['Hech kimga', 'Faqat o‘z LAN idagi qurilmalarga', 'Faqat routerga', 'Hammaga'], c: 1},
    {q: '<code>show ip route</code> dagi <b>C</b> harfi nimani bildiradi?', a: ['Statik marshrut', 'Routerga to‘g‘ridan-to‘g‘ri ulangan tarmoq', 'Xato qator', 'Console port'], c: 1, w: 'C — connected. Interfeysga IP berilib yoqilganda avtomatik paydo bo‘ladi.'},
    {q: '<code>show ip route</code> dagi <b>L</b> qatori (<code>192.168.10.1/32</code>) nima?', a: ['Routerning o‘z interfeysi manzili', 'Uzoqdagi tarmoq', 'Gateway of last resort', 'DHCP manzil'], c: 0},
    {q: 'Ping javobida <code>TTL=127</code>. Bu nimani bildiradi?', a: ['Paket yo‘qolgan', 'Javob bitta routerdan o‘tib kelgan', 'Javobni routerning o‘zi bergan', '127 ta paket yuborilgan'], c: 1, w: 'Kompyuter 128 dan boshlaydi, router 1 ga kamaytiradi.'},
    {q: 'Boshqa LAN ga birinchi ping <code>Request timed out</code>, qolgan uchtasi javob berdi. Sababi?', a: ['Kabel yomon', 'Router o‘chib-yondi', 'ARP orqali MAC manzil aniqlanayotgan edi', 'Gateway xato'], c: 2, w: 'Bu normal holat, keyingi ping’larda to‘rttasi ham javob beradi.'},
    {q: 'Paket qaysi routerlar orqali o‘tishini qaysi buyruq ko‘rsatadi?', a: ['<code>ipconfig</code>', '<code>tracert</code>', '<code>ping</code>', '<code>show ip interface brief</code>'], c: 1},
    {q: 'PC1 dan PC3 ga ketayotgan paketda yo‘l davomida nima <b>o‘zgarmaydi</b>?', a: ['Manba va qabul qiluvchi IP manzil', 'Manba va qabul qiluvchi MAC manzil', 'TTL', 'Hammasi o‘zgaradi'], c: 0, w: 'MAC har bir routerda almashadi, TTL kamayadi, IP manzillar esa o‘zgarmaydi.'}
  ]
};
}
