
(function () {
  const host = document.getElementById("op-maldeojo-share");
  if (!host) return;

  const CAMPANAS = [
    {
      titulo: "Maldeojo Agencia — Identidad visual y campañas cívicas",
      texto: "Diseño editorial, carteles digitales y pauta ética para proyectos de la Sierra Alta de Hidalgo.",
      cta: "Solicitar pauta",
      href: "mailto:shemsumsic@gmail.com?subject=Pauta%20Maldeojo%20-%20Al%20Filo%20de%20la%20Navaja"
    },
    {
      titulo: "Directorio Comercial y Ecotécnico Regional",
      texto: "Presencia verificada por municipio con separación estricta de la columna de opinión.",
      cta: "Ver portada",
      href: "../index.html#modulo-cintillo-maldeojo"
    }
  ];

  let campIdx = 0;

  function render() {
    const nota = window.OP_NOTA_ACTIVA || {
      titulo: "Al Filo de la Navaja — Azcapaltin Quinto Conejo",
      url: window.location.href
    };
    const camp = CAMPANAS[campIdx % CAMPANAS.length];
    const encUrl = encodeURIComponent(nota.url);
    const encTxt = encodeURIComponent(nota.titulo + " — Al Filo de la Navaja");

    host.innerHTML =
      '<div class="op-pauta__top">' +
        '<span class="op-pauta__tag">Espacio Patrocinado · Maldeojo Agencia</span>' +
      '</div>' +
      '<h3 class="op-pauta__titulo">' + esc(camp.titulo) + '</h3>' +
      '<p class="op-pauta__texto">' + esc(camp.texto) + '</p>' +
      '<nav class="op-pauta__nav" aria-label="Navegación comercial Maldeojo">' +
        '<a href="' + esc(camp.href) + '">' + esc(camp.cta) + '</a>' +
        '<a class="op-pauta__sec" href="../index.html#modulo-politica-rss">Expediente</a>' +
        '<a class="op-pauta__sec" href="../index.html">Portada</a>' +
        '<button type="button" id="op-rotar-pauta" class="op-pauta__sec">Rotar campaña</button>' +
      '</nav>' +
      '<div>' +
        '<span class="op-share__label">Compartir entrega activa:</span>' +
        '<div class="op-share__btns">' +
          '<a class="op-share__btn" href="https://twitter.com/intent/tweet?text=' + encTxt + '&url=' + encUrl + '" target="_blank" rel="noopener noreferrer">X</a>' +
          '<a class="op-share__btn" href="https://www.facebook.com/sharer/sharer.php?u=' + encUrl + '" target="_blank" rel="noopener noreferrer">Facebook</a>' +
          '<a class="op-share__btn" href="https://wa.me/?text=' + encTxt + '%20' + encUrl + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
          '<button type="button" id="op-copy-link" class="op-share__btn">Copiar enlace</button>' +
          '<span id="op-copy-msg" class="op-share__msg" role="status" aria-live="polite"></span>' +
        '</div>' +
      '</div>';

    const rotar = document.getElementById("op-rotar-pauta");
    const copyBtn = document.getElementById("op-copy-link");
    const copyMsg = document.getElementById("op-copy-msg");

    if (rotar) rotar.addEventListener("click", function () {
      campIdx = (campIdx + 1) % CAMPANAS.length;
      render();
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(nota.url)
            .then(function () { if (copyMsg) copyMsg.textContent = "Enlace copiado"; })
            .catch(function () { fallbackCopy(nota.url, copyMsg); });
        } else {
          fallbackCopy(nota.url, copyMsg);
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

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  window.addEventListener("op:nota-cambiada", render);
  render();
})();
