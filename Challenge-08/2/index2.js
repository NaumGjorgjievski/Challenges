let password = prompt("Enter your password:");

document.getElementById("password").textContent =
  "Password entered: " + password;

let message = document.getElementById("message");

if (password.length < 8) {
  message.textContent = "Password must be at least 8 characters long.";
  message.style.color = "red";
} else if (!/\d/.test(password)) {
  message.textContent = "Password must contain at least one number.";
  message.style.color = "red";
} else if (!/[A-Z]/.test(password)) {
  message.textContent = "Password must contain at least one uppercase letter.";
  message.style.color = "red";
} else {
  message.textContent = "Your password is valid!";
  message.style.color = "green";
}
