# Technical Plan (`plan.md`) — Laura Novoa Music

Estrategia técnica para transformar el proyecto Vite + React ya inicializado en `develop` en la landing page oficial de **Laura Novoa Music** con **JavaScript puro (sin TypeScript)** y **CSS puro**.

> **Nota crítica:** Vite ya está inicializado y corriendo en `localhost`. No se debe re-ejecutar `create vite`. La transición a JavaScript puro se realiza limpiando los archivos `.ts`/`.tsx` y `tsconfig*.json` del starter actual y actualizando `index.html`, `eslint.config.js` y `package.json` (solo scripts/devDependencies innecesarias de TS si aplica, sin romper `pnpm`).

---

## 1. Arquitectura de archivos propuesta (`src/`)

```text
lauranovoamusic/
├── index.html                  # Fuentes Google (preconnect + link), metadatos SEO local, JSON-LD
├── eslint.config.js            # Config ESLint adaptada a JS/JSX (sin typescript-eslint)
├── package.json                # Scripts pnpm dev / build (vite build) / lint / preview
├── PRODUCT.md
├── AGENTS.md
├── docs/sdd/
└── src/
    ├── main.jsx                # Punto de entrada React (importa tokens.css, global.css, App.jsx)
    ├── App.jsx                 # Composición principal + LanguageProvider
    ├── context/
    │   └── LanguageContext.jsx # Estado global ES/EN + sincronización <html lang> y document.title
    ├── data/
    │   ├── contact.js          # WhatsApp (573006904590), email, Instagram, Facebook, helper URL
    │   └── content.js          # Diccionario bilingüe completo (es / en) para todas las secciones
    ├── styles/
    │   ├── tokens.css          # Variables de color, tipografía, espaciado, radios, transiciones
    │   └── global.css          # Reset moderno, skip-link, focus-visible, utilidades, forced-colors, reduced-motion
    └── components/
        ├── Header/             # Header.jsx + Header.css (navegación, selector ES/EN, menú móvil)
        ├── Hero/               # Hero.jsx + Hero.css (H1, propuesta emocional, CTA WhatsApp, slot visual)
        ├── Trajectory/         # Trajectory.jsx + Trajectory.css (historia artística + slot retrato)
        ├── Moments/            # Moments.jsx + Moments.css (Ceremonia, Cóctel, Recepción/Cena, Primer baile)
        ├── Services/           # Services.jsx + Services.css (5 formaciones + CTA WhatsApp por servicio)
        ├── Gallery/            # Gallery.jsx + Gallery.css (slots editoriales 4:5 / 3:2 / 16:9 listos para media real)
        ├── Testimonials/       # Testimonials.jsx + Testimonials.css (espacio estructurado sin reseñas ficticias)
        ├── FinalCta/           # FinalCta.jsx + FinalCta.css (cierre emocional + WhatsApp + correo)
        ├── Footer/             # Footer.jsx + Footer.css (marca, Cartagena/Barranquilla, redes sociales, contacto)
        ├── FloatingWhatsApp/   # FloatingWhatsApp.jsx + FloatingWhatsApp.css (botón flotante móvil discreto)
        └── Icons/              # SocialIcons.jsx (SVGs limpios inline con aria-hidden / title accesible)
```

---

## 2. Estrategia de internacionalización (ES / EN)
- `LanguageContext.jsx` mantiene `lang` (`'es'` por defecto, `'en'` alternativo), permite alternar con `toggleLang()` o `setLang('es' | 'en')` y actualiza en `useEffect`:
  - `document.documentElement.lang = lang`
  - `document.title = content[lang].meta.title`
  - Opcionalmente persiste preferencia en `localStorage` de forma segura (`try/catch`).
- `buildWhatsAppUrl(message)` en `src/data/contact.js` construye `https://wa.me/573006904590?text=${encodeURIComponent(message)}`.

---

## 3. Estrategia de estilos (CSS puro)
- **Cero frameworks CSS.**
- Un archivo `tokens.css` centraliza la paleta, escala tipográfica y espaciados definidos en `design-system.md`.
- Cada componente importa su propio `.css` modular (sin colisiones de nombres mediante prefijos semánticos por bloque, ej. `.hero-section`, `.service-card`, `.site-footer`).
- Uso de `dvh` en Hero, `clamp()` para tipografía fluida, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)` y `@media (pointer: coarse)` para objetivos táctiles.

---

## 4. Limpieza de la plantilla base de Vite
- Eliminar archivos de ejemplo del starter: `src/App.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `src/main.tsx`, `src/App.tsx`.
- Eliminar configuración TypeScript (`tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`) y actualizar `package.json` (`"build": "vite build"`) y `eslint.config.js` para `**/*.{js,jsx}` con `react-hooks` y `react-refresh`.
- Verificar que `index.html` apunte a `/src/main.jsx` y mantenga HMR funcionando sin errores.

---

## 5. Estrategia de validación
1. **Compilación y lint:** `pnpm build` y `pnpm lint` con 0 errores.
2. **Validación en vivo con Playwright MCP (sobre servidor local de Vite):**
   - Navegar a `http://localhost:5173`.
   - Revisar `browser_console_messages` y `browser_network_requests` (0 errores, 0 404).
   - Probar cambio de idioma `ES -> EN -> ES` y verificar actualización de textos y `<html lang>`.
   - Verificar enlaces de WhatsApp (`wa.me/573006904590`), correo (`mailto:reservas@lauranovoamusic.com`), Instagram y Facebook.
   - Capturas y comprobación responsive en `390x844` (móvil), `768x1024` (tablet) y `1440x900` (desktop), verificando `scrollWidth <= innerWidth`.
3. **Documentación actualizada (`Context7 MCP`):** Consultar documentación de React 19 / Vite si se requiere verificar APIs específicas durante la implementación.
