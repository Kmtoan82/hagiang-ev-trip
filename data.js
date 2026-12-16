// Dữ liệu chuyến đi. Cập nhật tra cứu: 16/12/2026.
// Quy ước: v = true nghĩa là đã đối chiếu với nguồn công khai (ghi trong src); v = false là thông tin tham khảo / chưa xác minh.
window.TRIP = {
  title: 'Ha Giang EV Trip 2026',
  start: '2026-12-26T05:30:00+07:00',
  end: '2026-12-29T22:00:00+07:00',
  people: 4,
  car: 'VinFast VF8',
  updated: '16/12/2026',
  sunset: '17:20', sunrise: '06:50' // ước lượng cuối tháng 12 tại Hà Giang
};

// Địa điểm. type: sight | charge | stay | city. ll = [lat, lon] (gần đúng với điểm tham quan, đúng theo nguồn với trạm sạc).
// img: tệp ảnh trong img/; remote: ảnh gốc Wikimedia Commons (dùng khi tệp chưa có và có mạng).
window.PLACES = {
  hn:      {n:'Hà Nội', type:'city', ll:[21.0285,105.8542], q:'Hà Nội'},
  tq:      {n:'TP Tuyên Quang', type:'city', ll:[21.8237,105.2140], q:'Tuyên Quang'},
  vq:      {n:'Việt Quang', type:'city', ll:[22.4147,104.8088], q:'Việt Quang, Bắc Quang'},
  hg:      {n:'TP Hà Giang', type:'city', ll:[22.8233,104.9836], q:'Thành phố Hà Giang'},
  km0:     {n:'Cột mốc Km0 Hà Giang', type:'sight', ll:[22.8236,104.9840], q:'Cột mốc Km0 Hà Giang', img:'hg'},
  nuicam:  {n:'Núi Cấm', type:'sight', ll:[22.8270,104.9700], q:'Núi Cấm Hà Giang', img:'hg'},
  bacsum:  {n:'Dốc Bắc Sum', type:'sight', ll:[22.9790,104.9900], q:'Dốc Bắc Sum', img:'quanba'},
  quanba:  {n:'Cổng trời Quản Bạ & Núi đôi Cô Tiên', type:'sight', ll:[23.0665,104.9980], q:'Cổng trời Quản Bạ', img:'quanba'},
  rungthong:{n:'Rừng thông Yên Minh', type:'sight', ll:[23.0960,105.0950], q:'Rừng thông Yên Minh', img:'road'},
  yenminh: {n:'Yên Minh', type:'city', ll:[23.1205,105.1420], q:'Yên Minh, Hà Giang', img:'road'},
  pao:     {n:'Thung lũng Sủng Là – Nhà của Pao', type:'sight', ll:[23.2337,105.2442], q:'Nhà của Pao Sủng Là', img:'dongvan'},
  vuong:   {n:'Dinh thự họ Vương (Sà Phìn)', type:'sight', ll:[23.2563,105.2621], q:'Dinh thự họ Vương', img:'saphin'},
  lungcu:  {n:'Cột cờ Lũng Cú', type:'sight', ll:[23.3640,105.3163], q:'Cột cờ Lũng Cú', img:'lungcu'},
  lolo:    {n:'Làng Lô Lô Chải', type:'sight', ll:[23.3605,105.3195], q:'Lô Lô Chải', img:'lungcu2'},
  dongvan: {n:'Phố cổ Đồng Văn', type:'sight', ll:[23.2777,105.3618], q:'Phố cổ Đồng Văn', img:'dongvan'},
  mapileng:{n:'Đèo Mã Pì Lèng', type:'sight', ll:[23.2400,105.4035], q:'Đèo Mã Pì Lèng', img:'mapileng'},
  tusan:   {n:'Sông Nho Quế – bến thuyền Tu Sản', type:'sight', ll:[23.2264,105.4096], q:'Bến thuyền sông Nho Quế Tu Sản', img:'nhoque'},
  meovac:  {n:'Mèo Vạc', type:'city', ll:[23.1610,105.4083], q:'Mèo Vạc, Hà Giang', img:'meovac'},
  mauduc:  {n:'Mậu Duệ', type:'sight', ll:[23.0700,105.2350], q:'Mậu Duệ, Yên Minh', img:'road'}
};

// Ảnh: Wikimedia Commons, giấy phép mở. Ghi nguồn bắt buộc.
window.IMAGES = {
  hero:     {f:'Mã Pí Lèng Pass, Vietnam.jpg', a:'Hoach Le Dinh', l:'CC0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_Vietnam.jpg/960px-M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_Vietnam.jpg'},
  mapileng: {f:'Mountain road at Mã Pí Lèng Pass, Hà Giang Province, Vietnam.jpg', a:'Khánh Hmoong', l:'CC BY 2.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg/960px-Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg'},
  nhoque:   {f:'Sông Nho Quế 2022 - NKS.jpg', a:'NKSTTSSHNVN', l:'CC BY-SA 4.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg/960px-S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg'},
  lungcu:   {f:'Lung Cu flag tower of Ha Giang in 2014 03.jpg', a:'Vuong Tri Binh', l:'CC BY-SA 4.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Lung_Cu_flag_tower_of_Ha_Giang_in_2014_03.jpg/960px-Lung_Cu_flag_tower_of_Ha_Giang_in_2014_03.jpg'},
  lungcu2:  {f:'Lũng Cú, Đồng Văn, Hà Giang, Vietnam - panoramio (2).jpg', a:'trungydang', l:'CC BY 3.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/L%C5%A9ng_C%C3%BA%2C_%C4%90%E1%BB%93ng_V%C4%83n%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio_%282%29.jpg/960px-L%C5%A9ng_C%C3%BA%2C_%C4%90%E1%BB%93ng_V%C4%83n%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio_%282%29.jpg'},
  dongvan:  {f:'Tt. Đồng Văn, Đồng Văn, Hà Giang, Vietnam - panoramio (6).jpg', a:'trungydang', l:'CC BY 3.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Tt._%C4%90%E1%BB%93ng_V%C4%83n%2C_%C4%90%E1%BB%93ng_V%C4%83n%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio_%286%29.jpg/960px-Tt._%C4%90%E1%BB%93ng_V%C4%83n%2C_%C4%90%E1%BB%93ng_V%C4%83n%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio_%286%29.jpg'},
  quanba:   {f:'Quản Bạ, Vietnam - 1.jpg', a:'Benjamin Smith', l:'CC BY-SA 4.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Qu%E1%BA%A3n_B%E1%BA%A1%2C_Vietnam_-_1.jpg/960px-Qu%E1%BA%A3n_B%E1%BA%A1%2C_Vietnam_-_1.jpg'},
  road:     {f:'Road in Hà Giang province.jpg', a:'Benjamin Smith', l:'CC BY-SA 4.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Road_in_H%C3%A0_Giang_province.jpg/960px-Road_in_H%C3%A0_Giang_province.jpg'},
  saphin:   {f:"SaPhin HaGiang'2005.jpg", a:'BacLuong (vi.wikipedia)', l:'CC BY-SA 3.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/SaPhin_HaGiang%272005.jpg/960px-SaPhin_HaGiang%272005.jpg'},
  meovac:   {f:'Lũng Pù, Mèo Vạc, Hà Giang, Vietnam - panoramio.jpg', a:'kimjongdae', l:'CC BY 3.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/L%C5%A9ng_P%C3%B9%2C_M%C3%A8o_V%E1%BA%A1c%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio.jpg/960px-L%C5%A9ng_P%C3%B9%2C_M%C3%A8o_V%E1%BA%A1c%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio.jpg'},
  hg:       {f:'Cán Tỷ, Quản Bạ, Hà Giang, Vietnam - panoramio.jpg', a:'trungydang', l:'CC BY 3.0', u:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/C%C3%A1n_T%E1%BB%B7%2C_Qu%E1%BA%A3n_B%E1%BA%A1%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio.jpg/960px-C%C3%A1n_T%E1%BB%B7%2C_Qu%E1%BA%A3n_B%E1%BA%A1%2C_H%C3%A0_Giang%2C_Vietnam_-_panoramio.jpg'}
};

// Lịch trình. Mỗi điểm: id (duy nhất, dùng để lưu trạng thái), t giờ dự kiến, p địa điểm, d mô tả, note ghi chú, warn cảnh báo.
window.DAYS = [
  {date:'2026-12-26', label:'Thứ Bảy 26/12', title:'Hà Nội → Hà Giang', route:'Hà Nội · Tuyên Quang/Việt Quang · TP Hà Giang', km:'~300 km',
   stops:[
    {id:'d1-1', t:'05:30', p:'hn', d:'Xuất phát từ Hà Nội.', note:'Sạc đầy 100% từ tối hôm trước. Kiểm tra lốp, áp suất, hành lý.'},
    {id:'d1-2', t:'09:00', p:'vq', d:'Dừng ăn sáng, sạc 20–30 phút nếu cần.', note:'Khu Việt Quang có nhiều trạm V-Green trên QL2 (xem tab Công cụ).', charge:true},
    {id:'d1-3', t:'12:00', p:'hg', d:'Ăn trưa và sạc lên 90%+ tại Petrolimex Số 01 (56 Nguyễn Trãi).', note:'Trạm có 1 cổng 250 kW và 4 cổng 60 kW theo evcs.vn.', charge:true},
    {id:'d1-4', t:'14:00', p:'km0', d:'Chụp ảnh check-in tại Cột mốc Km0.'},
    {id:'d1-5', t:'16:30', p:'nuicam', d:'Ngắm cảnh thành phố và hoàng hôn.', note:'Không lái xe đèo khi trời tối. Mặt trời lặn khoảng 17:20.'},
    {id:'d1-6', t:'Tối', p:'hg', stay:'langtay', d:'Nhận phòng Làng Tày Homestay, ăn tối, BBQ nếu có.'}
   ]},
  {date:'2026-12-27', label:'Chủ Nhật 27/12', title:'Quản Bạ → Yên Minh → Lũng Cú', route:'Hà Giang · Quản Bạ · Yên Minh · Sủng Là · Sà Phìn · Lũng Cú', km:'~170 km đường đèo',
   warn:'Ngày dày nhất ở cung đèo: khoảng 170 km với 7 điểm dừng. Lũng Cú phải đến trước 17:00. Nếu trễ, bỏ bớt Rừng thông hoặc Sủng Là.',
   stops:[
    {id:'d2-1', t:'07:00', p:'quanba', d:'Dốc Bắc Sum, Cổng trời Quản Bạ, ngắm Núi đôi Cô Tiên.', note:'Có trạm sạc Cán Tỷ (Quản Bạ) mở 06:00–21:00.'},
    {id:'d2-2', t:'09:30', p:'rungthong', d:'Check-in, chụp ảnh rừng thông.'},
    {id:'d2-3', t:'11:00', p:'yenminh', d:'Ăn trưa. Sạc lên 80–90%.', note:'Trạm gần nhất theo evcs.vn: Trạm dừng nghỉ Làng Đá (Hữu Vinh), 6 cổng 60 kW, nằm trên đường Yên Minh đi Đồng Văn.', charge:true},
    {id:'d2-4', t:'13:30', p:'pao', d:'Thung lũng Sủng Là, thăm Nhà của Pao.'},
    {id:'d2-5', t:'14:30', p:'vuong', d:'Dinh thự họ Vương ở Sà Phìn.'},
    {id:'d2-6', t:'16:00', p:'lungcu', d:'Check-in Cột cờ Lũng Cú.', warn:'Ưu tiên đến trước khi trời tối.'},
    {id:'d2-7', t:'Tối', p:'lolo', stay:'lolo', d:'Nghỉ tại Lô Lô Chải.'}
   ]},
  {date:'2026-12-28', label:'Thứ Hai 28/12', title:'Mã Pì Lèng → Nho Quế → Mèo Vạc', route:'Lô Lô Chải · Đồng Văn · Mã Pì Lèng · Nho Quế · Mèo Vạc', km:'~70 km',
   stops:[
    {id:'d3-1', t:'06:30', p:'lolo', d:'Ngắm bình minh ở Lô Lô Chải.', note:'Mặt trời mọc khoảng 06:50.'},
    {id:'d3-2', t:'08:30', p:'dongvan', d:'Ăn sáng, cà phê phố cổ. Sạc xe.', note:'Trạm V-Green tại bãi đỗ khách sạn Khánh Sơn – Lolo Heritage (Đường 3/2), 4 cổng 60 kW.', charge:true},
    {id:'d3-3', t:'10:30', p:'mapileng', d:'Ngắm cảnh, dừng ở các điểm dừng an toàn.', note:'Mỏm đá tử thần: chỉ đi nếu còn mở và tiếp cận an toàn.'},
    {id:'d3-4', t:'11:30', p:'tusan', d:'Đi thuyền sông Nho Quế từ bến Tu Sản.', note:'Dự kiến 1,5–2 tiếng cả đi và về.'},
    {id:'d3-5', t:'14:00', p:'meovac', d:'Ăn trưa, sạc xe, dạo phố Mèo Vạc.', note:'Trạm tại CHXD Thị trấn Mèo Vạc (Đường Hạnh Phúc) chỉ có 2 cổng 180 kW: dễ phải chờ. Nên sạc thêm ở Đồng Văn buổi sáng.', charge:true},
    {id:'d3-6', t:'Tối', p:'meovac', stay:'meovac', d:'Nghỉ tại Mèo Vạc.'}
   ]},
  {date:'2026-12-29', label:'Thứ Ba 29/12', title:'Mèo Vạc → Hà Nội', route:'Mèo Vạc · Mậu Duệ · Yên Minh · Hà Giang · Tuyên Quang · Hà Nội', km:'~480–500 km',
   warn:'Chặng rất dài: khoảng 200 km đường đèo về TP Hà Giang rồi thêm khoảng 300 km về Hà Nội, cộng 2–3 lần sạc. Giờ về 19:00–20:00 là lạc quan, rất dễ phải lái đêm. Cân nhắc ngủ thêm một đêm ở TP Hà Giang hoặc bỏ cung Mậu Duệ.',
   stops:[
    {id:'d4-1', t:'06:00', p:'meovac', d:'Rời Mèo Vạc, đi cung Mậu Duệ.'},
    {id:'d4-2', t:'08:30', p:'yenminh', d:'Ăn sáng. Sạc lên 80%+.', charge:true},
    {id:'d4-3', t:'11:30', p:'hg', d:'Ăn trưa, sạc nếu cần (Petrolimex Số 01 hoặc Phúc Lâm, 20 cổng 120 kW).', charge:true},
    {id:'d4-4', t:'15:00', p:'tq', d:'Dừng sạc tại Tuyên Quang.', charge:true},
    {id:'d4-5', t:'19:00–20:00', p:'hn', d:'Dự kiến về đến Hà Nội.', warn:'Ước lượng, chưa kiểm tra bằng điều hướng thực tế.'}
   ]}
];

// Lưu trú. v: đã xác minh từ nguồn nào. Số điện thoại chỉ lấy từ trang của chính cơ sở hoặc trang du lịch ghi rõ.
window.STAYS = [
  {night:1, key:'langtay', area:'TP Hà Giang', items:[
    {n:'Làng Tày Homestay', addr:'Đường K8, thôn Tiến Thắng (xã Phương Thiện cũ), Hà Giang', phone:'0914 843 659', fb:'https://www.facebook.com/TourtrainghiemHaGiang', web:'http://www.langtayhomstay.com', maps:'Làng Tày Homestay Hà Giang', book:'https://www.tripadvisor.com.vn/Hotel_Review-g1544599-d12410513-Reviews-Lang_Tay_Homestay-Ha_Giang_Ha_Giang_Province.html',
     facts:['Nhà sàn Tày, cách trung tâm khoảng 2,5 km (Tripadvisor)','Sân vườn, BBQ: theo mô tả tham khảo','Chỗ đỗ ô tô: chưa xác minh'],
     price:'Chưa xác minh', src:'Số điện thoại theo vietsensetravel.com và bài đăng Facebook của homestay', img:'hg'}
  ]},
  {night:2, key:'lolo', area:'Lô Lô Chải (Lũng Cú)', items:[
    {n:'Lolo Village Homestay', addr:'Thôn Lô Lô Chải, Lũng Cú, Đồng Văn', phone:'0862 667 887', phone2:'0915 635 969', fb:'https://www.facebook.com/lolovillage1123/', maps:'Lolo Village Homestay Lô Lô Chải', book:'https://toplisthagiang.com/en/stays/lolo-village-homestay',
     facts:['Phòng 2, 3 và 4 người (theo bản kế hoạch)'], price:'800.000–1.000.000 ₫ (tham khảo, chưa xác minh)', src:'Số 0862 667 887 theo fanpage; số thứ hai theo toplisthagiang.com', img:'lungcu2'},
    {n:'Nhà của Nhím', addr:'Lô Lô Chải, Lũng Cú, cách Cột cờ khoảng 50 m', phone:'0978 562 731', fb:'https://www.facebook.com/nhacuanhimlolochai/', maps:'Nhà của Nhím Lô Lô Chải', book:'https://lolochaihagiang.vn/homestay-nha-cua-nhim-lua-chon-xung-dang-voi-gia-tien-nhat-tai-lo-lo-chai/',
     facts:['Fanpage ghi số này là Zalo duy nhất','Wi-Fi, đỗ xe miễn phí: theo bản kế hoạch, chưa xác minh'], price:'Chưa xác minh', src:'Số điện thoại theo fanpage của homestay', img:'lungcu2'},
    {n:'Bụi Homestay Đồng Văn (dự phòng)', addr:'Gần cổng chào thị trấn Đồng Văn, cách trung tâm khoảng 2,6 km', phone:'', fb:'https://www.facebook.com/buihomestaydongvan/', maps:'Bụi Homestay Đồng Văn', book:'https://www.agoda.com/vi-vn/bui-homestay-dong-van-h30966787/hotel/dong-van-vn.html',
     facts:['Số điện thoại: chưa xác minh, hãy nhắn qua fanpage'], price:'Chưa xác minh', src:'Vị trí theo digiticket.vn', img:'dongvan'}
  ]},
  {night:3, key:'meovac', area:'Mèo Vạc', items:[
    {n:'Giấc Xưa Homestay', addr:'Số 43, Tổ 1, trung tâm thị trấn Mèo Vạc', phone:'', fb:'https://www.facebook.com/Giacxuameovac', web:'https://giacxua.com', mapsUrl:'https://maps.app.goo.gl/xeD97wJgv4sp1X7k8', book:'https://giacxua.com/#booking-search-bar',
     facts:['Thuê trọn nhà gỗ 4 phòng, tối đa 8 khách: hợp với nhóm 4 người','Đỗ xe miễn phí theo website','Không có máy sưởi điện; có chăn bông dày','Nhà vệ sinh và tắm nóng dùng chung'],
     price:'Phòng đôi 272.000–400.000 ₫; trọn nhà 1.088.000–1.280.000 ₫/đêm (website, 16/12/2026, chưa gồm thuế)', src:'Website chính thức giacxua.com', img:'meovac'},
    {n:"O'Chau Meo Vac Homestay", addr:"Nhà A3, khu A, làng H'Mông Pả Vi (thôn Pả Vi Hạ), Mèo Vạc", phone:'0393 825 389', fb:'https://www.facebook.com/p/OChau-Meo-Vac-Homestay-100057551594627/', maps:"O'Chau Meo Vac Homestay", book:'https://www.booking.com/hotel/vn/meo-vac-o-39-chau-boutique-homestay.vi.html',
     facts:['Cách thị trấn Mèo Vạc vài km, trên đường từ Mã Pì Lèng xuống','Có nhà hàng, Wi-Fi (Booking.com)'], price:'Chưa xác minh', src:'Số điện thoại và địa chỉ theo fanpage', img:'mapileng'},
    {n:'Xúa Vừ Homestay', addr:'Đường 4C, Mèo Vạc', phone:'', maps:'Xúa Vừ Homestay Mèo Vạc', book:'https://www.booking.com/hotel/vn/xua-vu-homestay.vi.html',
     facts:['Phòng nhìn ra núi, vườn, Wi-Fi (Booking.com)','Số điện thoại: chưa xác minh'], price:'Chưa xác minh', src:'Địa chỉ theo Tripadvisor', img:'meovac'}
  ]}
];

// Trạm sạc VinFast / V-Green. Nguồn: evcs.vn (tra ngày 16/12/2026). Công suất và số cổng theo nguồn; trạng thái trống/bận KHÔNG có trong app.
window.CHARGERS = [
  {area:'Tuyên Quang', n:'Royal Solar (mái che, WC, cafe)', addr:'5 Ngõ 251 Tân Hà, P. Tân Hà, Tuyên Quang', pw:'120 kW ×20 · 60 kW ×8 · 7 kW ×26', ll:[21.8312714,105.2035057], h:'24/7'},
  {area:'Tuyên Quang', n:'Viettrust – 264 Lê Lợi', addr:'264 Đường Lê Lợi, P. Tân Quang, Tuyên Quang', pw:'120 kW ×4 · 60 kW ×4 · 30 kW ×1', ll:[21.8132,105.2071], h:'24/7'},
  {area:'Việt Quang', n:'Trạm sạc QL2 Việt Vinh', addr:'QL2, xã Việt Vinh, Bắc Quang', pw:'120 kW ×4 · 60 kW ×2 · 7 kW ×6', ll:[22.41935,104.82651], h:'24/7'},
  {area:'Việt Quang', n:'47 Nguyễn Chí Thanh', addr:'47 Phố Nguyễn Chí Thanh, TT Việt Quang', pw:'120 kW ×2 · 60 kW ×4', ll:[22.41474,104.80882], h:'24/7'},
  {area:'Việt Quang', n:'Petrolimex Hà Giang Số 09', addr:'QL2, xã Tân Quang, Bắc Quang', pw:'180 kW ×2 · 60 kW ×4', ll:[22.5042,104.876999], h:'24/7'},
  {area:'TP Hà Giang', n:'Petrolimex Số 01', addr:'56 Đường Nguyễn Trãi, P. Nguyễn Trãi', pw:'250 kW ×1 · 60 kW ×4', ll:[22.806854,104.978462], h:'24/7'},
  {area:'TP Hà Giang', n:'Phúc Lâm (mái che, WC, rửa xe)', addr:'222 Đường Nguyễn Văn Linh, P. Quang Trung', pw:'120 kW ×20 · 7 kW ×20', ll:null, h:'24/7'},
  {area:'TP Hà Giang', n:'Thắng Hoàng', addr:'32 Đường 19 Tháng 5, P. Nguyễn Trãi', pw:'120 kW ×10 · 60 kW ×4 · 7 kW ×12', ll:[22.816725,104.97963], h:'24/7'},
  {area:'TP Hà Giang', n:'Vincom Plaza Hà Giang (ngoài trời)', addr:'Đường Trần Phú, P. Trần Phú', pw:'250 kW ×2 · 60 kW ×10', ll:[22.833702,104.989059], h:'24/7'},
  {area:'Quản Bạ', n:'Trạm dừng nghỉ Cán Tỷ', addr:'TL181, xã Cán Tỷ, Quản Bạ', pw:'250 kW ×1 · 60 kW ×4', ll:[23.084141,105.037498], h:'06:00–21:00'},
  {area:'Yên Minh', n:'Trạm dừng nghỉ Làng Đá', addr:'TL182, xã Hữu Vinh, Yên Minh', pw:'60 kW ×6', ll:[23.1236,105.165604], h:'24/7'},
  {area:'Đồng Văn', n:'Bãi đỗ KS Khánh Sơn – Lolo Heritage', addr:'Đường 3 Tháng 2, TT Đồng Văn', pw:'60 kW ×4', ll:[23.275299,105.345703], h:'24/7'},
  {area:'Mèo Vạc', n:'CHXD Thị trấn Mèo Vạc', addr:'Đường Hạnh Phúc, TT Mèo Vạc', pw:'180 kW ×2', ll:[23.174801,105.411598], h:'24/7', warn:'Chỉ 2 cổng'}
];

window.PACKING = [
  ['Giấy tờ', ['Giấy đăng ký xe, đăng kiểm, bảo hiểm','Bằng lái của các tài xế','CCCD cả nhóm','Tiền mặt (vùng cao ít ATM)']],
  ['Điện thoại & xe điện', ['Điện thoại, sạc dự phòng','Cáp sạc xe di động (nếu có)','Cài app VinFast & kiểm tra tài khoản sạc','Tải bản đồ offline Google Maps vùng Hà Giang']],
  ['Giữ ấm', ['Áo phao','Áo giữ nhiệt','Găng tay','Khăn len, mũ len','Tất dày']],
  ['Đi lại', ['Giày chống trượt','Áo mưa']],
  ['Sức khỏe', ['Thuốc cá nhân','Thuốc say xe','Băng cá nhân, dầu gió']],
  ['Khác', ['Máy ảnh, thẻ nhớ','Đồ dùng cá nhân','Túi rác, khăn ướt']]
];

window.EXP_CATS = ['Sạc điện','Ăn uống','Homestay','Vé tham quan','Thuyền Nho Quế','Khác'];
