/* Tipografia unica y layout compacto de Lechuza Politica */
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

/* Cabecera horizontal estricta (1 fila en mÃģvil y escritorio) */
.cabecera-compacta {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 0.45rem;
  background: var(--color-superficie, #ffffff);
  border: 1px solid var(--color-borde, #d6d2c9);
  border-top: 3px solid var(--color-tinta, #142b3b);
  border-radius: 6px;
  padding: 0.45rem 0.55rem;
  margin-bottom: 0.85rem;
  overflow: hidden;
}

.cabecera-compacta__marca {
  display: contents; /* Permite que logo y textos ocupen las 2 primeras columnas */
  text-decoration: none;
  color: inherit;
}

.cabecera-compacta__logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  flex-shrink: 0;
}

.cabecera-compacta__textos {
  min-width: 0;
  overflow: hidden;
}

.cabecera-compacta__titulo {
  margin: 0;
  font-size: clamp(0.86rem, 3.1vw, 1.28rem);
  line-height: 1.02;
  text-transform: uppercase;
  color: var(--color-tinta, #142b3b);
  white-space: nowrap;
}

.cabecera-compacta__sub {
  display: block;
  margin-top: 0.14rem;
  font-size: clamp(0.5rem, 1.55vw, 0.66rem);
  line-height: 1.1;
  color: var(--color-texto-secundario, #475569);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cabecera-compacta__meta {
  display: contents; /* Clima en col 3, calendario en col 4 */
}

.clima-compacto {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  line-height: 1.08;
  white-space: nowrap;
  font-size: clamp(0.62rem, 1.9vw, 0.76rem);
}

.clima-compacto .clima-temp {
  font-weight: 700;
  font-size: clamp(0.82rem, 2.5vw, 1rem);
  color: var(--color-tinta, #142b3b);
}

.clima-compacto .clima-desc {
  max-width: 84px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cal-taco--compacto {
  width: 48px;
  min-width: 48px;
  height: 48px;
  padding: 0.1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  line-height: 1;
}

.cal-taco--compacto .cal-taco-top {
  font-size: 0.52rem;
}

.cal-taco--compacto .cal-taco-num {
  font-size: 1rem;
  line-height: 1.05;
}

.cal-taco--compacto .cal-taco-mes {
  font-size: 0.48rem;
}

/* Modulo de Secciones (Colectivo Iconnical) */
.secciones-iconnical {
  background: var(--color-superficie, #ffffff);
  border: 1px solid var(--color-borde, #d6d2c9);
  border-top: 3px solid #234e44;
  border-radius: 6px;
  padding: 0.95rem 1rem;
  margin: 1rem 0;
}

.secciones-iconnical__kicker {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #234e44;
  margin-bottom: 0.2rem;
}

.secciones-iconnical__cabecera h2 {
  margin: 0 0 0.65rem;
  font-size: 1.2rem;
  color: var(--color-tinta, #142b3b);
}

.secciones-iconnical__filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.85rem;
}

.ico-tab {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #142b3b;
  cursor: pointer;
}

.ico-tab.is-active {
  background: #142b3b;
  color: #ffffff;
  border-color: #142b3b;
}

.secciones-iconnical__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 0.75rem;
}

.ico-card {
  border: 1px solid #e2ddd3;
  border-radius: 6px;
  padding: 0.8rem 0.9rem;
  background: #fcfbf9;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.45rem;
}

.ico-card__meta {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  color: #234e44;
}

.ico-card h3 {
  margin: 0.15rem 0 0.25rem;
  font-size: 0.98rem;
  color: #142b3b;
}

.ico-card p {
  margin: 0;
  font-size: 0.88rem;
  color: #475569;
}

.ico-card a {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: #8c4a27;
  text-decoration: none;
}

/* Pie de pagina centrado */
.footer-inner--centrado {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.35rem 0.65rem;
  text-align: center;
}
