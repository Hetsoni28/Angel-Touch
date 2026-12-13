/**
 * "The pour": the liquid animation in the home hero (WebGL2, no dependencies).
 *
 * A thin stream of warm oil falls onto a point, and the next treatment photo
 * spreads out from there as a pool with a glossy, refracting rim, the way oil is
 * poured over the forehead in Shirodhara.
 *
 * Wide screens: the photo fills the hero and the left side falls into shadow
 * behind the words. Phones and tablets: the photo fills the upper part and melts
 * into the dark, with the words below it.
 *
 * Draws only while something moves, so an idle hero costs nothing.
 */

type Point = [number, number]

const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes;
uniform vec3 uPaper;
uniform float uTime, uR, uHead, uTail, uImpact, uSeed, uHasFrom, uWidth;
uniform float uBand;               // share of the height the photo fills (1 = all of it)
uniform vec2 uAt;                 // where the stream lands (0–1, y down)
uniform sampler2D uFrom, uTo;
uniform vec4 uFromFit, uToFit;    // xy = visible fraction of the photo, z = zoom, w = how far right it sits
uniform vec2 uFromAt, uToAt;      // focal points
uniform vec4 uRip[4];             // pointer ripples: x, y, age, strength

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ return noise(p)*.55 + noise(p*2.03+7.1)*.29 + noise(p*4.1+3.7)*.16; }

// Same crop as CSS object-fit: cover + object-position at the focal point.
// fit.w moves the photo right, so its subject clears the headline; the side it leaves
// falls into shadow. Lightly sharpened, because it fills the whole screen.
vec3 photo(sampler2D t, vec2 uv, vec4 fit, vec2 at){
  float fade = fit.w > 0. ? smoothstep(fit.w, fit.w + .22, uv.x) : 1.;
  fade *= uBand < 1. ? 1. - smoothstep(uBand * .62, uBand, uv.y) : 1.;
  uv.x -= fit.w;
  uv.y /= uBand;
  uv = at + (uv - at) / fit.z;
  vec2 q = clamp(at * (1. - fit.xy) + uv * fit.xy, .001, .999);
  vec2 e = 1. / vec2(textureSize(t, 0));
  vec3 c = texture(t, q).rgb;
  vec3 blur = (texture(t, q + vec2(e.x, 0.)).rgb + texture(t, q - vec2(e.x, 0.)).rgb + texture(t, q + vec2(0., e.y)).rgb + texture(t, q - vec2(0., e.y)).rgb) * .25;
  return mix(uPaper, clamp(c + (c - blur) * .7, 0., 1.), fade);
}

// Where the words are, the light goes: left and bottom on wide screens, below the photo on tall ones.
float light(vec2 uv){
  if (uBand < 1.) return mix(1., .22, smoothstep(uBand * .52, uBand * .86, uv.y));
  float corner = (1. - smoothstep(.10, .30, uv.y)) * (1. - smoothstep(.44, .66, uv.x));   // behind the line at the top
  return mix(.13, 1., smoothstep(.10, .63, uv.x)) * mix(1., .34, smoothstep(.70, 1., uv.y)) * (1. - .62 * corner);
}

void main(){
  vec2 uv = vec2(gl_FragCoord.x / uRes.x, 1. - gl_FragCoord.y / uRes.y);
  float asp = uRes.x / uRes.y;
  vec2 k = vec2(asp, 1.);
  vec2 p = uv * k, c = uAt * k;
  float px = 1. / uRes.y;

  // Gentle rings where the visitor's pointer touches the oil
  vec2 bend = vec2(0.); float gleam = 0.;
  for (int i = 0; i < 4; i++) {
    if (uRip[i].w <= 0.) continue;
    vec2 rv = p - uRip[i].xy * k; float rd = length(rv), age = uRip[i].z;
    float front = rd - age * .34;
    float w = sin(front * 62.) * exp(-front*front*130.) * exp(-age * 1.9) * uRip[i].w;
    bend += rv / max(rd, 1e-4) * w; gleam += w;
  }

  // The pool
  vec2 v = p - c; float d = length(v); vec2 dir = v / max(d, 1e-4);
  // Surface tension: two slow lobes and a slight unevenness, never a ragged edge
  float lobes = noise(dir * .95 + uSeed) - .5;
  float uneven = noise(p * 1.9 + uSeed * 1.7) - .5;
  float s = uR <= 0. ? -1. : uR * (1. + .55 * lobes) + .17 * uneven * smoothstep(.08, .7, uR) - d;
  float inside = smoothstep(-px * 1.2, px * 1.2, s);

  // Rounded rim (the meniscus), and rings while the stream is still falling
  float rim = min(.010 + .045 * uR, .05);
  float h = s > 0. ? exp(-s / rim) : 0.;
  float ring = sin(d * 74. - uTime * 15.) * exp(-d * 8.5) * uImpact;
  vec2 tilt = dir * (h * .085 + ring * .011) + bend * .012;
  float lit = dot(dir, normalize(vec2(-.55, -.83)));
  float shine = max(lit, 0.), shade = max(-lit, 0.);

  vec3 gold = vec3(.93, .74, .44), amber = vec3(.72, .45, .16);

  vec3 under = uHasFrom > .5 ? photo(uFrom, uv + bend * .012 / k, uFromFit, uFromAt) : uPaper;
  under += gleam * .05;
  under *= 1. - vec3(.16, .21, .27) * exp(min(s, 0.) / .015) * step(1e-4, uR) * (1. - inside);   // contact shadow
  vec3 pool = photo(uTo, uv - tilt / k, uToFit, uToAt);
  // Fresh oil is golden; it clears from the middle out as it spreads, and the photo comes up through it
  float clear = smoothstep(.10, .62, uR - d * .55);
  vec3 honey = mix(vec3(.90, .66, .33), vec3(.97, .83, .58), smoothstep(.0, .16, s) * .8);
  honey = mix(honey, dot(pool, vec3(.3, .6, .1)) * vec3(1.25, .92, .5), .18);
  pool = mix(honey, pool, clear * .93 + .07 * smoothstep(1., 1.6, uR));
  float film = exp(-max(s, 0.) * 6.) * .6;
  pool = mix(pool, pool * vec3(1.08, .93, .66) + gold * .13, film);
  pool = mix(pool, gold, h * h * .34);
  pool += (vec3(1., .95, .82) * pow(shine, 1.6) * pow(h, 1.4) * .62) - shade * h * .2;
  pool += (ring * .12 + gleam * .07) * vec3(1., .95, .85);
  vec3 col = mix(under, pool, inside);
  float lum = mix(light(uv), 1., uHasFrom > .5 ? 0. : 1. - inside);
  col = col * lum + uPaper * (1. - lum) * .8;                                      // shadows stay warm, never flat black
  col += (hash(gl_FragCoord.xy + uSeed) - .5) * .022;                             // fine grain

  // The stream: thins as it falls, wavers slightly, flares where it lands
  float reach = min(uHead, c.y);
  float fall = clamp(p.y / max(c.y, .001), 0., 1.);
  float xc = c.x + .0035 * sin(p.y * 8. + uTime * 4.2) * fall * (1. - smoothstep(.85, 1., fall) * .7);
  float w = uWidth * mix(1.5, .78, sqrt(fall));
  w += uWidth * 1.1 * exp(-(c.y - p.y) / (uWidth * 1.4)) * step(c.y, uHead + .001);
  float q = (p.x - xc) / w;
  float body = smoothstep(1., 1. - px * 1.6 / w, abs(q)) * step(uTail, p.y) * step(p.y, reach);
  vec2 b = (p - vec2(xc, uHead)) / (uWidth * 1.9);                               // rounded leading drop
  float drop = (uHead < c.y && uHead > 0.) ? smoothstep(1., .82, length(b * vec2(1., b.y < 0. ? .45 : 1.))) : 0.;
  vec2 tb = (p - vec2(xc, uTail)) / (uWidth * 1.2);                              // rounded tail
  drop = max(drop, (uTail > 0. && uTail < c.y) ? smoothstep(1., .8, length(tb)) : 0.);
  float oil = max(body, drop);
  if (oil > 0.) {
    float e = clamp(drop > body ? b.x : q, -1., 1.);
    vec3 liquid = mix(gold * 1.06, amber, pow(abs(e), 2.4));
    liquid = mix(liquid, (uHasFrom > .5 ? photo(uFrom, uv + vec2(e * .03, 0.), uFromFit, uFromAt) : uPaper) * vec3(1.05, .86, .55), uHasFrom > .5 ? .34 : .06);
    liquid += vec3(1., .97, .88) * smoothstep(.22, .0, abs(e + .38)) * .75;
    col = mix(col, liquid, oil);
  }
  o = vec4(clamp(col, 0., 1.), 1.);
}`

type Slide = { tex: WebGLTexture; w: number; h: number; at: Point; shift: number; since: number }

/** Seconds at normal speed. */
const FALL = 0.52
const CUT = 1.35
const GROW = 2.5
const TOTAL = FALL + GROW
const DRIFT = 10

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

export class PourRenderer {
  private gl: WebGL2RenderingContext
  private prog: WebGLProgram
  private loc = new Map<string, WebGLUniformLocation | null>()
  private slides = new Map<number, Slide>()
  private ripples: { x: number; y: number; t: number; a: number }[] = []
  private from = -1
  private to = -1
  private queued = -1
  private clock = 0 // seconds into the current pour
  private speed = 1
  private pouring = false
  private raf = 0
  private last = 0
  private now = 0
  private seed = 1.3
  private visible = true
  private band = 1
  private blank: WebGLTexture

  /** Called when a pour has finished and the new picture is fully in view. */
  onSettled: ((index: number) => void) | null = null
  /** Called the moment the oil touches down. */
  onLand: ((index: number) => void) | null = null

  private constructor(
    private canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext,
    prog: WebGLProgram
  ) {
    this.gl = gl
    this.prog = prog
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    this.blank = gl.createTexture() as WebGLTexture
    gl.bindTexture(gl.TEXTURE_2D, this.blank)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([23, 18, 14, 255]))
    gl.uniform1i(this.u('uFrom'), 0)
    gl.uniform1i(this.u('uTo'), 1)
    // The hero's own dark (#17120e): the photos rise out of it
    gl.uniform3f(this.u('uPaper'), 23 / 255, 18 / 255, 14 / 255)
    this.resize()
  }

  /** Returns null when WebGL2 isn't available (the caller then shows plain photos). */
  static create(canvas: HTMLCanvasElement): PourRenderer | null {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return null
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)
      if (!s) return null
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s
      console.warn('[Hero] shader:', gl.getShaderInfoLog(s))
      return null
    }
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    const prog = gl.createProgram()
    if (!vs || !fs || !prog) return null
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
    return new PourRenderer(canvas, gl, prog)
  }

  private u(name: string) {
    if (!this.loc.has(name)) this.loc.set(name, this.gl.getUniformLocation(this.prog, name))
    return this.loc.get(name) as WebGLUniformLocation | null
  }

  has(index: number) {
    return this.slides.has(index)
  }

  /** `at`: the point the oil lands on (0–1 of the photo). `shift`: how far right the photo sits (0–1 of the hero). */
  addPhoto(index: number, img: HTMLImageElement, at: Point, shift = 0) {
    const { gl } = this
    const tex = gl.createTexture()
    if (!tex || !img.naturalWidth) return
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    this.slides.set(index, { tex, w: img.naturalWidth, h: img.naturalHeight, at, shift, since: 0 })
    if (this.queued === index) this.pour(index)
  }

  /** Show a photo straight away, without pouring. */
  show(index: number) {
    const s = this.slides.get(index)
    if (!s) return
    s.since = this.now
    this.from = this.to = index
    this.pouring = false
    this.wake()
  }

  /** Pour to a photo. `quick` is for a visitor's own choice: same motion, less waiting. */
  pour(index: number, quick = false) {
    if (!this.slides.has(index)) { this.queued = index; return }
    if (this.pouring) {
      // Let the oil that is already falling finish, only faster
      this.queued = index === this.to ? -1 : index
      this.speed = Math.max(this.speed, 2.6)
      return
    }
    if (index === this.to) return
    this.from = this.to
    ;(this.slides.get(index) as Slide).since = this.now
    this.queued = -1
    this.to = index
    this.clock = 0
    this.landed = false
    this.speed = quick ? 1.75 : 1
    this.seed = 1.3 + ((index * 2.71 + this.now) % 9)
    this.pouring = true
    this.wake()
  }
  private landed = false

  ripple(x: number, y: number, strength = 1) {
    const r = this.ripples
    const prev = r[r.length - 1]
    if (prev && this.now - prev.t < 0.12) return
    r.push({ x, y, t: this.now, a: strength })
    if (r.length > 4) r.shift()
    this.wake()
  }

  setVisible(v: boolean) {
    this.visible = v
    if (v) this.wake()
  }

  resize() {
    const r = this.canvas.getBoundingClientRect()
    // Below this width the words sit under the photo (matches the lg: breakpoint in HeroStage)
    this.band = r.width < 1024 ? 0.64 : 1
    const dpr = Math.min(window.devicePixelRatio || 1, this.band < 1 ? 1.75 : 2)
    const w = Math.max(1, Math.round(r.width * dpr))
    const h = Math.max(1, Math.round(r.height * dpr))
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w
      this.canvas.height = h
      this.gl.viewport(0, 0, w, h)
    }
    this.draw()
  }

  private wake() {
    if (this.raf || !this.visible) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.tick)
  }

  private tick = (t: number) => {
    this.raf = 0
    const dt = Math.min(0.05, (t - this.last) / 1000)
    this.last = t
    this.now += dt
    if (this.pouring) {
      this.clock += dt * this.speed
      if (!this.landed && this.clock >= FALL) {
        this.landed = true
        this.onLand?.(this.to)
      }
      if (this.clock >= TOTAL) {
        this.pouring = false
        this.from = this.to
        this.draw()
        this.onSettled?.(this.to)
        if (this.queued >= 0) this.pour(this.queued, true)
      }
    }
    this.ripples = this.ripples.filter((r) => this.now - r.t < 2.6)
    this.draw()
    const drifting = this.to >= 0 && this.now - (this.slides.get(this.to)?.since ?? -99) < DRIFT
    if (this.visible && (this.pouring || drifting || this.ripples.length)) {
      this.raf = requestAnimationFrame(this.tick)
    }
  }

  private fit(s: Slide | undefined, which: 'From' | 'To') {
    const { gl } = this
    const ca = this.canvas.width / (this.canvas.height * this.band)
    const ia = s ? s.w / s.h : 1
    const age = s ? clamp01((this.now - s.since) / DRIFT) : 0
    // A slow push-in that eases to a stop
    const zoom = 1 + 0.05 * (1 - Math.pow(1 - age, 2))
    gl.uniform4f(this.u(`u${which}Fit`), Math.min(1, ca / ia), Math.min(1, ia / ca), zoom, this.band < 1 ? 0 : (s?.shift ?? 0))
    gl.uniform2f(this.u(`u${which}At`), s?.at[0] ?? 0.5, s?.at[1] ?? 0.5)
    gl.activeTexture(which === 'From' ? gl.TEXTURE0 : gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, s?.tex ?? this.blank)
  }

  private draw() {
    const { gl } = this
    const to = this.slides.get(this.to)
    const from = this.slides.get(this.from)
    const at: Point = !to ? [0.5, 0.45] : this.band < 1 ? [to.at[0], to.at[1] * this.band] : [to.at[0] + to.shift, to.at[1]]
    const asp = this.canvas.width / this.canvas.height

    let R = 0, head = 0, tail = 0, impact = 0
    if (this.pouring) {
      const t = this.clock
      head = at[1] * Math.pow(clamp01(t / FALL), 2)
      if (t >= FALL) head = at[1] + 0.01
      tail = t > CUT ? at[1] * Math.pow((t - CUT) / 0.42, 2) : 0
      const x = clamp01((t - FALL) / GROW)
      // A small puddle first, then it lets go and runs
      const far = Math.hypot(Math.max(at[0], 1 - at[0]) * asp, Math.max(at[1], 1 - at[1])) * 1.75
      R = x > 0 ? 0.11 * (1 - Math.exp(-x * 14)) + far * ease(clamp01((x - 0.1) / 0.9)) : 0
      impact = t < FALL ? 0 : t < CUT + 0.4 ? 1 : Math.exp(-(t - CUT - 0.4) * 2.6)
    } else if (this.to >= 0) {
      R = 50
    }
    // Between pours the stream is simply gone
    if (!this.pouring) { head = 0; tail = 9 }

    gl.uniform2f(this.u('uRes'), this.canvas.width, this.canvas.height)
    gl.uniform1f(this.u('uTime'), this.now)
    gl.uniform1f(this.u('uR'), R)
    gl.uniform1f(this.u('uHead'), head)
    gl.uniform1f(this.u('uTail'), tail)
    gl.uniform1f(this.u('uImpact'), impact)
    gl.uniform1f(this.u('uSeed'), this.seed)
    gl.uniform1f(this.u('uBand'), this.band)
    gl.uniform1f(this.u('uHasFrom'), from ? 1 : 0)
    gl.uniform1f(this.u('uWidth'), this.band < 1 ? 0.0046 : 0.0058)
    gl.uniform2f(this.u('uAt'), at[0], at[1])
    this.fit(from, 'From')
    this.fit(to, 'To')
    const rip = new Float32Array(16)
    this.ripples.forEach((r, i) => rip.set([r.x, r.y, this.now - r.t, r.a], i * 4))
    gl.uniform4fv(this.u('uRip'), rip)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    this.visible = false
    this.onSettled = this.onLand = null
    for (const s of this.slides.values()) this.gl.deleteTexture(s.tex)
    this.slides.clear()
    this.gl.deleteProgram(this.prog)
  }
}
