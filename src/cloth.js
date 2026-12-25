/** The cloth. Every pixel looks back at 24 points of the flame and asks what the leather lets through. */
import { FLAME } from './light.js';
import { SIZE } from './puppets.js';
export const LOOKS = 24;
const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;
const FS = `#version 300 es
precision highp float; float easeDown(float a, float b, float x){ return 1. - smoothstep(b, a, x); } precision highp sampler2D; out vec4 o;
uniform vec2 res, view, lamp, flame[${LOOKS}]; uniform vec2 pos[3]; uniform float size[3], at[3], turn[3], tex, bright; uniform sampler2D skin0, skin1, skin2;
vec3 skin(int j, vec2 uv, float lod){ return j == 0 ? textureLod(skin0, uv, lod).rgb : j == 1 ? textureLod(skin1, uv, lod).rgb : textureLod(skin2, uv, lod).rgb; }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 s = (gl_FragCoord.xy / res - .5) * view; vec3 T[${LOOKS}]; for (int i = 0; i < ${LOOKS}; i++) T[i] = vec3(1.);
  for (int j = 0; j < 3; j++) {
    float t = at[j], h = size[j] * .5; vec2 p = mix(lamp, s, t) - pos[j]; float tx = turn[j] < 0. ? min(turn[j], -.07) : max(turn[j], .07); vec2 room = vec2(h * abs(tx) + .03, h + .05); if (abs(p.x) > room.x || abs(p.y) > room.y) continue;
    float gap = max((1. - t) * .0085, view.y / res.y * t), lod = max(0., log2(gap * tex / size[j] / mix(1., abs(tx), .6)));
    for (int i = 0; i < ${LOOKS}; i++) { vec2 q = (mix(flame[i], s, t) - pos[j]) / h; q.x /= tx; if (max(abs(q.x), abs(q.y)) < 1.) T[i] *= skin(j, q * vec2(.5, -.5) + .5, lod); }
  }
  vec3 pass = vec3(0.); for (int i = 0; i < ${LOOKS}; i++) pass += T[i]; pass /= float(${LOOKS});
  vec2 d = s - lamp; float r2 = dot(d, d), E = 1. / ((1. + r2) * (1. + r2)); vec2 mm = s * 1000.;
  float px = view.y / res.y, fine = easeDown(1.7, .9, px * 1000.); float weave = 1. + fine * (.025 * sin(mm.x * 1.9) * sin(mm.y * 1.9) - .025) + (hash(floor(mm * .8)) - .5) * .05, fold = 1. + .035 * sin(s.x * 5.3 + .6 * sin(s.y * 1.7)) + .02 * sin(s.x * 13. + s.y * 1.1);
  float seam = 1. - .22 * easeDown(.0035, .001, abs(abs(s.x) - .46)); 
  vec3 c = vec3(1., .47, .12) * E * 1.6 * weave * fold * seam + vec3(1., .72, .34) * (.95 * exp(-r2 / .012) + .35 * exp(-r2 / .09)); c *= pass * bright;
  c += vec3(.016, .006, .003); float low = s.y + view.y * .5; float tri = abs(fract(s.x / .055) - .5) * 2.; float e = px * 1.3; vec3 hem = mix(vec3(.05, .02, .02), vec3(.75, .1, .04), smoothstep(-e, e, low - .03 - .034 * tri)); c *= mix(hem, vec3(1.), smoothstep(-e, e, low - .046 - .034 * tri));
  c = 1. - exp(-c * 1.55); o = vec4(pow(c, vec3(1. / 1.5)), 1.);
}`;
export class Cloth {
  constructor(canvas) {
    const g = this.g = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true }); if (!g) throw new Error('WebGL2'); this.canvas = canvas; const make = (type, src) => { const s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s)); return s; };
    const p = this.p = g.createProgram(); g.attachShader(p, make(g.VERTEX_SHADER, VS)); g.attachShader(p, make(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0); this.u = (n) => (this[`_${n}`] ??= g.getUniformLocation(p, n));
    this.skins = [0, 1, 2].map((i) => { const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.uniform1i(this.u(`skin${i}`), i); return t; });
  }
  skin(i, source) { const g = this.g; g.activeTexture(g.TEXTURE0 + i); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, source); g.generateMipmap(g.TEXTURE_2D); this.tex = source.width; }
  draw({ view, lamp, points, puppets, bright }) {
    const g = this.g, c = this.canvas; g.viewport(0, 0, c.width, c.height); g.uniform2f(this.u('res'), c.width, c.height); g.uniform2f(this.u('view'), ...view); g.uniform2f(this.u('lamp'), ...lamp); g.uniform2fv(this.u('flame'), points.flat()); g.uniform2fv(this.u('pos'), puppets.flatMap((p) => [p.x, p.y])); g.uniform1fv(this.u('size'), puppets.map((p) => SIZE[p.name])); g.uniform1fv(this.u('at'), puppets.map((p) => p.t)); g.uniform1fv(this.u('turn'), puppets.map((p) => p.turn)); g.uniform1f(this.u('tex'), this.tex); g.uniform1f(this.u('bright'), bright); g.drawArrays(g.TRIANGLES, 0, 3);
  }
}
