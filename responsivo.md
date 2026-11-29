# responsivo.md — Estándar de diseño responsivo de Staffly

Procedimiento que se **ejecuta al terminar el diseño de una page**, cuando Ian dice
**"ejecuta responsivo.md"**. Sale de los ajustes que se hicieron en la page 1 (home) y aplica
igual a todas, para que cada page quede ordenada con la misma lógica y nada de configuraciones
sueltas.

> Regla de oro: **no se rediseña nada**. Este proceso solo acomoda lo que Ian ya aprobó para que
> se vea armónico en cualquier pantalla. Si algo del diseño choca con una regla de aquí, se le
> dice a Ian en una línea y se espera su decisión.

---

## 0. Antes de empezar

1. La page ya está aprobada en diseño por Ian.
2. Leer esta guía completa y `CLAUDE.md` (secciones de hero, header, botones, menú móvil).
3. Hacer un inventario de la page: lista de secciones y, por cada una, si es:
   - **Pantalla completa** (como el hero): ocupa la primera pantalla y debe verse entera.
   - **De flujo**: se lee con scroll, una tras otra.

---

## 1. El modelo de layouts (no inventar otros)

| Layout | Cuándo aplica | Cómo se escribe |
|---|---|---|
| **Escritorio** | ≥ 1024 px **y** (pantalla horizontal **o** mouse) | variante `desk:` |
| **Apilado** | todo lo demás: celulares, tablets en vertical | clases base (sin prefijo) |

- `desk` es un `@custom-variant` en `src/app/globals.css`. Un iPad en vertical (táctil) cae en
  apilado; una ventana de PC conserva el layout de escritorio tenga la forma que tenga.
- **Secciones de la page → `desk:`**. El **header** usa `lg:` (nav visible desde 1024 px) y así
  se queda.
- Mobile-first: se escribe primero el apilado y luego `desk:` para escritorio.
- No usar `sm:`/`md:`/`lg:` para cambiar el layout de una sección. Solo para detalles menores
  (p. ej. un padding) y con justificación en un comentario.
- Si una **ilustración** necesita otra composición cuando le toca poco ancho (page 5: demo de
  FaceSync), se decide con **container query** (`@container` + `@min-[26rem]:`), no con el ancho
  de la pantalla: así sirve igual en columna, en tablet y en teléfono horizontal.

---

## 2. Reglas de escritorio (`desk:`)

### 2.1 Simetría horizontal
- El contenido de cada sección empieza y termina en **las mismas líneas que el logo y el botón
  del header**: los bordes del `container-page`. Nada se sale ("sangrado") ni se empuja con
  `translate` para "verse mejor": eso rompe los márgenes.
- Si hay una ilustración SVG, su `viewBox` **abraza el dibujo** (sin aire interno), para que el
  borde del SVG sea el borde del dibujo. Se mide en el navegador con `getBBox()` de los grupos
  visibles, nunca a ojo (script en §6).

### 2.2 Simetría vertical (secciones de pantalla completa)
- Alto: `min-h-[calc(100svh-var(--header-h))]`.
- Fila centrada (`content-center items-center`) con `py` iguales arriba y abajo.
- **Prohibido** `pb-*`/`pt-*` compensatorios para "subir" un bloque.
- **Alineación óptica:** medir en píxeles, no en cajas. Un título gigante (page 6: "E-ffly") trae
  ~0.08em de aire a la izquierda y se ve corrido respecto al renglón de arriba: compensarlo con
  margen negativo en `em`. Una figura recortada cuenta desde su dibujo, no desde su lienzo.
- Una sección con mínimo de **más** de una pantalla lo topa (`min(calc(… * 1.5), 100rem)`): en un
  monitor vertical, si no, quedan dos franjas vacías enormes (page 5: 863 → 269 px).
- Columnas angostas en `desk`: revisar también 1030–1240 px (el contenedor aún no llega a su
  ancho máximo); ahí se partían los iconos de la page 5.

### 2.3 Proporciones y tipografía
- Columnas con `fr` explícitos (hero: `44fr / 56fr`, `gap-12`).
- Un texto que **debe** caber en una línea (p. ej. frases rotativas) se dimensiona desde el
  ancho de su columna, con un token propio en `globals.css` (como `--text-display-split`). Se
  mide el ancho en `em` de la frase más larga (script en §6) y el token es
  `ancho_columna / (em_más_largo + margen)`.

---

## 3. Reglas del layout apilado (celular / tablet vertical)

El objetivo: **armonía**. En cualquier teléfono, del SE al Pro Max, los elementos guardan la
misma proporción y el aire queda repartido parejo.

### 3.1 Todo escala con el alto **y** el ancho
Tamaños con `clamp(mín, min(alto, ancho), máx)`, nunca solo con `vw`:

```css
/* tokens en globals.css (@theme) — patrón de la page 1 */
--text-hero: clamp(2.25rem, min(5.8svh, (100vw - 2rem) / 7), 5.5rem);
--text-hero-lead: clamp(1rem, 2.1svh, 1.35rem);
```

- Usar `svh` (no `vh`): no salta cuando la barra del navegador del celular aparece o se oculta.
- Ilustraciones: `max-w-[min(100%,Nsvh)]` para que crezcan en pantallas altas sin pasarse
  del ancho. En el teléfono en horizontal (que igual hace scroll) el tope por alto la hace
  miniatura: darle un ancho propio con `landscape:max-w-[min(100%,20rem)]` (page 1: 210 →
  320 px). No usar `max(Nsvh, 20rem)` en la regla base: en el SE el piso gana y ya no cabe.
- **Una demo o captura que se mira completa** lleva tope por alto que la deja entera bajo el
  header: `max-w-[calc((100svh - var(--header-h)) * proporción)]` (page 5: 1.38 apilado). En
  teléfono horizontal evita que se vea a la mitad.
- Si una sección nueva necesita su propio tamaño, se crea **su token** en `globals.css` con el
  mismo patrón y un comentario de cómo se calculó.
- Piezas chicas repetidas (píldoras, chips, filas): si tienen tamaños fijos, en un teléfono
  alto el alto que sobra se vuelve aire. Escribir **todo** en `em` (`px-[calc(16em/15)]`,
  logo `h-[calc(28em/15)]`…) y darle al contenedor un token por alto con piso en el SE
  (page 4: `--text-tech-pill: clamp(0.875rem, 1.6svh, 1rem)`). Toda la pieza cambia en
  proporción; desktop conserva sus tamaños fijos. **Ojo con el tope:** en la page 4 se probó
  hasta 20 px y Ian las vio "demasiado grandes" en celular; prefiere aire de más a píldoras
  grandes (tope 16 px).

### 3.2 Mismos renglones en todos los teléfonos
- Los títulos llevan `max-w-[Xem]` para que se corten igual en todos lados. `X` sale de medir
  en `em` cada renglón (script en §6): mayor que el renglón más largo que debe quedar junto,
  menor que la suma de los que deben separarse.
- Resultado esperado: el mismo número de renglones en SE, 14, 16 y Pro Max.

- **Páginas con mucho texto** (Soluciones): el párrafo también va por ancho
  (`clamp(mín, min(2.6svh, (100vw − 2rem) / N), máx)`): con N fijo mide lo mismo en `em` en todos los
  teléfonos y sale con los mismos renglones. El `svh` es para que en horizontal no crezca.
- En esas páginas, texto + lista con líneas finas van **a la izquierda** también en apilado.

### 3.3 Espacios: afuera = adentro
Para secciones de pantalla completa:

```html
<div class="flex min-h-[calc(100svh-var(--header-h))] flex-col justify-evenly
            gap-[var(--hero-gap)] py-[var(--hero-gap)]">
```

- `padding = gap` + `justify-evenly`: el sobrante se reparte **igual** arriba, entre elementos
  y abajo. Nada de `my-auto` que mande todo el sobrante a un solo hueco.
- **Si la sección solo trae texto + un bloque** (page 4), no repartir el sobrante entre ellos: en
  un teléfono alto abre un hueco en medio más grande que el que hay con la siguiente sección.
  Bloque centrado (`justify-center`) con gap propio (`clamp(2.25rem, 5.6svh, 3.5rem)`); el aire
  de afuera lo iguala `HomeRhythm`. El espacio de adentro siempre < el de las uniones.
- Con `content-evenly`/`justify-evenly` la caja mide toda la pantalla: el `data-rhythm` va en el
  primer y último bloque (o lo cubre el `h2`), **no** en la caja, o `HomeRhythm` mediría el aire
  como si fuera contenido (page 7).
- Espacio entre un título y su descripción: va por tipografía (`calc(var(--text-x) * 0.55)`),
  no por espacio sobrante. Título y descripción se leen como un bloque.
- El token de espacio (`--hero-gap: clamp(0.875rem, 3.1svh, 3.5rem)`) se elige para que **en el
  iPhone SE (375×667) todo quepa en la primera pantalla**. Es el teléfono límite.

### 3.4 Centrado y CTA
- Textos centrados en apilado (`text-center desk:text-left`), bloques con `mx-auto`.
- Si la sección de pantalla completa tiene una acción principal, el botón va al final y **debe
  quedar dentro de la primera pantalla** en el SE. Solo existe fuera de `desk` si en escritorio
  ya está en el header (`desk:hidden`).

---

### 3.5 Pantallas fijas con scroll (sticky, como la page 2)
- El marco fijo va con `min-h-[calc(100svh-var(--header-h))]`, **no** `h-…`, y el bloque de
  adentro con `flex-1` (no `h-full`) para que `justify-evenly` siga repartiendo el alto.
- Un marco fijo no hace scroll: si su contenido no cabe (teléfono en horizontal), lo de abajo
  queda cortado para siempre. Cuando el marco crece más que la pantalla, fijarlo con su borde
  de abajo en el de la pantalla (`top` negativo calculado en JS, patrón de `WhyStory`).
  **Solo en apilado**: en `desk` el marco se queda `h-…` de una pantalla y el bloque de
  adentro `desk:min-h-0`, como se aprobó; si no, el recorrido del scroll cambia en PC.
- Medir con el layout real (sumando `offsetTop`), no con `getBoundingClientRect`: las entradas
  de GSAP desplazan los elementos mientras corren.

### 3.5b Carruseles horizontales (patrón de la page 3)
- El riel va a sangre (todo el ancho) y su `padding-inline` + `scroll-padding-inline` =
  margen del `container-page` (`max(gutter, (100% − page-max)/2 + gutter)`): la 1ª tarjeta
  arranca en la línea del logo y la última termina en la del CTA.
- Las flechas son objetivos táctiles: 44 px fuera de `desk`, pueden bajar a 36 px con mouse.
- Si una sección de pantalla completa trae título + riel, en apilado el riel y sus flechas
  cuentan como **un** bloque para `justify-evenly` (si no, las flechas se despegan).

## 3.6 Fondos y uniones entre secciones

- El fondo de puntos va **solo en la primera pantalla** (capa `bg-dots dots-fade` en el
  layout) y se desvanece a cero antes de que termine; el resto de la página es blanco. Una
  sección nueva **no** dibuja sus propios puntos.
- Una sección con luces/manchas de fondo usa `overflow-x-clip` (nunca `overflow-hidden`), para
  que esas luces se desvanezcan sobre la sección siguiente en vez de cortarse en una línea.
- Verificar cada unión entre secciones con scroll: no debe verse ningún corte horizontal de
  color, ni en PC ni en celular.
- **Mismo espacio en todas las uniones** (2026-11-21): la distancia de contenido a contenido
  entre pages la iguala `HomeRhythm` (ver CLAUDE.md, "Ritmo entre secciones"). Una page
  nueva se centra en su pantalla como siempre y se suma a `HomeRhythm`; no compensar con
  `py`/`mt` a mano. Medir las uniones en toda la matriz: deben salir iguales (±1 px).

- **Fuera del home** (páginas de Soluciones): secciones de flujo con un solo token (`--story-gap`) y
  `StoryRhythm`, que le descuenta a la segunda sección el aire que la portada ya deja abajo. Su valor
  inicial va en el CSS para no mover nada al hidratar.
- Una portada de pantalla completa se topa en monitor vertical: `desk:min-h-[min(100svh − header, 64rem)]`.

## 4. Táctil e interacción

- **Nada importante depende del hover.** En táctil no existe.
- Los `hover:` de Tailwind v4 solo actúan en dispositivos con hover real: usarlos tal cual. Para
  CSS propio, envolver en `@media (hover: hover)`.
- **Prohibido** `<title>` dentro de SVG y el atributo `title=""`: el navegador los muestra como
  tooltip. Nombre accesible con `aria-label` y descripción con `<desc>` o `aria-describedby`.
- Sin etiquetas flotantes de hover en ilustraciones (Ian las quitó).
- Objetivos táctiles ≥ 44 px de alto (items de menú, botones).
- Botones: el `primary` de siempre. Hover solo en la superficie (tinte + halo), nunca en el
  texto; al presionar, `scale(0.98)`.

---

## 5. Header y navegación (ya resuelto; solo verificar que la page lo respete)

- Alto: `--header-h` 3.5rem en celular, 3.75rem desde `lg`. Logo con `--logo-h` (22 / 26 px).
- Nav de escritorio: items en recuadro translúcido al hover; texto a texto 32 px.
- Línea inferior **solo con scroll** (> 4 px), dibujada como sombra (`shadow-hairline`), nunca
  como `border`: un borde ocupa 1px y deja la página 1px más alta que la pantalla.
- Paneles de Soluciones/Metodología: abren con hover (mouse) y con tap (táctil).
- Menú móvil: 4 entradas, acordeones con ilustración, scroll propio.
- Si la page usa alturas basadas en la pantalla, **siempre** restar `var(--header-h)`.

---

## 6. Scripts de medición

Se corren con la herramienta de JavaScript del navegador (pane) en cada tamaño.

### 6.1 Antes de medir
```js
// Terminar animaciones de entrada (CSS) para medir posiciones finales
document.getAnimations().forEach(a => { try { a.finish() } catch (e) {} });
```

### 6.2 Medir una sección de pantalla completa
Ajustar los selectores (`SECTION`, `ITEMS`) a la sección:

```js
(() => {
  document.getAnimations().forEach(a => { try { a.finish() } catch (e) {} });
  const SECTION = document.querySelector('main > section');            // la sección
  const ITEMS = [...SECTION.querySelectorAll('[data-measure]')]         // marcar bloques con data-measure
    .filter(e => getComputedStyle(e).display !== 'none');
  const R = e => e.getBoundingClientRect(), r = Math.round, cw = document.documentElement.clientWidth;
  const sec = R(SECTION), rs = ITEMS.map(R);
  const gaps = rs.slice(1).map((b, i) => r(b.top - rs[i].bottom));
  return {
    pantalla: `${innerWidth}x${innerHeight}`,
    arriba: r(rs[0].top - sec.top),
    entreBloques: gaps,
    abajo: r(sec.bottom - rs.at(-1).bottom),
    lados: rs.map(b => `${r(b.left)}/${r(cw - b.right)}`),
    cabeEnPrimeraPantalla: rs.at(-1).bottom <= innerHeight,
    scrollHorizontal: document.documentElement.scrollWidth > cw,
  };
})()
```

(Si no se quiere tocar el marcado con `data-measure`, seleccionar los bloques directamente,
como se hizo en la page 1 con `h1`, `h1 + p`, `svg.sg-root` y el botón).

### 6.3 Ancho en `em` de textos (renglones y frases)
```js
(() => {
  const el = document.querySelector('h1');                      // elemento de referencia
  const cs = getComputedStyle(el);
  const c = document.createElement('canvas').getContext('2d');
  c.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
  c.letterSpacing = (parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize) * 100 || 0) + 'px';
  const em = t => +(c.measureText(t).width / 100).toFixed(2);
  return ['Renglón 1', 'Renglón 2', 'Frase más larga'].map(t => [t, em(t)]);
})()
```

### 6.4 Límites reales de una ilustración SVG (`viewBox` que abraza el dibujo)
```js
(() => {
  const svg = document.querySelector('svg.sg-root');            // la ilustración
  const groups = [...svg.querySelectorAll('.sg-float, .sg-edges')];  // grupos visibles
  const u = groups.map(g => g.getBBox()).reduce((a, b) => ({
    x1: Math.min(a.x1, b.x), y1: Math.min(a.y1, b.y),
    x2: Math.max(a.x2, b.x + b.width), y2: Math.max(a.y2, b.y + b.height),
  }), { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity });
  return u;   // sumar el rebote de animaciones (p. ej. −8 en y1) antes de fijar VIEW_*
})()
```

---

## 7. Matriz de dispositivos (obligatoria)

Medir **todas** con el script 6.2. Emulación con `resize_window`.

| Dispositivo | Tamaño | Layout esperado |
|---|---|---|
| iPhone SE | 375×667 | apilado — es el límite: todo debe caber |
| iPhone 14 | 390×844 | apilado |
| iPhone 16 | 393×852 | apilado |
| iPhone 16 Pro Max | 440×956 | apilado |
| iPad mini vertical | 768×1024 | apilado |
| Laptop chica | 1024×768 | escritorio |
| Laptop | 1440×900 | escritorio |
| Monitor | 1920×1080 | escritorio |
| Teléfono horizontal | 844×390 | apilado, **se permite scroll** |

---

## 8. Criterios de aceptación

Una page pasa responsivo.md solo si:

- [ ] **Escritorio:** margen izquierdo del contenido = margen derecho = línea del logo/CTA (±1 px).
- [ ] **Escritorio, pantalla completa:** aire arriba = aire abajo (±2 px).
- [ ] **Apilado, pantalla completa:** aire de afuera = espacios de adentro (±2 px) en cada teléfono.
- [ ] Mismo número de renglones en los títulos en SE, 14, 16 y Pro Max.
- [ ] El botón principal cabe en la primera pantalla del SE.
- [ ] Las demos se revisan **durante todo su ciclo** (muestrear cada ~0.4 s buscando textos con
      `scrollWidth > clientWidth`): un texto puede cortarse solo en un estado (page 6, Taller).
- [ ] Ningún texto de una sola línea (frases rotativas, etiquetas) se corta. Si alguno se
      corta en algún tamaño, se reporta con el ancho medido y se propone opción a Ian.
- [ ] Sin scroll horizontal en ningún tamaño.
- [ ] Sin tooltips nativos (`<title>`, `title=""`).
- [ ] Sin cortes de color entre secciones (ni en la unión de la primera pantalla con la siguiente).
- [ ] **Sin scroll fantasma:** el alto del documento = alto del contenido. Si la page es una sola
      sección de pantalla completa, `document.documentElement.scrollHeight === innerHeight`.
- [ ] Escritorio de páginas ya aprobadas **sin cambios** (medir antes y después).
- [ ] `npm run lint`, `npx tsc --noEmit` y build limpio (ver optimizacionpage.md §1).

---

## 9. Trampas conocidas al probar (no son bugs del sitio)

- **Pane del navegador oculto:** congela animaciones (CSS, GSAP, motion), no dispara
  `IntersectionObserver` ni eventos de `scroll`, y no pinta (sin FCP/LCP). Terminar animaciones
  con `getAnimations().finish()`, forzar estados finales a mano o pedir a Ian que muestre el pane.
- **`scroll-behavior: smooth`** en `html`: para probar scroll usar
  `scrollTo({ top, behavior: 'instant' })` y disparar `window.dispatchEvent(new Event('scroll'))`.
- **La emulación ≥ 768 px reporta mouse**: un iPad Pro vertical *táctil* no se puede emular; el
  de 768 px sí.
- **Capturas recortadas** cuando el tamaño emulado es mayor que el pane: fiarse de las
  medidas, no de la captura.
- **Con el pane oculto, cambiar el tamaño emulado no dispara `resize` ni `ResizeObserver`:**
  lo que se recalcula en JS al girar se queda con el valor del tamaño anterior. Recargar la
  página después de cada cambio de tamaño si se mide algo que depende de eso.
- **Celular real contra el dev server:** necesita la IP en `allowedDevOrigins`
  (`next.config.ts`); si no, la página se ve pero no hidrata.
- **Turbopack y `globals.css`:** si un estilo nuevo no aparece, `printf '\n' >> src/app/globals.css`.

---

## 10. Cómo se reporta a Ian

1. Tabla de la matriz (§7) con: tamaño del título, aire arriba / entre / abajo, lados, si cabe.
2. Lista de lo que se ajustó y por qué (una línea cada cosa).
3. Lo que **no** se pudo verificar y por qué.
4. Decisiones que necesitan a Ian (p. ej. un texto que no cabe).
5. Actualizar `CLAUDE.md` con lo nuevo que se haya decidido para esa page.
