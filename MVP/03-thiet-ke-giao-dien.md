# 03. Thiết kế giao diện MVP

## Nguyên tắc thiết kế

Giao diện MVP cần đơn giản, dễ dùng và tập trung vào thao tác chính của người học: tìm tài liệu, xem tài liệu, gửi phản hồi và upload tài liệu. Website sử dụng EJS partials để tái sử dụng header/footer, đồng thời đảm bảo responsive cho desktop, tablet và mobile.

## 1. Giao diện trang chủ

### Mục đích

Trang chủ giúp người dùng nhận diện website A+ Study và nhanh chóng truy cập các tài liệu nổi bật hoặc tài liệu mới nhất.

### Thành phần chính

- **Header dùng chung:** logo A+ Study, menu điều hướng, trạng thái đăng nhập, nút đăng nhập/đăng xuất hoặc trang cá nhân.
- **Khu vực giới thiệu ngắn:** nêu mục tiêu website là chia sẻ tài liệu học tập cho sinh viên.
- **Thanh điều hướng nhanh:** liên kết tới danh sách tài liệu, upload tài liệu, giới thiệu/liên hệ.
- **Khối tài liệu nổi bật:** hiển thị các tài liệu có `view_count` cao nhất.
- **Khối tài liệu mới nhất:** hiển thị các tài liệu được tạo gần đây.
- **Footer:** thông tin nhóm, liên hệ, mô tả ngắn về dự án.

### Dữ liệu hiển thị

- Tiêu đề tài liệu.
- Môn học.
- Mô tả ngắn.
- Lượt xem.
- Nút xem chi tiết.

## 2. Giao diện danh sách tài liệu

### Mục đích

Cho phép người dùng tìm kiếm và lọc tài liệu theo nhu cầu học tập.

### Thành phần chính

- **Header dùng chung.**
- **Tiêu đề trang:** ví dụ “Danh sách tài liệu”.
- **Ô tìm kiếm:** nhập từ khóa theo tiêu đề hoặc mô tả tài liệu.
- **Bộ lọc môn học:** danh sách các môn học lấy từ CSDL, ví dụ Toán cao cấp, Lập trình, Lý đại cương, Hóa đại cương, Triết học.
- **Danh sách thẻ tài liệu:** mỗi thẻ hiển thị tiêu đề, môn học, mô tả, lượt xem và nút xem chi tiết.
- **Thông báo không có kết quả:** hiển thị khi không tìm thấy tài liệu phù hợp.

### Trạng thái cần có

- Trạng thái mặc định: hiển thị toàn bộ tài liệu đã duyệt.
- Trạng thái sau khi tìm kiếm: chỉ hiển thị tài liệu khớp từ khóa.
- Trạng thái sau khi lọc: chỉ hiển thị tài liệu thuộc môn học đã chọn.
- Trạng thái rỗng: hiển thị thông báo để người dùng đổi từ khóa hoặc bộ lọc.

## 3. Giao diện chi tiết tài liệu

### Mục đích

Hiển thị thông tin đầy đủ của một tài liệu, đồng thời cho phép người dùng bình luận và đánh giá.

### Thành phần chính

- **Header dùng chung.**
- **Khối thông tin tài liệu:** tiêu đề, môn học, người đăng, ngày đăng, lượt xem.
- **Mô tả tài liệu:** nội dung mô tả chi tiết để người dùng biết tài liệu có phù hợp không.
- **Nút tải tài liệu:** liên kết tới file trong `public/uploads/`.
- **Khu vực bình luận:** danh sách bình luận đã có, sắp xếp mới nhất trước.
- **Form bình luận:** tên, email, nội dung, đánh giá sao 1-5 và nút gửi.
- **Tài liệu liên quan:** gợi ý tối đa 4 tài liệu cùng môn học.

### Trạng thái cần có

- Khi vào trang: server tự tăng `view_count` thêm 1.
- Khi gửi bình luận hợp lệ: bình luận mới xuất hiện ngay trên giao diện mà không cần tải lại trang.
- Khi nhập thiếu dữ liệu hoặc đánh giá không hợp lệ: hiển thị thông báo lỗi.
- Khi nội dung chứa từ cấm ở phía client: cảnh báo người dùng trước khi gửi.

## 4. Giao diện upload tài liệu

### Mục đích

Cho phép người dùng đã đăng nhập đóng góp tài liệu học tập mới.

### Thành phần chính

- **Header dùng chung.**
- **Form upload:** tiêu đề tài liệu, mô tả, môn học, file tài liệu.
- **Thông tin định dạng hợp lệ:** PDF, DOC, DOCX, PPT, PPTX.
- **Nút gửi:** thực hiện upload tài liệu.
- **Thông báo thành công:** cho biết tài liệu đã được tải lên và đang chờ admin duyệt.
- **Thông báo lỗi:** hiển thị khi thiếu tiêu đề, thiếu môn học, chưa chọn file hoặc file sai định dạng.

### Trạng thái cần có

- Người dùng chưa đăng nhập: chuyển về trang đăng nhập.
- Người dùng đã đăng nhập: hiển thị form upload.
- User thường upload: tài liệu có `status = 0`, chờ admin duyệt.
- Admin upload: tài liệu có thể được duyệt ngay với `status = 1`.