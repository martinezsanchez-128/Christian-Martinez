// blog-page.js (solo reveal)
(() => {
  function initReveal() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((el) => io.observe(el));
  }

  function init() {
    initReveal();
  }

  document.addEventListener("DOMContentLoaded", init);
  document.addEventListener("componentsLoaded", init);
  document.addEventListener("components:loaded", init);
})();
