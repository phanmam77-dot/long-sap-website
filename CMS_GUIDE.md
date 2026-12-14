# Hướng dẫn quản trị nội dung – Lóng Sập

## 1. Cấu trúc 4 danh mục

| Danh mục trong Pages CMS | Tệp dữ liệu | Mục đích |
|---|---|---|
| Nông sản | `products.json` | Hồ sơ nhóm sản phẩm, mô tả, ảnh, giá và tình trạng xác minh |
| Hộ sản xuất và HTX | `producers.json` | Hồ sơ người sản xuất, thông tin giới thiệu và liên hệ có sự đồng ý |
| Điểm đến du lịch | `destinations.json` | Điểm đến, trải nghiệm, lưu ý an toàn và tình trạng xác minh |
| Bài viết và câu chuyện | `stories.json` | Bài biên tập dài, song ngữ, có nguồn tham khảo và nút đọc chi tiết |

Các tệp JSON nằm ở thư mục gốc. Không chuyển chúng vào `data/` nếu chưa sửa đường dẫn tải dữ liệu trong `app.js`.

## 2. Kết nối Pages CMS

1. Mở https://app.pagescms.org/ và đăng nhập bằng GitHub.
2. Cấp quyền cho repository `phanmam77-dot/long-sap-website`.
3. Chọn nhánh `main`.
4. Pages CMS đọc cấu hình `.pages.yml` ở thư mục gốc.
5. Bốn danh mục sẽ xuất hiện trong khu vực Content.

## 3. Quy tắc biên tập bắt buộc

- `published: true`: bản ghi được hiển thị trên website.
- `published: false`: bản ghi được giữ trong CMS nhưng không hiển thị.
- `isSample: true`: nội dung mẫu; giao diện gắn nhãn minh họa. Không được xem là sản phẩm đang bán hoặc thông tin đã xác minh.
- `verified: true`: chỉ bật sau khi đã kiểm tra nguồn gốc và thông tin sản phẩm.
- Hồ sơ hộ/HTX chỉ công khai sau khi có xác nhận của chủ thể. Chỉ bật `showContact: true` khi đã được đồng ý công khai số điện thoại.
- Ảnh Unsplash hiện là ảnh minh họa. Thay bằng ảnh thực tế do địa phương/hộ sản xuất cung cấp và được phép sử dụng; không ghi chú ảnh minh họa thành ảnh thực địa.
- Không tự điền tên hộ, địa chỉ bản, số điện thoại, giá, chứng nhận, tọa độ hoặc lịch hoạt động nếu chưa xác minh.

## 4. Cách cập nhật từng loại nội dung

### Nông sản

Mỗi mặt hàng nên có: tên chính xác, nhóm sản phẩm, mô tả ngắn gọn, vùng nguyên liệu, mùa vụ, người cung cấp, quy cách/khối lượng, giá, ảnh thật và hướng dẫn bảo quản. Với thực phẩm chế biến, bổ sung thành phần, ngày sản xuất, hạn sử dụng và điều kiện bảo quản. Giá `0` được hiển thị là “Liên hệ người bán”.

### Hộ sản xuất và HTX

Xác nhận tên người đại diện, bản, sản phẩm và câu chuyện sản xuất. Xin phép trước khi đăng ảnh, số điện thoại hoặc Zalo. Bật `consentConfirmed: true` sau khi có sự đồng ý; chỉ bật `showContact: true` nếu chủ hộ đồng ý công khai số liên hệ.

### Điểm đến du lịch

Cần có tên địa danh chính xác, vị trí/tọa độ được kiểm tra, ảnh thực địa, cách tiếp cận, mùa phù hợp, tình trạng đường, quy định tại khu vực biên giới và đầu mối hỏi thông tin. Không biến một ý tưởng trải nghiệm thành điểm du lịch chính thức nếu chưa có xác nhận.

### Bài viết và câu chuyện

Nội dung hỗ trợ Markdown cơ bản: tiêu đề `##`, đoạn văn, danh sách đánh số, in đậm và liên kết dạng `[tên nguồn](https://...)`. Nút “Đọc câu chuyện” mở toàn văn trong cửa sổ đọc. Nên ghi nguồn ở cuối bài và xin phép nhân vật trước khi đăng trích dẫn/hình ảnh.

## 5. Ảnh và xuất bản

- Tải ảnh lên trường ảnh trong Pages CMS; ảnh được lưu ở `uploads/`.
- Ưu tiên WebP/JPG, ảnh ngang chất lượng tốt, tên tệp không dấu, ví dụ `cho-phien-long-sap-2026.webp`.
- Sau khi lưu, CMS tạo commit vào GitHub. Chờ GitHub Pages triển khai xong rồi tải lại website bằng `Ctrl + F5`.
- Kiểm tra cả giao diện tiếng Việt và tiếng Anh, máy tính và điện thoại.

## 6. Phạm vi chức năng hiện tại

Website là trang tĩnh trên GitHub Pages. Biểu mẫu đặt hàng hiện chỉ chuẩn bị nội dung để khách sao chép; chưa lưu đơn vào cơ sở dữ liệu, chưa gửi thông báo tự động, chưa xử lý thanh toán hoặc vận chuyển. Không nhập dữ liệu cá nhân nhạy cảm vào các tệp JSON công khai.

Website là dự án cộng đồng độc lập, không phải cổng thông tin chính thức của cơ quan nhà nước nếu chưa có văn bản chấp thuận/ủy quyền.
