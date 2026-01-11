// typewriter.js
(() => {
  function setupOne(el) {
    const target = el.querySelector(".type-text");
    if (!target) return;

    const SPEED = 85;
    const PAUSE = 1400;

    let i = 0;
    let deleting = false;

    // Guarda el texto “base” para que lang.js lo pueda cambiar sin pelearse
    function getText() {
      // El texto traducido lo pone lang.js en el elemento con data-i18n
      // Usamos un atributo interno para no perderlo
      return (el.getAttribute("data-typed-text") || "").trim();
    }

    function tick() {
      const text = getText();
      if (!text) {
        // si aún no hay texto (carga/inyección), reintenta
        return setTimeout(tick, 120);
      }

      if (!deleting) {
        target.textContent = text.slice(0, i++);
        if (i > text.length) {
          deleting = true;
          return setTimeout(tick, PAUSE);
        }
        return setTimeout(tick, SPEED);
      } else {
        target.textContent = text.slice(0, --i);
        if (i <= 0) {
          deleting = false;
          return setTimeout(tick, 450);
        }
        return setTimeout(tick, SPEED / 1.8);
      }
    }

    // inicia limpio
    target.textContent = "";
    tick();
  }

  function setupAll() {
    document.querySelectorAll(".type-loop").forEach(setupOne);
  }

  // Permite que lang.js nos avise cuando cambie idioma
  function handleLanguageChanged() {
    // cada vez que cambia idioma, reiniciamos el texto visible
    document.querySelectorAll(".type-loop").forEach(el => {
      const target = el.querySelector(".type-text");
      if (!target) return;
      target.textContent = "";
    });
  }

  document.addEventListener("DOMContentLoaded", setupAll);
  document.addEventListener("componentsLoaded", setupAll);
  document.addEventListener("components:loaded", setupAll);

  // evento que dispararemos desde lang.js
  document.addEventListener("languageChanged", handleLanguageChanged);
})();
