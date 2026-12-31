/* Toàn bộ nội dung của web nằm ở đây. Sửa giá, giờ bay, tài khoản nhận tiền... chỉ cần sửa tệp này. */
const FVN = {
  company: {
    legal: 'Công ty TNHH Du lịch Thể thao Mạo hiểm Hòn Én',
    address: 'Thôn Đắc Lộc, phường Bắc Nha Trang, tỉnh Khánh Hòa',
    phone: '0877 02 7777',
    phoneRaw: '0877027777',
    email: 'support@flynhatrang.com',
    web: 'flynhatrang.com',
    fanpage: 'Fly Vietnam Paragliding',
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Fly Vietnam Paragliding Đắc Lộc Nha Trang')
  },

  /* Nhận tiền. Điền đủ 4 mục của "bank" thì phiếu đặt bay tự hiện mã QR chuyển khoản thật (tạo bởi img.vietqr.io).
     Để trống thì chỉ hiện mã QR MẪU.
     bin là mã ngân hàng VietQR: Vietcombank 970436, Techcombank 970407, MB 970422, BIDV 970418, VietinBank 970415, ACB 970416.
     account: số tài khoản. holder: tên chủ tài khoản. name: tên ngân hàng hiển thị cho khách. */
  payment: {
    bank: { bin: '', account: '', holder: '', name: '' },
    payOnSite: true
  },

  /* Giá theo "2-1 Sale kit mới" (bản xuất tháng 9/2026) */
  packages: [
    { id: 'paragliding', name: 'Paragliding Tour', sub: 'Dù lượn không động cơ', kind: 'pg', price: 2290000,
      duration: '10–15 phút', hours: '9:00–15:00', maxKg: 100,
      photo: 'hon-en-ba-canh', route: ['Đỉnh Hòn Én', 'Toàn cảnh Hòn Én', 'Hồ Đắc Lộc'],
      lead: 'Chạy đà từ sườn núi Hòn Én rồi lượn bằng gió, không tiếng động cơ.',
      extra: ['Xe trung chuyển đến điểm cất cánh', 'Xe địa hình Land Cruiser 80 khám phá cung đèo dốc 6 km, khoảng 30 phút', 'Phi công thực hiện động tác nhào lộn theo yêu cầu'] },
    { id: 'advance', name: 'Advance Paramotor', sub: 'Dù lượn có động cơ', kind: 'pm', price: 2290000,
      duration: '10–15 phút', hours: '6:00–8:00, 16:00–18:00', slots: { 'Sáng': '6:00–8:00', 'Chiều': '16:00–18:00' }, maxKg: 100,
      photo: 'dong-lua', route: ['Đồng lúa Vĩnh Phương', 'Sông Cái', 'Cầu gỗ Phú Kiểng', 'Toàn cảnh Nha Trang'],
      lead: 'Cất cánh từ đồng lúa Vĩnh Phương, bay dọc sông Cái nhìn về thành phố.', extra: [] },
    { id: 'premium', name: 'Premium Paramotor', sub: 'Dù lượn có động cơ', kind: 'pm', price: 2790000,
      duration: '20–25 phút', hours: '6:00–8:00, 16:00–18:00', slots: { 'Sáng': '6:00–8:00', 'Chiều': '16:00–18:00' }, maxKg: 100,
      photo: 'vinh-nha-trang', route: ['Đồng lúa Vĩnh Phương', 'Sông Cái', 'Tháp Bà', 'Hòn Chồng', 'Biển Trần Phú'],
      lead: 'Đường bay dài hơn, ra tận vịnh Nha Trang và dọc đường Trần Phú.', extra: [] },
    { id: 'night', name: 'Paramotor Night', sub: 'Bay đêm có động cơ', kind: 'pm', price: 4990000,
      duration: '20–25 phút', hours: '18:00–20:00', sessions: ['Tối'], maxKg: 100,
      photo: 'bay-dem', route: ['Toàn cảnh Nha Trang', 'Biển Trần Phú', 'Tháp Trầm Hương'],
      lead: 'Bay khi thành phố đã lên đèn, ngắm bờ biển Trần Phú từ trên cao.', extra: [] }
  ],
  /* nơi khách tự đến, khi không dùng xe đón: theo loại dù */
  sites: { pg: 'Đắc Lộc, Nha Trang', pm: 'Đồng Vĩnh Phương, Nha Trang' },
  includes: [
    'Xe đón, trả khách từ trung tâm Nha Trang',
    'Phi công giàu kinh nghiệm, đủ chứng chỉ bay theo quy định',
    'Thiết bị bay được kiểm định theo tiêu chuẩn an toàn dù lượn',
    'GoPro quay video suốt chuyến bay',
    'Bảo hiểm dù lượn, quyền lợi tối đa 100.000.000 đ',
    'Chứng chỉ hoàn thành chuyến bay và quà lưu niệm',
    'Nước và trái cây sau chuyến bay'
  ],
  addons: [
    { id: 'flycam', name: 'Flycam', price: 690000, desc: 'Quay bằng flycam lúc cất cánh, đang bay và hạ cánh.' },
    { id: 'flycam-video', name: 'Flycam video (quay và dựng)', price: 990000, desc: 'Gồm quay flycam và dựng thành video hoàn chỉnh.' }
  ],

  /* Mỗi dịch vụ một trang, nội dung theo "28-8 Proposal VN". Giá và cung đường của các gói lấy ở "packages" phía trên.
     photos: [tên tệp trong media/photo, chú thích]. steps: [tên bước, mô tả]. */
  services: [
    { id: 'du-luon', file: 'du-luon.html', name: 'Dù lượn không động cơ', title: ['Dù lượn', 'Hòn Én'],
      line: 'Chạy đà từ sườn núi rồi lượn bằng gió, không tiếng động cơ.', hero: 'du-luon-nui', card: 'du-luon-canh-cam',
      intro: 'Cánh dù làm bằng vải chuyên dụng, mang hình dạng cánh máy bay để tạo lực nâng. Bạn ngồi trong đai nối với cánh dù, bay đôi cùng phi công và cất cánh bằng cách chạy đà.',
      facts: [['Thời gian bay', '10–15 phút'], ['Giờ hoạt động', '9:00–15:00'], ['Cân nặng', '20–100 kg'], ['Điểm bay', 'Hòn Én, Đắc Lộc']],
      packs: ['paragliding'], film: 'du-luon-hon-en',
      steps: [
        ['Đón tại trung tâm', 'Xe đón bạn từ trung tâm thành phố Nha Trang.'],
        ['Lên đỉnh Hòn Én', 'Khoảng 30–40 phút trên xe địa hình Land Cruiser 80.'],
        ['Kiểm tra an toàn', 'Phi công xem gió, trải dù, kiểm tra đai, mũ và hướng dẫn hiệu lệnh.'],
        ['Chạy đà, cất cánh', 'Bạn chạy vài bước cùng phi công, cánh dù nâng cả hai lên khỏi sườn núi.'],
        ['Lượn và ghi hình', 'GoPro quay suốt chuyến. Thích cảm giác mạnh thì yêu cầu phi công nhào lộn.'],
        ['Hạ cánh', 'Bay xuống bãi hạ cánh, nghỉ với nước, trái cây và nhận chứng chỉ.']
      ],
      child: 'Trẻ em cần người lớn đồng ý và giám sát; từ 20 kg bay riêng với phi công.',
      notes: ['Bé dưới 20 kg chỉ bay chung chuyến với bố hoặc mẹ (tổng cân nặng dưới 80 kg), tuỳ điều kiện thời tiết.'],
      photos: [['du-luon-nui', 'Dù lượn bay đôi dọc sườn núi Hòn Én'], ['du-luon-canh-cam', 'Cánh dù cam trên dãy núi'], ['du-luon-bai-bay', 'Chuẩn bị tại bãi cất cánh'], ['hon-en-ba-canh', 'Ba cánh dù đỏ trên núi'], ['hon-en-ho', 'Bay đôi trên hồ Đắc Lộc'], ['hon-en-co', 'Bay đôi kèm cờ Việt Nam']] },

    { id: 'paramotor', file: 'paramotor.html', name: 'Dù lượn có động cơ', title: ['Paramotor', 'Nha Trang'],
      line: 'Cất cánh từ đồng lúa Vĩnh Phương, bay ra tận vịnh.', hero: 'paramotor-bien', card: 'paramotor-pho',
      intro: 'Một động cơ nhỏ gắn sau lưng phi công tạo lực đẩy, không cần leo núi và đường bay linh hoạt hơn. Có ba gói để chọn, gồm cả bay đêm.',
      facts: [['Thời gian bay', '10–25 phút'], ['Giờ hoạt động', '6:00–8:00, 16:00–18:00, đêm 18:00–20:00'], ['Cân nặng', '20–100 kg'], ['Điểm bay', 'Đồng Vĩnh Phương']],
      packs: ['advance', 'premium', 'night'], film: 'paramotor-nha-trang',
      steps: [
        ['Đón tại trung tâm', 'Xe đón bạn từ trung tâm thành phố Nha Trang.'],
        ['Đến đồng Vĩnh Phương', 'Đường đi dễ, bãi cất cánh nằm ngay giữa đồng lúa.'],
        ['Kiểm tra 11 bước', 'Nhiên liệu, gió, cánh dù, động cơ và đồ bảo hộ được kiểm tra trước mỗi chuyến.'],
        ['Cất cánh', 'Phi công nâng dù, động cơ đẩy và bạn rời mặt đất sau vài bước đà.'],
        ['Bay và ghi hình', 'Ngồi trong khung ghế và ngắm cảnh, GoPro quay suốt chuyến.'],
        ['Hạ cánh', 'Đáp lại bãi cũ, nghỉ với nước, trái cây và nhận chứng chỉ.']
      ],
      notes: ['Mỗi chuyến chỉ một khách đi cùng phi công.'],
      photos: [['paramotor-bien', 'Paramotor ngược nắng trên vịnh Nha Trang'], ['paramotor-pho', 'Paramotor trên bờ biển và thành phố'], ['paramotor-dem-pho', 'Paramotor bay đêm trên thành phố lên đèn'], ['dong-lua', 'Paramotor bay thấp trên đồng lúa'], ['song-cai', 'Cánh dù trên sông Cái'], ['vinh-nha-trang', 'Paramotor trên vịnh']],
      also: { title: 'Paramotor tại Phú Quốc', text: 'Điểm bay Phú Quốc sắp mở, ngắm hoàng hôn trên biển. Gọi hotline để hỏi lịch.',
        photos: [['pq-hoang-hon', 'Ngắm mặt trời lặn từ paramotor ở Phú Quốc'], ['pq-thi-tran', 'Bay đôi trên bờ biển Phú Quốc'], ['pq-ben-cang', 'Paramotor trên bến cảng Phú Quốc'], ['pq-bien-chieu', 'Biển chiều Phú Quốc nhìn từ paramotor']] } },

    { id: 'hike', file: 'hike-and-fly.html', name: 'Hike & Fly', title: ['Hike & Fly'],
      line: '3 tiếng leo núi, rồi bay dù lượn từ Hòn Én.', hero: 'hike-dinh-nui', card: 'hike-dinh-nui',
      intro: 'Trekking cung đường rừng nguyên sơ của Hòn Én rồi thả mình giữa trời xanh bằng dù lượn. Hành trình dành cho người thích khám phá.',
      facts: [['Leo núi', '3 tiếng'], ['Thời gian bay', '10–15 phút'], ['Cân nặng', '20–100 kg'], ['Điểm bay', 'Hòn Én, Đắc Lộc']],
      steps: [
        ['Trekking Hòn Én', '3 tiếng đi bộ trên cung đường rừng, dừng ngắm thung lũng dọc đường.'],
        ['Kiểm tra an toàn', 'Đến bãi cất cánh, phi công kiểm tra thiết bị và hướng dẫn bạn.'],
        ['Bay dù lượn', 'Chạy đà từ sườn núi và nhìn lại cung đường vừa đi từ trên cao.'],
        ['Hạ cánh', 'Nghỉ với nước, trái cây và nhận chứng chỉ hoàn thành chuyến bay.']
      ],
      notes: ['Mang giày thể thao đã quen chân, vì bạn đi bộ nhiều giờ.'],
      photos: [['hike-dinh-nui', 'Dừng chân ngắm thung lũng trên đường lên Hòn Én'], ['hike-xe-doan', 'Đoàn khách trên đường lên núi'], ['du-luon-bai-bay', 'Chuẩn bị tại bãi cất cánh'], ['du-luon-canh-cam', 'Cánh dù cam trên dãy núi'], ['hon-en-thung-lung', 'Cánh dù trên thung lũng Đắc Lộc'], ['hon-en-toan-canh', 'Dãy núi quanh Hòn Én']] },

    { id: 'ride', file: 'heritage-ride.html', name: 'Heritage Ride', title: ['Heritage Ride'],
      line: '3 tiếng đạp xe qua đồng lúa Vĩnh Phương, rồi bay paramotor.', hero: 'ride-dong-lua', card: 'ride-dap-xe',
      intro: 'Băng qua những cánh đồng vàng, gặp nét đẹp truyền thống địa phương trên một hành trình di sản, rồi nhìn lại tất cả từ trên cao.',
      facts: [['Đạp xe', '3 tiếng'], ['Thời gian bay', '20–25 phút'], ['Cân nặng', '20–100 kg'], ['Điểm bay', 'Đồng Vĩnh Phương']],
      route: ['Đồng lúa Vĩnh Phương', 'Sông Cái', 'Tháp Bà', 'Hòn Chồng', 'Biển Trần Phú'],
      steps: [
        ['Đạp xe đồng quê', '3 tiếng qua đồng lúa và đường làng Vĩnh Phương.'],
        ['Kiểm tra an toàn', 'Về bãi cất cánh, phi công kiểm tra thiết bị theo quy trình 11 bước.'],
        ['Bay paramotor Premium', 'Đường bay dài ra tận vịnh Nha Trang và dọc biển Trần Phú.'],
        ['Hạ cánh', 'Nghỉ với nước, trái cây và nhận chứng chỉ hoàn thành chuyến bay.']
      ],
      notes: ['Giới hạn cân nặng áp dụng cho phần bay.'],
      photos: [['ride-dong-lua', 'Paramotor trên đồng lúa lúc chiều'], ['ride-dap-xe', 'Đạp xe qua đồng Vĩnh Phương'], ['ride-nu-cuoi', 'Khách trên đường đạp xe'], ['ride-du-thuyen', 'Nhóm khách trên thuyền'], ['ruong-duong', 'Paramotor trên ruộng lúa và đường làng'], ['nui-dong-lua', 'Cất cánh từ đồng lúa dưới chân núi']] }
  ],

  /* Trang "Dịch vụ", phần vì sao chọn Fly Vietnam */
  reasons: [
    ['Được cấp phép', 'Đủ giấy chứng nhận kinh doanh hoạt động thể thao môn dù lượn.'],
    ['Phi công và thiết bị', 'Phi công được đào tạo bài bản, cánh dù và thiết bị từ Gin Gliders.'],
    ['Điểm bay riêng', 'Bãi bay chuyên biệt tại Vĩnh Phương và Đắc Lộc.'],
    ['Đưa đón tận nơi', 'Xe đón trả từ trung tâm Nha Trang, có xe địa hình lên bãi cất cánh.'],
    ['Trọn gói', 'GoPro, bảo hiểm, chứng chỉ, quà lưu niệm, nước và trái cây.'],
    ['Từ năm 2021', 'Chuyên về dù lượn không động cơ và có động cơ.']
  ],

  /* Trang "Giới thiệu", nội dung theo "28-8 Proposal VN".
     performed và joined: [ảnh trong media/photo, năm, tên sự kiện]. partners: [tệp trong media/partner, tên]. */
  about: {
    story: [
      'Fly Vietnam Paragliding được sinh ra từ khát vọng biến giấc mơ chạm đến bầu trời thành hiện thực.',
      'Thành lập từ năm 2021, chúng tôi hoạt động trong lĩnh vực thể thao hàng không mạo hiểm – giải trí, mang đến những chuyến bay paragliding (dù lượn không động cơ) và paramotor (dù lượn có động cơ) an toàn, chuyên nghiệp và tràn đầy hứng khởi.',
      'Từ những bãi bay đẹp nhất ở Nha Trang, và sắp tới là những đường chân trời rực rỡ ở Phú Quốc, chúng tôi không chỉ trao cho bạn cảm giác tự do giữa bầu trời, mà còn mở ra một góc nhìn hoàn toàn mới về vẻ đẹp hùng vĩ của thiên nhiên Việt Nam.'
    ],
    values: ['An toàn', 'Chất lượng', 'Sáng tạo', 'Bền vững'],
    how: [
      ['Đặt lịch', 'Chọn gói, ngày và buổi bay trên web, hoặc gọi hotline, nhắn Zalo.'],
      ['Báo giờ bay', 'Giờ chính xác được báo sau, tuỳ thời tiết và gió.'],
      ['Đón khách', 'Xe đón bạn từ trung tâm Nha Trang và đưa tới điểm bay.'],
      ['Kiểm tra an toàn', 'Phi công kiểm tra gió và thiết bị, hướng dẫn hiệu lệnh trước khi cất cánh.'],
      ['Bay đôi cùng phi công', 'Bạn ngồi và ngắm cảnh, GoPro ghi lại toàn bộ chuyến bay.'],
      ['Sau chuyến bay', 'Nghỉ với nước, trái cây, nhận chứng chỉ và quà lưu niệm.']
    ],
    companies: [
      ['Nha Trang, tỉnh Khánh Hòa', 'Công ty TNHH Du lịch Thể thao Mạo hiểm Hòn Én', 'Giấy chứng nhận đủ điều kiện kinh doanh hoạt động thể thao môn dù lượn.', 'Dù lượn tại Hòn Én, paramotor tại Vĩnh Phương.'],
      ['Phú Quốc, tỉnh An Giang', 'Công ty TNHH Du lịch Thể thao Giải trí Đảo Ngọc', 'Giấy chứng nhận đủ điều kiện kinh doanh hoạt động thể thao môn dù lượn có động cơ.', 'Paramotor, sắp mở.']
    ],
    performed: [
      ['sk-khai-mac', '2023', 'Biểu diễn khai mạc Festival Biển Nha Trang – Khánh Hòa'],
      ['sk-vung-tau', '2023', 'Tuần lễ Du lịch biển Bà Rịa – Vũng Tàu']
    ],
    joined: [
      ['sk-appi', '2025', 'Khoá huấn luyện bay đôi APPI Tandem Training Course'],
      ['sk-ha-canh-2023', '2023', 'Lễ hội dù lượn Nha Trang'],
      ['sk-trao-giai', '2023', 'Giải hạ cánh chính xác Sài Gòn Chill'],
      ['sk-le-hoi-2022', '2022', 'Lễ hội dù lượn Nha Trang']
    ],
    partners: [['sun-group', 'Sun Group'], ['vingroup', 'Vingroup'], ['libera', 'Libera Nha Trang'], ['bia-saigon', 'Bia Saigon Chill'],
      ['tandem-team', 'Paragliding Tandem Team Südtirol'], ['go', 'Đối tác của Fly Vietnam'], ['gin', 'Gin Gliders'], ['marmoris', 'Marmoris Yachting']]
  },

  films: [
    { id: 'du-luon-hon-en', title: 'Dù lượn Hòn Én', desc: 'Cất cánh từ đỉnh núi, lượn giữa thung lũng và biển.', time: '2:05' },
    { id: 'paramotor-nha-trang', title: 'Paramotor trên vịnh Nha Trang', desc: 'Bờ biển Trần Phú và thành phố nhìn từ trên cao.', time: '1:33' },
    { id: 'mot-ngay-bay', title: 'Một ngày bay cùng Fly Vietnam', desc: 'Từ lúc đón khách, lên núi đến khi hạ cánh.', time: '3:09' },
    { id: 'le-hoi-2022', title: 'Lễ hội dù lượn 2022', desc: 'Những cánh dù cùng lên trời tại Nha Trang.', time: '2:33' }
  ],

  photoGroups: { nui: 'Hòn Én', pho: 'Thành phố và biển', lua: 'Đồng lúa và sông', hoanghon: 'Hoàng hôn', dem: 'Bay đêm' },
  photos: [
    ['hon-en-toan-canh', 'nui', 'Cánh dù đỏ trên dãy núi quanh Hòn Én'],
    ['vinh-nha-trang', 'pho', 'Paramotor trên vịnh Nha Trang'],
    ['dong-lua', 'lua', 'Paramotor bay thấp trên đồng lúa'],
    ['hoang-hon-song', 'hoanghon', 'Cánh dù trên khúc sông lúc hoàng hôn'],
    ['cau-tran-phu', 'pho', 'Cánh dù ngang cầu Trần Phú'],
    ['hon-en-bai-bay', 'nui', 'Cánh dù rời bãi cất cánh trên đỉnh núi'],
    ['can-canh-paramotor', 'pho', 'Phi công và khách trên paramotor'],
    ['bay-dem', 'dem', 'Paramotor bay đêm trên bờ biển Trần Phú'],
    ['song-cai', 'pho', 'Cánh dù trên sông Cái giữa phố'],
    ['bien-binh-minh', 'pho', 'Hai cánh dù trên mặt biển buổi sớm'],
    ['hon-en-co', 'nui', 'Bay đôi kèm cờ Việt Nam trên núi'],
    ['hoang-hon-duong', 'hoanghon', 'Paramotor trên con đường giữa đồng lúc chiều'],
    ['may-som', 'pho', 'Ba cánh dù trên lớp mây sớm'],
    ['nui-dong-lua', 'lua', 'Cất cánh từ đồng lúa dưới chân núi'],
    ['hon-en-thung-lung', 'nui', 'Cánh dù trên thung lũng Đắc Lộc'],
    ['bay-doi-thanh-pho', 'pho', 'Ba chuyến bay đôi trên thành phố'],
    ['hoang-hon-paramotor', 'hoanghon', 'Paramotor ngược nắng chiều'],
    ['song-nang', 'lua', 'Cánh dù soi bóng trên sông'],
    ['hon-en-ba-canh', 'nui', 'Ba cánh dù đỏ trên núi'],
    ['pho-bien', 'pho', 'Đoàn bay dọc thành phố biển'],
    ['ruong-duong', 'lua', 'Paramotor trên ruộng lúa và đường làng'],
    ['hoang-hon-lua', 'hoanghon', 'Cánh dù trên đồng lúc mặt trời xuống'],
    ['hon-en-ho', 'nui', 'Bay đôi trên hồ Đắc Lộc'],
    ['rung-nui', 'lua', 'Cánh dù đỏ trên rừng núi mờ sương'],
    ['canh-do', 'pho', 'Cánh dù đỏ cận cảnh trên thành phố'],
    ['thung-lung-xanh', 'lua', 'Thung lũng xanh nhìn từ paramotor'],
    ['hoang-hon-canh', 'hoanghon', 'Cánh dù trong ráng chiều']
  ],

  journey: [
    ['Đón tại trung tâm', 'Xe đón bạn tại Nha Trang và đưa tới điểm bay.', 'song-cai'],
    ['Lên điểm cất cánh', 'Dù lượn: 30–40 phút xe địa hình lên đỉnh Hòn Én. Paramotor: cất cánh ngay trên đồng Vĩnh Phương.', 'hon-en-bai-bay'],
    ['Kiểm tra an toàn', 'Phi công kiểm tra thời tiết, cánh dù, đai và mũ, rồi hướng dẫn bạn từng hiệu lệnh.', 'can-canh-paramotor'],
    ['Bay và ghi hình', 'Bạn chỉ việc ngồi và ngắm. GoPro ghi lại toàn bộ chuyến bay.', 'hon-en-toan-canh'],
    ['Hạ cánh và nhận quà', 'Nghỉ ngơi với nước, trái cây, nhận chứng chỉ hoàn thành chuyến bay.', 'hoang-hon-duong']
  ],

  /* Theo poster "Quy trình an toàn bay dù lượn có động cơ". Hình: media/safety/buoc-01..11.png */
  safety: [
    ['Kiểm tra trước khi bay', [
      ['Kiểm tra nhiên liệu', ['Lượng nhiên liệu bắt buộc trên 5 lít trước mỗi chuyến bay.']],
      ['Đánh giá thời tiết tại bãi cất cánh', ['Tốc độ gió dưới 5 m/s.', 'Hướng gió.', 'Bầu trời không mây dông, giông lốc.']],
      ['Kiểm tra thiết bị dù', ['Kiểm tra kỹ nhóm dây A và dây phanh.', 'Quan sát trực tiếp toàn bộ dù trước khi mở.', 'Dây dù chắc chắn, không sờn, không mòn.']],
      ['Kết nối dù và đeo thiết bị', ['Đai an toàn và mũ bảo hiểm phải không nứt vỡ, khoá hoạt động tốt.', 'Tất cả kết nối phải được nhân viên hỗ trợ kiểm tra lần cuối.']],
      ['Trang bị bảo hộ cho hành khách', ['Hướng dẫn khách ngồi vào ghế, khoá an toàn đai và mũ.']],
      ['Hướng dẫn an toàn bay', ['Ngồi gọn trong phạm vi khung an toàn.', 'Đặt chân đúng vị trí.', 'Thông báo các hiệu lệnh khẩn cấp giữa phi công và khách hàng.', 'Không đưa tay chân ra ngoài khung bảo vệ trong lúc cất cánh, hạ cánh.']],
      ['Kiểm tra kỹ thuật động cơ', ['Nắp bình xăng và 6 con ốc gắn cánh quạt được siết chặt.', 'Động cơ vận hành ổn định trước khi nâng cánh.']],
      ['Chuẩn bị cất cánh', ['Thông báo nhân viên hỗ trợ đến vị trí an toàn, hỗ trợ khách chạy đà.']]
    ]],
    ['Trong và sau chuyến bay', [
      ['Nâng cánh dù và cất cánh', ['Chỉ thực hiện khi dù mở hoàn toàn, cân đối.']],
      ['Thông báo trước khi hạ cánh', ['Đảm bảo hành khách thu gọn cơ thể trong khung bảo vệ an toàn.']],
      ['Kết thúc quy trình', ['Đảm bảo hạ cánh an toàn, hỗ trợ tháo thiết bị.']]
    ]]
  ],

  checklist: {
    'Paramotor': ['Điều kiện thời tiết, hướng và tốc độ gió', 'Tổng ngoại quan máy', 'Mức nhiên liệu', 'Nắp bình xăng vặn chặt', '6 ốc gắn cánh quạt vặn chặt', 'Dù trải đúng, dây không rối', 'Kết nối dù vào máy', 'Mũ bảo hiểm cho khách', 'Áo phao cho khách', 'Đai đùi và đai ngực cho khách', 'Mũ bảo hiểm cho phi công', 'Áo phao cho phi công', 'Đai đùi và đai ngực cho phi công', 'Bộ đàm thông tuyến', 'Tay giật dù phụ và dù phụ'],
    'Paragliding': ['Điều kiện thời tiết, hướng và tốc độ gió', 'Dù trải đúng, dây không rối', 'Dù nối vào quang gánh', 'Mũ bảo hiểm cho khách', 'Đai vai và ngực cho khách', 'Đai đùi cho khách', 'Nối đai phi công với đai khách', 'Mũ bảo hiểm cho phi công', 'Đai vai và ngực cho phi công', 'Đai đùi cho phi công', 'Kết nối bộ đàm', 'Tay giật dù phụ và dù phụ']
  },

  faq: [
    ['Trẻ em có bay được không?', 'Có, khi có sự đồng ý, giám sát của người lớn. Từ 20 kg bé bay riêng với phi công, dưới 20 kg chỉ bay chung với bố hoặc mẹ, tuỳ thời tiết.'],
    ['Cân nặng tối đa là bao nhiêu?', 'Người lớn tối đa 100 kg, cả paramotor và dù lượn không động cơ.'],
    ['Ai không được tham gia bay?', 'Người có bệnh tim mạch, huyết áp hoặc hen suyễn, phụ nữ mang thai, người đã uống rượu bia hoặc dùng chất kích thích. Đây là môn thể thao mạo hiểm, có thể nguy hiểm cho sức khoẻ của bạn.'],
    ['Tôi có thể bay một mình không?', 'Không. Mỗi chuyến đều có phi công chuyên nghiệp đi cùng.'],
    ['Hai khách có bay chung được không?', 'Chỉ áp dụng cho bé dưới 20 kg bay cùng bố hoặc mẹ bằng dù lượn không động cơ, khi tổng cân nặng dưới 80 kg và tuỳ điều kiện thời tiết.'],
    ['Nên mặc gì?', 'Bắt buộc mang giày thể thao. Không nên mặc quần short và không đi dép.'],
    ['Đường lên điểm cất cánh có khó không?', 'Paramotor đi rất dễ. Dù lượn cần khoảng 30–40 phút xe địa hình lên đỉnh Hòn Én, có tài xế chuyên trách.'],
    ['Đang bay mà thấy khó chịu thì sao?', 'Bạn báo hiệu hoặc nói trực tiếp với phi công, phi công sẽ điều chỉnh đường bay.'],
    ['Nên bay lúc nào để ngắm cảnh đẹp?', 'Bình minh, hoàng hôn, hoặc bay đêm để ngắm thành phố lên đèn.'],
    ['Paramotor hay dù lượn thú vị hơn?', 'Paramotor thoải mái, hợp ngắm cảnh. Dù lượn phiêu lưu hơn, có tiếng gió và nhiều động tác trên không.'],
    ['Cảm giác có giống đi máy bay không?', 'Khác hẳn. Bạn tiếp xúc trực tiếp với không khí, cảnh ở ngay trước mắt.'],
    ['Có cần tự mang điện thoại để quay không?', 'Không cần. Fly Vietnam chuẩn bị GoPro cho từng khách.'],
    ['Flycam có bay theo quay được không?', 'Được, đặt thêm gói Flycam khi đặt lịch.'],
    ['Có tạo hình trái tim trên không được không?', 'Được, phi công sẵn sàng hỗ trợ để bạn có ảnh như ý.']
  ]
};

/* buổi khách được chọn khi đặt; gói không ghi riêng thì chọn sáng hoặc chiều */
FVN.sessions = p => p.sessions || ['Sáng', 'Chiều'];

const money = n => n.toLocaleString('vi-VN') + ' đ';
