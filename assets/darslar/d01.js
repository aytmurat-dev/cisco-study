// 1-dars: Kompyuter tarmoqlari nima? (LAN, Internet)
{
const O = COURSE.out;

COURSE.lessons[1] = {
  lead: 'Telefoningizdagi xabar, sinfdagi printer, maktab saytidagi baho: bularning hammasi <b>tarmoq</b> orqali ishlaydi. Bugun tarmoq nima ekanini, uning qurilmalarini va <b>LAN</b> bilan <b>Internet</b> farqini bilib olamiz.',

  goals: [
    'Kompyuter tarmog‘i nima va nima uchun kerakligini tushuntirasiz',
    'Kompyuter, switch, router, server va kabelning vazifasini ajratasiz',
    'LAN, WAN va Internet farqini misollar bilan aytasiz',
    'Ma’lumot tarmoqda <b>paketlar</b> bo‘lib yurishini bilasiz'
  ],

  result: 'daftaringizda informatika xonasining to‘liq tarmoq sxemasi: qurilmalar, kabellar va LAN chegarasi.',

  analogy: {t: 'O‘xshatish: shahar yo‘llari', p: 'Kompyuterlar — uylar, kabellar — yo‘llar, <b>switch</b> — mahalla ichidagi chorraha, <b>router</b> — mahalladan katta shahar yo‘liga chiqadigan darvoza. Mahalla — bu <b>LAN</b>, butun mamlakat yo‘llari — <b>Internet</b>. Xatlar (ma’lumot) yo‘llar bo‘ylab bo‘lak-bo‘lak bo‘lib yuradi.'},

  steps: [
    {t: 'Tarmoq nima va nima uchun kerak?', sc: 0,
      h: `<p><b>Kompyuter tarmog‘i</b> — ma’lumot almashish uchun kabel yoki Wi-Fi orqali bog‘langan ikki yoki undan ortiq qurilma. Tarmoq uchta narsani beradi:</p>
<ul><li><b>Umumiy resurs</b>: bitta printer va bitta Internet ulanishi hammaga yetadi.</li><li><b>Aloqa</b>: xabar, pochta, video qo‘ng‘iroq.</li><li><b>Bitta joyda saqlash</b>: fayllar serverda turadi va istalgan kompyuterdan ochiladi.</li></ul>`,
      k: 'Hamma qurilma markazdagi switchga alohida kabel bilan ulansa, bu <b>yulduz topologiya</b>. Bitta kabel uzilsa, faqat bitta kompyuter uziladi.',
      q: {q: 'Sinfda yulduz topologiya. O‘quvchi 1 ning kabeli uzildi. Nima bo‘ladi?', a: ['Butun sinf tarmoqdan uziladi', 'Faqat O‘quvchi 1 uziladi', 'Hech kim uzilmaydi'], c: 1, w: 'Har bir kompyuterning o‘z kabeli bor, qolganlari ishlayveradi.'}},
    {t: 'Qurilmalar: kim nima ish qiladi?',
      h: `<p>Kursda shu beshta qurilma bilan ishlaymiz. Ularning vazifasini aralashtirmaslik juda muhim.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>Vazifasi</th><th>Misol</th></tr></thead><tbody>
<tr><td><b>Host</b> (oxirgi qurilma)</td><td>Ma’lumot yuboradi va qabul qiladi</td><td>Kompyuter, telefon, printer</td></tr>
<tr><td><b>Switch</b></td><td><b>Bitta tarmoq ichidagi</b> qurilmalarni bog‘laydi</td><td>Informatika xonasidagi switch</td></tr>
<tr><td><b>Router</b></td><td><b>Turli tarmoqlarni</b> bog‘laydi</td><td>Maktabni Internetga ulaydigan router</td></tr>
<tr><td><b>Server</b></td><td>Boshqalarga xizmat beradi</td><td>Sayt, fayl yoki pochta serveri</td></tr>
<tr><td><b>Kabel yoki Wi-Fi</b></td><td>Ma’lumot yuradigan yo‘l</td><td>Mis kabel, optik tola, radio to‘lqin</td></tr></tbody></table></div>
<p>Xizmat so‘ragan qurilma <b>klient</b>, xizmat bergani <b>server</b> deyiladi. Brauzer — klient, sayt turgan kompyuter — server.</p>`,
      k: 'Switch — bitta tarmoq <b>ichida</b>. Router — tarmoqlar <b>orasida</b>.',
      q: {q: 'Maktab tarmog‘ini Internetga ulash kerak. Qaysi qurilma kerak?', a: ['Switch', 'Printer', 'Router'], c: 2, w: 'Maktab va Internet — ikki xil tarmoq. Ularni router bog‘laydi.'}},
    {t: 'LAN, WAN va Internet', sc: 1,
      h: `<p>Tarmoqlar qamroviga qarab ajratiladi:</p>
<div class="tbl"><table><thead><tr><th>Turi</th><th>Qamrovi</th><th>Misol</th></tr></thead><tbody>
<tr><td><b>PAN</b></td><td>Bir necha metr</td><td>Telefon va Bluetooth quloqchin</td></tr>
<tr><td><b>LAN</b></td><td>Xona, bino</td><td>Informatika xonasi, uy tarmog‘i</td></tr>
<tr><td><b>MAN</b></td><td>Shahar</td><td>Shahar maktablarini bog‘lagan tarmoq</td></tr>
<tr><td><b>WAN</b></td><td>Mamlakat, dunyo</td><td>Bank filiallari tarmog‘i</td></tr></tbody></table></div>
<p><b>Internet</b> — dunyodagi tarmoqlarni bog‘lagan eng katta WAN, «tarmoqlar tarmog‘i». Unga <b>provayder</b> (ISP) orqali ulanamiz.</p>`,
      k: 'Wi-Fi — Internet emas. Wi-Fi qurilmani <b>LAN</b>ga simsiz ulaydi. Internetga esa router va provayder orqali chiqiladi.',
      q: {q: 'Telefonda Wi-Fi belgisi to‘liq, lekin saytlar ochilmayapti. Bu mumkinmi?', a: ['Ha: LAN bor, lekin Internetga chiqish yo‘q', 'Yo‘q: Wi-Fi bo‘lsa, Internet ham bor'], c: 0, w: 'Telefon routerga ulangan, lekin router bilan provayder orasida aloqa uzilgan bo‘lishi mumkin.'}},
    {t: 'Ma’lumot paketlarga bo‘linib yuradi', sc: 2,
      h: '<p>Katta fayl tarmoqdan bir butun bo‘lib o‘tmaydi. U kichik bo‘laklarga, ya’ni <b>paketlarga</b> bo‘linadi. Har bir paketda kimdan va kimga ekani yoziladi. Shu sababli bitta kabeldan ko‘p odam bir vaqtda foydalana oladi, yo‘lda yo‘qolgan bo‘lakni esa qayta yuborish mumkin.</p>',
      k: 'Paket = ma’lumot bo‘lagi + yuboruvchi manzili + qabul qiluvchi manzili.',
      q: {q: 'Uchta paketdan ikkinchisi yo‘lda yo‘qoldi. Nima qilish yetarli?', a: ['Faylni boshidan to‘liq yuborish', 'Faqat ikkinchi paketni qayta yuborish', 'Kabelni almashtirish'], c: 1, w: 'Paketlar raqamlangan, shuning uchun faqat yetishmagani qayta so‘raladi.'}},
    {t: 'Manzil: paket kimga borishini qayerdan biladi?', cli: 0,
      h: '<p>Xat yetib borishi uchun uy manzili kerak. Tarmoqda bu — <b>IP manzil</b>, masalan <code>192.168.1.10</code>. Har bir qurilmaning o‘z IP manzili bor. Uni 3-darsda batafsil o‘rganamiz.</p><p>Quyida Packet Tracer’dagi virtual kompyuter ikkita buyruq bajaradi: o‘z manzilini ko‘radi va qo‘shnisini «chaqiradi». Hozir faqat kuzating. Keyingi darsda buni o‘zingiz qilasiz.</p>',
      k: '<code>ipconfig</code> — «mening manzilim qanday?», <code>ping</code> — «meni eshityapsanmi?».',
      q: {q: '<code>ping</code> yubordik va 4 marta <code>Reply from …</code> chiqdi. Bu nimani bildiradi?', a: ['Aloqa bor', 'Aloqa yo‘q', 'Fayl nusxalandi'], c: 0, w: 'Reply — javob. Qo‘shni kompyuter 4 marta javob berdi.'}}
  ],

  scenes: [
    {
      title: 'Sinfxona tarmog‘i (LAN)',
      hh: 400, mh: 600,
      devs: [
        {id: 'PC1', t: 'pc', x: .1, y: .2, n: 'O‘quvchi 1'},
        {id: 'PC2', t: 'pc', x: .1, y: .5, n: 'O‘quvchi 2'},
        {id: 'PC3', t: 'pc', x: .1, y: .8, n: 'O‘qituvchi'},
        {id: 'SW1', t: 'switch', x: .48, y: .5, hid: 1},
        {id: 'SRV', t: 'server', x: .86, y: .5, n: 'Server', tag: {_: 'umumiy fayllar'}}
      ],
      links: [
        {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1'], hid: 1},
        {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2'], hid: 1},
        {id: 'L3', a: ['PC3', 'Fa0'], b: ['SW1', 'Fa0/3'], hid: 1},
        {id: 'L4', a: ['SW1', 'Fa0/4'], b: ['SRV', 'Fa0'], hid: 1}
      ],
      zones: [{id: 'Z1', x: .01, y: .03, w: .98, h: .94, n: 'LAN — sinfxona tarmog‘i', c: 'a', hid: 1}],
      steps: [
        {t: 'Sinfda uchta kompyuter va server bor, lekin ular <b>ulanmagan</b>. Faylni berish uchun fleshka bilan yurish kerak.', a: [{x: 'SRV'}]},
        {t: 'Markazga <b>switch</b> qo‘yamiz va har bir qurilmani unga kabel bilan ulaymiz. Bu <b>yulduz</b> (star) topologiya.', a: [{add: 'SW1'}, {add: ['L1', 'L2', 'L3', 'L4']}]},
        {t: 'Endi bu — <b>LAN</b> (Local Area Network): bitta xona yoki bino ichidagi tarmoq.', a: [{add: 'Z1'}]},
        {t: 'O‘quvchi 1 serverdan faylni so‘raydi. So‘rov switch orqali serverga boradi, javob qaytadi.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], back: true, l: 'so‘rov', bl: 'fayl'}}, {say: ['PC1', 'Fayl keldi!', 'ok']}]},
        {t: 'O‘qituvchi O‘quvchi 2 ga topshiriq yuboradi. Switch xatni <b>faqat kerakli</b> kompyuterga yetkazadi.', a: [{pkt: {p: ['PC3', 'SW1', 'PC2'], l: 'topshiriq'}}, {hi: 'PC2'}]}
      ]
    },
    {
      title: 'LAN dan Internetga',
      hh: 380, mh: 640,
      devs: [
        {id: 'PC1', t: 'pc', x: .07, y: .5, n: 'O‘quvchi'},
        {id: 'SW1', t: 'switch', x: .26, y: .5},
        {id: 'R1', t: 'router', x: .45, y: .5, n: 'Maktab routeri'},
        {id: 'ISP', t: 'cloud', x: .7, y: .5, n: 'Internet (provayder)'},
        {id: 'WEB', t: 'server', x: .92, y: .5, n: 'Sayt serveri', tag: {_: 'boshqa shaharda'}}
      ],
      links: [
        {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
        {id: 'L2', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
        {id: 'L3', a: ['R1', 'G0/1'], b: ['ISP', '']},
        {id: 'L4', a: ['ISP', ''], b: ['WEB', '']}
      ],
      zones: [
        {id: 'Z1', x: .01, y: .05, w: .54, h: .9, n: 'LAN (maktab)', c: 'a'},
        {id: 'Z2', x: .6, y: .05, w: .39, h: .9, n: 'WAN / Internet', c: 'b'}
      ],
      steps: [
        {t: 'Chapda — maktab LAN i. O‘ngda — <b>Internet</b>: dunyodagi millionlab tarmoqlarni bog‘laydigan ulkan tarmoq.', a: []},
        {t: 'O‘quvchi saytni ochmoqchi. Sayt boshqa shahardagi serverda. LAN ichida u yo‘q.', a: [{hi: 'PC1'}, {say: ['PC1', 'Sayt LAN da yo‘q — tashqariga!']}]},
        {t: 'So‘rov switch orqali <b>router</b>ga keladi. Router — LAN ni tashqi tarmoq bilan bog‘laydigan «darvoza».', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], l: 'so‘rov'}}, {hi: 'R1'}]},
        {t: 'Router so‘rovni <b>provayder</b> (ISP) orqali Internetga chiqaradi. U yerdan so‘rov sayt serveriga yetadi.', a: [{pkt: {p: ['R1', 'ISP', 'WEB'], l: 'so‘rov'}}, {hi: 'WEB'}]},
        {t: 'Server sahifani qaytaradi: xuddi shu yo‘l bilan, teskari tomonga.', a: [{pkt: {p: ['WEB', 'ISP', 'R1', 'SW1', 'PC1'], c: 'rep', l: 'sahifa'}}, {say: ['PC1', 'Sayt ochildi!', 'ok']}]}
      ]
    },
    {
      title: 'Ma’lumot paketlarga bo‘linadi',
      hh: 300, mh: 520,
      devs: [
        {id: 'PC1', t: 'pc', x: .12, y: .5, n: 'PC1', tag: {_: 'rasm.jpg'}},
        {id: 'SW1', t: 'switch', x: .5, y: .5},
        {id: 'PC2', t: 'pc', x: .88, y: .5, n: 'PC2'}
      ],
      links: [
        {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
        {id: 'L2', a: ['SW1', 'Fa0/2'], b: ['PC2', 'Fa0']}
      ],
      steps: [
        {t: 'PC1 katta rasmni PC2 ga yubormoqchi. Katta fayl tarmoqdan <b>bir bo‘lak</b> bo‘lib o‘tmaydi.', a: [{hi: 'PC1'}]},
        {t: 'Fayl kichik bo‘laklarga — <b>paketlarga</b> bo‘linadi. Har bir paketda kimdan, kimga va nechanchi bo‘lak ekani yozilgan.', a: [{say: ['PC1', 'rasm.jpg → 3 ta paket']}]},
        {t: 'Paketlar ketma-ket yo‘lga chiqadi.', a: [{pkt: {p: ['PC1', 'SW1', 'PC2'], l: '1/3'}}, {pkt: {p: ['PC1', 'SW1', 'PC2'], l: '2/3'}}, {pkt: {p: ['PC1', 'SW1', 'PC2'], l: '3/3'}}]},
        {t: 'PC2 paketlarni tartib bilan yig‘adi va yana bitta fayl hosil bo‘ladi.', a: [{tag: ['PC2', '_', 'rasm.jpg']}, {say: ['PC2', 'Hammasi keldi: rasm.jpg', 'ok']}]}
      ]
    }
  ],

  cli: [
    {title: 'Kompyuter manzilini ko‘rish va qo‘shnini «chaqirish»', p: '«Ko‘rsatish» tugmasini bosing va natijani kuzating.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ipconfig', n: 'Kompyuterning IP manzili', o: O.ipconfig('192.168.1.10')},
      {p: 'C:\\>', c: 'ping 192.168.1.20', n: 'Serverga «Eshityapsanmi?» deb so‘rash. 4 ta javob — aloqa bor', o: O.ping('192.168.1.20', 128)}
    ]}
  ],

  mhead: ['Noto‘g‘ri tushuncha', 'Aslida', 'Eslab qolish uchun'],

  mistakes: [
    ['Wi-Fi va Internet — bir narsa', 'Wi-Fi — qurilmani LAN ga simsiz ulash usuli. Internet — tarmoqlar tarmog‘i', 'Wi-Fi bor, lekin Internet yo‘q bo‘lishi mumkin'],
    ['Switch kompyuterni Internetga chiqaradi', 'Switch faqat bitta tarmoq ichini bog‘laydi', 'Tarmoqdan tashqariga — router orqali'],
    ['Server — bu juda katta kompyuter', 'Server — xizmat beradigan dastur yoki kompyuter. Oddiy PC ham server bo‘la oladi', 'Server <b>xizmat beradi</b>, klient <b>so‘raydi</b>'],
    ['Fayl tarmoqdan bir butun bo‘lib o‘tadi', 'Fayl paketlarga bo‘linib yuboriladi va qayta yig‘iladi', 'Paket — ma’lumot bo‘lagi + manzillar'],
    ['Uy Wi-Fi tarmog‘i — bu WAN', 'Uy tarmog‘i bitta xonadon ichida: bu LAN', 'LAN — xona/bino, WAN — shahar/mamlakat']
  ],

  practice: {
    title: 'Informatika xonasining tarmoq sxemasi',
    html: `<p><b>Vaziyat:</b> Informatika xonasida 4 ta o‘quvchi kompyuteri, 1 ta o‘qituvchi kompyuteri va 1 ta printer bor. Hammasi bir-biri bilan bog‘lanishi va Internetga chiqishi kerak. Sxemani daftarga chizing.</p>`,
    steps: [
      ['6 ta qurilmani (5 kompyuter va printer) chizing va nomlang.', 'sxemada 6 ta host bor'],
      ['Ularni bog‘laydigan qurilmani o‘rtaga qo‘ying va hammasini unga ulang.', 'o‘rtada <b>switch</b>, undan 6 ta kabel chiqqan: yulduz'],
      ['Internetga chiqaradigan qurilmani qo‘shing.', 'switchdan keyin <b>router</b>, undan keyin Internet (provayder)'],
      ['LAN chegarasini uzuq chiziq bilan o‘rab chizing.', 'chegara ichida hostlar, switch va router. Internet tashqarida'],
      ['Har bir qurilma yoniga vazifasini bir gap bilan yozing.', 'switch va router vazifasi bir xil emas']
    ],
    sol: {
      html: `<h4>Javob</h4><ul><li>Qo‘shimcha kerak: <b>switch</b> (barcha kompyuter va printerni bitta LAN ga bog‘laydi) va <b>router</b> (LAN ni Internetga chiqaradi).</li><li>Har bir kompyuter va printer switchga alohida kabel bilan ulanadi: bu yulduz.</li><li>LAN chegarasi — router ichkari tomonigacha. Routerdan keyin provayder va Internet boshlanadi.</li></ul>`,
      scene: {
        hh: 460, mh: 700,
        devs: [
          {id: 'PC1', t: 'pc', x: .08, y: .14, n: 'O‘quvchi 1'},
          {id: 'PC2', t: 'pc', x: .08, y: .38, n: 'O‘quvchi 2'},
          {id: 'PC3', t: 'pc', x: .08, y: .62, n: 'O‘quvchi 3'},
          {id: 'PC4', t: 'pc', x: .08, y: .86, n: 'O‘quvchi 4'},
          {id: 'PCT', t: 'pc', x: .34, y: .86, n: 'O‘qituvchi'},
          {id: 'PRN', t: 'printer', x: .34, y: .14, n: 'Printer'},
          {id: 'SW1', t: 'switch', x: .34, y: .5},
          {id: 'R1', t: 'router', x: .62, y: .5},
          {id: 'ISP', t: 'cloud', x: .88, y: .5, n: 'Internet'}
        ],
        links: [
          {id: 'L1', a: ['PC1', ''], b: ['SW1', ''], hid: 1},
          {id: 'L2', a: ['PC2', ''], b: ['SW1', ''], hid: 1},
          {id: 'L3', a: ['PC3', ''], b: ['SW1', ''], hid: 1},
          {id: 'L4', a: ['PC4', ''], b: ['SW1', ''], hid: 1},
          {id: 'L5', a: ['PCT', ''], b: ['SW1', ''], hid: 1},
          {id: 'L6', a: ['PRN', ''], b: ['SW1', ''], hid: 1},
          {id: 'L7', a: ['SW1', ''], b: ['R1', ''], hid: 1},
          {id: 'L8', a: ['R1', ''], b: ['ISP', ''], hid: 1}
        ],
        zones: [{id: 'Z1', x: .01, y: .02, w: .68, h: .96, n: 'LAN', c: 'a', hid: 1}],
        steps: [
          {t: 'Qurilmalar joylashtirildi: 5 ta kompyuter va printer.', a: []},
          {t: 'Markazdagi switchga hammasini ulaymiz: yulduz topologiya.', a: [{add: ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']}]},
          {t: 'Switchni routerga, routerni provayderga (Internet) ulaymiz.', a: [{add: ['L7', 'L8']}]},
          {t: 'LAN chegarasi: switch, kompyuterlar, printer va router. Undan tashqarisi — Internet.', a: [{add: 'Z1'}]},
          {t: 'Tekshiruv: O‘quvchi 2 printerga hujjat yuboradi (LAN ichida), O‘qituvchi esa saytni ochadi (Internet orqali).', a: [{pkt: {p: ['PC2', 'SW1', 'PRN'], l: 'hujjat'}}, {pkt: {p: ['PCT', 'SW1', 'R1', 'ISP'], back: true, l: 'so‘rov', bl: 'sahifa'}}, {say: ['PCT', 'Sayt ochildi', 'ok']}]}
        ]
      }
    }
  },

  sum: [
    'Tarmoq — ma’lumot almashish uchun bog‘langan qurilmalar.',
    'Switch bitta tarmoq ichini, router turli tarmoqlarni bog‘laydi.',
    'LAN — xona yoki bino, WAN — mamlakat va dunyo. Internet — eng katta WAN.',
    'Ma’lumot paketlarga bo‘linib yuradi, har bir paketda manzillar bor.'
  ],

  terms: [['Host', 'tarmoqdagi oxirgi qurilma: kompyuter, telefon, printer'], ['Topologiya', 'qurilmalarning ulanish sxemasi'], ['Provayder (ISP)', 'Internetga ulab beradigan kompaniya'], ['Klient va server', 'xizmat so‘raydigan va xizmat beradigan tomon'], ['Paket', 'manzillari yozilgan ma’lumot bo‘lagi']],

  quiz: [
    {q: 'Kompyuter tarmog‘i nima?', a: ['Bitta kompyuterdagi dasturlar to‘plami', 'Ma’lumot almashish uchun bog‘langan ikki yoki undan ortiq qurilma', 'Faqat Internet', 'Kompyuter ichidagi kabellar'], c: 1, s: 1, w: 'Kamida ikkita qurilma va ular orasida aloqa bo‘lishi kerak.'},
    {q: 'Bitta xona yoki bino ichidagi tarmoq qanday ataladi?', a: ['WAN', 'MAN', 'LAN', 'PAN'], c: 2, s: 3, w: 'LAN — Local Area Network, mahalliy tarmoq.'},
    {q: 'Bitta tarmoq ichidagi kompyuterlarni qaysi qurilma bog‘laydi?', a: ['Switch', 'Router', 'Provayder', 'Monitor'], c: 0, s: 2, w: 'Switch bitta tarmoq ichida ishlaydi.'},
    {q: 'LAN ni Internetga qaysi qurilma ulaydi?', a: ['Switch', 'Printer', 'Router', 'Kabel'], c: 2, s: 2, w: 'Router turli tarmoqlarni bog‘laydi.'},
    {q: 'Internet nima?', a: ['Bitta katta server', 'Wi-Fi ning boshqa nomi', 'Butun dunyo tarmoqlarini bog‘lagan «tarmoqlar tarmog‘i»', 'Maktab tarmog‘i'], c: 2, s: 3, w: 'Internet bitta server yoki bitta kompaniya emas.'},
    {q: 'Brauzer sayt so‘rasa, sayt joylashgan kompyuter nima deyiladi?', a: ['Klient', 'Server', 'Switch', 'Router'], c: 1, s: 2, w: 'Brauzer so‘raydi (klient), sayt kompyuteri javob beradi (server).'},
    {q: 'Hamma qurilma markaziy switchga ulangan topologiya qanday ataladi?', a: ['Shina', 'Halqa', 'Yulduz', 'To‘liq bog‘langan'], c: 2, s: 1, w: 'Markaz switch, undan har bir qurilmaga alohida kabel chiqadi.'},
    {q: 'Katta fayl tarmoq orqali qanday uzatiladi?', a: ['Bir butun bo‘lib', 'Paketlarga bo‘linib', 'Faqat fleshka orqali', 'Faqat Wi-Fi orqali'], c: 1, s: 4, w: 'Qabul qiluvchi paketlarni qayta yig‘adi.'},
    {q: 'Telefon va Bluetooth quloqchin orasidagi tarmoq qaysi turga kiradi?', a: ['PAN', 'LAN', 'MAN', 'WAN'], c: 0, s: 3, w: 'PAN — shaxsiy tarmoq, qamrovi bir necha metr.'},
    {q: 'Uyingizni Internetga kim ulaydi?', a: ['Switch', 'Provayder (ISP)', 'Printer', 'Server'], c: 1, s: 3, w: 'ISP — Internet Service Provider.'}
  ],

  homework: {
    title: 'Uyingizdagi tarmoq',
    html: `<ol><li>Uyingizda tarmoqqa ulanadigan barcha qurilmalarni ro‘yxat qiling (telefon, noutbuk, televizor…).</li><li>Ular qanday ulangan: kabel bilanmi yoki Wi-Fi orqalimi?</li><li>Uy tarmog‘ining sxemasini chizing: qurilmalar → Wi-Fi router → provayder → Internet.</li><li>Uy tarmog‘ingiz qaysi turga kiradi: PAN, LAN, MAN yoki WAN?</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>Switch va router farqi nimada?</li><li>Klient va server farqi nimada? Har biriga bittadan misol keltiring.</li><li>Nima uchun maktablarda yulduz topologiya ishlatiladi?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>Uy tarmog‘i — <b>LAN</b>. Uydagi Wi-Fi router aslida bir nechta qurilmani bitta qutiga jamlagan: switch, router va Wi-Fi nuqtasi.</li></ul>
<ol><li><b>Switch</b> bitta tarmoq ichidagi qurilmalarni bog‘laydi. <b>Router</b> turli tarmoqlarni (masalan, uy tarmog‘ini Internet bilan) bog‘laydi.</li><li><b>Klient</b> xizmat so‘raydi (brauzer), <b>server</b> xizmat beradi (YouTube serveri videoni yuboradi).</li><li>Yulduzda har bir kompyuter alohida kabel bilan ulanadi: bitta kabel uzilsa, qolganlar ishlayveradi. Yangi kompyuter qo‘shish ham oson.</li></ol>`,
      scene: {
        hh: 380, mh: 620,
        devs: [
          {id: 'TEL', t: 'pc', x: .1, y: .2, n: 'Telefon', tag: {_: 'Wi-Fi'}},
          {id: 'NB', t: 'pc', x: .1, y: .5, n: 'Noutbuk', tag: {_: 'Wi-Fi'}},
          {id: 'TV', t: 'pc', x: .1, y: .8, n: 'Televizor', tag: {_: 'kabel'}},
          {id: 'WR', t: 'router', x: .45, y: .5, n: 'Wi-Fi router'},
          {id: 'ISP', t: 'cloud', x: .7, y: .5, n: 'Provayder'},
          {id: 'YT', t: 'server', x: .92, y: .5, n: 'Video sayt'}
        ],
        links: [
          {id: 'L1', a: ['TEL', ''], b: ['WR', ''], hid: 1},
          {id: 'L2', a: ['NB', ''], b: ['WR', ''], hid: 1},
          {id: 'L3', a: ['TV', ''], b: ['WR', ''], hid: 1},
          {id: 'L4', a: ['WR', ''], b: ['ISP', ''], hid: 1},
          {id: 'L5', a: ['ISP', ''], b: ['YT', ''], hid: 1}
        ],
        zones: [{id: 'Z1', x: .01, y: .03, w: .55, h: .94, n: 'Uy LAN i', c: 'c', hid: 1}],
        steps: [
          {t: 'Uydagi qurilmalar: telefon, noutbuk, televizor.', a: []},
          {t: 'Hammasi Wi-Fi routerga ulanadi: ba’zilari simsiz, ba’zilari kabel bilan.', a: [{add: ['L1', 'L2', 'L3']}, {add: 'Z1'}]},
          {t: 'Router provayder orqali Internetga ulangan.', a: [{add: ['L4', 'L5']}]},
          {t: 'Telefonda video ochildi: so‘rov router va provayder orqali video serverga boradi va qaytadi.', a: [{pkt: {p: ['TEL', 'WR', 'ISP', 'YT'], back: true, l: 'so‘rov', bl: 'video'}}, {say: ['TEL', 'Video ochildi', 'ok']}]}
        ]
      }
    }
  }
};
}
