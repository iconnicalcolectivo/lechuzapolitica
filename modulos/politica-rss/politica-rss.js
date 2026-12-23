(function () {
  const host = document.getElementById("modulo-politica-rss");
  if (!host) return;

  const RSS_REMOTO = "https://colectivoazcapaltin.github.io/expediente-sierra-alta/rss.xml";
  const RSS_LOCAL = "rss.xml";
  const CATALOGO_ESPACIO2 = "pauta/espacio2/catalogo-espacio2.json";

  const PIEZAS_RESPALDO = [
    {
      modalidad: "Vitrina por defecto · Maldeojo Agencia",
      cliente: "Maldeojo Agencia",
      titulo: "Maldeojo Agencia — Paquetes de Pauta Ética y Diseño Editorial",
      texto: "Banners ligeros, publirreportajes verificables y presencia en portada con trazabilidad real para aliados de la Sierra Alta.",
      imagen: "pauta/espacio2/cliente-01/img/color-portada-md.jpg",
      html_destino: "pauta/espacio2/cliente-01/md-01-maldeojo-00.html",
      cta: "Abrir vitrina Maldeojo"
    }
  ];

  let itemsData = [];
  let currentIdx = 0;
  let adIdx = 0;
  let piezasEspacio2 = PIEZAS_RESPALDO.slice();
  let etiquetaEspacio2 = "Alianza Comercial Mensual · Maldeojo Agencia";

  function fetchConTimeout(url, ms) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const id = ctrl ? setTimeout(function () { ctrl.abort(); }, ms) : null;
    const sep = url.indexOf("?") === -1 ? "?" : "&";
    return fetch(url + sep + "v=" + Date.now(), {
      cache: "no-store",
      signal: ctrl ? ctrl.signal : undefined
    }).finally(function () {
      if (id) clearTimeout(id);
    });
  }

  function cargarCatalogoEspacio2() {
    fetchConTimeout(CATALOGO_ESPACIO2, 4000)
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (data) {
        if (data && typeof data.etiqueta === "string" && data.etiqueta.trim()) {
          etiquetaEspacio2 = data.etiqueta.trim();
        }
        if (data && Array.isArray(data.campanas) && data.campanas.length) {
          piezasEspacio2 = data.campanas;
          adIdx = 0;
          if (itemsData.length) render(host.dataset.fuente || "remoto · expediente-sierra-alta");
        }
      })
      .catch(function () {
        piezasEspacio2 = PIEZAS_RESPALDO.slice();
      });
  }

  function parseRss(xmlText, fuenteEtiqueta) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "application/xml");
    if (doc.querySelector("parsererror")) throw new Error("XML inválido");

    const nodes = Array.from(doc.querySelectorAll("item"));
    if (!nodes.length) throw new Error("RSS sin ítems");

    itemsData = nodes.map(function (it, i) {
      const title = (it.querySelector("title") && it.querySelector("title").textContent) || ("Entrega " + (i + 1));
      const link = ((it.querySelector("link") && it.querySelector("link").textContent) || "https://colectivoazcapaltin.github.io/expediente-sierra-alta/").trim();
      const pubDate = (it.querySelector("pubDate") && it.querySelector("pubDate").textContent) || "";
      const desc = (it.querySelector("description") && it.querySelector("description").textContent) || "";
      return { index: i, title: title.trim(), link: link, pubDate: pubDate.trim(), desc: desc.trim() };
    });

    currentIdx = 0;
    host.dataset.fuente = fuenteEtiqueta;
    render(fuenteEtiqueta);
  }

  function render(fuenteEtiqueta) {
    const actual = itemsData[currentIdx] || itemsData[0];
    const total = itemsData.length;
    const pieza = piezasEspacio2[adIdx % piezasEspacio2.length] || PIEZAS_RESPALDO[0];
    const hrefDestino = pieza.html_destino || "pauta/espacio2/cliente-01/md-01-maldeojo-00.html";
    const shareText = encodeURIComponent(actual.title + " — El Expediente Sierra Alta");
    const shareUrl = encodeURIComponent(actual.link);

    const listaHtml = itemsData.slice(0, 6).map(function (it, idx) {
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

    const bannerImgHtml = pieza.imagen
      ? '<div class="pauta-espacio2__media"><img src="' + esc(pieza.imagen) + '" alt="' + esc(pieza.cliente || pieza.titulo) + '" loading="lazy" decoding="async" /></div>'
      : "";

    host.innerHTML =
      '<div class="modulo-cabecera">' +
        '<div class="modulo-marca-grupo">' +
          '<img class="logo-colectivo-exp" src="assets/img/emblema-iconnical/logo_colazc.png" alt="Colectivo Azcapaltin" width="44" height="44" />' +
          '<div>' +
            '<span class="modulo-kicker">Observatorio Ciudadano · Contraloría Social · Sierra Alta</span>' +
            '<h2>El Expediente Sierra Alta</h2>' +
          '</div>' +
        '</div>' +
        '<span class="modulo-fuente">' + esc(fuenteEtiqueta) + '</span>' +
      '</div>' +

      '<article class="nota-destacada-exp">' +
        '<div class="nota-destacada-barra">' +
          '<span class="rss-idx">NOTA #' + String(currentIdx + 1).padStart(2, "0") + ' DE ' + total + '</span>' +
          '<div class="exp-nav-controles">' +
            '<button type="button" id="exp-prev" class="btn-exp" ' + (currentIdx === 0 ? 'disabled' : '') + '>← Anterior</button>' +
            '<button type="button" id="exp-next" class="btn-exp" ' + (currentIdx >= total - 1 ? 'disabled' : '') + '>Siguiente →</button>' +
          '</div>' +
        '</div>' +
        '<h3 class="nota-destacada-titulo">' + esc(actual.title) + '</h3>' +
        '<p class="nota-destacada-parrafo">' + esc(actual.desc || "Veeduría cívica, auditoría social y seguimiento documental en la Sierra Alta.") + '</p>' +
        '<div class="exp-compartir">' +
          '<a class="enlace-nota-exp" href="' + esc(actual.link) + '" target="_blank" rel="noopener noreferrer">Abrir nota ↗</a>' +
          '<a class="btn-compartir" href="https://twitter.com/intent/tweet?text=' + shareText + '&url=' + shareUrl + '" target="_blank" rel="noopener noreferrer">X</a>' +
          '<a class="btn-compartir" href="https://www.facebook.com/sharer/sharer.php?u=' + shareUrl + '" target="_blank" rel="noopener noreferrer">Facebook</a>' +
          '<button type="button" id="exp-copiar" class="btn-compartir">Copiar enlace</button>' +
          '<span id="exp-copiar-msg" class="copiar-msg" role="status" aria-live="polite"></span>' +
        '</div>' +
      '</article>' +

      '<section class="pauta-maldeojo-modulo pauta-maldeojo-modulo--espacio2" aria-label="Alianza comercial mensual en El Expediente Sierra Alta">' +
        '<div class="pauta-maldeojo-modulo__cabecera">' +
          '<span class="pauta-maldeojo-modulo__etiqueta">' + esc(etiquetaEspacio2) + '</span>' +
          '<span class="pauta-maldeojo-modulo__vitrina">' + esc(pieza.modalidad || pieza.vigencia || "Campaña mensual") + '</span>' +
        '</div>' +
        bannerImgHtml +
        '<h3 class="pauta-maldeojo-modulo__titulo">' + esc(pieza.titulo) + '</h3>' +
        '<p class="pauta-maldeojo-modulo__texto">' + esc(pieza.texto) + '</p>' +
        '<div class="pauta-maldeojo-modulo__acciones">' +
          '<a class="pauta-maldeojo-modulo__btn" href="' + esc(hrefDestino) + '">' + esc(pieza.cta || "Abrir vitrina") + '</a>' +
          '<button type="button" id="maldeojo-rotar" class="pauta-maldeojo-modulo__btn pauta-maldeojo-modulo__btn--sec">Rotar campaña</button>' +
        '</div>' +
      '</section>' +

      '<ul class="rss-lista">' + listaHtml + '</ul>';

    const prevBtn = document.getElementById("exp-prev");
    const nextBtn = document.getElementById("exp-next");
    const copyBtn = document.getElementById("exp-copiar");
    const copyMsg = document.getElementById("exp-copiar-msg");
    const rotarBtn = document.getElementById("maldeojo-rotar");

    if (prevBtn) prevBtn.addEventListener("click", function () {
      if (currentIdx > 0) { currentIdx--; render(fuenteEtiqueta); }
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (currentIdx < itemsData.length - 1) { currentIdx++; render(fuenteEtiqueta); }
    });
    if (rotarBtn) rotarBtn.addEventListener("click", function () {
      adIdx = (adIdx + 1) % piezasEspacio2.length;
      render(fuenteEtiqueta);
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

  cargarCatalogoEspacio2();

  fetchConTimeout(RSS_REMOTO, 5000)
    .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
    .then(function (txt) { parseRss(txt, "remoto · expediente-sierra-alta"); })
    .catch(function () {
      fetchConTimeout(RSS_LOCAL, 5000)
        .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function (txt) { parseRss(txt, "respaldo local · rss.xml"); })
        .catch(function () {
          host.innerHTML =
            '<h2>El Expediente Sierra Alta</h2>' +
            '<p>No se pudo leer el feed en este momento. Consulta <a href="rss.xml">rss.xml</a> o <a href="https://colectivoazcapaltin.github.io/expediente-sierra-alta/" target="_blank" rel="noopener noreferrer">el portal oficial</a>.</p>';
        });
    });

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
