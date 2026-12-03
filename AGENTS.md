# AGENTS.md — Laura Novoa Music

Instrucciones de trabajo para agentes de programación en el repositorio oficial de **Laura Novoa Music** (`lauranovoamusic.com`).

---

## 1. Documentos rectores (SDD)
Antes de proponer cambios o escribir código, consulta la fuente de verdad del proyecto:
- **Contexto de producto:** [PRODUCT.md](./PRODUCT.md)
- **Especificación inicial:** [docs/sdd/00-prompt-maestro.md](./docs/sdd/00-prompt-maestro.md)
- **Constitución y restricciones:** [docs/sdd/constitution.md](./docs/sdd/constitution.md)
- **Especificación funcional:** [docs/sdd/spec.md](./docs/sdd/spec.md)
- **Sistema de diseño:** [docs/sdd/design-system.md](./docs/sdd/design-system.md)
- **Plan técnico:** [docs/sdd/plan.md](./docs/sdd/plan.md)
- **Lista de tareas:** [docs/sdd/tasks.md](./docs/sdd/tasks.md)

---

## 2. Skills obligatorias del proyecto
1. **`impeccable`** ([.agent/skills/impeccable/SKILL.md](./.agent/skills/impeccable/SKILL.md))
   - Rige la dirección artística, craft visual, modo `Persuade`, auditoría (`audit`, `critique`, `polish`) y verificación visual en navegador.
   - Cargar `.agent/skills/impeccable/reference/craft-floor.md` antes de editar UI.
2. **`modern-web-guidance`** ([.agents/skills/modern-web-guidance/SKILL.md](./.agents/skills/modern-web-guidance/SKILL.md))
   - Consultar **primero** antes de implementar HTML/CSS o lógica cliente (accesibilidad WCAG AA, contraste, rendimiento LCP/INP/CLS, imágenes/vídeo, diseño responsive).

---

## 3. Stack y comandos
- **Gestor de paquetes:** `pnpm` (obligatorio; no usar `npm` ni `yarn`).
- **Stack:** React + **JavaScript puro (`.jsx` / `.js`, sin TypeScript)** + Vite + **CSS puro** (sin Tailwind CSS, Bootstrap ni frameworks CSS).
- **Nota de estado actual:** Vite ya está inicializado en la raíz (`develop`). La limpieza de la plantilla TypeScript inicial hacia JavaScript puro forma parte de la Tarea `T1` en `docs/sdd/tasks.md`.

| Comando | Acción |
|---|---|
| `pnpm dev` | Inicia servidor de desarrollo Vite con HMR |
| `pnpm build` | Compila el bundle de producción (`dist/`) |
| `pnpm lint` | Ejecuta ESLint sobre el código fuente |
| `pnpm preview` | Previsualiza el build de producción |

---

## 4. Reglas no negociables
- **Autenticidad:** Nunca inventar precios, paquetes, duraciones, testimonios, clientes, estadísticas o venues no confirmados.
- **Multimedia:** Mientras no existan las fotos/vídeos reales de Laura, usar contenedores editoriales proporcionados listos para reemplazo; nunca sustituir fotos reales por imágenes generadas sin aprobación explícita.
- **Bilingüismo (ES / EN):** Todo texto visible, `aria-label`, `<title>`, `<html lang>` y mensaje prellenado de WhatsApp debe responder al selector de idioma.
- **Conversión oficial:**
  - WhatsApp: `https://wa.me/573006904590?text=<encoded>`
  - Correo: `reservas@lauranovoamusic.com`
  - Instagram: `https://www.instagram.com/lauranovoamusic/`
  - Facebook: `https://www.facebook.com/p/Laura-Novoa-Violinista-100082767642595/`
- **Validación:** Verificar siempre `pnpm build`, `pnpm lint` y revisión visual/consola en Playwright MCP (`desktop`, `tablet`, `mobile`).
