// Shared geometry of the low-poly Bhutan valley: where the valley runs,
// where each landmark stands, and how high the ground is at any point.

export const LANDMARKS = {
  village: [0, 0],
  dzong: [55, -80],
  archery: [18, -150],
  flags: [-35, -215],
  build: [10, -285],
  market: [62, -345],
  chorten: [40, -430],
};

// Centre line of the valley floor; mountains rise away from it.
const VALLEY = [
  [0, 120],
  [0, 0],
  [55, -80],
  [18, -150],
  [-35, -215],
  [10, -285],
  [62, -345],
  [40, -430],
  [40, -760],
];

const HILLS = [
  { at: LANDMARKS.flags, height: 16, radius: 22 },
  { at: LANDMARKS.chorten, height: 30, radius: 34 },
];

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function distToSegment(px, pz, [ax, az], [bx, bz]) {
  const dx = bx - ax;
  const dz = bz - az;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
}

export function valleyDistance(x, z) {
  let d = Infinity;
  for (let i = 0; i < VALLEY.length - 1; i++) {
    d = Math.min(d, distToSegment(x, z, VALLEY[i], VALLEY[i + 1]));
  }
  return d;
}

function landmarkDistance(x, z) {
  let d = Infinity;
  for (const [lx, lz] of Object.values(LANDMARKS)) d = Math.min(d, Math.hypot(x - lx, z - lz));
  return d;
}

// Cheap deterministic "noise" from layered sines: 0..1.
function ridges(x, z) {
  const n =
    Math.sin(x * 0.021 + 1.7) +
    Math.sin(z * 0.017 + 0.4) +
    Math.sin((x + z) * 0.031 + 2.2) +
    0.6 * Math.sin(x * 0.067) * Math.sin(z * 0.059);
  return n / 7.2 + 0.5;
}

export function groundHeight(x, z) {
  const d = valleyDistance(x, z);
  const mountain = smoothstep(34, 120, d) * (50 + 70 * ridges(x, z)) + smoothstep(120, 260, d) * 60;
  const flat = smoothstep(14, 36, landmarkDistance(x, z));
  const floor = 1.4 * Math.sin(x * 0.08) * Math.cos(z * 0.07) * flat;
  let hills = 0;
  for (const h of HILLS) {
    const r = Math.hypot(x - h.at[0], z - h.at[1]);
    hills += h.height * Math.exp(-(r * r) / (2 * h.radius * h.radius));
  }
  return mountain + floor + hills;
}

export const groundAt = ([x, z]) => groundHeight(x, z);

// Scattered positions for trees: on the valley floor and lower slopes,
// away from landmarks. Deterministic so the world is the same every visit.
export function treePositions(count) {
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const out = [];
  let guard = 0;
  while (out.length < count && guard++ < count * 40) {
    const x = -160 + rand() * 360;
    const z = 100 - rand() * 620;
    const d = valleyDistance(x, z);
    if (d < 16 || d > 95 || landmarkDistance(x, z) < 34) continue;
    out.push([x, groundHeight(x, z), z, 0.7 + rand() * 0.8, rand()]);
  }
  return out;
}

// Glowing butter lamps along the route, both sides of the valley line.
export function lampPositions(step = 9) {
  const out = [];
  for (let i = 1; i < VALLEY.length - 2; i++) {
    const [ax, az] = VALLEY[i];
    const [bx, bz] = VALLEY[i + 1];
    const len = Math.hypot(bx - ax, bz - az);
    const nx = -(bz - az) / len;
    const nz = (bx - ax) / len;
    for (let s = 0; s < len; s += step) {
      const t = s / len;
      const x = ax + (bx - ax) * t;
      const z = az + (bz - az) * t;
      for (const side of [-1, 1]) {
        const px = x + nx * 5 * side;
        const pz = z + nz * 5 * side;
        if (landmarkDistance(px, pz) < 18) continue;
        out.push([px, groundHeight(px, pz) + 0.5, pz]);
      }
    }
  }
  return out;
}

// Warm window lights scattered around a point, as seen from afar at night:
// a village or a town on the hillside. Deterministic per seed.
export function lightCluster([cx, cz], radius, count, seed = 5) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const out = [];
  for (let i = 0; i < count; i++) {
    const r = radius * Math.sqrt(rand());
    const a = rand() * Math.PI * 2;
    const x = cx + Math.cos(a) * r;
    const z = cz + Math.sin(a) * r;
    out.push([x, groundHeight(x, z) + 0.6 + rand() * 2.4, z, rand()]);
  }
  return out;
}

// Roughly which chapter the camera is at when it passes a point at depth z.
// Used to switch lights on as the walk reaches them.
const STOP_Z = [
  [0, 1],
  [-80, 2],
  [-150, 3],
  [-215, 4],
  [-285, 5],
  [-345, 6],
  [-430, 7],
];

export function progressAtZ(z) {
  if (z >= 0) return Math.max(0.3, 1 - z / 120);
  for (let i = 0; i < STOP_Z.length - 1; i++) {
    const [za, pa] = STOP_Z[i];
    const [zb, pb] = STOP_Z[i + 1];
    if (z >= zb) return pa + ((za - z) / (za - zb)) * (pb - pa);
  }
  return 7;
}
