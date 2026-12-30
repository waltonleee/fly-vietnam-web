/* Toàn bộ nội dung của web nằm ở đây. Sửa giá, giờ bay, tài khoản nhận tiền... chỉ cần sửa tệp này. */
const FVN = {
  company: {
    legal: 'Công ty TNHH Du lịch Thể thao Mạo hiểm Hòn Én',
    address: 'Thôn Đắc Lộc, phường Bắc Nha Trang, tỉnh Khánh Hòa',
    phone: '0877 02 7777',
    phoneRaw: '0877027777',
    email: 'flynhatrang@gmail.com',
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
      duration: '10–15 phút', hours: '9:00–15:00', maxKg: 120,
      photo: 'hon-en-ba-canh', route: ['Đỉnh Hòn Én', 'Toàn cảnh Hòn Én', 'Hồ Đắc Lộc'],
      lead: 'Chạy đà từ sườn núi Hòn Én rồi lượn bằng gió, không tiếng động cơ.',
      extra: ['Xe trung chuyển đến điểm cất cánh', 'Xe địa hình khám phá cung đèo dốc 6 km, khoảng 30 phút'] },
    { id: 'advance', name: 'Advance Paramotor', sub: 'Dù lượn có động cơ', kind: 'pm', price: 2290000,
      duration: '10–15 phút', hours: '5:00–17:00', maxKg: 80,
      photo: 'dong-lua', route: ['Đồng lúa Vĩnh Phương', 'Sông Cái', 'Cầu gỗ Phú Kiểng', 'Toàn cảnh Nha Trang'],
      lead: 'Cất cánh từ đồng lúa Vĩnh Phương, bay dọc sông Cái nhìn về thành phố.', extra: [] },
    { id: 'premium', name: 'Premium Paramotor', sub: 'Dù lượn có động cơ', kind: 'pm', price: 2790000,
      duration: '20–25 phút', hours: '5:00–17:00', maxKg: 80,
      photo: 'vinh-nha-trang', route: ['Đồng lúa Vĩnh Phương', 'Sông Cái', 'Tháp Bà', 'Hòn Chồng', 'Biển Trần Phú'],
      lead: 'Đường bay dài hơn, ra tận vịnh Nha Trang và dọc đường Trần Phú.', extra: [] },
    { id: 'night', name: 'Paramotor Night', sub: 'Bay đêm có động cơ', kind: 'pm', price: 4990000,
      duration: '20–25 phút', hours: '18:00–20:00', maxKg: 80,
      photo: 'bay-dem', route: ['Toàn cảnh Nha Trang', 'Biển Trần Phú', 'Tháp Trầm Hương'],
      lead: 'Bay khi thành phố đã lên đèn, ngắm bờ biển Trần Phú từ trên cao.', extra: [] }
  ],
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
    ['Trẻ em có bay được không?', 'Có, khi nặng từ 20 kg trở lên và có sự đồng ý, giám sát của người lớn.'],
    ['Cân nặng tối đa là bao nhiêu?', 'Người lớn tối đa 80 kg với paramotor và 120 kg với dù lượn không động cơ.'],
    ['Tôi có bệnh tim mạch hoặc huyết áp, có tham gia được không?', 'Rất tiếc là không. Đây là môn thể thao mạo hiểm, có thể nguy hiểm cho sức khoẻ của bạn.'],
    ['Tôi có thể bay một mình không?', 'Không. Mỗi chuyến đều có phi công chuyên nghiệp đi cùng.'],
    ['Hai khách có bay chung được không?', 'Chỉ với dù lượn không động cơ, khi tổng cân nặng hai khách dưới 80 kg và thời tiết thuận lợi.'],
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

const money = n => n.toLocaleString('vi-VN') + ' đ';
