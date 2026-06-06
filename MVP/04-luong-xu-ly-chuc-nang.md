# 04. Luồng xử lý chức năng MVP

Tài liệu này mô tả luồng xử lý theo chuỗi: **Người dùng thao tác -> Client xử lý -> Server xử lý -> Database xử lý -> Server trả kết quả -> Client cập nhật giao diện**.

## 1. Xem danh sách, tìm kiếm và lọc tài liệu

### Route chính

- `GET /documents`
- Query tùy chọn: `q`, `subject`

### Luồng xử lý

1. **Người dùng nhấn gì:** Người dùng mở trang “Tài liệu”, nhập từ khóa vào ô tìm kiếm hoặc chọn một môn học trong bộ lọc.
2. **Client làm gì:** Trình duyệt gửi request `GET /documents?q=...&subject=...` lên server. Nếu không nhập gì, client gửi `GET /documents`.
3. **Server xử lý gì:** Route `documents.js` đọc `req.query.q` và `req.query.subject`, sau đó tạo câu truy vấn SQL dựa trên điều kiện người dùng nhập.
4. **DB làm gì:** Bảng `documents` được truy vấn với điều kiện `status = 1` để chỉ lấy tài liệu đã duyệt. Nếu có môn học thì thêm điều kiện `subject = ?`. Nếu có từ khóa thì tìm bằng `LIKE` trong `title` hoặc `description`.
5. **Server trả lại kết quả gì:** Server render view `documents.ejs`, truyền vào danh sách tài liệu, danh sách môn học, từ khóa hiện tại và môn đang được chọn.
6. **Client xử lý gì tiếp theo:** Trình duyệt hiển thị danh sách tài liệu mới. Người dùng có thể tiếp tục đổi bộ lọc hoặc nhấn vào một tài liệu để xem chi tiết.

### Kết quả mong muốn

Người dùng nhìn thấy danh sách tài liệu phù hợp với từ khóa và môn học đã chọn.

## 2. Xem chi tiết tài liệu, bình luận và đánh giá

### Route chính

- `GET /documents/:id`
- `POST /api/comments`

### Luồng xem chi tiết tài liệu

1. **Người dùng nhấn gì:** Người dùng nhấn nút “Xem chi tiết” trên một thẻ tài liệu.
2. **Client làm gì:** Trình duyệt gửi request `GET /documents/:id` tới server.
3. **Server xử lý gì:** Route `documents.js` nhận `id`, kiểm tra tài liệu có tồn tại và có `status = 1` hay không.
4. **DB làm gì:** Database truy vấn bảng `documents` để lấy thông tin tài liệu. Sau đó thực hiện `UPDATE documents SET view_count = view_count + 1 WHERE id = ?`. Database cũng truy vấn bảng `comments` để lấy bình luận và truy vấn thêm tài liệu liên quan cùng môn học.
5. **Server trả lại kết quả gì:** Server render view `document.ejs`, truyền thông tin tài liệu, bình luận và tài liệu liên quan.
6. **Client xử lý gì tiếp theo:** Trình duyệt hiển thị trang chi tiết. Người dùng có thể tải tài liệu hoặc gửi bình luận.

### Luồng gửi bình luận AJAX

1. **Người dùng nhấn gì:** Người dùng nhập tên, email, nội dung, chọn số sao và nhấn nút “Gửi”.
2. **Client làm gì:** JavaScript kiểm tra dữ liệu cơ bản, kiểm tra từ cấm nếu có cấu hình ở phía client, sau đó gửi request `POST /api/comments` bằng `fetch()` với dữ liệu JSON.
3. **Server xử lý gì:** Route `api.js` đọc `document_id`, `name`, `email`, `content`, `rating`. Server kiểm tra các trường bắt buộc và kiểm tra `rating` nằm trong khoảng 1-5.
4. **DB làm gì:** Database thêm một bản ghi mới vào bảng `comments` bằng prepared statement để giảm rủi ro SQL Injection.
5. **Server trả lại kết quả gì:** Server trả JSON gồm `success: true` và thông tin bình luận vừa tạo. Nếu lỗi, server trả `success: false` kèm thông báo.
6. **Client xử lý gì tiếp theo:** Nếu thành công, JavaScript thêm bình luận mới vào đầu danh sách bình luận mà không tải lại trang. Nếu thất bại, client hiển thị thông báo lỗi.

### Kết quả mong muốn

Người dùng xem được chi tiết tài liệu, lượt xem được tăng tự động và bình luận mới xuất hiện ngay sau khi gửi thành công.

## 3. Upload tài liệu học tập

### Route chính

- `GET /upload`
- `POST /upload`

### Luồng xử lý

1. **Người dùng nhấn gì:** Người dùng nhấn menu “Upload” hoặc “Tải lên tài liệu”, sau đó điền form gồm tiêu đề, mô tả, môn học, chọn file và nhấn nút gửi.
2. **Client làm gì:** Trình duyệt gửi form `POST /upload` với kiểu dữ liệu `multipart/form-data` để kèm file tài liệu.
3. **Server xử lý gì:** Middleware `isAuthenticated` kiểm tra người dùng đã đăng nhập chưa. Nếu chưa, server chuyển hướng về trang đăng nhập. Nếu đã đăng nhập, route `upload.js` dùng Multer để nhận file, kiểm tra định dạng và giới hạn dung lượng.
4. **DB làm gì:** Nếu dữ liệu hợp lệ, database thêm bản ghi mới vào bảng `documents` gồm tiêu đề, mô tả, môn học, tên file, id người upload và trạng thái duyệt.
5. **Server trả lại kết quả gì:** Nếu user thường upload, server render lại trang upload với thông báo “Tài liệu đã được đăng tải và đang chờ admin duyệt”. Nếu admin upload, server chuyển hướng tới trang quản lý tài liệu.
6. **Client xử lý gì tiếp theo:** Trình duyệt hiển thị thông báo thành công hoặc lỗi. Với user thường, tài liệu chưa xuất hiện ở danh sách công khai cho đến khi admin duyệt.

### Kết quả mong muốn

Tài liệu được lưu trong `public/uploads/`, thông tin tài liệu được ghi vào CSDL và trạng thái duyệt được thiết lập đúng.