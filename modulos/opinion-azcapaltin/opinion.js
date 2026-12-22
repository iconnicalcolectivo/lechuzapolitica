(function () {
  const host = document.getElementById("modulo-opinion-azcapaltin");
  if (!host) return;

  fetch("modulos/opinion-azcapaltin/opinion.json")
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

      host.innerHTML =
        '<div class="opinion-header">' +
          '<div class="opinion-marca-fila">' +
            '<img class="logo-lugar-hormigas" src="assets/img/emblema-iconnical/logo_lugarhormiga.png" alt="Lugar de Hormigas" width="48" height="48" />' +
            '<div>' +
              '<span class="opinion-kicker">Opinión · Cortafuegos Cívico</span>' +
              '<h2>' + esc(data.firma) + '</h2>' +
            '</div>' +
          '</div>' +
          '<p class="opinion-sub">' + esc(data.cargo) + '</p>' +
        '</div>' +
        cards;
    })
    .catch(function () {
      host.innerHTML = '<h2>Azcapaltin Quinto Consejo</h2><p>Columna en actualización.</p>';
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();
