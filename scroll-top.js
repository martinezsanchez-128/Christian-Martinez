(() => {
  const SHOW_AFTER = 300; // px para mostrar el botón

  const init = () => {
    const btn = document.getElementById("scrollToTop");
    if (!btn) return false;

    const toggle = () => {
      if (window.scrollY > SHOW_AFTER) btn.classList.add("is-visible");
      else btn.classList.remove("is-visible");
    };

    // Estado inicial + listeners
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" }); // "de golpe"
    });

    return true;
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (init()) return;

    // Si algo se inyecta después, reintenta un poco
    let tries = 0;
    const t = setInterval(() => {
      tries++;
      if (init() || tries > 40) clearInterval(t); // ~4s
    }, 100);
  });
})();
