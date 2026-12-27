<p align="center">
  <img src="public/assets/titan_logo.svg" width="100%" alt="TITAN Apocalypse Engine Logo" />
</p>

# 🌌 APOCALYPSE ENGINE / TITAN-LAB
> **Author & Creator / Autor:** José Manuel (`cyberenigma-lgtm`)
> **Copyright © 2026 José Manuel. All Rights Reserved / Todos los Derechos Reservados.**
> **License:** Private Intellectual Property (Open Educational & Institutional Access).
> **https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/**

---

## 🆕 TITAN Core v2 — Native WebGL2 Engine (`0 Three.js · UPL+/C99`)

> [!IMPORTANT]
> **Nuevo motor propio `public/engine/titan_gl2.js` (`22.5 KB`, GLSL ES 3.00, cero dependencias)** junto a **426,074 objetos cósmicos reales en `6.50 MB` y `4` *draw calls* GPU**.
> - **Presentación completa y 8 capturas verificadas en Chrome:** [`docs/TITAN_V2_PRESENTACION.md`](docs/TITAN_V2_PRESENTACION.md)
> - **Abrir visor nativo v2 en GitHub Pages:** **[`titan_v2.html` (426K objetos · LabOS · Bench · Filtros Solares · Bólidos · Eras 3D · ES/EN)](https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/titan_v2.html)**
> - **Abrir Sandbox de Rendimiento WebGL2:** **[`bench_stream_gl2.html` (`Stream 4 MiB` vs `arrayBuffer()`, estrés `1M–4M pts`)](https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/bench_stream_gl2.html)** · Informe: [`docs/BENCHMARK_STREAM_GL2.md`](docs/BENCHMARK_STREAM_GL2.md)
> - **Abrir Orbital Watch en GitHub Pages:** **[`orbital_watch.html` (Three.js r128 · JPL SBDB · ES/EN)](https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/orbital_watch.html)**

<p align="center">
  <img src="docs/screenshots/01_titan_v2_tierra_neo.png" width="49%" alt="TITAN Core v2 Tierra y NEOs JPL" />
  <img src="docs/screenshots/04_titan_v2_red_cosmica_sdss200k.png" width="49%" alt="TITAN Core v2 Red Cósmica SDSS 200K" />
</p>
<p align="center">
  <img src="docs/screenshots/02_titan_v2_sol_sdo171.png" width="49%" alt="TITAN Core v2 Sol filtro SDO 171 Å" />
  <img src="docs/screenshots/03_titan_v2_via_lactea.png" width="49%" alt="TITAN Core v2 Vía Láctea, Sagitario A* y Pilares de la Creación" />
</p>
<p align="center">
  <img src="docs/screenshots/08_orbital_watch_sagitario_a.png" width="49%" alt="Orbital Watch Sagitario A* shader relativista" />
  <img src="docs/screenshots/09_bench_stream_gl2.png" width="49%" alt="Sandbox WebGL2 1M pts a 60 FPS" />
</p>

---

## 🌐 Language Selector / Selección de Idioma
- 🇪🇸 [Leer en Español](#-español)
- 🇬🇧 [Read in English](#-english)

---

## ⚡ Technical Marvels / Hitos Técnicos (Highlights)

> [!TIP]
> **TITAN no es un motor gráfico genérico; es un "Apocalypse Engine" matemático diseñado específicamente para simulaciones cosmológicas y termodinámicas de altísimo rendimiento.**

- 🌌 **Volumen Cósmico Extremo (TITAN Core v2):** Renderizado de **426,074 objetos reales** al arrancar (**119,614** estrellas HYG + **100,000** estrellas SDSS DR18 + **200,000** galaxias SDSS DR18 con *redshift* `z` + **6,460** exoplanetas confirmados NASA) en **`6.50 MB`** y solo **`4` *draw calls* GPU**, más *streaming* progresivo en vivo (**`+20K ★`** / **`+50K Gal`** sin borrar capas previas).
- ⚙️ **Arquitectura Dual (`TITAN Core v2` + `UPL+/C99`):**
  - **TITAN Core v2 (`public/engine/titan_gl2.js`):** Motor gráfico propio WebGL2 (`GLSL ES 3.00`) de **`22.5 KB` (`23,054 B`)**, **cero dependencias (`0 Three.js · 0 Astro`)**, con 4 filtros solares reales (`Sin filtro`, `H-α 656nm`, `SDO 171 Å`, `SDO 304 Å`), anillos fijos sin ondulación (`modelTRSTilted`), disco de acreción relativista y simulador 3D de **lluvias de estrellas y bólidos** (Perseidas, Gemínidas, Leónidas, Cuadrántidas).
  - **Núcleo Matemático `UPL+/C99` (`engine/titan_core_v2.upl`):** Solucionador de Kepler, integrador **Velocity Verlet** (`r_err = 1.810e-07 AU`), proyección J2000, cráter Melosh–Collins y desvío **DART**, compilable a WebAssembly mediante `.github/workflows/build_wasm.yml`.
  - **Visor Complementario (`public/orbital_watch.html`):** Interfaz *Orbital Watch* en WebGL2 (`Three.js r128`, ~600 KB) con terminador día/noche 4K (`earth_night.jpg`), *shader* relativista en agujeros negros y respaldo automático **NASA/JPL SBDB** (`60` NEOs reales sin límite `429`).
- 🪐 **Planetarium 2.0 & Modo Stellarium Diurno:** Street View inmersivo con cúpula de dispersión atmosférica Rayleigh y atajo de teclado tecla `A` / botón `[ ATMÓSFERA ]` para alternar entre el cielo diurno azul y la visibilidad de las estrellas a plena luz del día.
- 🕳️ **Navegación de Singularidades & Agujeros Negros:** Menú global desplegable `🕳️ AGUJEROS NEGROS ▾` y badges holográficos con Hyper-Warp directo a Sagitario A*, M87*, Cygnus X-1, Gaia BH1, Gargantúa, TON 618 y la Nebulosa del Cangrejo M1.
- ✨ **Constelaciones Oficiales UAI:** 66 segmentos de las 14 constelaciones clásicas de la Unión Astronómica Internacional (Osa Mayor, Orión y su Cinturón, Casiopea 'W', Cisne, Tauro, Pegaso con cabeza y extremidades, etc.) proyectados de forma pura en la bóveda exterior.
- 🚀 **Cero Dependencias de Servidor (Client-Side Computing):** Al contrario que *SpaceEngine* o *Universe Sandbox*, TITAN no requiere descargas de gigabytes ni servidores con bases de datos. Ejecuta todos sus algoritmos matriciales localmente en el navegador (`standalone`), haciéndolo 100% compatible con hostings estáticos como GitHub Pages.

### 📊 Comparativa de Rendimiento (Draw Call vs GPU Instancing)

Gracias a la inyección directa en memoria gráfica (Instancing), TITAN desvincula el procesador (CPU) del dibujado estelar, logrando cifras impensables en hardware obsoleto:

| Hardware (Especificaciones) | Motor 3D Estándar (Tradicional) | TITAN / Apocalypse Engine | Incremento de Rendimiento |
| :--- | :---: | :---: | :---: |
| **PC Antiguo (Dual Core, 4GB RAM, Gráfica Integrada HD)** | ~3.000 estrellas (Lag severo) | **~85.000 estrellas (60 FPS fluidos)** | **+2.700%** |
| **PC Gama Media (i5, 8GB RAM, GTX 1060 o similar)** | ~15.000 estrellas (Límite Draw Calls) | **~1.500.000 estrellas (Sin caídas)** | **+10.000%** |
| **PC de Desarrollo (GEEKOM GT1 Ultra 9 - Máquina Creadora)** | ~25.000 estrellas (Cuello botella CPU) | **> 5.000.000 estrellas (60 FPS)** | **+20.000%** |
| **Workstation Gama Alta (RTX 3080/4090)** | ~60.000 estrellas (Cuello botella CPU) | **> 15.000.000 estrellas (Límite VRAM)** | **Absoluto** |

> **Arquitectura de Inversión de Roles (Role Inversion) - Explicación Técnica:**  
> En un motor 3D clásico, el procesador (CPU) asume el rol principal de enviar órdenes individuales a la tarjeta gráfica (GPU) por cada objeto en pantalla. Si hay **426,074 objetos**, la CPU tendría que generar cientos de miles de *Draw Calls* por fotograma, saturándose al 100 % mientras la GPU espera ociosa.
> 
> **La solución de TITAN Core v2:** Aplicamos **Inversión de Roles** + empaquetado binario **`TitanPoint16`** (`16 B / objeto`). Cada catálogo real (HYG, SDSS Estrellas, SDSS Galaxias, NASA Exoplanetas) se carga *zero-copy* en la GPU como un único `ArrayBuffer`, generando **`4` *Draw Calls* en total** para **426,074 objetos reales** en **`6.50 MB`**.

---

## 📸 Showcase & Screenshots / Galería del Laboratorio

<p align="center">
  <img src="public/screenshots/labos_dock.png" width="85%" alt="TITAN LabOS Environment" />
  <br><em>TITAN LabOS — entorno Data Science con apps arrastrables, integración NASA CNEOS y simulador N-Cuerpos.</em>
</p>
<hr>
<p align="center">
  <img src="public/screenshots/astrometry_mode.png" width="85%" alt="TITAN Astrometry Module" />
  <br><em>Analizador Espectral — detecta estrellas reales del Catálogo Gaia (83.467 astros) por clic con raycasting GPU.</em>
</p>
<hr>
<p align="center">
  <img src="public/screenshots/labos_nbody.png" width="85%" alt="TITAN N-Body Simulator" />
  <br><em>Simulador N-Cuerpos — espaguetización, chorros de plasma y destrucción de horizonte de sucesos en tiempo real.</em>
</p>
<hr>
<p align="center">
  <img src="public/screenshots/full_activation.png" width="85%" alt="TITAN Full Activation" />
  <br><em>Activación completa — 83.467 estrellas reales HYG/Gaia, Vía Láctea volumétrica, Telaraña Cósmica y sistema solar keplerian.</em>
</p>
<hr>
<p align="center">
  <img src="public/screenshots/blackhole.png" width="85%" alt="Sagittarius A*" />
  <br><em>(UI Versión Antigua) Simulación relativista de Sagitario A* con horizonte de sucesos, disco de acreción y chorros de plasma.</em>
</p>

---

## 🇪🇸 Español

### 🎯 1. Objetivo del Proyecto
TITAN es un laboratorio de astrofísica computacional y simulación cosmológica orientado a investigación y divulgación científica. Conecta con bases de datos astronómicas reales (ESA Gaia, NASA JPL, SIMBAD) para ofrecer una experiencia científica de precisión.

---

### 🔬 2. Impacto Científico y Social
TITAN permite visualizar fenómenos astronómicos complejos, estudiar estructuras galácticas a escala real, analizar trayectorias NEO reales de la NASA y simular la termodinámica de agujeros negros. Su uso potencial incluye educación, investigación universitaria y divulgación científica.

---

### 🤝 3. Colaboración e Innovación Abierta

TITAN es un proyecto vivo de ingeniería astrofísica computacional y computación gráfica de alto rendimiento. Toda colaboración de la comunidad científica y desarrolladores de motores espaciales es bienvenida para seguir expandiendo sus capacidades:

#### 🛠️ Áreas de Expansión
1. **Refactorización Modular:** Integración modular continua con el pipeline C99 / WebAssembly y motores de renderizado avanzado.
2. **Soporte Táctil & VR:** Optimización del raycasting estelar para pantallas táctiles y cascos de realidad virtual.
3. **Expansión de Datos Científicos:** Conectar la API de Exoplanetas de la NASA para renderizar sistemas planetarios alienígenas alrededor de las estrellas Gaia.
4. **Shaders de Alta Precisión:** Optimización de dispersión atmosférica Rayleigh y Mie en tiempo real.

- 💡 **[Crear Propuesta de Función o Reportar Bug](https://github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab/issues/new)**

---

### 🗺️ 4. Roadmap Público (2026–2027)

> **🚀 ACTUALIZACIÓN MAYOR (Diciembre 2026 — v1) — Catálogo Gaia, TITAN Studio & Físicas Termodinámicas**
>
> **Catálogo Estelar Real (HYG / Gaia ESA):**
> El fondo del motor ya no es un skybox estático. Son **83.467 estrellas reales** del catálogo HYG (Hipparcos + Yale + Gliese), renderizadas como **Nube de Puntos GPU** con shader GLSL personalizado y color termodinámico real por clase espectral (O, B, A, F, G, K, M). Cada estrella es clicable devolviendo su ID HIP real, distancia en años luz, magnitud visual y clase espectral.
>
> **Física de Agujeros Negros Completa:**
> El motor N-Cuerpos aplica ahora consecuencias físicas a TODO objeto dentro del campo gravitatorio:
> - **Espaguetización geométrica** proporcional a la distancia al horizonte
> - **Fricción Térmica** — material emissive rojo/naranja candente
> - **Chorros de Plasma** — haz cian brillante (blending aditivo) conectando objeto con agujero negro
> - **Telemetría de Consola** — cada evento registrado con nombre, coordenadas y tipo de destrucción
> - **Horizonte de Sucesos** — los objetos son eliminados al cruzarlo con log de destrucción
>
> **TITAN Studio (Suite Científica Completa):**
> - 📏 **Telemetría Láser**: Mide distancias reales en Unidades Astronómicas (UA) entre cualquier par de cuerpos
> - ✨ **Fábrica de Materia**: Inyecta planetas, gigantes gaseosos y estrellas directamente en la simulación
> - 📸 **Estudio de Captura**: Exporta el framebuffer WebGL en PNG de alta resolución

- ✅ **[COMPLETADO — Dic 2026]** **TITAN Core v2 (`public/engine/titan_gl2.js`, `22.5 KB`, `0 Three.js`)** con `GLSL ES 3.00`
- ✅ **[COMPLETADO — Dic 2026]** **426,074 objetos reales** (`hyg_real.bin`, `sdss_stars_100k.bin`, `sdss_200k.bin`, `exoplanets_real.bin`) en `6.50 MB` y `4` *draw calls*
- ✅ **[COMPLETADO — Dic 2026]** **Streaming progresivo en vivo** (`+20K ★` y `+50K Gal` desde SDSS DR18 sin borrar capas previas)
- ✅ **[COMPLETADO — Dic 2026]** **4 filtros reales de telescopio solar** (`Sin filtro`, `H-α 656nm`, `SDO 171 Å`, `SDO 304 Å`) + explicación física
- ✅ **[COMPLETADO — Dic 2026]** **Simulador 3D de lluvias de estrellas y bólidos** (Perseidas, Gemínidas, Leónidas, Cuadrántidas) con seguimiento en directo
- ✅ **[COMPLETADO — Dic 2026]** **Respaldo NASA/JPL SBDB** (`60` NEOs reales sin límite `429`), anillos fijos en Saturno (`26.73°`) y Urano (`97.77°`), y *shader* relativista en agujeros negros
- ✅ **[COMPLETADO — Dic 2026]** **Interfaz bilingüe `ES / EN` 100 % uniforme** (incluidas etiquetas flotantes 3D de la Vía Láctea, botones y telemetría dinámica) con auto-detección (`?lang=en|es`) en `titan_v2.html` y `orbital_watch.html`
- ✅ **[COMPLETADO — Dic 2026]** **`🗺️ Cargar Mapa Cósmico Completo` + `🚀 Auto-llenar (tope 20 FPS)`** + zoom lejano ampliado (`95,000`, `Cosmic Web` en `48,000`, `skyDome` infinito) y aproximación live `RA/360°`. Prueba de estrés GPU real verificada: **`3,019,614` vértices de estrellas** (`9 FPS`, `387` *draw calls*, `docs/screenshots/10_titan_v2_3M_stress.jpg`; franjas SDSS repetidas tras la vuelta completa de `335°`)
- ✅ **[COMPLETADO — Dic 2026]** **Sandbox de rendimiento `public/bench_stream_gl2.html` (`🧪 Bench`) + `loadPointCloud16Smart()`** (`arrayBuffer()` `<= 8 MiB`, *streaming* fijo `4 MiB → gl.bufferSubData` `> 8 MiB`; **`1M–4M` pts a `60 FPS`** con `4.00 MiB` staging)
- ✅ **[COMPLETADO — Dic 2026]** **Órbitas NEO agrupadas en `2` *draw calls*** (`~202 → 92` *draw calls*, `60 FPS`), **`🔮 Simetría 360° (extrapolada)`**, puerta `inDeepSpace` para ocultar bandas `Stripe 82` en vista cercana y **8 Eras Cósmicas 3D reales** (`Big Bang`, `Vía Láctea`, `Dinosaurios`/Chicxulub, etc.)
- ✅ **[COMPLETADO — Dic 2026]** **Núcleo `UPL+/C99`** (`engine/titan_core_v2.upl`) + compilación automática a `.wasm` en GitHub Actions
- ✅ **[COMPLETADO]** Topología N-dimensional (cúbica, Manhattan, esférica) en tiempo real
- ✅ **[COMPLETADO]** Conexión API NASA JPL CNEOS — asteroides NEO reales con nombre y velocidad
- ✅ **[COMPLETADO]** **TITAN Studio: Telemetría Láser + Fábrica de Materia + Captura de Imágenes**
- 🌌 Módulo galáctico extendido: integración incremental Gaia DR3 cuando se restablezca el espejo TAP
- 🪐 Simulador de atmósferas exoplanetarias y espectrometría 3D

---

### 🎓 5. Licencia de Uso Institucional
Las instituciones educativas y científicas pueden solicitar acceso extendido. Para acuerdos institucionales, contactar al autor mediante los canales del repositorio.

---

### 🏆 6. Elegibilidad para Subvenciones
TITAN cumple los requisitos para ayudas de innovación tecnológica, divulgación científica, investigación universitaria y programas europeos (Creative Europe, Horizon).

---

### 🧩 7. Arquitectura del Sistema
```
/TITAN-Interactive-Cosmos-Lab
  /.github/workflows
    build_wasm.yml          ← Compilación automática UPL+/C99 → titan_core_v2.wasm
  /docs
    TITAN_V2_PRESENTACION.md ← Presentación completa y 8 capturas verificadas en Chrome
    /screenshots            ← Capturas reales de titan_v2.html y orbital_watch.html
  /engine
    titan_core_v2.upl       ← Física Kepler, Velocity Verlet, J2000, DART y Melosh–Collins
    titan_bin_packer.upl    ← Empaquetador binario TitanPoint16 (16 B / objeto)
    pack_sdss_full.c        ← Empaquetador SDSS DR18 (200K galaxias + 100K estrellas)
    pack_exo.c              ← Empaquetador NASA Exoplanet Archive (6,460 exoplanetas)
  /public
    titan_v2.html           ← Visor nativo WebGL2 cero dependencias (426K objetos reales)
    orbital_watch.html      ← Visor Orbital Watch (Three.js r128, mapa local, JPL SBDB)
    index.html              ← Portal principal del laboratorio
    /engine
      titan_gl2.js          ← Motor WebGL2 / GLSL ES 3.00 propio (22.5 KB)
      titan_lab.js          ← LabOS (H–R, N-Cuerpos, TDE, Impacto & DART)
      titan_logic.js        ← Eras cósmicas, DVTRGAS-30 y HiPS/NASA Img
    /assets
      titan_logo.svg        ← Logotipo oficial TITAN (conservado intacto)
    /textures               ← Texturas planetarias NASA + earth_night.jpg (4K)
    /data
      hyg_real.bin          ← 119,614 estrellas reales HYG (1.83 MB, 1 Draw Call)
      sdss_stars_100k.bin   ← 100,000 estrellas reales SDSS DR18 (1.53 MB, 1 Draw Call)
      sdss_200k.bin         ← 200,000 galaxias reales SDSS DR18 (3.05 MB, 1 Draw Call)
      exoplanets_real.bin   ← 6,460 exoplanetas confirmados NASA (100.9 KB, 1 Draw Call)
      jpl_neos_live.json    ← 60 asteroides cercanos reales NASA/JPL SBDB
      nebulae.json          ← 144 nebulosas 3D
      gaia_stars.json       ← 83,467 estrellas reales (JSON para LabOS / Orbital Watch)
  /core                     ← Núcleo DVTRGAS [PROPIETARIO — No publicado]
```

---

### 🛡️ 8. Derechos de Autor
> **⚠️ ADVERTENCIA LEGAL:** Este proyecto es **propiedad intelectual exclusiva** de **José Manuel**.

Queda PROHIBIDO copiar, redistribuir, modificar, usar comercialmente o reclamar autoría del código. Consulta [LICENSE](./LICENSE) para los términos completos.

---

### 🚀 9. Ejecución Local
```bash
# 1. Clonar
git clone https://github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab.git

# 2. Iniciar servidor (descarga catálogo Gaia automáticamente la primera vez)
python server.py

# 3. Abrir en el navegador
http://localhost:8080
```

---

## 🇬🇧 English

### 🎯 1. Project Goal
TITAN is a computational astrophysics and cosmological simulation laboratory connected to real astronomical databases (ESA Gaia, NASA JPL, SIMBAD) for scientifically accurate, interactive exploration of the universe.

---

### 🔬 2. Scientific & Social Impact
TITAN visualizes complex astronomical phenomena, real galactic structures, real NASA NEO trajectories, and black hole thermodynamics. Applications include education, university research, and scientific outreach.

---

### 🗺️ 3. Public Roadmap (2026–2027)

> **🚀 MAJOR UPDATE (December 2026 — v1) — Gaia Catalog, TITAN Studio & Thermodynamic Physics**
>
> **Real Star Catalog (HYG / Gaia ESA):**
> The engine background is no longer a static skybox. It now renders **83,467 real stars** from the HYG catalog (Hipparcos + Yale + Gliese) as a **GPU Point Cloud** with a custom GLSL shader and real thermodynamic color per spectral class (O, B, A, F, G, K, M). Every star is clickable, returning its real HIP ID, distance in light-years, visual magnitude, and spectral class.
>
> **Complete Black Hole Physics:**
> The N-Body engine now applies full thermodynamic consequences to ALL objects inside the gravitational field:
> - **Geometric Spaghettification** proportional to event horizon proximity
> - **Thermal Friction** — red/orange emissive glow
> - **Plasma Jets** — bright cyan additive-blended beam connecting object to black hole
> - **Console Telemetry** — every event logged with name, coordinates, and destruction type
> - **Event Horizon** — objects are removed upon crossing with destruction log
>
> **TITAN Studio (Scientific Suite):**
> - 📏 **Laser Telemetry**: Measures real Astronomical Unit (AU) distances between any two bodies
> - ✨ **Matter Factory**: Injects planets, gas giants, and stars directly into the simulation
> - 📸 **Capture Studio**: Exports the WebGL GPU framebuffer as a full-resolution PNG

- ✅ **[COMPLETED — Dec 2026]** **TITAN Core v2 (`public/engine/titan_gl2.js`, `22.5 KB`, `0 Three.js`)** — native `GLSL ES 3.00` engine
- ✅ **[COMPLETED — Dec 2026]** **426,074 real cosmic objects** (`hyg_real.bin`, `sdss_stars_100k.bin`, `sdss_200k.bin`, `exoplanets_real.bin`) in `6.50 MB` and `4` draw calls
- ✅ **[COMPLETED — Dec 2026]** **Progressive live streaming** (`+20K ★` and `+50K Gal` from SDSS DR18 without erasing previous layers)
- ✅ **[COMPLETED — Dec 2026]** **4 real solar telescope filters** (`Unfiltered 5,778 K`, `H-α 656nm`, `SDO 171 Å`, `SDO 304 Å`) with physical explanation
- ✅ **[COMPLETED — Dec 2026]** **Live 3D meteor showers & bolides** (Perseids, Geminids, Leonids, Quadrantids) with camera tracking
- ✅ **[COMPLETED — Dec 2026]** **NASA/JPL SBDB NEO fallback** (`60` real asteroids, no `429` limit), fixed Saturn (`26.73°`) & Uranus (`97.77°`) ring tilts, and relativistic black hole shader
- ✅ **[COMPLETED — Dec 2026]** **100% uniform bilingual `ES / EN` UI** (including floating 3D Milky Way arm tags, buttons, and live telemetry readouts) with auto-detect (`?lang=en|es`) across both `titan_v2.html` and `orbital_watch.html`
- ✅ **[COMPLETED — Dec 2026]** **`🗺️ Load Full Cosmic Map` + `🚀 Auto-fill (20 FPS limit)`** + expanded zoom (`95,000`, `Cosmic Web` at `48,000`, infinite `skyDome`) and live `RA/360°` approximation readout. Verified live GPU stress test: **`3,019,614` star vertices** (`9 FPS`, `387` draw calls, `docs/screenshots/10_titan_v2_3M_stress.jpg`; SDSS RA wedges wrap after `335°`)
- ✅ **[COMPLETED — Dec 2026]** **Built-in WebGL2 Benchmark Sandbox `public/bench_stream_gl2.html` (`🧪 Bench`) + `loadPointCloud16Smart()`** (`arrayBuffer()` `<= 8 MiB`, fixed `4 MiB` `ReadableStream → gl.bufferSubData` `> 8 MiB`; **`1M–4M` pts @ `60 FPS`** with `4.00 MiB` staging)
- ✅ **[COMPLETED — Dec 2026]** **Batched NEO orbit lines in `2` draw calls** (`~202 → 92` draw calls, `60 FPS`), **`🔮 360° Symmetry (extrapolated)`**, `inDeepSpace` gating to hide `Stripe 82` scan bands in Solar System close-ups, and **8 interactive 3D Cosmic Eras** (`Big Bang`, `Milky Way`, `Dinosaurs`/Chicxulub, etc.)
- ✅ **[COMPLETED — Dec 2026]** **`UPL+/C99` physics kernel** (`engine/titan_core_v2.upl`) + GitHub Actions `.wasm` build
- ✅ **[COMPLETED]** Real-time N-dimensional topology panel (cubic, Manhattan, spherical)
- ✅ **[COMPLETED]** NASA JPL CNEOS async API — real NEO asteroids with name and velocity
- ✅ **[COMPLETED]** **TITAN Studio: Laser Telemetry + Matter Factory + Image Capture**
- 🌌 Extended galactic expansion: incremental Gaia DR3 streaming once the ESA TAP mirror recovers
- 🪐 Exoplanetary atmosphere simulator and 3D spectrometry

---

### 🏆 4. Grant & Funding Eligibility
TITAN meets criteria for technological innovation, scientific outreach, university research, and European programs (Creative Europe, Horizon Europe).

---

### 🧩 5. System Architecture
```
/TITAN-Interactive-Cosmos-Lab
  /.github/workflows
    build_wasm.yml          ← Automated UPL+/C99 → titan_core_v2.wasm build
  /docs
    TITAN_V2_PRESENTACION.md ← Full presentation & 8 Chrome-verified screenshots
    /screenshots            ← Real captures of titan_v2.html & orbital_watch.html
  /engine
    titan_core_v2.upl       ← Kepler, Velocity Verlet, J2000, DART & Melosh–Collins math
    titan_bin_packer.upl    ← TitanPoint16 binary packer (16 B / object)
    pack_sdss_full.c        ← SDSS DR18 packer (200K galaxies + 100K stars)
    pack_exo.c              ← NASA Exoplanet Archive packer (6,460 exoplanets)
  /public
    titan_v2.html           ← Zero-dependency native WebGL2 viewer (426K real objects)
    orbital_watch.html      ← Orbital Watch viewer (Three.js r128, local map, JPL SBDB)
    index.html              ← Main laboratory portal
    /engine
      titan_gl2.js          ← Custom WebGL2 / GLSL ES 3.00 engine (22.5 KB)
      titan_lab.js          ← LabOS (H–R, N-Body, TDE, Impact & DART)
      titan_logic.js        ← Cosmic eras, DVTRGAS-30 & HiPS/NASA Img
    /assets
      titan_logo.svg        ← Official TITAN logo (preserved intact)
    /textures               ← NASA planetary textures + earth_night.jpg (4K)
    /data
      hyg_real.bin          ← 119,614 real HYG stars (1.83 MB, 1 Draw Call)
      sdss_stars_100k.bin   ← 100,000 real SDSS DR18 stars (1.53 MB, 1 Draw Call)
      sdss_200k.bin         ← 200,000 real SDSS DR18 galaxies (3.05 MB, 1 Draw Call)
      exoplanets_real.bin   ← 6,460 confirmed NASA exoplanets (100.9 KB, 1 Draw Call)
      jpl_neos_live.json    ← 60 real NASA/JPL SBDB close approaches
      nebulae.json          ← 144 3D nebulae
      gaia_stars.json       ← 83,467 real stars (JSON for LabOS / Orbital Watch)
  /core                     ← Proprietary DVTRGAS core [Not Published]
```

---

### 🛡️ 6. Copyright & Intellectual Property
> **⚠️ LEGAL NOTICE:** This project is the **exclusive intellectual property** of **José Manuel**.

It is strictly **PROHIBITED** to copy, redistribute, modify, use commercially, or claim authorship of the code. See [LICENSE](./LICENSE) for complete legal terms.

---

### 🚀 7. Local Setup
```bash
# 1. Clone repository
git clone https://github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab.git

# 2. Start data server (auto-downloads Gaia catalog on first run)
python server.py

# 3. Open in browser
http://localhost:8080
```

---

*Created with scientific precision and cosmological vision by / Creado por **José Manuel** — 2026*


## 🏆 Ránking Global de Pilotos (En Vivo)
<!-- RANKING_START -->
¡El universo está vacío! Juega a TITAN-CRAFT y sé el primero en dejar tu huella.

<!-- RANKING_END -->
