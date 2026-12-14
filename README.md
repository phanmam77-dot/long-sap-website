# Lóng Sập – Đất và người vùng biên

Website tĩnh song ngữ Việt Nam / English, xuất bản bằng GitHub Pages. Nội dung được thiết kế để quản trị qua Pages CMS.

## Cấu trúc phù hợp với repository hiện tại

Các tệp JSON dữ liệu được đặt trực tiếp ở thư mục gốc để khớp với repository hiện tại:

- `index.html`, `styles.css`, `app.js`, `config.js`: giao diện và chức năng website.
- `products.json`: danh sách nông sản.
- `producers.json`: hồ sơ hộ sản xuất / HTX.
- `destinations.json`: điểm đến du lịch.
- `stories.json`: bài viết và câu chuyện.
- `.pages.yml`: cấu hình trường dữ liệu Pages CMS được phép chỉnh sửa.
- `uploads/`: thư mục đích cho ảnh được tải lên qua CMS; CMS có thể tạo thư mục này khi tải ảnh đầu tiên.

## Quản trị nội dung

Xem `CMS_GUIDE.md` để kết nối Pages CMS. Khi lưu nội dung, CMS tạo commit trong repository; GitHub Pages triển khai lại website.

## Lưu ý

1. Sản phẩm, hộ sản xuất, điểm đến và câu chuyện hiện có là dữ liệu mẫu. Chỉ công bố thông tin thật sau khi xác minh và được người liên quan đồng ý.
2. Ảnh minh họa không được coi là ảnh chụp xác thực tại Lóng Sập.
3. Form đặt hàng hiện chỉ tạo nội dung để khách sao chép; chưa lưu đơn vào cơ sở dữ liệu, chưa gửi thông báo tự động, chưa xử lý thanh toán hoặc vận chuyển.
4. Đây là website cộng đồng độc lập, không phải cổng thông tin của UBND xã nếu chưa có văn bản chấp thuận/ủy quyền.
5. Giữ quyền sở hữu GitHub, bật xác thực hai lớp và sao lưu mã nguồn định kỳ.
