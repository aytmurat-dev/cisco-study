// 15-dars: DNS va Web server
{
const O = COURSE.out;

const devs = (o) => [
  {id: 'PC1', t: 'pc', x: .1, y: .25, tag: {ip: '192.168.10.11', dns: 'DNS 192.168.10.5'}},
  {id: 'PC2', t: 'pc', x: .1, y: .75, tag: {ip: '192.168.10.12', dns: 'DNS 192.168.10.5'}},
  {id: 'SW1', t: 'switch', x: .45, y: .5},
  {id: 'DNS', t: 'server', x: .85, y: .22, n: 'DNS server', tag: {ip: '192.168.10.5'}},
  {id: 'WEB', t: 'server', x: .85, y: .78, n: 'Web server', tag: {ip: '192.168.10.6'}}
].map(d => Object.assign(d, (o || {})[d.id]));
const links = () => [
  {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
  {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
  {id: 'L3', a: ['SW1', 'Fa0/23'], b: ['DNS', 'Fa0']},
  {id: 'L4', a: ['SW1', 'Fa0/24'], b: ['WEB', 'Fa0']}
];
const SZ = {hh: 440, mh: 660};
const NS = (name, ip) => 'Server: [192.168.10.5]\nAddress:  192.168.10.5\n\nNon-authoritative answer:\nName:   ' + name + '\nAddress:  ' + ip;
const NOHOST = name => 'Ping request could not find host ' + name + '. Please check the name and try again.';

COURSE.lessons[15] = {
  lead: 'Saytni ochganda biz <code>www.maktab.uz</code> deb yozamiz, raqam emas. Lekin tarmoq faqat IP manzilni tushunadi. Nomni manzilga <b>DNS</b> aylantiradi, sahifani esa <b>Web server</b> beradi. Bugun ikkalasini sozlab, o‘z maktab saytimizni ochamiz.',
  goals: [
    'DNS qanday ishlashini (nom → IP) tushuntirasiz',
    'Packet Tracer serverida <b>HTTP</b> va <b>DNS</b> xizmatlarini sozlaysiz',
    'Kompyuterga DNS server manzilini yozib, saytni nom bilan ochasiz',
    '<code>nslookup</code> va <code>ping</code> bilan DNS ni tekshirasiz'
  ],
  analogy: {t: 'O‘xshatish: telefon kitobchasi', p: 'Do‘stingizga qo‘ng‘iroq qilish uchun uning raqamini yodlamaysiz: telefoningizdagi kontaktlardan «Aziz» ni bosasiz, telefon esa raqamni o‘zi topadi. <b>DNS</b> — Internetning kontaktlar kitobchasi: <code>www.maktab.uz</code> → <code>192.168.10.6</code>. Raqam topilgach, «qo‘ng‘iroq» — ya’ni sahifa so‘rovi — <b>Web server</b>ga ketadi.'},

  scenes: [
    {
      title: 'Nomdan manzilga: DNS so‘rovi',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
      steps: [
        {t: 'PC1 → Desktop → <b>Web Browser</b>: <code>http://www.maktab.uz</code>. Lekin paket yuborish uchun <b>IP manzil</b> kerak.', a: [{hi: 'PC1'}, {say: ['PC1', 'www.maktab.uz — manzili qaysi?']}]},
        {t: 'PC1 o‘z sozlamasidagi DNS serverga (<code>192.168.10.5</code>) so‘rov yuboradi.', a: [{pkt: {p: ['PC1', 'SW1', 'DNS'], c: 'arp', l: 'DNS?'}}, {hi: 'DNS'}]},
        {t: 'DNS server o‘z yozuvlaridan topadi: <b>A yozuvi</b> <code>www.maktab.uz → 192.168.10.6</code>.', a: [{say: ['DNS', 'A: www.maktab.uz = 192.168.10.6']}]},
        {t: 'Javob PC1 ga qaytadi. Endi PC1 manzilni biladi.', a: [{pkt: {p: ['DNS', 'SW1', 'PC1'], c: 'rep', l: '.10.6'}}, {say: ['PC1', 'www.maktab.uz = 192.168.10.6', 'ok']}]}
      ]
    },
    {
      title: 'Sahifani olish: HTTP',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs(),
      steps: [
        {t: 'PC1 Web serverga (<code>192.168.10.6</code>) <b>HTTP so‘rov</b> yuboradi: «<code>index.html</code> ni bering». Port — <b>80</b>.', a: [{pkt: {p: ['PC1', 'SW1', 'WEB'], l: 'HTTP GET'}}, {hi: 'WEB'}]},
        {t: 'Web server <code>index.html</code> faylini topadi.', a: [{say: ['WEB', 'index.html — bor']}]},
        {t: 'Sahifa PC1 ga qaytadi va brauzerda ochiladi.', a: [{pkt: {p: ['WEB', 'SW1', 'PC1'], c: 'rep', l: 'sahifa'}}, {say: ['PC1', '«Maktabimiz sayti» ochildi', 'ok']}]},
        {t: 'Xulosa: avval <b>DNS</b> (nom → IP), keyin <b>HTTP</b> (sahifa). Ikkala server bitta kompyuterda ham bo‘lishi mumkin.', a: [{hi: ['DNS', 'WEB']}]}
      ]
    },
    {
      title: 'DNS yozilmagan kompyuter',
      hh: SZ.hh, mh: SZ.mh, links: links(), devs: devs({PC2: {tag: {ip: '192.168.10.12', dns: 'DNS: yo‘q'}}}),
      steps: [
        {t: 'PC2 da <b>DNS Server</b> maydoni bo‘sh.', a: [{hi: 'PC2'}]},
        {t: 'Brauzerda <code>www.maktab.uz</code>: PC2 kimdan so‘rashni bilmaydi. Natija: <code>Host Name Unresolved</code>.', a: [{pkt: {p: ['PC2'], l: 'DNS?'}}, {say: ['PC2', 'Host Name Unresolved', 'err']}]},
        {t: 'Lekin <code>http://192.168.10.6</code> deb yozilsa, sahifa ochiladi: DNS kerak emas. Demak muammo tarmoqda emas, aynan <b>DNS</b> da.', a: [{pkt: {p: ['PC2', 'SW1', 'WEB'], back: true, l: 'HTTP', bl: 'sahifa'}}, {say: ['PC2', 'IP bilan ochildi', 'ok']}]},
        {t: 'IP Configuration → DNS Server: <code>192.168.10.5</code>. Endi nom bilan ham ochiladi.', a: [{tag: ['PC2', 'dns', 'DNS 192.168.10.5']}, {pkt: {p: ['PC2', 'SW1', 'DNS'], c: 'arp', l: 'DNS?'}}, {pkt: {p: ['DNS', 'SW1', 'PC2'], c: 'rep', l: '.10.6'}}, {pkt: {p: ['PC2', 'SW1', 'WEB'], back: true, l: 'HTTP', bl: 'sahifa'}}, {say: ['PC2', 'www.maktab.uz ochildi', 'ok']}]}
      ]
    }
  ],

  theory: `
<section><h3>DNS nima?</h3>
<p><b>DNS</b> (Domain Name System) — domen nomlarini IP manzillarga aylantiradigan xizmat. Odamlarga nom qulay (<code>www.maktab.uz</code>), kompyuterlarga esa raqam (<code>192.168.10.6</code>).</p>
<p>DNS so‘rovlari <b>53-port</b> orqali yuboriladi.</p>
</section>
<section><h3>Domen nomi tuzilishi</h3>
<p><code>www . maktab . uz</code> — o‘ngdan chapga o‘qiladi:</p>
<ul><li><code>uz</code> — yuqori daraja (mamlakat): uz, ru, com, org…</li><li><code>maktab</code> — tashkilot domeni.</li><li><code>www</code> — shu domendagi kompyuter (xizmat) nomi.</li></ul>
</section>
<section><h3>DNS yozuvlari</h3>
<div class="tbl"><table><thead><tr><th>Turi</th><th>Ma’nosi</th><th>Misol</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>Nom → IPv4 manzil</td><td>www.maktab.uz → 192.168.10.6</td></tr>
<tr><td><b>CNAME</b></td><td>Taxallus: bir nom boshqasiga</td><td>maktab.uz → www.maktab.uz</td></tr>
<tr><td><b>MX</b></td><td>Pochta serveri</td><td>mail.maktab.uz (22-dars)</td></tr></tbody></table></div>
</section>
<section><h3>Web server va HTTP</h3>
<p><b>Web server</b> — sahifalarni (HTML fayllar) saqlaydi va brauzer so‘raganda yuboradi.</p>
<ul><li><b>HTTP</b> — sahifa yuborish qoidasi, <b>80-port</b>.</li><li><b>HTTPS</b> — shifrlangan HTTP, <b>443-port</b>.</li><li>Bosh sahifa odatda <code>index.html</code>.</li></ul>
</section>
<section class="wide"><h3>Packet Tracer’da sozlash</h3>
<div class="tbl"><table><thead><tr><th>Qayerda</th><th>Nima qilinadi</th></tr></thead><tbody>
<tr><td>Web server → Desktop → IP Configuration</td><td>IP <code>192.168.10.6</code>, maska, gateway — statik</td></tr>
<tr><td>Web server → Services → <b>HTTP</b></td><td>HTTP: <b>On</b>. <code>index.html</code> → <b>edit</b>: matnni o‘zgartirib, <b>Save</b></td></tr>
<tr><td>DNS server → Services → <b>DNS</b></td><td>DNS Service: <b>On</b>. Name: <code>www.maktab.uz</code>, Type: <b>A Record</b>, Address: <code>192.168.10.6</code> → <b>Add</b></td></tr>
<tr><td>PC → Desktop → IP Configuration</td><td><b>DNS Server</b>: <code>192.168.10.5</code> (yoki DHCP orqali — 14-dars)</td></tr>
<tr><td>PC → Desktop → <b>Web Browser</b></td><td>URL: <code>http://www.maktab.uz</code> → <b>Go</b></td></tr></tbody></table></div>
<p>Kichik tarmoqda DNS va HTTP bitta serverda ham yoqilishi mumkin: unda A yozuvi serverning o‘z manziliga qaratiladi.</p>
</section>
<section><h3>Klient–server jarayoni</h3>
<ol><li>Brauzer nomni DNS serverdan so‘raydi.</li><li>DNS IP manzilni qaytaradi.</li><li>Brauzer shu IP ga HTTP so‘rov yuboradi.</li><li>Web server sahifani qaytaradi.</li></ol>
</section>
<section><h3>Tekshirish</h3>
<ul><li><code>nslookup www.maktab.uz</code> — DNS javobini ko‘rish.</li><li><code>ping www.maktab.uz</code> — avval nom manzilga aylantiriladi (<code>Pinging 192.168.10.6 …</code>), keyin ping.</li><li>Sayt nom bilan ochilmasa, <b>IP bilan</b> oching: ochilsa — muammo DNS da.</li></ul>
</section>`,

  cli: [
    {title: '1. PC1: DNS ni tekshirish', p: 'PC1 da DNS Server = <code>192.168.10.5</code>, DNS serverda A yozuvi qo‘shilgan.', dev: 'PC1', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'nslookup www.maktab.uz', n: 'Nom → IP', o: NS('www.maktab.uz', '192.168.10.6')},
      {p: 'C:\\>', c: 'ping www.maktab.uz', n: 'Ping nom bilan: avval DNS, keyin ping', o: O.ping('192.168.10.6', 128)}
    ]},
    {title: '2. PC2: DNS yozilmaganda', dev: 'PC2', pc: 1, end: 'C:\\>', lines: [
      {p: 'C:\\>', c: 'ping www.maktab.uz', n: 'Nom topilmaydi', o: NOHOST('www.maktab.uz')},
      {p: 'C:\\>', c: 'ping 192.168.10.6', n: 'IP bilan ishlaydi: tarmoq joyida', o: O.ping('192.168.10.6', 128)}
    ]}
  ],

  mistakes: [
    ['Brauzerda <code>Host Name Unresolved</code>', 'PC da DNS server yozilmagan yoki DNS xizmati o‘chiq', 'PC: DNS Server maydoni; serverda DNS — On'],
    ['IP bilan ochiladi, nom bilan yo‘q', 'DNS da A yozuvi yo‘q yoki nom xato (masalan <code>www.maktab.uz </code> bo‘sh joy bilan)', 'Services → DNS: yozuvni tekshiring, Add bosilganmi'],
    ['IP bilan ham ochilmaydi', 'HTTP xizmati o‘chiq yoki tarmoq muammosi', 'Avval <code>ping 192.168.10.6</code>, keyin HTTP — On'],
    ['A yozuvi noto‘g‘ri IP ga qaratilgan', 'Masalan DNS serverning o‘z manzili yozilgan, lekin u yerda HTTP yo‘q', 'A yozuvi — web server IP si'],
    ['Sahifadagi o‘zgarish ko‘rinmayapti', '<code>index.html</code> tahririda Save bosilmagan', 'Edit → Save, brauzerda Go'],
    ['Boshqa LAN dagi PC saytni ocholmaydi', 'Serverda gateway yo‘q', 'Serverga gateway yozing (7-dars)']
  ],

  practice: {
    title: 'Maktab sayti',
    html: `<p><b>Vaziyat:</b> Maktab o‘z ichki saytini ochmoqchi. Bitta server ham DNS, ham Web vazifasini bajaradi.</p>
<div class="tbl"><table><thead><tr><th>Qurilma</th><th>IP</th><th>DNS</th></tr></thead><tbody>
<tr><td>Server0</td><td>192.168.10.5</td><td>—</td></tr><tr><td>PC1</td><td>192.168.10.11</td><td>192.168.10.5</td></tr><tr><td>PC2</td><td>192.168.10.12</td><td>192.168.10.5</td></tr></tbody></table></div>
<ol><li>Switch, server va 2 ta PC ni ulang, manzillarni bering.</li><li>Serverda HTTP ni yoqing va <code>index.html</code> ga «<b>[Maktab nomi] — ichki sayt</b>» va sinfingiz nomini yozing.</li><li>Serverda DNS: <code>www.maktab.uz</code> → A → <code>192.168.10.5</code>. Qo‘shimcha: <code>kutubxona.maktab.uz</code> → shu manzil.</li><li>PC1 brauzerida ikkala nomni oching.</li><li>PC2 dan <code>nslookup www.maktab.uz</code> va <code>ping kutubxona.maktab.uz</code>.</li></ol>`,
    sol: {
      html: `<h4>Javob</h4><ul><li>Ikkala nom ham bitta IP ga (<code>192.168.10.5</code>) qaraydi, shuning uchun ikkalasida bir xil sahifa ochiladi. Bitta server bir nechta nomga ega bo‘lishi mumkin.</li><li><code>nslookup</code>: <code>Name: www.maktab.uz, Address: 192.168.10.5</code>.</li></ul>`,
      scene: {
        hh: 400, mh: 600,
        devs: [
          {id: 'PC1', t: 'pc', x: .1, y: .25, tag: {ip: '192.168.10.11'}},
          {id: 'PC2', t: 'pc', x: .1, y: .75, tag: {ip: '192.168.10.12'}},
          {id: 'SW1', t: 'switch', x: .48, y: .5},
          {id: 'SRV', t: 'server', x: .86, y: .5, n: 'Server0', tag: {ip: '192.168.10.5', s: 'DNS + HTTP'}}
        ],
        links: [
          {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
          {id: 'L2', a: ['PC2', 'Fa0'], b: ['SW1', 'Fa0/2']},
          {id: 'L3', a: ['SW1', 'Fa0/24'], b: ['SRV', 'Fa0']}
        ],
        steps: [
          {t: 'Serverda HTTP va DNS yoqildi, ikkita A yozuvi qo‘shildi.', a: [{hi: 'SRV'}, {say: ['SRV', 'www, kutubxona → .10.5']}]},
          {t: 'PC larda DNS Server = <code>192.168.10.5</code>.', a: [{tag: ['PC1', 'd', 'DNS 192.168.10.5']}, {tag: ['PC2', 'd', 'DNS 192.168.10.5']}]},
          {t: 'PC1: <code>www.maktab.uz</code> — DNS so‘rovi, keyin HTTP.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], c: 'arp', l: 'DNS?', back: true, bl: '.10.5'}}, {pkt: {p: ['PC1', 'SW1', 'SRV'], back: true, l: 'HTTP', bl: 'sahifa'}}, {say: ['PC1', 'Sayt ochildi', 'ok']}]},
          {t: 'PC2: <code>ping kutubxona.maktab.uz</code> → <code>Pinging 192.168.10.5</code>.', a: [{pkt: {p: ['PC2', 'SW1', 'SRV'], back: true, l: 'ping'}}, {say: ['PC2', 'Reply from 192.168.10.5', 'ok']}]}
        ]
      },
      cli: [
        {title: 'PC2: tekshiruv', dev: 'PC2', pc: 1, end: 'C:\\>', lines: [
          {p: 'C:\\>', c: 'nslookup www.maktab.uz', o: NS('www.maktab.uz', '192.168.10.5')},
          {p: 'C:\\>', c: 'ping kutubxona.maktab.uz', o: O.ping('192.168.10.5', 128)}
        ]}
      ]
    }
  },

  homework: {
    title: 'DNS va DHCP birga',
    html: `<ol><li>Amaliy topshiriqdagi tarmoqqa router qo‘shing (G0/0 = <code>192.168.10.1</code>) va unda DHCP ni sozlang (14-dars). Hovuzga <code>dns-server 192.168.10.5</code> ni albatta qo‘shing.</li><li>PC larni DHCP ga o‘tkazing. Ular DNS ni ham oldimi? Saytni nom bilan ochib tekshiring.</li></ol>
<h4>Daftaringizga yozing</h4>
<ol><li>Brauzerga <code>www.maktab.uz</code> yozilgandan sahifa ochilguncha bo‘ladigan 4 qadamni yozing.</li><li>DNS, HTTP va HTTPS qaysi portlardan foydalanadi?</li><li>Sayt nom bilan ochilmayapti. Muammo DNS da ekanini qanday aniqlaysiz?</li></ol>`,
    sol: {
      html: `<h4>Javoblar</h4><ul><li>Hovuzda <code>dns-server</code> bo‘lsa, PC lar DNS manzilini ham avtomatik oladi va sayt nom bilan ochiladi.</li></ul>
<ol><li>(1) Brauzer DNS serverga nomni so‘raydi; (2) DNS IP manzilni qaytaradi; (3) Brauzer shu IP ga HTTP so‘rov yuboradi; (4) Web server sahifani qaytaradi.</li><li>DNS — 53, HTTP — 80, HTTPS — 443.</li><li>Saytni IP manzil bilan ochib ko‘ring (yoki <code>nslookup</code>). IP bilan ochilsa, nom bilan ochilmasa — muammo DNS da.</li></ol>`,
      scene: {
        hh: 420, mh: 640,
        devs: [
          {id: 'PC1', t: 'pc', x: .1, y: .25, tag: {ip: 'IP: DHCP'}},
          {id: 'PC2', t: 'pc', x: .1, y: .75, tag: {ip: 'IP: DHCP'}},
          {id: 'SW1', t: 'switch', x: .45, y: .5},
          {id: 'R1', t: 'router', x: .82, y: .22, up: 1, n: 'R1 (DHCP)', tag: {_: '192.168.10.1'}},
          {id: 'SRV', t: 'server', x: .82, y: .78, n: 'Server0', tag: {ip: '192.168.10.5'}}
        ],
        links: [
          {id: 'L1', a: ['PC1', ''], b: ['SW1', '']},
          {id: 'L2', a: ['PC2', ''], b: ['SW1', '']},
          {id: 'L3', a: ['SW1', ''], b: ['R1', 'G0/0']},
          {id: 'L4', a: ['SW1', ''], b: ['SRV', '']}
        ],
        steps: [
          {t: 'PC1 DHCP dan IP, gateway va <b>DNS</b> ni oladi.', a: [{pkt: {p: ['PC1', 'SW1', 'R1'], c: 'arp', l: 'DHCP'}}, {pkt: {p: ['R1', 'SW1', 'PC1'], c: 'rep', l: 'Ack'}}, {tag: ['PC1', 'ip', '192.168.10.11']}, {tag: ['PC1', 'd', 'DNS 192.168.10.5']}]},
          {t: '1–2: DNS so‘rovi va javobi.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], c: 'arp', l: 'DNS?', back: true, bl: '.10.5'}}]},
          {t: '3–4: HTTP so‘rovi va sahifa.', a: [{pkt: {p: ['PC1', 'SW1', 'SRV'], l: 'HTTP', back: true, bl: 'sahifa'}}, {say: ['PC1', 'www.maktab.uz ochildi', 'ok']}]}
        ]
      }
    }
  },

  quiz: [
    {q: 'DNS nima qiladi?', a: ['IP manzil tarqatadi', 'Domen nomini IP manzilga aylantiradi', 'Sahifani saqlaydi', 'Paketni shifrlaydi'], c: 1},
    {q: 'Web sahifalar qaysi protokol orqali yuboriladi?', a: ['DHCP', 'HTTP', 'DNS', 'ARP'], c: 1},
    {q: 'HTTP qaysi portdan foydalanadi?', a: ['53', '80', '443', '25'], c: 1},
    {q: 'DNS so‘rovlari qaysi portdan yuboriladi?', a: ['53', '80', '21', '443'], c: 0},
    {q: 'Nomni IPv4 manzilga bog‘laydigan DNS yozuvi?', a: ['MX', 'CNAME', 'A', 'NS'], c: 2},
    {q: 'Kompyuterga DNS server manzili qayerda yoziladi?', a: ['Desktop → IP Configuration → DNS Server', 'Services → HTTP', 'CLI → enable', 'Physical'], c: 0},
    {q: 'Sayt IP bilan ochiladi, nom bilan yo‘q. Muammo qayerda?', a: ['Kabelda', 'Web serverda', 'DNS da', 'Switchda'], c: 2},
    {q: 'Packet Tracer’da serverda DNS yozuvi qayerda qo‘shiladi?', a: ['Desktop → Command Prompt', 'Services → DNS', 'Config → Settings', 'Physical'], c: 1},
    {q: 'Brauzer sahifani ochishda qaysi tartibda ishlaydi?', a: ['Avval HTTP, keyin DNS', 'Avval DNS, keyin HTTP', 'Faqat HTTP', 'Faqat DNS'], c: 1},
    {q: '<code>nslookup www.maktab.uz</code> nimani ko‘rsatadi?', a: ['Sahifa matnini', 'Nomga mos IP manzilni va qaysi DNS server javob berganini', 'MAC jadvalini', 'Marshrutni'], c: 1}
  ]
};
}
