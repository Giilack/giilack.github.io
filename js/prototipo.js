// Carga el prototipo de Figma dentro de la página solo cuando la persona lo pide.
(function () {
  var caja = document.querySelector(".prototipo"), enlace = caja && caja.querySelector("a");
  if (!enlace) return;
  enlace.addEventListener("click", function (e) {
    // En pantallas chicas o con Ctrl/Cmd, el enlace abre Figma como siempre
    if (e.ctrlKey || e.metaKey || e.shiftKey || innerWidth <= 800) return;
    e.preventDefault();
    var marco = document.createElement("iframe");
    marco.title = "Prototipo interactivo de ContacPlus CRM";
    marco.allow = "fullscreen";
    marco.src = enlace.href.replace("https://www.figma.com/", "https://embed.figma.com/") + "&hide-ui=1&hotspot-hints=1&embed-host=portafolio";
    caja.replaceChildren(marco);
    marco.focus();
  });
})();
