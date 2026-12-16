const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const strengthBox = document.getElementById("strength-box");
const progressBar = document.getElementById("progress-bar");
const validationMsg = document.getElementById("validation-msg");
const strengthText = document.getElementById("strength-text");
const colorDot = document.getElementById("color-dot");
const strengthName = document.getElementById("strength-name");
const loginStatus = document.getElementById("login-status");

// Show / Hide Password
function togglePassword() {
  const eyeIcon = document.getElementById("eye-icon");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcon.className = "ri-eye-off-line text-lg";
  } else {
    passwordInput.type = "password";
    eyeIcon.className = "ri-eye-line text-lg";
  }
}

// Check Password Strength
passwordInput.addEventListener("input", function () {
  const password = passwordInput.value;
  loginStatus.textContent = "";

  if (password.length === 0) {
    strengthBox.classList.add("hidden");
    progressBar.style.width = "0%";
    return;
  }

  strengthBox.classList.remove("hidden");

  let hasLength = password.length >= 8;
  let hasUpper = password !== password.toLowerCase();
  let hasLower = password !== password.toUpperCase();
  let hasNumber = false;
  let hasSpecial = false;

  const numbers = "0123456789";
  const specials = "!@#$%^&*()_+-=[]{};':\",.<>/?";

  for (let i = 0; i < password.length; i++) {
    if (numbers.includes(password[i])) {
      hasNumber = true;
    }
    if (specials.includes(password[i])) {
      hasSpecial = true;
    }
  }

  let points = 0;
  if (hasLength) points++;
  if (hasUpper) points++;
  if (hasLower) points++;
  if (hasNumber) points++;
  if (hasSpecial) points++;

  if (password.length < 6 || points <= 2) {
    progressBar.style.width = "33%";
    progressBar.className = "h-full bg-red-500 rounded-full transition-all duration-300";
    colorDot.className = "w-2 h-2 rounded-full inline-block bg-red-500";
    strengthText.className = "text-xs font-semibold flex items-center gap-1 text-red-600";
    strengthName.textContent = "Weak";
    validationMsg.className = "text-xs text-red-600";

    if (!hasLength) {
      validationMsg.textContent = "Use at least 8 characters";
    } else {
      validationMsg.textContent = "Add uppercase, numbers or symbols";
    }
  } else if (points <= 4) {
    progressBar.style.width = "66%";
    progressBar.className = "h-full bg-yellow-400 rounded-full transition-all duration-300";
    colorDot.className = "w-2 h-2 rounded-full inline-block bg-yellow-400";
    strengthText.className = "text-xs font-semibold flex items-center gap-1 text-yellow-600";
    strengthName.textContent = "Medium";
    validationMsg.className = "text-xs text-yellow-600";

    if (!hasLength) {
      validationMsg.textContent = "Make it at least 8 characters";
    } else if (!hasUpper) {
      validationMsg.textContent = "Add an uppercase letter";
    } else if (!hasNumber) {
      validationMsg.textContent = "Add a number";
    } else {
      validationMsg.textContent = "Add a special character";
    }
  } else {
    progressBar.style.width = "100%";
    progressBar.className = "h-full bg-green-500 rounded-full transition-all duration-300";
    colorDot.className = "w-2 h-2 rounded-full inline-block bg-green-500";
    strengthText.className = "text-xs font-semibold flex items-center gap-1 text-green-600";
    strengthName.textContent = "Strong";
    validationMsg.className = "text-xs text-green-600";
    validationMsg.textContent = "Strong password!";
  }
});

// Form Submit
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (email === "" || password.length < 6) {
    loginStatus.className = "text-xs text-center text-red-600";
    loginStatus.textContent = "Please enter valid email and strong password.";
  } else {
    loginStatus.className = "text-xs text-center text-green-600";
    loginStatus.textContent = "Logged in successfully!";
  }
});
