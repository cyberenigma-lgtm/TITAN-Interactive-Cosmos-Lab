---
title: How I Rendered 426,074 Real NASA & SDSS Objects in a 22.5 KB WebGL2 Engine (No Three.js)
published: false
description: Packing HYG, SDSS DR18, and NASA Exoplanet catalogs into a 16-byte zero-copy binary format for 4 GPU draw calls, live RA-wedge streaming, and GLSL ES 3.00 shaders.
tags: showdev, webdev, javascript, webassembly
cover_image: https://raw.githubusercontent.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab/main/docs/screenshots/04_titan_v2_red_cosmica_sdss200k.png
---

**Live demo (test it on your own GPU):** [https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/titan_v2.html?lang=en](https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/titan_v2.html?lang=en)  
**Source & full write-up:** [github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab](https://github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab)

![TITAN Core v2 — 200,000 real SDSS DR18 galaxies rendered in 1 draw call](https://raw.githubusercontent.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab/main/docs/screenshots/04_titan_v2_red_cosmica_sdss200k.png)

My previous cosmos viewer used `Three.js r128` (~600 KB minified) and choked past ~3,000 individual draw calls on modest hardware. For **TITAN Core v2**, I wanted to see how far a **22.5 KB (`23,054 B`) zero-dependency `WebGL2` (`GLSL ES 3.00`) engine** could go with **real astronomical catalogs**—no procedural filler, no JS libraries, no build step.

Here is the result running straight from static GitHub Pages:

| Layer | Official source | Packed binary | Real objects | Size | GPU Draw Calls |
| :--- | :--- | :--- | ---: | ---: | ---: |
| Nearby & bright stars | HYG v3 | `hyg_real.bin` | **119,614** | 1.83 MB | **1** |
| Galactic stars (`g-r` color) | SDSS DR18 | `sdss_stars_100k.bin` | **100,000** | 1.53 MB | **1** |
| Confirmed exoplanets | NASA Exoplanet Archive TAP | `exoplanets_real.bin` | **6,460** | 100.9 KB | **1** |
| Deep galaxies (`z ∈ [0.01, 0.8]`) | SDSS DR18 | `sdss_200k.bin` | **200,000** | 3.05 MB | **1** |
| **Total at startup** | — | — | **426,074** | **6.50 MB** | **4** |

Plus **60 live near-Earth asteroids** from the official NASA/JPL SBDB Close Approach API (`ssd-api.jpl.nasa.gov/cad.api`, no API key, no `429` DEMO_KEY limit) and **144 3D nebulae**.

---

## 1. The Core Trick: Role Inversion + `TitanPoint16` (16 bytes/object)

In a classic scene-graph engine, the CPU submits per-object draw commands and burns time traversing scene nodes. **Role Inversion** flips that: pack every star, exoplanet, and galaxy offline into a tiny 16-byte struct using C99 / UPL+, fetch the raw `ArrayBuffer`, and hand it straight to the GPU.

```c
// 16 bytes per real cosmic object — zero JSON parsing in the browser
typedef struct {
    float   x, y, z;      // 12 bytes: Cartesian coordinates (J2000 projection)
    uint8_t r, g, b;      //  3 bytes: physical spectral / redshift color
    uint8_t kind;         //  1 byte:  0=star, 1=exoplanet, 2=galaxy
} TitanPoint16;
```

On the WebGL2 side, uploading **200,000 galaxies (3.05 MB)** takes one `gl.bufferData` call with interleaved vertex attributes—zero `JSON.parse`, zero GC pressure:

```js
createInterleavedPointCloud16(arrayBuffer) {
  const gl = this.gl;
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, arrayBuffer, gl.STATIC_DRAW);

  // stride = 16 bytes: float3 vec3 @ 0, normalized u8 vec3 @ 12
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.UNSIGNED_BYTE, true, 16, 12);
  gl.bindVertexArray(null);
  return { vao, count: arrayBuffer.byteLength / 16 };
}
```

Four `gl.drawArrays(gl.POINTS, 0, count)` calls render **426,074 real objects**.

---

## 2. Live Progressive Streaming (Without Erasing Previous Layers)

The startup binaries are 6.50 MB, and you can also **stream additional slices directly from SDSS DR18 inside the running app**:

- **`📡 +20K ★`** queries `skyserver.sdss.org` for the next 25° right-ascension wedge of real stars colored by photometric `g-r` index.
- **`📡 +50K Gal`** pulls the next 25° wedge of real spectroscopic galaxies colored by redshift `z`.

Each batch is uploaded to its own GPU VBO and pushed onto `sdssLiveBatches[]`—so every click **accumulates** more of the sky without clearing previous layers.

---

## 3. Keeping Math & Physics Native (`.c` / `.upl` → `.wasm`)

To keep the physics kernel compact and protect proprietary core modules, orbital math lives outside JavaScript in `engine/titan_core_v2.upl` (transpiled to C99 and compiled to WebAssembly via GitHub Actions in `.github/workflows/build_wasm.yml`):

- Newton–Raphson Kepler solver
- Symplectic **Velocity Verlet** integrator (`1 yr Earth r_err = 1.810e-07 AU`)
- J2000 `(RA, Dec) → (x, y, z)` projection
- Impact energy (MT TNT), Melosh–Collins crater diameter, and **DART** kinetic deflection

---

## 4. Two Real Bugs I Hit (and What Fixed Them)

1. **Saturn & Uranus rings wobbling like spinning coins:**  
   Multiplying `Ry(spin) * Rx(tilt)` caused the ring normal vector to trace a cone around the Y-axis as the planet rotated. Switching to `modelTRSTilted()` (`Rx(tilt) * Ry(spin)`) keeps Saturn's `26.73°` and Uranus's `97.77°` planes rock-solid in inertial space while spinning in-plane.
2. **NASA `DEMO_KEY` returning `HTTP 429` (empty NEO tab):**  
   Shared IPs hit the hourly limit quickly. Falling back automatically to the official **NASA/JPL SBDB Close Approach API** (`cad.api`) keeps **60 real live asteroids** populated with zero API key.

---

## 5. Inside the Lab

![TITAN Core v2 — Earth, 219,614 stars, and 60 live NASA/JPL NEOs](https://raw.githubusercontent.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab/main/docs/screenshots/01_titan_v2_tierra_neo.png)

- **4 real solar telescope filters** (Unfiltered `5,778 K` true white sun, `H-α 656nm`, `SDO 171 Å` EUV, `SDO 304 Å` UV) with live shader switching and physical explanations.
- **Live 3D meteor showers & bolides** (Perseids, Geminids, Leonids, Quadrantids) using pre-allocated typed buffers and `gl.bufferSubData` (zero VRAM leaks) with camera tracking until ablation flare and spark burst.
- **LabOS:** Hertzsprung–Russell diagram plotted from real star data, live Velocity Verlet N-body sandbox, interactive black hole TDE sandbox coupled to the Milky Way's spin, and 3D Earth impact/DART simulator.

![TITAN Core v2 — Solar plasma shader with SDO AIA 171 Å filter](https://raw.githubusercontent.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab/main/docs/screenshots/02_titan_v2_sol_sdo171.png)

---

### Try It on Your GPU

- **Live Demo:** [https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/titan_v2.html?lang=en](https://cyberenigma-lgtm.github.io/TITAN-Interactive-Cosmos-Lab/public/titan_v2.html?lang=en)
- **Repository:** [https://github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab](https://github.com/cyberenigma-lgtm/TITAN-Interactive-Cosmos-Lab)

Curious what FPS and draw-call numbers you get on your hardware—drop your GPU/browser in the comments!

