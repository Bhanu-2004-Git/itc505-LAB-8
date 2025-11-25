// Simple sanitization function to reduce XSS risk (escapes HTML special chars)
function sanitizeInput(str) {
  if (typeof str !== "string") return "";
  return str.replace(/[&<>"']/g, function (char) {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const messageBox = document.getElementById("messageBox");
  const welcomeBox = document.getElementById("welcomeBox");
  const lastUpdated = document.getElementById("lastUpdated");

  // 🔹 Show latest update time in footer using document.lastModified
  if (lastUpdated) {
    const modified = new Date(document.lastModified);
    lastUpdated.textContent =
      "Last updated: " + modified.toLocaleString("en-US");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop default submission for this lab demo

    // Clear previous messages
    messageBox.className = "";
    messageBox.textContent = "";
    welcomeBox.textContent = "";

    const errors = [];

    // Grab and trim input values
    const firstNameRaw = document.getElementById("firstName").value.trim();
    const lastNameRaw = document.getElementById("lastName").value.trim();
    const emailRaw = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // 1. Empty fields
    if (!firstNameRaw) errors.push("First name cannot be empty.");
    if (!lastNameRaw) errors.push("Last name cannot be empty.");
    if (!emailRaw) errors.push("Email address cannot be empty.");
    if (!password) errors.push("Password cannot be empty.");
    if (!confirmPassword) errors.push("Confirm password cannot be empty.");

    // 2. Email validity
    if (emailRaw) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailRaw)) {
        errors.push("Please enter a valid email address.");
      }
    }

    // 3. Password length + match
    if (password && password.length < 8) {
      errors.push("Password must be at least 8 characters long.");
    }
    if (password && confirmPassword && password !== confirmPassword) {
      errors.push("Password and Confirm Password must match.");
    }

    // Display errors or success
    if (errors.length > 0) {
      messageBox.classList.add("error");
      const ul = document.createElement("ul");
      errors.forEach((err) => {
        const li = document.createElement("li");
        li.textContent = err; // safe
        ul.appendChild(li);
      });
      messageBox.appendChild(ul);
    } else {
      messageBox.classList.add("success");
      messageBox.textContent =
        "Form submitted successfully (client-side validation passed).";

      // XSS-safe: sanitize + textContent
      const safeFirstName = sanitizeInput(firstNameRaw);
      const safeLastName = sanitizeInput(lastNameRaw);

      welcomeBox.textContent =
        "Welcome, " +
        safeFirstName +
        " " +
        safeLastName +
        "! Your data will be securely processed on the server.";

      // Real app: send data to backend here with fetch()
      // fetch('/register', { method: 'POST', body: new FormData(form) });
    }
  });
});
