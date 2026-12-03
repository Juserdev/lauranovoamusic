# Creación de sistema SDD para landing page de lauranovoamusic.com
## Prompt maestro — Laura Novoa Music

### 1. Contexto del proyecto
Quiero desarrollar una landing page profesional para Laura Novoa Music, una marca personal dedicada a ofrecer servicios musicales en vivo para bodas, matrimonios y eventos especiales.
El proyecto se desarrollará desde cero utilizando Antigravity como agente de programación. Antes de implementar la web, debemos definir los requisitos, la dirección artística, la arquitectura y los criterios de aceptación mediante una metodología SDD (Spec-Driven Development).
Este documento es una especificación inicial en evolución. No debes asumir que las decisiones pendientes ya están tomadas ni comenzar la implementación definitiva sin completar la fase de descubrimiento y planificación.

### 2. Objetivo comercial
La landing page debe posicionar a Laura Novoa Music como una opción musical premium para bodas y eventos exclusivos, principalmente en Cartagena de Indias, Colombia, y secundariamente en Barranquilla.
La web debe transmitir que la música en vivo puede transformar una boda, acompañar sus momentos importantes y ayudar a las parejas a crear recuerdos memorables.
No se trata únicamente de mostrar instrumentos o enumerar servicios. La comunicación debe centrarse en la experiencia emocional, la elegancia, la personalización y el valor de contar con una artista musical durante una celebración.
El objetivo principal de conversión es conseguir solicitudes de información y cotización mediante WhatsApp.

### 3. Público objetivo
El público prioritario está compuesto por:
- Parejas que organizan bodas y matrimonios de nivel adquisitivo medio-alto y alto.
- Personas que buscan música en vivo elegante para celebraciones especiales.
- Wedding planners y organizadores de bodas.
- Hoteles, venues y organizadores de eventos exclusivos.
Debemos confirmar posteriormente cuál de estos segmentos tiene prioridad comercial y qué características diferencian a Laura de otros proveedores musicales.

### 4. Servicios musicales
La web debe contemplar los siguientes servicios:
1. Violín solo.
2. Violín y voz.
3. Violín, piano y voz.
4. Violín y chelo.
5. Violín y piano.
La presentación definitiva de estos servicios está pendiente de definición. No inventes precios, paquetes comerciales, duración de las actuaciones ni características que no hayan sido confirmadas.

### 5. Dirección visual
La web debe transmitir lujo contemporáneo, elegancia, sofisticación y sensibilidad artística.
La dirección creativa inicial contempla:
- Paleta de colores basada en dorado champán, marfil, negro profundo y tonos cálidos.
- Tipografía editorial refinada, con una serif protagonista para los titulares y una sans serif legible para los textos funcionales.
- Fotografías protagonistas y composiciones con espacios negativos generosos.
- Jerarquía visual clara y composición editorial cuidada.
- Animaciones discretas y transiciones fluidas.
- Detalles visuales elegantes, sin efectos metálicos excesivos ni elementos decorativos innecesarios.
- Diseño responsive con especial atención a los dispositivos móviles.
El resultado no debe parecer una plantilla genérica de bodas ni una web corporativa convencional.
La estética debe construirse alrededor de Laura como artista y de las emociones asociadas a la música en vivo.
La paleta, las tipografías, las referencias visuales y los componentes definitivos deberán documentarse en el sistema de diseño antes de cerrar la implementación.

### 6. Material audiovisual
Disponemos de fotografías y vídeos de Laura, aunque todavía debemos revisar el material concreto que puede utilizarse.
La selección de recursos debe priorizar material auténtico de la artista y sus actuaciones.
Antes de incorporar imágenes o vídeos:
- Inspecciona los recursos disponibles.
- Identifica los archivos adecuados para cada sección.
- Comprueba la calidad, orientación y proporciones de las imágenes.
- Optimiza los recursos para reducir los tiempos de carga.
- Evita reproducir vídeos pesados automáticamente con sonido.
- No inventes actuaciones, clientes, lugares ni resultados comerciales.
- No sustituyas fotografías reales por imágenes generadas sin una decisión explícita.
La selección definitiva del material para el hero, la galería y las secciones de servicios está pendiente.

### 7. Estructura preliminar de la landing page
La siguiente estructura es una hipótesis de trabajo que debe validarse durante el descubrimiento.
- **Hero:** Debe presentar inmediatamente a Laura Novoa Music, comunicar su propuesta de valor y mostrar una fotografía o un recurso audiovisual destacado. Debe incluir un titular emocional, un texto breve que explique la propuesta musical y un CTA visible para contactar por WhatsApp.
- **Experiencias y momentos de la boda:** Debe comunicar cómo la música en vivo acompaña los momentos importantes de una celebración. Los momentos específicos que se destacarán están pendientes de confirmación.
- **Servicios musicales:** Debe presentar las cinco formaciones musicales mediante una composición visual elegante y descripciones claras. La estructura puede organizarse mediante tarjetas, bloques editoriales o una composición más visual, según el material disponible y la dirección artística definitiva.
- **Galería audiovisual:** Debe mostrar fotografías y, cuando sea pertinente, vídeos de actuaciones reales. La galería debe aportar credibilidad, reforzar la identidad premium y permitir que los visitantes perciban la calidad de la experiencia musical.
- **Testimonios y confianza:** Se podrán incluir testimonios reales, experiencia profesional y colaboraciones verificables. No inventes reseñas, nombres de clientes, estadísticas ni credenciales. Si no existe material suficiente, propón una alternativa de diseño que no dependa de información ficticia.
- **Llamado a la acción final:** Debe invitar al visitante a conversar con Laura sobre la música de su boda o evento. El CTA debe enlazar a WhatsApp y utilizar un mensaje inicial apropiado para solicitar información sobre disponibilidad y cotización.
- **Footer:** Debe incluir la identidad de Laura Novoa Music, los canales de contacto confirmados, las redes sociales disponibles y la cobertura geográfica real. No inventes datos de contacto ni perfiles sociales.

### 8. Conversión mediante WhatsApp
WhatsApp será el canal principal de conversión.
La experiencia debe facilitar que una pareja interesada pueda iniciar una conversación sin tener que buscar manualmente los datos de contacto.
Debemos definir posteriormente:
- El número comercial.
- El texto inicial del mensaje.
- La ubicación de los CTA.
- Si el mensaje debe incluir información como la fecha, ciudad o formación musical deseada.
- Si conviene disponer de un botón flotante en móviles.
Los enlaces deben implementarse correctamente mediante el formato oficial de WhatsApp y codificación URL adecuada.

### 9. Stack tecnológico obligatorio
La implementación debe utilizar exclusivamente la siguiente base tecnológica:
- Antigravity como agente de desarrollo.
- pnpm como gestor de paquetes obligatorio.
- React para construir la interfaz.
- JavaScript, sin TypeScript.
- Vite como herramienta de desarrollo y compilación.
- CSS puro para los estilos.
No utilices Tailwind CSS, Bootstrap ni otros frameworks CSS.
No incorpores una base de datos, un backend, un CMS ni servicios externos innecesarios. El alcance inicial es una landing page estática con contenido local y enlaces de contacto.
Las dependencias adicionales deben justificarse por una necesidad concreta del proyecto y aprobarse durante la planificación.

### 10. Metodología SDD
Antes de implementar la web, desarrolla un proceso de Spec-Driven Development.
La estructura documental propuesta incluye:
- `constitution.md`: principios, restricciones y estándares de calidad.
- `spec.md`: requisitos funcionales, usuarios, contenido y criterios de aceptación.
- `design-system.md`: dirección artística, tokens visuales y reglas de composición.
- `plan.md`: arquitectura técnica y estrategia de implementación.
- `tasks.md`: tareas pequeñas, ordenadas y verificables.
- `AGENTS.md`: instrucciones de trabajo para el agente, cuando corresponda a la estructura elegida.
La estructura exacta de archivos deberá adaptarse a las convenciones de Antigravity y a las necesidades reales del proyecto.
No dupliques instrucciones innecesariamente entre documentos.
El proceso debe seguir estas fases:
1. Descubrimiento y aclaración de requisitos.
2. Definición del posicionamiento y la experiencia.
3. Especificación funcional.
4. Definición del sistema de diseño.
5. Planificación técnica.
6. Descomposición en tareas.
7. Implementación progresiva.
8. Validación funcional, visual y técnica.
Si falta información relevante, formula preguntas concretas y propone alternativas razonables. No bloquees todo el proceso por detalles secundarios, pero no inventes información comercial ni tomes decisiones importantes sin justificarlas.

### 11. Skills para Antigravity
La skill obligatoria instalada para este proyecto es `GoogleChrome/modern-web-guidance`, cuyos estándares técnicos y de rendimiento deben aplicarse en la planificación y en el desarrollo.
También debemos crear una skill propia para Laura Novoa Music que documente las reglas de diseño premium específicas de la marca.
La skill personalizada deberá contemplar:
- Identidad visual y dirección artística.
- Composición editorial.
- Jerarquía tipográfica.
- Uso refinado del dorado.
- Tratamiento de fotografía y vídeo.
- Componentes reutilizables.
- Diseño responsive.
- Microinteracciones y animaciones.
- Accesibilidad y rendimiento.
- Patrones visuales que deben evitarse.
Antes de instalar cualquier skill externa adicional, revisa su procedencia, instrucciones, compatibilidad y posibles dependencias.

### 12. Calidad y criterios de aceptación
La implementación deberá evaluarse según los siguientes criterios:
- La identidad de Laura Novoa Music se comprende desde el primer contacto visual.
- La web comunica el valor emocional de la música en vivo para bodas.
- Los cinco servicios están presentados correctamente.
- Los CTA principales permiten iniciar una conversación por WhatsApp.
- La composición visual mantiene coherencia con la dirección artística premium.
- La interfaz funciona en móviles, tabletas y escritorio.
- Las imágenes y los vídeos están optimizados.
- La navegación y los enlaces funcionan correctamente.
- El contenido es semánticamente estructurado y accesible.
- Los metadatos básicos y la información geográfica favorecen el SEO local.
- No existen errores relevantes en consola ni fallos de compilación.
- No se utilizan testimonios, precios, credenciales o datos comerciales inventados.
Los criterios deben convertirse en comprobaciones verificables dentro de la especificación definitiva.

### 13. Instrucción inicial para el agente
Actúa como un equipo de trabajo especializado en dirección de arte digital, diseño frontend premium, conversión y arquitectura web.
Tu primera tarea no es programar la landing page.
Primero debes revisar este documento, identificar los requisitos confirmados, separar las decisiones pendientes y proponer las preguntas necesarias para completar el descubrimiento.
Después, debes ayudar a desarrollar la documentación SDD y las skills pertinentes para Antigravity.
Solo cuando la especificación y el plan estén suficientemente definidos podrás comenzar la implementación.
Durante todo el proceso, prioriza la calidad visual, la autenticidad de la marca, la facilidad de contacto, el rendimiento y la coherencia con el posicionamiento premium de Laura Novoa Music.
No improvises una plantilla genérica, no añadas funcionalidades sin justificación y no confundas una interfaz visualmente atractiva con una experiencia comercial eficaz.

Estado del documento: especificación inicial. Pendiente de completar el descubrimiento, validar el contenido y aprobar la dirección artística definitiva.
