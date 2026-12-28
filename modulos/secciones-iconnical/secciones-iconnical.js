(function () {
  const host = document.getElementById("modulo-secciones-iconnical");
  const listHost = document.getElementById("ico-notas-lista");
  const tabsHost = document.getElementById("ico-tabs");
  if (!host || !listHost) return;

  const CATALOGO_URL = "notas-iconnical/catalogo-iconnical.json";
  let secciones = [];
  let notas = [];
  let seccionActiva = "todas";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, "&quot;");
  }

  function injectStyles() {
    if (document.getElementById("ico-hemeroteca-css")) return;
    const style = document.createElement("style");
    style.id = "ico-hemeroteca-css";
    style.textContent = `
      #modulo-secciones-iconnical.ico-hemeroteca {
        background: #f7f4ee;
        border: 1px solid #2b2623;
        border-top: 4px double #2b2623;
        padding: 1rem;
        color: #1f1b18;
      }
      .ico-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin: 0.75rem 0 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px solid #2b2623;
      }
      .ico-tab {
        background: #fff;
        color: #1f1b18;
        border: 1px solid #2b2623;
        padding: 0.35rem 0.65rem;
        font-size: 0.82rem;
        font-family: "Source Sans 3", sans-serif;
        cursor: pointer;
      }
      .ico-tab.is-active {
        background: #1f1b18;
        color: #f7f4ee;
        font-weight: 700;
      }
      .ico-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 0.9rem;
      }
      .ico-card {
        background: #fcfbf8;
        border: 1px solid #2b2623;
        padding: 0.8rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 0.65rem;
      }
      .ico-card__thumb {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        filter: grayscale(100%) contrast(1.18);
        border: 1px solid #2b2623;
        display: block;
      }
      .ico-card__meta {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #4a433d;
        border-bottom: 1px solid #d5cfc5;
        padding-bottom: 0.25rem;
        margin-bottom: 0.35rem;
      }
      .ico-card h3 {
        margin: 0 0 0.35rem;
        font-family: "Libre Baskerville", Georgia, serif;
        font-size: 1rem;
        line-height: 1.3;
      }
      .ico-card p {
        margin: 0;
        font-size: 0.9rem;
        color: #36302b;
      }
      .ico-card a {
        align-self: flex-start;
        color: #1f1b18;
        font-weight: 700;
        text-decoration: none;
        border-bottom: 1px solid #1f1b18;
        font-size: 0.88rem;
      }
    `;
    document.head.appendChild(style);
  }

  function renderTabs() {
    if (!tabsHost) return;
    const lista = [{ id: "todas", nombre: "Todas" }].concat(secciones);
    tabsHost.innerHTML = lista.map(function (s) {
      const active = s.id === seccionActiva ? " is-active" : "";
      return '<button type="button" class="ico-tab' + active + '" data-seccion="' + esc(s.id) + '">' + esc(s.nombre) + "</button>";
    }).join("");

    Array.from(tabsHost.querySelectorAll(".ico-tab")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        seccionActiva = btn.getAttribute("data-seccion") || "todas";
        renderTabs();
        renderNotas();
      });
    });
  }

  function renderNotas() {
    const filtradas = seccionActiva === "todas"
      ? notas
      : notas.filter(function (n) { return n.seccion === seccionActiva; });

    if (!filtradas.length) {
      listHost.innerHTML = "<p>Aún no hay notas publicadas en esta sección.</p>";
      return;
    }

    listHost.innerHTML = '<div class="ico-grid">' + filtradas.map(function (n) {
      const imgSrc = n.imagen_bn || n.portada || "";
      const imgHtml = imgSrc
        ? '<img class="ico-card__thumb" src="' + esc(imgSrc) + '" alt="' + esc(n.titulo) + '" loading="lazy">'
        : "";
      return (
        '<article class="ico-card">' +
          "<div>" +
            imgHtml +
            '<div class="ico-card__meta">' + esc(n.etiqueta_seccion || n.seccion) + (n.fecha ? " · " + esc(n.fecha) : "") + "</div>" +
            "<h3>" + esc(n.titulo) + "</h3>" +
            "<p>" + esc(n.resumen) + "</p>" +
          "</div>" +
          '<a href="' + esc(n.archivo) + '">Leer nota →</a>' +
        "</article>"
      );
    }).join("") + "</div>";
  }

  injectStyles();
  host.classList.add("ico-hemeroteca");

  fetch(CATALOGO_URL + "?v=" + Date.now(), { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      secciones = Array.isArray(data.secciones) ? data.secciones : [];
      notas = Array.isArray(data.notas) ? data.notas : [];
      renderTabs();
      renderNotas();
    })
    .catch(function (err) {
      listHost.innerHTML =
        "<p>No se pudo cargar <code>notas-iconnical/catalogo-iconnical.json</code> (" +
        esc(err && err.message ? err.message : "revisa sintaxis JSON o ruta") +
        ").</p>";
    });
})();
