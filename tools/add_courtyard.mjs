// Add the café courtyard (tensile canopy, picnic benches, bistro tables and planters)
// to the proposed model. Revit could not model the canopy, so it is built here.
//
//   node tools/add_courtyard.mjs [model.glb]
//
// Default model: public/models/the-drum-proposed.glb. Safe to run again: it replaces
// the "Courtyard" node if one is already there. Run it after each new proposed export
// (after tools/prepare_revit_glb.mjs).
//
// Positions are glTF metres, same axes as src/data/hotspots.ts (x east, y up, z south).
// The courtyard is an L round the café end of the wing: along its east wall past the
// accessible ramp, then between the wing end (z 19) and the south building (z 24),
// east of the raised beds (x < -2.1) and west of the cycle racks (x > 4.2).
// The canopy uses the "Canopy" material, which the Roofs on/off button hides.
import { NodeIO } from '@gltf-transform/core';
import { KHRMeshQuantization } from '@gltf-transform/extensions';
import { prune } from '@gltf-transform/functions';
import path from 'node:path';

const file = process.argv[2] ?? path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'public', 'models', 'the-drum-proposed.glb');
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const doc = await io.read(file);
const root = doc.getRoot();
const scene = root.getDefaultScene() ?? root.listScenes()[0];
const buffer = root.listBuffers()[0];

for (const n of root.listNodes()) if (n.getName() === 'Courtyard') n.dispose();

const mat = (name, rgb, opts = {}) => {
  const existing = root.listMaterials().find((m) => m.getName() === name);
  if (existing) return existing;
  return doc.createMaterial(name).setBaseColorFactor([...rgb, 1]).setRoughnessFactor(opts.rough ?? 0.85)
    .setMetallicFactor(0).setDoubleSided(true);
};
const M = {
  canopy: mat('Canopy', [0.93, 0.89, 0.8], { rough: 0.9 }),
  steel: mat('Galvanised steel', [0.7, 0.71, 0.72]),
  timber: mat('Timber', [0.55, 0.37, 0.2], { rough: 0.8 }),
  plants: mat('Planting', [0.22, 0.4, 0.17], { rough: 0.95 }),
  paving: mat('Paving', [0.56, 0.3, 0.21], { rough: 0.95 }),
};

// Geometry collected per material, then written as one primitive each.
const geo = new Map();
const add = (m, tris) => { if (!geo.has(m)) geo.set(m, []); geo.get(m).push(...tris); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
const quad = (m, a, b, c, d) => add(m, [[a, b, c], [a, c, d]]);

function box(m, x0, y0, z0, x1, y1, z1) {
  const p = (x, y, z) => [x, y, z];
  quad(m, p(x0, y1, z0), p(x0, y1, z1), p(x1, y1, z1), p(x1, y1, z0)); // top
  quad(m, p(x0, y0, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1)); // bottom
  quad(m, p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1)); // south
  quad(m, p(x1, y0, z0), p(x0, y0, z0), p(x0, y1, z0), p(x1, y1, z0)); // north
  quad(m, p(x1, y0, z1), p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1)); // east
  quad(m, p(x0, y0, z0), p(x0, y0, z1), p(x0, y1, z1), p(x0, y1, z0)); // west
}
function cylinder(m, cx, cz, r, y0, y1, seg = 10) {
  for (let i = 0; i < seg; i++) {
    const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
    const p0 = [cx + r * Math.cos(a0), cz + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cz + r * Math.sin(a1)];
    quad(m, [p0[0], y0, p0[1]], [p0[0], y1, p0[1]], [p1[0], y1, p1[1]], [p1[0], y0, p1[1]]);
    add(m, [[[cx, y1, cz], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]]]]);
  }
}

// Paving: an L wrapping the café end of the wing. North leg runs along the wing's east
// wall past the accessible ramp (ramp x -0.94..-0.18, z 16.7..17.7); south leg sits between
// the wing end (z 19.06) and the south building (north wall z 24.0).
box(M.paving, -1.9, 0, 19.2, 4.0, 0.03, 23.7);
box(M.paving, -0.8, 0, 15.0, 4.0, 0.03, 19.2);

// Tensile canopy: two twisted (hypar) sails sharing the corner mast, each with edges
// that curve inwards like a real tensioned sail. A corner with mast: false is fixed to
// the wing wall under the eaves instead of a mast.
function sailPanel(corners, N = 16, SAG = 0.32) {
  for (const c of corners) if (c.mast !== false) {
    cylinder(M.steel, c.x, c.z, 0.06, 0.03, c.h + 0.15, 10);
    cylinder(M.steel, c.x, c.z, 0.18, 0.03, 0.06, 10); // base plate
  }
  const [A, B, C, D] = corners.map((c) => [c.x, c.h, c.z]);
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const centre = [(A[0] + B[0] + C[0] + D[0]) / 4, 0, (A[2] + B[2] + C[2] + D[2]) / 4];
  const edge = (p, q) => (t) => {
    const e = lerp(p, q, t);
    const dir = norm([centre[0] - e[0], 0, centre[2] - e[2]]);
    const k = SAG * Math.sin(Math.PI * t);
    return [e[0] + dir[0] * k, e[1] - 0.05 * Math.sin(Math.PI * t), e[2] + dir[2] * k];
  };
  const E0 = edge(A, B), E1 = edge(D, C), F0 = edge(A, D), F1 = edge(B, C);
  const g = [];
  for (let i = 0; i <= N; i++) {
    g.push([]);
    for (let j = 0; j <= N; j++) {
      const u = i / N, v = j / N;
      g[i].push([0, 1, 2].map((k) => (1 - v) * E0(u)[k] + v * E1(u)[k] + (1 - u) * F0(v)[k] + u * F1(v)[k]
        - ((1 - u) * (1 - v) * A[k] + u * (1 - v) * B[k] + (1 - u) * v * D[k] + u * v * C[k])));
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) quad(M.canopy, g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]);
}
const corner = { x: 3.8, z: 19.3, h: 2.5 }; // shared mast at the outside corner of the L
// South leg, between the wing end and the south building (kept 0.6 m clear of its wall).
sailPanel([{ x: -1.6, z: 19.5, h: 3.3 }, corner, { x: 3.8, z: 23.4, h: 3.4 }, { x: -1.6, z: 23.4, h: 2.5 }]);
// North leg, along the wing's east wall and just past the ramp.
sailPanel([{ x: -0.5, z: 18.8, h: 2.5, mast: false }, { x: -0.4, z: 15.2, h: 3.0 }, { x: 3.8, z: 15.2, h: 3.4 }, corner]);

// Picnic benches (table and two benches), long side east-west.
function picnic(cx, cz) {
  const L = 1.8;
  box(M.timber, cx - L / 2, 0.72, cz - 0.38, cx + L / 2, 0.77, cz + 0.38);
  for (const s of [-1, 1]) {
    box(M.timber, cx - L / 2, 0.42, cz + s * 0.55 - 0.13, cx + L / 2, 0.46, cz + s * 0.55 + 0.13);
    for (const e of [-1, 1]) box(M.timber, cx + e * (L / 2 - 0.25) - 0.04, 0.03, cz + s * 0.62 - 0.04, cx + e * (L / 2 - 0.25) + 0.04, 0.72, cz + s * 0.62 + 0.04);
  }
}
picnic(0.1, 21.0);
picnic(2.4, 21.0);
picnic(1.3, 22.9);
picnic(2.3, 16.3);
picnic(2.3, 18.2);

// Bistro tables with two chairs each.
function bistro(cx, cz) {
  cylinder(M.steel, cx, cz, 0.03, 0.03, 0.72, 8);
  cylinder(M.timber, cx, cz, 0.32, 0.72, 0.75, 14);
  for (const s of [-1, 1]) {
    const x = cx + s * 0.55;
    box(M.timber, x - 0.2, 0.44, cz - 0.2, x + 0.2, 0.47, cz + 0.2);
    box(M.timber, x + s * 0.17 - 0.02, 0.47, cz - 0.2, x + s * 0.17 + 0.02, 0.9, cz + 0.2);
    for (const [dx, dz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(M.steel, x + dx - 0.015, 0.03, cz + dz - 0.015, x + dx + 0.015, 0.44, cz + dz + 0.015);
  }
}
bistro(-0.55, 22.9);
bistro(0.75, 15.75); // north of the ramp, leaving the ramp landing clear

// Timber planters with planting: street (west) edge of the south leg, east edge of the north leg.
function planter(cx, cz, w = 0.7) {
  box(M.timber, cx - w / 2, 0.03, cz - w / 2, cx + w / 2, 0.45, cz + w / 2);
  box(M.plants, cx - w / 2 + 0.06, 0.45, cz - w / 2 + 0.06, cx + w / 2 - 0.06, 0.8, cz + w / 2 - 0.06);
}
for (const z of [20.4, 21.6]) planter(-1.55, z);
for (const z of [17.25]) planter(3.55, z);
planter(2.3, 15.4);

// Write one primitive per material under a single "Courtyard" node.
const mesh = doc.createMesh('Courtyard');
for (const [m, tris] of geo) {
  const pos = new Float32Array(tris.length * 9), nor = new Float32Array(tris.length * 9);
  tris.forEach((t, i) => {
    const n = norm(cross(sub(t[1], t[0]), sub(t[2], t[0])));
    t.forEach((v, k) => { pos.set(v, i * 9 + k * 3); nor.set(n, i * 9 + k * 3); });
  });
  const prim = doc.createPrimitive()
    .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(pos).setBuffer(buffer))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(nor).setBuffer(buffer))
    .setMaterial(m);
  mesh.addPrimitive(prim);
}
scene.addChild(doc.createNode('Courtyard').setMesh(mesh));
await doc.transform(prune());
await io.write(file, doc);
console.log(`Courtyard added to ${file}: ${[...geo.values()].reduce((s, t) => s + t.length, 0)} triangles`);
