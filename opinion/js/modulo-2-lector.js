(function () {
  const host = document.getElementById("op-lector-notas");
  if (!host) return;

  let entregas = [];
  let idx = 0;

  function emitirNotaActiva(nota) {
    const urlAbsoluta = new URL(nota.archivo, window.location.href).href;
    window.OP_NOTA_ACTIVA = {
      titulo: nota.titulo,
      folio: nota.folio,
      url: urlAbsoluta
    };
    window.dispatchEvent(new CustomEvent("op:nota-cambiada", { detail: window.OP_NOTA_ACTIVA }));
  }

  function cargarNota(i) {
    if (!entregas.length) return;
    idx = Math.max(0, Math.min(i, entregas.length - 1));
    const nota = entregas[idx];

    const options = entregas.map(function (it, pos) {
      const sel = pos === idx ? " selected" : "";
      return '<option value="' + pos + '"' + sel + '>' + esc(it.folio + " · " + it.titulo) + '</option>';
    }).join("");

    host.innerHTML =
      '<div class="op-lector__controles">' +
        '<select id="op-select-nota" class="op-lector__select" aria-label="Seleccionar entrega">' + options + '</select>' +
        '<div class="op-lector__btns">' +
          '<button type="button" id="op-prev" class="op-btn"' + (idx === 0 ? " disabled" : "") + '>← Anterior</button>' +
          '<button type="button" id="op-next" class="op-btn"' + (idx >= entregas.length - 1 ? " disabled" : "") + '>Siguiente →</button>' +
        '</div>' +
      '</div>' +
      '<div id="op-contenido-html"><p>Cargando entrega…</p></div>' +
      '<div class="op-lector__pie">' +
        'Archivo fuente: <a href="' + esc(nota.archivo) + '" target="_blank" rel="noopener noreferrer">' + esc(nota.archivo) + ' ↗</a>' +
      '</div>';

    const selEl = document.getElementById("op-select-nota");
    const prevEl = document.getElementById("op-prev");
    const nextEl = document.getElementById("op-next");
    const contEl = document.getElementById("op-contenido-html");

    if (selEl) selEl.addEventListener("change", function () { cargarNota(parseInt(selEl.value, 10) || 0); });
    if (prevEl) prevEl.addEventListener("click", function () { cargarNota(idx - 1); });
    if (nextEl) nextEl.addEventListener("click", function () { cargarNota(idx + 1); });

    emitirNotaActiva(nota);

    fetch(nota.archivo, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : Promise.reject(new Error("HTTP " + r.status)); })
      .then(function (html) {
        if (contEl) contEl.innerHTML = html;
      })
      .catch(function () {
        if (contEl) {
          contEl.innerHTML =
            '<article class="nota-opinion-pura">' +
              '<p class="nota-opinion-folio">' + esc(nota.folio + " · " + nota.fecha) + '</p>' +
              '<h2>' + esc(nota.titulo) + '</h2>' +
              '<p>' + esc(nota.resumen || "No fue posible incrustar el archivo HTML automáticamente.") + '</p>' +
              '<p><a class="op-btn op-btn--sec" href="' + esc(nota.archivo) + '">Abrir HTML puro directo ↗</a></p>' +
            '</article>';
        }
      });
  }

  fetch("catalogo-opinion.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (data) {
      entregas = Array.isArray(data.entregas) ? data.entregas : [];
      if (!entregas.length) throw new Error("Sin entregas");
      cargarNota(0);
    })
    .catch(function () {
      host.innerHTML =
        '<h2>Al Filo de la Navaja</h2>' +
        '<p>No se pudo cargar <code>catalogo-opinion.json</code>. Verifica que el archivo exista dentro de <code>opinion/</code>.</p>';
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();

