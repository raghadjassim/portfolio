// Mobile nav toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  // Case-study scroll-spy
  const tocLinks = document.querySelectorAll(".cs-toc a");
  if (tocLinks.length) {
    const sections = Array.from(tocLinks).map((a) =>
      document.querySelector(a.getAttribute("href"))
    );
    const setActive = () => {
      let idx = 0;
      const y = window.scrollY + 140;
      sections.forEach((sec, i) => {
        if (sec && sec.offsetTop <= y) idx = i;
      });
      tocLinks.forEach((a, i) => a.classList.toggle("active", i === idx));
    };
    document.addEventListener("scroll", setActive, { passive: true });
    setActive();
  }

  // Contact form (mailto fallback — no backend configured)
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:raghadjassim7@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
