# Hà Giang EV Trip 2026

Sổ tay chuyến đi Hà Giang 26–29/12/2026 (4 người, VinFast VF8) dạng web app/PWA, tối ưu cho iPhone 15 Pro Max.

## Có gì trong app
- **Trang chủ**: đếm ngược, điểm tiếp theo, chế độ tài xế chữ lớn, tiến độ check-in, hộ chiếu dấu mộc, truy cập nhanh.
- **Lịch trình**: 4 ngày dạng dòng thời gian, nút chỉ đường Google Maps, đánh dấu đã đến (lưu trên máy), cảnh báo ngày 27/12 và 29/12.
- **Bản đồ**: sơ đồ vẽ sẵn trong app (xem được khi mất sóng), lọc theo ngày, phân biệt điểm tham quan / trạm sạc / thị trấn, mở cả tuyến trong Google Maps.
- **Lưu trú**: homestay 3 đêm kèm nguồn; số nào chưa xác minh được ghi rõ.
- **Công cụ**: trạm sạc VinFast theo khu vực + tìm trạm gần nhất bằng GPS, nhật ký pin, thời tiết Open-Meteo kèm cảnh báo, checklist hành lý, chia chi phí cho 4 người, nhật ký ảnh (IndexedDB), ghi chú nhóm, số khẩn cấp và chia sẻ vị trí.

Dữ liệu tra cứu ngày 16/12/2026 nằm trong `data.js`. Sửa lịch trình, homestay, trạm sạc ở đó.

## Đưa lên iPhone
1. Vào Actions → "Tải ảnh địa danh" → Run workflow (tải ảnh thật vào `img/`).
2. Đăng nhập https://vercel.com bằng GitHub → Add New → Project → chọn repo này → Deploy (không cần cấu hình gì: đây là trang tĩnh).
3. Mở đường link Vercel trên Safari iPhone → nút Chia sẻ → **Thêm vào MH chính**.
4. Mở app một lần khi có mạng để nó lưu sẵn lịch trình, ảnh, số điện thoại cho lúc mất sóng.

Google Maps, thời tiết và tìm trạm gần nhất luôn cần mạng (và GPS).

## Ảnh
Ảnh từ Wikimedia Commons, giấy phép mở (CC0 / CC BY / CC BY-SA); tên tác giả và giấy phép hiện ngay trên ảnh.
