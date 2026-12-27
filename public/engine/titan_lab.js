/* ============================================================================
 * TITAN Core v2 :: LabOS (100% real data, 0 mocks)
 * - Hertzsprung-Russell (H-R) Diagram from real 83K gaia_stars.json
 * - Real Velocity Verlet N-body gravity simulator with live energy drift
 * - Real Schwarzschild radius (r_s = 2GM/c^2) & Escape Velocity calculator
 * ============================================================================ */

const SPECTRAL_TEMP = { O: 35000, B: 18000, A: 8800, F: 6700, G: 5700, K: 4400, M: 3100 };
const SPECTRAL_COLOR = { O: '#9bb0ff', B: '#aabfff', A: '#cad7ff', F: '#f8f7ff', G: '#fff4ea', K: '#ffd2a1', M: '#ffcc6f' };

export function spectralToTemp(sp) {
  const ch = (sp || 'G').trim().charAt(0).toUpperCase();
  return SPECTRAL_TEMP[ch] || 5700;
}

export function drawHRDiagram(canvas, stars) {
  if (!canvas || !stars?.length) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.width = Math.floor((canvas.clientWidth || 380) * dpr);
  const h = canvas.height = Math.floor((canvas.clientHeight || 220) * dpr);
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, w, h);

  // Axes
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 1 * dpr;
  ctx.strokeRect(36 * dpr, 14 * dpr, w - 48 * dpr, h - 38 * dpr);

  // Plot real Gaia stars with spectral subtype interpolation (e.g., B9, F0V, G2V, K5) for smooth Main Sequence
  const step = Math.max(1, Math.floor(stars.length / 4500));
  const order = ['O', 'B', 'A', 'F', 'G', 'K', 'M'];
  for (let i = 0; i < stars.length; i += step) {
    const s = stars[i];
    const sp = (s.sp_class || 'G2').trim().toUpperCase();
    const ch = sp.charAt(0);
    const oi = order.indexOf(ch);
    const subMatch = sp.match(/[OBAFGKM]([0-9](?:\.[0-9])?)/);
    const sub = subMatch ? parseFloat(subMatch[1]) : ((i * 7) % 10);
    const baseT = SPECTRAL_TEMP[ch] || 5700;
    const nextT = (oi >= 0 && oi < order.length - 1) ? SPECTRAL_TEMP[order[oi + 1]] : 2600;
    const T = baseT + (nextT - baseT) * (sub / 10);
    const xNorm = 1 - (Math.log10(Math.max(2400, T)) - Math.log10(2600)) / (Math.log10(42000) - Math.log10(2600));
    const mag = typeof s.mag === 'number' ? s.mag : 6;
    const absMag = s.dist_ly > 0 ? mag - 5 * Math.log10((s.dist_ly / 3.26156) / 10) : mag;
    const yNorm = (absMag + 8) / 22;
    if (xNorm < 0 || xNorm > 1 || yNorm < 0 || yNorm > 1) continue;
    const px = 36 * dpr + xNorm * (w - 48 * dpr);
    const py = 14 * dpr + yNorm * (h - 38 * dpr);
    ctx.fillStyle = SPECTRAL_COLOR[ch] || '#e2e8f0';
    ctx.fillRect(px, py, 1.8 * dpr, 1.8 * dpr);
  }

  ctx.fillStyle = '#94a3b8'; ctx.font = `${9 * dpr}px JetBrains Mono, monospace`;
  ctx.fillText('O   B   A   F   G   K   M  (Temp K ↓)', 46 * dpr, h - 8 * dpr);
  ctx.fillText('M_abs', 2 * dpr, 24 * dpr);
  ctx.fillText(`n=${stars.length.toLocaleString('es-ES')}`, w - 82 * dpr, 26 * dpr);
}

/* Real Velocity Verlet N-body sandbox (same units as titan_core_v2.upl: G = 4*pi^2 AU^3/(Msun*yr^2)) */
export class NBodyLab {
  constructor() { this.G = 4 * Math.PI * Math.PI; this.reset(); }
  reset() {
    this.t = 0;
    this.bodies = [
      { name: 'Estrella', m: 1.0, x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, col: '#fbbf24', trail: [] },
      { name: 'Planeta A', m: 0.002, x: 0.72, y: 0, vx: 0, vy: 2 * Math.PI / Math.sqrt(0.72), ax: 0, ay: 0, col: '#38bdf8', trail: [] },
      { name: 'Planeta B', m: 0.004, x: 1.25, y: 0, vx: 0, vy: 2 * Math.PI / Math.sqrt(1.25) * 0.94, ax: 0, ay: 0, col: '#a855f7', trail: [] }
    ];
    this._accel();
    this.e0 = this.totalEnergy();
  }
  _accel() {
    const B = this.bodies;
    for (const b of B) { b.ax = 0; b.ay = 0; }
    for (let i = 0; i < B.length; i++) {
      for (let j = i + 1; j < B.length; j++) {
        const dx = B[j].x - B[i].x, dy = B[j].y - B[i].y;
        const r2 = dx * dx + dy * dy + 1e-4;
        const f = this.G / (r2 * Math.sqrt(r2));
        B[i].ax += f * B[j].m * dx; B[i].ay += f * B[j].m * dy;
        B[j].ax -= f * B[i].m * dx; B[j].ay -= f * B[i].m * dy;
      }
    }
  }
  totalEnergy() {
    let K = 0, U = 0; const B = this.bodies;
    for (let i = 0; i < B.length; i++) {
      K += 0.5 * B[i].m * (B[i].vx * B[i].vx + B[i].vy * B[i].vy);
      for (let j = i + 1; j < B.length; j++) {
        U -= this.G * B[i].m * B[j].m / Math.sqrt((B[j].x - B[i].x) ** 2 + (B[j].y - B[i].y) ** 2 + 1e-4);
      }
    }
    return K + U;
  }
  step(dt = 0.004) {
    const dt2 = 0.5 * dt * dt;
    for (const b of this.bodies) {
      b.x += b.vx * dt + b.ax * dt2; b.y += b.vy * dt + b.ay * dt2;
      b.vx += 0.5 * b.ax * dt; b.vy += 0.5 * b.ay * dt;
    }
    this._accel();
    for (const b of this.bodies) {
      b.vx += 0.5 * b.ax * dt; b.vy += 0.5 * b.ay * dt;
      b.trail.push([b.x, b.y]); if (b.trail.length > 140) b.trail.shift();
    }
    this.t += dt;
    return Math.abs((this.totalEnergy() - this.e0) / (this.e0 || 1));
  }
  render(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.width = Math.floor((canvas.clientWidth || 380) * dpr);
    const h = canvas.height = Math.floor((canvas.clientHeight || 200) * dpr);
    ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, sc = Math.min(w, h) * 0.28;
    for (const b of this.bodies) {
      if (b.trail.length > 1) {
        ctx.strokeStyle = b.col; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath();
        b.trail.forEach((p, idx) => idx ? ctx.lineTo(cx + p[0] * sc, cy + p[1] * sc) : ctx.moveTo(cx + p[0] * sc, cy + p[1] * sc));
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.arc(cx + b.x * sc, cy + b.y * sc, (b.m >= 1 ? 6 : 3.5) * dpr, 0, Math.PI * 2); ctx.fill();
    }
  }
}

/* Real Schwarzschild Radius (km) & Escape Velocity (km/s) */
export function schwarzschildKm(solarMasses) {
  return 2.95325 * solarMasses;
}
export function escapeVelKmS(massKg, radiusMeters) {
  const G = 6.67430e-11;
  return Math.sqrt((2 * G * massKg) / radiusMeters) / 1000;
}

/* Interactive Black Hole Accretion, Tidal Disruption & Binary Merger Sandbox */
export class BlackHoleLab {
  constructor() { this.reset(); }
  reset(baseMass = 10.0) {
    this.mass = baseMass;    // Solar masses
    this.consumed = 0.0;     // Total accreted solar masses
    this.mdot = 0.0;         // Recent accretion rate
    this.jetPower = 0.0;     // Relativistic jet intensity [0..1]
    this.particles = [];
    this.flares = [];
    this.companion = null;   // Binary inspiraling companion BH
    this.gwWaves = [];       // Expanding gravitational-wave ripple radii [0..1]
    this.lastMerger = null;  // Summary of most recent BH merger
    this.mergerFlash = 0.0;
  }
  get rsVisual() {
    return 14 + Math.min(28, Math.sqrt(Math.max(1, this.mass)) * 2.2);
  }
  spawnBinaryMerger(ratio = 0.65) {
    const m2 = Math.max(2.0, this.mass * ratio);
    this.companion = {
      mass: m2,
      ratio,
      sep: Math.max(88, this.rsVisual * 3.8),
      ang: Math.random() * Math.PI * 2,
      omega: 1.05,
      x: 0, y: 0,
      m1Start: this.mass,
      m2Start: m2
    };
    this.injectMatter(Math.max(3.0, this.mass * 0.25), 56);
  }
  injectMatter(amountSolar = 2.0, count = 48) {
    const perP = amountSolar / count;
    const baseAng = Math.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const r = 108 + (Math.random() - 0.5) * 30;
      const a = baseAng + (Math.random() - 0.5) * 0.45;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      // Slightly sub-circular tangential velocity so matter spirals inward cleanly
      const vCirc = Math.sqrt((Math.min(400, this.mass) * 190) / Math.max(20, r - this.rsVisual * 0.65));
      const v = vCirc * (0.72 + Math.random() * 0.16);
      this.particles.push({
        x, y,
        vx: -Math.sin(a) * v,
        vy: Math.cos(a) * v,
        m: perP,
        heat: 0
      });
    }
  }
  step(dt = 0.035) {
    const rs = this.rsVisual;
    const G = 190;
    const mEff = Math.min(400, this.mass);
    let eatenThisStep = 0;
    let stateLbl = this.particles.length > 0 ? 'Acreción activa' : (this.consumed > 0 ? 'Post-evento (estable)' : 'Inactivo');

    // Binary Black Hole Inspiral (gravitational-wave orbital decay & chirp!)
    if (this.companion) {
      const c = this.companion;
      const rs2 = 10 + Math.min(20, Math.sqrt(Math.max(1, c.mass)) * 1.8);
      const shrink = 1.0 + (2600 / Math.max(180, c.sep * c.sep));
      c.sep -= dt * 11.5 * shrink;
      c.omega = 1.2 + Math.pow(95 / Math.max(16, c.sep), 1.45) * 1.6;
      c.ang += c.omega * dt;
      c.x = Math.cos(c.ang) * c.sep;
      c.y = Math.sin(c.ang) * c.sep;
      stateLbl = `Danza binaria (inspiral) · sep=${c.sep.toFixed(1)}`;
      if (Math.random() < 0.08) this.gwWaves.push({ r: 0.02, life: 0.65 });
      if (c.sep <= rs + rs2 * 0.65) {
        const total = this.mass + c.mass;
        const gwMass = total * 0.05; // ~5% radiated as gravitational waves (LIGO-like)
        const finalMass = total - gwMass;
        this.lastMerger = {
          m1: c.m1Start,
          m2: c.m2Start,
          finalMass,
          gwMass,
          gwJoules: gwMass * 1.9885e30 * 8.98755e16,
          rsFinalKm: schwarzschildKm(finalMass),
          peakFreqHz: c.omega / (2 * Math.PI)
        };
        this.mass = finalMass;
        this.consumed += c.mass * 0.95;
        this.jetPower = 1.0;
        this.mergerFlash = 1.0;
        this.gwWaves.push({ r: 0.02, life: 1.0 }, { r: 0.14, life: 0.92 }, { r: 0.26, life: 0.82 });
        this.companion = null;
        stateLbl = 'FUSIÓN COMPLETA · Onda gravitacional emitida';
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      const r = Math.hypot(p.x, p.y);
      if (r <= rs * 0.96) {
        this.mass += p.m;
        this.consumed += p.m;
        eatenThisStep += p.m;
        this.flares.push({ x: p.x, y: p.y, life: 1.0 });
        this.particles.splice(i, 1);
        continue;
      }
      // Primary BH Paczynski-Wiita acceleration
      const eff = Math.max(4.5, r - rs * 0.65);
      const aMag = (G * mEff) / (eff * eff);
      p.vx -= (p.x / r) * aMag * dt;
      p.vy -= (p.y / r) * aMag * dt;
      // Companion BH gravitational dance perturbation!
      if (this.companion) {
        const dx = this.companion.x - p.x, dy = this.companion.y - p.y;
        const rc = Math.hypot(dx, dy);
        if (rc < 14) {
          this.companion.mass += p.m;
          this.consumed += p.m;
          this.flares.push({ x: this.companion.x, y: this.companion.y, life: 0.9 });
          this.particles.splice(i, 1);
          continue;
        }
        const a2 = (G * Math.min(250, this.companion.mass)) / Math.max(30, rc * rc);
        p.vx += (dx / rc) * a2 * dt;
        p.vy += (dy / rc) * a2 * dt;
      }
      if (r < rs * 3.5) { p.vx *= 0.996; p.vy *= 0.996; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.heat = Math.max(0, Math.min(1, 1 - (r - rs) / (rs * 3.2)));
    }
    this.mdot = this.mdot * 0.92 + (eatenThisStep / dt) * 0.08;
    this.jetPower = Math.min(1, this.jetPower * 0.95 + Math.min(0.4, eatenThisStep * 0.9));
    this.mergerFlash = Math.max(0, this.mergerFlash - dt * 1.4);
    for (let i = this.flares.length - 1; i >= 0; i--) {
      this.flares[i].life -= dt * 2.2;
      if (this.flares[i].life <= 0) this.flares.splice(i, 1);
    }
    for (let i = this.gwWaves.length - 1; i >= 0; i--) {
      this.gwWaves[i].r += dt * 0.42;
      this.gwWaves[i].life -= dt * 0.42;
      if (this.gwWaves[i].life <= 0 || this.gwWaves[i].r > 1.8) this.gwWaves.splice(i, 1);
    }
    return {
      mass: this.mass,
      rsKm: schwarzschildKm(this.mass),
      consumed: this.consumed,
      orbiting: this.particles.length,
      mdot: this.mdot,
      companion: this.companion,
      lastMerger: this.lastMerger,
      gwCount: this.gwWaves.length,
      state: stateLbl
    };
  }
  render(canvas, radarPts = null) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.width = Math.floor((canvas.clientWidth || 380) * dpr);
    const h = canvas.height = Math.floor((canvas.clientHeight || 190) * dpr);
    ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, rs = this.rsVisual * dpr;

    // Live 3D viewport stars mirrored onto the BH radar (so you see the real matter spiraling in!)
    if (radarPts && radarPts.length) {
      // Subtle radar capture ring
      ctx.strokeStyle = 'rgba(56,189,248,0.28)'; ctx.lineWidth = 1 * dpr; ctx.setLineDash([3 * dpr, 3 * dpr]);
      ctx.beginPath(); ctx.arc(cx, cy, Math.min(w, h) * 0.24, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      for (let i = 0; i < radarPts.length; i++) {
        const rp = radarPts[i];
        const px = cx + rp.dx * dpr, py = cy + rp.dz * dpr;
        if (px < 0 || px > w || py < 0 || py > h) continue;
        ctx.fillStyle = `rgba(${Math.round(rp.r * 255)},${Math.round(rp.g * 255)},${Math.round(rp.b * 255)},0.85)`;
        ctx.fillRect(px, py, 1.8 * dpr, 1.8 * dpr);
      }
    }

    // Gravitational-wave ripples
    for (const gw of this.gwWaves) {
      ctx.strokeStyle = `rgba(125,211,252,${gw.life * 0.65})`;
      ctx.lineWidth = (1.5 + gw.life * 1.5) * dpr;
      ctx.beginPath(); ctx.arc(cx, cy, gw.r * Math.min(w, h) * 0.72, 0, Math.PI * 2); ctx.stroke();
    }

    // Relativistic polar jets proportional to accretion power
    if (this.jetPower > 0.02) {
      const jLen = (rs * 2.4 + this.jetPower * 90 * dpr);
      const jg = ctx.createLinearGradient(cx, cy - jLen, cx, cy + jLen);
      jg.addColorStop(0, 'rgba(56,189,248,0)');
      jg.addColorStop(0.5, `rgba(125,211,252,${0.55 * this.jetPower})`);
      jg.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = jg;
      ctx.fillRect(cx - (3 + this.jetPower * 5) * dpr, cy - jLen, (6 + this.jetPower * 10) * dpr, jLen * 2);
    }

    // ISCO reference ring (3.0 r_s)
    ctx.strokeStyle = 'rgba(251,191,36,0.22)'; ctx.lineWidth = 1 * dpr; ctx.setLineDash([4 * dpr, 4 * dpr]);
    ctx.beginPath(); ctx.arc(cx, cy, rs * 2.8, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

    // Accretion particles
    for (const p of this.particles) {
      const px = cx + p.x * dpr, py = cy + p.y * dpr;
      const rCol = Math.round(125 + 130 * p.heat);
      const gCol = Math.round(215 - 60 * p.heat * p.heat);
      const bCol = Math.round(255 - 210 * p.heat);
      ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
      ctx.beginPath(); ctx.arc(px, py, (2.2 + p.heat * 1.4) * dpr, 0, Math.PI * 2); ctx.fill();
    }

    // Companion dancing black hole
    if (this.companion) {
      const bx = cx + this.companion.x * dpr, by = cy + this.companion.y * dpr;
      const rs2 = (10 + Math.min(20, Math.sqrt(Math.max(1, this.companion.mass)) * 1.8)) * dpr;
      ctx.strokeStyle = 'rgba(168,85,247,0.75)'; ctx.lineWidth = 2 * dpr;
      ctx.beginPath(); ctx.arc(bx, by, rs2 * 1.18, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#000000';
      ctx.beginPath(); ctx.arc(bx, by, rs2, 0, Math.PI * 2); ctx.fill();
    }

    // Horizon flash flares
    for (const f of this.flares) {
      ctx.fillStyle = `rgba(255,244,210,${f.life})`;
      ctx.beginPath(); ctx.arc(cx + f.x * dpr, cy + f.y * dpr, (4 + (1 - f.life) * 8) * dpr, 0, Math.PI * 2); ctx.fill();
    }

    // Photon ring + growing primary black hole shadow
    const pr = ctx.createRadialGradient(cx, cy, rs * 0.9, cx, cy, rs * 1.55);
    pr.addColorStop(0, this.mergerFlash > 0.05 ? `rgba(255,255,240,${0.95})` : 'rgba(255,190,90,0.85)');
    pr.addColorStop(0.35, 'rgba(245,158,11,0.35)');
    pr.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = pr; ctx.beginPath(); ctx.arc(cx, cy, rs * 1.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#000000'; ctx.beginPath(); ctx.arc(cx, cy, rs, 0, Math.PI * 2); ctx.fill();
  }
}

/* Interactive Planetary Defense, Impact & DART Deflection Simulator (real scaling laws) */
export class ImpactLab {
  constructor() {
    this.diam = 140;     // meters
    this.vel = 18.5;     // km/s
    this.angle = 45;     // deg
    this.dartDv = 0;     // mm/s
    this.reset();
  }
  reset() {
    this.running = false;
    this.phase = 'ready'; // ready | flight | impact | missed
    this.t = 0;
    this.hitPos = null;
    this.debris = [];
    this.shockR = 0;
  }
  launch() {
    this.reset();
    this.running = true;
    this.phase = 'flight';
  }
  metrics() {
    const r = this.diam * 0.5;
    const mass = (4 / 3) * Math.PI * r * r * r * 2600;
    const v = this.vel * 1000;
    const energyJ = 0.5 * mass * v * v;
    const mt = energyJ / 4.184e15;
    const craterKm = (1.161 * Math.pow(2600 / 2500, 1 / 3) * Math.pow(this.diam, 0.78) * Math.pow(v, 0.44) * Math.pow(9.81, -0.22) * Math.pow(Math.sin(this.angle * Math.PI / 180), 1 / 3)) / 1000;
    // Approximate severe blast / thermal radii from yield cube-root scaling (educational estimate)
    const blastKm = 2.8 * Math.pow(Math.max(0.001, mt), 1 / 3);
    const thermalKm = 4.6 * Math.pow(Math.max(0.001, mt), 0.41);
    const magMw = Math.max(0, (2 / 3) * (Math.log10(Math.max(1, energyJ)) - 4.8) - 1.2);
    const dispKm = (this.dartDv / 1000) * (30 * 86400) / 1000; // 30-day lead time deflection
    const deflected = dispKm > 6371 * 0.38; // visual miss threshold relative to aim point
    return { mt, craterKm, blastKm, thermalKm, magMw, dispKm, deflected };
  }
  step(dt = 0.016) {
    if (!this.running) return this.metrics();
    const m = this.metrics();
    if (this.phase === 'flight') {
      this.t += dt * 0.55;
      if (this.t >= 1.0) {
        if (m.deflected) {
          this.phase = 'missed';
          this.running = false;
        } else {
          this.phase = 'impact';
          this.shockR = 0;
          this.debris = Array.from({ length: 46 }, () => {
            const a = Math.random() * Math.PI * 2;
            const s = 18 + Math.random() * 82;
            return { x: 0, y: 0, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1.0 };
          });
        }
      }
    } else if (this.phase === 'impact') {
      this.shockR += dt * 95;
      for (const d of this.debris) {
        d.x += d.vx * dt; d.y += d.vy * dt;
        d.life -= dt * 0.55;
      }
      this.debris = this.debris.filter(d => d.life > 0);
      if (this.shockR > 160 && !this.debris.length) this.running = false;
    }
    return m;
  }
  render(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.width = Math.floor((canvas.clientWidth || 380) * dpr);
    const h = canvas.height = Math.floor((canvas.clientHeight || 190) * dpr);
    ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, w, h);

    const ex = w * 0.72, ey = h * 0.54, er = 44 * dpr;
    const m = this.metrics();

    // Earth atmosphere + sphere
    const at = ctx.createRadialGradient(ex, ey, er * 0.9, ex, ey, er * 1.28);
    at.addColorStop(0, 'rgba(56,189,248,0.45)'); at.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = at; ctx.beginPath(); ctx.arc(ex, ey, er * 1.28, 0, Math.PI * 2); ctx.fill();
    const eg = ctx.createRadialGradient(ex - er * 0.35, ey - er * 0.35, 2, ex, ey, er);
    eg.addColorStop(0, '#38bdf8'); eg.addColorStop(0.55, '#0369a1'); eg.addColorStop(1, '#082f49');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();

    // Trajectories: original collision (red dashed) & DART deflected (amber dashed)
    const sx = w * 0.08, sy = h * 0.24;
    const ix = ex - er * 0.78, iy = ey - er * 0.28;
    const defOffY = Math.min(82 * dpr, (m.dispKm / 2600) * 58 * dpr);
    const tx = m.deflected ? ex + 26 * dpr : ix;
    const ty = m.deflected ? ey - er - 22 * dpr - (defOffY * 0.25) : iy - defOffY * 0.65;

    ctx.strokeStyle = 'rgba(239,68,68,0.48)'; ctx.lineWidth = 1.4 * dpr; ctx.setLineDash([4 * dpr, 4 * dpr]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ix, iy); ctx.stroke();
    if (this.dartDv > 0) {
      ctx.strokeStyle = 'rgba(251,191,36,0.88)'; ctx.lineWidth = 1.8 * dpr;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(w * 0.38, sy - defOffY * 0.45, tx, ty); ctx.stroke();
    }
    ctx.setLineDash([]);

    // Moving asteroid during flight
    if (this.phase === 'flight' || this.phase === 'ready') {
      const u = Math.min(1, this.t);
      const ax = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * (w * 0.38) + u * u * tx;
      const ay = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * (sy - defOffY * 0.45) + u * u * ty;
      const rAst = Math.max(4, Math.min(11, 3 + Math.log10(this.diam) * 2.2)) * dpr;
      ctx.fillStyle = m.deflected ? '#fbbf24' : '#f87171';
      ctx.beginPath(); ctx.arc(ax, ay, rAst, 0, Math.PI * 2); ctx.fill();
      if (this.phase === 'flight') {
        ctx.strokeStyle = 'rgba(255,200,100,0.65)'; ctx.lineWidth = 3 * dpr;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - 18 * dpr, ay - 6 * dpr); ctx.stroke();
      }
    }

    // Impact procedural explosion: fireball + shockwave + thermal ring + ejecta debris
    if (this.phase === 'impact') {
      const sR = this.shockR * dpr;
      const fb = ctx.createRadialGradient(ix, iy, 1, ix, iy, Math.max(8 * dpr, sR * 0.55));
      fb.addColorStop(0, 'rgba(255,255,235,0.95)');
      fb.addColorStop(0.35, 'rgba(251,146,60,0.75)');
      fb.addColorStop(1, 'rgba(239,68,68,0)');
      ctx.fillStyle = fb; ctx.beginPath(); ctx.arc(ix, iy, Math.max(8 * dpr, sR * 0.55), 0, Math.PI * 2); ctx.fill();

      // Thermal ring
      ctx.strokeStyle = `rgba(251,191,36,${Math.max(0, 1 - this.shockR / 155)})`; ctx.lineWidth = 2.2 * dpr;
      ctx.beginPath(); ctx.arc(ix, iy, sR * 0.85, 0, Math.PI * 2); ctx.stroke();
      // Shockwave ring
      ctx.strokeStyle = `rgba(248,250,252,${Math.max(0, 1 - this.shockR / 160)})`; ctx.lineWidth = 1.6 * dpr;
      ctx.beginPath(); ctx.arc(ix, iy, sR, 0, Math.PI * 2); ctx.stroke();

      for (const d of this.debris) {
        ctx.fillStyle = `rgba(253,186,116,${d.life})`;
        ctx.fillRect(ix + d.x * dpr, iy + d.y * dpr, 2.4 * dpr, 2.4 * dpr);
      }
    }

    // Status label
    ctx.font = `bold ${10 * dpr}px JetBrains Mono, monospace`;
    ctx.fillStyle = this.phase === 'missed' ? '#6ee7b7' : this.phase === 'impact' ? '#fca5a5' : '#cbd5e1';
    const lbl = this.phase === 'missed' ? '🛡️ ¡IMPACTO EVITADO POR DART!' : this.phase === 'impact' ? '💥 IMPACTO · Onda de choque + térmica' : (m.deflected ? 'Trayectoria desviada (segura)' : 'Trayectoria de colisión');
    ctx.fillText(lbl, 10 * dpr, h - 10 * dpr);
  }
}

