// The giant is pure nebula gas. The outline was traced from the reference
// (right half only, mirrored), in the reference's own 1332 px coordinates.
import { OUTLINE } from "./giantOutline";
import { OUTLINE_PORTRAIT } from "./giantOutlinePortrait";

type Pt = [number, number];

export interface Variant {
  W: number;
  H: number;
  Y0: number;
  outline: Pt[];
  eyes: Pt;
  faceScale: number; // where the face sits, and its size relative to the first giant
  hands: [Pt, Pt];
  handSize: Pt;
  headFade: [number, number];
  bottomFade: [number, number];
  pose: string; // GLSL: how the body wakes up
}

/** Wide giant: arms spread out, palms up at the sides. */
export const WIDE: Variant = {
  W: 1332,
  H: 572,
  Y0: 45,
  outline: OUTLINE,
  // eye centre and spacing measured from giant.webp, so the gas eyes sit exactly on the painted ones
  eyes: [662.5, 206.2],
  faceScale: 0.98,
  hands: [
    [1117, 491],
    [205, 491],
  ],
  handSize: [55, 28],
  headFade: [200, 320],
  bottomFade: [570, 520],
  pose: "float reach=abs(wp.x-657.); bp.x=657.+(wp.x-657.)*mix(1.7,1.,raise); bp.y+=(1.-raise)*70.*smoothstep(120.,330.,reach);",
};

/** Tall giant for portrait screens: hands cupped in front of the chest. */
export const TALL: Variant = {
  W: 720,
  H: 1280,
  Y0: 0,
  outline: OUTLINE_PORTRAIT,
  // measured from giant-portrait.webp
  eyes: [359.4, 284.7],
  faceScale: 1.47,
  hands: [
    [272, 761],
    [445, 761],
  ],
  handSize: [95, 45],
  headFade: [330, 520],
  bottomFade: [1190, 1010],
  pose: "bp.y+=(1.-raise)*60.*smoothstep(520.,800.,wp.y); bp.x=360.+(wp.x-360.)*mix(1.25,1.,raise);",
};

// Signed distance to an outline, written out edge by edge for the shader.
const polygon = (name: string, points: Pt[]) => {
  const v = (p: Pt) => `vec2(${p[0].toFixed(1)},${p[1].toFixed(1)})`;
  const edges = points
    .map((p, i) => `edge(p,${v(p)},${v(points[(i + 1) % points.length])},d,s);`)
    .join("");
  return `float ${name}(vec2 p){ float d=1e9, s=1.; ${edges} return s*sqrt(d); }`;
};

const EDGE = `
void edge(vec2 p, vec2 a, vec2 b, inout float d, inout float s){
  vec2 e=b-a, w=p-a, q=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(q,q));
  bvec3 c=bvec3(p.y>=a.y, p.y<b.y, e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; }`;

/** Draws the outline's distance field once into a small texture (the slow part, done once). */
const sdfFragment = (c: Variant) => `
precision highp float;
uniform vec2 res;
${EDGE}
${polygon("bodyShape", c.outline)}
void main(){
  vec2 p=vec2(gl_FragCoord.x/res.x*${c.W}., gl_FragCoord.y/res.y*${c.H}.+${c.Y0}.);
  gl_FragColor=vec4(vec3(clamp(bodyShape(p)/240.+.5,0.,1.)),1.);
}`;

const fragment = (c: Variant) => `
precision highp float;
uniform vec2 size;
uniform float time, condense, lift, raise, eyes, flare, art, appear, settle;

float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
float fbm3(vec2 p){ float v=0., a=.5; for(int i=0;i<3;i++){ v+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
uniform sampler2D sdfTex;
float bodyShape(vec2 p){ return (texture2D(sdfTex,(p-vec2(0.,${c.Y0}.))/vec2(${c.W}.,${c.H}.)).r-.5)*240.; }
float spot(vec2 p, vec2 c, vec2 r){ vec2 d=(p-c)/r; return exp(-dot(d,d)); }
float almond(vec2 q, float open){ float x=min(abs(q.x)/14.5,1.); vec2 d=vec2(q.x/14.5, q.y/((5.*open+.3)*(1.-.5*x))); return exp(-dot(d,d)); }

void main(){
  vec2 p=vec2(gl_FragCoord.x, size.y-gl_FragCoord.y)/size*vec2(${c.W}.,${c.H}.)+vec2(0,${c.Y0}.);
  vec2 flow=vec2(fbm3(p*.011+vec2(0,time*.07)), fbm3(p*.011+vec2(7.3,-time*.05)))-.5;
  vec2 wp=p+flow*mix(330.,14.,condense);

  // Waking up: the arms rise and open outwards, the head lifts.
  vec2 bp=wp;
  ${c.pose}
  bp.y-=(1.-lift)*26.*(1.-smoothstep(${c.headFade[0].toFixed(1)},${c.headFade[1].toFixed(1)},wp.y));
  vec2 h=wp-vec2(${c.eyes[0].toFixed(1)},${c.eyes[1].toFixed(1)}); h.y-=(1.-lift)*26.+sin(time*1.1)*2.*(1.-settle);
  h=h/${c.faceScale.toFixed(2)}+vec2(657.,163.);
  float d=bodyShape(bp);
  if(d>110.){ gl_FragColor=vec4(0); return; }

  float gas=fbm(p*.016+flow*3.+vec2(time*.03,0));
  float wisps=pow(1.-abs(2.*fbm3(p*.022+flow*5.-time*.022)-1.),5.);
  float fill=smoothstep(22.,-22.,d+(gas-.5)*52.);
  float halo=exp(-max(d,0.)/38.)*smoothstep(.32,.72,gas);
  float rim=exp(-abs(d+7.)/16.);

  vec3 col=mix(vec3(.04,.05,.16), vec3(.16,.12,.40), smoothstep(.3,.72,gas));
  col=mix(col, vec3(.42,.16,.50), smoothstep(.5,.78,fbm3(p*.007+9.))*.7);
  col+=vec3(.14,.34,.66)*wisps*.5;
  col+=vec3(.18,.46,.72)*rim*(.4+gas);

  // The face is carved with light and shadow rather than drawn with lines.
  float face=smoothstep(.55,.95,condense);
  col*=1.-face*(.6*spot(h,vec2(630,165),vec2(17,10))+.6*spot(h,vec2(684,165),vec2(17,10))
    +.45*spot(h,vec2(657,213),vec2(14,3.5))+.25*spot(h,vec2(657,186),vec2(5,20))
    +.25*spot(h,vec2(618,205),vec2(10,24))+.25*spot(h,vec2(696,205),vec2(10,24)));
  col+=vec3(.15,.3,.55)*face*(.5*spot(h,vec2(630,153),vec2(22,5))+.5*spot(h,vec2(684,153),vec2(22,5))
    +.45*spot(h,vec2(657,180),vec2(4,22))+.3*spot(h,vec2(657,205),vec2(14,4))+.25*spot(h,vec2(657,128),vec2(36,16)));

  vec2 cell=floor(p/4.);
  float star=step(.985,hash(cell))*smoothstep(.45,.05,length(fract(p/4.)-.5));
  col+=star*(.5+.5*sin(time*2.+hash(cell+3.)*30.))*fill*.9;

  // Kept translucent so the real sky shows through the body.
  float alpha=clamp(fill*(.32+.34*smoothstep(.25,.7,gas)+.16*rim)+halo*.2, 0., .74);
  alpha*=mix(.35,1.,condense)*smoothstep(${c.bottomFade[0].toFixed(1)},${c.bottomFade[1].toFixed(1)},p.y)*mix(1.,.45,art)*appear;
  vec3 rgb=col*alpha;

  // Almond-shaped eye with a white core and a tight halo, matching the painted eyes.
  float open=eyes;
  float body=almond(h-vec2(630,163),open)+almond(h-vec2(684,163),open);
  float core=spot(h,vec2(630,163),vec2(9.,3.*open+.2))+spot(h,vec2(684,163),vec2(9.,3.*open+.2));
  float glow=spot(h,vec2(630,163),vec2(26,13)*flare)+spot(h,vec2(684,163),vec2(26,13)*flare);
  // Not dimmed while the painted giant fades in: it covers these as it arrives, so the eyes cross-dissolve at full strength.
  vec3 light=eyes*(vec3(.52,.80,.95)*body*.85+vec3(.95,.98,1.)*core*.75+vec3(.12,.45,.70)*glow*.26);
  float hands=spot(wp,vec2(${c.hands[0][0]},${c.hands[0][1]}),vec2(${c.handSize[0]},${c.handSize[1]}))+spot(wp,vec2(${c.hands[1][0]},${c.hands[1][1]}),vec2(${c.handSize[0]},${c.handSize[1]}));
  light+=vec3(.15,.38,.55)*hands*smoothstep(.6,1.,raise)*(.4+.5*wisps)*fill;
  rgb+=light; alpha=clamp(alpha+max(light.g,light.b),0.,1.);
  gl_FragColor=vec4(rgb,alpha);
}`;

export const ease = (time: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

// Gentler start and finish than smoothstep: used for the long cross-dissolve to the painted giant.
const easeSoft = (time: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

/** The painted giant fades in over this window (seconds since the awakening began). */
export const REVEAL: [number, number] = [3, 5];
/** The resume card and buttons appear once the painted giant is nearly fully in, so their own effects never overlap the fade. */
export const CARD_TIME = 4.5;
/** After this the whole animation has finished and the gas only needs a slow drift. */
export const SETTLED_AT = 6.4;

export function createGiant(canvas: HTMLCanvasElement, variant: Variant) {
  const gl = canvas.getContext("webgl", {
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [
      gl.VERTEX_SHADER,
      "attribute vec2 v; void main(){ gl_Position=vec4(v,0,1); }",
    ],
    [gl.FRAGMENT_SHADER, fragment(variant)],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const vertex = gl.createShader(gl.VERTEX_SHADER)!;
  gl.shaderSource(
    vertex,
    "attribute vec2 v; void main(){ gl_Position=vec4(v,0,1); }",
  );
  gl.compileShader(vertex);
  const sdfProgram = gl.createProgram()!;
  const sdfShader = gl.createShader(gl.FRAGMENT_SHADER)!;
  gl.shaderSource(sdfShader, sdfFragment(variant));
  gl.compileShader(sdfShader);
  gl.attachShader(sdfProgram, vertex);
  gl.attachShader(sdfProgram, sdfShader);
  gl.linkProgram(sdfProgram);
  if (!gl.getProgramParameter(sdfProgram, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const v = gl.getAttribLocation(program, "v");
  gl.enableVertexAttribArray(v);
  gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
  // Bake the outline into a texture once; every frame then just reads it.
  const texWidth = 512;
  const texHeight = Math.ceil((texWidth * variant.H) / variant.W);
  const sdfTexture = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, sdfTexture);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    texWidth,
    texHeight,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const framebuffer = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    sdfTexture,
    0,
  );
  gl.useProgram(sdfProgram);
  gl.uniform2f(gl.getUniformLocation(sdfProgram, "res"), texWidth, texHeight);
  gl.viewport(0, 0, texWidth, texHeight);
  gl.vertexAttribPointer(
    gl.getAttribLocation(sdfProgram, "v"),
    2,
    gl.FLOAT,
    false,
    0,
    0,
  );
  gl.enableVertexAttribArray(gl.getAttribLocation(sdfProgram, "v"));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteProgram(sdfProgram);
  gl.useProgram(program);
  gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(gl.getUniformLocation(program, "sdfTex"), 0);

  const set = (name: string, ...values: number[]) => {
    const at = gl.getUniformLocation(program, name);
    if (values.length === 2) gl.uniform2f(at, values[0], values[1]);
    else gl.uniform1f(at, values[0]);
  };

  // Warm-up: the GPU compiles the shader on its first real draw, which used to land in the
  // middle of the animation and make it stutter. Do a throwaway 1x1 draw now, while nothing is on screen.
  try {
    gl.bindTexture(gl.TEXTURE_2D, sdfTexture);
    gl.viewport(0, 0, 1, 1);
    set("size", 1, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); // waits for the compile to finish
  } catch {
    /* the warm-up is only an optimisation */
  }

  /** `time` is in seconds since the awakening began. */
  const draw = (time: number) => {
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, sdfTexture);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (time <= 0) return;
    const blink = time > 5 && time % 4.7 < 0.16 ? 0.1 : 1;
    set("size", canvas.width, canvas.height);
    set("time", time);
    set("appear", ease(time, 0, 1.6));
    set("condense", ease(time, 0, 2.8));
    set("lift", ease(time, 1.6, 2.9));
    set("raise", ease(time, 2.4, 3.9));
    // The eyes ignite slowly and are fully settled (same size and glow as the painted ones) before the painted giant starts to appear.
    set("eyes", ease(time, 2.2, 3.4) * blink);
    set("settle", ease(time, 2.6, 3.4));
    // Dim the gas only once the painted giant is mostly in, so the cross-dissolve never dips.
    set("art", ease(time, 3.6, 5.6));
    set("flare", 1 + 0.9 * ease(time, 2.2, 3) * (1 - ease(time, 3, 3.8)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  draw.dispose = () => {
    gl.deleteProgram(program);
    gl.deleteTexture(sdfTexture);
    gl.deleteFramebuffer(framebuffer);
  };
  return draw;
}

/** Pixels the nebula may render per frame; phones get fewer. */
export function nebulaScale(cssWidth: number, cssHeight: number) {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const budget = coarse ? 160_000 : 340_000;
  return Math.min(0.6, Math.sqrt(budget / (cssWidth * cssHeight)));
}

/** 0 while the gas is still forming, 1 once the painted giant has fully emerged. */
export const artReveal = (time: number) => easeSoft(time, REVEAL[0], REVEAL[1]);
