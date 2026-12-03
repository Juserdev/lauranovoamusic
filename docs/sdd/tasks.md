# Implementation Tasks (`tasks.md`) — Laura Novoa Music

Lista ordenada y verificable de tareas para construir la landing page una vez aprobada la documentación SDD.

---

## Fase A — Limpieza de plantilla base y migración a JavaScript puro
- [ ] **T1. Limpiar plantilla Vite y migrar a JS puro:**
  - Eliminar `src/App.tsx`, `src/main.tsx`, `src/App.css` y assets de plantilla (`src/assets/hero.png`, `react.svg`, `vite.svg`).
  - Eliminar `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.
  - Actualizar `index.html` para cargar `/src/main.jsx`, fuentes Google (`Cormorant Garamond` y `Plus Jakarta Sans` con `preconnect`), metadatos base y JSON-LD.
  - Actualizar `package.json` (`"build": "vite build"`) y `eslint.config.js` para `**/*.{js,jsx}` (manteniendo `react-hooks` y `react-refresh`).
  - Verificar que `pnpm build` y `pnpm lint` pasan sobre un `App.jsx` mínimo.

## Fase B — Base de diseño, datos bilingües y utilidades
- [ ] **T2. Configurar tokens y estilos globales (`src/styles/tokens.css`, `src/styles/global.css`):**
  - Implementar paleta exacta de `design-system.md`, escala tipográfica `clamp()`, reset CSS, `.skip-link`, `:focus-visible`, `.visually-hidden`, `@media (prefers-reduced-motion: reduce)` y `@media (forced-colors: active)`.
- [ ] **T3. Crear capa de datos y contexto bilingüe (`src/data/contact.js`, `src/data/content.js`, `src/context/LanguageContext.jsx`):**
  - Configurar datos oficiales (WhatsApp `573006904590`, `reservas@lauranovoamusic.com`, Instagram, Facebook) y helper `buildWhatsAppUrl`.
  - Redactar copy editorial completo y auténtico en español (`es`) e inglés (`en`) sin precios, reseñas ni datos inventados.
  - Conectar sincronización de `<html lang>` y `document.title`.

## Fase C — Construcción de secciones y componentes
- [ ] **T4. Header y navegación (`src/components/Header/`):**
  - Barra fija/limpia con marca, enlaces de sección, botón selector `ES | EN` y menú móvil accesible con teclado (`Esc`, `aria-expanded`).
- [ ] **T5. Hero (`src/components/Hero/`):**
  - `<h1>` único, propuesta emocional, CTA principal a WhatsApp, enlace secundario y slot visual editorial (`aspect-ratio` reservado).
- [ ] **T6. Trayectoria artística y Momentos de la boda (`src/components/Trajectory/`, `src/components/Moments/`):**
  - Bloque editorial de Laura Novoa + slot retrato `4:5`.
  - Bloque de los 4 momentos clásicos (*Ceremonia, Cóctel, Recepción/Cena, Primer baile*).
- [ ] **T7. Servicios musicales (`src/components/Services/`):**
  - Presentación de las 5 formaciones (*Violín solo*, *Violín y voz*, *Violín, piano y voz*, *Violín y chelo*, *Violín y piano*) con CTA WhatsApp contextual por formación.
- [ ] **T8. Galería audiovisual y Testimonios (`src/components/Gallery/`, `src/components/Testimonials/`):**
  - Contenedores editoriales proporcionados para fotos y vídeos futuros.
  - Sección de testimonios preparada para reseñas reales (sin contenido inventado).
- [ ] **T9. Llamado a la acción final, Footer y Botón flotante móvil (`src/components/FinalCta/`, `src/components/Footer/`, `src/components/FloatingWhatsApp/`, `src/components/Icons/`):**
  - Cierre emocional con WhatsApp + correo.
  - Footer con cobertura geográfica (Cartagena de Indias y Barranquilla) y logos/enlaces de Instagram, Facebook, WhatsApp y correo.
  - Botón flotante discreto de WhatsApp en móviles.

## Fase D — Validación técnica, accesibilidad y visual
- [ ] **T10. Verificación de build y lint:** Ejecutar `pnpm build` y `pnpm lint` sin errores.
- [ ] **T11. Validación en vivo con Playwright MCP:**
  - Revisar consola (0 errores) y red (0 404).
  - Verificar cambio de idioma `ES <-> EN` y enlaces externos.
  - Comprobar diseño responsive y cero scroll horizontal en `390x844`, `768x1024` y `1440x900`.
