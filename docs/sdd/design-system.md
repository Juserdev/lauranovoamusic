# Design System (`design-system.md`) — Laura Novoa Music

Sistema de diseño editorial para **Laura Novoa Music**. Dirección: **lujo femenino, dulce, esbelto y glamoroso en tonos dorados** — predominio de fondos luminosos y románticos (marfil perla, crema y arena champán), espresso cálido suave para atmósferas nocturnas (sin negro corporativo plano), protagonismo de dorados luminosos, líneas finas de `1px`, curvas suaves y tipografía serif esbelta (`300`/`400` y cursivas).

---

## 1. Paleta de color y contraste WCAG AA

### Tokens de color (`src/styles/tokens.css`)
```css
:root {
  /* Superficies luminosas y románticas (Predominantes) */
  --color-pearl-50: #fdfbf7;       /* Marfil perla luminoso */
  --color-ivory-50: #faf5ec;       /* Marfil crema cálido */
  --color-ivory-100: #f5ecde;      /* Arena champán suave */
  --color-ivory-200: #eadbc3;      /* Divisores cálidos suaves */

  /* Superficies oscuras cálidas (Espresso suave, sin negro duro) */
  --color-obsidian-950: #241c16;   /* Espresso profundo cálido (Hero / Cierre) */
  --color-obsidian-900: #2f251d;   /* Espresso suave (Footer) */
  --color-obsidian-800: #3d3026;   /* Hover cálido en oscuro */

  /* Acentos dorados luminosos */
  --color-champagne-100: #fbf3e2;  /* Texto claro cálido sobre espresso */
  --color-champagne-200: #f0dfb8;  /* Champán luminoso */
  --color-champagne-300: #e3c88e;  /* Oro suave satinado */
  --color-champagne-400: #d4af63;  /* Dorado protagonista */
  --color-champagne-500: #c49a48;  /* Oro satinado para botones y líneas */
  --color-gold-600: #9f7934;       /* Oro envejecido para bordes en claro */
  --color-bronze-700: #7a5921;     /* Bronce dorado accesible (>= 5.4:1) sobre marfil */

  /* Degradados y halos dorados delicados */
  --gradient-gold-satin: linear-gradient(125deg, #c9a252 0%, #f1dfb4 48%, #cfa857 100%);
  --gradient-gold-hairline: linear-gradient(90deg, transparent 0%, rgba(196, 154, 72, 0.6) 50%, transparent 100%);
  --glow-gold-soft: 0 8px 28px rgba(196, 154, 72, 0.24);
  --glow-gold-frame: 0 18px 44px rgba(36, 28, 22, 0.14), 0 0 24px rgba(212, 175, 99, 0.14);

  /* Tintas de texto */
  --color-ink-light: #fdfbf7;
  --color-ink-light-muted: #ebdfd0;
  --color-ink-dark: #241c16;
  --color-ink-dark-muted: #57483b;

  /* Bordes, radios suaves y foco */
  --border-subtle-dark: rgba(240, 223, 184, 0.34);
  --border-subtle-light: rgba(159, 121, 52, 0.28);
  --focus-ring: #e3c88e;
  --radius-editorial: 12px;
  --radius-arch: 999px 999px 14px 14px;
  --radius-pill: 999px;
}
```

### Matriz de contraste verificada (WCAG 2.1/2.2 AA)
- **Sobre fondo luminoso (`#fdfbf7` / `#faf5ec` / `#f5ecde`):**
  - `--color-ink-dark` (`#241c16`): ~14.5:1 (AAA).
  - `--color-ink-dark-muted` (`#57483b`): ~7.5:1 (AAA).
  - `--color-bronze-700` (`#7a5921`): ~5.4:1 (AA) — Enlaces y acentos dorados sobre marfil.
- **Sobre fondo espresso cálido (`#241c16` / `#2f251d`):**
  - `--color-ink-light` (`#fdfbf7`): ~15:1 (AAA).
  - `--color-ink-light-muted` (`#ebdfd0`): ~11.5:1 (AAA).
  - `--color-champagne-200` (`#f0dfb8`): ~11:1 (AAA).
- **Botón CTA dorado satinado (`--gradient-gold-satin` con texto `#241c16`):** ~5.8:1+ en toda la superficie (AA).

---

## 2. Tipografía esbelta y femenina
- **Display / Titulares (`--font-display`):** `'Cormorant Garamond', Georgia, serif` en pesos ligeros (`300` y `400`) y cursivas elegantes (`italic 300/400`) con interlineado aireado (`1.12`–`1.2`).
- **Cuerpo / UI (`--font-sans`):** `'Plus Jakarta Sans', system-ui, sans-serif` en pesos `300`, `400`, `500`, `600`.
- Escala fluida `clamp()` con máximo `<= 2.5x` el mínimo (WCAG 1.4.4).

---

## 3. Composición, formas suaves y Hero Full-Bleed
- **Hero Full-Bleed (`100dvh`):** Fondo atmosférico cálido a pantalla completa (listo para la fotografía real de Laura) con viñeta suave para contraste AA, `<h1>` esbelto centrado, línea fina dorada (`1px`) y CTA dorado satinado flotando sobre la escena.
- **Header translúcido:** Flota sobre el Hero con fondo espresso translúcido (`backdrop-filter: blur(14px)`) y filete dorado inferior.
- **Formas delicadas:** Esquinas suaves (`12px`), arcos editoriales (`--radius-arch`) en el retrato de Trayectoria, avatares circulares con aro dorado y líneas finas de `1px`.
