const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const dynamicTarget = document.querySelector("[data-dynamic-text]");
const phrases = [
  "power-constrained devices.",
  "XR, phone, edge, and cloud.",
  "CPU, GPU, and NPU paths.",
  "latency, power, and throughput.",
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

const typeDynamicText = () => {
  if (!dynamicTarget) return;

  const phrase = phrases[phraseIndex];
  dynamicTarget.textContent = phrase.slice(0, charIndex);

  if (!deleting && charIndex < phrase.length) {
    charIndex += 1;
    window.setTimeout(typeDynamicText, 58);
    return;
  }

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    window.setTimeout(typeDynamicText, 1250);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    window.setTimeout(typeDynamicText, 28);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  window.setTimeout(typeDynamicText, 180);
};

const setActiveLink = () => {
  if (!sections.length) return;

  const current = sections.reduce((active, section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= 140 ? section : active;
  }, sections[0]);

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
};

window.addEventListener("scroll", setActiveLink, { passive: true });
window.addEventListener("load", () => {
  setActiveLink();
  typeDynamicText();
});
