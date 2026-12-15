// The giant is pure nebula gas. Coordinates follow the hand-drawn outline.
export const W = 1918;
export const H = 830;

type Pt = [number, number];
const HEAD: Pt[] = [[230,105],[300,72],[400,74],[475,95],[510,145],[538,215],[543,275],[528,338],[495,368],[425,386],[305,388],[248,366],[202,320],[174,250],[170,155],[188,126]];
const BODY: Pt[] = [[248,340],[422,340],[432,400],[470,525],[515,585],[580,633],[700,672],[820,688],[905,685],[1000,662],[1110,655],[1255,650],[1340,624],[1430,626],[1468,655],[1440,694],[1370,718],[1280,722],[1215,745],[1130,803],[1000,826],[880,825],[780,806],[690,778],[672,840],[660,960],[-60,960],[-60,568],[150,560],[205,538],[232,470],[244,370]];
const ARM: Pt[] = [[500,650],[700,672],[905,685],[1110,655],[1340,624],[1430,626],[1468,655],[1440,694],[1280,722],[1130,803],[1000,826],[880,825],[690,778],[490,712]];

// Signed distance to an outline, written out edge by edge for the shader.
const polygon = (name: string, points: Pt[]) => {
  const v = (p: Pt) => `vec2(${p[0]}.,${p[1]}.)`;
  const edges = points.map((p, i) => `edge(p,${v(p)},${v(points[(i + 1) % points.length])},d,s);`).join("");
  return `float ${name}(vec2 p){ float d=1e9, s=1.; ${edges} return s*sqrt(d); }`;
};

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time, condense, lift, raise, eyes, flare;

float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
void edge(vec2 p, vec2 a, vec2 b, inout float d, inout float s){
  vec2 e=b-a, w=p-a, q=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(q,q));
  bvec3 c=bvec3(p.y>=a.y, p.y<b.y, e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; }
${polygon("headShape", HEAD)}
${polygon("bodyShape", BODY)}
${polygon("armShape", ARM)}

vec2 headSpace(vec2 p){ p.y-=(1.-lift)*40.+sin(time*1.1)*4.; return p; }
float spot(vec2 p, vec2 c, vec2 r){ vec2 d=(p-c)/r; return exp(-dot(d,d)); }

void main(){
  vec2 p=vec2(gl_FragCoord.x, size.y-gl_FragCoord.y)/size*vec2(1918,830)+vec2(0,70);
  vec2 flow=vec2(fbm(p*.007+vec2(0,time*.07)), fbm(p*.007+vec2(7.3,-time*.05)))-.5;
  vec2 wp=p+flow*mix(620.,34.,condense);
  vec2 h=headSpace(wp);
  vec2 q=wp-vec2(0,(1.-raise)*130.+sin(time*1.1+1.)*3.);
  float head=headShape(h), arm=armShape(q);
  float d=min(head, min(bodyShape(wp), arm));
  if(d>150.){ gl_FragColor=vec4(0); return; }

  float gas=fbm(p*.009+flow*3.+vec2(time*.03,0));
  float wisps=pow(1.-abs(2.*fbm(p*.013+flow*5.-time*.022)-1.),5.);
  float fill=smoothstep(30.,-30.,d+(gas-.5)*70.);
  float halo=exp(-max(d,0.)/45.)*smoothstep(.35,.75,gas);
  float rim=exp(-abs(d+10.)/24.);
  float armRim=exp(-abs(arm+6.)/16.)*raise;

  vec3 col=mix(vec3(.04,.04,.14), vec3(.17,.10,.38), smoothstep(.3,.72,gas));
  col=mix(col, vec3(.40,.14,.44), smoothstep(.52,.78,fbm(p*.004+9.))*.7);
  col+=vec3(.14,.30,.62)*wisps*.45;
  col+=vec3(.20,.48,.72)*(rim*.55+armRim*.4)*(.45+gas);

  float face=smoothstep(.55,.95,condense);
  col*=1.-face*(.7*spot(h,vec2(255,205),vec2(48,30))+.7*spot(h,vec2(418,205),vec2(48,30))
    +.5*spot(h,vec2(342,322),vec2(48,8))+.3*spot(h,vec2(318,255),vec2(12,45))
    +.25*spot(h,vec2(225,285),vec2(28,55))+.25*spot(h,vec2(470,285),vec2(28,55)));
  col+=vec3(.14,.28,.55)*face*(.55*spot(h,vec2(252,168),vec2(52,11))+.55*spot(h,vec2(420,168),vec2(52,11))
    +.5*spot(h,vec2(340,240),vec2(10,52))+.3*spot(h,vec2(342,305),vec2(34,8))+.25*spot(h,vec2(345,120),vec2(90,45)));

  vec2 cell=floor(p/6.);
  float star=step(.988,hash(cell))*smoothstep(.45,.05,length(fract(p/6.)-.5));
  col+=star*(.5+.5*sin(time*2.+hash(cell+3.)*30.))*fill*.8;

  // Kept translucent so the real sky shows through the body.
  float alpha=clamp(fill*(.3+.32*smoothstep(.25,.7,gas)+.16*rim)+halo*.18+armRim*.12, 0., .72);
  alpha*=mix(.35,1.,condense)*smoothstep(900.,780.,p.y)*smoothstep(0.,90.,p.x);
  float palm=spot(q,vec2(1350,672),vec2(190,70))*fill;
  col+=vec3(.10,.24,.42)*palm*(.5+gas); alpha=max(alpha,palm*.62);
  vec3 rgb=col*alpha;

  float l=spot(h,vec2(255,207),vec2(27,9.*eyes+.3)), r=spot(h,vec2(418,207),vec2(27,9.*eyes+.3));
  float glow=spot(h,vec2(255,207),vec2(60,34)*flare)+spot(h,vec2(418,207),vec2(60,34)*flare);
  vec3 light=eyes*(vec3(.6,.85,.95)*(l+r)*.85+vec3(.12,.45,.7)*glow*.35);
  light+=vec3(.12,.35,.5)*spot(q,vec2(1400,650),vec2(150,28))*smoothstep(.6,1.,raise)*(.4+.4*wisps);
  rgb+=light; alpha=clamp(alpha+max(light.g,light.b),0.,1.);
  gl_FragColor=vec4(rgb,alpha);
}`;

const ease = (time: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export function createGiant(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, "attribute vec2 v; void main(){ gl_Position=vec4(v,0,1); }"],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const v = gl.getAttribLocation(program, "v");
  gl.enableVertexAttribArray(v);
  gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
  const set = (name: string, ...values: number[]) => {
    const at = gl.getUniformLocation(program, name);
    if (values.length === 2) gl.uniform2f(at, values[0], values[1]);
    else gl.uniform1f(at, values[0]);
  };

  /** `time` is in seconds since the awakening began. */
  return (time: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (time <= 0) return;
    const blink = time > 5 && time % 4.7 < 0.16 ? 0.1 : 1;
    set("size", canvas.width, canvas.height);
    set("time", time);
    set("condense", ease(time, 0, 2.8));
    set("lift", ease(time, 1.6, 2.9));
    set("raise", ease(time, 2.4, 3.9));
    set("eyes", ease(time, 2.4, 2.8) * blink);
    set("flare", 1 + 1.8 * ease(time, 2.4, 2.8) * (1 - ease(time, 2.8, 3.7)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
