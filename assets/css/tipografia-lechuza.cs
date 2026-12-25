/* Tipografia unica de Lechuza Politica (cargar Google Fonts en <head> del HTML) */
:root {
  --font-display: "Libre Baskerville", Georgia, "Times New Roman", serif;
  --font-body: "Source Sans 3", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

html {
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  font-weight: 400;
  line-height: 1.55;
}

h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: 700;
  line-height: 1.22;
}

code, pre, .rss-idx, .modulo-fuente, .etiqueta-pauta {
  font-family: var(--font-mono);
}
