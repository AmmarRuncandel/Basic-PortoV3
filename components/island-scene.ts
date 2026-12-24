import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  ConeGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { buildGraph, elevation, findRoute, nearestNode, surface } from "@/lib/island";

export type RouteStats = { visited: number; total: number };
export type IslandScene = {
  randomGoal: () => void;
  setActive: (active: boolean) => void;
  setTheme: (dark: boolean) => void;
  dispose: () => void;
};

const INTRO = 2.6;
const SEARCH = 1.3;
const DRAW = 0.9;
const AUTO_ROUTES = 3;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (t: number) => Math.max(0, Math.min(1, t));

export function createIslandScene(
  canvas: HTMLCanvasElement,
  options: { reducedMotion: boolean; dark: boolean; onRoute: (stats: RouteStats) => void },
): IslandScene {
  const { reducedMotion, onRoute } = options;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const pixelRatio = Math.min(window.devicePixelRatio, 1.75);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 1, 120);
  const nodes = buildGraph();

  // Daratan dan laut dangkal, diwarnai seperti peta laut lengkap dengan garis kontur.
  const terrain = new PlaneGeometry(18, 18, 210, 210);
  terrain.rotateX(-Math.PI / 2);
  const position = terrain.getAttribute("position") as BufferAttribute;
  const heights = new Float32Array(position.count);
  for (let i = 0; i < position.count; i++) {
    const h = elevation(position.getX(i), position.getZ(i));
    heights[i] = h;
    position.setY(i, Math.max(0, h));
  }
  terrain.setAttribute("aHeight", new BufferAttribute(heights, 1));
  terrain.computeVertexNormals();
  const night = { value: 0 };
  const terrainMaterial = new ShaderMaterial({
    transparent: true,
    uniforms: { uNight: night },
    vertexShader: /* glsl */ `
      attribute float aHeight;
      varying float vHeight;
      varying vec3 vNormal;
      void main() {
        vHeight = aHeight;
        vNormal = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uNight;
      varying float vHeight;
      varying vec3 vNormal;
      float contour(float v, float width) {
        float d = abs(fract(v - 0.5) - 0.5) / fwidth(v);
        return 1.0 - smoothstep(width - 0.5, width + 0.5, d);
      }
      void main() {
        vec3 ink = mix(vec3(0.082, 0.137, 0.231), vec3(0.60, 0.72, 0.82), uNight);
        if (vHeight < 0.0) {
          float depth = -vHeight;
          float band = floor(depth / 0.55);
          vec3 shallow = mix(vec3(0.925, 0.965, 0.980), vec3(0.145, 0.300, 0.420), uNight);
          vec3 water = mix(vec3(0.784, 0.875, 0.933), vec3(0.075, 0.161, 0.247), uNight);
          vec3 color = mix(shallow, water, clamp(band / 4.0, 0.0, 1.0));
          color = mix(color, ink, contour(depth / 0.55, 0.6) * 0.16);
          gl_FragColor = vec4(color, 1.0 - smoothstep(2.0, 2.7, depth));
          return;
        }
        vec3 low = mix(vec3(0.965, 0.898, 0.722), vec3(0.560, 0.500, 0.350), uNight);
        vec3 high = mix(vec3(0.780, 0.784, 0.560), vec3(0.330, 0.420, 0.330), uNight);
        vec3 color = mix(low, high, smoothstep(0.25, 1.35, vHeight));
        float light = dot(normalize(vNormal), normalize(vec3(-0.55, 0.75, -0.35)));
        color *= 0.70 + 0.42 * light;
        color = mix(color, ink, contour(vHeight / 0.16, 0.5) * 0.22);
        color = mix(ink, color, smoothstep(0.0, 0.035, vHeight));
        gl_FragColor = vec4(color, 1.0);
      }`,
  });
  const land = new Mesh(terrain, terrainMaterial);
  land.renderOrder = -1; // digambar dulu; jalan dan titik transparan menyusul di atasnya
  scene.add(land);

  // Jaringan jalan.
  const linePositions: number[] = [];
  nodes.forEach((a, i) => {
    a.links.forEach((j) => {
      if (j < i) return;
      const b = nodes[j];
      const mx = (a.x + b.x) / 2;
      const mz = (a.z + b.z) / 2;
      const mid = [mx, Math.max(surface(mx, mz), (a.y + b.y) / 2) + 0.03, mz];
      linePositions.push(a.x, a.y + 0.03, a.z, mid[0], mid[1], mid[2]);
      linePositions.push(mid[0], mid[1], mid[2], b.x, b.y + 0.03, b.z);
    });
  });
  const roads = new BufferGeometry();
  roads.setAttribute("position", new BufferAttribute(new Float32Array(linePositions), 3));
  const roadMaterial = new LineBasicMaterial({ color: "#15233b", transparent: true, opacity: 0.26, depthWrite: false });
  scene.add(new LineSegments(roads, roadMaterial));

  // Titik: aVisit adalah urutan diperiksa A* (0..1), atau 9 bila tidak disentuh.
  const dots = new BufferGeometry();
  dots.setAttribute(
    "position",
    new BufferAttribute(new Float32Array(nodes.flatMap((n) => [n.x, n.y + 0.06, n.z])), 3),
  );
  const visitOrder = new BufferAttribute(new Float32Array(nodes.length).fill(9), 1);
  dots.setAttribute("aVisit", visitOrder);
  const dotMaterial = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uSearch: { value: 0 }, uScale: { value: 1 }, uNight: night },
    vertexShader: /* glsl */ `
      attribute float aVisit;
      uniform float uSearch;
      uniform float uScale;
      varying float vOn;
      void main() {
        float age = uSearch - aVisit;
        vOn = smoothstep(0.0, 0.04, age);
        float pop = vOn * (1.0 + 0.9 * (1.0 - smoothstep(0.0, 0.25, age)));
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = uScale * (0.07 + 0.035 * pop) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uNight;
      varying float vOn;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float alpha = 1.0 - smoothstep(0.42, 0.5, d);
        vec3 color = mix(
          mix(vec3(0.082, 0.137, 0.231), vec3(0.902, 0.929, 0.957), uNight),
          mix(vec3(0.769, 0.078, 0.416), vec3(1.0, 0.416, 0.663), uNight),
          vOn);
        gl_FragColor = vec4(color, alpha * mix(0.6, 0.95, vOn));
      }`,
  });
  scene.add(new Points(dots, dotMaterial));

  const routeMaterial = new MeshBasicMaterial({ color: new Color("#c4146a") });
  const route = new Mesh(new BufferGeometry(), routeMaterial);
  scene.add(route);

  const inkMaterial = new MeshBasicMaterial({ color: new Color("#15233b") });
  const ball = new SphereGeometry(0.17, 20, 14);
  const cone = new ConeGeometry(0.13, 0.42, 20);
  cone.rotateX(Math.PI);
  const startPin = new Mesh(ball, inkMaterial);
  const goalHead = new Mesh(ball, routeMaterial);
  const goalTip = new Mesh(cone, routeMaterial);
  scene.add(startPin, goalHead, goalTip);

  let start = nearestNode(nodes, -3.9, 5);
  let goal = nearestNode(nodes, 3.9, 5);
  let routeStart = 0;
  let autoLeft = reducedMotion ? 0 : AUTO_ROUTES;

  const placeGoal = (drop: number) => {
    const n = nodes[goal];
    goalTip.position.set(n.x, n.y + 0.24 + drop, n.z);
    goalHead.position.set(n.x, n.y + 0.52 + drop, n.z);
  };

  const plan = (time: number) => {
    const { path, visited } = findRoute(nodes, start, goal);
    visitOrder.array.fill(9);
    visited.forEach((n, i) => (visitOrder.array[n] = i / visited.length));
    visitOrder.needsUpdate = true;

    const points: Vector3[] = [];
    path.forEach((n, i) => {
      const a = nodes[n];
      points.push(new Vector3(a.x, a.y + 0.1, a.z));
      const b = nodes[path[i + 1]];
      if (b) {
        const x = (a.x + b.x) / 2;
        const z = (a.z + b.z) / 2;
        points.push(new Vector3(x, Math.max(surface(x, z), (a.y + b.y) / 2) + 0.1, z));
      }
    });
    route.geometry.dispose();
    route.geometry =
      points.length > 1
        ? new TubeGeometry(new CatmullRomCurve3(points, false, "centripetal"), points.length * 5, 0.062, 8)
        : new BufferGeometry();
    route.geometry.setDrawRange(0, 0);
    startPin.position.set(nodes[start].x, nodes[start].y + 0.12, nodes[start].z);
    routeStart = time;
    onRoute({ visited: visited.length, total: nodes.length });
  };

  const setGoal = (next: number) => {
    if (next === goal) return;
    // Perjalanan dilanjutkan dari tujuan sebelumnya.
    start = goal;
    goal = next;
    plan(elapsed);
    if (reducedMotion) renderOnce();
  };

  const pickRandomGoal = () => {
    const here = nodes[goal];
    const far = nodes
      .map((n, i) => ({ i, d: Math.hypot(n.x - here.x, n.z - here.z) }))
      .filter((n) => n.d > 5);
    setGoal(far[Math.floor(Math.random() * far.length)].i);
  };

  const pointer = new Vector2();
  const drift = new Vector2();
  const target = new Vector3();
  let distance = 24;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const wide = w >= 1024;
    camera.aspect = aspect;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    distance = Math.max(wide ? 25 : 37, (wide ? 21 : 12.4) / (2 * half * aspect));
    // Geser pulau ke kanan pada layar lebar, ke bawah pada layar sempit.
    if (wide) camera.setViewOffset(w, h, -w * 0.21, h * 0.035, w, h);
    else camera.setViewOffset(w, h, 0, -h * 0.2, w, h);
    dotMaterial.uniforms.uScale.value = (h * pixelRatio) / half;
    if (reducedMotion) renderOnce();
  };

  const draw = (time: number) => {
    // Kamera mulai tepat di atas (huruf A terbaca seperti logo), lalu merunduk.
    const intro = reducedMotion ? 1 : ease(clamp((time - 0.5) / INTRO));
    const angle = (89.5 - 39 * intro) * (Math.PI / 180);
    drift.lerp(pointer, 0.04);
    target.set(0, 0, 0.2);
    camera.position.set(
      Math.sin(drift.x * 0.16 * intro) * distance * Math.cos(angle),
      Math.sin(angle) * distance,
      Math.cos(angle) * distance + drift.y * 0.8 * intro,
    );
    camera.lookAt(target);

    const t = reducedMotion ? 99 : time - routeStart;
    dotMaterial.uniforms.uSearch.value = clamp(t / SEARCH) * 1.3;
    const count = route.geometry.index?.count ?? 0;
    const shown = Math.floor((count * ease(clamp((t - SEARCH) / DRAW))) / 3) * 3;
    route.geometry.setDrawRange(0, shown);
    placeGoal(1.6 * (1 - clamp(t / 0.35)) ** 2);
    renderer.render(scene, camera);
  };

  let elapsed = 0;
  let previous = 0;
  let frame = 0;
  let active = false;

  const tick = (now: number) => {
    elapsed += Math.min((now - previous) / 1000, 0.05);
    previous = now;
    if (autoLeft > 0 && elapsed - routeStart > 5.5) {
      autoLeft--;
      pickRandomGoal();
    }
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  };

  function renderOnce() {
    draw(elapsed);
  }

  const setActive = (next: boolean) => {
    if (reducedMotion || next === active) return;
    active = next;
    cancelAnimationFrame(frame);
    if (active) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const raycaster = new Raycaster();
  const toPointer = (event: PointerEvent | MouseEvent) => {
    const box = canvas.getBoundingClientRect();
    return new Vector2(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    );
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse") pointer.copy(toPointer(event));
  };
  const onClick = (event: MouseEvent) => {
    raycaster.setFromCamera(toPointer(event), camera);
    const { origin, direction } = raycaster.ray;
    const reach = -(origin.y - 0.4) / direction.y;
    const x = origin.x + direction.x * reach;
    const z = origin.z + direction.z * reach;
    const nearest = nearestNode(nodes, x, z);
    if (Math.hypot(nodes[nearest].x - x, nodes[nearest].z - z) > 1.4) return;
    autoLeft = 0;
    setGoal(nearest);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("click", onClick);
  resize();
  plan(reducedMotion ? 0 : INTRO + 0.4);
  if (reducedMotion) renderOnce();

  const setTheme = (dark: boolean) => {
    night.value = dark ? 1 : 0;
    roadMaterial.color.set(dark ? "#e6edf4" : "#15233b");
    inkMaterial.color.set(dark ? "#e6edf4" : "#15233b");
    routeMaterial.color.set(dark ? "#ff6aa9" : "#c4146a");
    // Digambar saat itu juga agar kanvas berganti serempak dengan halaman.
    renderOnce();
  };
  setTheme(options.dark);

  return {
    setTheme,
    randomGoal: () => {
      autoLeft = 0;
      pickRandomGoal();
    },
    setActive,
    dispose: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("click", onClick);
      [terrain, roads, dots, route.geometry, ball, cone].forEach((g) => g.dispose());
      [terrainMaterial, roadMaterial, dotMaterial, routeMaterial, inkMaterial].forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
