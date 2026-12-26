# Catálogos Cosmológicos Reales — TITAN Core v2

> Guía de referencia de datos abiertos para alimentar `public/titan_v2.html` y `engine/titan_bin_packer.upl` (formato binario compacto `16 B` por objeto: `float32 x, y, z` + `uint8 r, g, b, type`).

| Catálogo / Misión | Contenido real | Escala | Portal oficial |
| :--- | :--- | :--- | :--- |
| **Euclid DR1-Foundation (ESA)** | >900 M galaxias, 60 M cuásares, 15,000 lentes gravitacionales, 160 M espectros | Hasta ~10,000 Mly (red cósmica y materia oscura) | https://euclid.caltech.edu/page/euclid-dr1 · https://euclid.dataspace.esa.int |
| **DESI (DR1 / Year-5)** | >47 M galaxias y cuásares + 20 M estrellas 3D con *redshift* espectroscópico | Hasta ~11,000 Mly | https://www.legacysurvey.org/ |
| **Gaia DR3 (ESA)** | >1,800 M estrellas con `(RA, Dec)`, paralaje (`mas`) y movimiento propio | Vía Láctea completa *(83,467 ya cargadas en TITAN v2)* | https://gea.esac.esa.int/archive/ |
| **Cosmicflows-4** | 56,000+ galaxias con distancias peculiares reales (Laniakea, Gran Atractor) | Universo local (~8,000 Mly) | https://edd.ifa.hawaii.edu/ |
| **COSMOS2025 (JWST)** | ~800,000 galaxias y estrellas tempranas en FITS | Hasta ~13,500 Mly | https://cosmos.astro.caltech.edu/ |

## Flujo de empaquetado compacto (`16 B / objeto`)
1. Descarga un CSV filtrado vía **TAP / ADQL** (`ra, dec, dist_or_z, mag`).
2. Convierte con `engine/titan_bin_packer.upl` → `public/data/*.bin` (`2,000,000` galaxias = **`32 MB`** en VRAM).
3. `titan_gl2.js` carga el `ArrayBuffer` directamente al VBO y lo dibuja en **1 único draw call GPU**.

