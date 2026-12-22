(function () {
  const host = document.getElementById("modulo-politica-rss");
  if (!host) return;

  const rssLocal = "rss.xml";
  const rssRemoto = "https://colectivoazcapaltin.github.io/expediente-sierra-alta/rss.xml";

  function parsearRss(xmlText, fuenteEtiqueta) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "application/xml");
    const items = Array.from(doc.querySelectorAll("item")).slice(0, 4);
    if (!items.length) throw new Error("RSS sin ítems");

    const lis = items.map(function (it) {
      const title = (it.querySelector("title") && it.querySelector("title").textContent) || "Entrega sin título";
      const link = (it.querySelector("link") && it.querySelector("link").textContent) || "#";
      const pubDate = (it.querySelector("pubDate") && it.querySelector("pubDate").textContent) || "";
      const desc = (it.querySelector("description") && it.querySelector("description").textContent) || "";
      return (
        '<li class="rss-item">' +
          '<a href="' + esc(link) + '" rel="noopener noreferrer"><strong>' + esc(title) + '</strong></a>' +
          (pubDate ? '<span class="rss-fecha">' + esc(pubDate) + '</span>' : '') +
          (desc ? '<p class="rss-desc">' + esc(desc) + '</p>' : '') +
        '</li>'
      );
    }).join("");

    host.innerHTML =
      '<div class="modulo-cabecera">' +
        '<h2>Política · Expediente Sierra Alta</h2>' +
        '<span class="modulo-fuente">RSS: ' + esc(fuenteEtiqueta) + '</span>' +
      '</div>' +
      '<ul class="rss-lista">' + lis + '</ul>';
  }

  fetch(rssLocal)
    .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
    .then(function (txt) { parsearRss(txt, "rss.xml"); })
    .catch(function () {
      fetch(rssRemoto)
        .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function (txt) { parsearRss(txt, "expediente-sierra-alta"); })
        .catch(function () {
          host.innerHTML =
            '<h2>Política · Expediente Sierra Alta</h2>' +
            '<p>Consulta el feed directo en <a href="rss.xml">rss.xml</a>.</p>';
        });
    });

  function esc(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
})();
