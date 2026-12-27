# TITAN Core v2 — Laboratorio Cósmico Nativo (WebGL2 + UPL+/C99)

**Motor propio cero dependencias (`0 Three.js · 0 Astro · 0 librerías JS`)** compilado junto a un núcleo matemático `UPL+/C99` y capas binarias *zero-copy* de catálogos astronómicos reales (**HYG**, **SDSS DR18**, **NASA Exoplanet Archive**, **NASA/JPL SBDB**, **JWST**).

> **Tamaño real del motor gráfico (`public/engine/titan_gl2.js`):** **`22.5 KB`** (`23,054 B`) — frente a `~600 KB` de `Three.js r128`.

---

## 1. Arquitectura y cómo funciona

1. **Núcleo de renderizado propio (`GLSL ES 3.00` / WebGL2):**
   - 6 *shaders* dedicados: nube de estrellas circular con *glow*, planetas con atmósfera Rayleigh y nubes reales (`POLYGON_OFFSET_FILL`), plasma solar animado con **4 filtros reales de telescopio**, anillos planetarios con inclinación inercial fija (`Mat4.modelTRSTilted` = `Rx(inclinación) × Ry(giro)`, sin ondulación), disco de acreción relativista turbulento con *Doppler beaming* y líneas orbitales/estelas dinámicas.
   - **Cero fugas de VRAM:** los sistemas dinámicos (bólidos, lluvias de estrellas, partículas de acreción 3D y eyecta de impacto DART) reutilizan *buffers* tipados preasignados mediante `gl.bufferSubData`.
2. **Empaquetado binario `TitanPoint16` (`16 B / objeto`):**
   - Cada estrella, exoplaneta o galaxia se guarda en `(float32 x, y, z) + (uint8 r, g, b, kind)`.
   - Los archivos `.bin` se transfieren directamente a la GPU con `1` *draw call* por capa.
3. **Física real en `UPL+/C99` (`engine/titan_core_v2.upl`):**
   - Solucionador de Kepler (Newton–Raphson), integrador simpléctico **Velocity Verlet** (`r_err = 1.810e-07 AU` en 1 año terrestre), proyección J2000 `(RA, Dec) → (x, y, z)`, energía en MT TNT, cráter Melosh–Collins y desvío cinético **DART**.
4. **Streaming progresivo en vivo sin borrar capas previas:**
   - Los botones **`📡 +20K ★`** y **`📡 +50K Gal`** consultan directamente **`skyserver.sdss.org`** por franjas de ascensión recta (`RA +25°` cada clic), ubican cada objeto en 3D y lo acumulan en `sdssLiveBatches[]` sin eliminar ninguna tanda anterior.

---

## 2. Datos reales integrados al arrancar

| Capa | Fuente oficial | Archivo binario / JSON | Objetos reales | Tamaño | Draw Calls |
| :--- | :--- | :--- | ---: | ---: | ---: |
| Estrellas HYG | HYG v3 | `public/data/hyg_real.bin` | **119,614** | 1.83 MB | **1** |
| Estrellas SDSS | SDSS DR18 (`g-r`) | `public/data/sdss_stars_100k.bin` | **100,000** | 1.53 MB | **1** |
| Exoplanetas | NASA Exoplanet Archive TAP | `public/data/exoplanets_real.bin` | **6,460** | 100.9 KB | **1** |
| Galaxias profundas | SDSS DR18 (`z ∈ [0.01, 0.8]`) | `public/data/sdss_200k.bin` | **200,000** | 3.05 MB | **1** |
| Asteroides cercanos | NASA/JPL SBDB (`cad.api`) | `public/data/jpl_neos_live.json` | **60** | 10.7 KB | dinámicas |
| Nebulosas | Catálogo local 3D | `public/data/nebulae.json` | **144** | 44.3 KB | **1** |
| **Total base (4 capas binarias)** | — | — | **426,074 objetos** | **6.50 MB** | **4** |

> **Respaldo sin límite `429`:** cuando `api.nasa.gov/neo` con `DEMO_KEY` alcanza su límite horario, ambos visores cargan automáticamente los **60 asteroides reales de NASA/JPL SBDB** (`ssd-api.jpl.nasa.gov/cad.api`), que no requiere *API key*.

---

## 3. Capturas verificadas en Chrome (0 errores JS/WebGL)

### 3.1 Vista Tierra + Pestaña `☄️ NEO` poblada (`titan_v2.html`)
![TITAN v2 Tierra y NEOs JPL](screenshots/01_titan_v2_tierra_neo.png)

Muestra la Tierra con atmósfera Rayleigh, el contador total **`219,614` estrellas**, **`144` nebulosas** y la pestaña **`☄️ NEO`** llena con **60 aproximaciones cercanas reales de NASA/JPL** (por ejemplo `(2026 YP) 1.41 LD`, `(2026 XP5) 2.17 LD`, `(2015 DG200) 3.71 LD`).

---

### 3.2 Sol con filtro real `SDO AIA 171 Å` (`titan_v2.html`)
![TITAN v2 Sol filtro SDO 171 A](screenshots/02_titan_v2_sol_sdo171.png)

El motor incluye 4 modos solares con explicación física en **Telemetría**:
- **Sin filtro (`~5,778 K`):** Sol blanco real tal como se observa desde el espacio (el tono amarillo terrestre es dispersión atmosférica).
- **`H-α 656nm` (`~10,000 K`):** cromosfera y filamentos de hidrógeno ionizado.
- **`SDO 171 Å` (`~600,000 K`):** ultravioleta extremo (captura mostrada) para bucles coronales magnéticos.
- **`SDO 304 Å` (`~50,000 K`):** helio ionizado para fulguraciones y erupciones.

---

### 3.3 Vía Láctea, `Sagitario A*`, Pilares de la Creación y Cangrejo (`titan_v2.html`)
![TITAN v2 Via Lactea](screenshots/03_titan_v2_via_lactea.png)

Recrea la Vía Láctea con barra inclinada (`~27°`), disco exponencial y ángulo de paso real (`~12.5°`), ubicando **dónde estamos** (`Brazo de Orión — Sistema Solar`) junto a `Sagitario A*`, **`Pilares de la Creación (M16)`** y la **`Nebulosa del Cangrejo (M1)`** (nube de filamentos 3D con púlsar central).

---

### 3.4 Red Cósmica — `200,000` galaxias reales SDSS DR18 (`titan_v2.html`)
![TITAN v2 Red Cosmica SDSS 200K](screenshots/04_titan_v2_red_cosmica_sdss200k.png)

Caparazón cosmológico de **`200,000` galaxias reales** coloreadas por su *redshift* espectroscópico `z ∈ [0.01, 0.8]` en **1 solo *draw call* GPU** (`57 FPS` en la captura verificada). Desde aquí se puede seguir sumando tandas en vivo con **`📡 +50K Gal`**.

---

### 3.5 Simulador en directo de meteoros, bólidos y lluvias (`titan_v2.html`)
![TITAN v2 Bolido Perseidas](screenshots/05_titan_v2_bolido_perseidas.png)

Incluye **4 lluvias reales** con radiante J2000, velocidad de entrada y color espectral de ionización (**Perseidas** `59 km/s`, **Gemínidas** `35 km/s`, **Leónidas** `71 km/s`, **Cuadrántidas** `41 km/s`). Al pulsar **`🔥 Bólido`**, la cámara sigue la entrada atmosférica del bólido en tiempo real (`61 FPS` en la captura) hasta su ablación y chispas de fragmentación.

---

### 3.6 `Orbital Watch` — Pestaña `NEOs` poblada con NASA/JPL (`orbital_watch.html`)
![Orbital Watch NEOs JPL](screenshots/06_orbital_watch_neos_jpl.png)

El visor complementario `orbital_watch.html` (Three.js r128) también comparte el respaldo real de **60 NEOs NASA/JPL**, además de permitir volar directamente al objeto al clicar cualquier fila de sus 5 pestañas (**`NEOs`**, **`Exo`**, **`JWST`**, **`Neb.`**, **`Gal/BH`**).

---

### 3.7 Saturno con anillos fijos en su plano (`26.73°`) (`orbital_watch.html`)
![Orbital Watch Saturno anillos](screenshots/07_orbital_watch_saturno_anillos.png)

Los anillos de **Saturno** (`26.73°`) y **Urano** (`97.77°`) ahora usan un pivote inercial separado (`ringPivot`) para eliminar por completo el efecto de ondulación o precesión al girar el planeta.

---

### 3.8 `Sagitario A*` con shader relativista (`orbital_watch.html`)
![Orbital Watch Sagitario A](screenshots/08_orbital_watch_sagitario_a.png)

El antiguo anillo plano sólido fue reemplazado por un *shader* GLSL de **disco de acreción turbulento con *Doppler beaming***, **anillo de fotones tipo Fresnel** y **arco gravitacional** orientado siempre hacia la cámara.

---

## 4. Cómo ejecutarlo localmente

```bash
cd public
python -m http.server 5055 --bind 127.0.0.1
```

- **Motor nativo v2:** `http://127.0.0.1:5055/titan_v2.html`
- **Orbital Watch:** `http://127.0.0.1:5055/orbital_watch.html`

> **Nota sobre compilación WASM:** el flujo `.github/workflows/build_wasm.yml` compila `engine/titan_core_v2.upl` → `public/wasm/titan_core_v2.wasm` automáticamente en GitHub Actions mediante Emscripten.

