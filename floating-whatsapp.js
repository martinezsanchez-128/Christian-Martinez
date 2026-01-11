(() => {
  const btn = document.getElementById("wa-float");
  if (!btn) return;

  // 1) Tu número en formato internacional SIN +, SIN espacios
  // Ejemplo México: 5218112345678 (depende si necesitas el 52/1 según tu configuración)
  const PHONE = "528118637710";

  // 2) Mensaje por defecto
  let message =
    "Hola, vengo desde tu página web. tengo una oferta laboral para ti, cuando estas disponible para brindarte mas informacion?.";

  // 3) Si quieres mensaje distinto por página:
  // <a ... data-wa-message="Hola desde la página de servicios"></a>
  const customMsg = btn.getAttribute("data-wa-message");
  if (customMsg && customMsg.trim()) message = customMsg.trim();

  // 4) Extra útil: incluir la URL actual
  // (si no lo quieres, borra estas 2 líneas)
  message += `\n\nPágina: ${window.location.href}`;

  // 5) Link universal
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  btn.setAttribute("href", url);
  btn.setAttribute("target", "_blank");
})();
