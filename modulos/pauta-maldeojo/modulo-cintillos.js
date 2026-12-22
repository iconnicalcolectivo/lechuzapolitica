(function () {
  const host = document.getElementById("modulo-cintillo-maldeojo");
  if (!host) return;

  const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INTERVALO_MS = 6000;
  let campanas = [];
  let idx = 0;
  let timer = null;
  let pausado = false;

  function inyectarEstilos() {
    if (document.getElementById("mdo-fade-styles")) return;
    const style = document.createElement("style");
    style.id = "mdo-fade-styles";
    style.textContent = `
      .mdo-banner {
        position: relative;
        overflow: hidden;
        border-radius: 6px;
        min-height: 128px;
        background: #141210;
        color: #ffffff;
        display: flex;
        align-items: flex-end;
        text-decoration: none;
        border: 1px solid #4a3f35;
      }
      .mdo-banner__img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 1;
        transition: opacity 0.55s ease;
      }
      .mdo-banner.is-fading .mdo-banner__img,
      .mdo-banner.is-fading .mdo-banner__content {
        opacity: 0;
      }
      .mdo-banner__velo {
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, rgba(16,14,12,0.88) 0%, rgba(16,14,12,0.62) 60%, rgba(16,14,12,0.45) 100%);
      }
      .mdo-banner__content {
        position: relative;
        z-index: 2;
        padding: 0.9rem 1rem;
        width: 100%;
        opacity: 1;
        transition: opacity 0.45s ease;
      }
      .mdo-banner__tag {
        display: inline-block;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.68rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #f4c95d;
        margin-bottom: 0.25rem;
      }
      .mdo-banner__titulo {
        margin: 0 0 0.2rem;
        font-size: 1.05rem;
        line-height: 1.25;
        color: #ffffff;
      }
      .mdo-banner__texto {
        margin: 0;
        font-size: 0.85rem;
        color: #ebe6dc;
      }
      .mdo-banner__cta {
        display: inline-block;
        margin-top: 0.45rem;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.72rem;
        font-weight: 700;
        color: #141210;
        background: #f4c95d;
        padding: 0.22rem 0.55rem;
        border-radius: 3px;
      }
    `;
    document.head.appendChild(style);
  }

  function renderCampana(i, conFade) {
    const c = campanas[i];
    if (!c) return;
    let link = host.querySelector(".mdo-banner");

    if (!link) {
      host.innerHTML =
        '<a class="mdo-banner" href="' + esc(c.html_destino) + '">' +
          '<img class="mdo-banner__img" src="' + esc(c.imagen_portada) + '" alt="' + esc(c.cliente || c.titulo) + '" />' +
          '<span class="mdo-banner__velo" aria-hidden="true"></span>' +
          '<div class="mdo-banner__content">' +
            '<span class="mdo-banner__tag">Espacio Patrocinado · Maldeojo Agencia</span>' +
            '<h3 class="mdo-banner__titulo">' + esc(c.titulo) + '</h3>' +
            '<p class="mdo-banner__texto">' + esc(c.texto) + '</p>' +
            '<span class="mdo-banner__cta">Ver anuncio →</span>' +
          '</div>' +
        '</a>';
      link = host.querySelector(".mdo-banner");
      link.addEventListener("mouseenter", function () { pausado = true; });
      link.addEventListener("mouseleave", function () { pausado = false; });
      link.addEventListener("focusin", function () { pausado = true; });
      link.addEventListener("focusout", function () { pausado = false; });
      return;
    }

    const actualizar = function () {
      link.href = c.html_destino;
      const img = link.querySelector(".mdo-banner__img");
      const tit = link.querySelector(".mdo-banner__titulo");
      const txt = link.querySelector(".mdo-banner__texto");
      if (img) {
        img.src = c.imagen_portada;
        img.alt = c.cliente || c.titulo;
      }
      if (tit) tit.textContent = c.titulo;
      if (txt) txt.textContent = c.texto;
      link.classList.remove("is-fading");
    };

    if (conFade && !REDUCED_MOTION) {
      link.classList.add("is-fading");
      setTimeout(actualizar, 450);
    } else {
      actualizar();
    }
  }

  function iniciarRotacion() {
    if (campanas.length <= 1 || REDUCED_MOTION) return;
    clearInterval(timer);
    timer = setInterval(function () {
      if (pausado) return;
      idx = (idx + 1) % campanas.length;
      renderCampana(idx, true);
    }, INTERVALO_MS);
  }

  function esc(s) {
    return String(s || "").replace(/&/g,"&").replace(/</g,"<").replace(/>/g,">").replace(/"/g,""");
  }

  inyectarEstilos();

  fetch("pauta/catalogo-maldeojo.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (data) {
      campanas = Array.isArray(data.campanas) ? data.campanas : [];
      if (!campanas.length) return;
      renderCampana(0, false);
      iniciarRotacion();
    })
    .catch(function () {
      host.innerHTML =
        '<span class="etiqueta-pauta">Espacio Patrocinado · Maldeojo Agencia</span>' +
        '<p class="cintillo-texto">Espacio comercial disponible. Escribe a shemsumsic@gmail.com</p>';
    });
})();
