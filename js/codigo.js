// Pestañas Backend y Frontend. Sin JavaScript se ven los dos fragmentos.
(function () {
  var lista = document.querySelector(".pestanas");
  if (!lista) return;
  var botones = [].slice.call(lista.querySelectorAll("button"));
  function elegir(b) {
    botones.forEach(function (x) {
      var activo = x === b;
      x.setAttribute("aria-selected", activo);
      x.tabIndex = activo ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !activo;
    });
  }
  botones.forEach(function (b, i) {
    var panel = document.getElementById(b.getAttribute("aria-controls"));
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", b.id);
    b.addEventListener("click", function () { elegir(b); });
    b.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      var otro = botones[(i + (e.key === "ArrowRight" ? 1 : botones.length - 1)) % botones.length];
      elegir(otro);
      otro.focus();
    });
  });
  lista.hidden = false;
  elegir(botones[0]);
})();
