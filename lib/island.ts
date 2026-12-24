/**
 * Pulau berbentuk huruf A dan pencarian rute A* di atasnya.
 * Modul ini murni (tanpa Three.js) supaya mudah diuji.
 */

export type GraphNode = { x: number; y: number; z: number; links: number[] };
export type SearchResult = { path: number[]; visited: number[] };

type Segment = [ax: number, az: number, bx: number, bz: number, radius: number];

const strokes: Segment[] = [
  [0, -5, -4, 5, 1.2], // kaki kiri
  [0, -5, 4, 5, 1.2], // kaki kanan
  [-2.6, 1.7, 2.6, 1.7, 0.8], // palang
];

function hash(x: number, z: number) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function noise(x: number, z: number) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const top = hash(ix, iz) * (1 - ux) + hash(ix + 1, iz) * ux;
  const bottom = hash(ix, iz + 1) * (1 - ux) + hash(ix + 1, iz + 1) * ux;
  return top * (1 - uz) + bottom * uz;
}

function strokeDistance(x: number, z: number, [ax, az, bx, bz, r]: Segment) {
  const dx = bx - ax;
  const dz = bz - az;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - ax - dx * t, z - az - dz * t) - r;
}

/** Positif = daratan, negatif = kedalaman laut. */
export function elevation(x: number, z: number) {
  const coast = (noise(x * 1.7 + 9, z * 1.7 + 4) - 0.5) * 0.55 + (noise(x * 4, z * 4) - 0.5) * 0.18;
  const d = Math.min(...strokes.map((s) => strokeDistance(x, z, s))) + coast;
  if (d >= 0) return -d;
  const ridge = 0.55 + noise(x * 0.9 + 3, z * 0.9 + 7) * 1.1 + noise(x * 2.6, z * 2.6) * 0.35;
  return (1 - Math.exp(d * 1.5)) * ridge;
}

export const surface = (x: number, z: number) => Math.max(0, elevation(x, z));

export function buildGraph(): GraphNode[] {
  const step = 0.52;
  const nodes: GraphNode[] = [];
  for (let gz = -6.6; gz <= 6.6; gz += step) {
    for (let gx = -5.8; gx <= 5.8; gx += step) {
      const x = gx + (hash(gx, gz) - 0.5) * step * 0.6;
      const z = gz + (hash(gz + 5, gx) - 0.5) * step * 0.6;
      const h = elevation(x, z);
      if (h > 0.08) nodes.push({ x, y: h, z, links: [] });
    }
  }
  nodes.forEach((a, i) => {
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const near = Math.hypot(a.x - b.x, a.z - b.z) < step * 1.5;
      if (near && elevation((a.x + b.x) / 2, (a.z + b.z) / 2) > 0.02) {
        a.links.push(j);
        b.links.push(i);
      }
    }
  });
  return largestComponent(nodes);
}

function largestComponent(nodes: GraphNode[]): GraphNode[] {
  const seen = new Set<number>();
  let best: number[] = [];
  nodes.forEach((_, start) => {
    if (seen.has(start)) return;
    const group = [start];
    seen.add(start);
    for (let k = 0; k < group.length; k++) {
      for (const next of nodes[group[k]].links) {
        if (!seen.has(next)) {
          seen.add(next);
          group.push(next);
        }
      }
    }
    if (group.length > best.length) best = group;
  });
  const index = new Map(best.map((old, i) => [old, i]));
  return best.map((old) => ({ ...nodes[old], links: nodes[old].links.map((l) => index.get(l)!) }));
}

const distance = (a: GraphNode, b: GraphNode) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

/** Menanjak lebih mahal, jadi rute memilih memutari bukit. */
export const travelCost = (a: GraphNode, b: GraphNode) =>
  distance(a, b) + Math.abs(a.y - b.y) * 2.5;

export function findRoute(nodes: GraphNode[], start: number, goal: number): SearchResult {
  const g = new Map<number, number>([[start, 0]]);
  const from = new Map<number, number>();
  const open = new Set([start]);
  const closed = new Set<number>();
  // Jarak lurus tidak pernah melebihi biaya sebenarnya, jadi hasilnya optimal.
  const score = (i: number) => g.get(i)! + distance(nodes[i], nodes[goal]);

  while (open.size) {
    let current = -1;
    let lowest = Infinity;
    for (const i of open) {
      const f = score(i);
      if (f < lowest) {
        lowest = f;
        current = i;
      }
    }
    open.delete(current);
    closed.add(current);
    if (current === goal) {
      const path = [goal];
      while (from.has(path[0])) path.unshift(from.get(path[0])!);
      return { path, visited: [...closed] };
    }
    for (const next of nodes[current].links) {
      if (closed.has(next)) continue;
      const cost = g.get(current)! + travelCost(nodes[current], nodes[next]);
      if (cost < (g.get(next) ?? Infinity)) {
        g.set(next, cost);
        from.set(next, current);
        open.add(next);
      }
    }
  }
  return { path: [], visited: [...closed] };
}

export function nearestNode(nodes: GraphNode[], x: number, z: number) {
  let best = 0;
  let min = Infinity;
  nodes.forEach((n, i) => {
    const d = (n.x - x) ** 2 + (n.z - z) ** 2;
    if (d < min) {
      min = d;
      best = i;
    }
  });
  return best;
}
