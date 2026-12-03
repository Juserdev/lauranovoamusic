# Functional Specification (`spec.md`) — Laura Novoa Music

## 1. Propósito y usuarios
Landing page bilingüe (**ES / EN**) para **Laura Novoa Music**, orientada principalmente a:
1. **Parejas** que organizan bodas exclusivas y bodas destino en **Cartagena de Indias** (principal) y **Barranquilla** (secundario).
2. **Wedding planners, hoteles y venues** que buscan música en vivo de alto nivel para ceremonias y eventos especiales.

Objetivo principal de conversión: iniciar conversación de disponibilidad y cotización vía **WhatsApp** (`+57 300 690 4590`).

---

## 2. Requisitos funcionales

### RF-01 — Sistema bilingüe (ES / EN)
- Idioma inicial por defecto: **Español (`es`)**.
- Botón selector visible y accesible en la barra de navegación superior (`ES | EN`) implementado con `<button>` nativo y `aria-pressed` / etiqueta clara.
- Al cambiar de idioma:
  - Se actualizan todos los textos visibles de la página, atributos `aria-label`, `alt` descriptivos, `<title>` del documento y el atributo `<html lang="es|en">`.
  - Se actualiza dinámicamente el texto prellenado de los enlaces de WhatsApp al idioma activo.

### RF-02 — Navegación superior (`<header>` + `<nav>`)
- Identidad de marca **Laura Novoa Music** (enlace al inicio `#hero`).
- Enlaces de navegación por anclas suaves hacia secciones clave (Trayectoria, Momentos, Servicios, Galería, Contacto).
- Selector de idioma (`ES / EN`) y CTA discreto de reserva/WhatsApp.
- En móvil: menú accesible y responsive con soporte de teclado (`Esc` para cerrar, foco gestionado, objetivos táctiles `>= 44x44px`).

### RF-03 — Sección Hero (`#hero`)
- Presentación inmediata de **Laura Novoa Music** y su propuesta emocional para bodas en Cartagena de Indias y Barranquilla.
- Titular principal (`<h1>` único en toda la página), subtítulo breve y **CTA principal a WhatsApp**.
- Enlace secundario discreto (ej. explorar formaciones o ver galería).
- Espacio visual protagonista (`aspect-ratio` reservado) preparado para fotografía/recurso editorial principal de Laura (en estado inicial, contenedor editorial elegante sin imagen ficticia).

### RF-04 — Trayectoria artística (`#trayectoria` / `#trajectory`)
- Bloque editorial dedicado a **Laura Novoa** como artista (violinista y cantante), su sensibilidad musical y enfoque personalizado para bodas.
- Espacio para retrato editorial de Laura preparado para fotografía real futura.
- Sin credenciales, premios ni años exactos inventados; redacción auténtica y editable desde el diccionario de contenido.

### RF-05 — Momentos de la boda (`#momentos` / `#moments`)
- Presenta los cuatro momentos clásicos de una celebración:
  1. **Ceremonia** (entrada, votos, momentos solemnes).
  2. **Cóctel** (atmósfera cálida y sofisticada mientras los invitados comparten).
  3. **Recepción / Cena** (acompañamiento envolvente sin invadir la conversación).
  4. **Primer baile** (momento íntimo e inolvidable con interpretación en vivo).
- Cada momento conecta emocionalmente con la música en vivo y orienta hacia la asesoría personalizada por WhatsApp.

### RF-06 — Servicios musicales (`#servicios` / `#services`)
- Presentación editorial de las **5 formaciones confirmadas**:
  1. **Violín solo**
  2. **Violín y voz**
  3. **Violín, piano y voz**
  4. **Violín y chelo**
  5. **Violín y piano**
- Cada servicio muestra: nombre de la formación, descripción de la atmósfera/experiencia que crea, momentos sugeridos de la boda y CTA contextual hacia WhatsApp con mensaje prellenado que menciona la formación elegida.
- **Restricción:** No mostrar precios, paquetes cerrados ni duraciones inventadas.

### RF-07 — Galería audiovisual (`#galeria` / `#gallery`)
- Grilla editorial asimétrica o modular con contenedores de `aspect-ratio` definidos (`4:5`, `16:9`, `3:2`) preparados para fotografías y clips de actuaciones reales futuras.
- Mientras llegan los archivos reales, los espacios se presentan con placeholders editoriales sobrios (etiquetados claramente en código/datos para reemplazo directo, sin fotos de stock genéricas ni imágenes generadas de personas).
- Regla para vídeo futuro: nunca reproducir automáticamente vídeos pesados con sonido; usar `poster`, `controls`, `preload="none"` y `loading="lazy"`.

### RF-08 — Testimonios (`#testimonios` / `#testimonials`)
- Sección diseñada y maquetada para recibir testimonios reales de parejas y *wedding planners*.
- Estado inicial honesto: mientras se recopilan las reseñas reales, mostrar un bloque elegante de invitación/espacio reservado o estructura lista para poblar (sin nombres ficticios, sin citas inventadas ni estrellas falsas).

### RF-09 — Llamado a la acción final (`#contacto` / `#contact`)
- Cierre emocional invitando a conversar con Laura sobre la música de su boda o evento en Cartagena o Barranquilla.
- **CTA principal a WhatsApp** + enlace directo a correo (`mailto:reservas@lauranovoamusic.com`).

### RF-10 — Conversión mediante WhatsApp y botón flotante móvil
- Formato oficial: `https://wa.me/573006904590?text=<mensaje_url_encoded>` con `target="_blank"` y `rel="noopener noreferrer"`.
- Mensajes prellenados por idioma:
  - **ES:** *"Hola Laura, me gustaría solicitar información y cotización para la música en vivo de mi boda/evento."* (y variante por servicio cuando aplica).
  - **EN:** *"Hello Laura, I would like to request information and a quote for live music at my wedding/event."*
- Botón flotante discreto en dispositivos móviles (`@media (max-width: 768px)` o visible tras scroll) que no tape contenido crítico ni enlaces del footer.

### RF-11 — Footer (`<footer>`)
- Marca **Laura Novoa Music** y cobertura geográfica real: **Cartagena de Indias (principal) y Barranquilla, Colombia**.
- Canales oficiales confirmados con hipervínculos:
  - WhatsApp: `+57 300 690 4590`
  - Correo: `reservas@lauranovoamusic.com`
  - Instagram: `https://www.instagram.com/lauranovoamusic/`
  - Facebook: `https://www.facebook.com/p/Laura-Novoa-Violinista-100082767642595/`

### RF-12 — SEO local y metadatos
- `<title>`, `<meta name="description">`, Open Graph básico y datos estructurados JSON-LD (`MusicGroup` / `Person` / `LocalBusiness` de música para bodas en Cartagena de Indias y Barranquilla) sin datos ficticios.

---

## 3. Criterios de aceptación verificables
1. **Identidad y valor:** En los primeros 5 segundos (viewport inicial desktop `1440x900` y móvil `390x844`), se identifican **Laura Novoa Music**, la propuesta emocional para bodas en Cartagena/Barranquilla y el CTA de WhatsApp sin scroll.
2. **Bilingüismo completo:** Al pulsar el botón `ES / EN`, el 100% de la interfaz, `<html lang>`, `<title>` y enlaces de WhatsApp cambian inmediatamente sin recargar ni errores de consola.
3. **Servicios completos:** Las 5 formaciones aparecen claramente diferenciadas, sin precios ni duraciones inventadas, cada una con enlace WhatsApp correctamente codificado (`encodeURIComponent`).
4. **Honestidad de contenido:** Cero testimonios ficticios, cero métricas inventadas y cero imágenes de stock ajenas a la artista.
5. **Canales verificados:** WhatsApp (`573006904590`), correo (`reservas@lauranovoamusic.com`), Instagram y Facebook abren correctamente con atributos seguros.
6. **Responsive y cero overflow:** Sin desbordamiento horizontal (`scrollWidth <= innerWidth`) en `375px`, `768px`, `1024px` y `1440px`.
7. **Calidad técnica:** `pnpm build` y `pnpm lint` pasan con 0 errores; 0 errores en consola y 0 recursos rotos en Playwright MCP; contraste WCAG AA cumplido.
