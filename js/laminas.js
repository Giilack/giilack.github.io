// Láminas de proyectos: la barra «Proyectos» marca en cuál estás y lleva a las demás.
(function () {
  var pila = document.querySelector(".laminas");
  if (!pila) return;
  var laminas = [].slice.call(pila.querySelectorAll(".lamina"));
  var rotulo = pila.querySelector(".rotulo"), cuenta = rotulo.querySelector(".cuenta");
  var enlaces = [].slice.call(rotulo.querySelectorAll("nav a"));
  var actual = -1, pendiente = false;

  function apilan() { return getComputedStyle(laminas[0]).position === "sticky"; }
  function lugar(n) {
    // En la pila cada lámina ocupa una pantalla; si no se apilan, basta su posición real
    var base = pila.getBoundingClientRect().top + scrollY;
    return apilan() ? base + n * laminas[0].offsetHeight : laminas[n].getBoundingClientRect().top + scrollY;
  }
  function marcar() {
    pendiente = false;
    var n = 0;
    laminas.forEach(function (l, i) { if (l.getBoundingClientRect().top <= 45) n = i; });
    if (n === actual) return;
    actual = n;
    rotulo.dataset.en = laminas[n].id;
    cuenta.textContent = (n + 1) + " de " + laminas.length;
    enlaces.forEach(function (a, i) { if (i === n) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  addEventListener("scroll", function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); }
  }, { passive: true });
  addEventListener("resize", marcar);

  enlaces.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      scrollTo({ top: lugar(i), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  });
  // Con el teclado, trae de vuelta la lámina que quedó tapada
  pila.addEventListener("focusin", function (e) {
    var l = e.target.closest(".lamina");
    if (l && apilan() && e.target.matches(":focus-visible")) scrollTo({ top: lugar(laminas.indexOf(l)), behavior: "instant" });
  });
  marcar();
})();
