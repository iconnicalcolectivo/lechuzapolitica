(function () {
  const host = document.getElementById("modulo-portada-iconnical");
  if (!host) return;

  const CATALOGO_URL = "notas-iconnical/catalogo-iconnical.json";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, "&quot;");
  }

  function renderPrimeraPlana(data) {
    const notas = Array.isArray(data && data.notas) ? data.notas : [];
    if (!notas.length) return false;

    const ordenadas = notas.slice().sort(function (a, b) {
      return String(a.fecha || "").localeCompare(String(b.fecha || ""));
    });
    const ultima = ordenadas[ordenadas.length - 1];
    const portada = ultima.imagen_bn || ultima.portada || "";

    host.innerHTML =
      '<article class="zona-captura primera-plana-iconnical">' +
        '<div class="primera-plana-iconnical__meta">' +
          "<span>" + esc((data.colectivo || "Colectivo Iconnical") + " · Primera plana") + "</span>" +
          "<span>" + esc((ultima.id || "").toUpperCase() + (ultima.fecha ? " · " + ultima.fecha : "")) + "</span>" +
        "</div>" +
        '<p class="primera-plana-iconnical__seccion">' + esc(ultima.etiqueta_seccion || ultima.seccion || "Iconnical") + "</p>" +
        '<h2 class="primera-plana-iconnical__titulo">' + esc(ultima.titulo || "Sin título") + "</h2>" +
        '<p class="primera-plana-iconnical__bajada">' + esc(ultima.resumen || "") + "</p>" +
        (portada
          ? '<figure class="primera-plana-iconnical__media"><img src="' + esc(portada) + '" alt="' + esc(ultima.titulo || "Portada") + '" loading="eager"></figure>'
          : "") +
        '<div class="primera-plana-iconnical__pie">' +
          '<a class="primera-plana-iconnical__cta" href="' + esc(ultima.archivo || "#") + '">Leer primera plana completa →</a>' +
          '<span class="primera-plana-iconnical__licencia">' + esc(data.licencia || "CC BY-NC-SA 4.0") + "</span>" +
        "</div>" +
      "</article>";
    return true;
  }

  fetch(CATALOGO_URL + "?v=" + Date.now(), { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status + " en " + CATALOGO_URL);
      return r.json();
    })
    .then(function (data) {
      if (!renderPrimeraPlana(data)) {
        host.innerHTML = '<div class="zona-captura"><p>Sin notas publicadas en Iconnical.</p></div>';
      }
    })
    .catch(function (err) {
      host.innerHTML =
        '<div class="zona-captura"><p>No se pudo cargar la primera plana (' +
        esc(err && err.message ? err.message : "error de lectura") +
        ").</p></div>";
    });
})();
