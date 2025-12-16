// ==============================
// CONTACT FORM SUBMISSION
// ==============================
function submitContactForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields!");
    return false;
  }

  // Optional: Simple email format check
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email!");
    return false;
  }

  // Save message in LocalStorage (simulated backend)
  const messages = JSON.parse(localStorage.getItem("messages")) || [];
  messages.push({ name, email, message, date: new Date().toLocaleString() });
  localStorage.setItem("messages", JSON.stringify(messages));

  alert(`Thank you, ${name}! Your message has been submitted.`);

  // Reset form
  document.getElementById('contactForm').reset();

  return false; // Prevent page reload
}

// ==============================
// OPTIONAL: SMOOTH SCROLL
// ==============================
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// ==============================
// LOGIN / SIGNUP SIMULATION (OPTIONAL)
// ==============================
function signup() {
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  if (!email || !password) {
    alert("Please fill all signup fields!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! You can now login.");
}

function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    alert("Login successful!");
  } else {
    alert("Invalid credentials!");
  }
}
