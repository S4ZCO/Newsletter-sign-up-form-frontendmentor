const signUpcomponent = document.querySelector(".sign-up-component");
const form = document.getElementById("sign-up__form");
const mailInput = document.getElementById("email__input");
const error = document.getElementById("email__error-message");
const success = document.querySelector(".sign-up__success");
const dismissButton = document.querySelector(".sign-up__success-button");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const validForm = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const mailContent = mailInput.value.trim();

  if (!validForm.test(mailContent)) {
    error.textContent = "Valid email required";

    mailInput.classList.add("email__input--error");
  } else {
    error.textContent = "";

    signUpcomponent.classList.add("hidden");

    success.classList.remove("hidden");

    mailInput.classList.remove("email__input--error");
  }
  mailInput.value = "";
});

dismissButton.addEventListener("click", () => {
  signUpcomponent.classList.remove("hidden");

  success.classList.add("hidden");
});
