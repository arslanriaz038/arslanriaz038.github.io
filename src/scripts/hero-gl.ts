// Hero backdrop: a full-screen shader of slow, flowing "signal" light that
// bends toward the pointer. Plain WebGL (no library, ~3 KB). Loaded lazily;
// paused when the hero is off screen.

const frag = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform vec3 uBg;
  uniform vec3 uAccent;
  uniform vec3 uCool;
  uniform float uLight;
  varying vec2 vUv;

  // Simplex-style 2D noise
  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    float t = uTime * 0.06;

    // pull space toward the pointer
    float md = length(p - m);
    p += (m - p) * 0.12 * exp(-md * 2.5);

    float n = snoise(p * 1.4 + vec2(t, -t * 0.7));
    n += 0.5 * snoise(p * 2.8 - vec2(t * 1.3, t));
    // contour lines, like a topographic map of the signal
    float lines = abs(fract(n * 3.0) - 0.5);
    float contour = smoothstep(0.03, 0.0, lines) * 0.55;

    float glowA = smoothstep(0.9, -0.2, length(p - vec2(0.55, 0.1) - m * 0.2));
    float glowB = smoothstep(1.1, -0.3, length(p - vec2(-0.6, -0.35)));

    vec3 col = uBg;
    col = mix(col, uAccent, glowA * 0.16 * (0.6 + 0.4 * n));
    col = mix(col, uCool, glowB * 0.10);
    col += contour * mix(uAccent, uCool, uv.x) * (0.18 + glowA * 0.35) * (1.0 - uLight * 0.55);
    // vignette
    col = mix(col, uBg, smoothstep(0.35, 1.15, length(uv - 0.5) * 1.4));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const vert = /* glsl */ `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const hex = (h: string): [number, number, number] => {
  const m = h.trim().replace('#', '');
  const n = parseInt(m.length === 3 ? m.replace(/./g, '$&$&') : m, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export function initHeroGL(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uTime = u('uTime'), uRes = u('uRes'), uMouse = u('uMouse');
  const uBg = u('uBg'), uAccent = u('uAccent'), uCool = u('uCool'), uLight = u('uLight');
  gl.uniform3fv(uCool, hex('#7cc6ff'));

  const readTheme = () => {
    const s = getComputedStyle(document.documentElement);
    const light = document.documentElement.dataset.theme === 'light';
    gl.uniform3fv(uBg, hex(s.getPropertyValue('--bg') || '#0b0b0c'));
    gl.uniform3fv(uAccent, hex(light ? '#9fcc1f' : s.getPropertyValue('--accent') || '#c8ff3d'));
    gl.uniform1f(uLight, light ? 1 : 0);
  };
  readTheme();
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const dpr = Math.min(devicePixelRatio, 1.5);
  const resize = () => {
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  const target = { x: 0.5, y: 0.5 };
  const mouse = { x: 0.5, y: 0.5 };
  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    target.x = (e.clientX - r.left) / r.width;
    target.y = 1 - (e.clientY - r.top) / r.height;
  });

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);

  const start = performance.now();
  const loop = () => {
    requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    mouse.x += (target.x - mouse.x) * 0.05;
    mouse.y += (target.y - mouse.y) * 0.05;
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  loop();
  canvas.classList.add('is-on');
}
