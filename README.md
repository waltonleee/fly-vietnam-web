# Fly Vietnam – giao diện web mới (bản demo)

Web dù lượn và paramotor tại Nha Trang: trang chủ, gói bay, thư viện, an toàn, thương hiệu, liên hệ và đặt bay.

Đây là **bản demo giao diện**, chưa phải web chính thức. Đơn đặt bay chỉ lưu trên máy người xem, chưa có máy chủ nhận đơn và chưa bật thanh toán thật.

## Xem trên máy

```
python server.py
```

Rồi mở http://localhost:4180

## Cấu trúc

- `index.html` và các trang `.html`: nội dung từng trang
- `css/`, `js/`: giao diện và chức năng (giá, gói bay, liên hệ nằm trong `js/data.js`)
- `media/`: logo, ảnh, video
- `gioi-thieu.html`: giới thiệu công ty, sự kiện và đối tác, nội dung ở `FVN.about` trong `js/data.js`
- `dich-vu.html` và `du-luon.html`, `paramotor.html`, `hike-and-fly.html`, `heritage-ride.html`: trang dịch vụ, nội dung ở `FVN.services` trong `js/data.js`, dựng bằng `js/service.js`
- `quy-trinh-bay.html`: quy trình một chuyến bay, mở từ nút "Trải nghiệm" ở trang chủ

## Các thứ tiếng

- Có tiếng Việt, Anh, Nga, Hàn, Trung giản thể. Khách đổi bằng nút chọn tiếng ở đầu trang (màn nhỏ: trong menu). Mở thẳng một thứ tiếng: thêm `?lang=en` (`ru`, `ko`, `zh`) vào địa chỉ.
- Web viết bằng tiếng Việt; bản dịch nằm ở `js/lang/<mã>.js` theo cặp "câu tiếng Việt": "câu dịch". **Sửa một câu tiếng Việt thì sửa luôn khoá đó trong cả bốn tệp**, không thì câu đó hiện tiếng Việt ở bản dịch.
- Câu ghép từ số, ngày, tên gói và cách viết tiền được xử lý trong `js/i18n.js`.
- Khách xem tiếng nước ngoài thì tin nhắn và email gửi Fly Vietnam viết bằng tiếng Anh.

## Bản quyền

Logo, hình ảnh và video thuộc Fly Vietnam, không sử dụng lại khi chưa được đồng ý. Phông Inter theo giấy phép OFL (`fonts/Inter-LICENSE.txt`).
