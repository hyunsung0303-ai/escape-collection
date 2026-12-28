// 모형 3개. 속이 꽉 찬 모양을 만들면 finish()가 가운데를 맞추고 몇 번째 겹인지 계산한다.
// x(좌우) y(높이) z(앞뒤, +가 앞). 결과는 [x, y, z, 색, 겹]
export const PAL = {
  pink: ['#ff6f91', '분홍', 'rabbit'], cream: ['#fff1d6', '크림', 'cat'], brown: ['#8a4f38', '갈색', 'bear'], wood: ['#dc9a5c', '나무색', 'dog'],
  navy: ['#3c4a86', '남색', 'mouse'], orange: ['#ff8f3a', '주황', 'fox'], yellow: ['#ffd23f', '노랑', 'chick'],
  blue: ['#2f86e8', '파랑', 'bear'], sky: ['#8fdcf7', '하늘', 'mouse'],
};
function grid() {
  const m = new Map(), key = (x, y, z) => x + ',' + y + ',' + z;
  const set = (x, y, z, c) => c ? m.set(key(x, y, z), [x, y, z, c]) : m.delete(key(x, y, z));
  const box = (x0, x1, y0, y1, z0, z1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) set(x, y, z, c); } };
  const ball = (cx, cy, cz, a, b, d, f) => box(Math.floor(cx - a), Math.ceil(cx + a), Math.floor(cy - b), Math.ceil(cy + b), Math.floor(cz - d), Math.ceil(cz + d), (x, y, z) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 + ((z - cz) / d) ** 2 <= 1 ? (typeof f === 'function' ? f(x, y, z) : f) : 0);
  const has = (x, y, z) => m.has(key(x, y, z));
  // 겉면에만 색을 칠한다: z방향 맨 앞(s=1) 또는 맨 뒤(s=-1) 큐브
  const face = (x, y, s, c) => { for (let z = 12 * s; z * s > -12; z -= s) if (has(x, y, z)) return set(x, y, z, c); };
  return { m, key, set, box, ball, has, face };
}
function finish(g, core) {
  const v = [...g.m.values()], mm = i => { const a = v.map(o => o[i]); return Math.round((Math.min(...a) + Math.max(...a)) / 2); };
  const c = [mm(0), mm(1), mm(2)], at = new Map(v.map(o => { const q = [o[0] - c[0], o[1] - c[1], o[2] - c[2], o[3], Infinity]; return [g.key(q[0], q[1], q[2]), q]; }));
  const all = [...at.values()], seed = all.reduce((a, b) => Math.hypot(b[0], b[1], b[2]) < Math.hypot(a[0], a[1], a[2]) ? b : a);
  const N = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) N.push([x, y, z, Math.hypot(x, y, z)]);
  seed[4] = 0; let front = new Set([seed]); // 이웃을 타고 번지는 거리: 새 큐브는 늘 이미 놓인 큐브에 닿는다
  while (front.size) { const next = new Set(); for (const o of front) for (const [x, y, z, d] of N) { const q = at.get(g.key(o[0] + x, o[1] + y, o[2] + z)); if (q && o[4] + d < q[4] - 1e-6) { q[4] = o[4] + d; next.add(q); } } front = next; }
  if (all.some(q => q[4] === Infinity)) throw Error('떨어진 큐브가 있다');
  for (const q of all) { q[4] = Math.max(0, Math.round(q[4]) - 1); // 속은 겹마다 색을 섞는다
    if (N.every(([x, y, z, d]) => d > 1 || at.has(g.key(q[0] + x, q[1] + y, q[2] + z)))) q[3] = core[(q[4] + (q[0] + q[2] > 0 ? 1 : 0) + (q[1] > 1 ? 2 : 0)) % core.length]; }
  return all;
}
function cup() {
  const g = grid(), { box, set } = g;
  box(-7, 7, 0, 1, -7, 7, (x, y, z) => { const r = Math.hypot(x, z); return r > (y ? 7.2 : 5.4) ? 0 : r > 5.9 ? 'pink' : 'cream'; });
  box(-6, 6, 2, 10, -6, 6, (x, y, z) => { const r = Math.hypot(x, z), R = [3.5, 4.4, 5, 5.3, 5.5, 5.5, 5.5, 5.5, 5.5][y - 2]; if (r > R) return 0;
    if (y === 10 && r <= R - 1) return 0; if (y === 9 && r <= R - 1) return 'brown'; return y === 5 || y === 6 ? 'pink' : 'cream'; });
  for (const [x, y] of [[6, 4], [7, 4], [8, 5], [8, 6], [8, 7], [7, 8], [6, 8]]) box(x, x, y, y, 0, 1, 'cream');
  box(-6, -4, 2, 2, 3, 5, 'wood'); box(-5, -4, 3, 3, 4, 5, 'wood');
  ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((r, i) => [...r].forEach((b, j) => { if (+b) box(j - 3, j - 3, 15 - i, 15 - i, 0, 1, i === 1 && j === 1 ? 'cream' : 'pink'); }));
  for (const [x, z] of [[-3, -1], [3, 2], [-2, 3], [2, -3], [-3, 0], [3, 1]]) set(x, 9, z, 'cream');
  return finish(g, ['brown', 'cream', 'pink', 'wood']);
}
function penguin() {
  const g = grid(), { box, ball, set, face, has } = g;
  ball(0, 0, 0, 6.4, 7, 5.5, 'navy'); ball(0, 6, 0, 5.4, 5, 5, 'navy');
  for (let x = -6; x <= 6; x++) for (let y = -7; y <= 10; y++) { const belly = (x / 4.6) ** 2 + ((y + 1) / 5.4) ** 2 <= 1, f = ((Math.abs(x) - 2.1) / 2.8) ** 2 + ((y - 6) / 3) ** 2 <= 1; if (belly || f) face(x, y, 1, 'cream'); }
  for (const s of [-1, 1]) { for (const x of [2, 3]) for (const y of [6, 7]) face(x * s, y, 1, 'navy'); face(3 * s, 7, 1, 'cream'); for (const x of [3, 4]) face(x * s, 4, 1, 'pink');
    for (let y = -3; y <= 2; y++) box(...(s > 0 ? [6, 7] : [-7, -6]), y, y, -1, 1, 'navy'); box(...(s > 0 ? [7, 8] : [-8, -7]), -4, -3, -1, 1, 'navy');
    box(...(s > 0 ? [1, 4] : [-4, -1]), -8, -7, 1, 6, 'orange'); }
  box(-1, 1, 5, 5, 4, 6, 'orange'); box(0, 0, 5, 5, 7, 7, 'orange'); box(-1, 1, 4, 4, 4, 5, 'orange');
  // 목도리
  box(-7, 7, 1, 2, -7, 7, (x, y, z) => { const e = (x / 6.9) ** 2 + (z / 6.2) ** 2; return e <= 1 && e > .5 ? 'pink' : 0; }); box(2, 4, -3, 0, 5, 6, (x, y) => y === -3 && x === 3 ? 0 : y === -1 ? 'cream' : 'pink');
  // 털모자
  box(-5, 5, 9, 13, -5, 5, (x, y, z) => { const R = [5.4, 5.2, 4.4, 3.3, 1.9][y - 9]; return Math.hypot(x, z) <= R ? (y === 9 ? 'cream' : 'yellow') : 0; }); ball(0, 14.4, 0, 1.6, 1.6, 1.6, 'cream');
  return finish(g, ['navy', 'cream', 'orange', 'pink', 'yellow']);
}
function whale() {
  const g = grid(), { box, ball, set, face, has } = g;
  ball(0, 0, 0, 9.4, 5.6, 6, 'blue'); ball(-3, .3, 0, 7, 5.9, 6.3, 'blue');
  for (const v of g.m.values()) if (v[1] <= -2 && v[0] < 6) v[3] = v[1] === -2 && (v[0] + 20) % 3 === 0 ? 'sky' : 'cream';
  // 꼬리
  box(8, 10, 0, 2, -1, 1, 'blue'); box(10, 12, 2, 4, -1, 1, 'blue'); for (const s of [-1, 1]) { box(11, 13, 5, 5, ...(s > 0 ? [0, 3] : [-3, 0]), 'blue'); box(12, 14, 6, 6, ...(s > 0 ? [2, 5] : [-5, -2]), 'blue'); box(13, 14, 7, 7, ...(s > 0 ? [4, 5] : [-5, -4]), 'sky'); }
  // 지느러미, 눈, 볼
  for (const s of [-1, 1]) { box(-1, 2, -3, -2, ...(s > 0 ? [6, 7] : [-7, -6]), 'blue'); box(1, 4, -4, -4, ...(s > 0 ? [6, 8] : [-8, -6]), 'blue'); face(-6, 1, s, 'brown'); face(-6, 0, s, 'brown'); face(-5, 1, s, 'brown'); face(-5, 0, s, 'cream'); face(-4, -1, s, 'pink'); face(-3, -1, s, 'pink'); }
  // 물줄기
  box(-4, -3, 6, 8, 0, 1, 'sky'); box(-6, -1, 9, 9, 0, 1, 'sky'); for (const x of [-7, -6, -1, 0]) box(x, x, 10, 10, 0, 1, 'sky'); box(-7, -7, 9, 9, 0, 1, 'cream'); box(0, 0, 9, 9, 0, 1, 'cream');
  // 등에 앉은 병아리
  box(2, 5, 5, 7, -1, 2, 'yellow'); box(2, 4, 8, 9, -1, 2, 'yellow'); box(1, 1, 8, 8, 0, 1, 'orange'); set(2, 9, 2, 'brown'); set(2, 9, -1, 'brown'); box(6, 6, 7, 7, 0, 1, 'yellow');
  return finish(g, ['blue', 'cream', 'sky', 'pink']);
}
export const MODELS = { cup, penguin, whale };
