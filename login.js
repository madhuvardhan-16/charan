const form = document.getElementById("auth-form");
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const nameField = document.getElementById("name-field");
const nameInput = nameField.querySelector("input");
const rememberField = document.getElementById("remember-field");
const title = document.getElementById("auth-title");
const subtitle = document.getElementById("auth-subtitle");
const label = document.getElementById("auth-label");
const submitButton = document.getElementById("submit-button");
const status = document.getElementById("auth-status");
const passwordInput = form.querySelector("input[name='password']");
const passwordToggle = document.getElementById("password-toggle");
let mode = "login";

function setMode(nextMode) {
  mode = nextMode;
  const isRegister = mode === "register";
  loginTab.classList.toggle("active", !isRegister);
  registerTab.classList.toggle("active", isRegister);
  loginTab.setAttribute("aria-selected", String(!isRegister));
  registerTab.setAttribute("aria-selected", String(isRegister));
  nameField.hidden = !isRegister;
  nameInput.required = isRegister;
  rememberField.hidden = isRegister;
  passwordInput.minLength = isRegister ? 8 : 1;
  passwordInput.autocomplete = isRegister ? "new-password" : "current-password";
  title.textContent = isRegister ? "Create your account" : "Log in to your account";
  subtitle.textContent = isRegister
    ? "Start organizing every detail of your next trip."
    : "Demo sign-in: enter any email and password to continue.";
  label.textContent = isRegister ? "Join the journey" : "Welcome back";
  submitButton.textContent = isRegister ? "Create account" : "Log in";
  status.textContent = "";
  status.classList.remove("success");
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));

passwordToggle.addEventListener("click", () => {
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  passwordToggle.textContent = show ? "Hide" : "Show";
  passwordToggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  submitButton.disabled = true;
  status.textContent = "Please wait...";
  status.classList.remove("success");

  if (mode === "login") {
    status.textContent = "Demo sign-in successful. Opening the planner...";
    status.classList.add("success");
    setTimeout(() => {
      window.location.href = "./index.html";
    }, 500);
    return;
  }

  const formData = new FormData(form);
  const payload = {
    email: formData.get("email"),
    password: formData.get("password"),
    remember: formData.get("remember") === "on"
  };
  payload.name = formData.get("name");

  try {
    const endpoint = "/api/auth/register";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Authentication failed.");

    status.textContent = mode === "register"
      ? "Account created successfully."
      : "Login successful.";
    status.classList.add("success");
    setTimeout(() => {
      window.location.href = "./index.html";
    }, 700);
  } catch (error) {
    status.textContent = error.message || "Could not complete authentication.";
  } finally {
    submitButton.disabled = false;
  }
});
