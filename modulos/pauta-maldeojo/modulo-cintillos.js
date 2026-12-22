/**
 * modulo-cintillos.js
 * Carga pauta-maldeojo.json y muestra un cintillo comercial aleatorio
 * respetando el cortafuegos editorial vs. comercial.
 */
(function () {
  const contenedor = document.getElementById("modulo-cintillo-maldeojo");
  if (!contenedor) return;

  const rutaJson = "pauta-y-alianzas/pauta-maldeojo.json";

  fetch(rutaJson)
    .then(function (res) {
      if (!res.ok) throw new Error("No se pudo cargar " + rutaJson);
      return res.json();
    })
    .then(function (data) {
      const lista = (data && Array.isArray(data.cintillos)) ? data.cintillos : [];
      if (lista.length === 0) return;

      const idx = Math.floor(Math.random() * lista.length);
      const item = lista[idx];
      const etiqueta = data.etiqueta_general || "Espacio Patrocinado";

      contenedor.innerHTML =
        '<span class="etiqueta-pauta">' + escapeHtml(etiqueta) + "</span>" +
        '<p class="cintillo-titulo"><strong>' + escapeHtml(item.titulo) + "</strong></p>" +
        '<p class="cintillo-texto">' + escapeHtml(item.descripcion) + " — " +
        '<a href="' + escapeAttr(item.url) + '" rel="sponsored noopener">' +
        escapeHtml(item.cta || "Ver más") + "</a></p>";
    })
    .catch(function () {
      // Fallback limpio si no hay conexión o aún no se sube el JSON
      contenedor.innerHTML =
        '<span class="etiqueta-pauta">Espacio Patrocinado · Maldeojo Agencia</span>' +
        '<p class="cintillo-texto">Vitrina comercial y servicios creativos con trazabilidad UTM.</p>';
    });

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
