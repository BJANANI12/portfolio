// Email address that receives contact form messages
const CONTACT_EMAIL = "jananib584@gmail.com";

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");
const sections = document.querySelectorAll("main section[id]");
const toTop = document.getElementById("toTop");

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
links.forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    menuBtn.focus();
  }
});

/* ---------- Active navigation link and back-to-top ---------- */
function onScroll() {
  let current = "";
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= 120) current = section.id;
  });
  // The last section may be too short to reach the top of the screen
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";

  links.forEach(link => {
    const active = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  toTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

/* ---------- Scroll reveal ---------- */
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* ---------- Contact form validation ---------- */
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");
const fields = ["name", "email", "subject", "message"].map(id => document.getElementById(id));

function validate(field) {
  const value = field.value.trim();
  let error = "";
  if (!value) error = "Please enter your " + field.name + ".";
  else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Please enter a valid email address.";
  else if (field.name === "message" && value.length < 10) error = "Message must be at least 10 characters.";

  document.getElementById(field.id + "Error").textContent = error;
  field.setAttribute("aria-invalid", Boolean(error));
  return !error;
}

fields.forEach(field => field.addEventListener("input", () => {
  if (field.getAttribute("aria-invalid") === "true") validate(field);
}));

form.addEventListener("submit", event => {
  event.preventDefault();
  statusText.textContent = "";
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const [name, email, subject, message] = fields.map(field => field.value.trim());
  const body = `${message}\n\nFrom: ${name} (${email})`;
  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  statusText.textContent = "Your email app should open now. Press Send there to deliver the message.";
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
