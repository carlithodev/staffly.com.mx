# Staffly — Sitio web oficial

Sitio público de **Staffly**, agencia de software. Objetivo: que nos conozcan más personas.
Debe verse **moderno, dinámico y profesional**.

---

## Qué vende Staffly

Los 7 submenús de Soluciones (lista de Ian, 2026-11-26). **Todo el copy del sitio sale de aquí** — no inventar servicios
ni prometer nada que no esté en esta lista.

### 🤖 Agentes IA & Automatizaciones
(Antes "Agentes IA"; Ian lo amplió y renombró el 2026-11-25.) Son dos cosas:
- **Agentes IA** para el negocio del cliente: chatbots y agentes que atienden, responden y resuelven sin
  intervención humana. Aquí entra **E-ffly**.
- **Automatizaciones** para cualquier negocio: no son un bot ni un agente, sino un **motor interno** que puede
  mandar y revisar mensajes por correo, por WhatsApp o en el propio sistema, llevar checklist de tareas, etc.

### 🗂️ ERP & CRM
(Nuevo, 2026-11-26.) **Falta la descripción de Ian.** Por ahora el menú dice lo que ya estaba en Software a
medida: gestión de ventas, clientes, inventarios y administración.

### 📱 Apps
Aplicaciones móviles para llevar la operación al teléfono.

### 💻 Software a medida
Sistemas personalizados según la operación del cliente: gestión de ventas, contratos, clientes,
inventarios, administración, dashboards, apps de escritorio, etc.

### 🌐 Desarrollo web
(Antes "Desarrollo web y plataformas"; las plataformas ahora tienen su propio submenú.) Sitios web,
landing pages y experiencias responsive.

### 🛒 E-commerce
(Nuevo, 2026-11-26.) **Falta la descripción de Ian.** Por ahora: tiendas en línea con pasarela de pago
(lo que ya decía Desarrollo web).

### ☁️ SaaS & Plataformas digitales
(Nuevo, 2026-11-26.) **Falta la descripción de Ian.** Por ahora: plataformas completas, gestión de
usuarios y paneles administrativos (lo que ya decía Desarrollo web y plataformas).

### Ya no tienen submenú (2026-11-26)
Ian rehízo la lista y estos salieron del menú. **Falta saber si se siguen ofreciendo**; mientras, no se
quita nada de lo ya publicado (la page 3 del home menciona APIs).
- **APIs:** servicios y endpoints propios para que los sistemas del cliente hablen entre sí.
- **Digitalización y automatización de procesos:** pasar papel, Excel y WhatsApp a flujos digitales.
- **Integraciones:** conectar bases de datos, APIs, pagos, autenticación y servicios externos.

### Nav del sitio

Decidido 2026-10-09. No volver a los nombres genéricos:

| Label | En vez de | Por qué |
|---|---|---|
| **Soluciones** (dropdown con los 7 servicios) | Servicios | Habla del problema del cliente, no de la tarea técnica |
| **Casos de éxito** | Proyectos | Implica resultado; "proyectos" solo implica que trabajaste |
| **E-ffly** (2026-11-24) | — | El agente propio; lleva a su sección del home (`/e-ffly`) |
| **Metodología** (dropdown con las 7 etapas) | Cómo trabajamos | Suena a empresa con proceso documentado, no a freelancer explicándose |
| **Nosotros** | — | Se queda |
| **Cotizar proyecto** (CTA) | — | Se queda |

### Rutas (regla de Ian, 2026-11-24)

**Todas las rutas van limpias, sin `#`, y en inglés. Solo las rutas: lo que se lee en la página sigue
en español.** Aplica a todo lo que se agregue: páginas, secciones y sub-secciones. Minúsculas y guiones.

| Ruta | Qué es |
|---|---|
| `/` | Home (a donde lleva el logo) |
| `/why-staffly` · `/process` · `/technologies` | Pages 2, 3 y 4 del home |
| `/work` · `/work/facesync` · `/work/pixelsound` | Casos de éxito (page 5) y cada caso |
| `/e-ffly` · `/e-ffly/how-it-adapts` | Page 6 y su segunda mitad |
| `/about` | Nosotros (page 7) |
| `/contact` | Cuéntanos tu idea (page 8); ahí llevan las preguntas que cierran los dos paneles |
| `/privacy` | Aviso de privacidad |
| `/solutions/<slug>` | Existen las 7: `ai-agents`, `erp-crm`, `apps`, `custom-software`, `web-development`, `ecommerce` y `saas-platforms` |
| `/methodology/<etapa>` | Existen las 7: `analysis`, `architecture`, `development`, `integration`, `infrastructure`, `testing` y `launch` (son los `id` de `method.ts`) |
| `/demo` | No existe: **Solicitar Demo** lleva a `/contact` (Ian, 2026-11-27) |

Cómo funciona una sección del home con ruta propia:

- `src/lib/sections.ts` (`SECTION_PATHS`) es la única lista. `next.config.ts` hace un *rewrite* de cada una
  a `/` (misma página, mismo HTML) y el elemento destino lleva `data-section="/la-ruta"`.
- **Sección nueva:** agregar la ruta a `SECTION_PATHS` + `data-section` en su contenedor. Nada más.
- Si después una de esas rutas se vuelve página propia, la página gana: quitarla de `SECTION_PATHS`.
- Se usa `data-section` y no `id`: un `id="process"` crearía `window.process` en el navegador.
- `SectionLanding` (antes `HashLanding`) aterriza en la sección y, estando en el home, cambia solo la ruta
  (`pushState`, conserva `?utm=…`) sin recargar. Atrás/adelante y recargar respetan la posición.
- `LAND_EARLY` (script de 250 bytes al final de `layout.tsx`) salta a la sección mientras se lee el HTML:
  entrando directo a `/e-ffly` no se ve primero el hero.
- Enlaces a secciones con `SectionLink` (sin prefetch: es la misma página).
- El home declara `canonical: "/"` para que las rutas no cuenten como páginas repetidas. Al publicar falta
  poner `metadataBase` con el dominio.

CTA: **Solicitar Demo** (antes "Cotizar proyecto"). Lleva a `/contact`, el formulario "Cuéntanos tu idea" (Ian, 2026-11-27): el del
header, el del menú móvil y el del hero en celular. Sin precarga, como los demás enlaces a secciones.

### El mega menú de Metodología

Mismo panel y misma grilla que Soluciones. **Etapas de Ian (2026-11-26):** Análisis y requerimientos ·
Diseño y arquitectura · Desarrollo · Integración · Infraestructura · Pruebas y validación · Lanzamiento.

Sin numeración: se probó y recarga la tarjeta. La lista sigue siendo un `<ol>` porque el orden
importa aunque no se vea.

| Archivo | Qué hace |
|---|---|
| `src/lib/method.ts` | Las 7 etapas. Única fuente de verdad |
| `src/components/layout/MethodGlyph.tsx` | La ilustración de cada etapa (desktop y menú móvil) |
| `src/components/layout/glyphKit.tsx` | Piezas compartidas con `SolutionGlyph`: degradados, bloque con canto, brillo, palomita |
| `src/components/layout/MethodMenu.tsx` | La grilla del panel |

- **No reusar el arte del hero aquí** (decidido 2026-11-19): ilustraciones propias.
- **Mismo plástico caro que Soluciones** (Ian, 2026-11-26), con las piezas de `glyphKit.tsx`: Análisis =
  portapapeles palomeado + gráfica + lupa · Diseño y arquitectura = plano con las partes conectadas + pluma ·
  Desarrollo = editor de código + `</>` · Integración = enchufe y clavija · Infraestructura = servidor, base de
  datos y nube · Pruebas = escudo + pruebas pasadas · Lanzamiento = cohete despegando.
- `line` solo describe qué pasa en la etapa. **Sin entregables, sin tiempos, sin nada
  contractual** — esos son compromisos que solo Ian puede hacer.

### Apertura de los paneles en desktop

Decidido 2026-11-19: Soluciones y Metodología **se abren al pasar el cursor**, sin clic
(`Header.tsx`).

- Solo con mouse (`pointerType === "mouse"`); en laptops táctiles y tablets sigue el tap.
- Abre tras 80 ms (pasar de largo por el nav no dispara nada); entre un título y el otro cambia
  al instante.
- Se cierra 180 ms después de salir del título o del panel: ese margen es para bajar del título
  al panel sin que se cierre. Pasar a Casos de éxito / Nosotros también lo cierra.
- Un clic con mouse sobre el título solo abre, nunca cierra (el hover ya lo abrió). Teclado
  (Enter/Espacio) alterna, y Escape o clic afuera cierran.

### Items del nav en desktop

- Orden: Soluciones, Casos de éxito, E-ffly, Metodología, Nosotros (E-ffly lo pidió Ian el
  2026-11-24). El nav va **centrado en la página** (columnas `1fr auto 1fr`): antes quedaba ~14px a la
  izquierda porque el logo mide menos que el CTA. A 1024 quedan 115/87px libres a los lados.
- Cada item es un **recuadro redondeado**
  que se rellena de `ink-100` al 55 % (translúcido) al pasar el cursor; en Soluciones/Metodología se queda relleno
  mientras su panel está abierto (2026-11-19).
- El padding (12px por lado) vive dentro del recuadro y el `gap` del nav es 8px, así la
  distancia texto a texto sigue en **32px**. Si se cambia una, ajustar la otra.
- Barra de 60px (`--header-h` 3.75rem desde lg), logo 26px.
- **Línea inferior solo con scroll** (2026-11-19, PC y móvil): arriba del todo no hay línea;
  pasados 4px de scroll aparece, con transición de 300ms. Es una **sombra** (`shadow-hairline`,
  token en `globals.css`), no un `border`: un borde de 1px, aunque fuera transparente, hacía la
  página 1px más alta que la pantalla y aparecía scroll y barra de scroll de más.
  (Para probarlo en el pane oculto: `scrollTo({behavior:"instant"})` + disparar `scroll` a mano;
  `html` tiene `scroll-behavior: smooth` y con el pane oculto ni el scroll suave ni el evento
  avanzan.)

### El mega menú de Soluciones

Panel de ancho completo que baja desde el header, no un dropdown colgado de la palabra. Con
7 servicios + ilustración + descripción, un dropdown angosto los aplastaría.

| Archivo | Qué hace |
|---|---|
| `src/lib/solutions.ts` | Los 7 servicios: título, blurb, ruta y su ilustración. **Única fuente de verdad** |
| `src/components/layout/SolutionsMenu.tsx` | La grilla del panel |
| `src/components/layout/Header.tsx` | Abre/cierra los paneles de desktop y el menú móvil |

Reglas:

- **Blurb de ~5 palabras.** Es un mapa, no una página de venta. Siempre una reformulación de lo
  que ya dice el servicio arriba — nada que Staffly no haya dicho que hace.
- **Grilla de 4 columnas × 2 filas.** 7 servicios + 1 tile de CTA = 8, dos filas limpias. Si se
  agrega un servicio hay que repensar la grilla, no dejar una fila huérfana.
- **Lista de Ian del 2026-11-26:** IA & Automatizaciones · ERP & CRM · Apps · Software a medida ·
  Desarrollo web · E-commerce · SaaS & Plataformas digitales. Salieron APIs, Digitalización e Integraciones.
  Los blurbs de los nuevos son propuesta mientras Ian da su descripción.
- **La última celda es E-ffly dudando + una pregunta con flecha** (`MenuCta.tsx`, en los dos paneles; Ian,
  2026-11-24): "¿No sabes cuál necesitas? →" / "¿Cómo aplica a tu caso? →". E-ffly (`thinking.webp`, 108px)
  se asoma detrás del recuadro, que va justo a la medida del texto y en el mismo renglón que los títulos
  de las otras tarjetas. Sin "Agenda una demo" y sin recuadro grande: Ian los quitó. Es el único personaje
  de los paneles. A 1024 la pregunta larga mide 232 de los 234px de la celda: una más larga no cabe.
- **Cada tarjeta lleva una ilustración, sin personaje.** Se probaron los avatares dentro de las
  tarjetas y no funcionaron: compiten con la escena del hero y le quitan aire al esquema. El
  dibujo tiene que explicar el servicio solo.
- Los esquemas viven en `src/components/layout/SolutionGlyph.tsx`, uno por `GlyphKind`, en
  viewBox `104×72`. Son artwork, así que ahí sí va hex directo, igual que en `scene/glyphs.tsx`.
  Usan el **azul de ilustración** (`#016dfd`), no el de UI.
- **Todos en plástico de juguete** (Ian: "que no se vean baratos, que se vean caros"; IA el 2026-11-25, los
  otros 6 el 2026-11-26): bloques redondeados con degradado (`sg-azure`, `sg-sky`, `sg-board`, `sg-navy`), un
  canto más oscuro abajo (`Block`) y un brillo blanco arriba (`Glint`). Lo planito de antes se veía barato.
- **Tienen que ser literales, no abstractos:** IA = E-ffly con su lista · ERP & CRM = tablero con gráfica +
  ficha de cliente · Apps = teléfono con app y notificación · Software a medida = monitor con la pieza de
  rompecabezas que falta · Desarrollo web = navegador + el mismo sitio en el teléfono + clic en el botón ·
  E-commerce = producto con botón de agregar, tarjeta y bolsa · SaaS = nube, capas y panel con usuarios, plan
  y uso. A tamaño miniatura las formas genéricas no comunican nada.
- **Todo dentro del `viewBox`**: el `<svg>` recorta lo que se sale (un teléfono girado perdía la punta).
- El panel va `absolute` sobre la página, nunca empujándola.

### Páginas de Soluciones — `/solutions/<slug>` (reglas de Ian, 2026-11-25)

Es lo que sigue después del home: **una página por cada submenú de Soluciones** (7 en total).

**Qué debe tener cada página**

- **Rica en información**, pero no información por poner: solo la **necesaria, entendible y relacionada**
  con ese servicio. Si un dato no ayuda a entender qué es, para qué sirve o si le toca al cliente, no va.
- **Una estructura ordenada**: un acomodo claro que se siga de principio a fin.

**Cómo se arma (en este orden)**

1. Ian da el **contexto** de la página.
2. Claude le dice a Ian **la información que iría**, sacada de ese contexto y acomodada en una estructura.
   Solo texto, en el chat: todavía no se programa nada.
3. Ian corrige o aprueba.
4. Ya aprobada, se diseña y se construye como las pages del home (Ian da boceto o indicaciones).
5. Al final, `responsivo.md` y luego `optimizacionpage.md` cuando Ian los pida.

Una página a la vez. Sin contexto de Ian no se propone ni se adelanta la siguiente.

**Siguen mandando** las reglas de siempre: solo lo que Staffly vende (arriba), sin métricas, precios, tiempos,
clientes ni promesas inventadas; textos en español y ruta en inglés.

| Submenú | Ruta | Estado |
|---|---|---|
| Agentes IA & Automatizaciones | `/solutions/ai-agents` | Página completa (2026-11-26), en revisión con Ian |
| ERP & CRM | `/solutions/erp-crm` | Página completa (2026-11-26), en revisión con Ian. Ver "ERP & CRM" abajo |
| Apps | `/solutions/apps` | Página completa (2026-11-26), en revisión con Ian. Ver "Apps" abajo |
| Software a medida | `/solutions/custom-software` | Página completa (2026-11-26), en revisión con Ian. Ver "Software a medida" abajo |
| Desarrollo web | `/solutions/web-development` | Página completa (2026-11-26), en revisión con Ian. Ver "Desarrollo web" abajo |
| E-commerce | `/solutions/ecommerce` | Página completa (2026-11-26), en revisión con Ian. Ver "E-commerce" abajo |
| SaaS & Plataformas digitales | `/solutions/saas-platforms` | Página completa (2026-11-26), en revisión con Ian. Ver "SaaS & Plataformas digitales" abajo |

**Estructura de la página** (Ian, 2026-11-26; acomodo de deska.dev/es/parallel-tasks). Es el molde de las 7:

| # | Sección | En `/solutions/ai-agents` |
|---|---|---|
| 1 | Portada: título en dos tonos + descripción, e **ilustración estática** | `AiAgentsArt` |
| 2 | Introducción a lo que se va a hablar, con una UI ancha (web/computadora) | `FlowCanvas` |
| 3 | Primer tema: texto a la izquierda, **UI animation** a la derecha | Agente IA: `AgentScene` |
| 4 | Complementa el mismo tema: **ilustración estática** a la izquierda, texto a la derecha | `AgentArt` |
| 5 | Segundo tema: texto a la izquierda, **UI animation** a la derecha | Automatización: `AutomationPanel` |
| 6 | Lo complementa: **ilustración estática** a la izquierda, texto a la derecha | `AutomationArt` |
| 7 | Barra "Cuéntanos tu idea": el personaje de la page 8 y botón a `/contact` | `SolutionBand` |
| 8 | Preguntas frecuentes | `SolutionFaq` |

- **Texto: ni poco ni mucho.** Título de 2 renglones (segundo en azul), un párrafo y 3 cosas debajo.
- **Lo de debajo del párrafo es distinto en cada sección** (Ian, 2026-11-26: "están igual… no hay nadie"),
  `StoryDetails.tsx`: introducción = puntos entre líneas finas · agente = icono azul suelto + título y texto (`FeatureTiles`; sin recuadro ni borde: Ian los quitó) ·
  agente 2 = tabla Chatbot contra Agente IA (`CompareTable`) · motor = línea de canales con su logo
  (`ChannelLine`) · motor 2 = tarjetas "Cuando → Haz" (`RuleCards`, sin caja, sin borde y sin etiqueta de negocio: Ian los quitó). Una página nueva elige los
  suyos sin repetir dentro de la misma página.
- **La portada no lleva animación** (Ian): si se gasta ahí, ya no queda qué mostrar abajo. Ninguna UI animation se
  repite dentro de la página.
- **Fondo blanco liso** en todo: sin puntos y sin luces azules (Ian los quitó). Solo la barra lleva `bg-surface`.
- Portada sin botones.

| Archivo | Qué hace |
|---|---|
| `src/lib/aiAgents.ts` | Todo el texto de la página y los guiones. Única fuente de verdad |
| `src/app/solutions/ai-agents/page.tsx` | Compone las secciones |
| `src/components/solutions/SolutionHero.tsx` | Server: la portada (para las 7 páginas) |
| `src/components/solutions/FeatureStory.tsx` | Server: título, párrafo, `detail` y visual (`flip` = visual a la izquierda, `wide` = visual grande). En celular siempre texto primero |
| `src/components/solutions/StoryDetails.tsx` | Server: los acomodos de debajo del párrafo |
| `src/components/solutions/SolutionBand.tsx` / `SolutionFaq.tsx` | Server: barra y preguntas (`<details>` nativo, funciona sin JS; abrir una cierra la otra) |
| `src/components/solutions/FlowCanvas.tsx` | Client: los flujos en una página web. Posiciones en %, las mismas en PC y celular |
| `src/components/solutions/AgentScene.tsx` | Client: E-ffly atendiendo (la animación que estuvo en la portada, ahora solo con el agente: WhatsApp, correo y tu sistema) |
| `src/components/solutions/AutomationPanel.tsx` | Client: la pantalla del motor: reglas, la que corre (cuando · revisa · haz) y bitácora |
| `src/components/solutions/artKit.tsx` | Piezas de las ilustraciones (correo, WhatsApp, checklist, reloj, engrane, línea punteada) |
| `src/components/solutions/sceneKit.tsx` | Piezas de las UI (iconos, engranes que giran, barra de ventana) |
| `src/components/solutions/StoryRhythm.tsx` | Client, no pinta nada: iguala el hueco portada → introducción con los demás |
| `src/lib/useScene.ts` | Corre un guion solo en pantalla y con la pestaña visible; con `prefers-reduced-motion` no arranca |

- **En las automatizaciones no sale E-ffly**, sale el motor (engranes): Ian dijo que no son un bot ni un agente.
- **Gramática de las ilustraciones:** plástico de juguete como E-ffly: volúmenes redondeados con degradado, luz de arriba
  a la izquierda y un canto más oscuro abajo. SVG (hex directo, es artwork) + la figura de E-ffly en `next/image`. El
  `viewBox` abraza el dibujo. Si se agrega algo que se salga, re-medir.
- Escenas: estado de React + CSS (`ai-*`, `fc-*`, `ap-*`), sin GSAP ni motion, todo en `em` del ancho. Primer pintado,
  sin JS y `prefers-reduced-motion` = escena terminada. Datos inventados, sin métricas.
- Portada: PC con copia e ilustración al mismo centro (1440 225/225 y 184/184), apilada afuera = adentro (SE 32 · 14 65 ·
  Pro Max 75 · iPad 75). Título de 4 renglones en todos (`--text-solution`). Títulos de sección: `--text-story`.
- Los títulos y párrafos de sección aparecen al hacer scroll (`TextReveal`), como en el home.
- **No están contestadas, así que no se prometen:** qué pasa cuando el agente no sabe o es algo delicado, cómo se conecta
  WhatsApp, privacidad de los datos. No agregarlas a las preguntas sin la respuesta de Ian.
- **`responsivo.md` ejecutado (2026-11-26):** portada de pantalla completa, lo demás de flujo. Lados = logo/CTA en 15
  tamaños, sin scroll horizontal ni fantasma.
  - **Títulos de sección:** `--text-story` por alto y ancho (SE 29 · 14 36 · Pro Max 41; antes 28 fijo en todos) y
    `--text-story-split` en PC (en 1024 el de la introducción salía en 4 renglones). Siempre 2.
  - **Texto:** `--text-story-body` mide 20.4em de ancho en todos los teléfonos: mismos renglones (párrafos 6/4/5/4/4,
    puntos 2/2/2, barra 4) del 360 al Pro Max.
  - **Uniones** (`--story-gap`): todas iguales, ±1. Celular y tablet también la de la portada (SE 83 · 14 106 · Pro Max
    120 · iPad 128). En PC alta la de la portada es su propio aire (1440 184 contra 113; antes 297): si fuera menor, el
    título siguiente asomaría en la primera pantalla. En monitor vertical la portada se topa en 64rem.
  - **Teléfono horizontal:** cada visual cabe entero bajo el header (antes ninguno).
  - Enlaces de las preguntas de 44 px. 209 muestras por tamaño del ciclo completo: ningún texto cortado.
  - En apilado el texto va a la **izquierda** (la regla general es centrado): con listas y líneas finas se lee mejor.
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

**ERP & CRM** (`/solutions/erp-crm`, Ian 2026-11-26): misma estructura que IA. Texto en `src/lib/erpCrm.ts`; cada
sección mezcla lo de venta con lo **técnico** (Ian lo pidió: módulos, kardex, órdenes de compra, cuentas por cobrar,
base de datos relacional, roles y permisos, bitácora, API, embudo, segmentos).

| # | Sección | Visual | Debajo del párrafo (`ErpCrmDetails.tsx`) |
|---|---|---|---|
| 1 | "Tu operación en orden. / Tus clientes a la mano." | `ErpCrmArt`: la del blazer señala el tablero; ficha de cliente, recibo, inventario | — |
| 2 | "Dos sistemas, una sola base." | `ErpCrmCanvas`: ERP y CRM en una web; algo pasa de un lado, pasa por la base de datos y cambia el otro | `DuoColumns`: ERP y CRM lado a lado |
| 3 | "Toda la operación, en módulos." | `ErpModules`: pestañas Ventas · Inventario · Compras · Finanzas, en cada una pasa algo | `ModuleGrid`: 6 módulos con icono |
| 4 | "Por dentro, bien construido." | `ErpArt`: base de datos al centro + candado, bitácora, usuarios y API | `SpecList`: términos técnicos en mono |
| 5 | "Cada cliente, en su etapa." | `CrmPipeline`: embudo en tablero; los tratos avanzan, uno se gana, entra uno nuevo | `StageSteps`: 01–04 grandes |
| 6 | "Todo sobre él, en una sola ficha." | `CrmArt`: el cliente (`beard-thumbsup`) al centro con su ficha, WhatsApp, correo, calendario y aviso | `FactRows`: Guarda · Recuerda · Mide · Separa |
| 7–8 | Barra y preguntas | — | — |

- **Sin recuadros grises ni líneas** en lo de debajo del párrafo (Ian): solo tipografía, color e iconos. Ninguno repite
  los de la página de IA.
- Piezas nuevas de ilustración en `artKit.tsx` (base de datos, candado, bitácora, API, personas, calendario, campana,
  tablero, ficha, caja, recibo). CSS de las escenas: `ec-*`.
- **No se promete facturación electrónica (CFDI)**: no está en lo que Ian dijo que vende. Preguntar antes de agregarla.
- **`responsivo.md` ejecutado (2026-11-26):** ya nacía con los tokens de la página de IA, así que no hubo que mover
  nada del layout. Lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma. Uniones iguales en celular
  (SE 83 · 14 106 · Pro Max 120 · iPad 128); en PC la de la portada es su propio aire (1440 200, las demás 113).
  Mismos renglones en todos los teléfonos (párrafos 7/5/5/6/4). Cada visual cabe entero en teléfono horizontal.
  Las 3 escenas, muestreadas su vuelta completa en 6 tamaños: ningún texto cortado (los nombres largos del embudo
  se cortan con "…" a propósito).
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

**Apps** (`/solutions/apps`, Ian 2026-11-26): temas de Ian = apps que se vinculan con tus sistemas, apps para negocios,
apps de escritorio, mención de Apple y Android y las tecnologías en iconos; "si faltan temas los agregas" → se sumó
**sin señal** (offline). El título de la portada resume lo que abarca la página. Texto en `src/lib/apps.ts`.

| # | Sección | Visual | Debajo del párrafo (`AppsDetails.tsx`) |
|---|---|---|---|
| 1 | "Tu negocio en el teléfono. / Y en la computadora." | `AppsArt`: monitor, iPhone y Android con la misma app, iconos y aviso; `glasses-cheer` celebrando | — |
| 2 | "Una app, / en cada pantalla." | `DevicesSync`: iPhone · ventana de Windows · Android; algo pasa en uno y los otros lo siguen | `PlatformRow`: Apple, Android, Windows, macOS (logos dibujados a mano) |
| 3 | "Conectada / a tus sistemas." | `SyncPhone`: inventario en el teléfono + tu sistema + bitácora de la API (login, PATCH, push, WebSocket) | `CheckList`: API REST, inicio de sesión, push, tiempo real |
| 4 | "Sin señal, / sigue funcionando." | `OfflineArt`: teléfono sin señal con pendientes → nube → base de datos | `ArrowFlow`: 4 pasos con flecha |
| 5 | "Apps para / tu negocio." | `FieldApp`: ruta del repartidor → foto → firma → entregado; la oficina y el cliente lo ven | `AudienceList`: equipo, clientes, administrar |
| 6 | "De la calle / a la oficina." | `BusinessArt`: teléfono con ruta + cámara, firma, ubicación, código y paquete | `FeatureIcons`: cámara, firma, GPS, escáner |
| 7 | "Y también / para escritorio." | `DesktopApp`: Windows procesa una carpeta sin internet, imprime y se actualiza | `BigWords`: se instala, trabaja local, usa tu equipo, se actualiza |
| 8 | "Hecha para / el trabajo pesado." | `DesktopArt`: monitor + instalador, carpeta, impresora y versión nueva | `CaseMention`: FaceSync con enlace a `/work/facesync` |
| 9 | "Con qué / las construimos." | `TechSection`: 15 logos en 3 grupos (Teléfono · Escritorio · Datos y conexión), solo de la lista de la page 4. **Sin nombres** (Ian, 2026-11-26): el nombre va en el `alt` | — |
| 10–11 | Barra y preguntas | — | — |

- **Una sección más que el molde** (la de tecnologías, centrada, antes de la barra): Ian pidió las tecnologías en iconos.
- Piezas nuevas: `deviceArt.tsx` (teléfono, monitor, laptop, nube, carpeta, impresora, cámara, firma, pin, código,
  instalador, actualización, sin señal; cada una desde su esquina, se acomoda con x/y), `PhoneFrame` (con variante
  Android) y `DesktopBar` en `sceneKit.tsx`. CSS de las escenas: `ap-phone`, `ap-push`, `ap-tap`, `ap-key`, `ap-sign`.
- **No se promete:** precios ni tiempos de publicación; las cuotas de App Store/Google Play se mencionan como de Apple y
  Google. Nada de Flutter, Kotlin ni otros que no estén en la lista de la page 4 (Dart sí está).
- **`responsivo.md` ejecutado (2026-11-26):** lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma, sin
  tooltips. Uniones iguales en celular (SE 83 · 14 106 · Pro Max 120 · iPad 128, también hacia tecnologías y la barra); en
  PC la de la portada es su propio aire (1440 200, las demás 113). Mismos renglones en todos los teléfonos: títulos 2,
  párrafos 5/4/4/4/4/5/4, y ahora también las listas.
  - **`viewBox` medidos por píxel** (lo que se ve, no `getBBox`, que no cuenta grosor de líneas ni lo desvanecido de las
    sombras): traían hasta 34 px de aire; ahora 0 en los 4 bordes de las 4 ilustraciones. El personaje de la portada se
    reacomodó al nuevo `viewBox`.
  - **Listas con el mismo corte en todos los teléfonos:** plataformas y funciones del teléfono en 2 columnas en todos
    (antes 4 desde 440 px, el Pro Max cortaba distinto); su segundo renglón, el hueco de `FeatureIcons` y los nombres y
    logos de tecnologías escalan con `--text-story-body` (con texto y hueco fijos, "Lugar y hora de cada visita" y
    "React Native" se partían en unos teléfonos sí y en otros no).
  - **Teléfono horizontal:** el tope por alto de cada ilustración usa su propia proporción (1.17 / 1.17 / 1.33): con 1.27
    para todas, dos medían 337 y 345 px contra 334 disponibles. Ahora las 7 visuales caben enteras.
  - Las 4 escenas muestreadas su vuelta completa (cada 0.4 s, 23 s) en 360, 390, 844×390, 1024 y 1440: ningún texto
    cortado (los nombres largos de los teléfonos se cortan con "…" a propósito).
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

**Software a medida** (`/solutions/custom-software`, Ian 2026-11-26): que **cualquier negocio** pueda tener su software, para
**facilitar e impulsar** el negocio; "si hacen falta cosas agrégalas, que tengan que ver"; una sección de **E-ffly** que se
adapta al sistema que hacemos. Texto en `src/lib/customSoftware.ts`.

| # | Sección | Visual | Debajo del párrafo (`CustomDetails.tsx`) |
|---|---|---|---|
| 1 | "Tu negocio tiene su forma. / Tu software también." | `CustomSoftwareArt`: `varsity-arms` (el dueño) junto al monitor con su sistema; entra la última pieza; taller, clínica y distribuidora flotando | — |
| 2 | "Cada negocio, / su propio sistema." | `SystemBuilder`: lo que nos contó el negocio → su sistema módulo por módulo (taller, clínica dental, distribuidora) | `BusinessWords`: giros en renglón + "Y el tuyo." |
| 3 | "De varios programas / a un solo sistema." | `ContractFlow`: contrato que se llena con los datos del cliente, se aprueba, se firma y programa su renovación | `BeforeAfter`: Antes × / Con tu sistema → |
| 4 | "Todo tu negocio, / en un mismo lugar." | `TogetherArt`: los 7 servicios alrededor de una base de datos | `ScopeColumns`: la lista oficial (ventas, contratos, clientes, inventarios, administración, dashboards, apps de escritorio) |
| 5 | "Tus números, / a la vista." | `LiveDashboard`: tablero que filtra por sucursal, cambia a mes y exporta | `QuestionList`: las preguntas que contesta, en azul |
| 6 | "Lo técnico, / bien resuelto." | `InsideArt`: las 4 capas unidas + usuarios y permisos + respaldos | `LayerStack`: interfaz, API, base de datos, infraestructura con sus tecnologías (de la lista de la page 4) |
| 7 | "E-ffly se adapta / a tu sistema." | `EfflyInSystem`: E-ffly dentro del sistema del taller: contesta marcando filas, avisa por WhatsApp y abre una orden | `EfflyAdapt`: Se conecta · Aprende · Ayuda con sus 3 poses (los mismos pasos del home) |
| 8 | "De tu idea / a tu sistema." | `BuildArt`: el plano, el sistema funcionando y `wave-s-shirt` (la S de Staffly) en medio | `StageFlow`: las 7 etapas de `method.ts` con flechas |
| 9–10 | Barra y preguntas | — | — |

- **E-ffly "si lo quieres"**: se ofrece como algo que se puede adaptar, no como parte de todo sistema.
- **Sin nombrar programas** (Ian, 2026-11-26: "Excel es muy puntual… es para cualquier programa que uses"): se habla de
  varios programas, archivos, papeles y chats que no se hablan. No volver a poner Excel ni otro programa concreto.
- **Preguntas que dicen algo que Ian debe confirmar:** pasar al sistema la información que ya tienen y que el sistema guarde
  quién hizo cada cambio. Sin precios, tiempos, dueño del código ni soporte.
- Piezas nuevas en `customKit.tsx` (pieza de rompecabezas, iconos de giro y de módulo, plano, insignias). **No se llama
  `customArt.tsx`:** en Windows sería el mismo archivo que `CustomArt.tsx` y uno sobrescribe al otro (pasó: por eso la
  portada es `CustomSoftwareArt`).
- `keep()` (que "E-ffly" no se parta en el guion) vive ahora en `keep.tsx` y lo usan títulos, párrafos y preguntas de
  todas las páginas de Soluciones.
- `viewBox` medidos por píxel desde el principio (0 px de aire en los 4 bordes, ±1).
- **`responsivo.md` ejecutado (2026-11-26):** no hubo que mover nada: la página nació con los tokens y medidas del
  estándar. Lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma, sin tooltips. Uniones iguales en celular
  (SE 83 · 14 106 · Pro Max 120 · iPad 128); en PC la de la portada es su propio aire (1440 190, las demás 113). Mismos
  renglones en los 5 teléfonos: títulos 2, párrafos 5/6/5/4/6/6/5 y también todo lo de debajo de los párrafos. Las 7
  visuales caben enteras en teléfono horizontal. Las 4 escenas sin texto cortado en su vuelta completa (360, 390,
  844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

**Desarrollo web** (`/solutions/web-development`, Ian 2026-11-26): introducción = "tienes tu negocio, impúlsalo
mostrándoselo a todo el mundo" (forma de vender); luego el molde, abarcando todo desarrollo web, técnico y para vender, con
las tecnologías en iconos sin nombre. Texto en `src/lib/webDevelopment.ts`.

| # | Sección | Visual | Debajo del párrafo (`WebDetails.tsx`) |
|---|---|---|---|
| 1 | "Tu negocio ya existe. / Muéstraselo al mundo." | `WebArt`: `beret-overalls` celebrando; el sitio en navegador y teléfono, el globo con su pin, alguien buscando y el mensaje que llegó | — |
| 2 | "De una búsqueda / a un cliente nuevo." | `WebJourney`: busca "pastelería cerca de mí" → resultado → sitio → pedido en el formulario → le llega al dueño (PC: su teléfono; angosto: aviso dentro del navegador) | `DayHours`: la misma noche por hora (11:40 p. m. … 9:00 a. m.) |
| 3 | "Cada página, / con su trabajo." | `SiteTour`: el sitio de un estudio página por página (inicio, servicios, proyectos con foto en grande, contacto con mapa y WhatsApp) | `SiteTree`: las rutas del sitio como árbol |
| 4 | "Con tu marca, / no con una plantilla." | `DesignArt`: el sitio en diseño, foto seleccionada, logo, colores, "Aa" y pluma | `BrandKit`: logo · colores · tipografía · fotos, cada uno con su muestra |
| 5 | "Una página, / un solo objetivo." | `LandingFlow`: anuncio en redes → landing → formulario corto → el registro entra al panel con su fuente (`utm_source`) | `HashTags`: usos como #etiquetas |
| 6 | "Hecha para / que te escriban." | `LandingArt`: la landing con sus partes A–D, el anuncio y el registro | `Anatomy`: A Título · B Beneficios · C Confianza · D Acción (las mismas letras del dibujo) |
| 7 | "Cualquier pantalla, / el mismo sitio." | `ResponsiveSite`: el mismo sitio en computadora, tableta y celular (4 → 3 → 2 columnas, menú que se vuelve botón) | `Breakpoints`: los 3 equipos a escala con su ancho |
| 8 | "Rápido y fácil / de encontrar." | `FastArt`: resultados del buscador bajo la lupa, medidor, rayo, candado HTTPS y vista previa en WhatsApp | `SearchSnippet`: cómo se ve una página en el buscador |
| 9 | "Las herramientas / de tu sitio." | `TechSection`: 15 logos (Diseño e interfaz · Formularios y datos · Publicación), solo de la lista de la page 4 | — |
| 10–11 | Barra y preguntas | — | — |

- **No se prometen posiciones en Google** (la pregunta lo dice). Sin precios ni tiempos.
- **Preguntas que dicen algo que Ian debe confirmar:** "publicarlo es parte del trabajo… con tu dominio, HTTPS y servidor en
  la nube". **No** se agregó que el cliente edite sus textos solo (panel/CMS): no está confirmado.
- E-commerce se menciona en las preguntas, con enlace a `/solutions/ecommerce` desde que existe. El caso PixelSound va en las
  preguntas con enlace a `/work/pixelsound`.
- Piezas nuevas: `webKit.tsx` (navegador, globo, buscador, cursor, muestras de color, "Aa", logo, selección, pluma, medidor,
  rayo, lupa, vista previa, anuncio, letra, palomita) y `Photo` en `sceneKit.tsx` (foto de mentira para los sitios de las
  escenas). `TechKey` ahora vive en `TechSection.tsx` (cada página elige sus logos de ahí).
- `viewBox` medidos por píxel (0 px de aire en los 4 bordes, ±1).
- **`responsivo.md` ejecutado (2026-11-26):** lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma, sin
  tooltips. Uniones iguales en celular (SE 83 · 14 106 · Pro Max 120 · iPad 128, también hacia tecnologías y la barra); en
  PC la de la portada es su propio aire (1440 189, las demás 113). Mismos renglones en los 5 teléfonos: títulos 2, párrafos
  5/4/5/5/5/5/6 y todo lo de debajo. Las 7 visuales caben en teléfono horizontal (`ResponsiveSite` con tope 1.26: con 1.3
  medía 339 contra 334). En angosto el navegador de `WebJourney` mide 24em (con 30em quedaba medio vacío). Las 4 escenas
  sin texto cortado en su vuelta completa (360, 390, 844×390, 1024, 1440). Apps (comparte `TechSection`) sin cambios.
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

**E-commerce** (`/solutions/ecommerce`, Ian 2026-11-26): misma estructura; "todo lo que conlleva el e-commerce" combinado con
lo que ya decía el sitio, para vender, técnico y explicado para el cliente, y que encaje con las otras páginas. Tienda de mentira
"Kora" (tenis y ropa), productos dibujados (`Item`), sin fotos. Texto en `src/lib/ecommerce.ts`.

| # | Sección | Visual | Debajo del párrafo (`EcomDetails.tsx`) |
|---|---|---|---|
| 1 | "Tu tienda nunca cierra. / Vende mientras descansas." | `EcommerceArt`: `bun-peace` (personaje nuevo en `full/`) con la tienda en navegador y teléfono, bolsa, tarjeta, descuento y pedido | — |
| 2 | "De tu catálogo / a su puerta." | `StoreJourney`: catálogo → talla y color → carrito → pago con tarjeta → el pedido le llega al dueño (PC: la app de pedidos en su teléfono; angosto: aviso dentro del navegador) | `OrderTotal`: el pedido de la escena sumado (producto, envío, total pagado) |
| 3 | "Tu catálogo, / en tus manos." | `ProductEditor`: el panel da de alta un producto (foto, nombre, precio, existencias por talla y color), lo publica y una venta descuenta una pieza sola | `VariantPicker`: tallas, colores y la clave SKU |
| 4 | "Que encuentren / lo que buscan." | `FindArt`: página de producto (fotos, estrellas, colores, tallas, botón) + buscador, filtros y una opinión | `Autocomplete`: el buscador sugiriendo mientras escribes |
| 5 | "Cobra con tarjeta, / sin complicarte." | `CheckoutPay`: el teléfono paga y al lado lo que pasa detrás: tienda → pasarela → banco (3-D Secure) → webhook → Pagado | `PayOptions`: tarjeta, transferencia, efectivo en tienda, como radio de checkout |
| 6 | "Cada pago, / bien protegido." | `SecureArt`: tarjeta → escudo (pasarela), lo que guarda la tienda (•••• 4242), HTTPS y el banco pidiendo confirmar | `MaskedCard`: "•••• •••• •••• 4242", lo único que la tienda ve |
| 7 | "Cada pedido, / de principio a fin." | `OrdersBoard`: panel de pedidos; llega uno pagado, se empaca, se captura la guía, sale y al cliente le llega por WhatsApp | `StatusSteps`: Pagado · Preparando · En camino · Entregado |
| 8 | "Y que vuelvan / a comprar." | `GrowthArt`: gráfica de ventas, cupón, correo del carrito a medias, cuenta del cliente con sus compras y flechas de regreso | `Trends`: lo que sigue el panel, cada uno con su línea y sin cifras |
| 9 | "La tecnología / de tu tienda." | `TechSection`: Tienda · Pedidos, pagos y datos · Nube y reportes (se sumaron NestJS, Redis y Power BI al mapa de logos) | — |
| 10–11 | Barra y preguntas | — | — |

- **Pasarela de pago sin nombre:** no hay logos de pasarelas en la lista de la page 4 y Ian no ha dicho con cuáles trabaja. La
  comisión se dice como de la pasarela, no nuestra. Las formas de pago dependen de la pasarela ("Las que acepte tu pasarela").
- **La guía de envío se captura**, no se genera sola: generar guías necesita conectarse con una paquetería (no confirmado).
- **No se promete:** facturación (CFDI), meses sin intereses, tiempos de entrega, posiciones en buscadores, precios.
- **Preguntas que dicen algo que Ian debe confirmar:** que el cliente maneja la tienda desde su panel sin tocar código (el
  panel de la tienda sí se muestra en las escenas); reglas de envío (fijo, por zona/CP, gratis desde un monto, recoger en
  local); inventario compartido con el punto de venta vía ERP & CRM.
- Piezas nuevas: `shopKit.tsx` (escenas: `Item` = tenis, sudadera, gorra y mochila dibujados en 5 colores; `ShopIcon`) y
  `storeKit.tsx` (ilustraciones: tenis, foto de producto, bolsa, tarjeta sin marca, escudo, etiqueta, cupón,
  opinión, filtros, correo con carrito, gráfica y `Card`, el marco azul para tarjetas blancas: blanco sobre blanco no tenía
  borde). El punto que viaja en `CheckoutPay` se mueve con `transform`, no con `top`.
- `viewBox` medidos por píxel (0 px de aire en los 4 bordes, ±1).
- **`responsivo.md` ejecutado (2026-11-26):** no hubo que mover nada (la página nació con los tokens del estándar; el ajuste
  del catálogo angosto, tarjetas 5:4 en lugar de cuadradas, se hizo al construirla). Lados = logo/CTA en 15 tamaños, sin scroll
  horizontal ni fantasma, sin tooltips. Uniones iguales en celular (SE 83 · 14 106 · Pro Max 120 · iPad 128, también hacia
  tecnologías y la barra); en PC la de la portada es su propio aire (1440 202, las demás 113). Portada apilada afuera = adentro
  (SE 30 · 14 63 · Pro Max 73 · iPad 75), PC 1440 225/225 copia y 202/202 ilustración. Mismos renglones en los 5 teléfonos:
  títulos 2, párrafos 5/5/6/5/5/5/5 y todo lo de debajo. Las 8 visuales caben en teléfono horizontal (la más alta, `FindArt`,
  334 contra 334). Las 4 escenas sin texto cortado en su vuelta completa (360, 390, 844×390, 1024, 1440). Desarrollo web y
  Apps (comparten `TechSection`) sin cambios.
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

**SaaS & Plataformas digitales** (`/solutions/saas-platforms`, Ian 2026-11-26): misma estructura, para vender, técnica y
acoplada a las demás. **Genérica a propósito** (Ian: "no quiero ejemplos de empresas puntuales… no un SaaS de una panadería"):
los clientes de la plataforma son letras y colores (Cliente A, B, C, D), la plataforma es "tu plataforma", sin giros ni
negocios. Texto en `src/lib/saasPlatforms.ts`.

| # | Sección | Visual | Debajo del párrafo (`SaasDetails.tsx`) |
|---|---|---|---|
| 1 | "Tu plataforma, en la nube. / Lista para crecer." | `SaasArt`: `hoodie-glasses` (primera vez en una portada de Soluciones), la nube, la base de datos, tres clientes cada uno en su espacio y su color, y el plan | — |
| 2 | "Una plataforma, / muchos clientes." | `TenantsCanvas`: 4 espacios de cliente sobre la misma plataforma; cada uno trabaja con sus datos aparte (la base muestra a quién pertenece cada consulta), llega un cliente nuevo y una mejora (v2.5) les llega a todos a la vez | `OneToMany`: la plataforma → los clientes en círculos de color |
| 3 | "Cada quien, / con su acceso." | `TeamRoles`: el admin de un cliente invita a alguien con rol de Editor; su menú solo abre lo de su rol y al intentar Pagos el servidor responde 403 | `PermissionDots`: roles × acciones en puntos |
| 4 | "Entrar fácil, / y seguro." | `AccessArt`: inicio de sesión (correo u otra cuenta), código en el teléfono, candado y bitácora | `CodeDigits`: el código de verificación en dos pasos |
| 5 | "Tus planes, / cobrados solos." | `BillingPlans`: un cliente llega al límite de usuarios, sube a Pro con tarjeta y al mes la plataforma cobra sola. **Sin precios** | `PlanLadder`: Básico · Pro · Empresa como escalones |
| 6 | "Tu plataforma, / bajo control." | `AdminArt`: el panel de administración con todos los clientes y su estado; usuarios, calendario de renovación y campana de soporte | `StateLegend`: En prueba · Activa · Por renovar · Cancelada |
| 7 | "Más usuarios, / el mismo servicio." | `ScaleOps`: monitoreo; sube el uso y se suman servidores, sale v2.5 uno por uno sin cortes, baja el uso y se quitan, respaldo de la noche | `HealthBars`: cada servicio con sus barras, sin cifras |
| 8 | "Abierta a / otras herramientas." | `ApiArt`: la nube con su API, una petición en código, las herramientas conectadas y el aviso del webhook | `CodeSnippet`: `POST /api/v1/registros` → `201 Created` → webhook |
| 9 | "La base / de tu plataforma." | `TechSection`: Interfaz · Servidor y datos · Nube y operación (se sumó FastAPI al mapa de logos) | — |
| 10–11 | Barra y preguntas | — | — |

- **No se promete:** precios, tiempos, disponibilidad (uptime) ni cifras; las de las escenas son de una plataforma inventada.
  La comisión del cobro es de la pasarela.
- **Preguntas y textos que dicen algo que Ian debe confirmar:** inicio de sesión con Google o Microsoft y verificación en
  dos pasos; cobro recurrente con pasarela; que se suman servidores solos (autoescalado), despliegues sin cortes y respaldos
  automáticos; API y webhooks para los clientes de la plataforma (APIs salió del menú el 2026-11-26).
- Piezas nuevas: `platformKit.tsx` (escenas: colores de cliente `TENANT`, `Avatar`, `TenantMark`, `PlatIcon`) y
  `cloudKit.tsx` (ilustraciones: `AdminScreen`, `TenantScreen`, `PlanFace`, `LoginFace`, `CodeScreen`, `CodeFace`). Reusa
  `Card` de `storeKit.tsx` y piezas de `artKit`/`deviceArt`/`webKit`. La portada y `AdminArt` no repiten composición: la
  portada son los clientes, `AdminArt` es el panel.
- `viewBox` medidos por píxel (0 px de aire en los 4 bordes, ±1).
- **`responsivo.md` ejecutado (2026-11-26):** no hubo que mover nada. Lados = logo/CTA en 15 tamaños, sin scroll horizontal
  ni fantasma, sin tooltips. Uniones iguales en celular (SE 83 · 14 106 · Pro Max 120 · iPad 128, también hacia tecnologías y
  la barra); en PC la de la portada es su propio aire (1440 200, las demás 113). Portada apilada afuera = adentro (SE 30 · 14
  62 · Pro Max 72 · iPad 73), PC 1440 225/225 copia y 200/200 ilustración. Mismos renglones en los 5 teléfonos: títulos 2,
  párrafos 5 en las 7 secciones y todo lo de debajo (la leyenda de estados va en 2 renglones en todos). Las 8 visuales caben
  en teléfono horizontal (la más alta 334 contra 334). Las 4 escenas sin texto cortado en su vuelta completa (360, 390,
  844×390, 1024, 1440). E-commerce, Desarrollo web y Apps (comparten `TechSection`) sin cambios.
- **`optimizacionpage.md` ejecutado (2026-11-26):** ver Performance.

### Páginas de Metodología — `/methodology/<etapa>` (Ian, 2026-11-27)

**Estructura distinta a Soluciones**, la misma para las 7 etapas: **más información que ilustraciones**, bien clasificada
para que el cliente la entienda (Ian: "tablas comparativas, mapas conceptuales, procesos…"), y **acoplada a las Soluciones**
(lo que vendemos). **Dos visuales por página: una UI animation y una ilustración estática.** Una etapa a la vez; la primera
fue Análisis y requerimientos.

| # | Bloque | Componente (`src/components/methodology/`) | En `/methodology/analysis` |
|---|---|---|---|
| — | Portada (no es pantalla completa: la información empieza antes): nombre en dos tonos, párrafo, 3 datos cortos y la **ilustración estática** | `MethodHero` | `AnalysisArt`: lo dicho, el tablero con notas por prioridad, lupa y lista palomeada. **Sin personaje** (Ian lo quitó, 2026-11-27) |
| 01 | Mapa conceptual: centro + 6 ramas (3 y 3 con líneas punteadas en PC; guía vertical en celular). Iconos de las ramas **sueltos, sin fondo azul** (Ian, 2026-11-27) | `ConceptMap` | Qué se analiza |
| 02 | Proceso en pasos con su técnica + la **UI animation** al lado | `ProcessSteps` + escena | 5 pasos (entrevistas, recorrido, historias de usuario, MoSCoW, revisión) + `RequirementsBoard`: lo que dijo el cliente → requerimiento (funcional / no funcional) → su caja MoSCoW |
| 03 | Tabla comparativa (etiqueta + 2 columnas; en celular la etiqueta arriba y las 2 lado a lado) | `CompareGrid` | Funcionales vs no funcionales, con ejemplos de tienda, app y plataforma |
| 04 | Clasificación en cajas | `MoscowGrid` | Debe · Debería · Podría · Por ahora no |
| 05 | La etapa según cada solución, con enlace a su página | `SolutionFitTable` | Lo que se mira y la pregunta clave de las 7 |
| 06 | Tabla "sin / con" (`versus`) | `CompareGrid` | ¿Por qué no programar ya? |
| 07 | Lo que pone el cliente, lo que ponemos nosotros y lo que queda claro al cerrar (sin recuadro ni líneas: solo el fondo) | `TeamSplit` | — |
| — | Barra y preguntas (las de Soluciones) | `SolutionBand`, `SolutionFaq` | — |

- **No van, en ninguna página de Metodología** (Ian, 2026-11-27: "esto no lo quiero en ninguna otra"): el renglón
  "01 — Metodología · Etapa 1 de 7" de la portada, los números 01, 02… de cada bloque, la fila de las 7 etapas con sus
  dibujos (`StageTrack`, borrado), la tarjeta de "Siguiente etapa" al final (`StageNav`, borrado) y el recuadro y las
  líneas de las listas "Lo que pones tú / Lo que ponemos nosotros / Al cerrar la etapa queda claro" (van sobre el fondo,
  con sus iconos). La columna "#" de la tabla de arriba es solo el orden en este archivo, no se muestra.
- Cada bloque: título de 2 renglones (segundo en azul, `--text-story`), párrafo y la información a todo
  lo ancho (`MethodBlock`; con `aside` el visual va a la derecha). Nombre de la etapa: `--text-method` (2 renglones; la
  palabra más ancha, "requerimientos.", ~8.2em).
- Siguen con tarjeta blanca y anillo fino el mapa conceptual, las tablas y las cajas MoSCoW (Ian no los quitó); las listas
  de `TeamSplit` no. **Ante la duda, sin recuadro**: es lo que Ian ha quitado en Soluciones y en Metodología.
- Texto en `src/lib/methodAnalysis.ts`. Iconos de línea en `MethodIcon.tsx`; piezas de ilustración (nota adhesiva,
  portapapeles, globo de diálogo) en `methodKit.tsx`; la ilustración reusa `Card`, `Magnifier`, `ArtDefs`… de Soluciones.
- **Sin entregables, tiempos ni nada contractual** (regla de `method.ts`): se dice qué pasa y qué queda claro, no qué se
  entrega. **Ian debe confirmar:** "un resumen claro para revisar juntos" (lo que ponemos nosotros) y las técnicas
  nombradas (entrevistas, recorrido del proceso, historias de usuario, MoSCoW, revisión del alcance).
- **Todo bloque va en `em` de `SCALE`** (`scale.ts`): en celular el tamaño sigue el ancho (`--text-story-body` × 0.92) y
  en PC es 16 px. Con px fijos, tablas y tarjetas se cortaban distinto en cada teléfono; ahora las listas, tablas, tarjetas y
  los datos de la portada salen con los mismos renglones del SE al Pro Max. Un bloque nuevo: `SCALE` en su raíz y adentro
  todo en `em` (también rellenos y huecos), no `rem` ni las clases de espacio de Tailwind.
- **`responsivo.md` ejecutado (2026-11-27):** la portada es de flujo (no pantalla completa). Lados = logo/CTA en 15 tamaños,
  sin scroll horizontal ni fantasma, sin tooltips. Uniones iguales (SE 83 · 360 98 · 14 106 · Pro Max 120 · iPad 128 ·
  horizontal 72 · PC 1440 113, también hacia la barra). PC: copia e ilustración al mismo centro. Títulos de sección en 2
  renglones en todos los tamaños; párrafos 3/3/4/4/3/3/3/3 en los 5 teléfonos y todo lo de los bloques con el mismo corte.
  Ilustración de la portada con tope por alto en horizontal (`* 1.08`; medía 383 contra 334) y la escena caben enteras.
  `RequirementsBoard` sin texto cortado en su vuelta completa (360, 390, 844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

**Reglas para todas las de Metodología** (Ian, 2026-11-27, al pedir Diseño y arquitectura):

- **El acomodo de la información cambia en cada página** ("el acomodo va a ser muy distinto"): misma portada, mismos
  `MethodBlock`, barra y preguntas, pero las herramientas de clasificación y cómo se acomodan son otras en cada etapa.
- **Sin recuadros, sin enumerar las secciones** y nada de lo que se quitó en Análisis (renglón de etapa, fila de etapas,
  "Siguiente etapa").
- **Sin personajes en las ilustraciones.**
- **Ilustración de la portada del mismo tamaño en todas** (Ian, 2026-11-27: "todo como Infraestructura"): en PC todas
  miden lo mismo de alto, sea cual sea su proporción (400 px en 1440 y 1920, 334 en 1024); en teléfono horizontal, 331 de
  334. Antes medían 512 de ancho y el alto variaba (Análisis 471, Arquitectura 436). Va en `heroArt.ts`: cada ilustración usa
  `className={HERO_ART}` y `style={heroArtStyle(VIEW)}`. En celular vertical siguen a todo el ancho.
- Siempre acoplada a las Soluciones (lo que vendemos) y con texto que vende, técnico y explicado.
- **Tono por etapa** (Ian, 2026-11-27): **Desarrollo, Integración, Infraestructura y Lanzamiento** van **técnicos,
  tecnológicos y para vender** (son prácticas: estructuras de información con aspecto de código, como Desarrollo).
  **Pruebas y validación** es la única **explicativa**. Análisis y Diseño quedan como están.

**Diseño y arquitectura** (`/methodology/architecture`, Ian 2026-11-27): "te ayudamos a diseñar junto contigo tu página web,
tu SaaS, tu ERP, tu CRM, lo que quieras", encajado con lo que ofrecemos, con **iconos de las herramientas de diseño**. Texto
en `src/lib/methodArchitecture.ts`; bloques en `ArchitectureBlocks.tsx` (todos sin recuadro ni líneas, en `em` de `SCALE`).

| Bloque | Componente | Qué dice |
|---|---|---|
| Portada | `MethodHero` + `ArchitectureArt` | Bocetos en navegador y teléfono, colores, pluma, el plano del sistema, base de datos y nube. Sin personaje |
| "Lo diseñamos contigo." | `CoDesignGrid` | Las 7 soluciones (su dibujo del menú, enlace a su página) + "Lo que quieras" → `/contact`; 4 × 2 en PC, 2 columnas en celular |
| "Lo que ves, y lo que no." | `PlanesSplit` | Diseño (flujos, bocetos, diseño visual, prototipo) contra Arquitectura (componentes, datos, conexiones, infraestructura) |
| "Del boceto al prototipo." | `FidelityRows` + **`DesignStages`** (UI animation, a la izquierda: `MethodBlock flip`) | Flujo → boceto en gris → diseño con marca → prototipo: clic a una ficha, el cliente comenta "¿Agregamos su WhatsApp?" y se aplica antes de programar. Niveles con puntos de detalle 1–3 y "Decides: …" |
| "Por dentro, en capas." | `LayerRows` | Interfaz · Lógica y APIs · Datos · Infraestructura, cada una con su lugar en la pila y sus logos |
| "Las decisiones que se toman aquí." | `DecisionList` | Pregunta · opciones · cómo se decide (web o app, base de datos, dónde vive, conexiones, cómo entra cada usuario) |
| "Con qué lo diseñamos." | `ToolGroups` | Logos sin nombre: Pantallas y prototipos (Figma, Canva) · Datos y APIs (PostgreSQL, MongoDB, Postman) · Nube (AWS, Google Cloud, Azure, Docker) |
| "Tú decides en cada paso." | `Checkpoints` | Los 5 momentos de revisión |

- Logos: el mapa vive en `src/components/solutions/techLogos.ts` (lo usan `TechSection` y `TechMark`). Se sumaron Canva,
  MongoDB y Postman (están en la lista de la page 4). **Se sacó de `TechSection.tsx` porque el dev server seguía sirviendo
  la versión vieja de ese archivo** (`LOGOS` llegaba `undefined` aunque el build sí pasaba): un archivo nuevo sí se compila.
- **Ian debe confirmar:** "cuenta de Google o Microsoft" (también está en SaaS), "la arquitectura, explicada en simple" como
  momento de revisión y las herramientas nombradas.
- `viewBox` de la portada medido por píxel (0 en los 4 bordes).
- **`responsivo.md` ejecutado (2026-11-27):** no hubo que mover nada (nació con `SCALE`). Lados = logo/CTA en 15 tamaños, sin
  scroll horizontal ni fantasma, sin tooltips. Uniones iguales (SE 83 · 360 98 · 14 106 · Pro Max 120 · iPad 128 · horizontal
  72 · 1440 113). PC: copia e ilustración al mismo centro; con `flip`, la escena en la línea del logo y el texto en la del CTA.
  Títulos de sección en 2 renglones en todos; párrafos 4/4/4/4/3/3/3/3 y todo lo de los bloques con el mismo corte en los 5
  teléfonos. Portada (332 de 334) y escena caben en teléfono horizontal. `DesignStages` sin texto cortado en su vuelta
  completa (360, 390, 844×390, 1024, 1440). En 1024 el título de las preguntas va en 2 renglones (es la columna angosta de
  `SolutionFaq`, igual que en las otras páginas).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

**Desarrollo** (`/methodology/development`, Ian 2026-11-27): misma estructura y mismas reglas; Ian quiso probar una
**estructura de información más tecnológica** ("no las ilustraciones, en la información, como las estructuras"): cada bloque
se acomoda como lo vería un desarrollador (monoespaciada y colores de código), pero escrito para el cliente. Texto en
`src/lib/methodDevelopment.ts`; bloques en `DevBlocks.tsx` (sin recuadros, en `em` de `SCALE`).

| Bloque | Componente | Cómo se ve |
|---|---|---|
| Portada | `MethodHero` + `DevArt` | Monitor con editor de código, terminal palomeando, rama de versiones, `</>`, engrane y palomita. Sin personaje |
| "En versiones que ya funcionan." | `CommitLog` | Historial tipo git: rama con un punto por versión, hash y etiqueta (`v0.1`…`v1.0`) y qué hace ya cada una |
| "Lo ves avanzar en cada versión." | `EnvList` + **`ReviewPipeline`** (UI animation) | Los 3 entornos como archivo `.env` (`DESARROLLO=`, `REVISION=`, `PRODUCCION=`). La escena: se escribe el cambio, `git commit`, pasan tipos, pruebas y revisión de código, se publica en `revision.tuproyecto.com` y el cliente comenta |
| "Bien hecho, por dentro." | `PracticeFile` | Las prácticas como archivo de configuración: número de línea, `clave: valor` y `// lo que significa` |
| "Con lo que necesita cada solución." | `StackTree` | Árbol de carpetas `tu-proyecto/` con una por solución (enlace a su página) y sus logos |
| "Por qué por partes." | `DiffList` | Comparación como `diff`: lo que se va (−, tachado) y lo que llega (+) |

- Se sumó el token `--color-err-600` (el lado "−" del diff) y el logo de Claude al mapa (`techLogos.ts`).
- **Ian debe confirmar:** que cada cambio lo revisa otra persona del equipo, el entorno de revisión para el cliente, las
  pruebas automáticas en cada cambio y las tecnologías por solución del árbol.
- `viewBox` de la portada medido por píxel. Al construirla, "mientras se programa." salía en 4 renglones en celular:
  quedó "en cada versión.".
- **`responsivo.md` ejecutado (2026-11-27):** no hubo que mover nada. Lados = logo/CTA en 15 tamaños, sin scroll horizontal
  ni fantasma, sin tooltips. Uniones iguales (SE 83 · 360 98 · 14 106 · Pro Max 120 · iPad 128 · horizontal 72 · 1440 113).
  PC: copia e ilustración al mismo centro. Títulos de sección en 2 renglones en todos; párrafos 3/4/4/3/2/3 y todo lo de los
  bloques con el mismo corte en los 5 teléfonos. Portada (333 de 334) y escena caben en teléfono horizontal.
  `ReviewPipeline` sin texto cortado en su vuelta completa (360, 390, 844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

**Integración** (`/methodology/integration`, Ian 2026-11-27): técnica, tecnológica y para vender; estructuras con aspecto de
código, otras que en Desarrollo. Texto en `src/lib/methodIntegration.ts`; bloques en `IntegrationBlocks.tsx`.

| Bloque | Componente | Cómo se ve |
|---|---|---|
| Portada | `MethodHero` + `IntegrationArt` | El sistema en su monitor conectado por la API a la tarjeta, la nube, la base de datos, chat, gráfica y el aviso. Sin personaje |
| "Con qué se conecta." | `EndpointMap` | Como referencia de API: `POST /pagos`, `GET /acceso`… (verbo en color) + servicio + qué resuelve |
| "Así viaja un dato." | `EventAnatomy` + **`IntegrationHub`** (UI animation, a la izquierda: `flip`) | El evento como JSON con un `//` por campo. La escena: tu sistema al centro con pasarela, WhatsApp, correo y ERP; un pedido sale, regresa el webhook, se actualiza el ERP, WhatsApp falla y se reintenta, sale el correo; la bitácora al lado |
| "Cuatro formas de conectarse." | `WaysGrid` | API (A → B), Webhook (A ← B), Sincronización (A ⇄ B), Importación (A ⇐ B): cómo, cuándo y ejemplo; debajo `// con qué las construimos` y sus logos |
| "Qué se conecta en cada solución." | `DotMatrix` | Matriz: las 7 soluciones × Pagos, Mensajes, Acceso, Tus sistemas, IA, con **palomita** donde se conecta y nada donde no (Ian cambió los puntos por palomitas). En celular el nombre va arriba y sus 5 columnas debajo |
| "Confiable y segura." | `TrustPair` | Una bitácora (`ok`, `retry`, `queue`, `alert`) junto a las cabeceras de cada conexión (`Authorization`, `Scope`, `X-Signature`, HTTPS) |

- **Ian debe confirmar:** acceso con Google o Microsoft (ya pendiente en SaaS y Diseño), mapas, almacenamiento en la nube,
  reintentos y colas, avisos firmados, "importación: tu lista de clientes" (pasar la información que ya tienen, pendiente
  desde Software a medida).
- `viewBox` de la portada medido por píxel.
- **`responsivo.md` ejecutado (2026-11-27):** no hubo que mover nada (la matriz apilada en celular y las palomitas se hicieron
  al construirla). Lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma, sin tooltips. Uniones iguales (SE 83 ·
  360 98 · 14 106 · Pro Max 120 · iPad 128 · horizontal 72 · 1440 113). PC: copia e ilustración al mismo centro; con `flip`,
  la escena en la línea del logo. Títulos en 2 renglones en todos; párrafos 3/4/3/2/3/3 y todo lo de los bloques con el mismo
  corte en los 5 teléfonos. Portada (332 de 334) y escena caben en teléfono horizontal. `IntegrationHub` sin texto cortado en
  su vuelta completa (360, 390, 844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

**Infraestructura** (`/methodology/infrastructure`, Ian 2026-11-27): técnica, tecnológica y para vender, con un acomodo
**totalmente distinto** al de Integración. Texto en `src/lib/methodInfrastructure.ts`; bloques en `InfraBlocks.tsx` (sin
recuadros, en `em` de `SCALE`).

| Bloque | Componente | Cómo se ve |
|---|---|---|
| Portada | `MethodHero` + `InfraArt` | Dos racks de servidores bajo la nube, la base de datos con su respaldo, el contenedor, el escudo, el globo y el medidor. Sin personaje |
| "Lo que pasa / en cada clic." | `RoutePath` | `$ traceroute tuproyecto.com`: dominio → CDN → HTTPS → balanceador → servidores → base de datos, en una ruta (de lado en PC, hacia abajo en celular), con los logos de cada parada |
| "De cero / a en línea." | `ContainerFile` + **`InfraBuild`** (UI animation, a la derecha) | El `Dockerfile` instrucción por instrucción, con lo que significa debajo, y `# corre igual en` AWS · Google Cloud · Azure. La escena: la consola de la nube arma la red privada, el balanceador y 2 servidores, la base, el almacenamiento, el dominio y su HTTPS; queda "En línea" y la primera visita va y vuelve con 200 |
| "Crece / cuando haga falta." | `GrowthSteps` | 4 escalones (un servidor · base aparte · varios servidores · autoescalado) que suben como escalera en PC, cada uno con su equipo en iconos y `# suele empezar aquí` con las soluciones enlazadas |
| "Lo que corre / mientras duermes." | `CronTab` | Un crontab con sus 5 campos nombrados (min, hora, día, mes, sem), el script y lo que hace: monitoreo, limpieza, respaldo, certificado, parches, restaurar |
| "Cerrado / por defecto." | `PortDoors` | Las reglas del firewall como puertas: el puerto grande (verde abierto, gris cerrado), ALLOW / → 443 / DENY, desde dónde y para qué |

- Iconos nuevos en `MethodIcon` (globe, bolt, lock, split, server, archive).
- **No se promete:** disponibilidad (uptime), precios, tiempos ni quién paga la nube.
- **Ian debe confirmar:** respaldos diarios y prueba de restauración (también pendiente en SaaS), monitoreo con avisos,
  autoescalado (pendiente en SaaS), parches semanales, acceso de mantenimiento solo con llave, CDN con Cloudflare, el
  escalón donde suele empezar cada solución y "la nube que elijamos juntos".
- `viewBox` de la portada medido por píxel (0 en los 4 bordes); tope en horizontal `* 1.27`.
- Al construirla, el dev server sirvió un `MethodIcon` viejo (error de hidratación en el candado): un `touch` del archivo
  lo resolvió.
- **`responsivo.md` ejecutado (2026-11-27):** no hubo que mover nada (nació con `SCALE`). Lados = logo/CTA en 15 tamaños, sin
  scroll horizontal ni fantasma, sin tooltips. Uniones iguales (SE 83 · 360 98 · 14 106 · Pro Max 120 · iPad 128 · horizontal
  72 · 1440 113). PC: copia e ilustración al mismo centro. Títulos de sección en 2 renglones en todos; párrafos 3/4/4/3/3/3 y
  todo lo de los bloques con el mismo corte en los 5 teléfonos. Portada (332 de 334) y escena caben en teléfono horizontal.
  `InfraBuild` sin texto cortado en su vuelta completa (360, 390, 844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

**Pruebas y validación** (`/methodology/testing`, Ian 2026-11-27): la única **explicativa**: tipografía normal, sin aspecto de
código, y un acomodo **totalmente distinto** al de Infraestructura. Texto en `src/lib/methodTesting.ts`; bloques en
`TestingBlocks.tsx` (sin recuadros, en `em` de `SCALE`).

| Bloque | Componente | Cómo se ve |
|---|---|---|
| Portada | `MethodHero` + `TestingArt` | Navegador con su lista de pruebas (una falla), la lupa sobre un bicho, el escudo y el teléfono con palomita. Sin personaje |
| "Probar y validar / no es lo mismo." | `DictionaryPair` | Dos entradas de diccionario: pro·bar / va·li·dar, *verbo*, la pregunta que contestan ("¿Lo construimos bien?" / "¿Construimos lo correcto?"), qué es, quién y un ejemplo |
| "De cada pieza / al flujo completo." | `TestPyramid` | La pirámide dibujada una vez (aceptación arriba en azul fuerte, unitarias abajo) y al lado (debajo en celular) cada nivel con su color, si es automática o contigo y qué revisa |
| "Así se escribe / una prueba." | `ScenarioProse` + **`TestRun`** (UI animation, a la izquierda: `flip`) | Tres pruebas escritas como una frase ("**Dado** que…, **cuando**…, **entonces**…") de E-commerce, ERP & CRM y Apps. La escena corre la primera en una tienda: la corrida 1 falla (el total no suma el envío), se abre el error #12, se corrige y la corrida 2 pasa completa |
| "Lo que se prueba / en cada solución." | `SolutionChecks` | Las 7 soluciones con su dibujo y 3 palomitas cada una, más "Lo de tu proyecto" → `/contact` |
| "No todo error / pesa igual." | `WeightScale` | Una barra de rojo a gris (afecta más → menos) y debajo Bloquea · Importante · Menor · Detalle, con un ejemplo y qué se hace |

- La tienda de la escena es "Kora" (la misma de E-commerce), con datos inventados.
- **Ian debe confirmar:** pruebas automáticas en cada cambio (pendiente también en Desarrollo), qué se hace según el peso del
  error ("se corrige antes de lanzar"…), "te decimos qué revisar" en la validación y las palomitas de cada solución.
  **No se habla** de errores después de lanzar (soporte o garantía no están confirmados).
- `viewBox` de la portada medido por píxel; tamaño con `heroArt.ts` como las demás.
- **`responsivo.md` ejecutado (2026-11-27):** no hubo que mover nada (la pirámide en un solo dibujo se hizo al construirla:
  con filas estiradas, en celular se deformaba). Lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma, sin
  tooltips. Uniones iguales (SE 83 · 360 98 · 14 106 · Pro Max 120 · iPad 128 · horizontal 72 · 1440 113). PC: copia e
  ilustración al mismo centro; con `flip`, la escena en la línea del logo. Títulos en 2 renglones en todos; párrafos
  3/4/4/3/4/3 y todo lo de los bloques con el mismo corte en los 5 teléfonos. Portada (331 de 334) y escena caben en
  teléfono horizontal. `TestRun` sin texto cortado en su vuelta completa (360, 390, 844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

**Lanzamiento** (`/methodology/launch`, Ian 2026-11-27): técnica, tecnológica y para vender, con un acomodo **totalmente
distinto** al de Pruebas. Texto en `src/lib/methodLaunch.ts`; bloques en `LaunchBlocks.tsx` (sin recuadros, en `em` de
`SCALE`).

| Bloque | Componente | Cómo se ve |
|---|---|---|
| Portada: "Lanzamiento, / sin sobresaltos." | `MethodHero` + `LaunchArt` | El cohete despegando de su plataforma entre humo, el sitio en vivo con sus visitas subiendo, el aviso del primer pedido, palomita y destellos. Sin personaje |
| "Cuenta regresiva / para salir." | `Countdown` + **`LaunchControl`** (UI animation, a la derecha) | T−3 congelar · T−2 respaldar · T−1 ensayar · T−0 despegar · T+1 vigilar, con la marca grande en mono. La escena: la consola corre la cuenta, en T−0 el tráfico pasa a v2.0 (10 → 50 → 100 %), queda "En vivo", las visitas se dibujan y entra el primer pedido real; "regresar a v1.4" siempre a la vista |
| "Sin apagar / lo que funciona." | `SwitchWays` | Canario · Azul y verde · Por partes, cada una dibujada en chico (barra de tráfico, v1 → v2, servidores uno por uno), y "regresar a la versión anterior es un solo paso" |
| "El día del cambio, / en cada solución." | `GoLiveSwitches` | Un panel de interruptores encendidos: cada solución con lo que pasa de prueba a real (`staging.tusitio.com → tusitio.com`, `pagos de prueba → pagos reales`…) y qué significa |
| "Listo para / que te encuentren." | `HeadTags` | El `<head>` de la página coloreado como en un editor (`<title>`, description, `og:image`, canonical, `sitemap.xml`, `robots.txt`) y cada línea con su `<!-- … -->` en palabras simples |
| "Las primeras horas, / de cerca." | `WatchBoard` | Errores, velocidad, visitas y pagos como líneas sin cifras, qué se cuida y cuándo avisa |

- Iconos nuevos en `MethodIcon` (rocket, undo).
- **No se promete:** fechas, tiempos, disponibilidad ni tiempos de publicación en tiendas (la revisión es de Apple y Google).
- **Ian debe confirmar:** despliegues sin cortes (canario, azul y verde, por partes; también pendiente en SaaS), regresar a la
  versión anterior en un paso, ensayo en un entorno igual al real, vigilancia con avisos las primeras horas, mapa del sitio al
  buscador, carga de la información del cliente (pendiente desde Software a medida), lanzamiento con equipo piloto y beta privada.
- `viewBox` de la portada medido por píxel; tamaño con `heroArt.ts` como las demás.
- **`responsivo.md` ejecutado (2026-11-27):** no hubo que mover nada (la gráfica de visitas que se descubre y el `-->` pegado a
  la última palabra se hicieron al construirla). Lados = logo/CTA en 15 tamaños, sin scroll horizontal ni fantasma, sin
  tooltips. Uniones iguales (SE 83 · 360 98 · 14 106 · Pro Max 120 · iPad 128 · horizontal 72 · 1440 113). PC: copia e
  ilustración al mismo centro. Títulos en 2 renglones en todos; párrafos 3 en los 6 bloques y todo lo de los bloques con el
  mismo corte en los 5 teléfonos. Portada (331 de 334) y escena caben en teléfono horizontal. `LaunchControl` sin texto cortado
  en su vuelta completa (360, 390, 844×390, 1024, 1440).
- **`optimizacionpage.md` ejecutado (2026-11-27):** ver Performance.

### Fondo de puntos (solo la primera pantalla)

Decidido 2026-11-19, ajustado 2026-11-20: **los puntos van solo en la primera pantalla** (el
hero) y el resto de la página es blanco. Se dibujan en una capa propia
(`bg-dots dots-fade`, `absolute inset-0 -z-10`) dentro del wrapper de `layout.tsx`, debajo del
header; no en cada sección.

- `dots-fade` = dos máscaras del tamaño de la primera pantalla (`100svh − header`) que se
  intersectan:
  1. la viñeta original del hero (`ellipse 90% 75% at 58% 45%`): se borran hacia arriba bajo
     la barra y hacia la esquina superior izquierda, más fuertes al centro-derecha (Ian la pidió
     de vuelta cuando se perdió: **no quitarla**);
  2. un desvanecido vertical que los lleva a cero al final de la primera pantalla, para que la
     sección blanca de abajo empiece sin línea.
  Debajo de la primera pantalla la máscara está vacía: sin puntos.
- Se probó dejar los puntos continuos en toda la página (2026-11-19) e Ian prefirió la page 2
  en blanco (2026-11-20).
- Los puntos son una capa aparte y no el fondo del wrapper porque una máscara en el wrapper
  desvanecería también el contenido.
- **Ninguna sección dibuja sus propios puntos.**
- Las secciones con luces de fondo (`-z-10`) usan `overflow-x-clip`, **no** `overflow-hidden`:
  recortar a los lados evita scroll horizontal, pero hacia abajo la luz se desvanece sobre la
  sección siguiente en vez de cortarse en una línea.
- `isolate` en el wrapper mantiene esas luces por encima de los puntos.
- El wrapper lleva `overflow-clip`: la página termina donde termina el contenido (sin tramo de
  scroll extra por una luz que se sale). `clip`, no `hidden`: no crea contenedor de scroll, así
  que lo `sticky` de adentro sigue funcionando.
- El header no lleva puntos.

### Estructura del home

**Home cerrado** (Ian, 2026-11-25): "ya cerramos toda la página principal". Se toca solo si Ian lo pide.

`src/app/page.tsx` compone, en orden:

| Sección | Componente | Estado |
|---|---|---|
| Page 1 | `Hero` | Aprobada |
| Page 2 | `HomePage2` → `WhyStory` | Aprobada (2026-11-25) |
| Page 3 | `HomePage3` → `ProcessCarousel` | Aprobada (2026-11-25) |
| Page 4 | `HomePage4` → `TechMarquee` | Aprobada (2026-11-25) |
| Page 5 | `HomePage5` → `WorkCase` | Aprobada (2026-11-24) |
| Page 6 | `HomePage6` → `EfflyHero` + `EfflyDemo` | Aprobada (2026-11-24) |
| Page 7 | `HomePage7` → logo + `SocialLinks` + `TimeCard` | Aprobada (2026-11-24) |
| Page 8 | `HomePage8` → `IdeaForm` | Aprobada (2026-11-25) |

Cada "page" del home es una pantalla completa debajo del header. La page 2 además se queda
fija mientras se recorre (ver abajo), así que su sección mide 3 pantallas.

### Ritmo entre secciones (2026-11-21)

Ian notó que entre las 4 pages el espacio era disparejo (1536×730: 131 / 77 / 164 px de
contenido a contenido). Ahora **las tres uniones miden lo mismo**, en PC y en celular.

- `src/components/layout/HomeRhythm.tsx` (client, no pinta nada, va al final de `page.tsx`):
  mide el aire vacío al final de cada page y al inicio de la siguiente y le pone `margin-top`
  a la page 2, 3 y 4 para que cada unión mida **G**. Nada adentro de las pages se mueve.
- **G = el mayor entre ~13 % del alto de pantalla (80–128 px) y el aire bajo el contenido del
  hero.** Ese piso es porque el hero no se toca: si G fuera menor, el título de la page 2
  asomaría en la primera pantalla. Por eso en monitores grandes G crece con el hero.
- Medido (contenido a contenido, las 3 uniones): SE 87 · 14 110 · iPad mini 128 ·
  horizontal 80 · 1024 158 · 1536×730 96 · 1440 175 · 1920 265. Sin scroll horizontal.
- Donde falta aire entre la 3 y la 4 (1024×768, teléfono horizontal) el margen es positivo: una
  sombra de la page 4 pinta ese tramo de azul, si no asomaba una franja blanca (2026-11-24).
- Donde sobra aire el margen es negativo y la page se encima sobre el final de la anterior.
  Es seguro porque las secciones son bloques normales: el fondo de la de abajo se pinta
  debajo del contenido de la de arriba (flechas y tarjetas de la page 3 siguen clicables).
  **No ponerles `position`/`z-index` a las secciones 3 y 4.**
- Recalcula con `ResizeObserver`, `resize` y al cargar las fuentes; avisa con el evento
  `staffly:layout` y `whyController` hace `ScrollTrigger.refresh()` (la page 2 sigue
  cambiando de etapa en sus tercios). CLS medido en producción: 0.0012.
- **Solo reacciona a cambios reales** (2026-11-24): ese `refresh()` corta un scroll suave, y un cambio de
  0.02 px en la page 8 bastaba para dejar a medias el clic del footer en celular. Ignora menos de medio
  pixel y la barra de direcciones del teléfono (mide en `svh`, no con `innerHeight`).
- Sin JS quedan las pages apiladas como antes.
- La page 5 ya está sumada (unión 4→5 medida: 174 px en 1440, G = 175); su margen nunca es
  positivo, o se vería una línea blanca entre el azul de la 4 y el desvanecido de la 5. La page 6 también
  (`[data-rhythm]` marca su primer bloque; unión 5→6 = G, ±1). La page 7
  comparte el azul con la 6: si se separan, una sombra pinta el hueco (`join`, igual que 3→4). La page 8
  también. **Si se agrega una page 9**, hay que sumarla en `HomeRhythm` (cómo medir su contenido).

### Page 2 — "¿Por qué Staffly?" (2026-11-20)

Boceto de Ian: título "Menos tareas manuales. / Más posibilidades para crecer." (2 renglones
navy + 2 azul UI), escena a la derecha y 3 tarjetas abajo unidas por una línea.
**Sin** la píldora "02 ¿Por qué Staffly?" ni el "Descubre cómo" con flecha: Ian los quitó.
**Sin descripción** bajo el título y el título **alineado a la izquierda también en celular**
(Ian, 2026-11-20).

| Archivo | Qué hace |
|---|---|
| `src/lib/why.ts` | Los 3 beneficios (título + texto). Única fuente de verdad del copy |
| `src/components/sections/HomePage2.tsx` | Server: el título, se lo pasa a `WhyStory` |
| `src/components/why/WhyStory.tsx` | Client: sticky + ScrollTrigger, cambia de etapa, llena la línea |
| `src/components/why/WhyStage.tsx` | La escena: bloque + órbita fijos, 3 etapas (personaje + 4 tarjetas flotantes) |
| `src/components/why/whyArt.tsx` | Arte SVG de cada tarjeta flotante, con ganchos `data-a` |
| `src/components/why/whyMotion.ts` | Loops de cada etapa (pausados; solo corre la visible) |
| `src/components/why/WhyPoints.tsx` | Las 3 tarjetas de abajo y sus conectores |

- **Scroll:** la sección mide 3 pantallas y su contenido es `sticky` (no `pin` de GSAP: sin
  espaciador ni saltos). ScrollTrigger solo lee el progreso: 0–⅓ etapa 1, ⅓–⅔ etapa 2,
  ⅔–1 etapa 3. La línea hacia la tarjeta k se llena con el scroll y está completa justo
  cuando esa tarjeta toma el foco.
- **Etapas** (personaje distinto cada una, todos de `public/characters`, copias 900 px en
  `src/assets/characters/full/` servidas por `next/image`):
  1. Mayor eficiencia — `hoodie-glasses` (el del boceto): checklist que se palomea sola,
     barras, gráfica de línea que se dibuja, rayo.
  2. Crecimiento sostenible — `glasses-cheer`: mosaico de herramientas donde se agrega una
     nueva, flecha de tendencia, barras que crecen, capas que se apilan.
  3. Trabajo más inteligente — `beard-thumbsup`: procesos que llegan a un hub, destellos,
     dona + la opción ganadora marcada, dardo al centro de la diana.
- No hay avatar sentado con laptop como en el boceto: los personajes van **de pie** sobre el
  bloque. Si llega un render sentado, se cambia la imagen y nada más.
- Tarjetas de abajo: la del foco lleva anillo `brand-200`, sombra azul y el icono en azul
  sólido. En celular solo se ve la del foco, con una barrita de progreso de 3 segmentos.
- **Sin puntos** (decisión del 2026-11-20). Sí lleva los sombreados azules del boceto:
  `why-disc` (disco arriba a la derecha) y `why-wash` (abajo a la izquierda), ambos se
  desvanecen antes del borde superior para que no haya línea con el hero.
- Arte de la escena en azul **ilustración**; tarjetas de abajo, título y línea en azul **UI**.
- Escena en una caja de 740×520 unidades (`STAGE_*` en `WhyStage.tsx`); tarjetas y
  personaje en `%` de esa caja y el contenido de las tarjetas en `cqw`: escala como una pieza.
- **Tamaño de la escena: 88 %** de su espacio (Ian, 2026-11-20, "un poquito grandes"):
  desktop `desk:max-w-[88%]` pegada a la derecha (línea del CTA), apilado
  `min(88%, 51svh)`. 1440 → 558×392; aire 118/118; el scroll no cambia (la sección sigue
  midiendo 3 pantallas).
- `responsivo.md` ejecutado (2026-11-20): SE 25 · 14 60 · 16 61 · Pro Max 74 · iPad mini
  vertical 52 (afuera = adentro, ±1) · 1024 53/53 · 1440 91/92 · 1920 172/173. Título,
  escena y tarjetas en las líneas del logo/CTA exactas, 4 renglones en todos, título centrado
  en vertical con la escena, sin scroll horizontal ni fantasma.
- **Teléfono en horizontal:** el contenido (464 px) no cabe en el marco (334 px) y un marco
  fijo no hace scroll: las tarjetas quedaban cortadas para siempre. Ahora el marco es
  `min-h` (crece si hace falta; el bloque de adentro es `flex-1` para conservar el reparto
  parejo) y, si es más alto que la pantalla, `WhyStory` lo fija con su borde de abajo en el
  de la pantalla (`top` negativo calculado). **Solo en el layout apilado**: en desktop el
  marco es exactamente una pantalla fija bajo el header, como se aprobó (Ian lo pidió de
  vuelta el 2026-11-20 cuando el ajuste se coló a PC y cambió el recorrido del scroll).
- **Probar:** en el pane oculto rAF corre a ~2 fps y GSAP avanza en cámara lenta (lag
  smoothing): esperar 15–30 s por transición o verlo en un navegador normal.

### Page 3 — azul hielo a todo lo ancho (2026-11-21)

**Fondos oscuros descartados** (Ian, 2026-11-21): se probaron "Medianoche" `#0A1020` y navy de
marca `#061938`; "los colores oscuros no funcionan". La page 3 sigue la paleta clara de las
pages 1 y 2 con su propio color: **azul hielo `brand-50` (`#EEF1FF`) a todo lo ancho y alto**
de la pantalla.

- Se probó antes como panel redondeado dentro del blanco (opción 6, con borde `brand-100`);
  Ian pidió el mismo color pero ocupando toda la page 3.
- `src/components/sections/HomePage3.tsx`: `min-h-[calc(100svh-var(--header-h))] bg-ice-fade`,
  sin esquinas, sin borde, sin puntos.
- **Contenido (boceto de Ian, 2026-11-21, inspirado en Apple):** título centrado "Todo comienza
  con una **idea**." (idea en azul UI) y 5 tarjetas, una por paso:
  01 Escuchamos tu idea · 02 La planificamos · 03 La desarrollamos · 04 La verificamos ·
  05 La ponemos en marcha. Fotos y monograma en `src/assets/page3/`.

  | Archivo | Qué hace |
  |---|---|
  | `src/lib/process.ts` | Los 5 pasos (número, título, texto, foto, alt). Única fuente de verdad |
  | `src/components/process/ProcessCard.tsx` | Server: tarjeta estilo Apple: blanca, radio 1.75rem, "S + 01", título, texto; foto adentro con radio anidado (1.25rem), zoom 1.04 al hover, `placeholder="blur"` |
  | `src/components/process/ProcessCarousel.tsx` | Client (solo lo interactivo): riel con snap + flechas + entrada escalonada; recibe las tarjetas ya renderizadas como `children` desde `HomePage3` |

  - **Carrusel en vez de la cuadrícula del boceto:** con 5 tarjetas una cuadrícula de 3 deja
    una fila huérfana de 2; el riel estilo Apple deja asomar la siguiente tarjeta.
  - `.process-track`: el padding (y el `scroll-padding`) pone la 1ª tarjeta en la línea del
    logo y la última termina en la del CTA; sin barra de scroll visible.
  - Alto de tarjeta = lo que deja la pantalla: `clamp(20rem, 100svh − header − 16.5rem, 34rem)`;
    la sección cabe en una pantalla del SE en adelante. Ancho `min(80vw, 22rem)`.
  - **Desktop dos tallas más grande** (Ian, 2026-11-21, "más grande" + "un poquito más"):
    ancho `clamp(20rem, 30vw, 27.5rem)`, alto `clamp(20rem, 100svh − header − 13rem, 38rem)`
    y menos aire (`py` 4svh). 1440 → 432×608 (aire 40/40); 1536×730 → 440×462 (35/35);
    1024 → 320×500 (34/34); 1920 → 440×608 (128/128). Fotos con `sizes` 62rem (≈ 2×).
    Ya está al tope de lo que cabe en una pantalla de 730 px de alto: más alto obligaría a
    quitar aire o achicar el título.
  - Entrada: si el riel está abajo del pantallazo al cargar, las tarjetas esperan
    (`data-wait`) y suben escalonadas (90 ms) al llegar (`data-enter`); IntersectionObserver
    + chequeo en scroll de respaldo para que nunca se queden ocultas.
  - Textos: solo describen el paso, dentro de lo que vende Staffly; **sin tiempos, entregables
    ni compromisos** (eso solo lo define Ian).
  - **`responsivo.md` ejecutado (2026-11-21):** apilado con padding = gap + `justify-evenly`
    (afuera = adentro): SE 41 · 14 41 · 16 41 · Pro Max 72 · iPad mini vertical 92 ·
    horizontal 14 (hace scroll, permitido). Desktop con bloque centrado: 1024 62/62 ·
    1440 72/72 · 1920 160/160 · 1536×730 63/63. Título: `max-w-[11.5em]` en apilado → siempre
    "Todo comienza con una / idea." (10.52em / 12.86em medidos), una línea en desktop.
    Flechas 44 px en táctil, 36 px con mouse. 1ª tarjeta en el logo, última y flechas en el
    CTA; sin scroll horizontal ni fantasma.
  - **`optimizacionpage.md` ejecutado (2026-11-21):** las tarjetas pasaron a server (el texto
    y los datos de las fotos ya no viajan en el JS): JS inicial 206.6 → **204.2 KB gz**. Las
    fotos van `object-cover`, así que se dibujan más anchas que la tarjeta (~584 px en 1440):
    `sizes` 23.5rem → **56rem / 120vw** para que el archivo cubra ≥ 2× desde 1.25 DPR
    (antes 1.10–1.79×). Fotos 156 → 351 KB, debajo del primer pantallazo y diferidas. "Escuchamos
    tu idea" llega a 1.85× (su original mide 1080 px de ancho; para 2× haría falta uno más
    grande).
- **Unión con la page 2 desvanecida** (Ian, 2026-11-21: "que no se vea tanto la división"):
  `bg-ice-fade` (utility en `globals.css`) va de transparente arriba (se ve el blanco de la
  página) a `brand-50` pleno en `clamp(6rem, 18svh, 10rem)` (160 px en 1440). Con eso aún se
  veía la línea: los sombreados de la page 2 (disco y mancha) llegaban azules hasta su borde.
  Ahora la capa decorativa de la page 2 lleva `why-decor-fade` (se apaga en el último 28 % del
  marco): la page 2 termina en blanco y la page 3 sale de ese blanco. Solo esa capa; tarjetas,
  escena y scroll iguales.
- Verificado: pages 1 y 2 en el mismo lugar (1440: 60/840 y 900/2520; page 3 en 3420/840, de
  borde a borde). Sin scroll horizontal ni fantasma.

### Page 4 — tecnologías en marquee (2026-11-21)

Pedido de Ian: decir con qué tecnologías trabaja Staffly con un **logo marquee**, sobre el
mismo fondo que la page 3 (azul hielo `brand-50`, continuo: la page 3 termina en ese color y
la 4 lo sigue, sin línea), más un elemento extra "no tan agresivo" a mi criterio.

| Archivo | Qué hace |
|---|---|
| `src/lib/tech.ts` | Las 51 tecnologías (nombre, logo, área), mezcladas por área; `techRows(4)` las reparte en las 4 filas. Única fuente de verdad |
| `src/assets/tech/*.svg` | 50 logos (React Native reusa el de React) |
| `src/components/tech/TechMarquee.tsx` | Server: 4 filas de píldoras (logo + nombre), un solo juego para todas las pantallas |
| `src/components/tech/PauseOffscreen.tsx` | Client mínimo: `data-paused` fuera de pantalla |
| `src/components/sections/HomePage4.tsx` | Título, descripción y marquee |

- **Logos:** SVG oficiales descargados una sola vez (con permiso de Ian) de **Devicon (MIT)** y
  **Simple Icons (CC0)** vía jsdelivr, revisados (sin scripts ni enlaces externos) y sin
  `<title>`. Neon, Claude y MCP vienen en un solo color: se les puso su color de marca.
  **Power BI y WebSockets no existen en ninguna** (Microsoft retiró sus logos; WebSockets no
  tiene logo oficial): están dibujados a mano. Si Ian consigue los oficiales, se reemplaza el
  archivo y nada más.
- **Marquee:** CSS puro, un `transform` por fila; cada fila lleva su lista **3 veces**
  (`--tech-copies`) y se desliza una copia: sin costura mientras la pantalla mida menos que
  2 copias (la fila más corta en PC mide ~1980 px; con 2 copias un monitor de 2560 vería el
  hueco). Filas en sentidos alternos, bordes que se desvanecen (`tech-fade`), pausa bajo el
  mouse y fuera de pantalla; con `prefers-reduced-motion` se detiene y la fila se puede
  deslizar a mano. Las copias van `aria-hidden` (los lectores de pantalla leen cada
  tecnología una vez).
- **Píldoras:** blancas, radio 1.25rem, logo 36 px + nombre, sombra `shadow-card`. Logos
  con `alt=""` porque el nombre va al lado. En celular/tablet vertical todo va en `em` del
  token `--text-tech-pill` y escala como una pieza. **Compacta** (Ian, 2026-11-21: con
  15–20 px "se ven demasiado grandes" en celular): `clamp(14px, 1.6svh, 16px)` → 49 px y
  logo 26 en casi todos los teléfonos (SE, 360×780, 14), Pro Max 53, iPad 55. Desktop con
  tamaños fijos (64 px), sin cambios.
- Se probó una fila de etiquetas con las 8 áreas y su conteo debajo del marquee; **Ian la
  quitó** (2026-11-21). La página queda en título + descripción + marquee. El campo `area`
  sigue en `tech.ts` por si se usa después.
- Textos: "Las herramientas con las que **construimos**." y "Más de 50 tecnologías. En cada
  proyecto usamos las que tu operación necesita." (el número sale de la lista).
- **Filas: 4 en todas las pantallas** (13/13/13/12, repartidas en turnos con `techRows(4)`
  para que sigan mezcladas). Ian las pidió primero en celular y luego también en PC
  (2026-11-21); antes PC llevaba 3 de 17. Es **un solo juego** de filas: en PC solo cambian
  el tamaño de las píldoras y las vueltas (HTML 27.6 → 25.3 KB gz). Vueltas: celular
  52/61/56/64 s (`--tech-dur`); PC 60/70/65/62 s (`--tech-dur-desk`), calculadas para
  conservar la velocidad que tenía PC con 3 filas (36 / 32 / 34 / 32 px/s).
- **Apilado, espacio propio entre el texto y las píldoras** (Ian, 2026-11-24: con `justify-evenly`
  quedaba un hueco de 130 px, más grande que el que hay hacia la page 5): bloque centrado con
  `gap-[clamp(2.25rem,5.6svh,3.5rem)]`. Texto → píldoras: SE 45 · 360×780 52 · 14 55 · Pro Max
  62 · iPad vertical 64 (PC ya tenía 52–62). `HomeRhythm` sigue igualando las uniones.
- **`responsivo.md` ejecutado (2026-11-21):**
  Desktop aire arriba = abajo (con 4 filas): 1024 99/99 · 1366×657 49/50 ·
  1440 157/157 · 1536×730 81/81 · 1920 246/246. Título en 2 renglones iguales en todos los teléfonos (`max-w-[10em]`:
  "Las herramientas con / las que construimos.", 9.68em / 9.30em) y 1 en desktop; la
  descripción igual (2 / 1). Filas a sangre (0/0, como el riel de la page 3). Sin scroll
  horizontal ni fantasma; pages 1–3 sin cambios.
- Con `prefers-reduced-motion` la copia del bucle se oculta: al deslizar a mano la lista no
  sale repetida.
- **`optimizacionpage.md` ejecutado (2026-11-21):** logos SVG con URL con hash e
  `immutable`, `lazy` (cero peticiones en la primera pantalla). Una imagen `lazy` recortada
  por su fila solo carga cuando entra a la parte visible: medido, 27/27 adentro y 0/75
  afuera, así que los logos iban llegando uno a uno al deslizarse. `PauseOffscreen` ahora
  los pasa a `eager` una pantalla antes de llegar al marquee: los 50 archivos (52 KB gz,
  los mismos que cargaría una vuelta) quedan listos antes de verse. JS inicial 204.9 KB gz
  (+0.7 por `HomeRhythm` + `PauseOffscreen`).

### Page 5 — "Selected Work" (2026-11-23)

Boceto de Ian: título arriba a la izquierda y dos casos, uno por renglón: texto a la izquierda
e ilustración a la derecha. **FaceSync primero, PixelSound después.** Empezó en 1.5 pantallas;
Ian pidió las ilustraciones **más grandes** aunque ocupe más hacia abajo (2026-11-23): hoy
1.5–1.95 pantallas en PC según el alto. Se probaron antes bocetos estilo Apple y con avatares:
**descartados**.

| Archivo | Qué hace |
|---|---|
| `src/lib/work.ts` | Los 2 casos: logo, descripción, tecnologías, enlaces. Única fuente de verdad. WhatsApp sale de `contact.ts` |
| `src/components/sections/HomePage5.tsx` | Server: título y los dos casos |
| `src/components/work/WorkCase.tsx` | Server: logo en lugar del nombre, descripción, iconos **sin nombre**, botón principal + GitHub (solo icono) |
| `src/components/work/FaceSyncDemoSlot.tsx` | Client mínimo: tamaño de la escena y carga diferida de la demo |
| `src/components/work/FaceSyncDemo.tsx` | Client: guion, cursor, pausa fuera de pantalla, composición |
| `src/components/work/FaceSyncApp.tsx` | El workspace de FaceSync rehecho en HTML desde su código real (textos, iconos y colores de la app) |
| `src/components/work/FileExplorer.tsx` | El explorador de archivos de Windows |
| `src/components/work/faceData.ts` / `faceIcons.tsx` | Personas y archivos inventados, estados START/END, fases del motor / set de iconos de la app |
| `src/components/work/SiteShots.tsx` | PixelSound: capturas del sitio real (PC + celular), sin animación, como las pidió Ian |

- **Guion de la demo** (de Ian, ~35 s y vuelve a empezar): acciones rápidas (Crear Excel →
  Crear carpetas) → le pide al chat que clasifique → fases reales del motor con % → abre las
  carpetas en el explorador de la app → abre una foto en el visor y le hace zoom → en el
  explorador de Windows se crean las carpetas, se llenan y se abre una con sus fotos. El Excel
  y la carpeta del grupo aparecen en Windows desde que la app los crea.
- Un cursor recorre las dos ventanas: `data-t` marca sus destinos, `data-hot` / `data-press`
  son el hover y el clic. Estado de React + CSS (`fs-*`). **Sin GSAP ni motion.**
- Primer pintado, sin JS y `prefers-reduced-motion` = la escena terminada (`END`).
- Todo en `em`: 1em = 1/62 de la columna; en celular vertical (columna de menos de 26rem, por
  container query `@min-[26rem]`, no por `md:`) la app va a todo el ancho y el explorador
  **arriba a la derecha** (27×17.4em), igual que en PC (Ian, 2026-11-24; antes iba abajo). Tope: cada ilustración cabe entera en la pantalla (PC `(100svh − 5.75rem) ×
  1.4`, apilado `(100svh − header) × 1.38`).
- **FaceSync es una ventana ancha de PC** (52×31em, 1.68:1; antes 1.38:1 y a Ian se le hizo
  cuadrada) y el explorador mide 30×19.2em con su panel de accesos. Se enciman 5em: la ventana
  que se usa pasa al frente (`front` en el estado), como en Windows. Columnas 27/73; la
  ilustración de FaceSync empieza un poco abajo del título (`lift`). Título → contenido: PC
  `clamp(2.75rem, 6.5svh, 4.25rem)`, apilado `clamp(3rem, 7svh, 4.5rem)` (Ian, 2026-11-24: estaba
  muy pegado al logo); siempre menor que el espacio entre casos en apilado.
- En PC la app y la captura de computadora arrancan 3.4em más a la derecha (`desk:left-[3.4em]`,
  ~45 px): pegadas al texto se veían mal (Ian, 2026-11-23). El explorador y el celular siguen en
  la línea del CTA: nada se sangra.
- **Logos:** FaceSync = icono de la app + el wordmark de Ian sin fondo. PixelSound = mosaico +
  wordmark en línea; "SOUND" es blanco en el original y sobre blanco no se ve, así que va en
  `ink-900`. Sin el lema (el archivo dice "GUE IMPACTAN").
- **Iconos:** Tauri viene del propio proyecto FaceSync y Three.js está dibujado a mano; falta
  Leaflet (no hay logo en los proyectos).
- Fotos: las 3 de Ian (`src/assets/page5`). En el explorador de Windows la misma foto se
  reencuadra 6 veces (`SHOTS`).
- **Fondo:** `bg-ice-out`, el espejo de `bg-ice-fade`: sale del azul hielo de la page 4 y
  termina en **blanco sólido** (no transparente: la sección se encima sobre el final vacío de la
  page 4 y tiene que taparlo).
- Textos: lo que hacen FaceSync y PixelSound según su código. **Sin métricas ni resultados**
  inventados.
- **`responsivo.md` ejecutado (2026-11-23):** es sección de flujo. Apilado **centrado** (título,
  logo, texto, iconos y botones), PC alineado a la izquierda. PC, aire arriba = abajo: 1024
  64/64 · 1366×657 64/64 · 1440 72/72 · 1536×730 64/64 · 1920 131/131 · monitor vertical
  1080×1920 269/269 (el mínimo de 1.5 pantallas se topa en 100rem). Apilado: entre casos = abajo
  (SE 56 · 14 68 · 16 68 · Pro Max 77 · iPad 82). Descripciones de 6 renglones en todos los
  teléfonos; título en 1. Iconos en un renglón en todos. Uniones 3→4 y 4→5 iguales (±1).
  Lados = logo/CTA; sin scroll horizontal ni fantasma. Teléfono horizontal: cada ilustración
  cabe entera bajo el header.
- **`optimizacionpage.md` ejecutado (2026-11-23):** ver Performance.

### Page 6 — E-ffly (2026-11-24)

**E-ffly es el agente de IA propio de Staffly**, presentado como producto. Idea de Ian: un agente
que se adapta solo al trabajo del cliente; cuando Staffly hace un sistema, E-ffly se adapta a ese
entorno y ayuda (zapatero, panadero, lo que sea). Se escribe **E-ffly** en todo el sitio (el chat del hero decía
"Effly IA"; Ian lo pidió igual el 2026-11-27).

Fondo: azul hielo, el de la page 4, que sale del blanco de la page 5 (`bg-ice-fade`).

| Archivo | Qué hace |
|---|---|
| `src/lib/effly.ts` | Los 3 negocios (textos, módulos, conversación), los 3 pasos y los estados de la demo. Única fuente de verdad |
| `src/components/sections/HomePage6.tsx` | Server: "Te presentamos a / **E-ffly**" + mascota + descripción; abajo "Cambia el negocio. E-ffly se adapta." + demo |
| `src/components/effly/EfflyHero.tsx` | Server: la mascota grande: flota, parpadea y saluda (CSS) |
| `src/components/effly/EfflyFigure.tsx` | Figura que parpadea: cuerpo + ojos en otra capa |
| `src/components/effly/EfflyDemoSlot.tsx` | Client mínimo: tamaño de la escena y carga diferida de la demo |
| `src/components/effly/EfflyDemo.tsx` | Client: guion y actor en el podio |
| `src/components/effly/EfflySteps.tsx` | Server: los 3 pasos. La demo pone `data-phase` en su contenedor y el CSS enciende el actual (el color del título va en el CSS, no en una utilidad) |
| `src/components/effly/SystemWindow.tsx` / `tradeViews.tsx` | El sistema del cliente: uno distinto por negocio (inventario por tallas, órdenes de trabajo, producción de pan) |
| `src/components/effly/EfflyPanel.tsx` | El chat de E-ffly: conecta, aprende, contesta y hace la tarea |
| `src/lib/pausableClock.ts` / `whenNear.ts` | Reloj pausable y carga al acercarse, compartidos con la demo de FaceSync |

- **Guion** (~15 s por negocio, da la vuelta solo, uno tras otro; la barra de pestañas
  Zapatería/Taller/Panadería **se quitó**, Ian 2026-11-24: no volver a proponerla):
  1. *Se conecta* (E-ffly con laptop) → 2. *Aprende* (E-ffly con "?": una banda de luz lee el
  sistema y se palomean 3 cosas) → **se viste** de ese negocio en el podio → 3. *Ayuda*: el dueño
  escribe, E-ffly contesta, hace la tarea y **el sistema cambia** (tallas "+6" y pedido nuevo; la
  orden pasa a Listo con "Cliente avisado"; conchas 120 → 180, hornos e insumos). La tarjeta del
  paso en curso se enciende. Su cara en el chat dice qué hace (laptop / pensando / celebrando).
- **Assets** (`src/assets/effly-page6`, de las dos láminas de Ian, que se quedan como originales):
  figuras recortadas y ampliadas con Lanczos; los **ojos van en su propia capa** (extraídos del
  visor como luz) para parpadear, y la mascota principal trae además el **brazo** aparte, que
  continúa por debajo del cuerpo para que al saludar no se abra un hueco. `split` es la línea
  entre los dos ojos y `centers` el centro de cada uno, en % del lienzo.
- Colores por negocio: `data-trade` pone `--trade` / `--trade-soft`; los leen `bg-trade`,
  `text-trade`, `bg-trade-soft` (`@theme inline`). El chat siempre va en azul de marca.
- Negocios genéricos ("Zapatería", "Taller", "Panadería"), datos inventados. **Sin métricas ni
  promesas**: solo lo que ya dice el servicio de Agentes IA & Automatizaciones.
- Primer pintado y `prefers-reduced-motion` = escena terminada de la zapatería. Fuera de pantalla no corre nada (medido: 0 animaciones).
- Tamaño: 1em = 1/80 del ancho; angosto (< 40rem) 1/40 con su propia composición (sistema arriba,
  chat abajo a la derecha, E-ffly abajo a la izquierda). Mide 1.6–2.3 pantallas en PC.
- En celular el título va **antes** de la mascota.
- **`responsivo.md` ejecutado (2026-11-24):** sección de flujo. El *dibujo* de la mascota y el
  brazo del zapatero caen en la línea del logo (131.5 vs 132 px en 1440; móvil 16/16), la "E" del
  nombre alineada ópticamente con la "T" (`desk:-ml-[0.11em]`). PC: copia centrada con la mascota
  (aire 46|46 a 86|86), arriba = abajo (1024 69/69 · 1366×657 64/64 · 1440 81/81 · 1536×730
  66/66 · 1920 97/97). Apilado: título → mascota = mascota → texto (SE 16 · 14 20 · 16 20 · Pro
  Max 23 · iPad 25), descripción de **3 renglones** en todos (`--text-effly-lead`), título del
  demo en 2, tarjetas de los pasos del mismo alto (`auto-rows-fr`). La presentación cabe en una
  pantalla del SE en adelante. Teléfono horizontal: mascota con `landscape:max-w-[min(100%,20rem)]`.
  Ningún texto cortado en los 3 negocios (en celular las órdenes del taller van sin icono).
  Unión 5→6 = las demás (±1), sin corte de color, sin scroll horizontal ni fantasma.
- **`optimizacionpage.md` ejecutado (2026-11-24):** ver Performance.

### Page 7 — Nosotros (2026-11-24)

Pedido de Ian: el **logo completo de Staffly a la derecha, grande, plano y quieto**; a la izquierda
título, descripción, redes y "tiempo efectivo trabajando con clientes" (**nada de años de
experiencia**). Mismo fondo que la page 6 (azul hielo continuo).

Se probó un logo en 3D animado (grosor, luz, anillos, se dibujaba solo) e Ian lo quitó: **el logo
original, plasmado, sin animaciones**. También quitó las píldoras con los 7 servicios. No volver a
proponerlos.

| Archivo | Qué hace |
|---|---|
| `src/components/sections/HomePage7.tsx` | Server: "Tu operación, **hecha software.**", descripción, redes, tarjeta de tiempo y logo |
| `src/assets/page7/staffly-logo.svg` | El logo oficial **vectorizado** desde `public/logo.webp` (solo mide 753 px y grande se veía manchado; el original ya no está en el escritorio). Mismos colores, coincidencia 0.99 |
| `src/components/about/SocialLinks.tsx` | Instagram, WhatsApp, correo (icono de Outlook) y GitHub: botones redondos, solo icono |
| `src/lib/contact.ts` | Enlaces, correo y WhatsApp (número de Ian, 2026-11-24): lo usan este icono y "Adquirir en Windows" de la page 5 |
| `src/components/about/TimeCard.tsx` / `src/lib/about.ts` | Tarjeta "Tiempo efectivo trabajando con clientes": reloj de 5 tramos y palabra que cambia (los 5 pasos de la page 3) |

- **`EFFECTIVE_HOURS` está en `null`** (`src/lib/about.ts`): no hay dato real, así que la tarjeta no
  trae número. Cuando Ian lo dé, se pone ahí y aparece grande. **Nunca inventarlo.**
- En PC el logo mide 92.5 % de su columna, pegado a la línea del CTA: así queda a ~95 px del texto (Ian,
  2026-11-24: "está muy pegado").
- El icono de Outlook está dibujado a mano (Microsoft retiró el suyo de las librerías libres).
- Cabe en una pantalla en PC. Unión 6→7 = las demás, sin corte de color. En celular el orden es
  título → logo → texto → redes → tarjeta.
- **`responsivo.md` ejecutado (2026-11-24):** apilado con padding = gap + `content-evenly` (afuera =
  adentro, exacto): SE 31 · 14 59 · 16 60 · Pro Max 73 · iPad vertical 84 · horizontal 14 (scroll).
  Cabe en una pantalla del SE en adelante (antes 1.07). PC: 1024 112/112 · 1366×657 73/73 · 1440
  181/181 · 1536×730 105/105 · 1920 271/271, logo centrado con el texto. Título 2 renglones, texto 3
  y tarjeta 3 en todos los teléfonos. `HomeRhythm` mide título y tarjeta (la grilla mide toda la
  pantalla): el `data-rhythm` va en `TimeCard`.
- **`optimizacionpage.md` ejecutado (2026-11-24):** ver Performance.

### Page 8 — Cuéntanos tu idea (2026-11-24)

Boceto de Ian: personaje tomando nota a la izquierda; a la derecha el título "Cuéntanos tu **idea**"
y el formulario: **nombre, correo, ¿cuál es tu idea? y Enviar**. Fondo parecido al de la page 2
(blanco con `why-disc` y `why-wash`), saliendo del azul de la page 7 (`bg-ice-out`).

| Archivo | Qué hace |
|---|---|
| `src/components/sections/HomePage8.tsx` | Server: título, personaje y tarjeta. Los sombreados van en una caja interna `isolate` (la sección no lleva position/z-index y su fondo sólido taparía una capa `-z-10` propia) |
| `src/components/idea/IdeaForm.tsx` | Client: validación en español, enviando / gracias / error, trampa antispam (`botcheck`). Sin JS es un formulario normal |
| `src/lib/contact.ts` | `FORM_ENDPOINT` y `FORM_KEY` de **Web3Forms** (clave pública por diseño) |
| `src/app/privacy/page.tsx` / `src/lib/legal.ts` | Aviso de privacidad (pedido por Ian). **Falta el domicilio** (`LEGAL.address` en `null`): la ley lo pide y solo Ian lo tiene. El texto lo debe revisar alguien que sepa |
| `src/assets/page8/writer.webp` | El personaje, recortado y restaurado |

- **Correo:** Web3Forms lo entrega en `stafflymx@hotmail.com` con el correo del visitante como
  Reply-To: Ian le da Responder en Outlook y va directo al cliente. El formulario está dado de alta
  con `localhost`: **al publicar hay que cambiarlo por el dominio** en app.web3forms.com. Plan gratis
  ~250 envíos/mes (dato de terceros). Si un día hay dominio propio, se cambia a Resend sin tocar el
  diseño. Hotmail no sirve para *enviar* (Microsoft cerró el acceso con contraseña).
- **Probar sin mandar correos:** simular `fetch` hacia `web3forms` en el navegador; no enviar
  mensajes de prueba sin avisar a Ian.
- **El personaje** llegó con la cuadrícula de transparencia pintada y los ojos y lentes borrados por
  partes. Se rehízo: piel por difusión, ojos y armazón redibujados con el estilo de los demás
  avatares, fondo recortado con GrabCut y bordes limpios. El original se queda en la carpeta.
- La caja del texto crece para que la tarjeta termine donde pisa el personaje.
- **`responsivo.md` ejecutado (2026-11-24):** apilado es de flujo (1.2–1.6 pantallas): título →
  personaje = personaje → tarjeta (SE 17 · 14 22 · Pro Max 25 · iPad 27) y aire arriba = abajo (SE
  80 · 14 93 · Pro Max 105 · iPad 112). La tarjeta completa, con el botón, cabe en una pantalla del
  SE. PC: aire parejo (1024 84/84 · 1366×657 54/54 · 1440 103/103 · 1920 185/185), personaje en la
  línea del logo, tarjeta en la del CTA y los dos terminan en el mismo renglón. Teléfono horizontal:
  personaje `landscape:w-[11.5rem]` (era miniatura, 98 px). Campos y botón de 48 px.
- El "¡Gracias!" ocupa el alto exacto del formulario: nada se mueve al enviar.

### Aparición del texto al hacer scroll (2026-11-24)

Pedido de Ian: **solo los textos** de las pages aparecen al llegar; **nada de ilustraciones,
animaciones, tarjetas, botones ni logos**.

- `src/components/layout/TextReveal.tsx` (client, no pinta nada) + `data-reveal=""` en cada texto.
  Mismo efecto que el título de la page 2: sube 26 px y se aclara en 0.9 s; los que entran juntos
  van a 110 ms. Una sola vez.
- Lo llevan: títulos de las pages 3–8, descripciones de 4, 6 y 7, y los textos de la tarjeta de
  tiempo. **No** lo llevan las descripciones de FaceSync y PixelSound ni los 3 pasos de E-ffly (Ian
  se los quitó el mismo día: no se veía bien). Las pages 1 y 2 ya tenían el suyo; las tarjetas de la 3 también.
- Nada viene oculto en el HTML: al hidratar, lo que está debajo de la pantalla pasa a `wait`
  (transparente, **sin moverse**, para no alterar lo que mide `HomeRhythm`/`SectionLanding`). Sin JS o
  con `prefers-reduced-motion` el texto está ahí y ya.
- Texto nuevo en una page → `data-reveal=""`. **No** ponerlo en el elemento que lleva
  `data-section` (se mueve mientras entra): ese va en su contenedor.

### Footer — mapa de navegación (2026-11-24)

Pedido de Ian: **igual al de deska.dev** (mismo tamaño y acomodo), **sin** selector de idioma ni
de tema. Va en `layout.tsx`, en todas las páginas. Claro, como el resto (los oscuros se descartaron).

| Archivo | Qué hace |
|---|---|
| `src/components/layout/Footer.tsx` | Server: logo + descripción + redes, 5 columnas, línea y dos textos de cierre |
| `src/lib/siteMap.ts` | Columnas y enlaces. Única fuente de verdad (Soluciones y Metodología salen de sus datos) |
| `src/components/ui/SocialIcons.tsx` | Iconos de marca, a color o `mono` (footer). Los usa también la page 7 |
| `src/components/layout/SectionLanding.tsx` | Client: aterriza en la sección del URL y atiende esos enlaces dentro del home (ver "Rutas") |

- Medidas tomadas de deska: padding 64/48, marca 1.3fr + 5 columnas, gap 40/32, textos 13.5px
  (`--text-footer`), enlaces de 32px, iconos 18 en 32, 56px antes de la línea, cierre 13px (el de
  la derecha en mono). Cortes: 1 columna, 2 desde 561px, 5 desde 861px, 6 desde 1101px. Lo único
  distinto: los lados son los del `container-page` (línea del logo/CTA).
- Es más bajo que el de deska (487 vs 629 px en 1440) porque tiene menos enlaces.
- **Soluciones y Metodología llevan a rutas que todavía no existen** (404), igual que el menú.
- **`responsivo.md` ejecutado (2026-11-24):** lados = logo/CTA en los 13 tamaños, sin scroll
  horizontal. **Pendiente de Ian:** los enlaces miden 32 px (como deska) y el estándar pide 44 px en
  táctil; subirlos alargaría el footer del celular ~350 px.
- El logo lleva `sizes` propio (≥ 2× en PC).
- `scroll-padding-top` en `html` deja cada sección bajo el header.
- Los paneles y el menú móvil se cierran al tocar un enlace, y `motion` regresa el scroll a donde
  estaba tras medir su alto (`window.scrollTo`): eso corta el recorrido. `SectionLanding` espera a que
  desaparezcan (`data-menu`) antes de hacer scroll. Un panel nuevo con enlaces a secciones necesita `data-menu`.
- **El logo (barra y footer) lleva al inicio del home** (Ian, 2026-11-24): estando en el home sube hasta
  arriba y deja la ruta en `/`; desde otra página abre el home desde arriba. También lo hace `SectionLanding`.
- `data-scroll-behavior="smooth"` en `<html>`: sin eso, Next 16 deja el scroll a la mitad al cambiar de página
  (aviso → home se quedaba a la altura en la que ibas).
- Por qué existe `SectionLanding`: `HomeRhythm` y ScrollTrigger mueven las secciones después de aterrizar.

### Hero rediseñado: demo en vivo (2026-11-20)

Ian pidió **nada de avatares, SVG animado ni motion** en el hero (la page 2 ya usa eso) y, como
referencia, el hero de deska.dev: **su app recreada en HTML real que funciona sola**. Opción
elegida: "realista con vida". Título + descripción a la izquierda (como antes), demo a la
derecha, sobre el patrón de puntos.

- Se probó un panel azul en diagonal detrás de la demo (boceto de Ian, mismo día) y **Ian lo
  quitó**: queda solo la malla de puntos. No volver a proponerlo. La descripción, que se había
  quitado en PC por el panel, **volvió**.

| Archivo | Qué hace |
|---|---|
| `src/components/hero/LiveDemo.tsx` | Client: dos guiones en paralelo (chat y tienda), pausa fuera de pantalla / pestaña oculta, composición |
| `src/components/hero/demoData.ts` | Tienda genérica "Ventas": productos, conversaciones, pedidos de otros canales, transiciones puras del estado |
| `src/components/hero/DemoDashboard.tsx` | Back office en ventana de navegador (`ventas.mx/panel/inventario`): inventario, ventas de hoy, pedidos por hora, barra con la llamada a la API |
| `src/components/hero/DemoChat.tsx` | Bandeja de **E-ffly** (la IA de Staffly): el chat que el agente contesta |
| `src/components/hero/DemoPhone.tsx` | App del celular: pedidos de hoy de todos los canales + notificación del sistema |
| `src/components/hero/CountUp.tsx` | Número que cuenta hasta su valor nuevo (700 ms) |
| `src/components/hero/demoIcons.tsx` | Iconos de UI (trazo 1.8, como un set real) |

Ajustes de Ian (2026-11-20): nada de "Olmo Muebles" → **"Ventas"** (logo "V", URL
`ventas.mx`); en el chat **sin "WhatsApp · en línea"** y la etiqueta es **"E-ffly"** (antes "Effly IA", cambiado 2026-11-27); el
panel y los pedidos con **más movimiento**, el chat se queda como estaba.

- **Realista, no animado.** Nada flota, rebota ni "aparece con pop". Solo pasa lo que pasaría
  en una app de verdad, en dos guiones a la vez:
  - **Chat:** entra un mensaje, E-ffly "escribe…" (tiempo según el largo) y contesta; si hay
    venta, el pedido se crea con su último mensaje.
  - **Tienda** (cada 2.3 s un evento): pedidos de "Tienda en línea" y "Mostrador", el webhook
    de pagos (Pendiente → Pagado), pedidos que avanzan (Pagado → En camino → Entregado),
    reabasto de lo que baja de 2 (fila en verde) y la llamada a la API de cada cosa.
  - Cada pedido: baja el stock (la fila se tiñe), "Ventas de hoy" y "Pedidos" **cuentan** hasta
    el valor nuevo (+chip), crece la barra de la hora actual, el celular lo **inserta arriba**
    empujando la lista y cae la notificación (3.4 s).
  - "En vivo" con un punto que late (transform + opacity). CSS (`demo-*` en `globals.css`) +
    estado de React. **Sin GSAP ni motion.**
- Los datos son de un negocio **ficticio**; nunca presentarlos como resultados de Staffly.
- Primer pintado = una venta recién cerrada (escena completa aunque el JS no corra). Con
  `prefers-reduced-motion` se queda ahí.
- La composición escala como una pieza: `1em = 1/40` del ancho, todo en `em`. **La misma en
  todas las pantallas** (Ian, 2026-11-20: en celular también va el diagrama completo): back
  office + chat + celular. Desktop: alineada al borde del CTA del header. Apilado: tope
  `min(100%, 43svh)` para que el iPhone SE siga cabiendo en una pantalla con el botón; en
  horizontal (`landscape:`) `min(100%, 20rem)`, porque ahí igual hay scroll y el tope por alto
  la haría miniatura.
- `responsivo.md` ejecutado (2026-11-20) y re-medido con el diagrama completo en celular:
  SE 21 · 14 37 · 16 38 · Pro Max 45 · iPad mini vertical 58 · horizontal 14 (afuera =
  adentro, ±0) · 1024 159/159 · 1440 223/223 copy y 175/175 demo · 1920 313/313 y 265/265.
  Lados = logo/CTA exactos, separación copy → demo 48 px, 4 renglones en todos, sin scroll
  horizontal ni fantasma.
- **Texto de la demo chico**: lo más pequeño (etiquetas del celular) mide ~3–5 px en
  teléfonos y 5.6–7 px en desktop; el chat y la tabla, ~5–6 px en teléfonos y ~8–10 px en
  desktop. Es una "captura" a escala, a propósito; si Ian lo
  quiere más legible hay que simplificar la demo, no agrandarla.

### Composición del hero (desktop)

Decidido 2026-11-19: el hero es **simétrico en los dos ejes**. No volver a sangrar ni empujar la
escena con `translate`; eso fue lo que rompió los márgenes.

- **Horizontal:** el título arranca en el borde izquierdo del contenedor y el *dibujo* de la escena
  termina en el borde derecho — las mismas líneas del logo y del CTA del header. Funciona porque
  el `viewBox` abraza el dibujo (ver `sceneData.ts`); si se agrega algo a la escena que salga de
  esos límites, re-medir con `getBBox()` y ajustar `VIEW_*`.
- **Vertical:** el hero mide `100svh − header` y la fila va centrada con `py` iguales, así que el
  aire de arriba = el de abajo. Nada de `pb-*` compensatorios en el texto.
- **Proporciones:** columnas 44 / 56 con `gap-12`. El título usa `text-display-split`, que se
  calcula desde el ancho de su columna para que la frase rotativa más larga (~6.1em) siempre
  quepa en una línea. Si cambian las columnas o las frases, recalcular ese token.
- Verificado (2026-11-19) a 1024 / 1440 / 1920: márgenes laterales iguales al logo/CTA, aire
  vertical idéntico, sin scroll horizontal. Medir con las animaciones de entrada ya terminadas:
  el `hero-lift` desplaza el texto mientras corre.

### Hero en móvil y tablet: fluido por alto y ancho

Decidido 2026-11-19. Aplica a **todo lo que no es `desk`**. `desk` es un `@custom-variant` en
`globals.css`: ≥ 1024 px **y** (horizontal **o** mouse). Así un iPad en vertical (táctil) usa el
layout apilado, y una ventana de PC conserva el de escritorio, tenga la forma que tenga. El hero
usa `desk:`, no `lg:`; el header sigue en `lg:`.

- **Todo escala con el alto y el ancho de la pantalla**, no solo con el ancho:
  `--text-hero` (título), `--text-hero-lead` (descripción), `--hero-gap` (espacios) y la escena
  con `max-w-[min(100%,62svh)]`. Un teléfono alto recibe elementos más grandes en la misma
  proporción, en vez de huecos.
- **Mismos 4 renglones en todos lados**: el h1 tiene `max-w-[7em]` →
  "Sistemas / diseñados / alrededor de / <frase>". Medido: "Sistemas diseñados" 8.97em,
  "alrededor de" 5.64em, frase más larga "tus empleados" 6.62em. Si cambian las frases o el
  título, re-medir.
- **Margen de afuera = espacio de adentro**: padding = gap = `--hero-gap` + `justify-evenly`, así
  el sobrante se reparte igual arriba, entre elementos y abajo.
- Título → descripción va por tipografía (`0.55 × --text-hero`), no por espacio sobrante.
- Medido (afuera = adentro): SE 375×667 → 21 · iPhone 14 → 49 · iPhone 16 → 50 ·
  16 Pro Max → 58 · iPad mini vertical → 41. Escritorio 1440 sin cambios (125/125, 211/211).
- **Límite conocido:** teléfono en horizontal (~390 px de alto) no cabe en una pantalla y hace
  scroll. Es esperado. El iPad Pro vertical *real* (táctil) no se pudo emular aquí: la emulación
  ≥ 768 px reporta mouse, así que cae en `desk`.
- Header compacto: `--header-h` 3.5rem y `--logo-h` 22px; desde `lg` vuelven a 4.5rem / 30px.
- El botón **Solicitar Demo** del hero solo existe fuera de `desk`.
- Ese botón es el `primary` de siempre (contorno, sin relleno). Se probó una píldora rellena
  con degradado, brillo y flecha en chip (2026-11-19) y Ian la descartó: no volver a proponerla.

### Botones (`src/components/ui/Button.tsx`)

- Sin relleno en reposo: contorno + halo azul (`primary`) o contorno gris (`ghost`).
- **Hover solo en la superficie, nunca en el texto** (decidido 2026-11-19): tinte `brand-50` que
  aparece y el halo que se abre, en 300ms, sin levantar el botón. La etiqueta no se mueve ni
  cambia de color. Se probaron y descartaron: levantar + rebote, y un "giro" de la etiqueta.
- Al presionar/tocar: `scale(0.98)` y el halo se aprieta.

### Menú móvil (< lg)

Decidido 2026-11-19. Vive en `src/components/layout/MobileMenu.tsx`.

- Solo las **5 entradas del nav** (Soluciones, Casos de éxito, E-ffly, Metodología, Nosotros) + el botón
  Solicitar Demo al final.
- **Soluciones y Metodología son acordeones**: al tocarlos se despliegan hacia abajo, con una
  guía vertical a la izquierda; el abierto se marca con fondo `brand-50` y anillo `brand-200`.
  Uno abierto a la vez.
- Cada hijo lleva **su ilustración como icono**: `SolutionGlyph` para servicios y `MethodGlyph`
  para etapas, las mismas de los paneles de desktop. Nada de iconos nuevos.
- El menú hace scroll por su cuenta (`max-h: 100svh − header`): con un grupo abierto no cabe en
  un iPhone SE, y el header es sticky.
- Para probarlo en el pane del navegador: si el pane está oculto, `motion` no avanza (rAF
  pausado) y el acordeón se queda en `height: 0`. No es un bug; verificar con el pane visible.

### El título rotativo del hero

El h1 del home es **mitad fijo, mitad rotativo**: "Sistemas diseñados alrededor de" + una frase que
cambia sola. Las frases apuntan a un servicio **sin nombrarlo** — hablan de lo que el cliente tiene,
no de lo que Staffly vende.

Viven en `PHRASES` dentro de `src/components/sections/HeroCopy.tsx`. Reglas al editarlas:

- **Máximo ~13 caracteres.** Van en una línea a tamaño display dentro de una máscara de altura fija;
  una frase que haga wrap rompe el slot.
- Mismo patrón gramatical en todas (`tu…` / `tus…`), si no el cambio se siente roto.
- Lista actual (Ian, 2026-11-19): **tu negocio** (primera, y la que leen los lectores de
  pantalla), tus ventas, tus procesos, tu operación, tu inventario,
  tus empleados. Se quitó "tu infraestructura" porque no cabía en desktop. **Ojo:** "tus
  empleados" se corta ~27 px en laptops de 1024 px; en 1440 y en móvil cabe.
- Lectores de pantalla reciben solo `PHRASES[0]` vía `sr-only`; el slot visible va `aria-hidden`.

**Cómo está hecho, y por qué así:** es **un solo `<span>`** al que se le cambia el `textContent`
mientras está fuera de cuadro. No es un stack de frases superpuestas. Un stack tiene un modo de
fallo que este no: si la timeline se desincroniza, todas quedan ocultas y el título se queda en
blanco. Con un solo nodo, si GSAP no corre, simplemente se queda la frase que haya — nunca vacío.
Tampoco hace falta estado de reposo en CSS ni hay parpadeo antes de hidratar.

**Al volver al home sin recargar** (bug de Ian, 2026-11-26: home → una página de Soluciones → logo, la frase ya no se
veía): Next 16 deja el home vivo y oculto mientras se ve otra página (`cacheComponents`) y al volver vuelve a correr el
efecto sobre el **mismo** nodo. Si la vuelta se cortó con la palabra a media salida, se quedaba pegado
`translate(0%, -135%)`; GSAP armaba el loop encima y la frase vivía 98 px arriba de su máscara, invisible. Por eso el
efecto empieza con `gsap.set(el, { y: 0, yPercent: 0, opacity: 1 })`. Probado con 16 vueltas (PC y celular, saliendo en
distintos momentos): siempre regresa a su lugar y sigue rotando. **Cualquier loop de GSAP del home** que pueda cortarse a
media animación necesita lo mismo.

**Despeje de la máscara:** `TRAVEL` (135 %) es cuánto se sale la palabra. Tiene que superar
`alto_máscara − alto_palabra` con margen. Con `1.28em` de máscara y la palabra en ~`1.16em`, el
135 % deja ~6 px abajo y ~13 px arriba. Con 110 % quedaba en **−4 px**: la frase oculta asomaba
dentro de la máscara. Si cambias el `line-height` del display o la altura de la máscara, revisa
ese despeje.

---

## 1. Cómo trabajamos (regla principal)

El desarrollo es **boceto-driven**. El flujo es siempre el mismo:

1. Ian manda el **boceto de una page** (imagen, Figma, screenshot o descripción).
2. Ian describe **cada detalle** que quiere.
3. Claude implementa esa page **lo más parecido posible al boceto**.
4. Ian pide retoques. Claude los aplica.
5. Solo cuando la page queda aprobada se pasa a la siguiente.

### Estándares por page (2026-11-19)

Al terminar el diseño de una page, Ian pide correr dos procedimientos fijos. Son la misma receta
para todas las pages, sacada de lo que se hizo en la page 1, para que ninguna quede con
configuraciones revueltas:

| Ian dice | Archivo | Qué hace |
|---|---|---|
| **"ejecuta responsivo.md"** | [`responsivo.md`](responsivo.md) | Layout `desk` vs apilado, simetría, escala por alto y ancho, renglones consistentes, táctil, matriz de 9 dispositivos y criterios de aceptación |
| **"ejecuta optimizacionpage.md"** | [`optimizacionpage.md`](optimizacionpage.md) | Build limpio, línea base en producción, imágenes, fuentes, JS, animaciones, caché, verificación antes/después |

Se siguen **al pie de la letra y en orden** (primero responsivo, luego optimización), con el
reporte que cada uno pide al final. Si algo nuevo se decide en una page, se actualiza el `.md`
correspondiente además de esta guía.

**Reglas duras:**

- **No inventar secciones, textos ni páginas** que no estén en el boceto. Si falta algo, preguntar — no rellenar.
- **No rediseñar** lo que Ian ya definió. Si algo se ve mal, decirlo en una línea y seguir implementando lo pedido.
- Fidelidad al boceto > opinión de diseño. Las desviaciones solo se aplican si Ian las aprueba.
- Si el boceto es ambiguo en algo que cambia el resultado (espaciados, breakpoints, estado hover), preguntar **antes** de implementar; lo demás se resuelve con buen criterio.
- Trabajar **una page a la vez**. No adelantarse a páginas futuras.
- Fases chicas y verificables. Nada de refactors grandes sin pedirlo.

**Idioma:** conversación en español. Código, nombres de archivos, variables, comentarios, **rutas del sitio** (ver "Rutas") y commits en **inglés**.

---

## 2. Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| Lenguaje | TypeScript (strict) |
| UI | React 19 |
| Estilos | Tailwind CSS v4 (config CSS-first en `globals.css`) |
| Lint | ESLint (`eslint-config-next`) |
| Bundler | Turbopack |
| Package manager | npm |

Comandos:

```bash
npm run dev     # dev server -> http://localhost:3000
npm run build   # build de producción
npm run start   # servir el build
npm run lint    # eslint
```

> **Next.js 16 trae breaking changes respecto a versiones anteriores.** Antes de escribir
> código de framework (rutas, params, metadata, caching, server actions), consultar
> `node_modules/next/dist/docs/`. `AGENTS.md` en la raíz lo repite y lo regenera `next dev`
> — no borrarlo.

> **GOTCHA — Turbopack no ve algunas ediciones de `globals.css`.** Si una herramienta reescribe
> el archivo completo (en vez de editarlo en sitio), el watcher no dispara y el dev server sigue
> sirviendo el CSS viejo: los estilos nuevos simplemente no existen en la página y se pierde un
> rato buscando un bug que no está en el código. Comprobarlo desde la consola del navegador:
>
> ```js
> [...document.styleSheets].flatMap(s=>[...s.cssRules]).some(r=>r.cssText.includes('.mi-clase'))
> ```
>
> Para forzarlo: `printf '
' >> src/app/globals.css`. Si ni así, `rm -rf .next` y reiniciar.

> **GOTCHA — el build tiene que ser Turbopack (2026-11-19).** No hay `postcss.config`: Tailwind
> solo se procesa con el loader `@tailwindcss/turbopack` declarado en `next.config.ts`. Un build
> con `--webpack` compila "bien" pero **sale sin estilos** (el CSS queda con ~28 reglas y la
> página se ve en blanco y negro). El script era `next build --webpack`; se cambió a
> `next build`. Para comprobar un build: `grep -c "bg-brand-50" .next/static/chunks/*.css` debe
> dar ≥ 1, y `grep -o desk .next/static/chunks/*.css | wc -l` también ≥ 1.

> **GOTCHA — la caché del build de Turbopack puede servir CSS viejo (2026-11-19).** Tras
> agregar el `@custom-variant desk`, `npm run build` salió "bien" pero sin ninguna regla
> `desk:` — en producción la PC habría visto el diseño de celular. En dev sí estaban. Si un
> cambio de CSS no aparece en el build: `rm -rf .next/cache/turbopack` y volver a construir
> (es solo caché; el dev server usa `.next/dev`).

> **Probar en el celular (2026-11-19).** El dev server solo acepta `localhost`; desde otro
> dispositivo la página se ve pero **no hidrata** (texto, escena y menú congelados).
> `allowedDevOrigins` en `next.config.ts` tiene la IP de la PC en el Wi-Fi (`192.168.100.57`).
> Si el router le cambia la IP, actualizarla ahí. Solo afecta a `next dev`.

> **Errores del navegador en el log (2026-11-26).** El dev server guarda lo que la consola del navegador manda
> (también la del celular) en `.next/dev/logs/next-development.log`, con el diff completo de React. Ahí se vio que el
> "A tree hydrated but some attributes…" del iPhone eran `__gcrremoteframetoken` (en `<html>`) y `__gcruniqueid` (en el
> formulario y sus campos): los mete **Chrome de iPhone** para su autocompletado antes de que React hidrate. No es
> código nuestro: `suppressHydrationWarning` en `<html>` (`layout.tsx`) y en el formulario y sus campos (`IdeaForm`).
> Solo apaga el aviso de atributos de ese elemento. Un formulario nuevo necesita lo mismo.

**No agregar dependencias sin preguntar.** Si una librería de verdad hace falta (animación, iconos, forms), proponerla con una línea de justificación y esperar el OK.

### Stack de animación

Instalado para la escena 2.5D del home (hero interactivo):

| Paquete | Versión | Para qué |
|---|---|---|
| `motion` | 14.0.0 | Animaciones de componentes React, transiciones, microinteracciones, scroll-linked (`useScroll` / `useTransform`) |
| `gsap` | 3.15.0 | Timelines coordinadas, animación de SVG, movimientos complejos |
| `@gsap/react` | 2.1.2 | Hook `useGSAP` — scoping y cleanup automático en React |
| SVG nativo | — | Las conexiones del flujo. Sin librería extra |
| `gsap/ScrollTrigger` | (en gsap) | Animaciones ligadas al scroll (page 2). Viene dentro de `gsap`, no se instala aparte |

**Stack oficial de animación (Ian, 2026-11-20): GSAP + ScrollTrigger, Motion, SVG + CSS.**
Ya está todo instalado; no agregar otra librería de animación.

- Scroll que "fija" una pantalla: `position: sticky` + ScrollTrigger leyendo el progreso
  (patrón de `WhyStory`). No `pin: true` salvo que sticky no alcance.
- Loops infinitos: construidos `paused` y solo corriendo lo que está en pantalla.

GSAP 3.15 incluye **todos los plugins gratis** (los viejos de Club): `MotionPathPlugin`,
`DrawSVGPlugin`, `MorphSVGPlugin`, `ScrollTrigger`, `Observer`, `Flip`, `SplitText`,
`Physics2DPlugin`, `InertiaPlugin`, `ScrollToPlugin`, `TextPlugin`, `CSSRulePlugin`,
`EaselPlugin`, `PixiPlugin`, `ScrambleTextPlugin`, `PhysicsPropsPlugin`.

**Reglas de uso:**

- Todo componente animado lleva `"use client"`. GSAP y los hooks de motion tocan el DOM.
- GSAP siempre dentro de `useGSAP({ scope })` — nunca `useEffect` a mano. El hook limpia solo.
- `gsap.registerPlugin(...)` una sola vez por módulo, a nivel de archivo, antes del componente.
- Plugins por import directo: `import { MotionPathPlugin } from "gsap/MotionPathPlugin"`.
  Nunca importar todo `gsap/all` — rompe el tree-shaking.
- Partículas sobre líneas: `MotionPathPlugin` sobre un `<path>` SVG. Dibujar la línea: `DrawSVGPlugin`.
- Repartir el trabajo: motion para entrada/hover/estado de componentes, GSAP para la timeline
  maestra de la escena. No animar la misma propiedad del mismo nodo con las dos.
- Respetar `prefers-reduced-motion`: la escena debe degradar a un estado estático legible.
- Animar solo `transform` y `opacity`. Nada de animar `top`/`left`/`width` en loops.

---

## 3. Estructura de carpetas

```
src/
  app/              # rutas (App Router). Una carpeta por page.
    layout.tsx      # layout raíz: fuentes, metadata, Header/Footer
    page.tsx        # home
    globals.css     # tokens de diseño + base Tailwind v4
  components/
    ui/             # primitivas reutilizables (Button, Card, Badge...)
    sections/       # bloques de página (Hero, Services, CTA...)
    layout/         # Header, Footer, Nav
  lib/              # helpers, constantes, utils
public/             # imágenes, logos, fuentes locales, favicon
```

Reglas:

- Un componente por archivo. Nombre de archivo en `PascalCase.tsx`.
- Imports con alias `@/` (ej: `import { Button } from "@/components/ui/Button"`).
- **Server Components por defecto.** `"use client"` solo cuando haya estado, efectos o eventos del navegador, y en el componente más chico posible.
- Secciones de página van en `components/sections/`, no inline dentro de `page.tsx`. `page.tsx` solo compone.

---

## 4. Estándar de diseño

El estándar de Staffly es la **suma de dos cosas**:

1. **Caricatura plástica 3D** — lo de las redes (`@staffly.dev`): avatares tipo juguete, formas
   redondeadas, sombras suaves y difusas, azul saturado sobre navy, cero contornos duros.
2. **Agencia moderna, minimalista y clara** — fondo blanco, mucho aire, tipografía fuerte y
   apretada, paleta corta, nada de ruido.

La ilustración y los personajes aportan la calidez; el layout aporta la sobriedad. Si una pantalla
se siente infantil, falta aire y tipografía. Si se siente fría, faltan los personajes y el azul.

### Paleta (muestreada de los assets de marca)

| Rol | Hex | De dónde salió |
|---|---|---|
| Azul de marca (UI) | `#294DFE` | monograma del logo oficial |
| Navy tinta | `#061938` | wordmark del logo oficial |
| Azul ilustración | `#016DFD` | sudadera y franjas de los tenis de los avatares |

**Dos azules a propósito.** La UI (botones, links, foco, acentos) usa el azul del logo. La
ilustración del hero conserva el azul de los avatares, un pelo más claro, para que los personajes
y la escena se lean como una sola pieza. No mezclar: nada de UI en azul ilustración ni al revés.

El resto de la escala (`brand-50…900`, `ink-50…900`) se deriva en `globals.css`.

### Assets de marca

| Archivo | Qué es |
|---|---|
| `public/logo.webp` | Lockup completo (monograma + wordmark), 753×195, alpha limpia |
| `public/logo-mark.webp` | Solo el monograma "S", 153×180 |
| `src/app/icon.png` | Favicon generado del monograma, 512×512 |

Se usan vía `<Logo />` (`src/components/ui/Logo.tsx`), que envuelve `next/image`. Para el
monograma solo: `<Logo withWordmark={false} />`. El original sin recortar está en
`Desktop/logo.png`.

### Tokens

**Todos los colores, radios, sombras y tipografías viven como tokens en `src/app/globals.css`.**
Prohibido escribir hex sueltos (`#1a1a1a`) o valores mágicos en componentes. Si falta un token, se agrega al token layer primero.

Uso: `bg-surface`, `text-muted`, `text-brand`, `border-line`, etc.

### Reglas visuales

- **Mobile-first.** Cada page se construye en móvil y luego sube a `md:` / `lg:`. Nunca scroll horizontal.
- **Grid y ritmo:** ancho máximo de contenido consistente, gutter lateral fijo. Espaciados en escala (4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96).
- **Jerarquía tipográfica clara:** un solo `h1` por page, tamaños fluidos con `clamp()`.
- **Dinámico pero sobrio:** animaciones de entrada sutiles, hover states en todo lo interactivo, transiciones 150–300ms. Nada que mareé ni que pelee con el contenido.
- Respetar `prefers-reduced-motion`: si está activo, se apagan las animaciones.
- **Accesibilidad:** contraste AA mínimo, foco visible en teclado, `alt` en imágenes, HTML semántico (`header`, `nav`, `main`, `section`, `footer`).
- **Imágenes:** siempre `next/image` con `width`/`height` o `fill`, nunca `<img>` suelto.
- **Fuentes:** vía `next/font`. Nada de `<link>` a Google Fonts en el head.

### Performance

- Cero layout shift. Reservar espacio de imágenes y media.
- Lazy para lo que esté bajo el fold.
- Metadata y Open Graph por page (`export const metadata`).

Optimización del 2026-11-19 (medida en build de producción, sin cambiar nada visible):

- **`motion` va diferido.** `LazyMotion` + `import * as m from "motion/react-m"`, con las
  features en `src/lib/motionFeatures.ts` (chunk aparte que llega tras hidratar). `strict` está
  activo: un `motion.div` suelto tira error, porque volvería a meter toda la librería en la
  primera carga. **Importar `m` desde `"motion/react"` no sirve**: arrastra la librería entera.
- **Arte de la escena importado, no en `/public`.** Copias de 400 px en `src/assets/characters/`
  (las de 900 px siguen en `public/characters/` para otras secciones). Al importarlas, Next les
  da URL con hash y `Cache-Control: immutable`: en visitas repetidas no hay ni una petición.
- **La escena se pausa fuera de pantalla**: `IntersectionObserver` pausa los loops de GSAP y la
  clase `.sg-paused` congela las animaciones CSS.
- **Sin Geist Mono**: no se usaba y se precargaba en cada visita.
- Números: imágenes de la escena 185 → 75 KB; bloque de `motion` en la carga inicial
  ~46 → 22 KB gzip (+14 KB que llegan después); JS inicial total ~206 KB gzip, del cual React +
  Next son ~115 KB y GSAP + escena ~43 KB.

Optimización del 2026-11-20 (page 1 con la demo en vivo + page 2), en producción:

- **El motor de la page 2 va diferido.** ScrollTrigger, MotionPath, DrawSVG y los loops viven
  en `src/components/why/whyController.ts`; `WhyStory` lo importa con `import()` dentro de
  `useGSAP` justo después de hidratar (su propio `gsap.context`, revertido en el cleanup).
  La sección está debajo del primer pantallazo: está lista mucho antes de que alguien llegue.
  JS inicial **233.0 → 203.5 KB gz** (diferido 14.1 → 43.8). GSAP core sigue en la carga
  inicial porque lo usa el título rotativo.
- **Personajes de la page 2 a ≥ 2× en desktop:** `sizes` 280 → 320px pide la copia de 530 px
  (2.5×) desde 1.25 DPR; antes quedaban a 1.7–1.9×. +15 KB por imagen en esas pantallas.
  Celular sin cambios (`40vw`).
- **Nada corre fuera de pantalla:** la frase rotativa del hero se pausa con
  `IntersectionObserver`; los loops CSS de la demo (punto "En vivo", "escribiendo…") se
  pausan con `data-paused` junto con sus guiones.

Optimización del 2026-11-21 (page 3): tarjetas en server y carrusel client mínimo (JS inicial
206.6 → 204.2 KB gz); fotos con `sizes` pensado para `object-cover` (≥ 2× en desktop, 351 KB
diferidos). Ver "Page 3" arriba.

Optimización del 2026-11-27 (`/methodology/launch`): **nada que cambiar**.

- JS propio **4.2 KB gz** (`LaunchControl`): no se difiere. Total 231.3 KB gz. Sin GSAP ni motion.
- Sin imágenes en la página salvo las de siempre (logo y el personaje de la barra): portada, diagramas y líneas son SVG/CSS.
  LCP = el párrafo (168–324 ms en PC). CLS **0**. La escena va justo bajo la portada (en 1440 asoma al cargar); al bajar se
  pausa: 0 animaciones. HTML 32.6 KB gz, CSS 30.0 KB gz. Una sola fuente.

Optimización del 2026-11-27 (`/methodology/testing`): **nada que cambiar**.

- JS propio **4.6 KB gz** (`TestRun`): no se difiere. Total 231.7 KB gz. Sin GSAP ni motion.
- Sin imágenes en la página salvo las de siempre (logo y el personaje de la barra): portada, pirámide y dibujos de las
  soluciones son SVG. LCP = el párrafo (216–240 ms en PC). CLS **0**. Fuera de pantalla: la escena en pausa, 0 animaciones.
  HTML 32.1 KB gz, CSS 29.8 KB gz. Una sola fuente.

Optimización del 2026-11-27 (`/methodology/infrastructure`): **nada que cambiar**.

- JS propio **4.2 KB gz** (`InfraBuild`): no se difiere. Total 231.3 KB gz. Sin GSAP ni motion.
- Sin imágenes en la primera pantalla (portada SVG). Logos: 12 SVG con hash e `immutable`, `lazy` (22 KB; en PC llegan con la
  carga porque la ruta queda dentro del margen de carga diferida del navegador). LCP = el párrafo (192–236 ms en PC). CLS **0**.
  Fuera de pantalla: la escena en pausa, 0 animaciones. HTML 34.9 KB gz, CSS 29.6 KB gz. Una sola fuente.

Optimización del 2026-11-27 (`/methodology/integration`): **nada que cambiar**.

- JS propio **4.9 KB gz** (`IntegrationHub`): no se difiere. Total 232.0 KB gz. Sin GSAP ni motion. Las soluciones de la
  matriz se precargan cuando llegas a ella, no al abrir la página.
- Sin imágenes en la primera pantalla (portada SVG). Logos de herramientas: 6 SVG con hash e `immutable`, `lazy`. LCP = el
  párrafo (208–224 ms en PC). CLS **0**. Fuera de pantalla: la escena en pausa, 0 animaciones. HTML 34.2 KB gz, CSS 29.1 KB
  gz. Una sola fuente.

Optimización del 2026-11-27 (`/methodology/development`): **nada que cambiar**.

- JS propio **3.8 KB gz** (`ReviewPipeline`): no se difiere. Total 230.9 KB gz. Sin GSAP ni motion. Las carpetas del árbol
  enlazan las Soluciones pero no se ven al cargar: no hay precarga extra en la primera carga.
- Sin imágenes en la primera pantalla (portada SVG). Logos del árbol: 15 SVG con hash e `immutable`, `lazy`. LCP = el párrafo
  (188–236 ms en PC). CLS **0**. Fuera de pantalla: la escena en pausa, 0 animaciones. HTML 31.2 KB gz, CSS 28.9 KB gz. Una
  sola fuente (lo monoespaciado usa la del sistema).

Optimización del 2026-11-27 (`/methodology/architecture`): **nada que cambiar**.

- JS propio **6.6 KB gz** (`DesignStages`): no se difiere. Con celular la carga mide 233.7 KB gz. **En PC llega a 302.4**
  porque "Lo diseñamos contigo" (visible al cargar) enlaza las 7 páginas de Soluciones y `<Link>` las precarga en segundo
  plano: es lo que hace instantánea la navegación y no bloquea nada. Se deja (regla 3.5).
- Sin imágenes en la primera pantalla (la portada es SVG). Logos de herramientas: 18 SVG con hash e `immutable`, `lazy`
  (~33 KB al llegar). LCP = el párrafo (220–264 ms en PC). CLS **0**. Fuera de pantalla: la escena en pausa, 0 animaciones.
  HTML 35.5 KB gz, CSS 28.5 KB gz. Una sola fuente.

Optimización del 2026-11-27 (`/methodology/analysis`):

- JS propio **5.2 KB gz** (`RequirementsBoard` + lo compartido): no se difiere. Total 232.3 KB gz (incluye el JS del home del
  prefetch del logo). Sin GSAP ni motion.
- La portada ya no tiene imagen (Ian quitó el personaje): la ilustración es SVG y lo más grande en pintar es el párrafo
  (232–260 ms en PC). CLS **0** en PC y celular.
- La S de Staffly de "Lo que ponemos nosotros" pasó de `/public` (con `Logo`, `max-age=14400`) a imagen importada
  (`src/assets/brand/logo-mark.webp`, URL con hash e `immutable`) y `sizes` por su ancho real (22 px): celular 3× **256 → 96
  px** (6.95× → 4.36×; el de 64 no alcanza los 66 px que pide), SE 2× 96 → 48, PC 1× 2.18×. Sin `alt` (el título va al lado).
- Fuera de pantalla: la escena en pausa, 0 animaciones. HTML 36.9 KB gz, CSS 28.2 KB gz. Una sola fuente.

Optimización del 2026-11-26 (`/solutions/saas-platforms`): **nada que cambiar**, la página nació con lo del estándar.

- JS propio **9.8 KB gz** (sus 4 escenas y lo compartido de Soluciones): no se difiere (la regla pide más de 10). Total 236.9
  KB gz (incluye el JS del home del prefetch del logo). Sin GSAP ni motion.
- Portada (`hoodie-glasses`): 2.23× en PC a 1× y 1.25× (30 KB), 3.08× a 2× (45 KB, tope del original de 530 px), 3.46× en
  celular a 3× (30 KB; el archivo siguiente, 256, quedaría en 2.3×), 2.56× en SE a 2× (18 KB). Escenas e ilustraciones son
  vectores: 0 KB de imagen. Logos de tecnologías SVG con hash e `immutable`, `lazy`.
- CLS **0** en PC y celular. LCP = el personaje de la portada (176–228 ms). Fuera de pantalla: 4 escenas en pausa, 0
  animaciones. HTML 37.4 KB gz, CSS 27.0 KB gz. Una sola fuente.

Optimización del 2026-11-26 (`/solutions/ecommerce`): **nada que cambiar**, la página nació con lo del estándar.

- JS propio **12.0 KB gz** (8.2 de sus 4 escenas + 3.8 compartido con las otras páginas de Soluciones: `TextReveal`,
  `StoryRhythm`, `useScene`, iconos de redes). No se difiere: hidratar las escenas al acercarse ahorraría menos de 10 KB
  una vez descontados `useScene`, los iconos que se quedan y los 4 contenedores. Total 239.1 KB gz (incluye el JS del home
  del prefetch del logo). Sin GSAP ni motion.
- Portada (`bun-peace`): 2.16× en PC a 1× y 1.25× (34 KB), 2.88× a 2× (50 KB, tope del original de 513 px), 3.34× en celular
  a 3× (34 KB; el archivo siguiente, 256, quedaría en 2.2×), 2.49× en SE a 2× (19 KB). Productos, ilustraciones y escenas
  son vectores: 0 KB de imagen. Logos de tecnologías SVG con hash e `immutable`, `lazy` (cero en la primera pantalla).
- CLS **0** en PC y celular. LCP = el personaje de la portada (180–364 ms). Fuera de pantalla: 4 escenas en pausa, 0
  animaciones. HTML 40.9 KB gz, CSS 26.7 KB gz. Una sola fuente.

Optimización del 2026-11-26 (`/solutions/web-development`): **nada que cambiar**, la página nació con lo del estándar.

- JS propio **10.1 KB gz** (sus 4 escenas, sin GSAP ni motion). No se difiere: hidratarlas al acercarse ahorraría menos de
  10 KB una vez descontados los 4 contenedores. Total 237.3 KB gz (incluye el JS del home del prefetch del logo).
- Portada: personaje a 2.11× en PC a 1× y 1.25× (30 KB), 2.99× a 2× (47 KB), 3.25× en celular a 3× (30 KB). Logos de
  tecnologías SVG con hash e `immutable`, `lazy` (cero en la primera pantalla). Ilustraciones y fotos de las escenas son
  vectores: 0 KB de imagen.
- CLS **0** en PC y celular. LCP = el personaje de la portada (168–408 ms). Fuera de pantalla: 4 escenas en pausa, 0
  animaciones. HTML 36.5 KB gz, CSS 26.3 KB gz. Una sola fuente (los textos en mono usan la del sistema).

Optimización del 2026-11-26 (`/solutions/custom-software`):

- JS propio de la página **9.2 KB gz** (sus 4 escenas, sin GSAP ni motion): no se difiere. Total 236.3 KB gz, igual que
  Apps (incluye el JS del home del prefetch del logo).
- **`sizes` y los tamaños de Next:** con un `vw` chico (`18vw`) Next mete al `srcset` su archivo de 128 px y la PC a 1×
  baja a 1.6×; con `21vw` ese archivo no entra y el de 256 px sirve en PC a 1× y a 2× y en celular a 3×. Revisar esto
  en cada imagen chica: el `vw` del `sizes` también decide qué archivos existen.
- Celular a 3× **146 → 96 KB** (poses de E-ffly 384 → 256 px; carita del chat 11.6× → 2.9×; personaje de la S 3.8× →
  2.5×), SE a 2× 80 → 78. PC: todas ≥ 2× (2.05–4.5×); las poses a 3.2–4.5× porque 256 px es el archivo más chico que da 2×
  a 1×. A 2× la carita baja el de 256 px (6.9×, 4 KB): con los tamaños de Next no hay uno que cubra 1× y 2× sin pasarse.
- CLS **0** en PC y celular. LCP = la ilustración de la portada (33 KB en 1440). Fuera de pantalla: 4 escenas en pausa,
  0 animaciones. HTML 35.2 KB gz, CSS 25.6 KB gz.

Optimización del 2026-11-26 (`/solutions/apps`):

- JS propio de la página **9.5 KB gz** (sus 4 escenas, sin GSAP ni motion): no se difiere (la regla pide más de 10). El
  total medido, 236.6 KB gz, es el mismo de ERP (234.3) e incluye el JS del home que trae el prefetch del logo.
- Personaje de la portada: `sizes` 380 → **300px** en PC (dibujado a 191 px): a 1.25× las imágenes de la primera pantalla
  bajan **48 → 29 KB** y sigue a 2.01×. Logo de FaceSync: `sizes` propio de PC, **1.56× → 2.34×** a 1× (+3 KB). A 2× y en
  celular 3× queda a 3.93× (17 KB): los tamaños de Next no dejan cubrir 2× a 1× sin pasarse a 2×.
- Logos de tecnologías: SVG con hash e `immutable`, `lazy` (cero en la primera pantalla, 27 KB al llegar).
- CLS **0** en PC y celular. LCP = la ilustración de la portada. Fuera de pantalla: 4 escenas en pausa, 0 animaciones.
  HTML 37.9 KB gz, CSS 25.3 KB gz.

Optimización del 2026-11-26 (`/solutions/erp-crm`):

- JS propio de la página 7.0 KB gz (sus 3 escenas): no se difieren. Los iconos nuevos de los menús subieron el bloque del
  header 12.4 → 14.2 KB gz (va en todas las páginas).
- Imágenes en celular 3× 219 → **107 KB**, SE 2× 86 → **62 KB** (`sizes` por ancho real, la portada y el cliente se
  pedían a 4.3–4.4×). PC sin cambios: todas ≥ 2.4×. LCP = la ilustración de la portada (46 KB).
- CLS 0 en PC y celular. Fuera de pantalla: 3 escenas en pausa, 0 animaciones. HTML 30.2 KB gz, CSS 24.4 KB gz.

Optimización del 2026-11-26 (`/solutions/ai-agents`):

- JS inicial 174.8 KB gz (no carga GSAP), de los que la página suma **9.4** con sus tres escenas: no se difieren (la regla
  pide más de 10). El prefetch del logo trae además el JS del home, ya con la página lista.
- Imágenes: PC 1.25× 274 → **198 KB** · celular 219 → **194 KB**, con `sizes` por ancho real. Todas ≥ 2× en PC (2.06–2.7×).
- CLS **0** en PC y celular: el hueco portada → introducción se calcula en el CSS (`.solution-hero + section`) y
  `StoryRhythm` solo lo afina. Fuera de pantalla: 3 escenas en pausa, 0 animaciones.
- LCP = la ilustración de la portada (`fetchPriority="high"`, 41 KB). CSS 23.7 KB gz, HTML 32.8 KB.

Optimización del 2026-11-24 (pages 7 y 8, footer y aviso):

- JS inicial 208.7 KB gz (page 6: 205.8). **El formulario no se difiere**: pesa ~2 KB y la regla
  pide ahorros > 10 KB. `TextReveal` y `SectionLanding` tienen que estar desde el inicio.
- Imágenes: 0 de estas pages en la primera pantalla. Logo 2 KB (SVG, `immutable`); personaje 52 KB en
  PC a 1.25× (2.00×) y 56 a 2× (2.44×, tope del original); celular 39 KB, en el SE 22 con
  `sizes="min(52vw, 25vh)"`.
- Fuera de pantalla: 0 animaciones (en la page 7 visible corren 11, solo `transform`/`opacity`).
- CLS 0.0005–0.0114, igual que antes. Aviso de privacidad: 163 KB gz de JS (no carga GSAP ni las
  demos), CLS 0, Open Graph propio. HTML del home 49.1 → 60.4 KB gz (dos pages y footer más).
- El footer hace hasta 14 prefetch con 404 (uno por enlace) mientras no existan `/solutions/*` y
  `/methodology/*`.

Optimización del 2026-11-24 (page 6):

- **La demo se hidrata al acercarse** (`EfflyDemoSlot`, mismo patrón que FaceSync, con
  `whenNear` compartido): JS inicial **215.7 → 205.8 KB gz** (antes de la page 6: 205.3); 11.1 KB
  llegan una pantalla antes. Los 3 pasos son server.
- Imágenes: 0 en la primera pantalla. Al llegar: PC 464 KB (1.25×) / 490 KB (2×), celular
  **508 → 306 KB** (`sizes` por ancho real). Todas ≥ 2× en PC (2.09–4.7×).
- Los personajes fuera del podio van `visibility: hidden` y sin parpadeo (en pantalla corren 5
  animaciones en lugar de 9). Fuera de pantalla: 0, guion detenido. CLS sin cambios.
- HTML 47.3 → 49.1 KB gz (la escena va completa; los pasos viajan también como server).

Optimización del 2026-11-23 (page 5):

- **La demo se hidrata al acercarse.** `FaceSyncDemoSlot` usa `React.lazy` con un
  `IntersectionObserver` (una pantalla antes): la escena terminada ya viene en el HTML y React la
  deja tal cual hasta que llega su código (11.2 KB gz). JS inicial **215.7 → 205.3 KB gz** (antes
  de la page 5: 204.9). React manda ese bloque al final del HTML y lo mete en su lugar con un
  script, por eso el **tamaño vive en el Slot**, fuera del `Suspense`: nada se mueve.
- Imágenes 0 en la primera pantalla; al llegar: PC 244 KB, celular **299 → 147 KB** (`sizes` por
  ancho real). Densidad en PC 2.4–3.2×. Las miniaturas de las carpetas, que solo existen cuando
  el guion las crea, se precargan con la escena (`ThumbPreload`).
- Fuera de pantalla: guion detenido y 0 animaciones CSS corriendo. CLS igual (0.0107 en 1440, 0 en
  390). HTML 39.0 KB gz (la escena va completa para que se vea sin JS de la demo).

Optimización del 2026-11-21 (page 4): logos `lazy` que pasan a `eager` una pantalla antes
del marquee (sin logos llegando tarde a la fila); JS inicial 204.9 KB gz. CLS en producción:
0.0012 (1536×730) a 0.0108 (1440×900). Sale de `HomeRhythm`, que tras hidratar sube la page 2
hasta 118 px dentro del aire vacío del final de la primera pantalla. Está muy por debajo del
umbral "bueno" (0.1), pero no es cero: para eliminarlo habría que aplicar los márgenes antes
del primer pintado (script en línea), pendiente de decidir con Ian.

---

## 5. Calidad antes de decir "listo"

Antes de reportar una page terminada:

1. `npm run build` pasa sin errores.
2. `npm run lint` pasa limpio.
3. Cero errores de TypeScript. **Nada de `any`** sin justificación escrita.
4. Revisado en móvil (375px) y desktop (1440px).
5. Comparado contra el boceto, sección por sección.

Si algo falla, se dice con el output del error. No reportar "hecho" a medias.

---

## 6. Git

El repo está **rooteado en el home del usuario**, no en esta carpeta.

- **Nunca** `git add .` ni `git add -A`.
- Commitear **solo rutas explícitas** dentro de `Desktop/Staflly.dev/`.
- Commitear solo cuando Ian lo pida.
- Mensajes en Conventional Commits, en inglés: `feat(home): hero section`.

---

## 7. La escena del hero

> **Desde el 2026-11-20 el hero ya no usa esta escena** (se cambió por la demo en vivo, ver
> "Hero rediseñado"). Los archivos se quedan en el repo por si se reutiliza; nada los importa.

La ilustración 2.5D del home vive en `src/components/scene/`:

| Archivo | Qué hace |
|---|---|
| `sceneData.ts` | Única fuente de verdad de la geometría: `viewBox`, nodos, conectores y posición de los personajes. **Mover algo = editar aquí**, no en el JSX. |
| `glyphs.tsx` | Artwork SVG puro de cada objeto (laptop, nube, base de datos, rack, monitor, slab). Sin estado, sin animación de JS. |
| `WorkflowScene.tsx` | Client component. Compone los nodos y corre GSAP: intro, flotación en loop y paquetes viajando por los conectores. |

Reglas de la escena:

- Todo comparte un solo `viewBox`, así que el SVG, los personajes (`<image>`) y las motion paths
  de GSAP usan las mismas coordenadas.
- **Orden de capas dentro de una estación**: slab → personaje → dispositivo. El dispositivo tapa
  las piernas y por eso se lee como "está trabajando ahí".
- Los conectores se generan con los helpers `elbowH` / `elbowV`. No escribir paths de conector a mano.
- GSAP anima `opacity` y `y`. Nunca dos sistemas sobre la misma propiedad del mismo nodo.
- **Sin etiquetas de hover** (2026-11-19). Existían ("Base de datos", "Servidores"…) y Ian las
  quitó en desktop y móvil: no volver a agregarlas. Tampoco `<title>` dentro del SVG: el
  navegador lo muestra como tooltip nativo al dejar el cursor encima. El nombre accesible va
  en `aria-label` del `<svg>` y la descripción larga en `<desc>` (que nunca se muestra).
- El micro-movimiento que no necesita JS (pantallas, LEDs, barras) es CSS en `globals.css`
  bajo el bloque `WORKFLOW SCENE`.
- Todo pasa por `gsap.matchMedia()`: con `prefers-reduced-motion` la escena se queda quieta y completa.

### Personajes

`public/characters/*.webp` — los 8 avatares del sheet de marca, recortados con alpha y
normalizados a 900 px de alto (~60 KB c/u). La escena **no** usa esos: usa copias de 400 px en
`src/assets/characters/` (ver Performance). El hero usa tres: `blazer-point` (en su propio slab, a la
derecha del conector Servidores → Despliegue; `Character` acepta `slab` para eso), `hoodie-glasses` (desarrollo) y `varsity-arms`
(integraciones). La estación de Diseño quedó solo con la laptop, centrada en su slab. Los otros cinco están listos
para otras secciones.

---

## 8. Pendientes de marca

Confirmar con Ian antes de cerrar el estándar visual:

- [ ] Logo oficial en SVG → `public/`. Hay uno **vectorizado por nosotros** desde el webp
  (`src/assets/page7/staffly-logo.svg`); si Ian consigue el del diseñador, se reemplaza.
- [ ] Tipografía oficial (display + body). Hoy: Geist, la que trae Next.
- [ ] Favicon / OG image
- [ ] Copy definitivo. El del hero es provisional, tomado de la bio de Instagram.

La paleta **ya no es provisional**: está muestreada de los assets reales (ver §4).
