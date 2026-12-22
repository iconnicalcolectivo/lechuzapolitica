(function () {
  const host = document.getElementById("modulo-opinion-azcapaltin");
  if (!host) return;

  fetch("modulos/opinion-azcapaltin/opinion.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (data) {
      const cols = Array.isArray(data.columnas) ? data.columnas : [];
      const cards = cols.map(function (c) {
        return (
          '<article class="opinion-card">' +
            '<span class="opinion-fecha">' + esc(c.fecha) + '</span>' +
            '<h3>' + esc(c.titulo) + '</h3>' +
            '<p>' + esc(c.extracto) + '</p>' +
          '</article>'
        );
      }).join("");

      const tituloColumna = data.titulo_columna || "Al Filo de la Navaja";
      const autor = data.firma || "Azcapaltin Quinto Conejo";

      host.innerHTML =
        '<div class="opinion-placa">' +
          '<img class="opinion-placa__logo" src="assets/img/emblema-iconnical/logo_lugarhormiga.png" alt="Lugar de Hormigas" width="60" height="60" />' +
          '<div class="opinion-placa__texto">' +
            '<span class="opinion-placa__kicker">Opinión · Cortafuegos Cívico</span>' +
            '<h2 class="opinion-placa__titulo">' + esc(tituloColumna) + '</h2>' +
            '<p class="opinion-placa__autor">' + esc(autor) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="opinion-sub">' + esc(data.cargo || "Columna de opinión y veeduría cívica") + '</p>' +
        cards;
    })
    .catch(function () {
      host.innerHTML = '<h2>Al Filo de la Navaja</h2><p>Columna en actualización.</p>';
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();
