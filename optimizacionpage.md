# optimizacionpage.md — Estándar de optimización de Staffly

Procedimiento que se **ejecuta al terminar una page**, cuando Ian dice
**"ejecuta optimizacionpage.md"**. Sale de la optimización que se hizo en la page 1 (home) y
aplica igual a todas.

> Regla de oro: **cero pérdida de calidad**. Nada visible cambia: ni nitidez, ni animaciones,
> ni tiempos, ni colores. Si una optimización exige cambiar algo visible, no se aplica: se le
> propone a Ian con números.

> Se mide **siempre en build de producción**, nunca en el dev server: dev no comprime, no
> divide igual el JS y no cachea igual.

---

## 1. Build limpio y verificado (siempre primero)

```bash
rm -rf .next/cache/turbopack     # la caché del build puede servir CSS viejo
npm run build                    # tiene que decir "(Turbopack)"; nunca --webpack
```

Comprobar que el CSS de producción trae Tailwind y las variantes propias:

```bash
f=".next$(grep -o '/_next/static/[^"]*\.css' .next/server/app/index.html | sort -u | head -1 | sed 's#/_next##')"
grep -c "bg-brand-50" "$f"          # ≥ 1  → Tailwind procesado
grep -o desk "$f" | wc -l           # ≥ 1  → variante desk presente
```

Si cualquiera da 0, **parar**: el build está roto (ver gotchas de `CLAUDE.md` §2).

Servir producción: `preview_start` con la configuración **`staffly-prod`** (puerto 3100).
Apagarla al terminar (`preview_stop`).

---

## 2. Medir la línea base (antes de tocar nada)

### 2.1 Qué carga la page
En el navegador, sobre `http://localhost:3100/<ruta>`:

```js
(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const rs = performance.getEntriesByType('resource');
  const kind = r => /\.js(\?|$)/.test(r.name) ? 'js' : /\.css/.test(r.name) ? 'css'
    : /woff2?/.test(r.name) ? 'font' : /webp|png|jpe?g|avif|svg|_next\/image/.test(r.name) ? 'img' : 'otro';
  const g = {};
  rs.forEach(r => { const k = kind(r); g[k] = g[k] || { n: 0, kb: 0 }; g[k].n++; g[k].kb += r.encodedBodySize / 1024; });
  Object.values(g).forEach(v => v.kb = Math.round(v.kb));
  return {
    porTipo: g,
    jsInicial: rs.filter(r => kind(r) === 'js' && r.startTime <= nav.domContentLoadedEventEnd).map(r => r.name.split('/').pop()),
    jsDiferido: rs.filter(r => kind(r) === 'js' && r.startTime > nav.domContentLoadedEventEnd).map(r => r.name.split('/').pop()),
    imagenes: rs.filter(r => kind(r) === 'img').map(r => [r.name.replace(location.origin, ''), Math.round(r.encodedBodySize / 1024) + ' KB']),
    fuentesPrecargadas: [...document.querySelectorAll('link[rel=preload][as=font]')].map(l => l.href.split('/').pop()),
  };
})()
```

> `encodedBodySize` sale en 0 si el recurso vino de caché: para la línea base recargar sin
> caché o comparar tamaños en disco.

### 2.2 Peso real (gzip) de cada bloque de JS
Con la lista de `jsInicial` / `jsDiferido`:

```bash
cd .next/static/chunks && node -e "
const fs=require('fs'),z=require('zlib');
const files=process.argv.slice(1);
let t=0; for(const f of files){const k=z.gzipSync(fs.readFileSync(f),{level:9}).length/1024;t+=k;console.log(f.padEnd(34),k.toFixed(1),'KB gz');}
console.log('TOTAL',t.toFixed(1),'KB gz');
" <archivo1.js> <archivo2.js> ...
```

Para saber qué hay en un bloque: `grep -o "GreenSock\|MotionPathPlugin\|AnimatePresence\|layoutId" <archivo>.js | sort | uniq -c`.

### 2.3 Elemento principal (LCP)
```js
await new Promise(res => { new PerformanceObserver(l => { const e = l.getEntries().at(-1);
  res({ ms: Math.round(e.startTime), el: e.element?.tagName }); })
  .observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res(null), 2000); })
```
Solo funciona con el pane **visible** (oculto no pinta). Si sale `null`, decirlo en el reporte.

> Con la ventana de Claude fuera de vista, el pane corre `requestAnimationFrame` a **0 fps**
> (ni GSAP ni ScrollTrigger avanzan) y las imágenes `loading="lazy"` no se cargan. Lo que
> dependa de eso se verifica con la ventana a la vista o se reporta como no verificado.

---

## 3. Checklist de optimización

Revisar cada punto en la page. Marcar qué se aplicó, qué no hacía falta y qué se dejó y por qué.

### 3.1 Imágenes
- [ ] **Tamaño justo.** Cada imagen raster se sirve a ≤ ~3× el tamaño máximo en que se
      dibuja en pantalla (cubre pantallas de densidad 3). Medir: alto en pantalla con
      `getBoundingClientRect()` en el tamaño más grande. Si el archivo es mucho mayor, crear
      una copia reducida (script 5.1). **Los originales no se borran.**
- [ ] **Imágenes dentro de SVG (`<image>`) o como fondo CSS:** importarlas desde
      `src/assets/…` (`import x from "@/assets/…"` y usar `x.src`). Next les da URL con hash y
      `Cache-Control: immutable` → en visitas repetidas, cero peticiones. Lo de `/public` se
      revalida en cada visita.
- [ ] **`<img>` normales:** siempre `next/image` con `sizes` correcto. `priority` solo para la
      imagen principal de la primera pantalla.
- [ ] **Fotos con `object-cover`:** se dibujan más grandes que su caja (recortan los lados).
      Medir la densidad con el tamaño **dibujado** (alto de la caja × proporción de la foto),
      no con el de la caja, y subir `sizes` hasta cubrir ≥ 2× (page 3: 23.5rem → 56rem).
- [ ] Formato **WebP** (calidad 90, transparencia intacta).
- [ ] **Imágenes `lazy` dentro de algo que recorta y se mueve** (marquees, rieles): el
      navegador solo las carga cuando entran a la parte visible del recorte, no al llegar a
      la sección (page 4, medido: 27/27 adentro, 0/75 afuera). Se quedan `lazy` para la
      primera carga y se pasan a `eager` una pantalla antes de llegar
      (`IntersectionObserver` con `rootMargin: "100% 0px"`, patrón `PauseOffscreen`), así
      ninguna entra vacía. Para medir, abrir con `?x=n` y `scrollTo(0)` antes: recargar
      restaura el scroll y la caché de memoria hace parecer que todo cargó al inicio
      (`transferSize` 0).

- [ ] **Imágenes que un guion crea después** (miniaturas que aparecen en una demo): precargarlas
      ocultas con el mismo `sizes` que usarán; si no, la primera vuelta entran vacías
      (`ThumbPreload`, page 5).
- [ ] **`sizes` admite `min()`/`vh`:** si en celular la imagen se topa por alto
      (`min(52vw, 25svh)`), poner lo mismo en `sizes` (con `vh`); si no, pide de más (page 8).
- [ ] **Candidatos de Next:** un `sizes` de 320px pide el archivo de 640 desde 1.25 DPR. Si el dibujo mide
      la mitad, bajarlo a ~2× del ancho real (288px → 384) y medir densidad ≥ 2× (E-ffly en las escenas
      de Soluciones: 4.5× → 2.7×).
- [ ] **Un ajuste de espacio que se hace en JS al hidratar**: darle el mismo valor en el CSS, o suma CLS
      (`/solutions/ai-agents`: 0.0003 → 0).
- [ ] **`sizes` con valor propio para apilado:** un valor de PC en un teléfono a 3× pide archivos
      de 6× (page 5 en celular: 299 → 147 KB).

### 3.2 Fuentes
- [ ] Solo las familias y pesos que la page usa de verdad (buscar `font-mono`, `font-…`).
- [ ] Siempre `next/font`. Una fuente que no se usa y se precarga es una descarga regalada.

### 3.3 JavaScript
- [ ] `"use client"` solo en el componente más chico que lo necesita (estado, efectos,
      eventos). Lo estático, server component.
- [ ] **motion:** únicamente `import * as m from "motion/react-m"` dentro de `<LazyMotion
      features={…} strict>` (las features viven en `src/lib/motionFeatures.ts`).
      `motion.div` o `m` importado desde `"motion/react"` mete la librería completa en la
      primera carga. `AnimatePresence` y `LazyMotion` sí se importan de `"motion/react"`.
- [ ] **GSAP:** plugins por import directo (`gsap/MotionPathPlugin`), nunca `gsap/all`;
      `registerPlugin` una vez por módulo; todo dentro de `useGSAP({ scope })`.
- [ ] Componentes pesados **debajo de la primera pantalla** → considerar `next/dynamic`.
      Solo si el ahorro es real (> ~10 KB gz) y no agrega espera visible al llegar a ellos.
      Para animaciones de GSAP: el HTML se queda en el server y solo el **motor** (plugins +
      timelines) se carga con `import()` dentro de `useGSAP`, en un módulo con su propio
      `gsap.context` que devuelve el cleanup (patrón `whyController.ts`, page 2: −29.5 KB gz).
- [ ] **Demos de React pesadas debajo del pantallazo** (page 5: −10.4 KB gz): hidratarlas al
      acercarse con `React.lazy` + `IntersectionObserver` (patrón `FaceSyncDemoSlot`). La escena
      terminada va en el HTML y se queda igual hasta que llega el código. El contenedor con el
      **tamaño** va fuera del `Suspense` (React saca el bloque del flujo del HTML y lo inserta
      al final). Comprobar en producción: 0 JS nuevo lejos, 1 archivo al acercarse, y que se
      vea igual antes y después.
- [ ] Si algo estático debe reaccionar a la demo (page 6: los pasos), dejarlo en server y que la
      demo escriba un `data-*` en el contenedor común; el CSS hace el resto. **Ojo:** el CSS de
      `@layer components` pierde contra las utilidades: la propiedad que cambia (p. ej. el color)
      no puede ir como clase de utilidad en el mismo elemento.
- [ ] Sin dependencias nuevas sin preguntar a Ian.

### 3.4 Animaciones en tiempo de ejecución
- [ ] Los loops infinitos **se pausan fuera de pantalla**: `IntersectionObserver` que pausa
      las animaciones de GSAP y pone una clase que congela las de CSS (patrón `.sg-paused` en
      `globals.css` + `WorkflowScene.tsx`).
      **Observar un contenedor quieto, nunca el elemento que se anima:** el observer cuenta el
      recorte de los `overflow: hidden`. La frase rotativa sale de su máscara en cada cambio;
      observándola a ella, el loop se pausaba con la palabra escondida y el título se quedaba
      sin frase (2026-11-20). Se observa el `h1`.
- [ ] Personajes o capas apiladas que se turnan: los ocultos llevan `visibility: hidden` y sin
      animaciones (page 6: 9 → 5 corriendo); `opacity: 0` solo no basta.
- [ ] Solo se animan `transform` y `opacity`.
- [ ] `prefers-reduced-motion`: todo pasa por `gsap.matchMedia()` y la page queda quieta y
      completa.
- [ ] Animaciones repetidas que arrancan "repartidas" usan `.progress(i / n)`, **no `delay`**:
      un tween con delay deja el elemento estacionado en el origen del SVG hasta que arranca
      (se ve un punto suelto).
- [ ] Filtros SVG (`feDropShadow`, blur) sobre elementos que se mueven son caros en celular.
      **No se quitan** si cambian el look: se reportan a Ian como posible ahorro.

### 3.5 Caché y navegación
- [ ] Assets estáticos con hash (imports) en lugar de `/public` cuando se usan en cada visita.
- [ ] Los `<Link>` a rutas que todavía no existen generan prefetch con 404. Es aceptable
      mientras no existan; cuando existan, ese mismo prefetch hace la navegación instantánea.
      No desactivar `prefetch` por eso.

### 3.6 Accesibilidad que afecta a la experiencia
- [ ] Nada de `<title>` en SVG ni `title=""` (tooltips nativos). `aria-label` + `<desc>`.
- [ ] Si un texto se duplica para una animación, la copia va `aria-hidden` y el contenedor
      lleva `aria-label`.

---

## 4. Verificación (después de optimizar)

1. Build limpio otra vez (§1) y comprobación del CSS.
2. Repetir las mediciones de §2 → tabla **antes / después**.
3. **Calidad intacta:**
   - Imágenes: densidad cubierta = píxeles del archivo / alto en pantalla ≥ 2× en escritorio.
   - Animaciones: abren/corren igual (paneles, acordeones, escena, frase rotativa).
   - Consola sin errores nuevos (los 404 de prefetch a rutas inexistentes no cuentan).
4. Producción en escritorio (1440) y celular (390): con estilos, layout correcto, sin scroll
   horizontal. Repetir las medidas de simetría de `responsivo.md` §6 para confirmar que no se
   movió nada.
5. Dev server sigue funcionando (`http://localhost:3000`).
6. `npm run lint` y `npx tsc --noEmit` limpios.

---

## 5. Herramientas

### 5.1 Reducir una imagen sin perder calidad (Python + Pillow)
Guardar el script en el **scratchpad** de la sesión, no en el proyecto:

```python
import sys, os
from PIL import Image
src, dst, target_h = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert("RGBA")
w = round(im.width * target_h / im.height)
im.resize((w, target_h), Image.LANCZOS).save(dst, "WEBP", quality=90, method=6, exact=True)
print(f"{im.width}x{im.height} {os.path.getsize(src)//1024}KB -> {w}x{target_h} {os.path.getsize(dst)//1024}KB")
```

Uso: `python resize.py public/x.webp src/assets/x.webp 400`

### 5.2 Comprobar que una imagen se sirve con caché permanente
```js
const r = await fetch(document.querySelector('image, img').getAttribute('href') || document.querySelector('img').src, { cache: 'no-store' });
({ url: r.url, cacheControl: r.headers.get('cache-control') })   // esperado: "public, max-age=31536000, immutable"
```

---

## 6. Criterios de aceptación

- [ ] Build de producción limpio, con Tailwind y `desk` en el CSS.
- [ ] Ninguna imagen > ~3× su tamaño máximo en pantalla (o justificado).
- [ ] Assets usados en cada visita con URL con hash e `immutable`.
- [ ] Sin fuentes ni librerías cargadas que la page no usa.
- [ ] `motion` solo vía `LazyMotion` + `motion/react-m` (`strict` sin errores).
- [ ] Loops pausados fuera de pantalla y `prefers-reduced-motion` respetado.
- [ ] Nada visible cambió (verificado en 1440 y 390).
- [ ] Tabla antes/después en el reporte.

---

## 7. Cómo se reporta a Ian

1. Tabla **antes / después**: JS inicial (gz), JS diferido, imágenes, fuentes, CSS, total.
2. Qué se optimizó y por qué no afecta la calidad (una línea cada cosa).
3. Qué se dejó igual a propósito y por qué (p. ej. filtros que cambiarían el look).
4. Qué no se pudo medir (p. ej. LCP con el pane oculto).
5. Actualizar la sección **Performance** de `CLAUDE.md` con los números nuevos.
