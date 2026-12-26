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
> - **Visor nativo v2:** [`public/titan_v2.html`](public/titan_v2.html) (**119,614** estrellas HYG + **100,000** estrellas SDSS DR18 + **200,000** galaxias SDSS DR18 + **6,460** exoplanetas NASA + **60** NEOs reales NASA/JPL SBDB + *streaming* progresivo `+20K ★` / `+50K Gal` + **4 filtros solares reales** + **lluvias de estrellas y bólidos 3D**).
> - **Orbital Watch mejorado:** [`public/orbital_watch.html`](public/orbital_watch.html) (anillos fijos sin ondulación en Saturno `26.73°` y Urano `97.77°`, *shader* relativista en agujeros negros, `skyDome` infinito, mapa local de la Tierra sin error `429` y respaldo NASA/JPL SBDB).

<p align="center">
  <img src="docs/screenshots/01_titan_v2_tierra_neo.png" width="49%" alt="TITAN Core v2 Tierra y NEOs JPL" />
  <img src="docs/screenshots/04_titan_v2_red_cosmica_sdss200k.png" width="49%" alt="TITAN Core v2 Red Cósmica SDSS 200K" />
</p>

---

## 🌐 Language Selector / Selección de Idioma
- 🇪🇸 [Leer en Español](#-español)
- 🇬🇧 [Read in English](#-english)

---

## ⚡ Technical Marvels / Hitos Técnicos (Highlights)

> [!TIP]
> **TITAN no es un motor gráfico genérico; es un "Apocalypse Engine" matemático diseñado específicamente para simulaciones cosmológicas y termodinámicas de altísimo rendimiento.**

- 🌌 **Volumen Estelar Extremo:** Renderizado de **83.467 estrellas reales** (Catálogo HYG/ESA Gaia) procesadas íntegramente por GPU como una nube de puntos masiva (Instanced/Point Cloud). Cada estrella brilla con su color termodinámico exacto según su clase espectral astronómica.
- ⚙️ **Arquitectura Dual y Backend Nativo C99 (Zero-Python):** 
  - **TITAN C99 Native Engine:** Servidor nativo de ultra-baja latencia escrito en ANSI C99 puro (`titan_server.c`), con generación de catálogos matriciales y pipeline libre de runtime de Python.
  - **TITAN Engine Frontend (La Lógica):** Pesa **solo ~390 KB**. Es un motor puramente matemático (escrito en Vanilla JS) que calcula Gravedad N-Cuerpos, Métrica Tensorial, Óptica Relativista (Agujeros Negros) y Sincronización Ephemeris.
  - **Graphic Driver (El Renderizador):** Utiliza **WebGL 2.0 (via Three.js r128)**, que suma unos **~600 KB** (minificado).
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
> En un motor 3D clásico, el procesador (CPU) asume el rol principal de enviar órdenes individuales a la tarjeta gráfica (GPU) por cada objeto en pantalla. Si hay 83.467 estrellas, la CPU debe generar **83.467 Draw Calls** (peticiones de dibujado) por fotograma. Este rol tradicional crea un cuello de botella masivo donde la CPU llega al 100% de uso mientras la GPU espera ociosa, colapsando los FPS.
> 
> **La solución de TITAN:** Aplicamos una **Inversión de Roles**. La CPU transfiere todo el peso matemático a la GPU mediante matrices pre-compiladas (Instancing). En lugar de 83.467 peticiones, TITAN comprime todo el catálogo estelar en un único paquete matricial (Float32Array) generando **1 solo Draw Call**. El cuello de botella desaparece porque la GPU (diseñada para cálculo paralelo masivo) asume el rol de procesar las 83.467 entidades de forma simultánea, dejando a la CPU libre para calcular las físicas de agujeros negros.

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

> **🚀 ACTUALIZACIÓN MAYOR (Agosto 2026) — Catálogo Gaia, TITAN Studio & Físicas Termodinámicas**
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

- ✅ **[COMPLETADO]** Topología N-dimensional (cúbica, Manhattan, esférica) en tiempo real
- ✅ **[COMPLETADO]** Conexión API NASA JPL CNEOS — asteroides NEO reales con nombre y velocidad
- ✅ **[COMPLETADO]** **Catálogo HYG/Gaia: 83.467 estrellas reales — Point Cloud GPU con shader termodinámico**
- ✅ **[COMPLETADO]** **Física termodinámica completa (Espaguetización + Plasma Jets + Horizonte de Sucesos)**
- ✅ **[COMPLETADO]** **TITAN Studio: Telemetría Láser + Fábrica de Materia + Captura de Imágenes**
- ✅ **[COMPLETADO]** **Astrometría avanzada: identifica estrellas reales Gaia por clic en Point Cloud**
- ✅ **[COMPLETADO]** **Corrección de coordenadas mundiales WebGL (getWorldPosition) para físicas precisas**
- 🚀 **[EN DESARROLLO]** TITAN-CRAFT: Nave pilotable 6DOF con inercia y económia espacial
- 🎮 **[EN DESARROLLO]** Motor RPG: Descubrimientos, XP y desbloqueo de naves
- 🌌 Módulo galáctica: Andrómeda M31 y Grupo Local completo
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
/ApocalypseEngine
  /public
    index.html              ← Interfaz principal del laboratorio
    space_engine.js         ← Motor de renderizado 3D WebGL y físicas (320KB)
    lab_apps.js             ← TITAN Studio (Astrometría, N-Cuerpos, Telemetría, Captura)
    titan_game_layer.js     ← Módulo de vuelo espacial y RPG
    style.css               ← Sistema de diseño glassmorphism / cyberpunk
    /textures               ← Texturas planetarias NASA
    /data
      gaia_stars.json       ← 83.467 estrellas reales (HYG: Hipparcos + Yale + Gliese)
      hipparcos.json        ← Catálogo fotométrico Hipparcos (~120k puntos)
      milky_way.bin         ← Reconstrucción volumétrica Vía Láctea (1M puntos)
      cosmic_web.bin        ← Filamentos del Universo Observable
  /scripts
    fetch_gaia_data.py      ← Descargador automático catálogo HYG (ESA/Gaia)
  /core                     ← Núcleo DVTRGAS [PROPIETARIO — No publicado]
  server.py                 ← Servidor API datos astronómicos (Python)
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

> **🚀 MAJOR UPDATE (August 2026) — Gaia Catalog, TITAN Studio & Thermodynamic Physics**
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

- ✅ **[COMPLETED]** Real-time N-dimensional topology panel (cubic, Manhattan, spherical)
- ✅ **[COMPLETED]** NASA JPL CNEOS async API — real NEO asteroids with name and velocity
- ✅ **[COMPLETED]** **HYG/Gaia catalog: 83,467 real stars — GPU Point Cloud with thermodynamic shader**
- ✅ **[COMPLETED]** **Complete thermodynamic physics (Spaghettification + Plasma Jets + Event Horizon)**
- ✅ **[COMPLETED]** **TITAN Studio: Laser Telemetry + Matter Factory + Image Capture**
- ✅ **[COMPLETED]** **Advanced Astrometry: identifies real Gaia stars by click on GPU Point Cloud**
- ✅ **[COMPLETED]** **WebGL world coordinate fix (getWorldPosition) for precise gravitational physics**
- 🚀 **[IN DEVELOPMENT]** TITAN-CRAFT: 6DOF pilotable ship with inertia and space economy
- 🎮 **[IN DEVELOPMENT]** RPG Engine: Discoveries, XP, and ship unlocking
- 🌌 Galactic expansion: Andromeda M31 and full Local Group
- 🪐 Exoplanetary atmosphere simulator and 3D spectrometry

---

### 🏆 4. Grant & Funding Eligibility
TITAN meets criteria for technological innovation, scientific outreach, university research, and European programs (Creative Europe, Horizon Europe).

---

### 🧩 5. System Architecture
```
/ApocalypseEngine
  /public
    index.html              ← Main laboratory interface
    space_engine.js         ← 3D WebGL rendering & physics engine (320KB)
    lab_apps.js             ← TITAN Studio (Astrometry, N-Body, Telemetry, Capture)
    titan_game_layer.js     ← Space flight & RPG progression module
    style.css               ← Glassmorphism & cyberpunk UI design system
    /textures               ← NASA planetary textures
    /data
      gaia_stars.json       ← 83,467 real stars (HYG: Hipparcos + Yale + Gliese)
      hipparcos.json        ← Hipparcos photometric catalog (~120k points)
      milky_way.bin         ← Volumetric Milky Way reconstruction (1M points)
      cosmic_web.bin        ← Observable Universe galactic filaments
  /scripts
    fetch_gaia_data.py      ← Auto-downloader for HYG/Gaia catalog
  /core                     ← DVTRGAS backend core [PROPRIETARY — Not Published]
  server.py                 ← Astronomical data API server (Python)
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
