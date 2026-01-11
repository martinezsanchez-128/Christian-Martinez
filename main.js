document.addEventListener("DOMContentLoaded", () => {

  // Botón Scroll to Top
  const scrollBtn = document.getElementById("scrollToTop");

  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      scrollBtn.style.display = window.scrollY > 100 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Reveal on scroll
  function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;

    // Aparece un poco antes de entrar
    const showPoint = 150;

    // Para ocultar, usa un umbral distinto (histeresis)
    const hidePoint = 400;

    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      const elementTop = rect.top;

      const shouldShow = elementTop < windowHeight - showPoint;

      if (shouldShow) {
        el.classList.add("active");
        el.dataset.revealed = "true";
      } else {
        const alreadyRevealed = el.dataset.revealed === "true";
        const shouldHide = elementTop > windowHeight - hidePoint;

        if (alreadyRevealed && shouldHide) {
          el.classList.remove("active");
        }
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);

});
