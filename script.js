"use strict";

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const form = document.querySelector("#consultation-form");

document.querySelector("[data-year]").textContent = new Date().getFullYear();

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  navigation.classList.toggle("open", !isOpen);
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  document.body.classList.toggle("menu-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelectorAll("[data-interest]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#interest").value = link.dataset.interest;
  });
});

document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!saved));
    button.classList.toggle("saved", !saved);
    button.textContent = saved ? "♡" : "♥";
  });
});

document.querySelectorAll("[data-property]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#interest").value = "Buying";
    document.querySelector("#message").value = `I would like more information about the ${link.dataset.property} demo listing.`;
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const willOpen = button.getAttribute("aria-expanded") !== "true";
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("open");
      const itemButton = item.querySelector("button");
      const answer = item.querySelector(".faq-answer");
      itemButton.setAttribute("aria-expanded", "false");
      itemButton.querySelector("i").textContent = "＋";
      answer.hidden = true;
    });

    if (willOpen) {
      const item = button.closest(".faq-item");
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("i").textContent = "−";
      item.querySelector(".faq-answer").hidden = false;
    }
  });
});

const validations = {
  "full-name": (input) => input.value.trim().length >= 2 ? "" : "Please enter your full name.",
  email: (input) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) ? "" : "Enter a valid email address.",
  phone: (input) => input.value.replace(/\D/g, "").length >= 10 ? "" : "Enter a phone number with at least 10 digits.",
  interest: (input) => input.value ? "" : "Choose buying, selling or investing.",
  consent: (input) => input.checked ? "" : "Please confirm you understand this is a demo."
};

function validateField(input) {
  const validator = validations[input.id];
  if (!validator) return true;
  const message = validator(input);
  const error = document.querySelector(`#${input.id === "full-name" ? "name" : input.id}-error`);
  input.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
  return !message;
}

Object.keys(validations).forEach((id) => {
  const input = document.querySelector(`#${id}`);
  input.addEventListener(input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "blur", () => validateField(input));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = Object.keys(validations).map((id) => document.querySelector(`#${id}`));
  const isValid = fields.map(validateField).every(Boolean);
  const status = form.querySelector(".form-status");
  const submit = form.querySelector("button[type='submit']");

  status.className = "form-status";
  status.textContent = "";

  if (!isValid) {
    fields.find((input) => input.getAttribute("aria-invalid") === "true")?.focus();
    return;
  }

  submit.disabled = true;
  submit.querySelector(".button-label").textContent = "Preparing your request…";
  form.setAttribute("aria-busy", "true");

  try {
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    status.classList.add("success");
    status.textContent = "Thanks — your demo request is complete. In a real experience, the next step would be a personal follow-up. No information was sent or saved.";
    form.reset();
    fields.forEach((input) => input.removeAttribute("aria-invalid"));
  } catch {
    status.classList.add("failure");
    status.textContent = "The demo could not be completed. Please try again.";
  } finally {
    submit.disabled = false;
    submit.querySelector(".button-label").textContent = "Request a Free Consultation";
    form.removeAttribute("aria-busy");
  }
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
  revealItems.forEach((item) => observer.observe(item));
}
