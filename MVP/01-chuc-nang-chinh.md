# 01. Chức năng chính của MVP

## Nguyên tắc lựa chọn

Bản MVP của A+ Study cần tập trung vào giá trị cốt lõi của đề tài: **chia sẻ và khai thác tài liệu học tập**. Vì vậy, các chức năng được chọn phải giúp người dùng tìm được tài liệu, xem được nội dung liên quan, đóng góp tài liệu mới và tương tác với tài liệu.

Theo yêu cầu, chức năng **Đăng nhập/Đăng xuất** không được tính là chức năng chính. Trong MVP, xác thực người dùng chỉ được xem là điều kiện hỗ trợ cho các thao tác cần quyền như upload tài liệu.

## 1. Xem danh sách, tìm kiếm và lọc tài liệu

### Mục tiêu

Giúp sinh viên nhanh chóng tìm được tài liệu học tập phù hợp theo tên tài liệu, mô tả hoặc môn học.

### Thành phần chính

- Trang danh sách tài liệu tại `/documents`.
- Ô tìm kiếm theo từ khóa.
- Bộ lọc theo môn học.
- Danh sách tài liệu đã được duyệt.
- Thông tin tóm tắt: tiêu đề, mô tả ngắn, môn học, lượt xem.

### Lý do là chức năng cốt lõi

Website chia sẻ tài liệu chỉ có giá trị khi người dùng có thể tìm và truy cập tài liệu dễ dàng. Đây là chức năng đầu tiên cần hoàn thiện để người dùng khai thác kho tài liệu.

## 2. Xem chi tiết tài liệu, bình luận và đánh giá

### Mục tiêu

Cho phép người dùng xem thông tin đầy đủ của một tài liệu, tăng lượt xem và gửi phản hồi thông qua bình luận, đánh giá sao.

### Thành phần chính

- Trang chi tiết tài liệu tại `/documents/:id`.
- Thông tin đầy đủ của tài liệu: tiêu đề, mô tả, môn học, người đăng, lượt xem.
- Link tải hoặc mở file tài liệu.
- Danh sách bình luận.
- Form gửi bình luận và đánh giá sao từ 1 đến 5.
- Gửi bình luận bằng AJAX, không tải lại trang.

### Lý do là chức năng cốt lõi

Trang chi tiết là nơi người dùng thật sự đánh giá chất lượng tài liệu. Bình luận và đánh giá giúp tăng tính cộng đồng, đồng thời hỗ trợ người dùng khác lựa chọn tài liệu tốt hơn.

## 3. Upload tài liệu học tập

### Mục tiêu

Cho phép người dùng đóng góp tài liệu mới vào hệ thống.

### Thành phần chính

- Trang upload tại `/upload`.
- Form nhập tiêu đề, mô tả, môn học.
- Trường chọn file tài liệu.
- Kiểm tra định dạng file hợp lệ: PDF, DOC, DOCX, PPT, PPTX.
- Lưu file vào thư mục `public/uploads/`.
- Lưu thông tin tài liệu vào bảng `documents`.
- Tài liệu của user thường có trạng thái chờ duyệt (`status = 0`).

### Lý do là chức năng cốt lõi

Nếu chỉ có xem tài liệu mà không có cơ chế đóng góp, hệ thống không thể phát triển kho tài liệu. Upload là chức năng quan trọng để biến website thành nền tảng chia sẻ đúng nghĩa.

## Bảng tổng hợp chức năng MVP

| STT | Chức năng chính | Người dùng chính | Kết quả mong muốn |
| --- | --- | --- | --- |
| 1 | Xem danh sách, tìm kiếm và lọc tài liệu | Sinh viên, khách truy cập | Tìm được tài liệu phù hợp |
| 2 | Xem chi tiết, bình luận và đánh giá | Sinh viên, khách truy cập | Xem thông tin tài liệu và gửi phản hồi |
| 3 | Upload tài liệu học tập | Người dùng đã đăng nhập | Đóng góp tài liệu mới vào hệ thống |