tailwind.config = {
  theme: {
    extend: {
      colors: { primary: "#4CAF50", secondary: "#81C784" },
      borderRadius: {
        none: "0px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "32px",
        full: "9999px",
        button: "8px",
      },
    },
  },
};

// checkbox-handler
document.addEventListener("DOMContentLoaded", function () {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const wrapper = this.parentElement.querySelector(".w-5.h-5");
      const checkIcon = wrapper.querySelector("i");
      if (this.checked) {
        checkIcon.classList.remove("opacity-0");
        checkIcon.classList.add("opacity-100");
      } else {
        checkIcon.classList.remove("opacity-100");
        checkIcon.classList.add("opacity-0");
      }
    });

    // 👇 Thêm xử lý mặc định hiển thị dấu ✓ nếu đã được checked
    const wrapper = checkbox.parentElement.querySelector(".w-5.h-5");
    const checkIcon = wrapper.querySelector("i");
    if (checkbox.checked) {
      checkIcon.classList.add("opacity-100");
      checkIcon.classList.remove("opacity-0");
    } else {
      checkIcon.classList.remove("opacity-100");
      checkIcon.classList.add("opacity-0");
    }
  });
});

// select-all-handler"
document.addEventListener("DOMContentLoaded", function () {
  const selectAllButtons = document.querySelectorAll("button");
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className =
      "fixed top-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-y-[-100%] opacity-0";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.remove("translate-y-[-100%]", "opacity-0");
    }, 100);
    setTimeout(() => {
      toast.classList.add("translate-y-[-100%]", "opacity-0");
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
  selectAllButtons.forEach((button) => {
    if (button.textContent.trim() === "Select all") {
      button.addEventListener("click", function () {
        const columnIndex = Array.from(
          this.closest("th").parentNode.children
        ).indexOf(this.closest("th"));
        const table = this.closest("table");
        const checkboxes = table.querySelectorAll(
          `tbody tr td:nth-child(${columnIndex + 1}) input[type="checkbox"]`
        );
        const allChecked = Array.from(checkboxes).every((cb) => cb.checked);
        checkboxes.forEach((checkbox) => {
          checkbox.checked = !allChecked;
          const checkIcon = checkbox.nextElementSibling.querySelector("i");
          if (!allChecked) {
            checkIcon.classList.remove("opacity-0");
            checkIcon.classList.add("opacity-100");
          } else {
            checkIcon.classList.remove("opacity-100");
            checkIcon.classList.add("opacity-0");
          }
        });
      });
    }
  });
});

// search-handler
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.querySelector(
    'input[placeholder="Tìm kiếm tính năng..."]'
  );
  const tableRows = document.querySelectorAll("tbody tr");
  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();
    tableRows.forEach((row) => {
      const featureName = row
        .querySelector("td:first-child")
        .textContent.toLowerCase();
      if (featureName.includes(searchTerm)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
});

// permission-handler
const tablePermissions = document.querySelector("[table-permissions]");
if (tablePermissions) {
  const buttonSubmit = document.querySelector("[button-submit]");

  buttonSubmit.addEventListener("click", () => {
    let permissions = [];

    const rows = tablePermissions.querySelectorAll("[data-name]");

    rows.forEach((row) => {
      const name = row.getAttribute("data-name");
      const inputs = row.querySelectorAll("input");

      if (name == "id") {
        inputs.forEach((input) => {
          const id = input.value;
          permissions.push({
            id: id,
            permissions: [],
          });
        });
      } else {
        inputs.forEach((input, index) => {
          const checked = input.checked;
          if (checked) {
            permissions[index].permissions.push(name);
          }
        });
      }
    });
    console.log(permissions);
    // Submit the form with permissions
    if (permissions.length > 0) {
      const formChangePermissions = document.querySelector(
        "#form-change-permissions"
      );
      console.log(formChangePermissions);
      const inputPermissions = formChangePermissions.querySelector(
        "input[name='permissions']"
      );
      inputPermissions.value = JSON.stringify(permissions);
      formChangePermissions.submit();
    }
  });
}

// Permissions Data Default
const dataRecords = document.querySelector("[data-records]");
if (dataRecords) {
  const records = JSON.parse(dataRecords.getAttribute("data-records"));

  const tablePermissions = document.querySelector("[table-permissions]");

  records.forEach((record, index) => {
    const permissions = record.permissions;

    permissions.forEach((permission) => {
      const row = tablePermissions.querySelector(`[data-name="${permission}"]`);
      const input = row.querySelectorAll("input")[index];

      input.checked = true;
    });
  });
}
// End Permissions Data Default
