// Kurs mavzulari (asl o‘quv reja; BSB darslari kiritilmagan) va darslar uchun umumiy yordamchilar.
window.COURSE = {
  lessons: {},
  quarters: [
    {n: 'I chorak', t: [[1, 'Kompyuter tarmoqlari nima? (LAN, Internet)'], [2, 'Packet Tracer bilan tanishuv (interfeys, kabel, ping)'], [3, 'IP manzil va subnet asoslari'], [4, 'Switch orqali LAN qurish'], [5, 'Amaliy mashg‘ulot'], [6, 'Router bilan tanishuv'], [7, 'Default gateway va ping'], [8, 'Router orqali ikki LAN’ni ulash']]},
    {n: 'II chorak', t: [[10, 'Router interfeyslari'], [11, 'Default gateway va LAN’lararo aloqa'], [12, 'Statik marshrutlash (2 router)'], [13, 'Amaliy mashg‘ulot'], [14, 'DHCP asoslari'], [15, 'DNS va Web server']]},
    {n: 'III chorak', t: [[17, 'Switch xavfsizligi (parollar, banner)'], [18, 'Router xavfsizligi'], [19, 'DNS va Web server (mahalliy sayt)'], [20, 'Kengaytirilgan DHCP (bir nechta LAN uchun)'], [21, 'Amaliy mashg‘ulot'], [22, 'E-mail server asoslari'], [23, 'FTP server'], [24, 'Simulation rejimi (paket kuzatish)'], [25, 'Mini loyiha: «Maktab ofisi»']]},
    {n: 'IV chorak', t: [[27, 'Tarmoqni rejalashtirish (diagramma, IP taqsimlash)'], [28, 'Router sozlash (marshrutlash)'], [29, 'FTP va E-mail server sozlash'], [30, 'Xavfsizlik choralarini qo‘llash'], [31, 'Amaliy mashg‘ulot'], [32, 'Simulation rejimida test qilish'], [33, 'Mini musobaqa: «Eng mukammal tarmoq»']]}
  ],
  // Packet Tracer chiqaradigan matnlarga o‘xshash natijalar
  out: {
    ping(ip, ttl, lost) {
      lost = lost || 0;
      const r = [];
      for (let i = 0; i < 4; i++) r.push(i < lost ? 'Request timed out.' : 'Reply from ' + ip + ': bytes=32 time<1ms TTL=' + ttl);
      const ok = 4 - lost;
      return '\nPinging ' + ip + ' with 32 bytes of data:\n\n' + r.join('\n') + '\n\nPing statistics for ' + ip + ':\n    Packets: Sent = 4, Received = ' + ok + ', Lost = ' + lost + ' (' + lost * 25 + '% loss),' +
        (ok ? '\nApproximate round trip times in milli-seconds:\n    Minimum = 0ms, Maximum = 0ms, Average = 0ms' : '');
    },
    brief(rows) {
      return 'Interface              IP-Address      OK? Method Status                Protocol\n' +
        rows.map(r => r[0].padEnd(23) + r[1].padEnd(16) + 'YES ' + r[2].padEnd(7) + r[3].padEnd(22) + r[4]).join('\n');
    },
    // nets: [tarmoq, interfeys IP, interfeys] (C/L) yoki ['S', tarmoq, keyingi qadam]; gw — default marshrut bo‘lsa
    route(nets, gw) {
      const cls = n => { const o = n.split('.'); return +o[0] < 128 ? o[0] + '.0.0.0/8' : +o[0] < 192 ? o[0] + '.' + o[1] + '.0.0/16' : n + '/24' };
      return 'Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP\n       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area\n       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2\n       E1 - OSPF external type 1, E2 - OSPF external type 2, E - EGP\n       i - IS-IS, L1 - IS-IS level-1, L2 - IS-IS level-2, ia - IS-IS inter area\n       * - candidate default, U - per-user static route, o - ODR\n       P - periodic downloaded static route\n\nGateway of last resort is ' + (gw ? gw + ' to network 0.0.0.0' : 'not set') + '\n\n' +
        nets.map(n => n[0] === 'S' ? (n[1] === '0.0.0.0' ? 'S*   0.0.0.0/0 [1/0] via ' : 'S    ' + n[1] + '/24 [1/0] via ') + n[2] :
          '     ' + cls(n[0]) + ' is variably subnetted, 2 subnets, 2 masks\nC       ' + n[0] + '/24 is directly connected, ' + n[2] + '\nL       ' + n[1] + '/32 is directly connected, ' + n[2]).join('\n');
    },
    ipconfig(ip, gw) {
      return '\nFastEthernet0 Connection:(default port)\n\n   Connection-specific DNS Suffix..: \n   Link-local IPv6 Address.........: FE80::201:C9FF:FE4A:' + ip.split('.')[3] + '01\n   IPv6 Address....................: ::\n   IPv4 Address....................: ' + ip + '\n   Subnet Mask.....................: 255.255.255.0\n   Default Gateway.................: ::\n                                     ' + (gw || '0.0.0.0');
    },
    up(ifc) {
      return '\n%LINK-5-CHANGED: Interface ' + ifc + ', changed state to up\n\n%LINEPROTO-5-UPDOWN: Line protocol on Interface ' + ifc + ', changed state to up';
    }
  }
};

// Bosh sahifadagi jonli topologiya
COURSE.hero = {
  hh: 250, mh: 440,
  devs: [
    {id: 'PC1', t: 'pc', x: .08, y: .45, tag: {_: '192.168.10.10'}},
    {id: 'SW1', t: 'switch', x: .29, y: .45},
    {id: 'R1', t: 'router', x: .5, y: .45},
    {id: 'SW2', t: 'switch', x: .71, y: .45},
    {id: 'PC2', t: 'pc', x: .92, y: .45, tag: {_: '192.168.20.10'}}
  ],
  links: [
    {id: 'L1', a: ['PC1', 'Fa0'], b: ['SW1', 'Fa0/1']},
    {id: 'L2', a: ['SW1', 'G0/1'], b: ['R1', 'G0/0']},
    {id: 'L3', a: ['R1', 'G0/1'], b: ['SW2', 'G0/1']},
    {id: 'L4', a: ['SW2', 'Fa0/1'], b: ['PC2', 'Fa0']}
  ],
  steps: [
    {a: [{pkt: {p: ['PC1', 'SW1', 'R1', 'SW2', 'PC2'], back: true, l: 'ping'}}]},
    {a: [{wait: 700}]}
  ]
};
