import { LOGO_GLYPHS } from '../data/logoGlyphs.js';

// The glowing ball of sparks that turns into the "24" of the logo. Drawn with WebGL.

// Where the "24" sits in the logo artwork: x, y, width, height.
export const LOGO_24_BOX = [1113.5, 4, 394, 239.5];

const VERTEX = (size) => `precision mediump float;
attribute vec3 d; attribute float r; attribute vec2 g;
uniform float t,F,S,G,asp,px,K,gs,gy,oy,M;
varying float a,h;
void main(){
  float n=sin(d.x*3.1+t)*sin(d.y*2.7-t*.8)*sin(d.z*3.3+t*.6)+.35*sin(d.x*7.-t*1.3+d.y*5.);
  float c=cos(t*.15),s=sin(t*.15);
  vec3 q=vec3(d.x*c+d.z*s,d.y,d.z*c-d.x*s);
  vec3 p=q*(${size.toFixed(2)}+.1*n)*mix(.35,1.,F);
  p+=normalize(q+vec3(r-.5,sin(r*40.)*.5,0.))*S*(.1+r*.8);
  p.y+=S*S*r*.35;
  vec3 k=vec3(g*gs+vec2(0.,gy),0.);
  k.xy+=.003*vec2(sin(t*2.+r*50.),cos(t*2.+r*40.));
  p=mix(p,k,G);
  float w=1.6/(2.-p.z*(1.-G)*.5);
  gl_Position=vec4(p.x*w*K/asp,p.y*w*K+oy*(1.-G),0.,1.);
  gl_PointSize=px*mix(1.8+1.6*r+S*2.2,2.6,G)*w;
  float e=1.-abs(q.z);
  a=mix(F*(.015+.95*e*e*e)*(1.+S*.6),.92-.92*M,G);
  h=mix(clamp(.5+.5*q.y+n*.5,0.,1.),r*r*.3,G);
}`;

const FRAGMENT = `precision mediump float;
varying float a,h;
uniform float G;
void main(){
  vec2 u=gl_PointCoord-.5;
  if(dot(u,u)>.25) discard;
  gl_FragColor=vec4(mix(mix(vec3(.93,.05,.3),vec3(.93,.09,.2),G),vec3(.98,.95,.94),h*h),a);
}`;

// Points inside the "24", 1.5 units wide around the middle.
function logoPoints() {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const [x0, y0, boxWidth, boxHeight] = LOGO_24_BOX;
  const { width, height } = Object.assign(canvas, { width: boxWidth * 2, height: boxHeight * 2 });
  context.scale(2, 2);
  context.translate(-x0, -y0);
  LOGO_GLYPHS.filter((glyph) => glyph.kind === 'accent').forEach((glyph) =>
    context.fill(new Path2D(glyph.d)),
  );
  const { data } = context.getImageData(0, 0, width, height);
  const points = [];
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      if (data[(y * width + x) * 4 + 3] > 128) {
        points.push([((x - width / 2) / width) * 1.5, ((height / 2 - y) / width) * 1.5]);
      }
    }
  }
  return points;
}

// For each spark: its place on the ball (3), a random number (1) and its place in the "24" (2).
function sparkData(count) {
  const data = new Float32Array(count * 6);
  const points = logoPoints();
  const golden = Math.PI * (3 - Math.sqrt(5));
  // Mixed order, so a slow device that draws fewer sparks thins the ball out evenly.
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const [px, py] = points[Math.floor(Math.random() * points.length)] ?? [0, 0];
    data.set(
      [Math.cos(golden * i) * ring, y, Math.sin(golden * i) * ring, Math.random(), px, py],
      order[i] * 6,
    );
  }
  return data;
}

// form, scatter, forge and metal go from 0 to 1 and say how far each step has come.
export function makeSparks(canvas, { count, dot, size }) {
  const sparks = {
    on: false,
    form: 0,
    scatter: 0,
    forge: 0,
    metal: 0,
    logoScale: 1,
    logoY: 0,
    orbY: 0,
    render() {},
    destroy() {},
  };
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'high-performance',
  });
  if (!gl) return sparks;

  const program = gl.createProgram();
  const addShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  addShader(gl.VERTEX_SHADER, VERTEX(size));
  addShader(gl.FRAGMENT_SHADER, FRAGMENT);
  gl.linkProgram(program);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, sparkData(count), gl.STATIC_DRAW);
  [
    ['d', 3, 0],
    ['r', 1, 12],
    ['g', 2, 16],
  ].forEach(([name, items, offset]) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, items, gl.FLOAT, false, 24, offset);
  });
  const uniforms = Object.fromEntries(
    ['t', 'F', 'S', 'G', 'asp', 'px', 'K', 'gs', 'gy', 'oy', 'M'].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  );
  const set = (name, value) => gl.uniform1f(uniforms[name], value);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  gl.clearColor(0.0314, 0.0314, 0.0314, 1);

  // Slow devices draw fewer sparks at a lower resolution.
  let drawn = count;
  let sharpest = 1.25;
  let frames = 0;
  let slowFrames = 0;
  let last = 0;
  const watchSpeed = (now) => {
    const gap = now - last;
    last = now;
    if (gap >= 200) return;
    frames++;
    if (gap > 24) slowFrames++;
    if (frames < 20) return;
    if (slowFrames > 9 && drawn > 4000) {
      drawn = Math.floor(drawn * 0.65);
      sharpest = Math.max(0.75, sharpest - 0.25);
    }
    frames = slowFrames = 0;
  };

  sparks.render = () => {
    const now = performance.now();
    watchSpeed(now);
    const area = canvas.clientWidth * canvas.clientHeight || 1;
    const density = Math.min(window.devicePixelRatio || 1, sharpest, Math.max(0.8, Math.sqrt(1.8e6 / area)));
    const w = Math.floor(canvas.clientWidth * density);
    const h = Math.floor(canvas.clientHeight * density);
    if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    set('t', now / 1000);
    set('F', sparks.form);
    set('S', sparks.scatter);
    set('G', sparks.forge);
    set('M', sparks.metal);
    set('gs', sparks.logoScale);
    set('gy', sparks.logoY);
    set('oy', sparks.orbY);
    set('asp', w / h);
    set('K', w < h ? (w / h) * 1.35 : 1);
    set('px', density * dot);
    gl.drawArrays(gl.POINTS, 0, drawn);
  };
  // Browsers only allow a few WebGL pictures at once, so hand this one back.
  sparks.destroy = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
  return sparks;
}
