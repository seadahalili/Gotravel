document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const actionBtn = document.getElementById("actionBtn");
  const messageDiv = document.getElementById("message");
  const registerLink = document.querySelector(".register-link");

  function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = type === "error" ? "message error" : "message success";
  }

  const isRegisterMode = new URLSearchParams(window.location.search).has("register");

  if (isRegisterMode) {
    actionBtn.textContent = "Register";
    registerLink.innerHTML = `<p>Already have an account? <a href="admin-login.html">Login</a></p>`;

    actionBtn.addEventListener("click", async (e) => {
      e.preventDefault();

      const data = {
        email: emailInput.value.trim(),
        password: passwordInput.value.trim()
      };

      if (!data.email || !data.password) {
        showMessage("Please fill in all fields.", "error");
        return;
      }

      const res = await fetch("api/admin_register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      showMessage(result.message, result.success ? "success" : "error");
    });
  } else {
    actionBtn.textContent = "Login";
    registerLink.innerHTML = `<p>Don't have an account? <a href="?register">Register</a></p>`;

    actionBtn.addEventListener("click", async (e) => {
      e.preventDefault();

      const data = {
        email: emailInput.value.trim(),
        password: passwordInput.value.trim()
      };

      const res = await fetch("api/admin_login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (result.success) {
        showMessage(result.message, "success");
        setTimeout(() => {
          window.location.href = "admin-dashboard.html";
        }, 1000);
      } else {
        showMessage(result.message, "error");
      }
    });
  }
});