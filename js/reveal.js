// Scroll-reveal for project cards — plain IntersectionObserver, no coordinate
// math, degrades to "just show everything" if unsupported or reduced-motion.
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project-card");
  if (!cards.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("in-view"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const delay = Array.from(cards).indexOf(card) % 4 * 80;
          setTimeout(() => card.classList.add("in-view"), delay);
          io.unobserve(card);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  cards.forEach((c) => io.observe(c));
});
