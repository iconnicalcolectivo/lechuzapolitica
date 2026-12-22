(function () {
  const host = document.getElementById("op-bio-azcapaltin");
  if (!host) return;

  fetch("bio-azcapaltin.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (data) {
      const parrafos = (Array.isArray(data.parrafos) ? data.parrafos : [])
        .map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
      const imgBarra = data.imagen_barra || "../assets/img/emblema-iconnical/logo_lugarhormiga.png";
      const imgFallback = data.imagen_respaldo || "../assets/img/emblema-iconnical/logo_lugarhormiga.png";

      host.innerHTML =
        '<div class="op-bio__banner">' +
          '<img src="' + esc(imgBarra) + '" alt="Barra editorial institucional" onerror="this.onerror=null;this.src=\'' + esc(imgFallback) + '\';" />' +
          '<span class="op-bio__banner-label">Barra editorial<br/>institucional</span>' +
        '</div>' +
        '<div class="op-bio__cuerpo">' +
          '<span class="op-bio__kicker">' + esc(data.subtitulo || "Columna biográfica") + '</span>' +
          '<h3 class="op-bio__titulo">' + esc(data.seudonimo || "Azcapaltin Quinto Conejo") + '</h3>' +
          parrafos +
          '<span class="op-bio__sello">' + esc(data.estado || "Actualización continua") + '</span>' +
        '</div>';
    })
    .catch(function () {
      host.innerHTML =
        '<div class="op-bio__cuerpo">' +
          '<h3 class="op-bio__titulo">Azcapaltin Quinto Conejo</h3>' +
          '<p>Columna biográfica en actualización continua.</p>' +
        '</div>';
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();

