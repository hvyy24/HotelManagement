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
// DOM CONTENT LOADED
document.addEventListener("DOMContentLoaded", function () {
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("main-content");
  const toggleSidebar = document.getElementById("toggle-sidebar");
  const mobileToggle = document.getElementById("mobile-toggle");
  const sidebarLogo = document.querySelector(".sidebar-logo");
  const sidebarText = document.querySelectorAll(".sidebar-text");
  const expandedIcon = document.querySelector(".sidebar-expanded-icon");
  const collapsedIcon = document.querySelector(".sidebar-collapsed-icon");
  function toggleSidebarState() {
    if (sidebar.classList.contains("sidebar-expanded")) {
      sidebar.classList.remove("sidebar-expanded");
      sidebar.classList.add("sidebar-collapsed");
      mainContent.classList.remove("main-expanded");
      mainContent.classList.add("main-collapsed");
      sidebarText.forEach((text) => text.classList.add("hidden"));
      expandedIcon.classList.add("hidden");
      collapsedIcon.classList.remove("hidden");
      sidebarLogo.classList.add("hidden");
    } else {
      sidebar.classList.remove("sidebar-collapsed");
      sidebar.classList.add("sidebar-expanded");
      mainContent.classList.remove("main-collapsed");
      mainContent.classList.add("main-expanded");
      sidebarText.forEach((text) => text.classList.remove("hidden"));
      expandedIcon.classList.remove("hidden");
      collapsedIcon.classList.add("hidden");
      sidebarLogo.classList.remove("hidden");
    }
  }
  toggleSidebar.addEventListener("click", toggleSidebarState);
  mobileToggle.addEventListener("click", function () {
    if (
      sidebar.classList.contains("sidebar-collapsed") &&
      window.innerWidth < 768
    ) {
      sidebar.classList.remove("sidebar-collapsed");
      sidebar.classList.add("sidebar-expanded");
      sidebarText.forEach((text) => text.classList.remove("hidden"));
      sidebarLogo.classList.remove("hidden");
    } else if (
      sidebar.classList.contains("sidebar-expanded") &&
      window.innerWidth < 768
    ) {
      sidebar.classList.remove("sidebar-expanded");
      sidebar.classList.add("sidebar-collapsed");
      sidebarText.forEach((text) => text.classList.add("hidden"));
      sidebarLogo.classList.add("hidden");
    }
  });
  // Handle responsive layout
  function handleResize() {
    if (window.innerWidth < 768) {
      mainContent.classList.remove("main-expanded", "main-collapsed");
      if (!sidebar.classList.contains("sidebar-collapsed")) {
        sidebar.classList.remove("sidebar-expanded");
        sidebar.classList.add("sidebar-collapsed");
        sidebarText.forEach((text) => text.classList.add("hidden"));
        sidebarLogo.classList.add("hidden");
      }
    } else {
      if (sidebar.classList.contains("sidebar-expanded")) {
        mainContent.classList.add("main-expanded");
        mainContent.classList.remove("main-collapsed");
      } else {
        mainContent.classList.add("main-collapsed");
        mainContent.classList.remove("main-expanded");
      }
    }
  }
  window.addEventListener("resize", handleResize);
  handleResize();
});
// Dropdown functionality
document.addEventListener("DOMContentLoaded", function () {
  // User dropdown
  const userMenuButton = document.getElementById("user-menu-button");
  const userDropdown = document.getElementById("user-dropdown");
  userMenuButton.addEventListener("click", function () {
    userDropdown.classList.toggle("hidden");
    notificationDropdown.classList.add("hidden");
  });
  // Notification dropdown
  const notificationButton = document.getElementById("notification-button");
  const notificationDropdown = document.getElementById("notification-dropdown");
  notificationButton.addEventListener("click", function () {
    notificationDropdown.classList.toggle("hidden");
    userDropdown.classList.add("hidden");
  });
  // Close dropdowns when clicking outside
  document.addEventListener("click", function (event) {
    if (
      !userMenuButton.contains(event.target) &&
      !userDropdown.contains(event.target)
    ) {
      userDropdown.classList.add("hidden");
    }
    if (
      !notificationButton.contains(event.target) &&
      !notificationDropdown.contains(event.target)
    ) {
      notificationDropdown.classList.add("hidden");
    }
  });
  // Handle notification close buttons
  const notificationCloseButtons = document.querySelectorAll(
    "#notification-dropdown button"
  );
  notificationCloseButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      const notification = this.closest('div[class*="p-4"]');
      if (notification) {
        notification.remove();
        const notificationCount = document.querySelector(
          "#notification-button span"
        );
        const currentCount = parseInt(notificationCount.textContent);
        if (currentCount > 0) {
          notificationCount.textContent = currentCount - 1;
        }
        if (currentCount - 1 === 0) {
          notificationCount.classList.add("hidden");
        }
      }
    });
  });
});
// Theme toggle functionality
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("theme-toggle");
  const html = document.documentElement;
  const slider = document.querySelector(".slider");
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 100);
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }
  function toggleTheme(isDark) {
    if (isDark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      showToast("Đã chuyển sang chế độ tối");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      showToast("Đã chuyển sang chế độ sáng");
    }
  }
  // Check for saved theme preference or use system preference
  if (
    localStorage.getItem("theme") === "dark" ||
    (!localStorage.getItem("theme") &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    html.classList.add("dark");
    themeToggle.checked = true;
  }
  // Toggle theme on checkbox change
  themeToggle.addEventListener("change", function () {
    toggleTheme(themeToggle.checked);
  });
  // Toggle theme on slider click
  slider.addEventListener("click", function (e) {
    e.preventDefault();
    themeToggle.checked = !themeToggle.checked;
    toggleTheme(themeToggle.checked);
  });
});
// ECharts configuration
document.addEventListener("DOMContentLoaded", function () {
  // Revenue Chart
  const revenueChart = echarts.init(document.getElementById("revenue-chart"));
  const revenueOption = {
    animation: false,
    grid: {
      top: 10,
      right: 10,
      bottom: 20,
      left: 40,
    },
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      borderColor: "#e2e8f0",
      textStyle: {
        color: "#1f2937",
      },
    },
    xAxis: {
      type: "category",
      data: [
        "T1",
        "T2",
        "T3",
        "T4",
        "T5",
        "T6",
        "T7",
        "T8",
        "T9",
        "T10",
        "T11",
        "T12",
      ],
      axisLine: {
        lineStyle: {
          color: "#e2e8f0",
        },
      },
      axisLabel: {
        color: "#1f2937",
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        show: false,
      },
      axisLabel: {
        color: "#1f2937",
      },
      splitLine: {
        lineStyle: {
          color: "#e2e8f0",
        },
      },
    },
    series: [
      {
        name: "Doanh thu",
        type: "line",
        smooth: true,
        symbol: "none",
        lineStyle: {
          width: 3,
          color: "rgba(87, 181, 231, 1)",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(87, 181, 231, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(87, 181, 231, 0.1)",
            },
          ]),
        },
        data: [
          1250, 1380, 1500, 1800, 2200, 2500, 2800, 3100, 3000, 2700, 3200,
          3500,
        ],
      },
    ],
  };
  revenueChart.setOption(revenueOption);
  // Booking Chart
  const bookingChart = echarts.init(document.getElementById("booking-chart"));
  const bookingOption = {
    animation: false,
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      borderColor: "#e2e8f0",
      textStyle: {
        color: "#1f2937",
      },
    },
    legend: {
      top: "bottom",
      left: "center",
      textStyle: {
        color: "#1f2937",
      },
    },
    series: [
      {
        name: "Tỷ lệ đặt phòng",
        type: "pie",
        radius: ["40%", "70%"],
        center: ["50%", "45%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "14",
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          {
            value: 60,
            name: "Phòng Deluxe",
            itemStyle: { color: "rgba(87, 181, 231, 1)" },
          },
          {
            value: 25,
            name: "Phòng Superior",
            itemStyle: { color: "rgba(141, 211, 199, 1)" },
          },
          {
            value: 10,
            name: "Phòng Suite",
            itemStyle: { color: "rgba(251, 191, 114, 1)" },
          },
          {
            value: 5,
            name: "Phòng Family",
            itemStyle: { color: "rgba(252, 141, 98, 1)" },
          },
        ],
      },
    ],
  };
  bookingChart.setOption(bookingOption);
  // Room Status Chart
  const roomStatusChart = echarts.init(
    document.getElementById("room-status-chart")
  );
  const roomStatusOption = {
    animation: false,
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      borderColor: "#e2e8f0",
      textStyle: {
        color: "#1f2937",
      },
    },
    series: [
      {
        name: "Tình trạng phòng",
        type: "pie",
        radius: "70%",
        center: ["50%", "50%"],
        data: [
          { value: 33, name: "Phòng trống", itemStyle: { color: "#4CAF50" } },
          { value: 72, name: "Đang sử dụng", itemStyle: { color: "#2196F3" } },
          { value: 8, name: "Đang dọn", itemStyle: { color: "#FFC107" } },
          { value: 7, name: "Bảo trì", itemStyle: { color: "#F44336" } },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
        label: {
          color: "#1f2937",
        },
      },
    ],
  };
  roomStatusChart.setOption(roomStatusOption);
  // Handle resize
  window.addEventListener("resize", function () {
    revenueChart.resize();
    bookingChart.resize();
    roomStatusChart.resize();
  });
  // Handle theme change
  document
    .getElementById("theme-toggle")
    .addEventListener("change", function () {
      setTimeout(function () {
        const isDark = document.documentElement.classList.contains("dark");
        const textColor = isDark ? "#fff" : "#1f2937";
        const splitLineColor = isDark ? "rgba(255, 255, 255, 0.1)" : "#e2e8f0";
        // Update revenue chart
        revenueOption.xAxis.axisLabel.color = textColor;
        revenueOption.yAxis.axisLabel.color = textColor;
        revenueOption.yAxis.splitLine.lineStyle.color = splitLineColor;
        revenueChart.setOption(revenueOption);
        // Update booking chart
        bookingOption.legend.textStyle.color = textColor;
        bookingChart.setOption(bookingOption);
        // Update room status chart
        roomStatusOption.label = {
          color: textColor,
        };
        roomStatusChart.setOption(roomStatusOption);
      }, 100);
    });
});
