import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  BufferGeometry,
  BufferAttribute,
  ShaderMaterial,
  Points,
  AdditiveBlending,
  Color,
} from 'three';

/*
  The one special moment: scattered points (single tales) gather
  into one slowly turning ring (shared, cyclical knowledge).
  `progress` 0 → scattered, 1 → ring. Scroll drives it.
*/

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uMotion;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uR;
  uniform float uTilt;
  attribute vec3 aScatter;
  attribute vec3 aRing;
  attribute float aDelay;
  attribute float aSeed;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  float easeInOut(float t) { return t < 0.5 ? 4.0*t*t*t : 1.0 - pow(-2.0*t + 2.0, 3.0) / 2.0; }

  void main() {
    float t = easeInOut(clamp((uProgress - aDelay) / 0.55, 0.0, 1.0));

    // scattered tales drift slowly on their own
    vec3 drift = vec3(
      sin(uTime * 0.21 + aSeed * 6.28),
      cos(uTime * 0.17 + aSeed * 4.1),
      sin(uTime * 0.13 + aSeed * 2.7)
    ) * 0.35 * uMotion;
    vec3 a = aScatter + drift;

    // the ring turns slowly, and breathes a little
    float ang = uTime * 0.06 * uMotion;
    float c = cos(ang), s = sin(ang);
    vec3 r = vec3(c * aRing.x - s * aRing.y, s * aRing.x + c * aRing.y, aRing.z) * vec3(uR, uR, 1.0);
    r *= 1.0 + sin(uTime * 0.5 + aSeed * 6.28) * 0.012 * uMotion;

    vec3 p = mix(a, r, t);
    // tilt the whole ring towards the viewer
    float tilt = uTilt;
    p = vec3(p.x, p.y * cos(tilt) - p.z * sin(tilt), p.y * sin(tilt) + p.z * cos(tilt));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.6 + aSeed * 0.9) * (9.0 / -mv.z);
    vColor = aColor;
    vAlpha = mix(0.55, 0.95, t);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

function rand(seed) {
  // small deterministic PRNG so the scene looks the same every load
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createHero(canvas, { reducedMotion }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return null; // no WebGL: the page still works, the hero is just type
  }

  const small = window.matchMedia('(max-width: 760px)').matches;
  const count = small ? 420 : 900;

  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.set(0, 0, 9);

  const rnd = rand(7);
  const scatter = new Float32Array(count * 3);
  const ring = new Float32Array(count * 3);
  const delay = new Float32Array(count);
  const seed = new Float32Array(count);
  const color = new Float32Array(count * 3);
  const palette = [new Color('#C99A8C'), new Color('#E9D3C8'), new Color('#B4483F'), new Color('#F2ECE4')];

  for (let i = 0; i < count; i++) {
    // scattered: a wide, loose cloud
    scatter[i * 3] = (rnd() - 0.5) * (small ? 9 : 15);
    scatter[i * 3 + 1] = (rnd() - 0.5) * 9;
    scatter[i * 3 + 2] = (rnd() - 0.5) * 6;

    // ring: a soft band with some thickness
    const a = (i / count) * Math.PI * 2 + rnd() * 0.05;
    // unit ring; its radius (uR) follows the screen shape
    const band = 1 + ((rnd() - 0.5) * 0.38 * (rnd() < 0.85 ? 1 : 3)) / 2.9;
    ring[i * 3] = Math.cos(a) * band;
    ring[i * 3 + 1] = Math.sin(a) * band;
    ring[i * 3 + 2] = (rnd() - 0.5) * 0.3;

    delay[i] = rnd() * 0.45;
    seed[i] = rnd();
    const c = palette[rnd() < 0.12 ? 2 : rnd() < 0.5 ? 0 : rnd() < 0.7 ? 1 : 3];
    color.set([c.r, c.g, c.b], i * 3);
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(ring, 3)); // for bounds only
  geo.setAttribute('aScatter', new BufferAttribute(scatter, 3));
  geo.setAttribute('aRing', new BufferAttribute(ring, 3));
  geo.setAttribute('aDelay', new BufferAttribute(delay, 1));
  geo.setAttribute('aSeed', new BufferAttribute(seed, 1));
  geo.setAttribute('aColor', new BufferAttribute(color, 3));

  const uniforms = {
    uProgress: { value: reducedMotion ? 1 : 0 },
    uTime: { value: 0 },
    uMotion: { value: reducedMotion ? 0 : 1 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    uSize: { value: small ? 10 : 12 },
    uR: { value: 2.9 },
    uTilt: { value: -0.7 },
  };
  const mat = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // keep the whole ring on screen: at most ~88% of the visible half-width
    const halfW = Math.tan((camera.fov / 2) * (Math.PI / 180)) * camera.position.z * camera.aspect;
    uniforms.uR.value = Math.min(2.9, halfW * 0.88);
    // narrow screens see a rounder ring, wide ones a tilted ellipse
    uniforms.uTilt.value = camera.aspect < 1 ? -0.3 : -0.7;
    render();
  }

  function render() {
    renderer.render(scene, camera);
  }

  let running = false;
  let raf = 0;
  const start = performance.now();
  function loop() {
    uniforms.uTime.value = (performance.now() - start) / 1000;
    render();
    raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', resize);

  return {
    setProgress(p) {
      uniforms.uProgress.value = p;
      if (!running) render();
    },
    // only animate while the hero can be seen
    setActive(on) {
      if (reducedMotion) return;
      if (on && !running) {
        running = true;
        loop();
      } else if (!on && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    },
  };
}
