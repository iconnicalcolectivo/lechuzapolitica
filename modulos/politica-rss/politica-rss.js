(function () {
  const host = document.getElementById("modulo-politica-rss");
  if (!host) return;

  const RSS_REMOTO = "https://colectivoazcapaltin.github.io/expediente-sierra-alta/rss.xml";
  const RSS_LOCAL = "rss.xml";

  let itemsData = [];
  let currentIdx = 0;

  function parseRss(xmlText, fuenteEtiqueta) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "application/xml");
    if (doc.querySelector("parsererror")) {
      throw new Error("XML inválido");
    }

    const nodes = Array.from(doc.querySelectorAll("item"));
    if (!nodes.length) {
      throw new Error("RSS sin ítems");
    }

    itemsData = nodes.map(function (it, i) {
      const title = (it.querySelector("title") && it.querySelector("title").textContent) || ("Entrega " + (i + 1));
      const link = ((it.querySelector("link") && it.querySelector("link").textContent) || "https://colectivoazcapaltin.github.io/expediente-sierra-alta/").trim();
      const pubDate = (it.querySelector("pubDate") && it.querySelector("pubDate").textContent) || "";
      const desc = (it.querySelector("description") && it.querySelector("description").textContent) || "";
      return { index: i, title: title, link: link, pubDate: pubDate, desc: desc };
    });

    currentIdx = 0;
    render(fuenteEtiqueta);
  }

  function render(fuenteEtiqueta) {
    const actual = itemsData[currentIdx] || itemsData[0];
    const total = itemsData.length;
    const shareText = encodeURIComponent(actual.title + " — El Expediente Sierra Alta");
    const shareUrl = encodeURIComponent(actual.link);

    const listaHtml = itemsData.slice(0, 8).map(function (it, idx) {
      const activeClass = idx === currentIdx ? " rss-item--activa" : "";
      return (
        '<li class="rss-item' + activeClass + '">' +
          '<button type="button" class="rss-select-btn" data-idx="' + idx + '">' +
            '<span class="rss-idx">#' + String(idx + 1).padStart(2, "0") + '</span> ' +
            '<strong>' + esc(it.title) + '</strong>' +
          '</button>' +
          (it.pubDate ? '<span class="rss-fecha">' + esc(it.pubDate) + '</span>' : '') +
          (it.desc ? '<p class="rss-desc">' + esc(it.desc) + '</p>' : '') +
        '</li>'
      );
    }).join("");

    host.innerHTML =
      '<div class="modulo-cabecera">' +
        '<div class="modulo-marca-grupo">' +
          '<img class="logo-colectivo-exp" src="assets/img/emblema-iconnical/logo_colazc.png" alt="Colectivo Azcapaltin" width="44" height="44" />' +
          '<div>' +
            '<span class="modulo-kicker">Sección de Política · RSS en vivo</span>' +
            '<h2>Expediente Sierra Alta</h2>' +
          '</div>' +
        '</div>' +
        '<span class="modulo-fuente">' + esc(fuenteEtiqueta) + '</span>' +
      '</div>' +

      '<div class="expediente-grid">' +
        '<aside class="ficha-tecnica-exp" aria-label="Ficha técnica del colectivo">' +
          '<h3>Ficha técnica</h3>' +
          '<dl class="ficha-lista">' +
            '<dt>Órgano</dt><dd>Colectivo Azcapaltin</dd>' +
            '<dt>Territorio</dt><dd>Sierra Alta, Hgo.</dd>' +
            '<dt>Polígono</dt><dd>UGA XIV · BMM</dd>' +
            '<dt>Entregas</dt><dd>' + total + ' en feed</dd>' +
            '<dt>Nota activa</dt><dd>#' + String(currentIdx + 1).padStart(2, "0") + ' de ' + total + '</dd>' +
          '</dl>' +
          '<div class="exp-nav-controles">' +
            '<button type="button" id="exp-prev" class="btn-exp" ' + (currentIdx === 0 ? 'disabled' : '') + '>← Anterior</button>' +
            '<button type="button" id="exp-next" class="btn-exp" ' + (currentIdx >= total - 1 ? 'disabled' : '') + '>Siguiente →</button>' +
          '</div>' +
          '<div class="exp-compartir">' +
            '<a class="btn-compartir" href="https://twitter.com/intent/tweet?text=' + shareText + '&url=' + shareUrl + '" target="_blank" rel="noopener noreferrer">Compartir en X</a>' +
            '<a class="btn-compartir" href="https://www.facebook.com/sharer/sharer.php?u=' + shareUrl + '" target="_blank" rel="noopener noreferrer">Facebook</a>' +
            '<button type="button" id="exp-copiar" class="btn-compartir">Copiar enlace</button>' +
            '<span id="exp-copiar-msg" class="copiar-msg" role="status" aria-live="polite"></span>' +
          '</div>' +
        '</aside>' +

        '<div class="expediente-lectura">' +
          '<article class="nota-destacada-exp">' +
            '<span class="rss-idx">NOTA ACTIVA #' + String(currentIdx + 1).padStart(2, "0") + '</span>' +
            '<h3 class="nota-destacada-titulo">' + esc(actual.title) + '</h3>' +
            '<p class="nota-destacada-parrafo">' + esc(actual.desc || "Seguimiento documental y auditoría cívica en la Sierra Alta de Hidalgo.") + '</p>' +
            '<div class="nota-acciones">' +
              '<a class="enlace-nota-exp" href="' + esc(actual.link) + '" target="_blank" rel="noopener noreferrer">Abrir en Expediente Sierra Alta ↗</a>' +
              '<span class="nota-aviso-404">Fuente conectada: ' + esc(fuenteEtiqueta) + '</span>' +
            '</div>' +
          '</article>' +
          '<ul class="rss-lista">' + listaHtml + '</ul>' +
        '</div>' +
      '</div>';

    const prevBtn = document.getElementById("exp-prev");
    const nextBtn = document.getElementById("exp-next");
    const copyBtn = document.getElementById("exp-copiar");
    const copyMsg = document.getElementById("exp-copiar-msg");

    if (prevBtn) prevBtn.addEventListener("click", function () {
      if (currentIdx > 0) { currentIdx--; render(fuenteEtiqueta); }
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (currentIdx < itemsData.length - 1) { currentIdx++; render(fuenteEtiqueta); }
    });

    host.querySelectorAll(".rss-select-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = parseInt(btn.getAttribute("data-idx"), 10);
        if (!Number.isNaN(i)) { currentIdx = i; render(fuenteEtiqueta); }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const texto = actual.link;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(texto).then(function () {
            if (copyMsg) copyMsg.textContent = "Enlace copiado";
          }).catch(function () {
            fallbackCopy(texto, copyMsg);
          });
        } else {
          fallbackCopy(texto, copyMsg);
        }
      });
    }
  }

  function fallbackCopy(texto, msgEl) {
    try {
      const ta = document.createElement("textarea");
      ta.value = texto;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (msgEl) msgEl.textContent = "Enlace copiado";
    } catch (_) {
      if (msgEl) msgEl.textContent = "Copia manual";
    }
  }

  // 1) Intento directo en vivo al RSS oficial de Expediente Sierra Alta (GitHub Pages sí permite CORS)
  // 2) Respaldo automático a rss.xml local si falla red/caché
  fetch(RSS_REMOTO, { cache: "no-store" })
    .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
    .then(function (txt) { parseRss(txt, "remoto · expediente-sierra-alta"); })
    .catch(function () {
      fetch(RSS_LOCAL, { cache: "no-store" })
        .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function (txt) { parseRss(txt, "respaldo local · rss.xml"); })
        .catch(function () {
          host.innerHTML =
            '<h2>Política · Expediente Sierra Alta</h2>' +
            '<p>No se pudo leer el feed. Revisa <a href="' + RSS_REMOTO + '" target="_blank" rel="noopener noreferrer">rss.xml remoto</a>.</p>';
        });
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();
