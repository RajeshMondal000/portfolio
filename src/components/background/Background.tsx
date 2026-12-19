import { useEffect, useRef } from "react";

import { warpSpeed } from "./warp";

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

  /* Featured-projects star mesh: real background stars behind the description link up like the cursor links do */
  MESH_NEIGHBORS: 3, // each star links to this many nearest stars (2-4)
  MESH_MAX_DISTANCE: 170, // px: stars further apart than this are never linked
  MESH_LINE_MAX_ALPHA: 0.2, // brightness of the mesh (0 to 1), keep low for a light mesh
  MESH_LINE_WIDTH: 0.7, // line thickness in px
  MESH_BUILD_SECONDS: 1.3, // time for the mesh to connect up

  WARP_STAR_COUNT_DESKTOP: 620,
  WARP_STAR_COUNT_MOBILE: 260,
  WARP_NORMAL_STAR_DIMMING: 0.6,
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
    constellationColor: "#a5f3fc",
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
        // Lower-right empty area (kept clear of the hero text in the centre)
        points: [[0.82, 0.5], [0.87, 0.57], [0.93, 0.52], [0.9, 0.66], [0.84, 0.72]],
        edges: [[0, 1], [1, 2], [1, 3], [3, 4]],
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
    starColors: ["#ffffff", "#c4b5fd", "#67e8f9", "#a5f3fc", "#c4b5fd"],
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
    constellationColor: "#a5f3fc",
    mainCenter: [0.57, 0.43],
    mainScale: [0.39, 0.21],
    mainAngle: -0.36,
    blueCenter: [0.34, 0.68],
    secondaryCenter: [0.85, 0.23],
    accentCenter: [0.18, 0.12],
    starDensity: 1.04,
    starColors: ["#ffffff", "#a5f3fc", "#a5f3fc", "#c4b5fd", "#67e8f9"],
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
    starColors: ["#ffffff", "#ddd6fe", "#c4b5fd", "#a5f3fc", "#a5f3fc"],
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
    starColors: ["#ffffff", "#c4b5fd", "#c4b5fd", "#67e8f9", "#a5f3fc"],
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

const rgbaPrefixCache = new Map<string, string>();
function hexToRgba(color: string, alpha: number) {
  let prefix = rgbaPrefixCache.get(color);
  if (!prefix) {
    const [red, green, blue] = hexToRgb(color).map((channel) => Math.round(channel * 255));
    prefix = `rgba(${red}, ${green}, ${blue}, `;
    rgbaPrefixCache.set(color, prefix);
  }
  return `${prefix}${alpha})`;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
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

function createNebula(width: number, height: number, fullDpr: number, profile: NebulaProfile) {
  // Soft gas does not need full resolution: render at a reduced scale and let
  // drawImage upscale it. The shader's star grid is scaled to match.
  const dpr = fullDpr * (fullDpr >= 1.5 ? 0.5 : 0.7);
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

interface SceneDrivenTransition {
  fromId: string;
  toId: string;
  progress: number;
  isTransitioning: boolean;
  preloadId: string | null;
  mode: "warp" | "morph";
}

interface CosmicWarpProgressDetail {
  fromId: string;
  toId: string;
  progress: number;
  isTransitioning: boolean;
  mode?: "warp" | "morph";
}

function staticTransition(profileId: string, preloadId: string | null = null): SceneDrivenTransition {
  return {
    fromId: profileId,
    toId: profileId,
    progress: 1,
    isTransitioning: false,
    preloadId,
    mode: "warp",
  };
}

/**
 * The homepage is now a sequence of isolated full-screen scenes. Its
 * navigator emits `cosmic-warp-progress` events; the background no longer
 * derives a transition from document scroll position.
 *
 * Non-home routes retain their route-specific destination environment.
 */
function getInitialEnvironmentId(): string {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith("/projects")) return "frontier";

  switch (window.location.hash.toLowerCase()) {
    case "#featured-projects":
      return "frontier";
    case "#about":
      return "discovery";
    case "#resume":
      return "archive";
    case "#contact":
      return "horizon";
    default:
      return "origin";
  }
}

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones: one nebula (Home) for every section. Warp events are ignored; the
    // background only crossfades slowly to another nebula now and then.
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const isMobile = () => mobileQuery.matches;
    const CYCLE_ORDER = ["origin", "discovery", "frontier", "wayfinder", "archive", "horizon"];
    const CYCLE_EVERY_MS = 45000;
    const CYCLE_FADE_MS = 5000;
    let lastInteract = 0;
    let lastDrawn = 0;
    let fade: null | { fromId: string; toId: string; start: number } = null;
    let cycleIndex = 0;
    const markInteract = () => {
      lastInteract = performance.now();
    };
    const sprites = createStarSprites(ENVIRONMENTS.flatMap((environment) => environment.starColors));
    const mouse = { x: -999, y: -999 };
    const shift = { x: 0, y: 0 };
    const mouseLinks: [number, number, number][] = [];
    // Stars inside the description area (set by the Featured Projects section via the "star-mesh" event)
    const meshStars: [number, number, number][] = [];
    const mesh = { rect: null as null | { l: number; t: number; r: number; b: number }, progress: 0 };
    const onMesh = (event: Event) => {
      const detail = (event as CustomEvent).detail ?? {};
      mesh.rect = detail.rect ?? null;
      if (detail.restart) mesh.progress = 0;
    };
    const nebulaCache = new Map<string, HTMLCanvasElement>();
    const starFields = new Map<string, StarField>();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let lastTime = performance.now();
    let sceneTransition: SceneDrivenTransition = staticTransition(
      isMobile() ? "origin" : getInitialEnvironmentId(),
    );
    let warpStars: WarpStar[] = [];
    // Adaptive quality: 1 = everything. Drops on slow devices, recovers when fast.
    let quality = 1;
    let avgFrame = 16.7;
    let meshLinks: { a: number; b: number; dist: number }[] = [];
    let meshCount = -1;
    let meshBuiltAt = -1;
    let arrivedAt = performance.now() / 1000;

    const line = (a: Point, b: Point, alpha: number, color = "#a5f3fc") => {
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
      const area = mesh.rect;
      if (area && x >= area.l && x <= area.r && y >= area.t && y <= area.b) {
        meshStars.push([x, y, Math.min(1, visibility) * layerOpacity]);
      }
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

    // Soft-edged copy, so a distant (scaled down) nebula shows no rectangle.
    const featherCache = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
    const feather = (source: HTMLCanvasElement) => {
      let soft = featherCache.get(source);
      if (soft) return soft;
      soft = document.createElement("canvas");
      soft.width = source.width;
      soft.height = source.height;
      const c = soft.getContext("2d")!;
      c.drawImage(source, 0, 0);
      c.globalCompositeOperation = "destination-in";
      c.scale(soft.width / 2, soft.height / 2);
      const g = c.createRadialGradient(1, 1, 0.4, 1, 1, 1);
      g.addColorStop(0, "#000");
      g.addColorStop(1, "#0000");
      c.fillStyle = g;
      c.fillRect(0, 0, 2, 2);
      featherCache.set(source, soft);
      return soft;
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
      zoom = 1,
      soft = 0,
    ) => {
      if (opacity <= 0.001) return;
      const full = getTexture(profileId);
      const x = -CONFIG.PAD + shift.x * CONFIG.NEBULA_PARALLAX_RATIO + Math.sin(time * 0.07) * 8;
      const y = -CONFIG.PAD + shift.y * CONFIG.NEBULA_PARALLAX_RATIO + Math.cos(time * 0.05) * 6;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(width * 0.5, height * 0.5);
      ctx.scale(zoom, zoom);
      ctx.translate(-width * 0.5, -height * 0.5);
      const w = width + CONFIG.PAD * 2;
      const h = height + CONFIG.PAD * 2;
      if (soft > 0.001 && soft < 0.999) {
        // Cross-fade soft-edged -> full texture (in "lighter" mode this is an exact linear blend).
        ctx.globalAlpha = opacity * soft;
        ctx.drawImage(feather(full), x, y, w, h);
        ctx.globalAlpha = opacity * (1 - soft);
        ctx.drawImage(full, x, y, w, h);
      } else {
        ctx.drawImage(soft >= 0.999 ? feather(full) : full, x, y, w, h);
      }
      ctx.restore();
    };

    const drawStarField = (
      profileId: string,
      opacity: number,
      time: number,
      dt: number,
      starVisibility = 1,
      zoom = 1,
      reveal = 99,
    ) => {
      const layerOpacity = opacity * starVisibility;
      if (layerOpacity <= 0.001) return;
      const field = getStarField(profileId);
      const profile = PROFILE_BY_ID.get(profileId) ?? ENVIRONMENTS[0];

      ctx.save();
      ctx.translate(width * 0.5, height * 0.5);
      ctx.scale(zoom, zoom);
      ctx.translate(-width * 0.5, -height * 0.5);
      ctx.globalCompositeOperation = "lighter";
      const staticLimit = quality >= 1 ? field.staticStars.length : Math.floor(field.staticStars.length * quality);
      for (let si = 0; si < staticLimit; si++) {
        const star = field.staticStars[si];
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
        // Lines trace themselves from star to star after arrival.
        constellation.edges.forEach(([a, b], edgeIndex) => {
          const t = smoothstep(0, 1, (reveal - index * 0.18 - edgeIndex * 0.16) / 0.6);
          if (t <= 0) return;
          const [ax, ay] = points[a];
          const end: Point = [ax + (points[b][0] - ax) * t, ay + (points[b][1] - ay) * t];
          ctx.lineWidth = 4;
          line(points[a], end, 0.07, profile.constellationColor);
          ctx.lineWidth = 0.7;
          line(points[a], end, 0.42, profile.constellationColor);
        });
        points.forEach(([x, y], pointIndex) => {
          const pulse = 0.85 + 0.15 * Math.sin(time * 1.7 + pointIndex * 2.3 + index);
          const major = pointIndex % 3 === 0;
          ctx.globalAlpha = layerOpacity * pulse;
          starGlow(x, y, (major ? 2.6 : 1.6) * pulse, "#ffffff");
          if (major) sparkleCross(x, y, 9 * pulse, hexToRgba(profile.constellationColor, 0.5));
          queueMouseLink(x, y, 0.9, layerOpacity);
        });
      }

      ctx.restore();
      ctx.globalAlpha = 1;
    };

    // A real 3D star tunnel: each star has a depth and is projected toward the
    // camera, so streaks lengthen with speed and shorten on arrival.
    const drawWarpField = (progress: number, intensity: number) => {
      if (intensity <= 0.004 || warpStars.length === 0) return;

      const cx = width * CONFIG.WARP_VANISHING_POINT[0];
      const cy = height * CONFIG.WARP_VANISHING_POINT[1];
      const reach = Math.hypot(width, height) * 0.09;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.translate(cx, cy);
      ctx.rotate(progress * 0.35);

      for (const star of warpStars) {
        const angle = star.phase * Math.PI * 2;
        const radius = (0.25 + (star.x / width) * 1.6) * reach;
        const z = (((star.depth - progress * 3) % 1) + 1) % 1 * 0.95 + 0.05;
        const tailZ = z + intensity * 0.22;
        const near = radius / z;
        const far = radius / tailZ;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        ctx.globalAlpha = Math.min(1, intensity * (1 - z) * 1.6);
        ctx.strokeStyle = star.color;
        ctx.lineWidth = Math.min(3.2, star.radius * (0.35 / z + 0.4));
        ctx.beginPath();
        ctx.moveTo(cos * far, sin * far);
        ctx.lineTo(cos * near + 0.01, sin * near);
        ctx.stroke();
      }

      // Light gathering at the end of the tunnel.
      const core = Math.min(width, height) * (0.12 + intensity * 0.28);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, core);
      glow.addColorStop(0, "rgba(224, 242, 254, 0.55)");
      glow.addColorStop(0.25, "rgba(125, 150, 252, 0.18)");
      glow.addColorStop(1, "rgba(125, 150, 252, 0)");
      ctx.globalAlpha = intensity ** 2;
      ctx.fillStyle = glow;
      ctx.fillRect(-core, -core, core * 2, core * 2);
      ctx.restore();
    };

    const drawArrivalPulse = (progress: number) => {
      const pulse = smoothstep(0.68, 0.84, progress) * (1 - smoothstep(0.9, 1, progress));
      if (pulse <= 0.002) return;

      const centerX = width * CONFIG.WARP_VANISHING_POINT[0];
      const centerY = height * CONFIG.WARP_VANISHING_POINT[1];
      const radius = Math.min(width, height) * (0.08 + smoothstep(0.68, 0.94, progress) * 0.44);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // A faint expanding arrival ring adds a lens-like sense of emergence.
      ctx.strokeStyle = hexToRgba("#a5f3fc", pulse * 0.14);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.88, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    /** Links every star in the description area to its nearest neighbours (light mesh) */
    const drawMesh = (dt: number) => {
      mesh.progress = mesh.rect
        ? Math.min(1, mesh.progress + dt / CONFIG.MESH_BUILD_SECONDS)
        : Math.max(0, mesh.progress - dt * 3);
      if (mesh.progress <= 0.002 || meshStars.length < 2) return;

      // Rebuild the neighbour topology only a few times per second (star
      // order is stable between frames); positions are read live below.
      const nowMs = performance.now();
      const n = meshStars.length;
      if (n !== meshCount || nowMs - meshBuiltAt > 120) {
        meshCount = n;
        meshBuiltAt = nowMs;
        const maxD = CONFIG.MESH_MAX_DISTANCE;
        const grid = new Map<number, number[]>();
        const cellOf = (v: number) => Math.floor(v / maxD);
        for (let i = 0; i < n; i++) {
          const key = cellOf(meshStars[i][0]) * 4096 + cellOf(meshStars[i][1]);
          const bucket = grid.get(key);
          if (bucket) bucket.push(i);
          else grid.set(key, [i]);
        }
        const built: { a: number; b: number; dist: number; order: number }[] = [];
        const seen = new Set<number>();
        for (let i = 0; i < n; i++) {
          const cx = cellOf(meshStars[i][0]);
          const cy = cellOf(meshStars[i][1]);
          const near: { j: number; dist: number }[] = [];
          for (let gx = cx - 1; gx <= cx + 1; gx++) {
            for (let gy = cy - 1; gy <= cy + 1; gy++) {
              const bucket = grid.get(gx * 4096 + gy);
              if (!bucket) continue;
              for (const j of bucket) {
                if (j === i) continue;
                const dist = Math.hypot(meshStars[i][0] - meshStars[j][0], meshStars[i][1] - meshStars[j][1]);
                if (dist > 1 && dist < maxD) near.push({ j, dist });
              }
            }
          }
          near.sort((p, q) => p.dist - q.dist);
          for (const { j, dist } of near.slice(0, CONFIG.MESH_NEIGHBORS)) {
            const key = i < j ? i * 100000 + j : j * 100000 + i;
            if (seen.has(key)) continue;
            seen.add(key);
            built.push({ a: i, b: j, dist, order: (meshStars[i][0] + meshStars[j][0]) / 2 });
          }
        }
        // Connect from left to right so the mesh "spreads" across the area
        built.sort((p, q) => p.order - q.order);
        meshLinks = built;
      }
      const links = meshLinks;

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.lineWidth = CONFIG.MESH_LINE_WIDTH;
      links.forEach((link, index) => {
        const reveal = Math.max(0, Math.min(1, mesh.progress * 1.8 - (index / links.length) * 0.8));
        const sa = meshStars[link.a];
        const sb = meshStars[link.b];
        if (!sa || !sb) return;
        const falloff = 1 - (link.dist / CONFIG.MESH_MAX_DISTANCE) * 0.5;
        line([sa[0], sa[1]], [sb[0], sb[1]], reveal * CONFIG.MESH_LINE_MAX_ALPHA * Math.min(sa[2], sb[2]) * falloff);
      });
    };

    const draw = (now: number) => {
      // Phones: 30 fps is plenty for slow drifting stars and saves battery.
      if (isMobile() && lastDrawn && now - lastDrawn < 30) {
        if (!prefersReducedMotion) frame = requestAnimationFrame(draw);
        return;
      }
      lastDrawn = now;
      if (fade) {
        const t = clamp01((now - fade.start) / CYCLE_FADE_MS);
        if (t >= 1) {
          sceneTransition = staticTransition(fade.toId);
          arrivedAt = now / 1000;
          fade = null;
        } else {
          sceneTransition = {
            fromId: fade.fromId,
            toId: fade.toId,
            progress: t,
            isTransitioning: true,
            preloadId: null,
            mode: "morph",
          };
        }
      }
      const time = now / 1000;
      const frameMs = now - lastTime;
      const dt = Math.min(frameMs / 1000, 0.1);
      lastTime = now;
      if (frameMs > 0 && frameMs < 250) {
        avgFrame += (frameMs - avgFrame) * 0.05;
        if (avgFrame > 28 && quality > 0.5) quality = Math.max(0.5, quality - 0.01);
        else if (avgFrame < 19 && quality < 1) quality = Math.min(1, quality + 0.005);
      }
      mouseLinks.length = 0;
      meshStars.length = 0;

      const targetX = mouse.x < 0 ? 0 : (mouse.x / width - 0.5) * -CONFIG.PARALLAX_STRENGTH;
      const targetY = mouse.y < 0 ? 0 : (mouse.y / height - 0.5) * -CONFIG.PARALLAX_STRENGTH;
      shift.x += (targetX - shift.x) * 0.05;
      shift.y += (targetY - shift.y) * 0.05;

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#050311";
      ctx.fillRect(0, 0, width, height);

      const transition = sceneTransition;
      const isTransitioning = transition.isTransitioning && !prefersReducedMotion;

      // Progress arrives already eased (slow, fast, slow) from the navigator.
      const p = isTransitioning ? transition.progress : 1;
      const morph = isTransitioning && transition.mode === "morph";
      const environmentMix = morph ? smoothstep(0, 1, p) : smoothstep(0.3, 0.75, p);
      const warpIntensity = isTransitioning && !morph ? warpSpeed(p) : 0;
      const starVisibility = 1 - warpIntensity * CONFIG.WARP_NORMAL_STAR_DIMMING;
      const leaveZoom = morph ? 1 + p * 0.05 : 1 + p ** 2 * 2.2;
      const arriveZoom = morph ? 1.05 - p * 0.05 : 0.45 + 0.55 * smoothstep(0.25, 1, p);
      const reveal = prefersReducedMotion ? 99 : time - arrivedAt;

      if (morph && transition.fromId !== transition.toId) {
        // True crossfade (source-over): the old nebula and stars dissolve into the new ones.
        drawNebula(transition.fromId, 1, time, leaveZoom);
        drawNebula(transition.toId, environmentMix, time, arriveZoom);
        drawStarField(transition.fromId, 1 - environmentMix, time, dt, 1, leaveZoom);
        drawStarField(transition.toId, environmentMix, time, dt, 1, arriveZoom, 0);
      } else if (isTransitioning && transition.fromId !== transition.toId) {
        drawNebula(transition.fromId, 1 - environmentMix, time, leaveZoom);
        // The soft edge only hides the texture border while it is smaller than the screen;
        // it fades out smoothly as the zoom reaches 1, so there is no pop at landing.
        const softEdge = 1 - smoothstep(0.8, 1, arriveZoom);
        const settled = environmentMix >= 0.999 && softEdge < 0.001;
        ctx.globalCompositeOperation = settled ? "source-over" : "lighter";
        drawNebula(transition.toId, environmentMix, time, arriveZoom, softEdge);
        ctx.globalCompositeOperation = "source-over";
        drawStarField(transition.fromId, 1 - environmentMix, time, dt, starVisibility, leaveZoom);
        drawStarField(transition.toId, environmentMix, time, dt, starVisibility, arriveZoom, 0);
      } else {
        drawNebula(transition.toId, 1, time, 1 + warpIntensity * 0.15);
        drawStarField(transition.toId, 1, time, dt, starVisibility, 1, reveal);
      }

      if (isTransitioning && !morph) {
        drawWarpField(p, warpIntensity);
        drawArrivalPulse(p);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.lineWidth = CONFIG.MOUSE_LINE_WIDTH;
      for (const [starX, starY, alpha] of mouseLinks) {
        line([starX, starY], [mouse.x, mouse.y], alpha);
      }
      drawMesh(dt);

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
      // Preserve the current scene across viewport resizes. Only route changes
      // outside the full-screen home navigator select an environment here.
      if (
        !isMobile() &&
        !sceneTransition.isTransitioning &&
        window.location.pathname.toLowerCase().startsWith("/projects")
      ) {
        sceneTransition = staticTransition("frontier");
      }
      getTexture(sceneTransition.toId);
      getStarField(sceneTransition.toId);
      if (sceneTransition.isTransitioning) {
        getTexture(sceneTransition.fromId);
        getStarField(sceneTransition.fromId);
      }

      cancelAnimationFrame(frame);
      lastTime = performance.now();
      draw(lastTime);
    };

    const prepareEnvironment = (profileId: string) => {
      if (!PROFILE_BY_ID.has(profileId)) return;
      feather(getTexture(profileId));
      getStarField(profileId);
    };

    const syncRouteEnvironment = () => {
      // MainLayout drives cross-route transitions through the same warp event
      // as the homepage scene navigator. Do not let route observation replace
      // an in-flight warp with an immediate static environment.
      if (isMobile() || sceneTransition.isTransitioning) return;

      // Direct refreshes on a project route still need the project environment.
      if (window.location.pathname.toLowerCase().startsWith("/projects")) {
        sceneTransition = staticTransition("frontier");
        prepareEnvironment("frontier");
        if (prefersReducedMotion) draw(performance.now());
      }
    };

    const handleWarpProgress = (event: Event) => {
      const detail = (event as CustomEvent<CosmicWarpProgressDetail>).detail;
      if (!detail || isMobile()) return;

      const fromId = PROFILE_BY_ID.has(detail.fromId) ? detail.fromId : "origin";
      const toId = PROFILE_BY_ID.has(detail.toId) ? detail.toId : "origin";

      // Generate/cache both destinations when the navigator first announces
      // the transition. The existing canvas animation loop then renders the
      // exact same warp visuals, but its progress comes from the scene journey.
      prepareEnvironment(fromId);
      prepareEnvironment(toId);

      if (detail.isTransitioning && !prefersReducedMotion) {
        sceneTransition = {
          fromId,
          toId,
          progress: clamp01(detail.progress),
          isTransitioning: true,
          preloadId: toId,
          // Phones never warp: the old background morphs into the new one.
          mode: detail.mode ?? (width < 768 ? "morph" : "warp"),
        };
      } else {
        if (sceneTransition.isTransitioning) arrivedAt = performance.now() / 1000;
        sceneTransition = staticTransition(toId);
      }

      if (prefersReducedMotion) draw(performance.now());
    };

    const move = (event: PointerEvent) => {
      if (prefersReducedMotion || event.pointerType === "touch") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const leave = () => {
      mouse.x = mouse.y = -999;
    };

    // Scene navigation, not window scrolling, drives homepage transitions.
    window.addEventListener("cosmic-warp-progress", handleWarpProgress as EventListener);
    window.addEventListener("resize", resize);
    window.addEventListener("popstate", syncRouteEnvironment);
    window.addEventListener("hashchange", syncRouteEnvironment);
    resize();
    syncRouteEnvironment();
    window.addEventListener("pointermove", move);
    window.addEventListener("star-mesh", onMesh);
    document.documentElement.addEventListener("pointerleave", leave);

    // React Router swaps page content without a native popstate event on every
    // navigation. Observe the main content so route changes are picked up too.
    const mainContent = document.getElementById("main-content");
    const contentObserver = mainContent
      ? new MutationObserver(syncRouteEnvironment)
      : null;
    contentObserver?.observe(mainContent!, { childList: true, subtree: true });
    const layoutObserver = mainContent && typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(syncRouteEnvironment)
      : null;
    if (mainContent) layoutObserver?.observe(mainContent);

    // Pre-warm the first destination after the initial paint so the first
    // Home -> About scene transition is less likely to compile during the warp.
    // Remaining nebulae are generated one per idle slot so no warp has to
    // build a texture on demand.
    const warmQueue = ENVIRONMENTS.map((environment) => environment.id);
    let warmTimer = 0;
    const warmNext = () => {
      // Never build a texture while the person is touching / scrolling the page.
      if (isMobile() && performance.now() - lastInteract < 1500) {
        warmTimer = window.setTimeout(schedule, 700);
        return;
      }
      const id = warmQueue.shift();
      if (id === undefined) return;
      if (width > 0 && !sceneTransition.isTransitioning) {
        feather(getTexture(id));
        getStarField(id);
      }
      warmTimer = window.setTimeout(schedule, 400);
    };
    const schedule = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (idle) idle(warmNext, { timeout: 3000 });
      else warmNext();
    };
    warmTimer = window.setTimeout(schedule, isMobile() ? 6000 : 1500);

    // Phones: every so often fade to the next nebula that is already cached.
    let cycleTimer = 0;
    if (!prefersReducedMotion) {
      cycleTimer = window.setInterval(() => {
        if (!isMobile() || fade || document.hidden) return;
        if (performance.now() - lastInteract < 1500) return;
        const current = sceneTransition.toId;
        for (let step = 1; step <= CYCLE_ORDER.length; step++) {
          const candidate = CYCLE_ORDER[(cycleIndex + step) % CYCLE_ORDER.length];
          if (candidate !== current && nebulaCache.has(candidate)) {
            cycleIndex = (cycleIndex + step) % CYCLE_ORDER.length;
            getStarField(candidate);
            fade = { fromId: current, toId: candidate, start: performance.now() };
            return;
          }
        }
      }, CYCLE_EVERY_MS);
    }
    window.addEventListener("touchstart", markInteract, { passive: true });
    window.addEventListener("scroll", markInteract, { passive: true, capture: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(warmTimer);
      window.clearInterval(cycleTimer);
      window.removeEventListener("touchstart", markInteract);
      window.removeEventListener("scroll", markInteract, true);
      window.removeEventListener("cosmic-warp-progress", handleWarpProgress as EventListener);
      window.removeEventListener("resize", resize);
      window.removeEventListener("hashchange", syncRouteEnvironment);
      window.removeEventListener("popstate", syncRouteEnvironment);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("star-mesh", onMesh);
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
