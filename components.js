document.addEventListener("DOMContentLoaded", async () => {

  const load = async (selector, file) => {
    const container = document.querySelector(selector);
    if (!container) return;

    const res = await fetch(file);
    container.innerHTML = await res.text();
  };

  await load("#site-header", "header.html");
  await load("#site-footer", "footer.html");

  // avisa que los componentes ya cargaron
  document.dispatchEvent(new Event("components:loaded"));

});


 // 🔔 AVISA que ya existen header y footer
document.dispatchEvent(new Event("componentsLoaded"));
document.dispatchEvent(new Event("components:loaded"));

