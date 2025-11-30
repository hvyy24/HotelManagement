// Check
console.log("");
// chuyen trang hoac reset mượt mà
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("mainContent").classList.add("loaded");
});

//  Hiển thị thông báo
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[show-alert]").forEach((el) => {
    const closeBtn = el.querySelector("[close-alert]");
    const timeout = parseInt(el.getAttribute("data-time")) || 5000;

    // Tự động ẩn sau timeout
    const timer = setTimeout(() => {
      el.style.display = "none";
    }, timeout);

    // Đóng thủ công
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        clearTimeout(timer);
        el.style.display = "none";
      });
    }
  });

  document.querySelectorAll("[show-alert-error]").forEach((el) => {
    const closeBtn = el.querySelector("[close-alert]");
    const timeout = parseInt(el.getAttribute("data-time")) || 5000;

    // Tự động ẩn sau timeout
    const timer = setTimeout(() => {
      el.style.display = "none";
    }, timeout);

    // Đóng thủ công
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        clearTimeout(timer);
        el.style.display = "none";
      });
    }
  });
});
