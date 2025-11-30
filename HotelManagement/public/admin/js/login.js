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

// passwordToggle
document.addEventListener("DOMContentLoaded", function () {
  const passwordInput = document.getElementById("password");
  const toggleButton = document.getElementById("togglePassword");
  const toggleIcon = toggleButton.querySelector("i");

  toggleButton.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    toggleIcon.className = isPassword
      ? "ri-eye-line text-slate-400 text-sm"
      : "ri-eye-off-line text-slate-400 text-sm";
  });
});
