// 2-dars: Packet Tracer bilan tanishuv (interfeys, kabel, ping)
{
const O = COURSE.out;

const two = (o) => [
  {id: 'PC0', t: 'pc', x: .18, y: .5, n: 'PC0', tag: {ip: (o || {}).a || ''}},
  {id: 'PC1', t: 'pc', x: .82, y: .5, n: 'PC1', tag: {ip: (o || {}).b || ''}}
];

COURSE.lessons[2] = {
  lead: 'Cisco Packet Tracer — tarmoqni kompyuter ichida quradigan va sinab ko‘radigan dastur. Bugun dastur oynasi bilan tanishamiz, ikki kompyuterni to‘g‘ri kabel bilan ulaymiz, IP beramiz va birinchi <b>ping</b>ni yuboramiz.',
  goals: [
    'Packet Tracer oynasining asosiy qismlarini topasiz',
    'Qaysi qurilmalar uchun <b>to‘g‘ri</b> (straight), qaysilari uchun <b>kesishgan</b> (cross) kabel kerakligini bilasiz',
    'Ulanish chiroqlari (yashil, sariq, qizil) nimani bildirishini tushuntirasiz',
    'Kompyuterga IP berib, <code>ping</code> bilan aloqani tekshirasiz'
  ],
  analogy: {t: 'O‘xshatish: telefon orqali gaplashish', p: 'Kabel — telefon simi. Lekin simni noto‘g‘ri ulasangiz, ikkalangiz ham bir-biringizning <b>qulog‘ingizga gapirasiz</b>: hech kim eshitmaydi. Kesishgan kabel bir tomonning «og‘zi»ni ikkinchi tomonning «qulog‘i»ga ulaydi. <b>Ping</b> esa «Meni eshityapsanmi?» — «Ha, eshityapman!» degan qisqa savol-javob.'},

  scenes: [
    {
      title: 'Ikki kompyuterni ulash va ping',
      hh: 300, mh: 480,
      devs: two(),
      links: [{id: 'L1', a: ['PC0', 'Fa0', 'stp'], b: ['PC1', 'Fa0', 'stp'], hid: 1}],
      steps: [
        {t: '<b>End Devices</b> bo‘limidan ikkita <b>PC</b> ni ish maydoniga sudrab qo‘ydik. Dastur ularga PC0 va PC1 nomini berdi.', a: []},
        {t: '<b>Connections</b> → <b>Copper Cross-Over</b> (uzuq chiziqli kabel). PC0 ni bosib <code>FastEthernet0</code>, PC1 ni bosib <code>FastEthernet0</code> ni tanlaymiz.', a: [{add: 'L1'}]},
        {t: 'Ikki uchida ham chiroq <b>yashil</b> bo‘ldi: fizik ulanish bor.', a: [{led: ['L1', 'a', 'up']}, {led: ['L1', 'b', 'up']}]},
        {t: 'PC0 → <b>Desktop</b> → <b>IP Configuration</b>: IP <code>192.168.1.10</code>. Maska maydonini bossangiz <code>255.255.255.0</code> o‘zi yoziladi.', a: [{hi: 'PC0'}, {tag: ['PC0', 'ip', '192.168.1.10']}]},
        {t: 'PC1 ga <code>192.168.1.11</code> beramiz.', a: [{hi: 'PC1'}, {tag: ['PC1', 'ip', '192.168.1.11']}]},
        {t: 'PC0 → Command Prompt: <code>ping 192.168.1.11</code>. So‘rov ketdi, javob qaytdi!', a: [{pkt: {p: ['PC0', 'PC1'], back: true, l: 'ping'}}, {say: ['PC0', 'Reply from 192.168.1.11', 'ok']}]}
      ]
    },
    {
      title: 'Kabel tanlash va ulanish chiroqlari',
      hh: 420, mh: 640,
      devs: [
        {id: 'PC0', t: 'pc', x: .12, y: .25, n: 'PC0'},
        {id: 'PC1', t: 'pc', x: .5, y: .25, n: 'PC1'},
        {id: 'PC2', t: 'pc', x: .12, y: .75, n: 'PC2'},
        {id: 'SW0', t: 'switch', x: .5, y: .75, n: 'Switch0'},
        {id: 'R0', t: 'router', x: .88, y: .75, n: 'Router0'}
      ],
      links: [
        {id: 'L1', a: ['PC0', 'Fa0', 'down'], b: ['PC1', 'Fa0', 'down'], hid: 1},
        {id: 'L2', a: ['PC2', 'Fa0', 'up'], b: ['SW0', 'Fa0/1', 'stp'], hid: 1},
        {id: 'L3', a: ['SW0', 'G0/1', 'up'], b: ['R0', 'G0/0', 'down'], hid: 1}
      ],
      steps: [
        {t: 'Bir xil turdagi ikki qurilmani (PC–PC) <b>to‘g‘ri</b> (Straight-Through) kabel bilan uladik.', a: [{add: 'L1'}]},
        {t: 'Chiroqlar <b>qizil</b>: aloqa yo‘q. Bu kabel bir xil qurilmalar uchun yaramaydi.', a: [{x: 'PC1'}, {say: ['PC0', 'Kabel noto‘g‘ri', 'err']}]},
        {t: 'Kabelni <b>Cross-Over</b> bilan almashtirdik: chiroqlar yashil.', a: [{led: ['L1', 'a', 'up']}, {led: ['L1', 'b', 'up']}, {say: ['PC0', 'Cross-Over — to‘g‘ri', 'ok']}]},
        {t: 'Har xil qurilmalar (PC–Switch) <b>to‘g‘ri</b> kabel bilan ulanadi. Switch tomonidagi chiroq avval <b>sariq</b>: port ishga tayyorlanmoqda.', a: [{add: 'L2'}]},
        {t: 'Bir necha soniyadan keyin u ham <b>yashil</b> bo‘ladi.', a: [{wait: 600}, {led: ['L2', 'b', 'up']}]},
        {t: 'Switch–Router ham to‘g‘ri kabel. Router tomoni <b>qizil</b>: router portlari zavoddan <b>o‘chiq</b> keladi. Ularni yoqishni 6–8-darslarda o‘rganamiz.', a: [{add: 'L3'}, {hi: 'R0'}, {say: ['R0', 'Port o‘chiq (shutdown)', 'err']}]}
      ]
    },
    {
      title: 'Simulation rejimi: paketni qadamlab kuzatish',
      hh: 320, mh: 520,
      devs: [
        {id: 'PC0', t: 'pc', x: .12, y: .5, n: 'PC0', tag: {ip: '192.168.1.10'}},
        {id: 'SW0', t: 'switch', x: .5, y: .5, n: 'Switch0'},
        {id: 'PC1', t: 'pc', x: .88, y: .5, n: 'PC1', tag: {ip: '192.168.1.11'}}
      ],
      links: [
        {id: 'L1', a: ['PC0', 'Fa0'], b: ['SW0', 'Fa0/1']},
        {id: 'L2', a: ['SW0', 'Fa0/2'], b: ['PC1', 'Fa0']}
      ],
      steps: [
        {t: 'O‘ng pastki burchakda <b>Realtime</b> va <b>Simulation</b> yorliqlari bor. Simulation rejimida vaqt to‘xtaydi va paketlarni ko‘rish mumkin.', a: []},
        {t: 'O‘ng paneldagi yopiq konvert — <b>Add Simple PDU</b>. Avval PC0 ni, keyin PC1 ni bosamiz: ping paketi tayyor.', a: [{hi: ['PC0', 'PC1']}, {say: ['PC0', 'ICMP paket tayyor']}]},
        {t: '<b>Capture/Forward</b> tugmasi bilan paket bir qadam suriladi: PC0 → Switch0.', a: [{pkt: {p: ['PC0', 'SW0'], l: 'ICMP'}}, {hi: 'SW0'}]},
        {t: 'Yana bir qadam: Switch0 → PC1. <b>Event List</b> ro‘yxatida har bir qadam yoziladi.', a: [{pkt: {p: ['SW0', 'PC1'], l: 'ICMP'}}, {hi: 'PC1'}]},
        {t: 'PC1 javob qaytaradi. PDU ro‘yxatida natija: <b>Successful</b>.', a: [{pkt: {p: ['PC1', 'SW0', 'PC0'], c: 'rep', l: 'javob'}}, {say: ['PC0', 'Successful', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>Packet Tracer oynasi</h3>
<ul><li><b>Ish maydoni</b> (Logical) — o‘rtadagi katta oq joy: tarmoq shu yerda quriladi.</li><li><b>Qurilma turlari</b> — chap pastda: Network Devices (Routers, Switches…), End Devices (PC, Laptop, Server, Printer), Connections (kabellar).</li><li><b>Aniq model</b> — uning o‘ng tomonida: masalan 2911 router, 2960 switch.</li><li><b>Realtime / Simulation</b> — o‘ng pastki burchak.</li><li><b>Asboblar paneli</b> — o‘ngda: Select, Delete, Note, <b>Add Simple PDU</b> (yopiq konvert).</li></ul>
</section>
<section><h3>Qurilma oynasi</h3>
<p>Qurilmani bir marta bossangiz, uning oynasi ochiladi:</p>
<ul><li><b>Physical</b> — qurilmaning tashqi ko‘rinishi, modullar.</li><li><b>Config</b> — sozlamalar oynalar orqali.</li><li><b>Desktop</b> (kompyuterda) — IP Configuration, Command Prompt, Web Browser.</li><li><b>CLI</b> (router va switchda) — buyruqlar qatori.</li></ul>
</section>
<section class="wide"><h3>Kabel turlari (Connections)</h3>
<div class="tbl"><table><thead><tr><th>Kabel</th><th>Ko‘rinishi</th><th>Qayerda ishlatiladi</th></tr></thead><tbody>
<tr><td><b>Automatically Choose</b></td><td>Chaqmoq belgisi</td><td>Dastur o‘zi tanlaydi. Qulay, lekin qoidani bilish shart</td></tr>
<tr><td><b>Console</b></td><td>Och ko‘k</td><td>PC dan router/switchni sozlash uchun</td></tr>
<tr><td><b>Copper Straight-Through</b> (to‘g‘ri)</td><td>Qora, butun chiziq</td><td><b>Har xil</b> qurilmalar: PC–Switch, Switch–Router, Server–Switch</td></tr>
<tr><td><b>Copper Cross-Over</b> (kesishgan)</td><td>Qora, uzuq chiziq</td><td><b>Bir xil</b> qurilmalar: PC–PC, Switch–Switch, Router–Router, shuningdek <b>PC–Router</b></td></tr>
<tr><td><b>Fiber</b></td><td>To‘q sariq</td><td>Uzoq masofa, optik portlar</td></tr></tbody></table></div>
<p class="key">Qoidani eslab qolish: kompyuter va router «bir oila» (ikkalasi ham hostga o‘xshab ulanadi), switch esa alohida. Bir oiladagilar — <b>cross</b>, har xil oiladagilar — <b>straight</b>.</p>
</section>
<section><h3>Ulanish chiroqlari</h3>
<div class="tbl"><table><tbody>
<tr><td style="color:var(--up)">● Yashil</td><td>Aloqa bor, port ishlayapti</td></tr>
<tr><td style="color:var(--stp)">● Sariq</td><td>Switch porti ishga tayyorlanmoqda (bir necha soniya)</td></tr>
<tr><td style="color:var(--down)">● Qizil</td><td>Aloqa yo‘q: kabel noto‘g‘ri yoki port o‘chiq</td></tr></tbody></table></div>
</section>
<section><h3>Kompyuterga IP berish</h3>
<ol><li>Kompyuterni bosing → <b>Desktop</b> → <b>IP Configuration</b>.</li><li><b>Static</b> tanlangan bo‘lsin.</li><li><b>IPv4 Address</b>: <code>192.168.1.10</code></li><li><b>Subnet Mask</b> maydonini bossangiz, <code>255.255.255.0</code> o‘zi yoziladi.</li><li>Oynani yoping: sozlama darhol saqlanadi.</li></ol>
</section>
<section><h3>Ping nima?</h3>
<p><b>Ping</b> — boshqa qurilmaga kichik so‘rov (ICMP Echo) yuborib, javobni kutadigan buyruq. 4 ta so‘rov yuboriladi.</p>
<ul><li><code>Reply from …</code> — javob keldi, aloqa bor.</li><li><code>Request timed out.</code> — javob kelmadi.</li></ul>
<p>Birinchi ping’da bitta <code>Request timed out.</code> chiqishi mumkin: kompyuter qo‘shnisining MAC manzilini aniqlayotgan bo‘ladi (ARP). Bu xato emas.</p>
</section>
<section><h3>Realtime va Simulation</h3>
<p><b>Realtime</b> — hammasi darhol, haqiqiy tarmoqdagidek ishlaydi. <b>Simulation</b> — vaqt to‘xtaydi: <b>Capture/Forward</b> tugmasi bilan paketni qadamma-qadam ko‘rasiz, <b>Event List</b>da uning yo‘li yoziladi. Simulation rejimini 24-darsda chuqur o‘rganamiz.</p>
</section>
<section><h3>Ishni saqlash</h3>
<p><b>File → Save As</b>. Fayl <code>.pkt</code> kengaytmasi bilan saqlanadi. Fayl nomiga ism-familiya va dars raqamini yozing: <code>Aliyev_02.pkt</code>.</p>
</section>`,

  cli: [
    {title: '1. PC0: IP ni tekshirish va ping', p: 'PC0 → <b>Desktop</b> → <b>Command Prompt</b>. Kompyuter buyruqlari to‘liq yoziladi.', dev: 'PC0', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'IP va maska to‘g‘ri yozilganini ko‘rish', o: O.ipconfig('192.168.1.10')},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'PC1 ga ping. Birinchisi ARP sababli timeout bo‘lishi mumkin', o: O.ping('192.168.1.11', 128, 1)},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'Ikkinchi marta: 4 tasi ham javob', o: O.ping('192.168.1.11', 128)}
    ]},
    {title: '2. PC1: teskari tomonga ping', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.10', n: 'Aloqa ikki tomonlama ishlashi kerak', o: O.ping('192.168.1.10', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.50', n: 'Bunday kompyuter yo‘q: javob kelmaydi', o: O.ping('192.168.1.50', 128, 4)}
    ]}
  ],

  mistakes: [
    ['PC–PC ulanganda ikki chiroq ham qizil', 'To‘g‘ri (Straight-Through) kabel ishlatilgan', 'Kabelni o‘chirib, <b>Cross-Over</b> bilan qayta ulang'],
    ['Chiroq yashil, lekin ping o‘tmaydi', 'Kompyuterlardan biriga IP berilmagan yoki xato yozilgan', 'Har ikki PC da <code>ipconfig</code>'],
    ['<code>192.168.1.10</code> → <code>192.168.2.11</code> ga ping yo‘q', 'Kompyuterlar turli tarmoqlarda (uchinchi son farq qiladi)', 'Ikkalasini bir tarmoqqa qo‘ying: <code>192.168.1.x</code>'],
    ['Birinchi so‘rov <code>Request timed out</code>, qolganlari javob', 'ARP: MAC manzil aniqlanmoqda', 'Normal holat, qayta ping qiling'],
    ['<code>Invalid Command.</code> chiqdi', 'Buyruq xato yozilgan (masalan <code>pign</code>)', 'Kompyuter buyruqlarini to‘liq va to‘g‘ri yozing'],
    ['Dars oxirida ish yo‘qoldi', 'Fayl saqlanmagan', '<b>File → Save As</b>, <code>.pkt</code> fayl']
  ],

  practice: {
    title: 'Birinchi tarmoq: ikki kompyuter',
    html: `<ol><li>Packet Tracer’da ikkita PC qo‘ying.</li><li>Ularni <b>to‘g‘ri</b> kabel bilan ulang. Chiroqlar qanday rangda? Nega?</li><li>Kabelni o‘chirib (Delete asbobi), <b>Cross-Over</b> bilan qayta ulang.</li><li>IP bering: PC0 — <code>192.168.1.10</code>, PC1 — <code>192.168.1.11</code>, maska <code>255.255.255.0</code>.</li><li>PC0 dan PC1 ga <code>ping</code> yuboring, keyin teskarisiga.</li><li>Simulation rejimiga o‘ting, <b>Add Simple PDU</b> bilan PC0 → PC1 paket yuborib, uni Capture/Forward bilan kuzating.</li><li>Faylni <code>Familiya_02.pkt</code> nomi bilan saqlang.</li></ol>`,
    sol: {
      html: `<h4>Javob</h4><ul><li>2-qadamda chiroqlar <b>qizil</b>: PC–PC bir xil turdagi qurilmalar, ularga kesishgan kabel kerak.</li><li>Cross-Over bilan ikkala chiroq yashil bo‘ladi.</li><li>Ping: 4 ta <code>Reply from …</code>, TTL=128. Birinchi urinishda bitta timeout bo‘lishi normal.</li><li>Simulation’da Event List’da ikki qator: so‘rov (PC0 → PC1) va javob (PC1 → PC0). Natija: <b>Successful</b>.</li></ul>`,
      scene: {
        hh: 300, mh: 480,
        devs: two(),
        links: [{id: 'L1', a: ['PC0', 'Fa0', 'down'], b: ['PC1', 'Fa0', 'down'], hid: 1}],
        steps: [
          {t: 'Ikki PC joylashtirildi.', a: []},
          {t: 'To‘g‘ri kabel: chiroqlar qizil.', a: [{add: 'L1'}, {say: ['PC0', 'Straight — aloqa yo‘q', 'err']}]},
          {t: 'Cross-Over bilan almashtirdik: yashil.', a: [{led: ['L1', 'a', 'up']}, {led: ['L1', 'b', 'up']}]},
          {t: 'IP manzillar berildi.', a: [{tag: ['PC0', 'ip', '192.168.1.10']}, {tag: ['PC1', 'ip', '192.168.1.11']}]},
          {t: 'PC0 → PC1 ping: javob keldi.', a: [{pkt: {p: ['PC0', 'PC1'], back: true, l: 'ping'}}, {say: ['PC0', 'Reply from 192.168.1.11', 'ok']}]},
          {t: 'PC1 → PC0 ping: bu ham ishlaydi.', a: [{pkt: {p: ['PC1', 'PC0'], back: true, l: 'ping'}}, {say: ['PC1', 'Reply from 192.168.1.10', 'ok']}]}
        ]
      },
      cli: [
        {title: 'PC0: ping', dev: 'PC0', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'ping 192.168.1.11', o: O.ping('192.168.1.11', 128)}
        ]}
      ]
    }
  },

  homework: {
    title: 'Switch orqali uchta kompyuter',
    html: `<p>Keyingi darslarga tayyorgarlik: kompyuterlarni bir-biriga emas, <b>switch</b>ga ulaymiz.</p>
<ol><li>Bitta <b>2960</b> switch va uchta PC qo‘ying.</li><li>Har bir PC ni switchga ulang. Qaysi kabel kerak?</li><li>IP: PC0 — <code>192.168.1.10</code>, PC1 — <code>.11</code>, PC2 — <code>.12</code>, maska <code>255.255.255.0</code>.</li><li>PC0 dan qolgan ikkalasiga ping yuboring.</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>Quyidagi juftliklar uchun kabel turini yozing: PC–PC, PC–Switch, Switch–Switch, Switch–Router, PC–Router.</li><li>Switch porti ulanganda chiroq avval sariq, keyin yashil bo‘ldi. Nega?</li><li><code>Request timed out.</code> nimani bildiradi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>PC–Switch: <b>to‘g‘ri</b> (Straight-Through) kabel.</li></ul>
<ol><li>PC–PC: cross · PC–Switch: straight · Switch–Switch: cross · Switch–Router: straight · PC–Router: cross.</li><li>Sariq — switch porti ishga tayyorlanmoqda: u tarmoqda halqa (loop) yo‘qligini tekshiradi. Keyin port ishlay boshlaydi va chiroq yashil bo‘ladi.</li><li>So‘rov yuborildi, lekin belgilangan vaqtda javob kelmadi: aloqa yo‘q yoki qabul qiluvchi topilmadi.</li></ol>`,
      scene: {
        hh: 400, mh: 600,
        devs: [
          {id: 'PC0', t: 'pc', x: .12, y: .2, n: 'PC0'},
          {id: 'PC1', t: 'pc', x: .12, y: .8, n: 'PC1'},
          {id: 'SW0', t: 'switch', x: .5, y: .5, n: 'Switch0'},
          {id: 'PC2', t: 'pc', x: .88, y: .5, n: 'PC2'}
        ],
        links: [
          {id: 'L1', a: ['PC0', 'Fa0', 'up'], b: ['SW0', 'Fa0/1', 'stp'], hid: 1},
          {id: 'L2', a: ['PC1', 'Fa0', 'up'], b: ['SW0', 'Fa0/2', 'stp'], hid: 1},
          {id: 'L3', a: ['SW0', 'Fa0/3', 'stp'], b: ['PC2', 'Fa0', 'up'], hid: 1}
        ],
        steps: [
          {t: 'Switch va uchta PC.', a: []},
          {t: 'To‘g‘ri kabellar bilan uladik. Switch tomonida chiroqlar sariq.', a: [{add: ['L1', 'L2', 'L3']}]},
          {t: 'Bir necha soniyadan keyin hammasi yashil.', a: [{wait: 500}, {led: ['L1', 'b', 'up']}, {led: ['L2', 'b', 'up']}, {led: ['L3', 'a', 'up']}]},
          {t: 'IP manzillar berildi.', a: [{tag: ['PC0', '_', '192.168.1.10']}, {tag: ['PC1', '_', '192.168.1.11']}, {tag: ['PC2', '_', '192.168.1.12']}]},
          {t: 'PC0 → PC1 va PC0 → PC2: ikkalasi ham javob beradi.', a: [{pkt: {p: ['PC0', 'SW0', 'PC1'], back: true, l: 'ping'}}, {pkt: {p: ['PC0', 'SW0', 'PC2'], back: true, l: 'ping'}}, {say: ['PC0', 'Ikkalasidan javob bor', 'ok']}]}
        ]
      }
    }
  },

  quiz: [
    {q: 'Packet Tracer’da kompyuter qaysi bo‘limda joylashgan?', a: ['Network Devices', 'End Devices', 'Connections', 'Simulation'], c: 1},
    {q: 'Kompyuterga IP manzil qayerda yoziladi?', a: ['Physical → Power', 'Desktop → IP Configuration', 'CLI → enable', 'Options → Preferences'], c: 1},
    {q: 'Ikki kompyuterni to‘g‘ridan-to‘g‘ri ulash uchun qaysi kabel kerak?', a: ['Copper Straight-Through', 'Copper Cross-Over', 'Console', 'Fiber'], c: 1},
    {q: 'Kompyuterni switchga ulash uchun qaysi kabel kerak?', a: ['Copper Straight-Through', 'Copper Cross-Over', 'Console', 'Serial'], c: 0},
    {q: 'Ulanish chirog‘i qizil. Bu nimani bildiradi?', a: ['Aloqa bor', 'Port tayyorlanmoqda', 'Aloqa yo‘q', 'Paket yuborilmoqda'], c: 2},
    {q: 'Switch porti ulanganda chiroq bir oz vaqt sariq bo‘lishi…', a: ['Kabel buzuq', 'Port ishga tayyorlanmoqda, bu normal', 'IP xato', 'Switch o‘chiq'], c: 1},
    {q: 'Ping qanday ishlaydi?', a: ['Faylni nusxalaydi', 'So‘rov yuborib, javobni kutadi', 'IP manzilni o‘zgartiradi', 'Kabelni tekshiradi'], c: 1},
    {q: '<code>255.255.255.0</code> — bu…', a: ['IP manzil', 'Subnet mask (maska)', 'MAC manzil', 'Port raqami'], c: 1},
    {q: 'Paketni qadamma-qadam kuzatish uchun qaysi rejim kerak?', a: ['Realtime', 'Simulation', 'Physical', 'Logical'], c: 1},
    {q: 'Packet Tracer fayli qanday kengaytmaga ega?', a: ['.docx', '.pkt', '.exe', '.txt'], c: 1}
  ]
};
}
