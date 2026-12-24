// Vitrina de demos: cada rubro muestra su sistema en la ventana.
(function () {
  var rubros = document.querySelector(".rubros");
  if (!rubros) return;
  var botones = [].slice.call(rubros.children);
  var demos = [].slice.call(document.querySelectorAll(".pantallas a"));
  var todas = document.querySelector(".vitrina-pie a");
  var suave = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  botones.forEach(function (boton, n) {
    boton.addEventListener("click", function () {
      botones.forEach(function (b, i) { b.setAttribute("aria-pressed", i === n); });
      demos.forEach(function (d, i) { d.classList.toggle("activa", i === n); });
      todas.href = "plantillas.html#" + boton.dataset.rubro; // abre la lista en ese rubro
      rubros.scrollTo({ left: boton.offsetLeft - rubros.offsetLeft - (rubros.clientWidth - boton.offsetWidth) / 2, behavior: suave });
    });
  });
  rubros.hidden = false;
})();
