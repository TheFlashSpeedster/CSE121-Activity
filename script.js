// -----------------------------------------
// SMALL HELPER: Set the current year in footer
// -----------------------------------------
document.getElementById("year").textContent = new Date().getFullYear();

// -----------------------------------------
// INTERACTIVE FEATURE:
// Button displays a welcome message
// -----------------------------------------
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function () {
  welcomeMessage.textContent = "Welcome to our school!";
});

// -----------------------------------------
// CONTACT FORM VALIDATION
// Requirements:
// - Check empty fields
// - Check valid email
// - Show alert on success
// -----------------------------------------
const contactForm = document.getElementById("contactForm");
const errorBox = document.getElementById("errorBox");

// Simple email validation using a basic pattern
function isValidEmail(email) {
  // This is a beginner-friendly email check (not perfect, but good for projects)
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

contactForm.addEventListener("submit", function (event) {
  // Prevent the form from actually submitting/reloading the page
  event.preventDefault();

  // Get input values (trim removes extra spaces)
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Collect validation errors in an array
  const errors = [];

  if (name === "") errors.push("Please enter your name.");
  if (email === "") errors.push("Please enter your email.");
  if (email !== "" && !isValidEmail(email)) errors.push("Please enter a valid email address.");
  if (message === "") errors.push("Please enter a message.");

  // If there are errors, show them and stop
  if (errors.length > 0) {
    errorBox.style.display = "block";
    errorBox.innerHTML = "<strong>Fix the following:</strong><br>" + errors.join("<br>");
    return;
  }

  // If no errors, hide the error box (if it was shown)
  errorBox.style.display = "none";
  errorBox.textContent = "";

  // Success message (per requirement)
  alert("Thank you! Your message has been sent successfully.");

  // Clear the form fields after successful submission
  contactForm.reset();
});