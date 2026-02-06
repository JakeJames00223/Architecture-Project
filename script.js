// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  // For simplicity in this demo, we just toggle a basic display or class
  // In a real scenario, you'd add the same class logic as the previous project
  alert(
    "Mobile menu clicked! (Connect this to CSS .active class like previous project)",
  );
});

// Number Counter Animation
const counters = document.querySelectorAll(".counter");
const speed = 200; // The lower the slower

const animateCounters = () => {
  counters.forEach((counter) => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;

      // Lower inc to slow and higher to slow
      const inc = target / speed;

      if (count < target) {
        // Add inc to count and output in counter
        counter.innerText = Math.ceil(count + inc);
        // Call function every ms
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
};

// Trigger animation when the section is scrolled into view
let ranOnce = false;
window.addEventListener("scroll", () => {
  const statsSection = document.querySelector(".stats");
  const position = statsSection.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.3;

  if (position < screenPosition && !ranOnce) {
    animateCounters();
    ranOnce = true;
  }
});
