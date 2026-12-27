# TITAN Core v2 — Informe de Benchmark Aislado (WebGL2)

**Entorno:** `public/bench_stream_gl2.html` (sandbox aislado; sin tocar `titan_gl2.js`, `titan_v2.html` ni `orbital_watch.html`)  
**Límite seguro aplicado:** máximo **`1,000,000` puntos (`15 MiB` VRAM)**; VRAM liberada al finalizar (`🧹 Liberar VRAM`).  
**Errores de consola JS/WebGL:** **`0`**.

---

## 1. Resultados reales medidos

| Modo | Puntos | Tamaño punto | Additive Blending | FPS GPU | Frame ms | Upload ms | Staging pico | JS Heap MiB |
| :--- | ---: | ---: | :---: | ---: | ---: | ---: | ---: | ---: |
| `[STREAM 4 MiB]` (auto-run, frío) | 426,074 | 1.8 px | ON | **60** | 16.7 | 505.7 | 4.00 MiB | 1.0 |
| `[CLÁSICO]` `arrayBuffer()` | 426,074 | 1.8 px | ON | **60** | 16.8 | **66.3** | **3.05 MiB** | 1.2 |
| `[STRESS]` 1M pts (15 MiB VRAM)* | 1,000,000 | 1.8 px | ON | **60** | 16.8 | 172.7 | 4.00 MiB | 5.6 |
| `[STRESS]` 1M pts (overdraw) | 1,000,000 | 6.0 px | ON | **60** | 16.8 | 172.7 | 4.00 MiB | 5.7 |
| `[STRESS]` 1M pts (overdraw) | 1,000,000 | 6.0 px | OFF | **60** | 17.8 | 172.7 | 4.00 MiB | 1.2 |
| Tras `🧹 Liberar VRAM` | 0 | 6.0 px | OFF | **60** | 16.9 | — | 4.00 MiB | 1.5 |

*\*El primer fotograma inmediato tras subir `1M` puntos marcó `58 FPS / 33.4 ms / 5.5 MiB JS Heap`, estabilizándose en `60 FPS / 16.8 ms` en el siguiente ciclo.*

---

## 2. Log exacto

```text
[VRAM] Buffers liberados.
[STREAM 4 MiB] 426.074 pts (6.50 MiB) en 505.7 ms | staging fijo=4.00 MiB
[VRAM] Buffers liberados.
[CLÁSICO] 426.074 pts (6.50 MiB) en 66.3 ms | pico=3.05 MiB
[VRAM] Buffers liberados.
[STRESS] 1M pts (15 MiB VRAM) en 172.7 ms | staging fijo=4.00 MiB
[VRAM] Buffers liberados.
```

---

## 3. Conclusiones técnicas honestas (y decisiones)

1. **NO sustituir `arrayBuffer()` para los archivos actuales (`< 8 MiB`):**
   - El mayor catálogo actual (`sdss_200k.bin`) pesa solo `3.05 MiB`. Por eso el modo clásico subió todo en **`66.3 ms`** con **`3.05 MiB` pico** (menos incluso que el buffer fijo de `4.00 MiB`).
   - *Nota honesta:* `[STREAM 4 MiB]` corrió primero en caché fría (`505.7 ms`), así que parte de la diferencia es carga de red/disco inicial, pero igualmente para archivos `< 8 MiB` no aporta ventaja.
2. **SÍ activar `Stream 4 MiB → gl.bufferSubData` por umbral (`Content-Length > 8 MiB`):**
   - En la prueba de **`1,000,000` puntos (`15 MiB` VRAM)**, la subida tardó **`172.7 ms`** manteniendo el staging en **`4.00 MiB`** fijos y el **JS Heap entre `1.2` y `5.7 MiB`** (cero pico `2×`). Es la pieza exacta para escalar a **Gaia DR3 / DESI / Euclid (`160–400 MiB`)**.
3. **El verdadero cuello de botella de FPS en `titan_v2.html` NO son las nubes de puntos:**
   - Tu GPU sostuvo **`1,000,000` de puntos a `6.0 px` con *additive blending* ON a `60 FPS` (`16.8 ms`)** en **`1` solo *draw call***.
   - Cuando la vista Tierra de `titan_v2.html` bajaba a `24–40 FPS`, era por los **`~200` *draw calls* adicionales** (líneas orbitales individuales de los 60 NEOs, anillos, planetas y efectos).
   - **Próxima optimización con mayor impacto real:** agrupar las órbitas NEO en `1–2` *draw calls* (`gl.LINES`) y activar `Stream 4 MiB` solo para archivos `> 8 MiB`.

