(function () {
  const host = document.getElementById("modulo-portada-iconnical");
  if (!host) return;

  fetch("modulos/portada-iconnical/portada.json")
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (data) {
      const sec = Array.isArray(data.notas_secundarias) ? data.notas_secundarias : [];
      const itemsHtml = sec.map(function (n) {
        return (
          '<article class="nota-secundaria">' +
          '<span class="nota-eje">' + esc(n.folio) + " · " + esc(n.eje) + "</span>" +
          '<h3>' + esc(n.titulo) + "</h3>" +
          '<p>' + esc(n.resumen) + "</p>" +
          "</article>"
        );
      }).join("");

      host.innerHTML =
        '<div class="zona-captura">' +
          '<div class="captura-cabecera">' +
            '<span class="captura-marca">' +
              '<img class="logo-full" src="assets/img/emblema-iconnical/full-owl-logo.png" alt="" width="28" height="28" />' +
              'LECHUZA POLÍTICA · PRIMERA PLANA' +
            '</span>' +
            '<span class="captura-folio">FOLIO: ' + esc(data.folio) + " · " + esc(data.actualizado) + '</span>' +
          '</div>' +
          '<div class="captura-cuerpo">' +
            '<span class="captura-linea">' + esc(data.linea) + '</span>' +
            '<h1 class="captura-titulo">' + esc(data.titulo) + '</h1>' +
            '<p class="captura-resumen">' + esc(data.resumen) + '</p>' +
          '</div>' +
          '<div class="captura-pie">' +
            '<span><span class="tag-estado tag-verificado">' + esc(data.estado) + '</span></span>' +
            '<span><span class="tag-estado tag-pendiente">' + esc(data.aviso) + '</span></span>' +
          '</div>' +
        '</div>' +
        '<div class="notas-secundarias-grid">' + itemsHtml + '</div>';
    })
    .catch(function () {
      host.innerHTML = '<div class="zona-captura"><p>Primera plana en preparación.</p></div>';
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();
