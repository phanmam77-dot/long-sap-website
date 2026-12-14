# Hướng dẫn quản trị nội dung Lóng Sập bằng Pages CMS

## 1. CMS hoạt động như thế nào?

Pages CMS cung cấp giao diện đăng nhập và biểu mẫu để sửa nội dung trong GitHub repository. Khi bạn lưu, CMS tạo một commit mới. GitHub Pages tiếp tục triển khai website từ nhánh `main`; thay đổi sẽ xuất hiện sau khi lượt triển khai hoàn tất. CMS không phải cơ sở dữ liệu đơn hàng và không thay thế hệ thống thanh toán.

## 2. Kết nối lần đầu

1. Mở <https://app.pagescms.org/>.
2. Chọn đăng nhập bằng GitHub.
3. Cài đặt/ủy quyền GitHub App của Pages CMS cho tài khoản sở hữu repository `phanmam77-dot/long-sap-website`. Chỉ cấp quyền cho repository này nếu GitHub cho phép chọn repository cụ thể.
4. Trong Pages CMS, chọn repository `long-sap-website` và nhánh `main`.
5. CMS đọc file `.pages.yml` ở thư mục gốc. Nếu chưa thấy các mục quản trị, kiểm tra `.pages.yml` đã được tải lên đúng vị trí và có commit trên `main`.

## 3. Các mục quản trị

- **Nông sản:** sửa tên tiếng Việt/Anh, mô tả, danh mục, giá, đơn vị tính, ảnh, mã hộ sản xuất và trạng thái hiển thị.
- **Hộ sản xuất và HTX:** sửa tên, giới thiệu, bản, ảnh, số điện thoại/Zalo và trạng thái công khai. Chỉ bật `Đã có sự đồng ý của chủ hộ` và `Cho phép công khai liên hệ` sau khi đã xin phép rõ ràng.
- **Điểm đến du lịch:** sửa tên, giới thiệu, nhóm nội dung, ảnh và ghi chú xác minh.
- **Bài viết và câu chuyện:** sửa chuyên mục, tiêu đề, tóm tắt, nội dung tiếng Việt/Anh, ảnh bìa, ngày đăng và trạng thái hiển thị.

## 4. Thêm ảnh

Trong trường ảnh, dùng thư viện media để tải ảnh lên. Ảnh sẽ được lưu trong thư mục `uploads/` của repository. Website đang dùng đường dẫn tương đối để ảnh hoạt động trên GitHub Pages project site. Nên ưu tiên ảnh WebP/JPG đã nén, có quyền sử dụng và có sự đồng ý của người xuất hiện trong ảnh.

## 5. Đăng hoặc ẩn nội dung

- Bật `Hiển thị trên website` / `Hiển thị hồ sơ` để hiển thị mục đó.
- Tắt trạng thái này để ẩn mục khỏi website mà không xóa dữ liệu.
- Với nội dung mẫu, hãy thay bằng dữ liệu đã xác minh và bỏ đánh dấu `Là dữ liệu minh họa` trước khi công bố.
- Không tự ý đặt giá, chứng nhận, nguồn gốc hoặc thông tin liên hệ nếu chưa được chủ thể xác nhận.

## 6. Sau khi bấm Save

1. CMS tạo commit vào repository.
2. Mở GitHub → repository → tab **Actions** hoặc **Deployments** để theo dõi GitHub Pages.
3. Chờ triển khai hoàn tất, rồi tải lại website bằng `Ctrl + F5`.

## 7. Những gì chưa có trong phiên bản CMS này

- Không có cơ sở dữ liệu giao dịch riêng.
- Form đặt hàng trên website chưa gửi/lưu đơn tự động.
- Chưa có tài khoản người bán tự đăng nhập và tự quản lý gian hàng.
- Chưa tích hợp thanh toán, tồn kho, hãng vận chuyển hoặc theo dõi giao hàng.

Các chức năng này cần backend/API và thiết kế bảo mật riêng. Không nhập thông tin nhạy cảm của khách hàng vào nội dung công khai trong GitHub.

## 8. Chi phí

Pages CMS công bố gói hosted Free có chỉnh sửa nội dung, media và cộng tác cơ bản. Một số tính năng như vai trò/phân quyền chi tiết và lưu trữ đám mây thuộc gói Pro. Kiểm tra trang giá hiện hành trước khi sử dụng lâu dài: <https://pagescms.org/docs/billing/>.
