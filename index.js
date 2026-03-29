/*
  Index page logic:
  - Validate required inputs
  - Save user details
  - Start a fresh quiz session
*/

import { STORAGE_KEYS, save, clearAllQuizData, load } from "./storage.js";

const form = document.getElementById("userForm");
const errorBox = document.getElementById("formError");
const clearBtn = document.getElementById("clearBtn");

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const workInput = document.getElementById("work");

function showError(message) {
  errorBox.textContent = message;
  errorBox.setAttribute("aria-hidden", "false");
}

function hideError() {
  errorBox.textContent = "";
  errorBox.setAttribute("aria-hidden", "true");
}

function normalizeName(value) {
  return value.trim().replace(/\s+/g, " ");
}

function validate({ name, age }) {
  if (!name) return "Please enter your name.";
  if (name.length < 2) return "Name should be at least 2 characters.";
  if (!Number.isFinite(age)) return "Please enter a valid age.";
  if (age < 1) return "Age must be at least 1.";
  if (age > 120) return "Please enter a realistic age (≤ 120).";
  return null;
}

// Convenience: prefill if user returns to start page.
const existing = load(STORAGE_KEYS.user, null);
if (existing?.name) nameInput.value = existing.name;
if (existing?.age) ageInput.value = String(existing.age);
if (existing?.work) workInput.value = existing.work;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  hideError();

  const name = normalizeName(nameInput.value);
  const age = Number(ageInput.value);
  const work = workInput.value.trim();

  const validationError = validate({ name, age });
  if (validationError) {
    showError(validationError);
    (validationError.toLowerCase().includes("age") ? ageInput : nameInput).focus();
    return;
  }

  // Start a new session each time user begins the quiz.
  clearAllQuizData();
  save(STORAGE_KEYS.user, { name, age, work });

  window.location.href = "./quiz.html";
});

clearBtn.addEventListener("click", () => {
  clearAllQuizData();
  nameInput.value = "";
  ageInput.value = "";
  workInput.value = "";
  hideError();
  nameInput.focus();
});

