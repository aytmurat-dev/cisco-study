// 2-dars: Packet Tracer bilan tanishuv (interfeys, kabel, ping)
{
const O = COURSE.out;

const two = (o) => [
  {id: 'PC0', t: 'pc', x: .18, y: .5, n: 'PC0', tag: {ip: (o || {}).a || ''}},
  {id: 'PC1', t: 'pc', x: .82, y: .5, n: 'PC1', tag: {ip: (o || {}).b || ''}}
];

COURSE.lessons[2] = {
  lead: 'Cisco Packet Tracer — tarmoqni kompyuter ichida quradigan va sinab ko‘radigan dastur. Bugun dastur oynasi bilan tanishamiz, ikki kompyuterni to‘g‘ri kabel bilan ulaymiz, IP beramiz va birinchi <b>ping</b>ni yuboramiz.',

  need: [[1, 'host, switch va router vazifasi']],

  goals: [
    'Packet Tracer oynasida qurilma, kabel va rejimlarni topasiz',
    'Qurilmalar juftligiga qarab to‘g‘ri kabelni tanlaysiz',
    'Port belgilarini o‘qiysiz: yashil ▲, sariq ●, qizil ▼',
    'Kompyuterga IP berib, aloqani <code>ping</code> bilan tekshirasiz'
  ],

  result: 'bir-biriga ping yuboradigan ikki kompyuter va saqlangan <code>Familiya_02.pkt</code> fayli.',

  analogy: {t: 'O‘xshatish: telefon orqali gaplashish', p: 'Kabel — telefon simi. Lekin simni noto‘g‘ri ulasangiz, ikkalangiz ham bir-biringizning <b>qulog‘ingizga gapirasiz</b>: hech kim eshitmaydi. Kesishgan kabel bir tomonning «og‘zi»ni ikkinchi tomonning «qulog‘i»ga ulaydi. <b>Ping</b> esa «Meni eshityapsanmi?» — «Ha, eshityapman!» degan qisqa savol-javob.'},

  steps: [
    {t: 'Packet Tracer oynasi bilan tanishamiz',
      h: `<p>Dasturni oching va quyidagi joylarni toping. Oynaning o‘rtasidagi katta oq joy — <b>ish maydoni</b>, tarmoq shu yerda quriladi.</p>
<div class="tbl"><table><thead><tr><th>Nima kerak</th><th>Qayerda</th></tr></thead><tbody>
<tr><td>Router va switch</td><td>Chap pastda: <b>Network Devices</b>, keyin o‘ngdagi ro‘yxatdan model (2911, 2960)</td></tr>
<tr><td>Kompyuter, server, printer</td><td>Chap pastda: <b>End Devices</b></td></tr>
<tr><td>Kabellar</td><td>Chap pastda: <b>Connections</b> (chaqmoq belgisi)</td></tr>
<tr><td>O‘chirish, izoh, konvert (Add Simple PDU)</td><td>Asboblar paneli: yangi versiyalarda yuqorida, eskilarida o‘ngda</td></tr>
<tr><td>Realtime va Simulation</td><td>O‘ng pastki burchak</td></tr></tbody></table></div>
<p>Qurilmani bir marta bossangiz, uning oynasi ochiladi. Kompyuterda bizga <b>Desktop</b> yorlig‘i, router va switchda <b>CLI</b> yorlig‘i kerak bo‘ladi.</p>`,
      k: 'Qurilmani ro‘yxatdan tanlang, keyin ish maydonini bosing: qurilma o‘sha joyga qo‘yiladi.',
      q: {q: 'Ish maydoniga kompyuter qo‘ymoqchisiz. Qaysi bo‘limni ochasiz?', a: ['Network Devices', 'End Devices', 'Connections'], c: 1, w: 'Kompyuter — oxirgi qurilma, inglizcha End Device.'}},
    {t: 'To‘g‘ri kabelni tanlaymiz', sc: 1,
      h: `<p>Qoida oddiy: <b>har xil</b> turdagi qurilmalar to‘g‘ri kabel bilan, <b>bir xil</b> turdagilar kesishgan kabel bilan ulanadi. Bitta istisno bor: PC va router ham kesishgan kabel bilan ulanadi.</p>
<div class="tbl"><table><thead><tr><th>Kabel</th><th>Ko‘rinishi</th><th>Juftliklar</th></tr></thead><tbody>
<tr><td><b>Copper Straight-Through</b> (to‘g‘ri)</td><td>Qora, butun chiziq</td><td>PC–Switch, Server–Switch, Switch–Router</td></tr>
<tr><td><b>Copper Cross-Over</b> (kesishgan)</td><td>Qora, uzuq chiziq</td><td>PC–PC, Switch–Switch, Router–Router, PC–Router</td></tr>
<tr><td><b>Console</b></td><td>Och ko‘k</td><td>PC dan router yoki switchni sozlash (6-dars)</td></tr></tbody></table></div>
<p>Port yonidagi belgi aloqani ko‘rsatadi: <b style="color:var(--up)">▲</b> aloqa bor, <b style="color:var(--stp)">●</b> switch porti tayyorlanmoqda (taxminan 30 soniya), <b style="color:var(--down)">▼</b> aloqa yo‘q.</p>`,
      k: 'Zamonaviy qurilmalarning ko‘pi kabel turini o‘zi moslaydi (Auto-MDIX). Baribir qoidani biling: u imtihonda va eski qurilmalarda kerak bo‘ladi.',
      q: {q: 'Ikki kompyuterni bir-biriga to‘g‘ridan-to‘g‘ri ulash uchun qaysi kabel kerak?', a: ['Straight-Through', 'Cross-Over', 'Console'], c: 1, w: 'PC va PC — bir xil qurilmalar, kabel kesishgan bo‘ladi.'}},
    {t: 'IP beramiz va birinchi pingni yuboramiz', sc: 0, cli: [0, 1],
      h: `<p>Kabel ulangani hali yetarli emas: kompyuterlarga manzil kerak. Tartib:</p>
<ol><li>Kompyuterni bosing → <b>Desktop</b> → <b>IP Configuration</b>.</li><li><b>IPv4 Address</b> ga <code>192.168.1.10</code> yozing.</li><li><b>Subnet Mask</b> maydonini bosing: <code>255.255.255.0</code> o‘zi yoziladi.</li><li>Oynani yoping. Alohida saqlash tugmasi yo‘q.</li></ol>
<p>Keyin <b>Desktop → Command Prompt</b> ni ochib, <code>ping</code> yuboramiz. <code>Reply from</code> — javob keldi. <code>Request timed out.</code> — javob kelmadi.</p>`,
      k: 'Aloqa uchun ikkita shart bor: yashil belgilar <b>va</b> to‘g‘ri IP manzillar.',
      q: {q: 'Belgilar yashil, lekin PC1 ga IP berilmagan. Ping ishlaydimi?', a: ['Ha, kabel yetarli', 'Yo‘q, manzil ham kerak'], c: 1, w: 'PC0 so‘rovni qaysi manzilga yuborishni bilmaydi.'}},
    {t: 'Simulation: paketni qadamlab kuzatamiz', sc: 2,
      h: '<p><b>Realtime</b> rejimida hammasi bir zumda bo‘ladi. <b>Simulation</b> rejimida esa vaqt to‘xtaydi va paketni ko‘z bilan kuzatish mumkin. Konvertni (<b>Add Simple PDU</b>) tanlab, avval yuboruvchini, keyin qabul qiluvchini bosing. Paketni <b>Capture then Forward</b> (▶|) tugmasi bir qadam suradi. Eski versiyalarda bu tugma <b>Capture/Forward</b> deb yozilgan.</p>',
      k: 'Aloqa ishlamasa, Simulation paket aynan <b>qayerda</b> to‘xtaganini ko‘rsatadi.',
      q: {q: 'Paketni bir qadam surish uchun avval qaysi rejimga o‘tasiz?', a: ['Realtime', 'Simulation', 'Physical'], c: 1, w: 'Simulation rejimida vaqtni o‘zingiz boshqarasiz.'}}
  ],

  scenes: [
    {
      title: 'Ikki kompyuterni ulash va ping',
      hh: 300, mh: 480,
      devs: two(),
      links: [{id: 'L1', k: 'x', a: ['PC0', 'Fa0', 'down'], b: ['PC1', 'Fa0', 'down'], hid: 1}],
      steps: [
        {t: '<b>End Devices</b> bo‘limidan ikkita <b>PC</b> ni ish maydoniga sudrab qo‘ydik. Dastur ularga PC0 va PC1 nomini berdi.', a: []},
        {t: '<b>Connections</b> → <b>Copper Cross-Over</b> (uzuq chiziqli kabel). PC0 ni bosib <code>FastEthernet0</code>, PC1 ni bosib <code>FastEthernet0</code> ni tanlaymiz.', a: [{add: 'L1'}]},
        {t: 'Ikki uchida ham belgi <b>yashil</b> bo‘ldi: fizik ulanish bor.', a: [{led: ['L1', 'a', 'up']}, {led: ['L1', 'b', 'up']}]},
        {t: 'PC0 → <b>Desktop</b> → <b>IP Configuration</b>: IP <code>192.168.1.10</code>. Maska maydonini bossangiz <code>255.255.255.0</code> o‘zi yoziladi.', a: [{hi: 'PC0'}, {tag: ['PC0', 'ip', '192.168.1.10']}]},
        {t: 'PC1 ga <code>192.168.1.11</code> beramiz.', a: [{hi: 'PC1'}, {tag: ['PC1', 'ip', '192.168.1.11']}]},
        {t: 'PC0 → Command Prompt: <code>ping 192.168.1.11</code>. So‘rov ketdi, javob qaytdi!', a: [{pkt: {p: ['PC0', 'PC1'], back: true, l: 'ping'}}, {say: ['PC0', 'Reply from 192.168.1.11', 'ok']}]}
      ]
    },
    {
      title: 'Kabel tanlash va port belgilari',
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
        {id: 'LX', k: 'x', a: ['PC0', 'Fa0'], b: ['PC1', 'Fa0'], hid: 1},
        {id: 'L2', a: ['PC2', 'Fa0', 'up'], b: ['SW0', 'Fa0/1', 'stp'], hid: 1},
        {id: 'L3', a: ['SW0', 'G0/1', 'down'], b: ['R0', 'G0/0', 'down'], hid: 1}
      ],
      steps: [
        {t: 'Bir xil turdagi ikki qurilmani (PC–PC) <b>to‘g‘ri</b> (Straight-Through) kabel bilan uladik.', a: [{add: 'L1'}]},
        {t: 'Belgilar <b>qizil</b>: aloqa yo‘q. Bu kabel ikki kompyuter uchun yaramaydi.', a: [{x: 'PC1'}, {say: ['PC0', 'Kabel noto‘g‘ri', 'err']}]},
        {t: 'Kabelni <b>Cross-Over</b> (uzuq chiziq) bilan almashtirdik: belgilar yashil.', a: [{del: 'L1'}, {add: 'LX'}, {say: ['PC0', 'Cross-Over — to‘g‘ri', 'ok']}]},
        {t: 'Har xil qurilmalar (PC–Switch) <b>to‘g‘ri</b> kabel bilan ulanadi. Switch tomonidagi belgi avval <b>sariq</b>: port ishga tayyorlanmoqda.', a: [{add: 'L2'}]},
        {t: 'Taxminan 30 soniyadan keyin u ham <b>yashil</b> bo‘ladi.', a: [{wait: 600}, {led: ['L2', 'b', 'up']}]},
        {t: 'Switch–Router ham to‘g‘ri kabel. Ikkala uchi <b>qizil</b>, lekin kabel aybdor emas: router portlari zavoddan <b>o‘chiq</b> keladi. Ularni yoqishni 8-darsda o‘rganamiz.', a: [{add: 'L3'}, {hi: 'R0'}, {say: ['R0', 'Port o‘chiq (shutdown)', 'err']}]}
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
        {t: 'Asboblar panelidagi yopiq konvert — <b>Add Simple PDU</b>. Avval PC0 ni, keyin PC1 ni bosamiz: ping paketi tayyor.', a: [{hi: ['PC0', 'PC1']}, {say: ['PC0', 'ICMP paket tayyor']}]},
        {t: '<b>Capture then Forward</b> (▶|) tugmasi bilan paket bir qadam suriladi: PC0 → Switch0.', a: [{pkt: {p: ['PC0', 'SW0'], l: 'ICMP'}}, {hi: 'SW0'}]},
        {t: 'Yana bir qadam: Switch0 → PC1. <b>Event List</b> ro‘yxatida har bir qadam yoziladi.', a: [{pkt: {p: ['SW0', 'PC1'], l: 'ICMP'}}, {hi: 'PC1'}]},
        {t: 'PC1 javob qaytaradi. PDU ro‘yxatida natija: <b>Successful</b>.', a: [{pkt: {p: ['PC1', 'SW0', 'PC0'], c: 'rep', l: 'javob'}}, {say: ['PC0', 'Successful', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: '1. PC0: IP ni tekshirish va ping', p: 'PC0 → <b>Desktop</b> → <b>Command Prompt</b>. Kompyuter buyruqlari to‘liq yoziladi.', dev: 'PC0', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'IP va maska to‘g‘ri yozilganini ko‘rish', o: O.ipconfig('192.168.1.10')},
      {p: 'C:\\>', c: 'ping 192.168.1.11', n: 'PC1 ga ping: 4 ta so‘rov, 4 ta javob', o: O.ping('192.168.1.11', 128)}
    ]},
    {title: '2. PC1: teskari tomonga ping', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping 192.168.1.10', n: 'Aloqa ikki tomonlama ishlashi kerak', o: O.ping('192.168.1.10', 128)},
      {p: 'C:\\>', c: 'ping 192.168.1.50', n: 'Bunday kompyuter yo‘q: javob kelmaydi', o: O.ping('192.168.1.50', 128, 4)}
    ]}
  ],

  mistakes: [
    ['PC–PC ulanganda ikkala belgi ham qizil', 'To‘g‘ri (Straight-Through) kabel ishlatilgan', 'Kabelni o‘chirib, <b>Cross-Over</b> bilan qayta ulang'],
    ['Belgilar yashil, lekin ping o‘tmaydi', 'Kompyuterlardan biriga IP berilmagan yoki xato yozilgan', 'Har ikki PC da <code>ipconfig</code>'],
    ['<code>192.168.1.10</code> → <code>192.168.2.11</code> ga ping yo‘q', 'Kompyuterlar turli tarmoqlarda (uchinchi son farq qiladi)', 'Ikkalasini bir tarmoqqa qo‘ying: <code>192.168.1.x</code>'],
    ['Switchga ulangan PC darhol ping qilolmadi', 'Switch porti hali sariq: tayyorlanmoqda', '30 soniya kuting. Tezlatish uchun past chapdagi <b>Fast Forward Time</b> tugmasini bosing'],
    ['<code>Invalid Command.</code> chiqdi', 'Buyruq xato yozilgan (masalan <code>pign</code>)', 'Kompyuter buyruqlarini to‘liq va to‘g‘ri yozing'],
    ['Dars oxirida ish yo‘qoldi', 'Fayl saqlanmagan', '<b>File → Save As</b>, <code>.pkt</code> fayl']
  ],

  practice: {
    title: 'Birinchi tarmoq: ikki kompyuter',
    html: `<p><b>Vazifa:</b> ikki kompyuterdan iborat birinchi tarmog‘ingizni quring.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP manzil</th><th>Maska</th></tr></thead><tbody><tr><td>PC0</td><td>192.168.1.10</td><td>255.255.255.0</td></tr><tr><td>PC1</td><td>192.168.1.11</td><td>255.255.255.0</td></tr></tbody></table></div>`,
    steps: [
      ['<b>End Devices</b> dan ikkita PC ni ish maydoniga qo‘ying.', 'PC0 va PC1 paydo bo‘ldi'],
      ['Ularni ataylab <b>Straight-Through</b> kabel bilan ulang: FastEthernet0 – FastEthernet0.', 'ikkala uchda qizil ▼'],
      ['<b>Delete</b> asbobi bilan kabelni o‘chiring va <b>Cross-Over</b> bilan qayta ulang.', 'ikkala uchda yashil ▲'],
      ['Jadvaldagi IP va maskani kiriting: Desktop → IP Configuration.', 'PC0 da <code>ipconfig</code> yozsangiz, <code>192.168.1.10</code> chiqadi'],
      ['PC0 → Command Prompt: <code>ping 192.168.1.11</code>.', '4 ta <code>Reply from 192.168.1.11</code>'],
      ['Simulation rejimida konvert bilan PC0 → PC1 paket yuboring va uni qadamlab suring.', 'paket borib qaytadi, pastdagi ro‘yxatda <b>Successful</b>'],
      ['<b>File → Save As</b>: <code>Familiya_02.pkt</code>.', 'fayl papkada ko‘rinadi']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>2-qadamda belgilar <b>qizil</b>: PC–PC bir xil turdagi qurilmalar, ularga kesishgan kabel kerak.</li><li>Cross-Over bilan ikkala belgi yashil bo‘ladi.</li><li>Ping: 4 ta <code>Reply from …</code>, TTL=128.</li><li>Simulation’da Event List’da ikki qator: so‘rov (PC0 → PC1) va javob (PC1 → PC0). Natija: <b>Successful</b>.</li></ul>`,
      scene: {
        hh: 300, mh: 480,
        devs: two(),
        links: [{id: 'L1', a: ['PC0', 'Fa0', 'down'], b: ['PC1', 'Fa0', 'down'], hid: 1}, {id: 'LX', k: 'x', a: ['PC0', 'Fa0'], b: ['PC1', 'Fa0'], hid: 1}],
        steps: [
          {t: 'Ikki PC joylashtirildi.', a: []},
          {t: 'To‘g‘ri kabel: belgilar qizil.', a: [{add: 'L1'}, {say: ['PC0', 'Straight — aloqa yo‘q', 'err']}]},
          {t: 'Cross-Over bilan almashtirdik: yashil.', a: [{del: 'L1'}, {add: 'LX'}]},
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

  sum: [
    'Bir xil qurilmalar — Cross-Over, har xil qurilmalar — Straight-Through. PC–Router ham Cross-Over.',
    'Yashil ▲ — aloqa bor, sariq ● — port tayyorlanmoqda, qizil ▼ — aloqa yo‘q.',
    'IP: Desktop → IP Configuration. Buyruqlar: Desktop → Command Prompt.',
    '<code>Reply from</code> — aloqa bor, <code>Request timed out.</code> — javob yo‘q.'
  ],

  terms: [['Ping', 'so‘rov yuborib, javob kutadigan tekshiruv buyrug‘i'], ['Realtime va Simulation', 'oddiy va qadamlab kuzatish rejimi'], ['PDU', 'tarmoqda yuradigan ma’lumot bo‘lagi (paket, kadr)'], ['.pkt', 'Packet Tracer fayli kengaytmasi']],

  quiz: [
    {q: 'Packet Tracer’da kompyuter qaysi bo‘limda joylashgan?', a: ['Network Devices', 'End Devices', 'Connections', 'Simulation'], c: 1, s: 1, w: 'End Devices — oxirgi qurilmalar: PC, Laptop, Server, Printer.'},
    {q: 'Kompyuterga IP manzil qayerda yoziladi?', a: ['Physical → Power', 'Desktop → IP Configuration', 'CLI → enable', 'Options → Preferences'], c: 1, s: 3, w: 'Kompyuter oynasida Desktop yorlig‘ini oching.'},
    {q: 'Ikki kompyuterni to‘g‘ridan-to‘g‘ri ulash uchun qaysi kabel kerak?', a: ['Copper Straight-Through', 'Copper Cross-Over', 'Console', 'Fiber'], c: 1, s: 2, w: 'Bir xil qurilmalar — kesishgan kabel.'},
    {q: 'Kompyuterni switchga ulash uchun qaysi kabel kerak?', a: ['Copper Straight-Through', 'Copper Cross-Over', 'Console', 'Serial'], c: 0, s: 2, w: 'Har xil qurilmalar — to‘g‘ri kabel.'},
    {q: 'Port belgisi qizil ▼. Bu nimani bildiradi?', a: ['Aloqa bor', 'Port tayyorlanmoqda', 'Aloqa yo‘q', 'Paket yuborilmoqda'], c: 2, s: 2, w: 'Kabel noto‘g‘ri, port o‘chiq yoki qarshi tomondagi qurilma o‘chiq.'},
    {q: 'Switch porti ulanganda belgi bir oz vaqt sariq ● bo‘ldi. Bu…', a: ['Kabel buzuq', 'Port ishga tayyorlanmoqda, bu normal', 'IP xato', 'Switch o‘chiq'], c: 1, s: 2, w: 'Taxminan 30 soniyadan keyin belgi yashil bo‘ladi.'},
    {q: 'Ping qanday ishlaydi?', a: ['Faylni nusxalaydi', 'So‘rov yuborib, javobni kutadi', 'IP manzilni o‘zgartiradi', 'Kabelni tekshiradi'], c: 1, s: 3, w: 'Javob kelsa, aloqa bor.'},
    {q: '<code>255.255.255.0</code> — bu…', a: ['IP manzil', 'Subnet mask (maska)', 'MAC manzil', 'Port raqami'], c: 1, s: 3, w: 'Maskani 3-darsda o‘rganamiz.'},
    {q: 'Paketni qadamma-qadam kuzatish uchun qaysi rejim kerak?', a: ['Realtime', 'Simulation', 'Physical', 'Logical'], c: 1, s: 4, w: 'Realtime rejimida paketlar juda tez o‘tadi.'},
    {q: 'Packet Tracer fayli qanday kengaytmaga ega?', a: ['.docx', '.pkt', '.exe', '.txt'], c: 1, s: 4, w: 'File → Save As orqali saqlanadi.'}
  ],

  homework: {
    title: 'Switch orqali uchta kompyuter',
    html: `<p>Keyingi darslarga tayyorgarlik: kompyuterlarni bir-biriga emas, <b>switch</b>ga ulaymiz.</p>
<ol><li>Bitta <b>2960</b> switch va uchta PC qo‘ying.</li><li>Har bir PC ni switchga ulang. Qaysi kabel kerak?</li><li>IP: PC0 — <code>192.168.1.10</code>, PC1 — <code>.11</code>, PC2 — <code>.12</code>, maska <code>255.255.255.0</code>.</li><li>PC0 dan qolgan ikkalasiga ping yuboring.</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>Quyidagi juftliklar uchun kabel turini yozing: PC–PC, PC–Switch, Switch–Switch, Switch–Router, PC–Router.</li><li>Switch porti ulanganda belgi avval sariq, keyin yashil bo‘ldi. Nega?</li><li><code>Request timed out.</code> nimani bildiradi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>PC–Switch: <b>to‘g‘ri</b> (Straight-Through) kabel.</li></ul>
<ol><li>PC–PC: cross · PC–Switch: straight · Switch–Switch: cross · Switch–Router: straight · PC–Router: cross.</li><li>Sariq — switch porti ishga tayyorlanmoqda: u tarmoqda halqa (loop) yo‘qligini tekshiradi. Keyin port ishlay boshlaydi va belgi yashil bo‘ladi.</li><li>So‘rov yuborildi, lekin belgilangan vaqtda javob kelmadi: aloqa yo‘q yoki qabul qiluvchi topilmadi.</li></ol>`,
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
          {t: 'To‘g‘ri kabellar bilan uladik. Switch tomonida belgilar sariq.', a: [{add: ['L1', 'L2', 'L3']}]},
          {t: 'Taxminan 30 soniyadan keyin hammasi yashil.', a: [{wait: 500}, {led: ['L1', 'b', 'up']}, {led: ['L2', 'b', 'up']}, {led: ['L3', 'a', 'up']}]},
          {t: 'IP manzillar berildi.', a: [{tag: ['PC0', '_', '192.168.1.10']}, {tag: ['PC1', '_', '192.168.1.11']}, {tag: ['PC2', '_', '192.168.1.12']}]},
          {t: 'PC0 → PC1 va PC0 → PC2: ikkalasi ham javob beradi.', a: [{pkt: {p: ['PC0', 'SW0', 'PC1'], back: true, l: 'ping'}}, {pkt: {p: ['PC0', 'SW0', 'PC2'], back: true, l: 'ping'}}, {say: ['PC0', 'Ikkalasidan javob bor', 'ok']}]}
        ]
      }
    }
  }
};
}
