/* ============================================================================
 * TITAN Core v2 :: Lightweight ES/EN i18n helper (zero dependencies)
 * Priority: ?lang=en|es > localStorage('titan_lang') > navigator.language
 * ============================================================================ */

export function detectLang() {
  try {
    const qp = new URLSearchParams(location.search).get('lang');
    if (qp === 'en' || qp === 'es') return qp;
    const saved = localStorage.getItem('titan_lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch (_) {}
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
}

export const I18N_ES = {
  title: 'MOTOR PROPIO CERO DEPENDENCIAS (0 Three.js · 0 Astro)',
  sub: 'Física UPL+ (Verlet r_err = 1.81e-07 AU) · GLSL ES 3.00 · 119.6K HYG (.bin) · 6.4K Exoplanetas · NASA Live',
  pill: '● WebGL2 ACTIVO',
  dome: '🌍 Cúpula (A)',
  secEngine: 'Motor Nativo en Vivo',
  lblStars: 'Estrellas (1 Draw Call GPU)',
  lblNeos: 'NEOs NASA',
  lblNeb: 'Nebulosas',
  secSize: 'Tamaño del Motor (Real)',
  secCams: 'Cámaras',
  camEarth: '🌍 Tierra',
  camSolar: '☀️ Solar',
  camGaia: '🌌 Vía Láctea',
  camWeb: '🌐 Red Cósmica',
  camTop: '🔭 Eclíptica',
  secLayers: 'Capas',
  tgConst: 'Constel.',
  tgNeb: 'Nebulosas',
  tgOrbits: 'Órbitas',
  tgTags: 'Etiquetas',
  tgExo: '🪐 Exoplanetas (6,460)',
  tgSdss: '🌐 Galaxias SDSS (200K)',
  tgSdssStars: '✨ Estrellas SDSS (100K)',
  tgMeteors: '🌠 Lluvias',
  btnBolide: '🔥 Bólido',
  tgSym: '🔮 Simetría 360° (extrapolada)',
  btnFullMap: '🗺️ Cargar Mapa Cósmico Completo',
  btnAutoFill: '🚀 Auto-llenar (tope 20 FPS)',
  secShowers: 'Lluvias de Estrellas (Radiante J2000)',
  sh0: 'Perseidas', sh1: 'Gemínidas', sh2: 'Leónidas', sh3: 'Cuadrántidas',
  secSolar: 'Filtros Telescopio Solar',
  sf0: '⚪ Sin filtro', sf1: '🟠 H-α 656nm', sf2: '🟡 SDO 171 Å', sf3: '🔴 SDO 304 Å',
  searchPh: 'Buscar objeto en la pestaña...',
  secTel: 'Telemetría & DART',
  imgNasa: 'NASA Img', imgDss: 'DSS2 Óptico', img2m: '2MASS IR',
  detailInit: 'Haz clic en cualquier estrella, planeta, Luna, nebulosa, galaxia, agujero negro o asteroide NASA.',
  btnWarp: '🚀 Ir al objeto',
  dartNone: 'Sin impulso cinético aplicado.',
  labTitle: '🔬 LABOS — CIENCIA REAL (0 MOCKS)',
  labHr: 'Diagrama Hertzsprung–Russell (desde estrellas reales)',
  labNbody: 'Simulador Gravitatorio Velocity Verlet (N-cuerpos)',
  labBhCalc: 'Calculadora Relativista (Radio de Schwarzschild)',
  labMass: 'Masa (M☉):',
  labTde: '🕳️ Acreción / Disrupción de Marea (TDE)',
  labFeed: '☄️ +Materia',
  labImp: '💥 Defensa Planetaria: Impacto & DART',
  labSim: '▶ Simular',
  impIdle: 'Ajusta parámetros y pulsa «▶ Simular».',
  sunInfo: [
    'Sin filtro (Luz visible · ~5,778 K): Así es el Sol real desde el espacio: blanco puro. Solo se ve amarillo desde la Tierra porque la atmósfera dispersa la luz azul.',
    'Filtro H-α (656.28 nm · ~10,000 K): Aísla la emisión del hidrógeno ionizado en la cromosfera y oculta el deslumbramiento de la fotosfera para revelar filamentos y protuberancias.',
    'Filtro SDO AIA 171 Å (EUV · ~600,000 K): Ultravioleta extremo captado desde el espacio (SDO de la NASA) para observar bucles coronales de plasma atrapados en el campo magnético.',
    'Filtro SDO AIA 304 Å (UV · ~50,000 K): Muestra el helio ionizado en la región de transición y cromosfera alta; es la longitud usada para ver fulguraciones y erupciones solares.'
  ]
};

export const I18N_EN = {
  title: 'ZERO-DEPENDENCY CUSTOM ENGINE (0 Three.js · 0 Astro)',
  sub: 'UPL+ Physics (Verlet r_err = 1.81e-07 AU) · GLSL ES 3.00 · 119.6K HYG (.bin) · 6.4K Exoplanets · NASA Live',
  pill: '● WebGL2 ACTIVE',
  dome: '🌍 Dome (A)',
  secEngine: 'Live Native Engine',
  lblStars: 'Stars (1 GPU Draw Call)',
  lblNeos: 'NASA NEOs',
  lblNeb: 'Nebulae',
  secSize: 'Engine Size (Real)',
  secCams: 'Cameras',
  camEarth: '🌍 Earth',
  camSolar: '☀️ Solar',
  camGaia: '🌌 Milky Way',
  camWeb: '🌐 Cosmic Web',
  camTop: '🔭 Ecliptic',
  secLayers: 'Layers',
  tgConst: 'Constell.',
  tgNeb: 'Nebulae',
  tgOrbits: 'Orbits',
  tgTags: 'Labels',
  tgExo: '🪐 Exoplanets (6,460)',
  tgSdss: '🌐 SDSS Galaxies (200K)',
  tgSdssStars: '✨ SDSS Stars (100K)',
  tgMeteors: '🌠 Showers',
  btnBolide: '🔥 Bolide',
  tgSym: '🔮 360° Symmetry (extrapolated)',
  btnFullMap: '🗺️ Load Full Cosmic Map',
  btnAutoFill: '🚀 Auto-fill (20 FPS limit)',
  secShowers: 'Meteor Showers (J2000 Radiant)',
  sh0: 'Perseids', sh1: 'Geminids', sh2: 'Leonids', sh3: 'Quadrantids',
  secSolar: 'Solar Telescope Filters',
  sf0: '⚪ Unfiltered', sf1: '🟠 H-α 656nm', sf2: '🟡 SDO 171 Å', sf3: '🔴 SDO 304 Å',
  searchPh: 'Search object in current tab...',
  secTel: 'Telemetry & DART',
  imgNasa: 'NASA Img', imgDss: 'DSS2 Optical', img2m: '2MASS IR',
  detailInit: 'Click any star, planet, Moon, nebula, galaxy, black hole, or NASA asteroid.',
  btnWarp: '🚀 Go to object',
  dartNone: 'No kinetic impulse applied.',
  labTitle: '🔬 LABOS — REAL SCIENCE (0 MOCKS)',
  labHr: 'Hertzsprung–Russell Diagram (from real star catalog)',
  labNbody: 'Velocity Verlet Gravitational Simulator (N-body)',
  labBhCalc: 'Relativistic Calculator (Schwarzschild Radius)',
  labMass: 'Mass (M☉):',
  labTde: '🕳️ Accretion / Tidal Disruption (TDE)',
  labFeed: '☄️ +Matter',
  labImp: '💥 Planetary Defense: Impact & DART',
  labSim: '▶ Simulate',
  impIdle: 'Adjust parameters and click "▶ Simulate".',
  sunInfo: [
    'Unfiltered (Visible light · ~5,778 K): The real Sun as seen from space is pure white. It only looks yellow from Earth because our atmosphere scatters blue light.',
    'H-α Filter (656.28 nm · ~10,000 K): Isolates ionized hydrogen emission in the chromosphere and blocks photospheric glare to reveal filaments and prominences.',
    'SDO AIA 171 Å (EUV · ~600,000 K): Extreme ultraviolet captured from space (NASA SDO) to observe coronal plasma loops trapped along magnetic field lines.',
    'SDO AIA 304 Å (UV · ~50,000 K): Shows ionized helium in the transition region and upper chromosphere — used to track solar flares and eruptions.'
  ]
};

export function applyTitanLang(lang) {
  const t = lang === 'es' ? I18N_ES : I18N_EN;
  const set = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
  document.documentElement.lang = lang;
  set('.title', t.title);
  set('.sub', t.sub);
  set('#pillStatus', t.pill);
  set('#btnStreet', t.dome);
  set('#btnLang', lang === 'es' ? '🌐 EN' : '🌐 ES');

  const secs = document.querySelectorAll('.left .sec');
  if (secs[0]) secs[0].textContent = t.secEngine;
  if (secs[1]) secs[1].textContent = t.secSize;
  if (secs[2]) secs[2].textContent = t.secCams;
  if (secs[3]) secs[3].textContent = t.secLayers;
  if (secs[4]) secs[4].textContent = t.secShowers;
  if (secs[5]) secs[5].textContent = t.secSolar;

  const lbls = document.querySelectorAll('.left .lbl');
  if (lbls[0]) lbls[0].textContent = t.lblStars;
  if (lbls[3]) lbls[3].textContent = t.lblNeos;
  if (lbls[4]) lbls[4].textContent = t.lblNeb;

  set('[data-cam="earth"]', t.camEarth);
  set('[data-cam="solar"]', t.camSolar);
  set('[data-cam="gaia"]', t.camGaia);
  set('[data-cam="web"]', t.camWeb);
  set('[data-cam="top"]', t.camTop);

  set('#tgConst', t.tgConst);
  set('#tgNeb', t.tgNeb);
  set('#tgOrbits', t.tgOrbits);
  set('#tgTags', t.tgTags);
  set('#tgExo', t.tgExo);
  set('#tgSdss', t.tgSdss);
  set('#tgSdssStars', t.tgSdssStars);
  set('#tgMeteors', t.tgMeteors);
  set('#btnBolide', t.btnBolide);
  set('#tgSym', t.tgSym);
  set('#btnFullMap', t.btnFullMap);
  set('#btnAutoFill', t.btnAutoFill);

  set('[data-shower="0"]', t.sh0);
  set('[data-shower="1"]', t.sh1);
  set('[data-shower="2"]', t.sh2);
  set('[data-shower="3"]', t.sh3);

  set('[data-sunf="0"]', t.sf0);
  set('[data-sunf="1"]', t.sf1);
  set('[data-sunf="2"]', t.sf2);
  set('[data-sunf="3"]', t.sf3);

  const sb = document.getElementById('searchBox');
  if (sb) sb.placeholder = t.searchPh;
  set('.right .sec span', t.secTel);
  set('#imgSrcNasa', t.imgNasa);
  set('#imgSrcDss', t.imgDss);
  set('#imgSrc2m', t.img2m);
  set('#btnWarp', t.btnWarp);
  set('#dartOut', t.dartNone);
  set('#btnBhFeed', t.labFeed);
  set('#btnImpLaunch', t.labSim);

  const db = document.getElementById('detailBox');
  if (db && (db.textContent === I18N_ES.detailInit || db.textContent === I18N_EN.detailInit)) {
    db.textContent = t.detailInit;
  }
  const labSec = document.querySelector('#labosModal .sec span');
  if (labSec) labSec.textContent = t.labTitle;
  return t;
}

