// Carrusel de habilidades: gira solo y sin fin.
// Se detiene con el botón de pausa, al pasar el mouse, con el foco del teclado o fuera de la pantalla.
(function () {
  var CADA = 4000; // milisegundos que se muestra cada categoría
  var pista = document.querySelector(".carrusel");
  if (!pista) return;
  var grupos = [].slice.call(pista.children), total = grupos.length;
  var barra = document.querySelector(".categorias"), controles = document.querySelector(".flechas");
  var botones = [].slice.call(barra.children);
  var antes = controles.children[0], pausa = controles.children[1], despues = controles.children[2];
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var actual = 0, encima = false, visible = false, inicio = null, arrastro = false;

  function ir(n) {
    actual = (n + total) % total;
    grupos.forEach(function (g, i) {
      var d = (i - actual + total) % total;
      if (d > total / 2) d -= total;
      g.style.setProperty("--d", d);
      g.style.setProperty("--a", Math.abs(d));
      g.classList.toggle("centro", d === 0);
      g.classList.toggle("lejos", Math.abs(d) > 1);
      g.inert = d !== 0;
    });
    botones.forEach(function (b, i) { b.setAttribute("aria-pressed", i === actual); });
    var b = botones[actual];
    barra.scrollTo({ left: b.offsetLeft - barra.offsetLeft - (barra.clientWidth - b.offsetWidth) / 2, behavior: quieto ? "auto" : "smooth" });
  }

  var reloj;
  function programar() {
    clearInterval(reloj);
    reloj = setInterval(function () {
      if (!quieto && !encima && visible && !document.hidden) ir(actual + 1);
    }, CADA);
  }
  function mover(n) { ir(n); programar(); }
  function pintarPausa() {
    pausa.classList.toggle("detenido", quieto);
    pausa.setAttribute("aria-label", quieto ? "Reanudar el carrusel" : "Pausar el carrusel");
  }

  antes.addEventListener("click", function () { mover(actual - 1); });
  despues.addEventListener("click", function () { mover(actual + 1); });
  pausa.addEventListener("click", function () { quieto = !quieto; pintarPausa(); programar(); });
  botones.forEach(function (b, i) { b.addEventListener("click", function () { mover(i); }); });

  pista.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") encima = true; });
  pista.addEventListener("pointerleave", function () { encima = false; });
  pista.addEventListener("focus", function () { if (pista.matches(":focus-visible")) encima = true; });
  pista.addEventListener("blur", function () { encima = false; });
  pista.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") mover(actual - 1);
    if (e.key === "ArrowRight") mover(actual + 1);
  });

  // Deslizar con el dedo o arrastrar, y clic en las tarjetas de los lados
  pista.addEventListener("pointerdown", function (e) { inicio = e.clientX; arrastro = false; });
  addEventListener("pointerup", function (e) {
    if (inicio === null) return;
    var dx = e.clientX - inicio;
    inicio = null;
    if (Math.abs(dx) > 40) { arrastro = true; mover(actual + (dx < 0 ? 1 : -1)); }
  });
  addEventListener("pointercancel", function () { inicio = null; });
  pista.addEventListener("click", function (e) {
    if (arrastro) return;
    var r = grupos[actual].getBoundingClientRect();
    if (e.clientX < r.left) mover(actual - 1);
    if (e.clientX > r.right) mover(actual + 1);
  });

  new IntersectionObserver(function (v) { visible = v[0].isIntersecting; }, { threshold: .3 }).observe(pista);
  barra.hidden = controles.hidden = false;
  pista.classList.add("gira");
  pintarPausa();
  ir(0);
  programar();
})();
