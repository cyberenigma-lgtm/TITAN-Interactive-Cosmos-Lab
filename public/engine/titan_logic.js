/* ============================================================================
 * TITAN Core v2 :: Lógica Soberana (Console TITAN$, Eras Cósmicas,
 * DVTRGAS-30 Grid 15x15x15, y Fetcher oficial NASA Images API).
 * 0 librerías externas · 0 Three.js.
 * ============================================================================ */

export const COSMIC_ERAS = [
  { id: 'bigbang',    label: 'Big Bang',           year: -13800000000, desc: 'Inflación cósmica y plasma primordial (z > 1000).' },
  { id: 'firststars', label: 'Primeras Estrellas', year: -13600000000, desc: 'Población III, reionización y primeras galaxias (JADES-GS-z14-0).' },
  { id: 'milkyway',   label: 'Vía Láctea',         year: -12000000000, desc: 'Formación del disco galáctico y Sagitario A*.' },
  { id: 'solar',      label: 'Sistema Solar',      year: -4600000000,  desc: 'Colapso de la nebulosa solar y acreción planetaria.' },
  { id: 'dinos',      label: 'Dinosaurios',        year: -66000000,    desc: 'Impacto de Chicxulub (~10 km, ~100 millones MT TNT).' },
  { id: 'sapiens',    label: 'Homo Sapiens',       year: -300000,      desc: 'Aparición humana y cielo estelar prácticamente actual.' },
  { id: 'present',    label: 'Presente',           year: 2026,         desc: 'Época actual · telemetría NASA NeoWs en directo.' },
  { id: 'future',     label: 'Año 7000',           year: 7000,         desc: 'Precesión axial terrestre y desplazamiento estelar propio.' }
];

/* DVTRGAS-30 Cellular Universe Grid (15x15x15 = 3375 cells, from titan_engine.upl) */
export class DVTRGAS30Grid {
  constructor(size = 15) {
    this.size = size;
    this.total = size * size * size;
    this.mass = new Float32Array(this.total);
    this.stepCount = 0;
    this.reset();
  }
  reset() {
    this.stepCount = 0;
    for (let i = 0; i < this.total; i++) {
      // Deterministic cosmic web seed
      const x = i % this.size;
      const y = Math.floor(i / this.size) % this.size;
      const z = Math.floor(i / (this.size * this.size));
      const d = Math.hypot(x - 7, y - 7, z - 7) / 10.5;
      this.mass[i] = Math.max(0.05, Math.min(1.0, 0.92 - d * 0.72 + Math.sin(i * 1.7) * 0.08));
    }
  }
  step() {
    let collapsed = 0, regen = 0, active = 0;
    const s = this.size, s2 = s * s;
    for (let z = 1; z < s - 1; z++) {
      for (let y = 1; y < s - 1; y++) {
        for (let x = 1; x < s - 1; x++) {
          const idx = x + y * s + z * s2;
          const avg = (this.mass[idx-1] + this.mass[idx+1] + this.mass[idx-s] + this.mass[idx+s] + this.mass[idx-s2] + this.mass[idx+s2]) / 6;
          this.mass[idx] = Math.max(0, Math.min(1, this.mass[idx] + (avg - this.mass[idx]) * 0.05));
        }
      }
    }
    for (let i = 0; i < this.total; i++) {
      const m = this.mass[i];
      if (m < 0.20) collapsed++;
      else if (m > 0.80) regen++;
      else active++;
    }
    this.stepCount++;
    return { step: this.stepCount, total: this.total, active, collapsed, regen };
  }
}

/* Official NASA Image & Video Library API (no key required) */
const nasaImgCache = new Map();
export async function fetchNasaImage(query) {
  if (!query) return null;
  if (nasaImgCache.has(query)) return nasaImgCache.get(query);
  try {
    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page_size=1`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const item = data?.collection?.items?.[0];
    const thumb = item?.links?.[0]?.href || null;
    const title = item?.data?.[0]?.title || query;
    const result = thumb ? { url: thumb, title } : null;
    nasaImgCache.set(query, result);
    return result;
  } catch {
    return null;
  }
}

/* Real CDS Strasbourg HiPS2FITS multi-survey sky imagery (DSS2 optical / 2MASS infrared) */
export function getHiPSUrl(raDeg, decDeg, fovDeg = 0.6, survey = 'CDS/P/DSS2/color') {
  const params = new URLSearchParams({
    hips: survey,
    width: '480',
    height: '260',
    fov: String(fovDeg),
    projection: 'TAN',
    coordsys: 'icrs',
    ra: String(raDeg),
    dec: String(decDeg),
    format: 'jpg'
  });
  return `https://alasky.cds.unistra.fr/hips-image-services/hips2fits?${params.toString()}`;
}

/* Real trigonometric parallax triangulation (Gaia DR3 astrometry formula) */
export function parallaxToDistance(parallaxMas) {
  if (!parallaxMas || parallaxMas <= 0) return null;
  const pc = 1000 / parallaxMas;
  return { parsecs: pc, lightYears: pc * 3.26156, au: pc * 206264.8 };
}

