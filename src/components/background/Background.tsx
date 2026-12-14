import { useEffect, useRef } from "react";

type Point = [number, number];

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
const PAD = 40; // extra nebula margin so parallax never shows an edge

// Nebula is painted on the GPU once per resize, at full screen resolution
const SHADER = `
precision highp float;
uniform vec2 size;
uniform float dpr;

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
// thin bright creases, used for gas filaments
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

// soft elliptical patch, rotated and wobbled by noise so edges look like gas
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

  // mostly dark sky with only a faint distant colour haze
  vec3 col = vec3(0.014, 0.010, 0.060);
  col += vec3(0.05, 0.03, 0.14) * smoothstep(0.35, 0.8, fbm(p * 0.6 + 5.0)) * 0.6;
  col += vec3(0.02, 0.07, 0.16) * smoothstep(0.4, 0.8, fbm(p * 0.8 + 30.0)) * 0.5;

  // 1. main galaxy-like nebula, centre right, tilted up to the right
  float m1 = patch(uv, vec2(0.64, 0.50), vec2(0.50, 0.19), -0.5, w);
  float core = patch(uv, vec2(0.62, 0.52), vec2(0.15, 0.09), -0.5, w);
  float blue = patch(uv, vec2(0.76, 0.38), vec2(0.26, 0.13), -0.5, w);
  col += vec3(0.60, 0.22, 0.72) * m1 * (0.25 + 0.9 * tex);
  col += vec3(0.12, 0.45, 0.85) * blue * (0.3 + tex);
  col += vec3(0.60, 0.40, 0.95) * pow(fil, 2.0) * m1 * 0.5;
  col += vec3(1.0, 0.80, 1.0) * core * (0.4 + tex);
  float dust = smoothstep(0.5, 0.68, fbm(p * 3.0 + w * 2.5 + 4.0));
  col *= 1.0 - dust * m1 * 0.75;

  // 2. magenta wisp, left
  float m2 = patch(uv, vec2(0.12, 0.55), vec2(0.20, 0.12), 0.6, w);
  col += vec3(0.75, 0.20, 0.55) * m2 * pow(fil, 1.5) * 1.3;
  col += vec3(0.30, 0.12, 0.60) * m2 * tex * 0.7;

  // 3. faint blue cloud, upper left-centre
  float m3 = patch(uv, vec2(0.27, 0.30), vec2(0.12, 0.20), 1.4, w);
  col += vec3(0.08, 0.20, 0.50) * m3 * gas * 1.1;

  // 4. teal-green streak, top right
  float m4 = patch(uv, vec2(0.86, 0.10), vec2(0.24, 0.06), -0.6, w);
  col += vec3(0.05, 0.60, 0.50) * m4 * smoothstep(0.35, 0.7, gas) * 0.8;

  // 5. pink-blue streak, bottom right
  float m5 = patch(uv, vec2(0.80, 0.86), vec2(0.28, 0.07), -0.5, w);
  col += mix(vec3(0.70, 0.15, 0.60), vec3(0.20, 0.35, 0.90), tex) * m5 * pow(fil, 1.5) * 1.1;

  // 6. blue cloud, far right
  float m6 = patch(uv, vec2(0.93, 0.62), vec2(0.10, 0.15), -0.3, w);
  col += vec3(0.15, 0.45, 0.95) * m6 * tex * 0.8;

  // crisp fine detail: sharp filaments and grain, only inside the nebula patches
  float nm = clamp(m1 + m2 + m3 + m4 + m5 + m6, 0.0, 1.0);
  float detail = fbm(p * 6.0 + w * 3.0 + 40.0);
  float grain = ridge(p * 5.0 + w * 3.0 + 60.0);
  col *= mix(1.0, 0.5 + 1.2 * detail, nm * 0.85);
  col += vec3(0.75, 0.55, 1.0) * pow(grain, 3.0) * nm * 0.35;
  col = pow(max(col, 0.0), vec3(1.1));

  // pin-sharp distant stars, a bit denser inside the main nebula
  vec2 cell = floor(gl_FragCoord.xy / (3.0 * dpr));
  vec2 off = fract(gl_FragCoord.xy / (3.0 * dpr)) - 0.5;
  float star = step(0.993 - m1 * 0.02, hash(cell));
  col += star * smoothstep(0.5, 0.1, length(off)) * (0.25 + 0.75 * hash(cell + 7.0));

  // keep the text side calm
  col *= mix(0.8, 1.0, smoothstep(0.1, 0.5, uv.x));
  gl_FragColor = vec4(col, 1.0);
}`;

function createNebula(width: number, height: number, dpr: number) {
  const source = document.createElement("canvas");
  const output = document.createElement("canvas");
  const w = (source.width = output.width = Math.round(width * dpr));
  const h = (source.height = output.height = Math.round(height * dpr));
  const out = output.getContext("2d")!;
  out.fillStyle = "#070314"; // fallback if WebGL is unavailable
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

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    const shift = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let nebula: HTMLCanvasElement;
    let stars: { x: number; y: number; r: number; d: number; s: number; c: string }[] = [];

    const line = (a: Point, b: Point, alpha: number) => {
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

    const draw = (time: number) => {
      const t = time / 1000;
      const tx = mouse.x < 0 ? 0 : (mouse.x / width - 0.5) * -24;
      const ty = mouse.y < 0 ? 0 : (mouse.y / height - 0.5) * -24;
      shift.x += (tx - shift.x) * 0.05;
      shift.y += (ty - shift.y) * 0.05;

      ctx.globalAlpha = 1;
      // snap to device pixels so the nebula is never resampled (keeps it sharp)
      const k = Math.min(window.devicePixelRatio || 1, 2);
      const snap = (v: number) => Math.round(v * k) / k;
      ctx.drawImage(
        nebula,
        snap(-PAD + shift.x * 0.5 + Math.sin(t * 0.07) * 10),
        snap(-PAD + shift.y * 0.5 + Math.cos(t * 0.05) * 8),
        width + PAD * 2,
        height + PAD * 2,
      );
      ctx.lineWidth = 0.7;

      for (const s of stars) {
        // slow upward-right drift, wrapping at the edges
        const x = ((s.x + t * s.d * 3) % width) + shift.x * s.d;
        const y = ((((s.y - t * s.d * 1.5) % height) + height) % height) + shift.y * s.d;
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * s.s + s.x);
        dot(x, y, s.r, s.c);
        const dist = Math.hypot(x - mouse.x, y - mouse.y);
        if (dist < 140) {
          ctx.globalAlpha = 1;
          line([x, y], [mouse.x, mouse.y], (1 - dist / 140) * 0.4);
        }
      }

      // Fewer constellations on small screens so text stays readable
      const shown = width < 768 ? CONSTELLATIONS.slice(2) : CONSTELLATIONS;
      ctx.globalAlpha = 1;
      shown.forEach(({ p, e }, c) => {
        const pts = p.map(([px, py], i): Point => [
          px * width + shift.x + Math.sin(t * 0.3 + i + c) * 3,
          py * height + shift.y + Math.cos(t * 0.25 + i * 2) * 3,
        ]);
        e.forEach(([a, b]) => line(pts[a], pts[b], 0.28));
        pts.forEach(([x, y], i) => {
          dot(x, y, 6, "rgba(125,211,252,.15)");
          dot(x, y, i % 2 ? 1.6 : 2.2, "#e0f2fe");
        });
      });

      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // ignore small height changes from mobile address bars
      if (w === width && Math.abs(h - height) < 120) return;
      width = w;
      height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nebula = createNebula(w + PAD * 2, h + PAD * 2, dpr);
      stars = Array.from({ length: Math.min(320, Math.floor((w * h) / 5500)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() ** 3 * 1.6 + 0.4,
        d: Math.random() * 0.8 + 0.2,
        s: Math.random() * 1.5 + 0.5,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
      cancelAnimationFrame(frame);
      draw(performance.now());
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
