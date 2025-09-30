document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let message = document.getElementById("message");
  let success = document.getElementById("success");

  let valid = true;

  // Clear previous error messages
  document.querySelectorAll(".error").forEach(err => err.textContent = "");
  success.textContent = "";

  // Validate Name
  if (name.value.trim() === "") {
    name.nextElementSibling.textContent = "⚠ Name is required!";
    valid = false;
  }

  // Validate Email
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email.value.trim() === "") {
    email.nextElementSibling.textContent = "⚠ Email is required!";
    valid = false;
  } else if (!emailPattern.test(email.value)) {
    email.nextElementSibling.textContent = "⚠ Enter a valid email!";
    valid = false;
  }

  // Validate Message
  if (message.value.trim() === "") {
    message.nextElementSibling.textContent = "⚠ Message cannot be empty!";
    valid = false;
  }

  // Show success if all valid
  if (valid) {
    success.textContent = "✅ Your message has been sent successfully!";
    name.value = "";
    email.value = "";
    message.value = "";
  }
});

// Clear Errors Button
document.getElementById("clearErrors").addEventListener("click", function() {
  document.querySelectorAll(".error").forEach(err => err.textContent = "");
  document.getElementById("success").textContent = "";
});