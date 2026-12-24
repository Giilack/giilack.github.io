// La foto se desplaza un poco con el cursor para dar profundidad.
(function () {
  if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  var foto = document.querySelector(".avatar img");
  if (!foto) return;
  addEventListener("pointermove", function (e) {
    var d = e.clientX / innerWidth * 2 - 1;
    foto.style.transform = "translateX(" + (d * 1.4).toFixed(2) + "%) scale(1.03)";
  }, { passive: true });
})();
