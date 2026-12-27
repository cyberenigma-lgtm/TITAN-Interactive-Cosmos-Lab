/* ============================================================================
 * TITAN Core v2 :: Native WebGL2 Engine (0 Three.js · 0 Astro · 0 libs)
 * Custom GLSL ES 3.00 shaders, VAO/VBO batching, anisotropic textures,
 * single-draw-call 83K Gaia star cloud, animated solar plasma, Rayleigh rim.
 * ============================================================================ */
export class Mat4 {
  static create() { const m = new Float32Array(16); m[0]=m[5]=m[10]=m[15]=1; return m; }
  static perspective(out, fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    out.fill(0);
    out[0] = f / aspect; out[5] = f;
    out[10] = (far + near) * nf; out[11] = -1;
    out[14] = (2 * far * near) * nf;
    return out;
  }
  static lookAt(out, eye, center, up) {
    let zx = eye[0]-center[0], zy = eye[1]-center[1], zz = eye[2]-center[2];
    let len = Math.hypot(zx, zy, zz) || 1; zx/=len; zy/=len; zz/=len;
    let xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
    len = Math.hypot(xx, xy, xz) || 1; xx/=len; xy/=len; xz/=len;
    const yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
    out[0]=xx; out[1]=yx; out[2]=zx; out[3]=0;
    out[4]=xy; out[5]=yy; out[6]=zy; out[7]=0;
    out[8]=xz; out[9]=yz; out[10]=zz; out[11]=0;
    out[12]=-(xx*eye[0]+xy*eye[1]+xz*eye[2]);
    out[13]=-(yx*eye[0]+yy*eye[1]+yz*eye[2]);
    out[14]=-(zx*eye[0]+zy*eye[1]+zz*eye[2]);
    out[15]=1; return out;
  }
  static multiply(out, a, b) {
    for (let i = 0; i < 4; i++) {
      const b0=b[i*4], b1=b[i*4+1], b2=b[i*4+2], b3=b[i*4+3];
      out[i*4]   = a[0]*b0 + a[4]*b1 + a[8]*b2  + a[12]*b3;
      out[i*4+1] = a[1]*b0 + a[5]*b1 + a[9]*b2  + a[13]*b3;
      out[i*4+2] = a[2]*b0 + a[6]*b1 + a[10]*b2 + a[14]*b3;
      out[i*4+3] = a[3]*b0 + a[7]*b1 + a[11]*b2 + a[15]*b3;
    }
    return out;
  }
  static modelTRS(out, pos, scale, rotY = 0, rotX = 0) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    out[0] = cy * scale;          out[1] = 0;         out[2] = -sy * scale;        out[3] = 0;
    out[4] = sy * sx * scale;     out[5] = cx * scale;out[6] = cy * sx * scale;    out[7] = 0;
    out[8] = sy * cx * scale;     out[9] = -sx * scale;out[10] = cy * cx * scale;  out[11] = 0;
    out[12] = pos[0];             out[13] = pos[1];   out[14] = pos[2];            out[15] = 1;
    return out;
  }
  // Fixed inertial tilt (Rx(tiltX) * Ry(spinY)) so planetary rings spin in their own plane without wobbling
  static modelTRSTilted(out, pos, scale, tiltX = 0, spinY = 0) {
    const cy = Math.cos(spinY), sy = Math.sin(spinY);
    const cx = Math.cos(tiltX), sx = Math.sin(tiltX);
    out[0] = cy * scale;   out[1] = sy * sx * scale; out[2] = -sy * cx * scale; out[3] = 0;
    out[4] = 0;            out[5] = cx * scale;      out[6] = sx * scale;       out[7] = 0;
    out[8] = sy * scale;   out[9] = -cy * sx * scale;out[10] = cy * cx * scale; out[11] = 0;
    out[12] = pos[0];      out[13] = pos[1];         out[14] = pos[2];          out[15] = 1;
    return out;
  }
  static project(vp, p, w, h) {
    const x = vp[0]*p[0] + vp[4]*p[1] + vp[8]*p[2]  + vp[12];
    const y = vp[1]*p[0] + vp[5]*p[1] + vp[9]*p[2]  + vp[13];
    const z = vp[2]*p[0] + vp[6]*p[1] + vp[10]*p[2] + vp[14];
    const wc = vp[3]*p[0] + vp[7]*p[1] + vp[11]*p[2] + vp[15];
    if (wc <= 0.001) return null;
    const ndcx = x / wc, ndcy = y / wc, ndcz = z / wc;
    if (ndcz > 1 || ndcz < -1) return null;
    return [(ndcx * 0.5 + 0.5) * w, (-ndcy * 0.5 + 0.5) * h, wc];
  }
}

/* Pure Math mirroring engine/titan_core_v2.upl */
export const TitanMath = {
  keplerSolve(M, e) {
    let E = M;
    for (let i = 0; i < 6; i++) {
      const f = E - e * Math.sin(E) - M;
      const fp = 1 - e * Math.cos(E);
      if (Math.abs(fp) < 1e-12) break;
      E -= f / fp;
    }
    return E;
  },
  orbitPos(a, e, inc, lan, M) {
    const E = TitanMath.keplerSolve(M, e);
    const ox = a * (Math.cos(E) - e);
    const oz = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const yi = -oz * Math.sin(inc), zi = oz * Math.cos(inc);
    const c = Math.cos(lan), s = Math.sin(lan);
    return [ox * c - zi * s, yi, ox * s + zi * c];
  },
  raDecToXYZ(raDeg, decDeg, dist) {
    const ra = raDeg * Math.PI / 180, dec = decDeg * Math.PI / 180;
    return [dist * Math.cos(dec) * Math.cos(ra), dist * Math.sin(dec), -dist * Math.cos(dec) * Math.sin(ra)];
  },
  energyMT(dM, vKmS) {
    const r = dM * 0.5, m = (4 / 3) * Math.PI * r * r * r * 2600;
    return (0.5 * m * (vKmS * 1000) ** 2) / 4.184e15;
  },
  craterKm(dM, vKmS) {
    return (1.161 * Math.pow(2600 / 2500, 1 / 3) * Math.pow(dM, 0.78) * Math.pow(vKmS * 1000, 0.44) * Math.pow(9.81, -0.22) * Math.pow(Math.sin(Math.PI / 4), 1 / 3)) / 1000;
  },
  dartDispKm(dvMmS, days) {
    return (dvMmS / 1000) * (days * 86400) / 1000;
  }
};

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
  return sh;
}
function createProg(gl, vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return p;
}

export class TitanGL2 {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 no disponible en este navegador');
    this.gl = gl;
    this.anisoExt = gl.getExtension('EXT_texture_filter_anisotropic');
    this.maxAniso = this.anisoExt ? gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
    this.drawCalls = 0;

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    this._initShaders();
    this.sphere = this._buildSphere(96, 64);
    this.ring = this._buildRing(0.5, 1.0, 128);
    this.whiteTex = this._solidTex([255, 255, 255, 255]);
  }

  _solidTex(rgba) {
    const gl = this.gl, t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(rgba));
    return t;
  }

  loadTexture(url, fallbackRgba = [180, 195, 220, 255]) {
    const gl = this.gl, t = this._solidTex(fallbackRgba);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (this.anisoExt) gl.texParameterf(gl.TEXTURE_2D, this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, this.maxAniso);
    };
    img.src = url;
    return t;
  }

  _initShaders() {
    const gl = this.gl;
    // 1. Stars / Galaxies single-draw-call circular glowing point shader
    this.pStar = createProg(gl,
      `#version 300 es
       in vec3 aPos; in vec3 aCol;
       uniform mat4 uVP; uniform float uSize;
       out vec3 vCol;
       void main(){
         vec4 p = uVP * vec4(aPos, 1.0);
         gl_Position = p;
         gl_PointSize = clamp(uSize * 500.0 / max(10.0, p.w), 1.4, 7.5);
         vCol = aCol;
       }`,
      `#version 300 es
       precision mediump float;
       in vec3 vCol; out vec4 oCol;
       void main(){
         vec2 d = gl_PointCoord - 0.5;
         float r = dot(d, d);
         if (r > 0.25) discard;
         float a = smoothstep(0.25, 0.01, r);
         oCol = vec4(vCol * (0.75 + 0.65 * a), a);
       }`
    );
    // 2. Textured Planet + Lighting + Rayleigh Atmospheric Fresnel Rim
    this.pPlanet = createProg(gl,
      `#version 300 es
       in vec3 aPos; in vec3 aNorm; in vec2 aUV;
       uniform mat4 uMVP; uniform mat4 uModel;
       out vec3 vNorm; out vec3 vWorld; out vec2 vUV;
       void main(){
         vec4 w = uModel * vec4(aPos, 1.0);
         vWorld = w.xyz;
         vNorm = normalize(mat3(uModel) * aNorm);
         vUV = aUV;
         gl_Position = uMVP * vec4(aPos, 1.0);
       }`,
      `#version 300 es
       precision highp float;
       in vec3 vNorm; in vec3 vWorld; in vec2 vUV;
       uniform sampler2D uTex;
       uniform vec3 uCamPos; uniform vec3 uSunPos;
       uniform vec3 uAtmo; uniform float uUnlit; uniform vec3 uTint; uniform float uAlpha;
       out vec4 oCol;
       void main(){
         vec4 ts = texture(uTex, vUV);
         vec3 tex = ts.rgb * uTint;
         float outA = ts.a * uAlpha;
         if (uUnlit > 0.5) { oCol = vec4(tex, outA); return; }
         vec3 N = normalize(vNorm);
         vec3 L = normalize(uSunPos - vWorld);
         vec3 V = normalize(uCamPos - vWorld);
         float diff = max(0.0, dot(N, L));
         float amb = 0.12;
         vec3 H = normalize(L + V);
         float spec = pow(max(0.0, dot(N, H)), 48.0) * 0.08;
         float rim = pow(1.0 - max(0.0, dot(N, V)), 3.0);
         vec3 col = tex * (amb + diff * 0.94) + vec3(0.55, 0.76, 1.0) * spec * diff + uAtmo * rim * (0.28 + diff * 0.75);
         oCol = vec4(col, outA);
       }`
    );
    // 3. Animated GLSL Solar Plasma
    this.pSun = createProg(gl,
      `#version 300 es
       in vec3 aPos; in vec3 aNorm;
       uniform mat4 uMVP; uniform mat4 uModel;
       out vec3 vObj; out vec3 vNorm; out vec3 vWorld;
       void main(){
         vObj = normalize(aPos);
         vNorm = normalize(mat3(uModel) * aNorm);
         vWorld = (uModel * vec4(aPos, 1.0)).xyz;
         gl_Position = uMVP * vec4(aPos, 1.0);
       }`,
      `#version 300 es
       precision highp float;
       in vec3 vObj; in vec3 vNorm; in vec3 vWorld;
       uniform float uTime; uniform vec3 uCamPos; uniform float uFilter;
       out vec4 oCol;
       float n(vec3 p){ return sin(p.x*9.0+uTime)*cos(p.y*11.0-uTime*0.7)*sin(p.z*10.0+uTime*0.4); }
       void main(){
         float g = 0.5 + 0.5*n(vObj) + 0.26*n(vObj*2.4 + vec3(uTime*0.22));
         float gran = 0.5 + 0.5*n(vObj*5.2 - vec3(uTime*0.35));
         vec3 V = normalize(uCamPos - vWorld);
         float rim = pow(1.0 - max(0.0, dot(normalize(vNorm), V)), 2.2);
         vec3 cDark, cBright, cRim;
         if (uFilter < 0.5) {
           // 0: Visible (Sin filtro, 5,778 K real desde el espacio)
           cDark = vec3(0.92, 0.90, 0.86); cBright = vec3(1.0, 0.99, 0.97); cRim = vec3(1.0, 0.98, 0.94);
         } else if (uFilter < 1.5) {
           // 1: H-alpha (656 nm — cromosfera y filamentos)
           cDark = vec3(0.72, 0.14, 0.03); cBright = vec3(1.0, 0.58, 0.18); cRim = vec3(1.0, 0.32, 0.08);
         } else if (uFilter < 2.5) {
           // 2: SDO AIA 171 A (EUV — bucles coronales ~600,000 K)
           cDark = vec3(0.45, 0.26, 0.03); cBright = vec3(1.0, 0.86, 0.28); cRim = vec3(1.0, 0.68, 0.12);
         } else {
           // 3: SDO AIA 304 A (UV — erupciones y cromosfera ~50,000 K)
           cDark = vec3(0.55, 0.05, 0.02); cBright = vec3(1.0, 0.38, 0.08); cRim = vec3(1.0, 0.20, 0.05);
         }
         float pat = clamp(g * 0.72 + gran * 0.28, 0.0, 1.0);
         vec3 col = mix(cDark, cBright, pat) + cRim * rim * (uFilter < 0.5 ? 0.45 : 0.95);
         oCol = vec4(col, 1.0);
       }`
    );
    // 4. Lines (Orbits, GEO, Constellations, DART)
    this.pLine = createProg(gl,
      `#version 300 es
       in vec3 aPos;
       uniform mat4 uVP;
       void main(){ gl_Position = uVP * vec4(aPos, 1.0); }`,
      `#version 300 es
       precision mediump float;
       uniform vec4 uColor; out vec4 oCol;
       void main(){ oCol = uColor; }`
    );
    // 5. Ring / Accretion Disk
    this.pRing = createProg(gl,
      `#version 300 es
       in vec3 aPos; in vec2 aUV;
       uniform mat4 uMVP;
       out vec2 vUV;
       void main(){ vUV = aUV; gl_Position = uMVP * vec4(aPos, 1.0); }`,
      `#version 300 es
       precision mediump float;
       in vec2 vUV; uniform sampler2D uTex; uniform vec4 uColor;
       out vec4 oCol;
       void main(){
         vec4 t = texture(uTex, vUV);
         oCol = t * uColor;
       }`
    );
    // 6. Relativistic Turbulent Accretion Disk (Interstellar / EHT inspired)
    this.pDisk = createProg(gl,
      `#version 300 es
       in vec3 aPos; in vec2 aUV;
       uniform mat4 uMVP;
       out vec2 vUV;
       void main(){ vUV = aUV; gl_Position = uMVP * vec4(aPos, 1.0); }`,
      `#version 300 es
       precision highp float;
       in vec2 vUV;
       uniform float uTime;
       uniform vec3 uColor;
       out vec4 oCol;
       void main(){
         float r = vUV.x;
         float ang = vUV.y * 6.2831853;
         float fadeIn = smoothstep(0.0, 0.14, r);
         float fadeOut = 1.0 - smoothstep(0.45, 1.0, r);
         float band = 0.55 + 0.45 * sin(r * 28.0 - uTime * 2.1 + sin(ang * 3.0 + r * 8.0) * 1.6);
         float swirl = 0.6 + 0.4 * sin(ang * 9.0 - r * 14.0 - uTime * 2.8);
         float doppler = 0.65 + 0.48 * sin(ang + 1.1);
         float hotCore = exp(-r * 3.6);
         vec3 col = mix(uColor * 0.65, vec3(1.0, 0.96, 0.85), clamp(hotCore * 1.15 + band * swirl * 0.45, 0.0, 1.0));
         col *= doppler * (0.75 + 0.6 * band * swirl);
         float alpha = fadeIn * fadeOut * (0.35 + 0.65 * band * swirl) * 0.95;
         oCol = vec4(col, alpha);
       }`
    );
  }

  _buildSphere(segX, segY) {
    const pos = [], norm = [], uv = [], idx = [];
    for (let y = 0; y <= segY; y++) {
      const v = y / segY, th = v * Math.PI;
      for (let x = 0; x <= segX; x++) {
        const u = x / segX, ph = u * Math.PI * 2;
        const sx = -Math.cos(ph) * Math.sin(th);
        const sy = Math.cos(th);
        const sz = Math.sin(ph) * Math.sin(th);
        pos.push(sx, sy, sz); norm.push(sx, sy, sz); uv.push(u, v);
      }
    }
    for (let y = 0; y < segY; y++) {
      for (let x = 0; x < segX; x++) {
        const a = y * (segX + 1) + x, b = a + segX + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    return this._makeVAO(new Float32Array(pos), new Float32Array(norm), new Float32Array(uv), new Uint16Array(idx));
  }

  _buildRing(innerR, outerR, segs) {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs, a = t * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      pos.push(c * innerR, 0, s * innerR, c * outerR, 0, s * outerR);
      uv.push(0, t, 1, t);
      if (i < segs) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const gl = this.gl, vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const bu = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bu); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
    const bi = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: idx.length };
  }

  _makeVAO(pos, norm, uv, idx) {
    const gl = this.gl, vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bindAttr = (loc, data, size) => {
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };
    bindAttr(0, pos, 3); bindAttr(1, norm, 3); bindAttr(2, uv, 2);
    const bi = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: idx.length };
  }

  createPointCloud(posArr, colArr) {
    const gl = this.gl, vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, posArr, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const bc = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bc); gl.bufferData(gl.ARRAY_BUFFER, colArr, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return { vao, bp, bc, count: posArr.length / 3 };
  }

  /* Zero-copy TitanPoint16 loader (16 B/star: f32 x,y,z + u8 r,g,b,kind) */
  createInterleavedPointCloud16(arrayBuffer) {
    const gl = this.gl, vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, arrayBuffer, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.UNSIGNED_BYTE, true, 16, 12);
    gl.bindVertexArray(null);
    return { vao, count: Math.floor(arrayBuffer.byteLength / 16) };
  }

  /* Smart TitanPoint16 loader: fast arrayBuffer() <= 8 MiB, fixed 4 MiB ReadableStream -> bufferSubData > 8 MiB */
  async loadPointCloud16Smart(url, thresholdBytes = 8 * 1024 * 1024) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + url);
    const expected = parseInt(res.headers.get('content-length') || '0', 10);
    if (!res.body || expected === 0 || expected <= thresholdBytes) {
      return this.createInterleavedPointCloud16(await res.arrayBuffer());
    }
    const gl = this.gl;
    const CHUNK = 4 * 1024 * 1024;
    const stage = new Uint8Array(CHUNK);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, expected, gl.STATIC_DRAW);
    const reader = res.body.getReader();
    let writeOff = 0, carry = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      let srcOff = 0;
      while (srcOff < value.byteLength) {
        const take = Math.min(CHUNK - carry, value.byteLength - srcOff);
        stage.set(value.subarray(srcOff, srcOff + take), carry);
        carry += take; srcOff += take;
        if (carry === CHUNK) {
          gl.bufferSubData(gl.ARRAY_BUFFER, writeOff, stage);
          writeOff += carry; carry = 0;
        }
      }
    }
    if (carry > 0) {
      gl.bufferSubData(gl.ARRAY_BUFFER, writeOff, stage.subarray(0, carry));
      writeOff += carry;
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.UNSIGNED_BYTE, true, 16, 12);
    gl.bindVertexArray(null);
    return { vao, count: Math.floor(writeOff / 16), streamed: true };
  }

  /* Reusable dynamic point-cloud updater (zero VRAM leak for live 3D simulations) */
  updateDynamicPoints(cloud, posArr, colArr, count) {
    const gl = this.gl;
    if (!cloud) {
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, posArr.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      const bc = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bc); gl.bufferData(gl.ARRAY_BUFFER, colArr.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);
      cloud = { vao, bp, bc, count: 0 };
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, cloud.bp);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, posArr.subarray(0, count * 3));
    gl.bindBuffer(gl.ARRAY_BUFFER, cloud.bc);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, colArr.subarray(0, count * 3));
    cloud.count = count;
    return cloud;
  }

  createLine(posArr) {
    const gl = this.gl, vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, posArr, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return { vao, bp, bc, count: posArr.length / 3 };
  }

  updateDynamicLine(line, posArr, count) {
    const gl = this.gl;
    if (!line) {
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp);
      gl.bufferData(gl.ARRAY_BUFFER, posArr.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);
      line = { vao, bp, count: 0 };
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, line.bp);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, posArr.subarray(0, count * 3));
    line.count = count;
    return line;
  }

  beginFrame(w, h) {
    const gl = this.gl;
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.clearColor(0.004, 0.012, 0.032, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    this.drawCalls = 0;
  }

  drawPoints(cloud, vp, size = 2.4) {
    const gl = this.gl;
    gl.useProgram(this.pStar);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pStar, 'uVP'), false, vp);
    gl.uniform1f(gl.getUniformLocation(this.pStar, 'uSize'), size);
    gl.bindVertexArray(cloud.vao);
    gl.drawArrays(gl.POINTS, 0, cloud.count);
    gl.depthMask(true); gl.disable(gl.BLEND);
    this.drawCalls++;
  }

  drawLine(line, vp, color, segments = false) {
    const gl = this.gl;
    gl.useProgram(this.pLine);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pLine, 'uVP'), false, vp);
    gl.uniform4fv(gl.getUniformLocation(this.pLine, 'uColor'), color);
    gl.bindVertexArray(line.vao);
    gl.drawArrays(segments ? gl.LINES : gl.LINE_STRIP, 0, line.count);
    gl.disable(gl.BLEND);
    this.drawCalls++;
  }

  drawPlanet(mvp, model, tex, camPos, sunPos, opts = {}) {
    const gl = this.gl;
    if (opts.backSide) gl.cullFace(gl.FRONT); else gl.cullFace(gl.BACK);
    if (opts.alpha < 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -2); }
    gl.useProgram(this.pPlanet);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pPlanet, 'uMVP'), false, mvp);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pPlanet, 'uModel'), false, model);
    gl.uniform3fv(gl.getUniformLocation(this.pPlanet, 'uCamPos'), camPos);
    gl.uniform3fv(gl.getUniformLocation(this.pPlanet, 'uSunPos'), sunPos);
    gl.uniform3fv(gl.getUniformLocation(this.pPlanet, 'uAtmo'), opts.atmo || [0, 0, 0]);
    gl.uniform1f(gl.getUniformLocation(this.pPlanet, 'uUnlit'), opts.unlit ? 1 : 0);
    gl.uniform3fv(gl.getUniformLocation(this.pPlanet, 'uTint'), opts.tint || [1, 1, 1]);
    gl.uniform1f(gl.getUniformLocation(this.pPlanet, 'uAlpha'), opts.alpha ?? 1);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(gl.getUniformLocation(this.pPlanet, 'uTex'), 0);
    gl.bindVertexArray(this.sphere.vao);
    gl.drawElements(gl.TRIANGLES, this.sphere.count, gl.UNSIGNED_SHORT, 0);
    if (opts.alpha < 1) { gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); }
    gl.cullFace(gl.BACK);
    this.drawCalls++;
  }

  drawSun(mvp, model, camPos, timeSec, filterId = 0) {
    const gl = this.gl;
    gl.useProgram(this.pSun);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pSun, 'uMVP'), false, mvp);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pSun, 'uModel'), false, model);
    gl.uniform3fv(gl.getUniformLocation(this.pSun, 'uCamPos'), camPos);
    gl.uniform1f(gl.getUniformLocation(this.pSun, 'uTime'), timeSec);
    gl.uniform1f(gl.getUniformLocation(this.pSun, 'uFilter'), filterId);
    gl.bindVertexArray(this.sphere.vao);
    gl.drawElements(gl.TRIANGLES, this.sphere.count, gl.UNSIGNED_SHORT, 0);
    this.drawCalls++;
  }

  drawRing(mvp, tex, color) {
    const gl = this.gl;
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.pRing);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pRing, 'uMVP'), false, mvp);
    gl.uniform4fv(gl.getUniformLocation(this.pRing, 'uColor'), color);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex || this.whiteTex);
    gl.uniform1i(gl.getUniformLocation(this.pRing, 'uTex'), 0);
    gl.bindVertexArray(this.ring.vao);
    gl.drawElements(gl.TRIANGLES, this.ring.count, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE);
    this.drawCalls++;
  }

  drawAccretionDisk(mvp, timeSec, color) {
    const gl = this.gl;
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.useProgram(this.pDisk);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.pDisk, 'uMVP'), false, mvp);
    gl.uniform1f(gl.getUniformLocation(this.pDisk, 'uTime'), timeSec);
    gl.uniform3fv(gl.getUniformLocation(this.pDisk, 'uColor'), color);
    gl.bindVertexArray(this.ring.vao);
    gl.drawElements(gl.TRIANGLES, this.ring.count, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true);
    gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE);
    this.drawCalls++;
  }
}

