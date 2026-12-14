import { useEffect, useRef } from "react";

type Point = [number, number];
type Edge = [number, number];

type Constellation = {
  points: Point[];
  edges: Edge[];
};

type NebulaProfile = {
  id: string;
  label: string;
  seed: number;
  primary: string;
  secondary: string;
  accent: string;
  core: string;
  constellationColor: string;
  mainCenter: Point;
  mainScale: Point;
  mainAngle: number;
  blueCenter: Point;
  secondaryCenter: Point;
  accentCenter: Point;
  starDensity: number;
  starColors: string[];
  constellations: Constellation[];
};

interface StaticStar {
  x: number;
  y: number;
  r: number;
  depth: number;
  alpha: number;
  color: string;
}

interface TwinkleStar {
  x: number;
  y: number;
  r: number;
  depth: number;
  color: string;
  timer: number;
  flashDuration: number;
  cooldownDuration: number;
}

interface StarField {
  staticStars: StaticStar[];
  twinkleStars: TwinkleStar[];
}

interface WarpStar {
  x: number;
  y: number;
  depth: number;
  radius: number;
  color: string;
  phase: number;
}

/* ============================================================================
 * BACKGROUND CONFIGURATION
 *
 * The Origin profile deliberately preserves the current portfolio's visual
 * direction: deep navy space, violet/magenta nebula gas, blue highlights,
 * small luminous stars and restrained cyan constellation lines.
 * Other profiles are variations of that same visual language rather than
 * unrelated color themes.
 * ============================================================================ */
const CONFIG = {
  STATIC_STAR_DENSITY: 2050,
  MAX_STATIC_STARS: 7020,
  TWINKLE_STAR_DENSITY: 18000,
  MAX_TWINKLE_STARS: 10,

  STATIC_STAR_BRIGHTNESS: 0.62,
  TWINKLE_STAR_BRIGHTNESS: 0.95,
  CONSTELLATION_BRIGHTNESS: 0.75,
  STAR_GLOW_SIZE: 3.2,
  NEBULA_VEIL_STRENGTH: 0.55,

  TWINKLE_MIN_DURATION: 0.55,
  TWINKLE_MAX_DURATION: 0.85,
  TWINKLE_MIN_COOLDOWN: 1.5,
  TWINKLE_MAX_COOLDOWN: 4.5,
  TWINKLE_FLARE_THRESHOLD: 0.4,

  STATIC_STAR_DRIFT: 3.0,
  PARALLAX_STRENGTH: 32,
  NEBULA_PARALLAX_RATIO: 0.16,
  PAD: 40,

  MOUSE_CONNECT_RADIUS: 145,
  MOUSE_LINE_MAX_ALPHA: 0.42,
  MOUSE_LINE_WIDTH: 0.75,

  // Scroll-distance window used to scrub a warp between adjacent sections.
  // The values are viewport fractions; section height caps each window.
  WARP_SCROLL_LEAD_VIEWPORTS: 0.76,
  WARP_SCROLL_TAIL_VIEWPORTS: 0.12,
  WARP_PREWARM_VIEWPORTS: 1.15,
  WARP_STAR_COUNT_DESKTOP: 210,
  WARP_STAR_COUNT_MOBILE: 104,
  WARP_MAX_STREAK_LENGTH: 116,
  WARP_MAX_ZOOM: 0.145,
  WARP_MAX_VERTICAL_STRETCH: 0.065,
  WARP_NORMAL_STAR_DIMMING: 0.76,
  WARP_VANISHING_POINT: [0.5, 0.49] as Point,
} as const;

const ENVIRONMENTS: NebulaProfile[] = [
  {
    id: "origin",
    label: "Home",
    seed: 11,
    primary: "#8c33ad",
    secondary: "#1c6bcc",
    accent: "#ad2e80",
    core: "#f2c2ff",
    constellationColor: "#bae6fd",
    mainCenter: [0.64, 0.5],
    mainScale: [0.5, 0.19],
    mainAngle: -0.5,
    blueCenter: [0.76, 0.38],
    secondaryCenter: [0.12, 0.55],
    accentCenter: [0.86, 0.1],
    starDensity: 1,
    starColors: ["#ffffff", "#ffffff", "#a5f3fc", "#e879f9", "#c4b5fd"],
    constellations: [
      {
        points: [[0.47, 0.2], [0.51, 0.13], [0.57, 0.16], [0.55, 0.25], [0.6, 0.31]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4]],
      },
      {
        points: [[0.53, 0.68], [0.58, 0.61], [0.61, 0.74], [0.56, 0.83], [0.65, 0.86]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4]],
      },
      {
        points: [[0.86, 0.1], [0.92, 0.17], [0.96, 0.11], [0.94, 0.28]],
        edges: [[0, 1], [1, 2], [1, 3]],
      },
      {
        points: [[0.04, 0.82], [0.09, 0.9], [0.15, 0.86], [0.19, 0.94]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
    ],
  },
  {
    id: "discovery",
    label: "About",
    seed: 29,
    primary: "#246b9d",
    secondary: "#287dbb",
    accent: "#268d91",
    core: "#c4f4ff",
    constellationColor: "#a5f3fc",
    mainCenter: [0.48, 0.48],
    mainScale: [0.43, 0.2],
    mainAngle: 0.24,
    blueCenter: [0.69, 0.29],
    secondaryCenter: [0.15, 0.68],
    accentCenter: [0.83, 0.82],
    starDensity: 0.92,
    starColors: ["#ffffff", "#c4f4ff", "#a5f3fc", "#7dd3fc", "#c4b5fd"],
    constellations: [
      {
        points: [[0.13, 0.19], [0.19, 0.12], [0.25, 0.17], [0.28, 0.27], [0.37, 0.3]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 3]],
      },
      {
        points: [[0.67, 0.61], [0.73, 0.54], [0.81, 0.58], [0.85, 0.69], [0.78, 0.77]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
      {
        points: [[0.43, 0.84], [0.49, 0.78], [0.55, 0.83], [0.61, 0.76]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
    ],
  },
  {
    id: "frontier",
    label: "Projects",
    seed: 47,
    primary: "#54459f",
    secondary: "#246cae",
    accent: "#9d6288",
    core: "#e5d9ff",
    constellationColor: "#c4b5fd",
    mainCenter: [0.69, 0.53],
    mainScale: [0.45, 0.2],
    mainAngle: -0.22,
    blueCenter: [0.3, 0.31],
    secondaryCenter: [0.16, 0.75],
    accentCenter: [0.82, 0.16],
    starDensity: 1.12,
    starColors: ["#ffffff", "#c4b5fd", "#93c5fd", "#a5f3fc", "#f0abfc"],
    constellations: [
      {
        points: [[0.11, 0.37], [0.17, 0.29], [0.25, 0.33], [0.29, 0.43], [0.36, 0.4]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 3]],
      },
      {
        points: [[0.61, 0.18], [0.69, 0.12], [0.76, 0.17], [0.81, 0.27], [0.74, 0.34]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
      {
        points: [[0.55, 0.73], [0.62, 0.67], [0.7, 0.73], [0.76, 0.83]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
      {
        points: [[0.9, 0.66], [0.94, 0.73], [0.9, 0.82]],
        edges: [[0, 1], [1, 2]],
      },
    ],
  },
  {
    id: "wayfinder",
    label: "About journey",
    seed: 59,
    primary: "#394f9d",
    secondary: "#267eaa",
    accent: "#6b5eaa",
    core: "#d6e8ff",
    constellationColor: "#bfdbfe",
    mainCenter: [0.57, 0.43],
    mainScale: [0.39, 0.21],
    mainAngle: -0.36,
    blueCenter: [0.34, 0.68],
    secondaryCenter: [0.85, 0.23],
    accentCenter: [0.18, 0.12],
    starDensity: 1.04,
    starColors: ["#ffffff", "#bfdbfe", "#a5f3fc", "#c4b5fd", "#93c5fd"],
    constellations: [
      {
        points: [[0.12, 0.56], [0.18, 0.48], [0.26, 0.51], [0.3, 0.61], [0.38, 0.58]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 3]],
      },
      {
        points: [[0.62, 0.14], [0.68, 0.08], [0.76, 0.13], [0.82, 0.22]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
      {
        points: [[0.61, 0.73], [0.67, 0.65], [0.76, 0.69], [0.81, 0.79], [0.74, 0.87]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
    ],
  },
  {
    id: "archive",
    label: "Resume",
    seed: 67,
    primary: "#6351a8",
    secondary: "#315c9b",
    accent: "#795bb4",
    core: "#e5ddff",
    constellationColor: "#c4b5fd",
    mainCenter: [0.4, 0.42],
    mainScale: [0.42, 0.17],
    mainAngle: 0.68,
    blueCenter: [0.73, 0.3],
    secondaryCenter: [0.78, 0.75],
    accentCenter: [0.18, 0.82],
    starDensity: 0.86,
    starColors: ["#ffffff", "#ddd6fe", "#c4b5fd", "#bfdbfe", "#a5f3fc"],
    constellations: [
      {
        points: [[0.1, 0.16], [0.17, 0.22], [0.24, 0.18], [0.29, 0.27], [0.36, 0.25]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
      },
      {
        points: [[0.62, 0.54], [0.67, 0.46], [0.75, 0.48], [0.79, 0.58], [0.73, 0.66]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
      {
        points: [[0.31, 0.72], [0.37, 0.66], [0.43, 0.72], [0.48, 0.65]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
    ],
  },
  {
    id: "knowledge",
    label: "Skills",
    seed: 89,
    primary: "#236e82",
    secondary: "#256da9",
    accent: "#367b91",
    core: "#c8f7ff",
    constellationColor: "#67e8f9",
    mainCenter: [0.57, 0.56],
    mainScale: [0.47, 0.18],
    mainAngle: -0.72,
    blueCenter: [0.28, 0.27],
    secondaryCenter: [0.84, 0.58],
    accentCenter: [0.25, 0.87],
    starDensity: 1.18,
    starColors: ["#ffffff", "#a5f3fc", "#67e8f9", "#93c5fd", "#c4b5fd"],
    constellations: [
      {
        points: [[0.1, 0.25], [0.17, 0.17], [0.24, 0.22], [0.28, 0.31], [0.36, 0.29], [0.4, 0.38]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 4]],
      },
      {
        points: [[0.61, 0.17], [0.67, 0.11], [0.75, 0.15], [0.79, 0.24], [0.72, 0.31]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
      {
        points: [[0.58, 0.69], [0.64, 0.62], [0.71, 0.66], [0.77, 0.75], [0.71, 0.84]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
    ],
  },
  {
    id: "horizon",
    label: "Contact",
    seed: 113,
    primary: "#75458f",
    secondary: "#365eaa",
    accent: "#b0528c",
    core: "#f0d5ff",
    constellationColor: "#e9d5ff",
    mainCenter: [0.71, 0.48],
    mainScale: [0.39, 0.19],
    mainAngle: 0.35,
    blueCenter: [0.36, 0.28],
    secondaryCenter: [0.14, 0.72],
    accentCenter: [0.86, 0.83],
    starDensity: 0.96,
    starColors: ["#ffffff", "#f0abfc", "#c4b5fd", "#93c5fd", "#a5f3fc"],
    constellations: [
      {
        points: [[0.1, 0.22], [0.17, 0.15], [0.24, 0.2], [0.28, 0.3]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
      {
        points: [[0.58, 0.58], [0.64, 0.49], [0.73, 0.52], [0.8, 0.62], [0.75, 0.72]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
      },
      {
        points: [[0.34, 0.84], [0.4, 0.77], [0.47, 0.82], [0.53, 0.75]],
        edges: [[0, 1], [1, 2], [2, 3]],
      },
    ],
  },
];

const PROFILE_BY_ID = new Map(ENVIRONMENTS.map((environment) => [environment.id, environment]));
const WARP_STAR_COLORS = [...new Set(ENVIRONMENTS.flatMap((environment) => environment.starColors))];

/* ============================================================================
 * WEBGL NEBULA SHADER
 *
 * The original procedural-noise / filament treatment is retained. Uniforms
 * let each section move the cloud structure and shift its color palette.
 * Each environment is rendered once into a cached offscreen canvas; the
 * animation loop only crossfades cached textures.
 * ============================================================================ */
const SHADER = `
precision highp float;
uniform vec2 size;
uniform float dpr;
uniform vec3 primaryColor;
uniform vec3 secondaryColor;
uniform vec3 accentColor;
uniform vec3 coreColor;
uniform vec2 mainCenter;
uniform vec2 mainScale;
uniform float mainAngle;
uniform vec2 blueCenter;
uniform vec2 secondaryCenter;
uniform vec2 accentCenter;
uniform float profileSeed;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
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
  float seed = profileSeed;
  vec2 w = vec2(fbm(p + 1.7 + seed), fbm(p + 8.3 - seed));
  float gas = fbm(p + w * 1.6 + seed * 0.7);
  float tex = fbm(p * 2.0 + w * 1.5 + 11.0 + seed);
  float fil = ridge(p * 1.4 + w * 2.2 - seed * 0.35);

  vec3 sky = vec3(0.008, 0.007, 0.027);
  sky += secondaryColor * smoothstep(0.35, 0.8, fbm(p * 0.6 + 5.0 + seed)) * 0.075;
  sky += primaryColor * smoothstep(0.4, 0.8, fbm(p * 0.8 + 30.0 - seed)) * 0.045;

  vec3 neb = vec3(0.0);
  float m1 = patch(uv, mainCenter, mainScale, mainAngle, w);
  float core = patch(uv, mainCenter + vec2(0.0, 0.015), mainScale * vec2(0.28, 0.42), mainAngle, w);
  float blue = patch(uv, blueCenter, mainScale * vec2(0.52, 0.68), mainAngle - 0.18, w);
  neb += primaryColor * m1 * (0.25 + 0.85 * tex);
  neb += secondaryColor * blue * (0.3 + tex);
  neb += mix(primaryColor, accentColor, 0.38) * pow(fil, 2.0) * m1 * 0.48;
  neb += coreColor * core * (0.35 + 0.85 * tex) * 0.52;

  float dust = smoothstep(0.48, 0.66, fbm(p * 3.0 + w * 2.5 + 4.0 + seed));
  neb *= 1.0 - dust * m1 * 0.78;

  float m2 = patch(uv, secondaryCenter, mainScale * vec2(0.42, 0.72), 0.6 + mainAngle * 0.35, w);
  neb += accentColor * m2 * pow(fil, 1.5) * 0.82;
  neb += primaryColor * m2 * tex * 0.36;

  float m3 = patch(uv, blueCenter + vec2(-0.08, 0.02), mainScale * vec2(0.25, 0.78), 1.2 + mainAngle * 0.2, w);
  neb += secondaryColor * m3 * gas * 0.42;

  float m4 = patch(uv, accentCenter, mainScale * vec2(0.46, 0.3), -0.6 + mainAngle * 0.3, w);
  neb += mix(accentColor, secondaryColor, 0.2) * m4 * smoothstep(0.35, 0.7, gas) * 0.5;

  float m5 = patch(uv, vec2(1.0 - accentCenter.x * 0.22, 0.88 - accentCenter.y * 0.15), mainScale * vec2(0.54, 0.36), -0.5 - mainAngle * 0.25, w);
  neb += mix(accentColor, secondaryColor, tex) * m5 * pow(fil, 1.5) * 0.48;

  float m6 = patch(uv, vec2(0.94 - blueCenter.x * 0.1, 0.58 + secondaryCenter.y * 0.04), mainScale * vec2(0.22, 0.58), -0.3, w);
  neb += secondaryColor * m6 * tex * 0.34;

  float nm = clamp(m1 + m2 + m3 + m4 + m5 + m6, 0.0, 1.0);
  float detail = fbm(p * 6.0 + w * 3.0 + 40.0 + seed);
  float grain = ridge(p * 5.0 + w * 3.0 + 60.0 - seed);
  neb *= mix(1.0, 0.5 + 1.1 * detail, nm * 0.85);
  neb += mix(coreColor, accentColor, 0.35) * pow(grain, 3.0) * nm * 0.22;

  vec3 col = sky + neb * 0.60;
  col = pow(max(col, 0.0), vec3(1.14));

  vec2 cell1 = floor(gl_FragCoord.xy / (2.6 * dpr));
  vec2 off1 = fract(gl_FragCoord.xy / (2.6 * dpr)) - 0.5;
  float s1 = step(0.9945, hash(cell1 + seed));
  float star1 = s1 * (1.0 - smoothstep(0.05, 0.48, length(off1))) * (0.25 + 0.75 * hash(cell1 + 7.1 + seed));
  star1 *= 1.0 - clamp(nm * 0.75 + dust * m1 * 0.65, 0.0, 0.88);

  vec2 cell2 = floor(gl_FragCoord.xy / (2.0 * dpr) + 17.3 + seed);
  vec2 off2 = fract(gl_FragCoord.xy / (2.0 * dpr) + 17.3 + seed) - 0.5;
  float clusterMask = clamp(m1 * 1.15 + m5 * 0.55, 0.0, 1.0) * (1.0 - dust * 0.72);
  float s2 = step(0.996 - clusterMask * 0.015, hash(cell2));
  float star2 = s2 * (1.0 - smoothstep(0.05, 0.46, length(off2))) * (0.3 + 0.7 * hash(cell2 + 13.7)) * clusterMask;
  vec3 clusterTint = mix(mix(vec3(0.72, 0.92, 1.0), coreColor, 0.35), vec3(0.96, 0.74, 1.0), hash(cell2 + 3.3));
  col += (vec3(0.88, 0.94, 1.0) * star1 + clusterTint * star2) * 0.75;
  col *= mix(0.78, 1.0, smoothstep(0.08, 0.52, uv.x));
  gl_FragColor = vec4(col, 1.0);
}`;

const randBetween = (min: number, max: number, random = Math.random) =>
  min + random() * (max - min);

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function hexToRgb(color: string): [number, number, number] {
  const hex = color.replace("#", "");
  const normalized = hex.length === 3
    ? hex.split("").map((part) => part + part).join("")
    : hex;
  const value = Number.parseInt(normalized, 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function hexToRgba(color: string, alpha: number) {
  const [red, green, blue] = hexToRgb(color).map((channel) => Math.round(channel * 255));
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - clamp01(value), 3);
}

function createFallbackNebula(width: number, height: number, dpr: number, profile: NebulaProfile) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = "#050311";
  ctx.fillRect(0, 0, w, h);

  const [cx, cy] = profile.mainCenter;
  const [sx, sy] = profile.mainScale;
  const gradient = ctx.createRadialGradient(cx * w, cy * h, 0, cx * w, cy * h, Math.max(sx * w, sy * h) * 1.5);
  gradient.addColorStop(0, `${profile.core}88`);
  gradient.addColorStop(0.3, `${profile.primary}66`);
  gradient.addColorStop(0.68, `${profile.secondary}33`);
  gradient.addColorStop(1, "#05031100");
  ctx.save();
  ctx.translate(cx * w, cy * h);
  ctx.rotate(profile.mainAngle);
  ctx.scale(1, Math.max(0.25, sy / sx));
  ctx.translate(-cx * w, -cy * h);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  const [ax, ay] = profile.secondaryCenter;
  const side = ctx.createRadialGradient(ax * w, ay * h, 0, ax * w, ay * h, w * 0.32);
  side.addColorStop(0, `${profile.accent}55`);
  side.addColorStop(1, "#05031100");
  ctx.fillStyle = side;
  ctx.fillRect(0, 0, w, h);
  return canvas;
}

function createNebula(width: number, height: number, dpr: number, profile: NebulaProfile) {
  const source = document.createElement("canvas");
  const output = document.createElement("canvas");
  const w = (source.width = output.width = Math.max(1, Math.round(width * dpr)));
  const h = (source.height = output.height = Math.max(1, Math.round(height * dpr)));
  const out = output.getContext("2d");
  if (!out) return output;

  out.fillStyle = "#050311";
  out.fillRect(0, 0, w, h);

  const gl = source.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: true,
    powerPreference: "low-power",
  });
  if (!gl) return createFallbackNebula(width, height, dpr, profile);

  const vertexShader = gl.createShader(gl.VERTEX_SHADER);
  const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  if (!vertexShader || !fragmentShader) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return createFallbackNebula(width, height, dpr, profile);
  }

  gl.shaderSource(vertexShader, "attribute vec2 v; void main(){ gl_Position = vec4(v, 0.0, 1.0); }");
  gl.shaderSource(fragmentShader, SHADER);
  gl.compileShader(vertexShader);
  gl.compileShader(fragmentShader);

  const shadersValid = gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)
    && gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS);
  if (!shadersValid) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return createFallbackNebula(width, height, dpr, profile);
  }

  const program = gl.createProgram();
  if (!program) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return createFallbackNebula(width, height, dpr, profile);
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.bindAttribLocation(program, 0, "v");
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return createFallbackNebula(width, height, dpr, profile);
  }

  gl.viewport(0, 0, w, h);
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  if (buffer) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  const set2 = (name: string, value: Point) => {
    const location = gl.getUniformLocation(program, name);
    if (location) gl.uniform2f(location, value[0], value[1]);
  };
  const set3 = (name: string, value: string) => {
    const location = gl.getUniformLocation(program, name);
    if (location) gl.uniform3f(location, ...hexToRgb(value));
  };
  const set1 = (name: string, value: number) => {
    const location = gl.getUniformLocation(program, name);
    if (location) gl.uniform1f(location, value);
  };

  set2("size", [w, h]);
  set1("dpr", dpr);
  set3("primaryColor", profile.primary);
  set3("secondaryColor", profile.secondary);
  set3("accentColor", profile.accent);
  set3("coreColor", profile.core);
  set2("mainCenter", profile.mainCenter);
  set2("mainScale", profile.mainScale);
  set1("mainAngle", profile.mainAngle);
  set2("blueCenter", profile.blueCenter);
  set2("secondaryCenter", profile.secondaryCenter);
  set2("accentCenter", profile.accentCenter);
  set1("profileSeed", profile.seed * 0.013);

  gl.drawArrays(gl.TRIANGLES, 0, 3);
  out.drawImage(source, 0, 0);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return output;
}

function generateStarField(width: number, height: number, profile: NebulaProfile): StarField {
  const random = createSeededRandom(profile.seed * 7919);
  const area = width * height;
  const staticCount = Math.min(
    CONFIG.MAX_STATIC_STARS,
    Math.floor((area / CONFIG.STATIC_STAR_DENSITY) * profile.starDensity),
  );
  const twinkleCount = Math.min(
    CONFIG.MAX_TWINKLE_STARS,
    Math.floor((area / CONFIG.TWINKLE_STAR_DENSITY) * profile.starDensity),
  );

  const staticStars = Array.from({ length: staticCount }, (): StaticStar => {
    const depth = random() ** 1.6;
    return {
      x: random() * width,
      y: random() * height,
      r: 0.35 + depth * 1.45,
      depth: 0.12 + depth * 0.95,
      alpha: 0.28 + depth * 0.62,
      color: profile.starColors[Math.floor(random() * profile.starColors.length)],
    };
  });

  const twinkleStars = Array.from({ length: twinkleCount }, (): TwinkleStar => {
    const flashDuration = randBetween(CONFIG.TWINKLE_MIN_DURATION, CONFIG.TWINKLE_MAX_DURATION, random);
    const cooldownDuration = randBetween(CONFIG.TWINKLE_MIN_COOLDOWN, CONFIG.TWINKLE_MAX_COOLDOWN, random);
    return {
      x: random() * width,
      y: random() * height,
      r: randBetween(0.9, 1.8, random),
      depth: randBetween(0.25, 1.0, random),
      color: profile.starColors[Math.floor(random() * profile.starColors.length)],
      timer: random() * (flashDuration + cooldownDuration),
      flashDuration,
      cooldownDuration,
    };
  });

  return { staticStars, twinkleStars };
}

function nebulaDensityAt(nx: number, ny: number, profile: NebulaProfile) {
  const dx = (nx - profile.mainCenter[0]) / Math.max(profile.mainScale[0] * 0.84, 0.08);
  const dy = (ny - profile.mainCenter[1]) / Math.max(profile.mainScale[1] * 1.16, 0.06);
  return Math.exp(-(dx * dx + dy * dy));
}

function generateWarpStars(width: number, height: number): WarpStar[] {
  const random = createSeededRandom(20261215);
  const count = width < 768 ? CONFIG.WARP_STAR_COUNT_MOBILE : CONFIG.WARP_STAR_COUNT_DESKTOP;

  return Array.from({ length: count }, (): WarpStar => ({
    x: random() * width,
    y: random() * height,
    depth: 0.24 + random() * 0.76,
    radius: 0.45 + random() * 1.15,
    color: WARP_STAR_COLORS[Math.floor(random() * WARP_STAR_COLORS.length)],
    phase: random(),
  }));
}

interface ScrollDrivenTransition {
  fromId: string;
  toId: string;
  progress: number;
  isTransitioning: boolean;
  preloadId: string | null;
}

interface EnvironmentStop {
  profileId: string;
  top: number;
}

function getEnvironmentIdForSection(section: HTMLElement, index: number): string {
  // Home is intentionally mapped by its actual rendered order:
  // Hero -> About Preview -> Featured Projects -> About -> Resume -> Skills -> Contact.
  if (index === 0) return "origin";
  if (index === 1) return "discovery";

  const label = (section.getAttribute("aria-label") ?? "").trim().toLowerCase();
  if (label.includes("featured project")) return "frontier";
  if (label.includes("about")) return "wayfinder";
  if (label.includes("resume")) return "archive";
  if (label.includes("technolog") || label.includes("skill")) return "knowledge";
  if (label.includes("contact")) return "horizon";

  return "origin";
}

function staticTransition(profileId: string, preloadId: string | null = null): ScrollDrivenTransition {
  return {
    fromId: profileId,
    toId: profileId,
    progress: 1,
    isTransitioning: false,
    preloadId,
  };
}

/**
 * Returns a transition state derived solely from the current document scroll.
 * The same scroll position always produces the same environment and progress,
 * so reversing direction naturally rewinds the warp rather than starting a
 * second timed animation.
 */
function getScrollDrivenTransition(prefersReducedMotion: boolean): ScrollDrivenTransition {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith("/projects")) return staticTransition("frontier");

  const main = document.getElementById("main-content");
  if (!main) return staticTransition("origin");

  const sections = Array.from(main.children).filter(
    (element): element is HTMLElement =>
      element instanceof HTMLElement && element.tagName === "SECTION",
  );
  if (sections.length === 0) return staticTransition("origin");

  const scrollY = window.scrollY;
  const viewportHeight = Math.max(1, window.innerHeight);
  const stops: EnvironmentStop[] = sections.map((section, index) => ({
    profileId: getEnvironmentIdForSection(section, index),
    top: section.getBoundingClientRect().top + scrollY,
  }));

  // Reduced-motion users get a clean environment switch at the midpoint,
  // without zoom, streaks, pulses, or a crossfade animation.
  if (prefersReducedMotion) {
    const activationLine = scrollY + viewportHeight * 0.42;
    let active = stops[0].profileId;
    for (let index = 1; index < stops.length; index++) {
      if (stops[index].top <= activationLine) active = stops[index].profileId;
      else break;
    }
    return staticTransition(active);
  }

  let currentProfileId = stops[0].profileId;

  for (let index = 1; index < stops.length; index++) {
    const current = stops[index];
    const previous = stops[index - 1];
    const next = stops[index + 1];

    const previousGap = Math.max(1, current.top - previous.top);
    const nextGap = Math.max(1, next ? next.top - current.top : viewportHeight * 2);

    // Start while the destination section is entering the viewport and finish
    // shortly after its top approaches the upper part of the screen. Each side
    // is capped by its neighboring section gap so adjacent transitions cannot
    // overlap, even when a section is unusually short.
    const lead = Math.min(
      viewportHeight * CONFIG.WARP_SCROLL_LEAD_VIEWPORTS,
      previousGap * 0.62,
    );
    const tail = Math.min(
      viewportHeight * CONFIG.WARP_SCROLL_TAIL_VIEWPORTS,
      nextGap * 0.18,
    );
    const start = Math.max(0, current.top - lead);
    const end = Math.max(start + 1, current.top - tail);

    if (scrollY < start) {
      const shouldPrewarm = scrollY >= start - viewportHeight * CONFIG.WARP_PREWARM_VIEWPORTS;
      return staticTransition(currentProfileId, shouldPrewarm ? current.profileId : null);
    }

    if (scrollY <= end) {
      return {
        fromId: currentProfileId,
        toId: current.profileId,
        progress: clamp01((scrollY - start) / (end - start)),
        isTransitioning: true,
        preloadId: current.profileId,
      };
    }

    currentProfileId = current.profileId;
  }

  return staticTransition(stops[stops.length - 1].profileId);
}

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = createStarSprites(ENVIRONMENTS.flatMap((environment) => environment.starColors));
    const mouse = { x: -999, y: -999 };
    const shift = { x: 0, y: 0 };
    const mouseLinks: [number, number, number][] = [];
    const nebulaCache = new Map<string, HTMLCanvasElement>();
    const starFields = new Map<string, StarField>();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let lastTime = performance.now();
    let scrollTransition: ScrollDrivenTransition = staticTransition("origin");
    let warpStars: WarpStar[] = [];

    const line = (a: Point, b: Point, alpha: number, color = "#bae6fd") => {
      if (alpha <= 0.005) return;
      ctx.strokeStyle = hexToRgba(color, alpha);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    };

    const dot = (x: number, y: number, radius: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const starGlow = (x: number, y: number, radius: number, color: string) => {
      const sprite = sprites.get(color);
      if (!sprite) return dot(x, y, radius, color);
      const diameter = radius * 2 * CONFIG.STAR_GLOW_SIZE;
      ctx.drawImage(sprite, x - diameter * 0.5, y - diameter * 0.5, diameter, diameter);
    };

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

    const queueMouseLink = (x: number, y: number, visibility: number, layerOpacity: number) => {
      if (mouse.x < 0 || mouse.y < 0 || layerOpacity <= 0.005) return;
      const distance = Math.hypot(x - mouse.x, y - mouse.y);
      if (distance < CONFIG.MOUSE_CONNECT_RADIUS) {
        const strength = (1 - distance / CONFIG.MOUSE_CONNECT_RADIUS) * visibility;
        mouseLinks.push([x, y, strength * CONFIG.MOUSE_LINE_MAX_ALPHA * layerOpacity]);
      }
    };

    const getTexture = (profileId: string) => {
      const cached = nebulaCache.get(profileId);
      if (cached) return cached;
      const profile = PROFILE_BY_ID.get(profileId) ?? ENVIRONMENTS[0];
      const texture = createNebula(width + CONFIG.PAD * 2, height + CONFIG.PAD * 2, dpr, profile);
      nebulaCache.set(profileId, texture);
      return texture;
    };

    const getStarField = (profileId: string) => {
      const cached = starFields.get(profileId);
      if (cached) return cached;
      const profile = PROFILE_BY_ID.get(profileId) ?? ENVIRONMENTS[0];
      const field = generateStarField(width, height, profile);
      starFields.set(profileId, field);
      return field;
    };


    const drawNebula = (
      profileId: string,
      opacity: number,
      time: number,
      warpIntensity = 0,
      destination = false,
    ) => {
      if (opacity <= 0.001) return;
      const texture = getTexture(profileId);
      const x = -CONFIG.PAD + shift.x * CONFIG.NEBULA_PARALLAX_RATIO + Math.sin(time * 0.07) * 8;
      const y = -CONFIG.PAD + shift.y * CONFIG.NEBULA_PARALLAX_RATIO + Math.cos(time * 0.05) * 6;

      // A restrained camera push gives the clouds a sense of depth without
      // replacing their existing procedural texture or changing their palette.
      const zoom = 1 + warpIntensity * CONFIG.WARP_MAX_ZOOM * (destination ? 0.82 : 1);
      const verticalStretch = 1 + warpIntensity * CONFIG.WARP_MAX_VERTICAL_STRETCH;
      const rotation = warpIntensity * (destination ? -0.009 : 0.009);

      ctx.save();
      ctx.globalAlpha = opacity;
      if (warpIntensity > 0.001) {
        ctx.translate(width * 0.5, height * 0.5);
        ctx.rotate(rotation);
        ctx.scale(zoom, zoom * verticalStretch);
        ctx.translate(-width * 0.5, -height * 0.5);
      }
      ctx.drawImage(texture, x, y, width + CONFIG.PAD * 2, height + CONFIG.PAD * 2);
      ctx.restore();
    };

    const drawStarField = (
      profileId: string,
      opacity: number,
      time: number,
      dt: number,
      starVisibility = 1,
    ) => {
      const layerOpacity = opacity * starVisibility;
      if (layerOpacity <= 0.001) return;
      const field = getStarField(profileId);
      const profile = PROFILE_BY_ID.get(profileId) ?? ENVIRONMENTS[0];

      ctx.globalCompositeOperation = "lighter";
      for (const star of field.staticStars) {
        const driftX = CONFIG.STATIC_STAR_DRIFT
          ? (time * star.depth * CONFIG.STATIC_STAR_DRIFT) % width
          : 0;
        const driftY = CONFIG.STATIC_STAR_DRIFT
          ? (time * star.depth * CONFIG.STATIC_STAR_DRIFT * 0.5) % height
          : 0;
        const x = ((star.x + driftX) % width) + shift.x * star.depth;
        const y = (((star.y - driftY) % height + height) % height) + shift.y * star.depth;
        const depthFactor = Math.max(0, 1 - star.depth * 1.35);
        const veil = 1 - nebulaDensityAt(x / width, y / height, profile) * depthFactor * CONFIG.NEBULA_VEIL_STRENGTH;
        const shimmer = 0.86 + 0.14 * Math.sin(time * 6 + star.x);

        ctx.globalAlpha = Math.min(1, star.alpha * shimmer * veil * CONFIG.STATIC_STAR_BRIGHTNESS * layerOpacity);
        starGlow(x, y, star.r, star.color);
        queueMouseLink(x, y, Math.max(0.35, veil), layerOpacity);
      }

      for (const star of field.twinkleStars) {
        if (!prefersReducedMotion) {
          star.timer += dt;
          const totalCycle = star.flashDuration + star.cooldownDuration;
          if (star.timer >= totalCycle) {
            star.timer %= totalCycle;
            star.x = Math.random() * width;
            star.y = Math.random() * height;
            star.flashDuration = randBetween(CONFIG.TWINKLE_MIN_DURATION, CONFIG.TWINKLE_MAX_DURATION);
            star.cooldownDuration = randBetween(CONFIG.TWINKLE_MIN_COOLDOWN, CONFIG.TWINKLE_MAX_COOLDOWN);
          }
        }

        if (star.timer < star.flashDuration) {
          const progress = star.timer / star.flashDuration;
          const intensity = Math.pow(Math.sin(Math.PI * progress), 2.2);
          const x = star.x + shift.x * star.depth;
          const y = star.y + shift.y * star.depth;

          ctx.globalAlpha = Math.min(1, intensity * CONFIG.TWINKLE_STAR_BRIGHTNESS * layerOpacity);
          starGlow(x, y, star.r * (0.75 + 0.55 * intensity), star.color);

          if (intensity > CONFIG.TWINKLE_FLARE_THRESHOLD) {
            const flare = (intensity - CONFIG.TWINKLE_FLARE_THRESHOLD) * 14 * star.r;
            sparkleCross(x, y, flare, star.color);
          }
          queueMouseLink(x, y, intensity, layerOpacity);
        }
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = layerOpacity * Math.min(1, CONFIG.CONSTELLATION_BRIGHTNESS);
      ctx.lineWidth = CONFIG.MOUSE_LINE_WIDTH;

      const constellations = width < 768 ? profile.constellations.slice(-2) : profile.constellations;
      for (let index = 0; index < constellations.length; index++) {
        const constellation = constellations[index];
        const points = constellation.points.map(([px, py], pointIndex): Point => [
          px * width + shift.x + Math.sin(time * 0.3 + pointIndex + index) * 3,
          py * height + shift.y + Math.cos(time * 0.25 + pointIndex * 2) * 3,
        ]);
        for (const [a, b] of constellation.edges) {
          line(points[a], points[b], 0.26, profile.constellationColor);
        }
        points.forEach(([x, y], pointIndex) => {
          ctx.fillStyle = hexToRgba(profile.constellationColor, 0.13);
          ctx.beginPath();
          ctx.arc(x, y, 5.5, 0, Math.PI * 2);
          ctx.fill();
          dot(x, y, pointIndex % 2 ? 1.5 : 2.1, profile.constellationColor);
          queueMouseLink(x, y, 0.9, layerOpacity);
        });
      }

      ctx.globalAlpha = 1;
    };

    const drawWarpField = (progress: number, intensity: number, time: number) => {
      if (intensity <= 0.004 || warpStars.length === 0) return;

      const centerX = width * CONFIG.WARP_VANISHING_POINT[0];
      const centerY = height * CONFIG.WARP_VANISHING_POINT[1];
      const travel = easeOutCubic(progress);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (const star of warpStars) {
        // Small per-star phase offsets keep the field organic rather than
        // making every streak accelerate in perfect synchrony.
        const localTravel = clamp01(travel + (star.phase - 0.5) * 0.12);
        const expansion = 1 + localTravel * 0.43 * star.depth;
        const x = centerX + (star.x - centerX) * expansion;
        const y = centerY + (star.y - centerY) * expansion;
        const dx = x - centerX;
        const dy = y - centerY;
        const distance = Math.hypot(dx, dy);
        if (distance < 2) continue;

        const directionX = dx / distance;
        const directionY = dy / distance;
        const streakLength = Math.min(
          CONFIG.WARP_MAX_STREAK_LENGTH,
          5 + Math.pow(localTravel, 1.55) * (14 + star.depth * CONFIG.WARP_MAX_STREAK_LENGTH),
        );
        const trailX = x - directionX * streakLength;
        const trailY = y - directionY * streakLength;
        const shimmer = 0.84 + 0.16 * Math.sin(time * 7.5 + star.phase * 19);
        const alpha = intensity * shimmer * (0.13 + star.depth * 0.45);

        ctx.strokeStyle = hexToRgba(star.color, alpha);
        ctx.lineWidth = 0.35 + star.depth * 1.15;
        ctx.beginPath();
        ctx.moveTo(trailX, trailY);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = hexToRgba("#ffffff", alpha * 0.9);
        ctx.beginPath();
        ctx.arc(x, y, star.radius * (0.55 + intensity * 0.55), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawArrivalPulse = (progress: number) => {
      const pulse = smoothstep(0.68, 0.84, progress) * (1 - smoothstep(0.9, 1, progress));
      if (pulse <= 0.002) return;

      const centerX = width * CONFIG.WARP_VANISHING_POINT[0];
      const centerY = height * CONFIG.WARP_VANISHING_POINT[1];
      const radius = Math.min(width, height) * (0.08 + smoothstep(0.68, 0.94, progress) * 0.44);
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      gradient.addColorStop(0, `rgba(224, 242, 254, ${pulse * 0.095})`);
      gradient.addColorStop(0.32, `rgba(125, 211, 252, ${pulse * 0.052})`);
      gradient.addColorStop(1, "rgba(125, 211, 252, 0)");

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // A faint expanding arrival ring adds a lens-like sense of emergence.
      ctx.strokeStyle = hexToRgba("#bae6fd", pulse * 0.14);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.88, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const draw = (now: number) => {
      const time = now / 1000;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      mouseLinks.length = 0;

      const targetX = mouse.x < 0 ? 0 : (mouse.x / width - 0.5) * -CONFIG.PARALLAX_STRENGTH;
      const targetY = mouse.y < 0 ? 0 : (mouse.y / height - 0.5) * -CONFIG.PARALLAX_STRENGTH;
      shift.x += (targetX - shift.x) * 0.05;
      shift.y += (targetY - shift.y) * 0.05;

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#050311";
      ctx.fillRect(0, 0, width, height);

      const transition = scrollTransition;
      const isTransitioning = transition.isTransitioning && !prefersReducedMotion;

      // Progress is scrubbed directly by scroll position. It can move forward
      // or backward without timers, section-change races, or direction locks.
      const environmentMix = isTransitioning
        ? smoothstep(0.34, 0.96, transition.progress)
        : 1;
      const acceleration = isTransitioning
        ? smoothstep(0.025, 0.36, transition.progress)
        : 0;
      const deceleration = isTransitioning
        ? 1 - smoothstep(0.72, 0.995, transition.progress)
        : 0;
      const warpIntensity = isTransitioning
        ? Math.min(1, acceleration * deceleration * 1.08)
        : 0;
      const starVisibility = 1 - warpIntensity * CONFIG.WARP_NORMAL_STAR_DIMMING;

      if (isTransitioning) {
        drawNebula(transition.fromId, 1 - environmentMix, time, warpIntensity, false);
        drawNebula(transition.toId, environmentMix, time, warpIntensity * 0.84, true);
        drawStarField(transition.fromId, 1 - environmentMix, time, dt, starVisibility);
        drawStarField(transition.toId, environmentMix, time, dt, starVisibility);
      } else {
        drawNebula(transition.toId, 1, time);
        drawStarField(transition.toId, 1, time, dt);
      }

      if (isTransitioning) {
        drawWarpField(transition.progress, warpIntensity, time);
        drawArrivalPulse(transition.progress);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.lineWidth = CONFIG.MOUSE_LINE_WIDTH;
      for (const [starX, starY, alpha] of mouseLinks) {
        line([starX, starY], [mouse.x, mouse.y], alpha);
      }

      if (!prefersReducedMotion) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      if (nextWidth === width && Math.abs(nextHeight - height) < 120) return;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Nebula textures are viewport-sized, so rebuild them after a real resize.
      nebulaCache.clear();
      starFields.clear();
      warpStars = generateWarpStars(width, height);
      scrollTransition = getScrollDrivenTransition(prefersReducedMotion);
      getTexture(scrollTransition.toId);
      getStarField(scrollTransition.toId);
      if (scrollTransition.isTransitioning) {
        getTexture(scrollTransition.fromId);
        getStarField(scrollTransition.fromId);
      }
      if (scrollTransition.preloadId) getTexture(scrollTransition.preloadId);

      cancelAnimationFrame(frame);
      lastTime = performance.now();
      draw(lastTime);
    };

    const updateScrollTransition = () => {
      const next = getScrollDrivenTransition(prefersReducedMotion);
      scrollTransition = next;

      // Keep the two visible textures ready. A small look-ahead prewarms the
      // next destination before the user reaches its transition window.
      getTexture(next.toId);
      getStarField(next.toId);
      if (next.isTransitioning) {
        getTexture(next.fromId);
        getStarField(next.fromId);
      }
      if (next.preloadId) {
        getTexture(next.preloadId);
        getStarField(next.preloadId);
      }

      // The RAF loop reads the same state continuously. With reduced motion,
      // no RAF loop runs, so redraw once for each scroll/layout update.
      if (prefersReducedMotion) draw(performance.now());
    };

    const scheduleEnvironmentUpdate = () => updateScrollTransition();

    const move = (event: PointerEvent) => {
      if (prefersReducedMotion || event.pointerType === "touch") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const leave = () => {
      mouse.x = mouse.y = -999;
    };

    // The home page uses semantic section labels. This keeps the background
    // independent from the section components and avoids changing their markup.
    scrollTransition = getScrollDrivenTransition(prefersReducedMotion);
    resize();
    updateScrollTransition();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", scheduleEnvironmentUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleEnvironmentUpdate);
    window.addEventListener("popstate", scheduleEnvironmentUpdate);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);

    // React Router swaps page content without a native popstate event on every
    // navigation. Observe the main content so route changes are picked up too.
    const mainContent = document.getElementById("main-content");
    const contentObserver = mainContent
      ? new MutationObserver(scheduleEnvironmentUpdate)
      : null;
    contentObserver?.observe(mainContent!, { childList: true, subtree: true });
    const layoutObserver = mainContent && typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(scheduleEnvironmentUpdate)
      : null;
    if (mainContent) layoutObserver?.observe(mainContent);

    // Pre-warm the most likely next destination after the first paint. This
    // keeps the first Home -> About transition from compiling its shader while
    // the user is already scrolling.
    const warmAboutTimer = window.setTimeout(() => {
      if (width > 0 && !nebulaCache.has("discovery")) getTexture("discovery");
    }, 1200);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(warmAboutTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scheduleEnvironmentUpdate);
      window.removeEventListener("hashchange", scheduleEnvironmentUpdate);
      window.removeEventListener("popstate", scheduleEnvironmentUpdate);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      contentObserver?.disconnect();
      layoutObserver?.disconnect();
      nebulaCache.clear();
      starFields.clear();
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

function createStarSprites(colors: string[]) {
  const sprites = new Map<string, HTMLCanvasElement>();
  const size = 32;
  const half = size / 2;

  for (const color of new Set(colors)) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    if (!context) continue;

    const gradient = context.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.24, color);
    gradient.addColorStop(0.55, `${color}44`);
    gradient.addColorStop(1, `${color}00`);
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);

    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(half, half, 2.2, 0, Math.PI * 2);
    context.fill();
    sprites.set(color, canvas);
  }
  return sprites;
}
