const tierRadios = document.querySelectorAll('input[name="tier"]');
const annualCostMessage = document.getElementById("annual-cost-message");

function updateAnnualCost(radio) {
  const monthly = Number(radio.dataset.monthlyPrice);
  const annual = monthly * 12;
  const tierName = radio.value.charAt(0).toUpperCase() + radio.value.slice(1);

  if (annual === 0) {
    annualCostMessage.textContent = `${tierName}: free ($0 per year)`;
  } else {
    annualCostMessage.textContent = `${tierName}: $${annual} per year ($${monthly}/month)`;
  }
}

tierRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    updateAnnualCost(radio);
  });
});

const checkedTier = document.querySelector('input[name="tier"]:checked');
if (checkedTier) {
  updateAnnualCost(checkedTier);
}

const passwordInput = document.getElementById("password");

const showPasswordCheckbox = document.createElement("input");
showPasswordCheckbox.type = "checkbox";
showPasswordCheckbox.id = "show-password-checkbox";

const showPasswordLabel = document.createElement("label");
showPasswordLabel.htmlFor = "show-password-checkbox";
showPasswordLabel.textContent = "Show password";

passwordInput.insertAdjacentElement("afterend", showPasswordLabel);
passwordInput.insertAdjacentElement("afterend", showPasswordCheckbox);

showPasswordCheckbox.addEventListener("change", function () {
  if (showPasswordCheckbox.checked) {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});

const commentsBox = document.getElementById("comments");

const charCounter = document.createElement("p");
charCounter.id = "char-counter";
commentsBox.insertAdjacentElement("afterend", charCounter);

function updateCharCounter() {
  const count = commentsBox.value.length;
  charCounter.textContent = `${count} ${count === 1 ? "character" : "characters"}`;
}

commentsBox.addEventListener("input", updateCharCounter);
updateCharCounter();

const form = document.getElementById("registration-form");
const errorContainer = document.getElementById("error-container");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const username = document.getElementById("username");
const password = document.getElementById("password");
const terms = document.getElementById("terms");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(field, message, errors) {
  field.setCustomValidity(message);
  errors.push(message);
}

function handleFormSubmit(event) {
  const errors = [];

  [fullName, email, username, password, terms].forEach(function (field) {
    field.setCustomValidity("");
  });

  if (fullName.value.trim().length < 2) {
    setFieldError(
      fullName,
      "Full legal name must contain at least 2 characters.",
      errors,
    );
  }

  if (!emailPattern.test(email.value.trim())) {
    setFieldError(
      email,
      "Enter a valid email address, such as user@domain.com.",
      errors,
    );
  }

  const usernameLength = username.value.trim().length;
  if (usernameLength < 4 || usernameLength > 20) {
    setFieldError(
      username,
      "Username must contain between 4 and 20 characters.",
      errors,
    );
  }

  if (password.value.length < 8) {
    setFieldError(
      password,
      "Password must contain at least 8 characters.",
      errors,
    );
  }

  if (!terms.checked) {
    setFieldError(terms, "You must agree to the terms and conditions.", errors);
  }

  if (errors.length > 0) {
    event.preventDefault();

    const errorList = document.createElement("ul");
    errors.forEach(function (message) {
      const listItem = document.createElement("li");
      listItem.textContent = message;
      errorList.appendChild(listItem);
    });

    errorContainer.replaceChildren(errorList);
    errorContainer.hidden = false;

    errorContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    errorContainer.replaceChildren();
    errorContainer.hidden = true;
  }
}

form.addEventListener("submit", handleFormSubmit);
