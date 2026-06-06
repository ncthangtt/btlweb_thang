/*
   JavaScript chính.
   Giang viết các hiệu ứng tương tác trực tiếp với người dùng.
*/

// --- XỬ LÝ MENU MOBILE ---
// Khi màn hình nhỏ hơn 800px, em cho hiện nút Hamburger.
// Sử dụng class 'open' để toggle trạng thái hiển thị.
const hamburger = document.getElementById("hamburger");
const mainNav = document.getElementById("mainNav");

if (hamburger && mainNav) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mainNav.classList.toggle("open");
  });
}

// --- NÚT CUỘN LÊN ĐẦU TRANG (SCROLL TO TOP) ---
// Bắt sự kiện 'scroll', nếu kéo quá 300px thì nút mới hiện ra.
const scrollBtn = document.getElementById("scrollTop");

if (scrollBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add("visible");
    } else {
      scrollBtn.classList.remove("visible");
    }
  });

  scrollBtn.addEventListener("click", () => {
    // Sử dụng behavior 'smooth' để trang web cuộn từ từ lên trên.
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- ĐÁNH DẤU TRANG HIỆN TẠI (ACTIVE LINK) ---
// Giúp người dùng biết mình đang ở trang nào trên Menu.
// Lấy đường dẫn hiện tại so sánh với các thẻ 'a' trong navigation.
const currentPath = window.location.pathname;
document.querySelectorAll(".main-nav a").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPath || (href !== "/" && currentPath.startsWith(href))) {
    link.style.background = "rgba(255,255,255,0.2)";
    link.style.color = "#fff";
  }
});

// --- HIỆU ỨNG KÉO THẢ FILE (DRAG AND DROP) ---
// Lắng nghe các sự kiện dragover/dragleave để đổi màu khung viền, giúp user biết mình đã kéo file đúng chỗ chưa.
const fileArea = document.getElementById("fileArea");
if (fileArea) {
  fileArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    fileArea.style.borderColor = "#4f46e5";
    fileArea.style.background = "#f0f4ff";
  });
  fileArea.addEventListener("dragleave", () => {
    // Khi kéo file ra ngoài thì trả về màu cũ
    fileArea.style.borderColor = "#c7d2fe";
    fileArea.style.background = "#f8f9ff";
  });
  fileArea.addEventListener("drop", (e) => {
    e.preventDefault();
    const input = fileArea.querySelector(".file-input");
    if (input && e.dataTransfer.files.length) {
      // Gán file vừa thả vào input ẩn để gửi lên server khi submit form
      input.files = e.dataTransfer.files;
      document.getElementById("fileName").textContent =
        e.dataTransfer.files[0].name;
    }
  });
}
