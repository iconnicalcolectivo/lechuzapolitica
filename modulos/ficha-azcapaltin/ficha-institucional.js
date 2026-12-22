(function () {
  const host = document.getElementById("modulo-ficha-azcapaltin");
  if (!host) return;

  const NOTA_07_URL = "https://colectivoazcapaltin.github.io/expediente-sierra-alta/notas/2026-12-02-nota-07.html";
  const REPO_URL = "https://github.com/colectivoazcapaltin/expediente-sierra-alta";
  const PORTAL_URL = "https://colectivoazcapaltin.github.io/expediente-sierra-alta/";
  const CORREO = "collectiveiconnical@gmail.com";

  const PARRAFOS = [
    {
      etiqueta: "01 · Raíz 2017",
      texto: "Desde 2017, el Colectivo Azcapaltin y Lugar de Hormigas construyen memoria biocultural, relatoría abierta y fiscalización cívica en Tepehuacán de Guerrero y la Sierra Alta de Hidalgo."
    },
    {
      etiqueta: "02 · Territorio y archivo",
      texto: "El trabajo documental articula actas, solicitudes de transparencia y seguimiento comunitario para defender el territorio, el agua y los bienes comunes sin depender de versiones oficiales."
    },
    {
      etiqueta: "03 · Proyecto Yolitli",
      texto: "La trayectoria del colectivo converge en Proyecto Yolitli y en la articulación regional con la Agenda Iconnical 2030, promoviendo gobernanza ambiental y pertinencia cultural."
    },
    {
      etiqueta: "04 · Cortafuegos cívico",
      texto: "Este bloque institucional permanece separado de la pauta comercial: el archivo público y la historia del colectivo se consultan, citan y verifican con trazabilidad."
    }
  ];

  let idx = 0;
  let pausado = false;
  let timer = null;

  function render() {
    const actual = PARRAFOS[idx];
    const dots = PARRAFOS.map(function (p, i) {
      const cls = i === idx ? "ficha-dot ficha-dot--activa" : "ficha-dot";
      return '<button type="button" class="' + cls + '" data-dot="' + i + '" aria-label="Ir al párrafo ' + (i + 1) + '">' + (i + 1) + '</button>';
    }).join("");

    host.innerHTML =
      '<div class="ficha-azc-panel">' +
        '<div class="ficha-azc-grid">' +
          '<div class="ficha-azc-izq">' +
            '<div class="ficha-azc-cabecera">' +
              '<img class="ficha-azc-logo" src="assets/img/emblema-iconnical/logo_colazc.png" alt="Colectivo Azcapaltin" width="60" height="60" />' +
              '<div>' +
                '<span class="ficha-azc-kicker">Ficha institucional</span>' +
                '<h3 class="ficha-azc-titulo">Colectivo Azcapaltin</h3>' +
              '</div>' +
            '</div>' +
            '<dl class="ficha-azc-datos">' +
              '<dt>Origen</dt><dd>2017 · Sierra Alta</dd>' +
              '<dt>Sede</dt><dd>Tepehuacán, Hgo.</dd>' +
              '<dt>Ecosistema</dt><dd>Lugar de Hormigas · Yolitli</dd>' +
              '<dt>Licencia</dt><dd>CC BY-NC-SA 4.0</dd>' +
            '</dl>' +
            '<div class="ficha-azc-enlaces">' +
              '<a href="' + REPO_URL + '" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>' +
              '<a href="' + PORTAL_URL + '" target="_blank" rel="noopener noreferrer">Portal Expediente ↗</a>' +
              '<a href="mailto:' + CORREO + '">' + CORREO + '</a>' +
            '</div>' +
          '</div>' +

          '<div class="ficha-azc-der">' +
            '<div class="ficha-azc-meta-top">' +
              '<span class="ficha-azc-etiqueta">Nota 07 · ' + esc(actual.etiqueta) + '</span>' +
              '<div class="ficha-azc-controles">' +
                '<button type="button" id="ficha-prev" class="ficha-btn" aria-label="Párrafo anterior">‹</button>' +
                '<button type="button" id="ficha-toggle" class="ficha-btn">' + (pausado ? "Reanudar" : "Pausar") + '</button>' +
                '<button type="button" id="ficha-next" class="ficha-btn" aria-label="Siguiente párrafo">›</button>' +
              '</div>' +
            '</div>' +
            '<blockquote id="ficha-parrafo-activo" class="ficha-azc-cita ficha-animar">' +
              '<p>' + esc(actual.texto) + '</p>' +
            '</blockquote>' +
            '<div class="ficha-azc-pie">' +
              '<div class="ficha-dots">' + dots + '</div>' +
              '<a class="ficha-nota07-link" href="' + NOTA_07_URL + '" target="_blank" rel="noopener noreferrer">Leer Nota 07 completa ↗</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const prev = document.getElementById("ficha-prev");
    const next = document.getElementById("ficha-next");
    const toggle = document.getElementById("ficha-toggle");

    if (prev) prev.addEventListener("click", function () {
      idx = (idx - 1 + PARRAFOS.length) % PARRAFOS.length;
      render();
      reiniciarCiclo();
    });

    if (next) next.addEventListener("click", function () {
      idx = (idx + 1) % PARRAFOS.length;
      render();
      reiniciarCiclo();
    });

    if (toggle) toggle.addEventListener("click", function () {
      pausado = !pausado;
      render();
      if (pausado) detenerCiclo();
      else iniciarCiclo();
    });

    host.querySelectorAll(".ficha-dot").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const n = parseInt(btn.getAttribute("data-dot"), 10);
        if (!Number.isNaN(n)) {
          idx = n;
          render();
          reiniciarCiclo();
        }
      });
    });
  }

  function iniciarCiclo() {
    detenerCiclo();
    if (pausado) return;
    timer = setInterval(function () {
      idx = (idx + 1) % PARRAFOS.length;
      render();
    }, 6500);
  }

  function detenerCiclo() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  render();
  iniciarCiclo();
})();
