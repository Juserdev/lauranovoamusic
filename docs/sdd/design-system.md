# Design System (`design-system.md`) — Laura Novoa Music

Sistema de diseño editorial para **Laura Novoa Music**. Dirección: **lujo editorial contemporáneo en tonos dorados** — dorado champán contenido como acento protagonista sobre marfil, negro profundo y tonos cálidos, con espacios negativos generosos y cero efectos metálicos estridentes.

---

## 1. Paleta de color y contraste WCAG AA

### Tokens de color (`src/styles/tokens.css`)
```css
:root {
  /* Superficies oscuras (Negro profundo & obsidiana cálida) */
  --color-obsidian-950: #0d0c0a;   /* Fondo Hero / Footer / Secciones nocturnas */
  --color-obsidian-900: #161411;   /* Tarjetas oscuras / Superficie elevada */
  --color-obsidian-800: #211d18;   /* Bordes sutiles / Superficie hover oscura */

  /* Superficies claras (Marfil & lino cálido) */
  --color-ivory-50: #faf6ee;       /* Fondo editorial principal claro */
  --color-ivory-100: #f3ece0;      /* Superficie secundaria / Tarjetas claras */
  --color-ivory-200: #e5dbc9;      /* Divisores sutiles en claro */

  /* Acentos dorados (Dorado champán contenido) */
  --color-champagne-300: #e6d1a7;  /* Hover / brillo suave en fondo oscuro */
  --color-champagne-400: #d6b982;  /* Acento protagonista en fondo oscuro */
  --color-champagne-500: #c5a365;  /* Relleno CTA / líneas editoriales */
  --color-bronze-700: #7a5e2e;     /* Dorado oscuro accesible para texto/eyebrows sobre marfil */

  /* Tintas de texto */
  --color-ink-light: #faf6ee;      /* Texto principal sobre oscuro */
  --color-ink-light-muted: #d6cdc0;/* Texto secundario sobre oscuro */
  --color-ink-dark: #161411;       /* Texto principal sobre marfil */
  --color-ink-dark-muted: #4a4235; /* Texto secundario sobre marfil */

  /* Bordes y estado */
  --border-subtle-dark: rgba(214, 185, 130, 0.28);
  --border-subtle-light: rgba(122, 94, 46, 0.28);
  --focus-ring: #d6b982;
}
```

### Matriz de contraste verificada (WCAG 2.1/2.2 AA)
- **Sobre fondo oscuro (`#0d0c0a` / `#161411`):**
  - `--color-ink-light` (`#faf6ee`): ~18:1 (AAA) — Texto principal y titulares.
  - `--color-ink-light-muted` (`#d6cdc0`): ~12:1 (AAA) — Subtítulos y descripciones.
  - `--color-champagne-400` (`#d6b982`): ~9.3:1 (AAA) — Eyebrows, iconos, enlaces y bordes activos.
- **Sobre fondo marfil (`#faf6ee` / `#f3ece0`):**
  - `--color-ink-dark` (`#161411`): ~17:1 (AAA) — Titulares y cuerpo de texto.
  - `--color-ink-dark-muted` (`#4a4235`): ~9.4:1 (AAA) — Descripciones secundarias.
  - `--color-bronze-700` (`#7a5e2e`): ~5.2:1 (AA) — Eyebrows, etiquetas y enlaces dorados sobre claro.
  - *(Regla estricta: nunca usar `--color-champagne-400` ni `--color-champagne-500` para texto pequeño sobre marfil).*
- **Botón CTA principal dorado (`--color-champagne-500` `#c5a365` con texto `--color-obsidian-950` `#0d0c0a`):** ~7.8:1 (AAA).
- **Forced Colors Mode:** Definir `@media (forced-colors: active)` usando palabras clave del sistema (`Canvas`, `CanvasText`, `LinkText`, `Highlight`, `ButtonText`) y `outline` visible en lugar de depender de sombras o fondos.

---

## 2. Tipografía editorial

- **Display / Titulares (`--font-display`):** `'Cormorant Garamond', Georgia, serif` (pesos `400`, `500`, `600`, cursiva `400` para énfasis poéticos breves).
- **Cuerpo / UI (`--font-sans`):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` (pesos `400`, `500`, `600`) — limpia, moderna y muy legible en móvil.
- **Carga de fuentes:** En `index.html` mediante `<link rel="preconnect">` a `fonts.googleapis.com` y `fonts.gstatic.com` + `<link rel="stylesheet">` con `display=swap`. Prohibido `@import` en CSS.

### Escala tipográfica fluida (máximo `<= 2.5x` mínimo para cumplir WCAG 1.4.4)
```css
:root {
  --text-hero: clamp(2.25rem, 1.5rem + 3.2vw, 4.5rem);      /* 36px -> 72px */
  --text-h2: clamp(1.75rem, 1.25rem + 2vw, 3rem);          /* 28px -> 48px */
  --text-h3: clamp(1.25rem, 1.05rem + 0.8vw, 1.75rem);     /* 20px -> 28px */
  --text-lead: clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem);/* 17px -> 20px */
  --text-body: 1rem;                                        /* 16px base */
  --text-sm: 0.875rem;                                      /* 14px */
  --text-eyebrow: 0.75rem;                                  /* 12px uppercase, letter-spacing 0.18em */
}
```

---

## 3. Espaciado, ritmo y layout
- **Contenedor máximo:** `--container-max: 75rem` (`1200px`) con padding lateral fluido `clamp(1.25rem, 4vw, 3rem)`.
- **Ritmo vertical entre secciones:** `clamp(4.5rem, 8vw, 8.5rem)` — respiración editorial generosa.
- **Alternancia tonal:** Ritmo editorial equilibrado entre secciones oscuras (`#0d0c0a`, Hero y Cierre/Footer) y secciones cálidas en marfil (`#faf6ee` / `#f3ece0`, Trayectoria, Momentos, Servicios, Galería, Testimonios) separadas por líneas finas de `1px` en dorado sutil.
- **Contenedores multimedia (anti-CLS):**
  - Hero visual: `aspect-ratio: 4 / 5` en móvil y `4 / 5` o `16 / 10` en desktop según composición.
  - Trayectoria (retrato): `aspect-ratio: 4 / 5`.
  - Galería: mezcla editorial `4 / 5`, `3 / 2` y `16 / 9`.
  - Placeholders iniciales: marcos elegantes con borde `1px solid`, proporción real, icono minimalista o etiqueta editorial discreta (sin imágenes falsas).

---

## 4. Componentes e interacción
- **Botón CTA primario (`.btn-primary`):** Relleno dorado champán sólido (`#c5a365`), texto oscuro (`#0d0c0a`), `border-radius: 999px` o esquinas suaves (`2px` editorial), `min-block-size: 48px`, transición suave de color y elevación sutil (`0.25s ease`).
- **Botón CTA secundario / Ghost (`.btn-secondary`):** Borde `1px solid`, fondo transparente, texto e icono de alto contraste.
- **Botón de idioma (`ES | EN`):** `<button>` nativo accesible con estado activo claro (subrayado dorado + contraste AA, nunca solo color).
- **Foco visible:**
  ```css
  :where(a, button):focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 3px;
  }
  ```
- **Movimiento discreto:** Transiciones cortas (`200ms–400ms cubic-bezier(0.22, 1, 0.36, 1)`) y `@media (prefers-reduced-motion: reduce)` que desactiva animaciones de entrada/desplazamiento.

---

## 5. Patrones visuales prohibidos
- Degradados metálicos estridentes, destellos o texturas doradas brillantes tipo plantilla.
- Sombras pesadas difuminadas o bordes redondeados exagerados tipo tarjeta genérica SaaS.
- Texto dorado claro sobre fondo blanco/marfil.
- Carruseles automáticos agresivos o vídeos con `autoplay` con sonido.
