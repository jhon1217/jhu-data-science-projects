(() => {
  const tema = document.querySelector("[data-theme-toggle]");
  const nombrar = () => tema.setAttribute("aria-label", document.documentElement.dataset.theme === "light" ? "Usar tema oscuro" : "Usar tema claro");
  nombrar();
  tema.addEventListener("click", nombrar);

  const filtros = [...document.querySelectorAll("[data-filter]")];
  filtros.forEach((f) => f.addEventListener("click", () => filtros.forEach((x) => x.setAttribute("aria-pressed", String(x === f)))));

  const tip = document.getElementById("tip");
  const plot = document.querySelector(".plot");
  const limpiar = () => { tip.hidden = true; plot.querySelector(".on")?.classList.remove("on"); };
  const mostrar = (e) => {
    let cerca = null, min = 400;
    plot.querySelectorAll(".pt").forEach((p) => {
      const r = p.getBoundingClientRect();
      const d = (r.left + r.width / 2 - e.clientX) ** 2 + (r.top + r.height / 2 - e.clientY) ** 2;
      if (d < min) { min = d; cerca = p; }
    });
    limpiar();
    if (!cerca) return;
    cerca.classList.add("on");
    tip.textContent = cerca.dataset.t;
    tip.hidden = false;
    const ancho = document.documentElement.clientWidth;
    tip.style.left = `${Math.min(Math.max(8, e.clientX - tip.offsetWidth / 2), ancho - tip.offsetWidth - 8)}px`;
    tip.style.top = `${e.clientY - tip.offsetHeight - 14}px`;
  };
  plot.addEventListener("pointermove", mostrar);
  plot.addEventListener("pointerdown", mostrar);
  plot.addEventListener("pointerleave", limpiar);
  addEventListener("scroll", limpiar, { passive: true });
})();
