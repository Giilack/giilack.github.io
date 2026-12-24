// Modo claro y oscuro. Recuerda la elección de cada visitante.
(function () {
  var raiz = document.documentElement;
  try { if (localStorage.getItem("tema") === "oscuro") raiz.dataset.tema = "oscuro"; } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () {
    var boton = document.querySelector(".tema");
    function pintar() {
      var oscuro = raiz.dataset.tema === "oscuro";
      boton.textContent = oscuro ? "Modo claro" : "Modo oscuro";
      document.querySelector('meta[name="theme-color"]').content = oscuro ? "#101718" : "#d9f3ee";
    }
    boton.hidden = false;
    pintar();
    boton.addEventListener("click", function () {
      if (raiz.dataset.tema === "oscuro") delete raiz.dataset.tema; else raiz.dataset.tema = "oscuro";
      try { localStorage.setItem("tema", raiz.dataset.tema || "claro"); } catch (e) {}
      pintar();
    });
  });
})();
