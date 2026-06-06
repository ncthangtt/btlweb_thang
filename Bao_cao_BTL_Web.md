# BÁO CÁO BÀI TẬP LỚN MÔN LẬP TRÌNH WEB

**Đề tài: Xây dựng Website chia sẻ tài liệu học tập A+ Study**

---

## TRANG BÌA (Placeholder)

- **Trường:** Đại học Bách khoa Hà Nội
- **Khoa/Viện:** Khoa Khoa học và Công nghệ giáo dục
- **Môn học:** Thiết kế và Lập trình web
- **Giảng viên hướng dẫn:** Nguyễn Việt Tùng
- **Nhóm sinh viên thực hiện:**
  1. Hoàng Mạc Gia Phú - 202411985
  2. Vương Thị Quỳnh Giang - 202411930
  3. Nguyễn Công Thắng - 202412003
  4. Trần Thế Quang - 202411991
- **Học kỳ:** 2025.2

---

## PHẦN 1: TỔNG QUAN

### 1.1. Yêu cầu bài toán

Xây dựng một nền tảng web cho phép sinh viên chia sẻ và tìm kiếm tài liệu học tập. Yêu cầu hệ thống phải đảm bảo tính bảo mật, giao diện tương thích đa thiết bị (Responsive), hỗ trợ quản trị nội dung và tương tác người dùng qua bình luận, đánh giá.

### 1.2. Bảng tổng kết chức năng

| STT | Chức năng                            | Trạng thái | Ghi chú                      |
| --- | ------------------------------------ | ---------- | ---------------------------- |
| 1   | Đăng ký / Đăng nhập / Đăng xuất      | Hoàn thành | Mã hóa mật khẩu bcrypt       |
| 2   | Phân quyền Admin/User                | Hoàn thành | Middleware kiểm tra Role     |
| 3   | Xem danh sách & Tìm kiếm tài liệu    | Hoàn thành | Lọc theo môn học, Search     |
| 4   | Xem chi tiết & Tăng lượt xem         | Hoàn thành | Tự động tăng view_count      |
| 5   | Bình luận & Đánh giá (AJAX)          | Hoàn thành | Fetch API, Client validation |
| 6   | Upload tài liệu                      | Hoàn thành | Sử dụng Multer               |
| 7   | Giao diện Responsive (3 breakpoint)  | Hoàn thành | Mobile, Tablet, Desktop      |
| 8   | Hiệu ứng CSS (Transition, Animation) | Hoàn thành | fadeInUp, pulse, spin...     |
| 9   | Nút cuộn đầu trang                   | Hoàn thành | Smooth scroll JS             |
| 10  | Popup quảng cáo                      | Hoàn thành | localStorage delay 60s       |
| 11  | Quản trị: Thống kê hệ thống          | Hoàn thành | SUM view, COUNT records      |
| 12  | Quản trị: Duyệt & CRUD tài liệu      | Hoàn thành | Quản lý trạng thái duyệt bài |

### 1.3. Bảng tổng kết chức năng phần mềm đã thực hiện

Dựa trên yêu cầu của đề tài và tiêu chí đánh giá, nhóm đã hoàn thành đầy đủ các nhóm chức năng chính với độ ổn định cao:

| STT | Nhóm chức năng        | Chức năng chi tiết                                             | Trạng thái |
| --- | --------------------- | -------------------------------------------------------------- | ---------- |
| 1   | **Hệ thống & Auth**   | Đăng ký, Đăng nhập, Đăng xuất, Phân quyền Admin/User           | Hoàn thành |
| 2   | **Giao diện (UI/UX)** | Layout Server-side, Responsive (3 breakpoint), Menu Dropdown   | Hoàn thành |
| 3   | **Tương tác (Front)** | Scroll-to-top, Popup quảng cáo (60s delay), CSS Animations     | Hoàn thành |
| 4   | **Nội dung (Core)**   | Danh sách tài liệu, Lọc theo môn học, Tìm kiếm, Trang chi tiết | Hoàn thành |
| 5   | **Tương tác (Back)**  | Bình luận AJAX, Đánh giá sao, Lọc từ ngữ vi phạm (Blacklist)   | Hoàn thành |
| 6   | **Quản trị (Admin)**  | Dashboard thống kê, Duyệt tài liệu, CRUD Tài liệu/Bình luận    | Hoàn thành |

---

### 1.5. Bảng phân công công việc, nhiệm vụ của từng thành viên

Để đảm bảo tiến độ và chất lượng chuyên môn theo phong cách làm việc tại Bách khoa, nhóm đã phân chia nhiệm vụ cụ thể dựa trên năng lực chuyên môn của từng thành viên như sau:

| Thành viên                | Vai trò       | Nhiệm vụ cụ thể                                                                                                                                                                                           | Kỹ thuật sử dụng                                                                                             | Hoàn thành |
| ------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------- |
| **Trần Thế Quang**        | Frontend Lead | - Thiết kế cấu trúc Layout dùng chung (Partials).<br>- Xây dựng hệ thống Responsive cho Mobile/Tablet/Desktop.<br>- Xử lý Menu chính và Submenu đa cấp.                                                   | HTML5 Semantic, CSS Flexbox/Grid, Media Queries, CSS Position/Hover effects.                                 | Tốt        |
| **Vương Thị Quỳnh Giang** | Frontend Dev  | - Cài đặt nút cuộn đầu trang (Scroll-to-top).<br>- Thực hiện các hiệu ứng chuyển động CSS.<br>- Xử lý Popup quảng cáo và lưu trạng thái qua LocalStorage.<br>- Viết logic AJAX cho phần tương tác Client. | JavaScript ES6 (Scroll Events, setTimeout), CSS Keyframes/Transition, LocalStorage API, Fetch API.           | Tốt        |
| **Hoàng Mạc Gia Phú**     | Backend Lead  | - Thiết kế kiến trúc CSDL và khởi tạo dữ liệu.<br>- Xây dựng hệ thống Xác thực người dùng (Auth).<br>- Thiết lập cấu trúc MVC và Dynamic Routing cho tài liệu.                                            | SQLite (better-sqlite3), bcryptjs (Hashing), express-session, Dynamic Routes (:id), SQL Prepared Statements. | Tốt        |
| **Nguyễn Công Thắng**     | Fullstack Dev | - Phát triển hệ thống Bình luận với bộ lọc từ khóa xấu (Blacklist).<br>- Xây dựng trang Dashboard quản trị hệ thống.<br>- Thực hiện chức năng CRUD và thống kê lượt xem.                                  | Logic Array Filtering/Regex, EJS Template Logic, SQL Aggregate functions (SUM, COUNT), CRUD Operations.      | Tốt        |

### 1.4. Tổng kết kỹ thuật sử dụng

- **Frontend:** HTML5, CSS3 (Flexbox, Grid, Media Queries, Keyframes), JavaScript ES6.
- **Backend:** Node.js, Express Framework.
- **Cơ sở dữ liệu:** SQLite (better-sqlite3).
- **Middleware:** `express-session` (quản lý phiên), `multer` (xử lý file), `authMiddleware` (tự định nghĩa).
- **API:** RESTful API cho chức năng bình luận (AJAX).

---

## PHẦN 2: THIẾT KẾ

### 2.1. Sơ đồ hệ thống (Client/Server)

Hệ thống vận hành theo mô hình Client-Server:

- **Client (Browser):** Gửi các HTTP Request (GET, POST) tới Server. Nhận phản hồi HTML/JSON và render giao diện.
- **Server (Node.js/Express):** Tiếp nhận Request, xử lý logic nghiệp vụ, tương tác với CSDL và trả về kết quả cho Client qua EJS Template hoặc JSON API.

### 2.2. Kiến trúc phần mềm

Dự án được xây dựng theo kiến trúc **MVC (Model-View-Controller)** đơn giản hóa:

- **View (EJS):** Hiển thị dữ liệu và nhận tương tác người dùng.
- **Controller/Routes:** Điều hướng và xử lý logic (nằm trong thư mục `routes/`).
- **Model (Database):** Quản lý dữ liệu thông qua SQLite.

### 2.3. Mô tả kiến trúc Code

Cấu trúc cây thư mục:

- `app.js`: File thực thi chính, cấu hình Middleware và Routes.
- `config/`: Chứa cấu hình kết nối DB (`db.js`) và script khởi tạo dữ liệu (`init-db.js`).
- `middleware/`: Các bộ lọc kiểm soát truy cập (`auth.js`).
- `public/`: Tài nguyên tĩnh (CSS, JS, Hình ảnh, Uploads).
- `routes/`: Định nghĩa các luồng xử lý cho từng trang/chức năng.
- `views/`: Các bản mẫu giao diện EJS.

---

## PHẦN 3: KỊCH BẢN DEMO

### 3.1. Chức năng Đăng nhập & Phân quyền

- **Mục tiêu:** Kiểm tra truy cập vào vùng quản trị.
- **Bước 1:** Người dùng truy cập `/auth/login`, nhập tài khoản admin (`admin`/`admin123`).
- **Bước 2:** Hệ thống xác thực và chuyển hướng về trang chủ. Lúc này, menu xuất hiện thêm nút "Quản trị".
- **Bước 3:** Click "Quản trị", hệ thống dẫn vào `/admin`.
- **Kết quả:** Truy cập thành công Dashboard với các thông số thống kê.
  _(Chèn hình ảnh: Giao diện đăng nhập và Dashboard Admin)_

### 3.2. Chức năng Tìm kiếm & Xem tài liệu

- **Mục tiêu:** Tìm kiếm tài liệu theo môn học.
- **Bước 1:** Tại trang `/documents`, người dùng chọn môn "Lập trình" trong menu lọc.
- **Bước 2:** Hệ thống trả về danh sách các tài liệu thuộc môn Lập trình.
- **Bước 3:** Click vào một tài liệu để xem chi tiết.
- **Kết quả:** Trang chi tiết hiện ra, lượt xem của tài liệu đó tự động tăng lên 1.
  _(Chèn hình ảnh: Danh sách tài liệu sau khi lọc và Trang chi tiết)_

### 3.3. Chức năng Bình luận AJAX

- **Mục tiêu:** Gửi bình luận không load lại trang.
- **Bước 1:** Tại trang chi tiết, nhập thông tin vào Form bình luận.
- **Bước 2:** Nhập từ cấm (ví dụ: "spam") -> Hệ thống báo lỗi ngay tại Client.
- **Bước 3:** Nhập nội dung hợp lệ và bấm "Gửi".
- **Kết quả:** Bình luận mới xuất hiện ngay lập tức ở đầu danh sách mà trang web không hề bị tải lại.
  _(Chèn hình ảnh: Form bình luận và kết quả sau khi gửi AJAX)_

---

## PHẦN 4: TỔNG KẾT

### 4.1. Những tồn tại

- Hệ thống chưa hỗ trợ xem PDF trực tiếp trên web (mới chỉ cho tải về).
- Chưa có chức năng tìm kiếm nâng cao theo tên tác giả hoặc năm học.

### 4.2. Bài học kinh nghiệm & Kỹ năng tích lũy

- Hiểu sâu về luồng hoạt động của Node.js và cách quản lý phiên (Session).
- Thành thạo kỹ năng xử lý giao diện Responsive và tối ưu hóa trải nghiệm người dùng bằng AJAX.
- Học được cách quản lý mã nguồn khoa học và minh bạch.

---

## PHỤ LỤC CÁ NHÂN

### 1. Giải thích về Middleware đã chọn

Trong dự án này, tôi đã thiết kế Middleware `auth.js` bao gồm hai hàm chính:

- **isAuthenticated:** Kiểm tra xem người dùng đã đăng nhập hay chưa bằng cách đối soát `req.session.user`. Nếu chưa, tự động chuyển hướng về trang Login.
- **isAdmin:** Kiểm tra quyền hạn. Chỉ những User có `role === 'admin'` mới được phép đi tiếp vào các route `/admin/*`.
- **Lý do chọn:** Đảm bảo tính bảo mật và tập trung hóa việc kiểm tra quyền truy cập, tránh việc lặp lại code kiểm tra ở từng Route.

### 2. Giải thích luồng Request-Response (Tác vụ Bình luận)

1. **Request:** Client gửi một `POST` request chứa dữ liệu JSON (name, email, content, rating) tới `/api/comments` thông qua hàm `fetch()`.
2. **Server:** Route `api.js` tiếp nhận, kiểm tra dữ liệu đầu vào.
3. **Database:** Thực hiện câu lệnh `INSERT` vào bảng `comments`.
4. **Response:** Server trả về một JSON object chứa `success: true` và dữ liệu của bình luận vừa thêm.
5. **Client:** Nhận kết quả, dùng JavaScript để tạo thêm phần tử DOM và hiển thị lên giao diện.

### 3. Cách vận hành Website

- Cài đặt môi trường Node.js.
- Chạy `npm install` để cài đặt thư viện.
- Khởi chạy bằng `npm start`. Server mặc định lắng nghe tại cổng 8080.
- Cơ sở dữ liệu SQLite được tự động khởi tạo và seed dữ liệu mẫu thông qua file `init-db.js` ngay khi server bắt đầu chạy lần đầu tiên.

---

_Người viết báo cáo: [Tên của bạn]_
