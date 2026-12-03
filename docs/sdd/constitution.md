# Constitution — Laura Novoa Music

Principios rectores, restricciones innegociables y estándares de ingeniería y diseño para la landing page oficial de **Laura Novoa Music**.

---

## 1. Principios de marca y autenticidad
- **Cero fabricación comercial:** Está estrictamente prohibido inventar precios, paquetes, duraciones de show, testimonios, nombres de clientes, estadísticas, premios, hoteles o venues no confirmados.
- **Autenticidad visual:** Los espacios destinados a fotografía y vídeo real de Laura Novoa deben construirse como contenedores editoriales preparados para reemplazo directo; nunca sustituir fotos reales por imágenes generadas sin decisión explícita.
- **Tono y posicionamiento:** Comunicación exclusiva, cálida, sofisticada y formal en español e inglés. El valor central es la experiencia emocional de la música en vivo en bodas, no una lista fría de instrumentos.
- **Identidad anti-plantilla:** Evitar estética genérica de bodas (flores vectoriales genéricas, brillos excesivos, degradados estridentes o tarjetas saturadas).

## 2. Restricciones tecnológicas obligatorias
- **Gestor de paquetes:** `pnpm` exclusivamente.
- **Frontend:** React (componentes funcionales y hooks) en **JavaScript puro (`.jsx` / `.js`)**, **sin TypeScript**.
- **Build & Dev:** Vite ya inicializado en la raíz del proyecto (no re-inicializar Vite; migrar/limpiar la plantilla existente en `src/`).
- **Estilos:** **CSS puro** con Custom Properties (`variables.css`), Grid, Flexbox y queries modernas. Prohibido Tailwind CSS, Bootstrap u otros frameworks CSS.
- **Alcance estático:** Sin backend, base de datos, CMS ni dependencias externas innecesarias. Toda dependencia nueva requiere justificación explícita.

## 3. Estándares de diseño y UX (`impeccable`)
- **Modo de superficie (`Persuade`):** Landing page orientada a decisión y contacto por WhatsApp; cada sección debe reforzar deseo, confianza y acción sin fricción.
- **Lujo editorial contenido:** Dorado champán como acento protagonista sobre marfil, negro profundo y tonos cálidos; espacios negativos generosos y jerarquía tipográfica clara.
- **Aprobación visual obligatoria:** Verificar el renderizado real en navegador (desktop, tablet y móvil) con Playwright MCP antes de dar por cerrada cualquier iteración visual.

## 4. Estándares web modernos (`modern-web-guidance`)
- **Accesibilidad WCAG 2.1/2.2 AA:**
  - Contraste mínimo `4.5:1` para texto normal y `3:1` para texto grande (`>= 24px` o `>= 18.66px` bold), iconos y bordes de componentes interactivos.
  - Nunca comunicar estado o significado solo por color.
  - Landmarks semánticos (`<header>`, `<nav>`, `<main>`, `<footer>`), un único `<h1>`, jerarquía secuencial (`h1` → `h2` → `h3`), *skip link* al contenido principal y `<html lang="es|en">` sincronizado con el idioma activo.
  - Indicadores de foco visibles (`:focus-visible` con `outline` + `outline-offset`), soporte para `forced-colors: active` y `prefers-reduced-motion: reduce`.
  - Áreas táctiles mínimas de `24x24px` (y `>= 44x44px` en punteros táctiles `@media (pointer: coarse)`).
- **Rendimiento y Core Web Vitals (LCP, INP, CLS):**
  - Cargar fuentes desde `<head>` con `<link rel="preconnect">` y `<link rel="stylesheet">` (prohibido `@import` dentro de CSS).
  - Reservar dimensiones explícitas (`aspect-ratio`, `width`, `height`) en todos los contenedores multimedia para evitar CLS (`0`).
  - `fetchpriority="high"` y `loading="eager"` únicamente en el recurso LCP del Hero; `loading="lazy"` y `preload="none"` en medios fuera del viewport inicial.
  - Prohibido reproducir vídeo pesado automáticamente con sonido.
- **Responsive moderno:** Usar unidades dinámicas de viewport (`dvh`, `svh`) en el Hero y tipografía fluida con `clamp()` donde el máximo no supere `2.5x` el mínimo (para permitir zoom del navegador hasta 200% según WCAG 1.4.4).

## 5. Flujo de trabajo SDD
1. Ninguna implementación en `src/` comienza sin aprobación explícita de los documentos en `docs/sdd/` y `PRODUCT.md`.
2. Todo cambio debe compilar sin errores (`pnpm build`), pasar `pnpm lint` y validarse visualmente y por consola con Playwright MCP.
