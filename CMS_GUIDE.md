# Hướng dẫn quản trị CMS – Lóng Sập

## 1. Kết nối Pages CMS

1. Mở https://app.pagescms.org/ và đăng nhập bằng GitHub.
2. Cấp quyền GitHub App cho repository `phanmam77-dot/long-sap-website` (chỉ cấp cho repository này nếu có lựa chọn).
3. Chọn repository `long-sap-website`, nhánh `main`.
4. Pages CMS đọc `.pages.yml` ở thư mục gốc.

## 2. Các mục quản trị

- Nông sản: `products.json`.
- Hộ sản xuất và HTX: `producers.json`.
- Điểm đến du lịch: `destinations.json`.
- Bài viết và câu chuyện: `stories.json`.

Các file JSON đang nằm ở thư mục gốc của repository; cấu hình `.pages.yml` trong gói này đã được chỉnh theo đúng vị trí đó. Không chuyển các file này vào `data/`.

## 3. Tải ảnh

Cấu hình media dùng thư mục `uploads/`. Khi tải ảnh trong Pages CMS, ảnh sẽ được lưu tại đây. Nếu GitHub chưa có thư mục `uploads/`, CMS có thể tạo đường dẫn khi ghi file đầu tiên.

## 4. Sau khi lưu nội dung

CMS tạo commit vào repository. Theo dõi GitHub → Actions hoặc Deployments để xem GitHub Pages triển khai xong, rồi tải lại website bằng `Ctrl + F5`.

## 5. Lưu ý dữ liệu và quyền riêng tư

- Các bản ghi hiện có là dữ liệu mẫu; xác minh trước khi công bố.
- Chỉ công khai số điện thoại/Zalo khi chủ hộ đồng ý.
- Không nhập thông tin nhạy cảm hoặc dữ liệu thanh toán vào file JSON công khai.
- Form đặt hàng chưa lưu đơn tự động, chưa tích hợp thanh toán hay vận chuyển.
