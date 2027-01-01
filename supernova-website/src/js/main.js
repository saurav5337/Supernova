"use strict";

const menu = document.getElementById("menu");
const links = document.getElementById("links");
function closeMenu() {
  links.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
}
menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
links.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const fruit = document.getElementById("fruit");
const status = document.getElementById("formStatus");
document.querySelectorAll("[data-fruit]").forEach(button => {
  button.addEventListener("click", () => {
    fruit.value = button.dataset.fruit;
    document.getElementById("contact").scrollIntoView({block: "start"});
    fruit.focus({preventScroll: true});
  });
});

// FormSubmit requires a page served over HTTP(S), not a file opened directly.
// On a hosted page, native POST sends the inquiry to the configured recipient;
// FormSubmit handles validation, CAPTCHA, confirmation and its thank-you screen.
if (location.protocol === "http:" || location.protocol === "https:") {
  document.getElementById("formUrl").value = location.origin + location.pathname;
}
form.addEventListener("submit", event => {
  if (location.protocol === "file:") {
    event.preventDefault();
    status.hidden = false;
    status.textContent = "To send an inquiry, open this website through Live Server or publish it online. You can also email xyz@gmail.com directly.";
  }
});
