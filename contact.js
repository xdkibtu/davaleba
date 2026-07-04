const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const successMessage = document.getElementById("successMessage");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

window.addEventListener("DOMContentLoaded", function () {
  const savedName = localStorage.getItem("contactName");
  if (savedName) {
    nameInput.value = savedName;
  }
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  if (nameInput.value.trim() === "") {
    nameError.style.display = "block";
    isValid = false;
  } else {
    nameError.style.display = "none";
  }

  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  if (!isValid) {
    successMessage.style.display = "none";
    return;
  }

  localStorage.setItem("contactName", nameInput.value.trim());
  successMessage.style.display = "block";
  contactForm.reset();
  nameInput.value = localStorage.getItem("contactName");
});
