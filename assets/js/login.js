import { LoginUser } from "./auth.js";

// Login form elements
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
// Ensure errors are hidden initially
emailError.textContent = "";
passwordError.textContent = "";
// Event listener for form submission
loginForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // Prevents page reload

  // Get email and password values.
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  try {
    await LoginUser(email, password);
    window.location.href = "edit-newsletter.html";
  } catch (error) {
    if (error.code === "auth/invalid-credential") {
      passwordError.textContent = "Invalide credential.";
      return;
    }
    if ((error.code = "auth/user-not-found")) {
      emailError.textContent = "User not found this email.";
      return;
    }
    if (error.code === "auth/invalid-email") {
      emailError.textContent = "Invalid email format.";
      return;
    } else {
      emailError.textContent = "Authentication failed. Please try again.";
    }
  }
});
