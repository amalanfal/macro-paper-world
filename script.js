// script.js — adds animation and interactivity

// Fade-in page on load
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Animate hero section
const heroSection = document.querySelector(".hero");
if (heroSection) {
  setTimeout(() => {
    heroSection.classList.add("visible");
  }, 500);
}

// Scroll reveal animation for sections and products
const revealElements = document.querySelectorAll(".reveal, .product");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run once on load

// Simple contact form message
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Thank you for contacting Macro Paper World! We'll respond shortly.");
    form.reset();
  });
}
