import { useEffect, useRef } from "react";

type Point = [number, number];

/* ============================================================================
 * BACKGROUND CONFIGURATION PARAMETERS (Edit these to fine-tune the look)
 * ============================================================================ */
const CONFIG = {
  // --- Star Counts ---
  STATIC_STAR_DENSITY: 2050,      // Lower number = MORE steady background stars (screen area / density)
  MAX_STATIC_STARS: 7020,         // Hard cap on steady background stars for smooth 60fps performance
  TWINKLE_STAR_DENSITY: 18000,    // Lower number = MORE fast-twinkling transient stars
  MAX_TWINKLE_STARS: 10,          // Hard cap on simultaneous twinkling star slots

  // --- Star Brightness & Optical Glow ---
  STATIC_STAR_BRIGHTNESS: 0.62,   // Master brightness for steady 2D stars (1.0 = default, < 1.0 = dimmer)
  TWINKLE_STAR_BRIGHTNESS: 0.95,  // Master brightness for fast-twinkling stars & sparkle crosses
  CONSTELLATION_BRIGHTNESS: 0.75, // Master brightness for constellation lines & anchor nodes
  STAR_GLOW_SIZE: 3.2,            // Soft halo radius around stars (helps them blend into nebula gas)
  NEBULA_VEIL_STRENGTH: 0.55,     // How much dense nebula gas dims deep stars behind it (0 = none, 1 = heavy)

  // --- Fast Twinkle & Relocation Timing (in seconds) ---
  TWINKLE_MIN_DURATION: 0.55,     // Fastest flash duration (how quickly a star appears & disappears)
  TWINKLE_MAX_DURATION: 0.85,     // Longest flash duration
  TWINKLE_MIN_COOLDOWN: 1.5,      // Shortest invisible pause before the star reappears in a new spot
  TWINKLE_MAX_COOLDOWN: 4.5,      // Longest invisible pause before reappearing in a new spot
  TWINKLE_FLARE_THRESHOLD: 0.40,  // Brightness (0–1) above which a star shows a crisp 4-point sparkle cross

  // --- Movement & Parallax ---
  STATIC_STAR_DRIFT: 3.0,         // Drift speed of static stars (0 = completely stationary, 1 = slow drift)
  PARALLAX_STRENGTH: 32,          // How far stars & constellations shift when moving the mouse (in px)
  NEBULA_PARALLAX_RATIO: 0.16,    // Nebula shift relative to stars (0 = locked, 1 = same speed as stars)
  PAD: 40,                        // Extra nebula margin (px) so parallax never reveals a canvas edge

  // --- Mouse Pointer Constellation Web ---
  MOUSE_CONNECT_RADIUS: 145,      // Max distance (px) for the mouse cursor to attach lines to any star
  MOUSE_LINE_MAX_ALPHA: 0.42,     // Opacity of the line connecting the mouse to a star (0–1)
  MOUSE_LINE_WIDTH: 0.75,         // Thickness (px) of the mouse-to-star connection lines
} as const;

// Constellations as screen fractions, with the edges joining their points
const CONSTELLATIONS: { p: Point[]; e: Point[] }[] = [
  {
    p: [[0.47, 0.2], [0.51, 0.13], [0.57, 0.16], [0.55, 0.25], [0.6, 0.31]],
    e: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4]],
  },
  {
    p: [[0.53, 0.68], [0.58, 0.61], [0.61, 0.74], [0.56, 0.83], [0.65, 0.86]],
    e: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4]],
  },
  {
    p: [[0.86, 0.1], [0.92, 0.17], [0.96, 0.11], [0.94, 0.28]],
    e: [[0, 1], [1, 2], [1, 3]],
  },
  {
    p: [[0.04, 0.82], [0.09, 0.9], [0.15, 0.86], [0.19, 0.94]],
    e: [[0, 1], [1, 2], [2, 3]],
  },
];

const COLORS = ["#ffffff", "#ffffff", "#a5f3fc", "#e879f9", "#c4b5fd"];

/* ============================================================================
 * WEBGL NEBULA SHADER (Includes distant stars embedded inside/behind the gas)
 * ============================================================================ */
const SHADER = `
precision highp float;
uniform vec2 size;
uniform float dpr;

// --- SHADER BRIGHTNESS & CONTRAST CONTROLS ---
const float SKY_DARKNESS           = 0.85; // Base deep-space background brightness (lower = darker sky)
const float NEBULA_BRIGHTNESS      = 0.60; // Master brightness of all nebula clouds (lower = less bright)
const float CORE_INTENSITY         = 0.52; // Brightness of the bright center-right galaxy core
const float NEBULA_STAR_BRIGHTNESS = 0.75; // Brightness of distant micro-stars baked inside & behind the nebula
const float GAMMA_CONTRAST         = 1.14; // Contrast curve (> 1.0 deepens dark regions & makes text readable)
const float TEXT_SIDE_DIM          = 0.78; // Extra dimming on the left hero-text side (0.0 to 1.0)

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 7; i++) {
    v += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.52;
  }
  return v;
}
// Thin bright creases, used for gas filaments
float ridge(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) {
    float n = 1.0 - abs(noise(p) * 2.0 - 1.0);
    v += a * n * n * n;
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.55;
  }
  return v;
}

// Soft elliptical patch, rotated and wobbled by noise so edges look like gas
float patch(vec2 uv, vec2 c, vec2 r, float ang, vec2 w) {
  vec2 d = uv - c;
  d.x *= size.x / size.y;
  d += (w - 0.5) * 0.14;
  float ca = cos(ang), sa = sin(ang);
  vec2 q = vec2(dot(d, vec2(ca, sa)), dot(d, vec2(-sa, ca))) / r;
  return exp(-dot(q, q));
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size;
  vec2 p = uv * vec2(size.x / size.y, 1.0) * 3.5;
  vec2 w = vec2(fbm(p + 1.7), fbm(p + 8.3));
  float gas = fbm(p + w * 1.6);
  float tex = fbm(p * 2.0 + w * 1.5 + 11.0);
  float fil = ridge(p * 1.4 + w * 2.2);

  // Deep dark space base
  vec3 sky = vec3(0.012, 0.009, 0.052);
  sky += vec3(0.04, 0.025, 0.12) * smoothstep(0.35, 0.8, fbm(p * 0.6 + 5.0)) * 0.55;
  sky += vec3(0.015, 0.055, 0.13) * smoothstep(0.4, 0.8, fbm(p * 0.8 + 30.0)) * 0.45;
  sky *= SKY_DARKNESS;

  vec3 neb = vec3(0.0);

  // 1. Main galaxy-like nebula, centre right, tilted up to the right
  float m1 = patch(uv, vec2(0.64, 0.50), vec2(0.50, 0.19), -0.5, w);
  float core = patch(uv, vec2(0.62, 0.52), vec2(0.14, 0.085), -0.5, w);
  float blue = patch(uv, vec2(0.76, 0.38), vec2(0.26, 0.13), -0.5, w);
  neb += vec3(0.55, 0.20, 0.68) * m1 * (0.25 + 0.85 * tex);
  neb += vec3(0.11, 0.42, 0.80) * blue * (0.3 + tex);
  neb += vec3(0.55, 0.36, 0.88) * pow(fil, 2.0) * m1 * 0.45;
  neb += vec3(0.95, 0.76, 1.0) * core * (0.35 + 0.85 * tex) * CORE_INTENSITY;
  float dust = smoothstep(0.48, 0.66, fbm(p * 3.0 + w * 2.5 + 4.0));
  neb *= 1.0 - dust * m1 * 0.78;

  // 2. Magenta wisp, left
  float m2 = patch(uv, vec2(0.12, 0.55), vec2(0.20, 0.12), 0.6, w);
  neb += vec3(0.68, 0.18, 0.50) * m2 * pow(fil, 1.5) * 1.15;
  neb += vec3(0.26, 0.10, 0.54) * m2 * tex * 0.6;

  // 3. Faint blue cloud, upper left-centre
  float m3 = patch(uv, vec2(0.27, 0.30), vec2(0.12, 0.20), 1.4, w);
  neb += vec3(0.07, 0.18, 0.46) * m3 * gas * 0.95;

  // 4. Teal-green streak, top right
  float m4 = patch(uv, vec2(0.86, 0.10), vec2(0.24, 0.06), -0.6, w);
  neb += vec3(0.04, 0.52, 0.44) * m4 * smoothstep(0.35, 0.7, gas) * 0.7;

  // 5. Pink-blue streak, bottom right
  float m5 = patch(uv, vec2(0.80, 0.86), vec2(0.28, 0.07), -0.5, w);
  neb += mix(vec3(0.64, 0.14, 0.54), vec3(0.18, 0.32, 0.82), tex) * m5 * pow(fil, 1.5) * 0.95;

  // 6. Blue cloud, far right
  float m6 = patch(uv, vec2(0.93, 0.62), vec2(0.10, 0.15), -0.3, w);
  neb += vec3(0.13, 0.40, 0.86) * m6 * tex * 0.7;

  // Crisp fine detail: sharp filaments and grain inside the nebula patches
  float nm = clamp(m1 + m2 + m3 + m4 + m5 + m6, 0.0, 1.0);
  float detail = fbm(p * 6.0 + w * 3.0 + 40.0);
  float grain = ridge(p * 5.0 + w * 3.0 + 60.0);
  neb *= mix(1.0, 0.5 + 1.1 * detail, nm * 0.85);
  neb += vec3(0.68, 0.48, 0.92) * pow(grain, 3.0) * nm * 0.3;

  // Apply master nebula brightness & contrast curve
  vec3 col = sky + neb * NEBULA_BRIGHTNESS;
  col = pow(max(col, 0.0), vec3(GAMMA_CONTRAST));

  // Distant layer A: Deep-field micro-stars sitting BEHIND the nebula clouds & dust lanes
  vec2 cell1 = floor(gl_FragCoord.xy / (2.6 * dpr));
  vec2 off1 = fract(gl_FragCoord.xy / (2.6 * dpr)) - 0.5;
  float s1 = step(0.9945, hash(cell1));
  float star1 = s1 * smoothstep(0.48, 0.05, length(off1)) * (0.25 + 0.75 * hash(cell1 + 7.1));
  star1 *= (1.0 - clamp(nm * 0.75 + dust * m1 * 0.65, 0.0, 0.88));

  // Distant layer B: Star cluster embedded INSIDE the nebula's spiral arms, tinted by gas
  vec2 cell2 = floor(gl_FragCoord.xy / (2.0 * dpr) + 17.3);
  vec2 off2 = fract(gl_FragCoord.xy / (2.0 * dpr) + 17.3) - 0.5;
  float clusterMask = clamp(m1 * 1.15 + m5 * 0.55, 0.0, 1.0) * (1.0 - dust * 0.72);
  float s2 = step(0.996 - clusterMask * 0.015, hash(cell2));
  float star2 = s2 * smoothstep(0.46, 0.05, length(off2)) * (0.3 + 0.7 * hash(cell2 + 13.7)) * clusterMask;
  vec3 clusterTint = mix(vec3(0.72, 0.92, 1.0), vec3(0.96, 0.74, 1.0), hash(cell2 + 3.3));

  col += (vec3(0.88, 0.94, 1.0) * star1 + clusterTint * star2) * NEBULA_STAR_BRIGHTNESS;

  // Keep the left text side slightly calmer for readability
  col *= mix(TEXT_SIDE_DIM, 1.0, smoothstep(0.08, 0.52, uv.x));
  gl_FragColor = vec4(col, 1.0);
}`;

function createNebula(width: number, height: number, dpr: number) {
  const source = document.createElement("canvas");
  const output = document.createElement("canvas");
  const w = (source.width = output.width = Math.round(width * dpr));
  const h = (source.height = output.height = Math.round(height * dpr));
  const out = output.getContext("2d")!;
  out.fillStyle = "#050311"; // fallback if WebGL is unavailable
  out.fillRect(0, 0, w, h);

  const gl = source.getContext("webgl");
  if (!gl) return output;
  const program = gl.createProgram()!;
  for (const [type, code] of [
    [gl.VERTEX_SHADER, "attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}"],
    [gl.FRAGMENT_SHADER, SHADER],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(program, "size"), w, h);
    gl.uniform1f(gl.getUniformLocation(program, "dpr"), dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    out.drawImage(source, 0, 0);
  }
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return output;
}

// Pre-renders a soft glowing star sprite per color so 2D stars blend naturally into nebula gas
function createStarSprites(colors: string[]) {
  const sprites = new Map<string, HTMLCanvasElement>();
  const size = 32;
  const half = size / 2;

  for (const color of new Set(colors)) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d")!;

    // Soft atmospheric halo
    const grad = g.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, color);
    grad.addColorStop(0.24, color);
    grad.addColorStop(0.55, `${color}44`);
    grad.addColorStop(1, `${color}00`);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);

    // Crisp hot pinpoint center
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(half, half, 2.2, 0, Math.PI * 2);
    g.fill();

    sprites.set(color, c);
  }
  return sprites;
}

interface StaticStar {
  x: number;
  y: number;
  r: number;
  d: number;      // Parallax depth (0.12 to 1.07)
  alpha: number;  // Steady brightness
  c: string;
}

interface TwinkleStar {
  x: number;
  y: number;
  r: number;
  d: number;
  c: string;
  timer: number;     // Current elapsed time in the flash + cooldown cycle
  flashDur: number;  // Duration of the rapid flash (seconds)
  coolDur: number;   // Duration of invisible cooldown before relocating (seconds)
}

const randBetween = (min: number, max: number) => min + Math.random() * (max - min);
const pickColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

// Estimates density of the main center-right nebula so distant stars behind it get softly veiled
function nebulaDensityAt(nx: number, ny: number) {
  const dx = (nx - 0.64) / 0.42;
  const dy = (ny - 0.50) / 0.22;
  return Math.exp(-(dx * dx + dy * dy));
}

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = createStarSprites(COLORS);
    const mouse = { x: -999, y: -999 };
    const shift = { x: 0, y: 0 };
    const mouseLinks: [number, number, number][] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = performance.now();
    let nebula: HTMLCanvasElement;
    let staticStars: StaticStar[] = [];
    let twinkleStars: TwinkleStar[] = [];

    const line = (a: Point, b: Point, alpha: number) => {
      if (alpha <= 0.005) return;
      ctx.strokeStyle = `rgba(186,230,253,${alpha})`;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    };

    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const starGlow = (x: number, y: number, r: number, color: string) => {
      const sprite = sprites.get(color);
      if (!sprite) return dot(x, y, r, color);
      const diameter = r * 2 * CONFIG.STAR_GLOW_SIZE;
      ctx.drawImage(sprite, x - diameter * 0.5, y - diameter * 0.5, diameter, diameter);
    };

    // Draws a sharp 4-point sparkle flare when a fast-twinkling star peaks
    const sparkleCross = (x: number, y: number, size: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x, y - size);
      ctx.lineTo(x, y + size);
      ctx.stroke();
      ctx.lineWidth = CONFIG.MOUSE_LINE_WIDTH;
    };

    // Queues a mouse pointer connection if the star is within MOUSE_CONNECT_RADIUS
    const queueMouseLink = (x: number, y: number, starVisibility = 1) => {
      if (mouse.x < 0 || mouse.y < 0) return;
      const dist = Math.hypot(x - mouse.x, y - mouse.y);
      if (dist < CONFIG.MOUSE_CONNECT_RADIUS) {
        const strength = (1 - dist / CONFIG.MOUSE_CONNECT_RADIUS) * starVisibility;
        mouseLinks.push([x, y, strength * CONFIG.MOUSE_LINE_MAX_ALPHA]);
      }
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      mouseLinks.length = 0;

      const tx = mouse.x < 0 ? 0 : (mouse.x / width - 0.5) * -CONFIG.PARALLAX_STRENGTH;
      const ty = mouse.y < 0 ? 0 : (mouse.y / height - 0.5) * -CONFIG.PARALLAX_STRENGTH;
      shift.x += (tx - shift.x) * 0.05;
      shift.y += (ty - shift.y) * 0.05;

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      // Snap to device pixels so the nebula is never resampled (keeps it sharp)
      const k = Math.min(window.devicePixelRatio || 1, 2);
      const snap = (v: number) => Math.round(v * k) / k;
      ctx.drawImage(
        nebula,
        snap(-CONFIG.PAD + shift.x * CONFIG.NEBULA_PARALLAX_RATIO + Math.sin(t * 0.07) * 8),
        snap(-CONFIG.PAD + shift.y * CONFIG.NEBULA_PARALLAX_RATIO + Math.cos(t * 0.05) * 6),
        width + CONFIG.PAD * 2,
        height + CONFIG.PAD * 2,
      );

      // Additive light blending so stars illuminate nebula clouds instead of sitting on top like opaque dots
      ctx.globalCompositeOperation = "lighter";

      // 1. Static / steady background stars (depth-layered & softly veiled when behind dense nebula gas)
      for (const s of staticStars) {
        const driftX = CONFIG.STATIC_STAR_DRIFT ? (t * s.d * CONFIG.STATIC_STAR_DRIFT) % width : 0;
        const driftY = CONFIG.STATIC_STAR_DRIFT ? (t * s.d * CONFIG.STATIC_STAR_DRIFT * 0.5) % height : 0;
        const x = ((s.x + driftX) % width) + shift.x * s.d;
        const y = (((s.y - driftY) % height + height) % height) + shift.y * s.d;

        // Deep stars (low s.d) behind the nebula core are softened so they sit inside/behind the cloud
        const depthFactor = Math.max(0, 1 - s.d * 1.35);
        const veil = 1 - nebulaDensityAt(x / width, y / height) * depthFactor * CONFIG.NEBULA_VEIL_STRENGTH;
        const shimmer = 0.86 + 0.14 * Math.sin(t * 6 + s.x);

        ctx.globalAlpha = Math.min(1, s.alpha * shimmer * veil * CONFIG.STATIC_STAR_BRIGHTNESS);
        starGlow(x, y, s.r, s.c);
        queueMouseLink(x, y, Math.max(0.35, veil));
      }

      // 2. Fast-twinkling transient stars (flash rapidly -> disappear -> relocate to a new spot)
      for (const s of twinkleStars) {
        if (!still) {
          s.timer += dt;
          const totalCycle = s.flashDur + s.coolDur;
          if (s.timer >= totalCycle) {
            s.timer %= totalCycle;
            s.x = Math.random() * width;
            s.y = Math.random() * height;
            s.flashDur = randBetween(CONFIG.TWINKLE_MIN_DURATION, CONFIG.TWINKLE_MAX_DURATION);
            s.coolDur = randBetween(CONFIG.TWINKLE_MIN_COOLDOWN, CONFIG.TWINKLE_MAX_COOLDOWN);
          }
        }

        // Only draw and attach mouse during the brief active flash window
        if (s.timer < s.flashDur) {
          const progress = s.timer / s.flashDur; // 0 -> 1
          const intensity = Math.pow(Math.sin(Math.PI * progress), 2.2);
          const x = s.x + shift.x * s.d;
          const y = s.y + shift.y * s.d;

          ctx.globalAlpha = Math.min(1, intensity * CONFIG.TWINKLE_STAR_BRIGHTNESS);
          starGlow(x, y, s.r * (0.75 + 0.55 * intensity), s.c);

          if (intensity > CONFIG.TWINKLE_FLARE_THRESHOLD) {
            const flare = (intensity - CONFIG.TWINKLE_FLARE_THRESHOLD) * 14 * s.r;
            sparkleCross(x, y, flare, s.c);
          }

          queueMouseLink(x, y, intensity);
        }
      }

      // Restore normal compositing for crisp constellation & mouse lines
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = CONFIG.MOUSE_LINE_WIDTH;

      // 3. Constellations (fewer on small screens so text stays readable)
      const shown = width < 768 ? CONSTELLATIONS.slice(2) : CONSTELLATIONS;
      ctx.globalAlpha = Math.min(1, CONFIG.CONSTELLATION_BRIGHTNESS);
      shown.forEach(({ p, e }, c) => {
        const pts = p.map(([px, py], i): Point => [
          px * width + shift.x + Math.sin(t * 0.3 + i + c) * 3,
          py * height + shift.y + Math.cos(t * 0.25 + i * 2) * 3,
        ]);
        e.forEach(([a, b]) => line(pts[a], pts[b], 0.26));
        pts.forEach(([x, y], i) => {
          dot(x, y, 5.5, "rgba(125,211,252,.13)");
          dot(x, y, i % 2 ? 1.5 : 2.1, "#e0f2fe");
          queueMouseLink(x, y, 0.9);
        });
      });

      // 4. Draw all queued mouse-to-star connections
      ctx.globalAlpha = 1;
      for (let i = 0; i < mouseLinks.length; i++) {
        const [sx, sy, alpha] = mouseLinks[i];
        line([sx, sy], [mouse.x, mouse.y], alpha);
      }

      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Ignore small height changes from mobile address bars
      if (w === width && Math.abs(h - height) < 120) return;
      width = w;
      height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nebula = createNebula(w + CONFIG.PAD * 2, h + CONFIG.PAD * 2, dpr);

      const area = w * h;
      const staticCount = Math.min(CONFIG.MAX_STATIC_STARS, Math.floor(area / CONFIG.STATIC_STAR_DENSITY));
      const twinkleCount = Math.min(CONFIG.MAX_TWINKLE_STARS, Math.floor(area / CONFIG.TWINKLE_STAR_DENSITY));

      staticStars = Array.from({ length: staticCount }, () => {
        const depth = Math.random() ** 1.6; // More distant stars than close foreground stars
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + depth * 1.45,            // Distant = pinpoint, foreground = larger
          d: 0.12 + depth * 0.95,            // Distant = slow, foreground = fast
          alpha: 0.28 + depth * 0.62,        // Distant = faint, foreground = bright
          c: pickColor(),
        };
      });

      twinkleStars = Array.from({ length: twinkleCount }, () => {
        const flashDur = randBetween(CONFIG.TWINKLE_MIN_DURATION, CONFIG.TWINKLE_MAX_DURATION);
        const coolDur = randBetween(CONFIG.TWINKLE_MIN_COOLDOWN, CONFIG.TWINKLE_MAX_COOLDOWN);
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: randBetween(0.9, 1.8),
          d: randBetween(0.25, 1.0),
          c: pickColor(),
          timer: Math.random() * (flashDur + coolDur),
          flashDur,
          coolDur,
        };
      });

      cancelAnimationFrame(frame);
      lastTime = performance.now();
      draw(lastTime);
    };

    const move = (e: PointerEvent) => {
      if (still || e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const leave = () => {
      mouse.x = mouse.y = -999;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}