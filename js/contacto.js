// Botón para copiar el correo.
(function () {
  var boton = document.querySelector(".copiar"), aviso = document.querySelector(".aviso");
  if (!boton || !navigator.clipboard) return;
  boton.hidden = false;
  boton.addEventListener("click", function () {
    navigator.clipboard.writeText(document.querySelector(".correo").textContent).then(function () {
      aviso.textContent = "Correo copiado";
    }, function () {
      aviso.textContent = "No se pudo copiar. Selecciónalo y cópialo a mano.";
    });
    setTimeout(function () { aviso.textContent = ""; }, 4000);
  });
})();
