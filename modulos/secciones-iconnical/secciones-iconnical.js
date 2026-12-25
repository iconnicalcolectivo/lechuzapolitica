(function () {
  const listHost = document.getElementById("ico-notas-lista");
  const tabs = Array.from(document.querySelectorAll(".ico-tab"));
  if (!listHost) return;

  const CATALOGO_URL = "notas-iconnical/catalogo-iconnical.json";
  let notas = [];
  let seccionActiva = "todas";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const filtradas = seccionActiva === "todas"
      ? notas
      : notas.filter(function (n) { return n.seccion === seccionActiva; });

    if (!filtradas.length) {
      listHost.innerHTML = "<p>Aún no hay notas publicadas en esta sección.</p>";
      return;
    }

    listHost.innerHTML = filtradas.map(function (n) {
      return (
        '<article class="ico-card">' +
          '<div>' +
            '<div class="ico-card__meta">' + esc(n.etiqueta_seccion || n.seccion) + (n.fecha ? " · " + esc(n.fecha) : "") + '</div>' +
            '<h3>' + esc(n.titulo) + '</h3>' +
            '<p>' + esc(n.resumen) + '</p>' +
          '</div>' +
          '<a href="' + esc(n.archivo) + '">Leer nota →</a>' +
        '</article>'
      );
    }).join("");
  }

  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabs.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      seccionActiva = btn.getAttribute("data-seccion") || "todas";
      render();
    });
  });

  fetch(CATALOGO_URL + "?v=" + Date.now(), { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      notas = Array.isArray(data.notas) ? data.notas : [];
      render();
    })
    .catch(function () {
      listHost.innerHTML = "<p>Sube <code>notas-iconnical/catalogo-iconnical.json</code> para activar las secciones.</p>";
    });
})();
