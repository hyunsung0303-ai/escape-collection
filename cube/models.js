// 모형 3개. 속이 꽉 찬 모양을 만들면 finish()가 가운데를 맞추고 몇 번째 겹인지 계산한다.
// x(좌우) y(높이) z(앞뒤, +가 앞). 결과는 [x, y, z, 색, 겹]
export const PAL = {
  pink: ['#ff6f91', '분홍', 'rabbit'], cream: ['#fff1d6', '크림', 'cat'], brown: ['#8a4f38', '갈색', 'bear'], wood: ['#dc9a5c', '나무색', 'dog'],
  navy: ['#3c4a86', '남색', 'mouse'], orange: ['#ff8f3a', '주황', 'fox'], yellow: ['#ffd23f', '노랑', 'chick'], blue: ['#2f86e8', '파랑', 'bird'],
  sky: ['#8fdcf7', '하늘', 'sheep'], red: ['#e8384f', '빨강', 'dragon'], green: ['#4cb963', '초록', 'frog'], purple: ['#8d5bd1', '보라', 'unicorn'], gray: ['#a9b2c3', '회색', 'koala'],
};
function grid() {
  const m = new Map(), key = (x, y, z) => x + ',' + y + ',' + z;
  const set = (x, y, z, c) => c ? m.set(key(x, y, z), [x, y, z, c]) : m.delete(key(x, y, z));
  const box = (x0, x1, y0, y1, z0, z1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) set(x, y, z, c); } };
  const ball = (cx, cy, cz, a, b, d, f) => box(Math.floor(cx - a), Math.ceil(cx + a), Math.floor(cy - b), Math.ceil(cy + b), Math.floor(cz - d), Math.ceil(cz + d), (x, y, z) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 + ((z - cz) / d) ** 2 <= 1 ? (typeof f === 'function' ? f(x, y, z) : f) : 0);
  const has = (x, y, z) => m.has(key(x, y, z));
  // 겉면에만 색을 칠한다: z방향 맨 앞(s=1) 또는 맨 뒤(s=-1) 큐브
  const face = (x, y, s, c) => { for (let z = 12 * s; z * s > -12; z -= s) if (has(x, y, z)) return set(x, y, z, c); };
  const cyl = (cx, cz, y0, y1, R, f) => box(Math.floor(cx - 12), Math.ceil(cx + 12), y0, y1, Math.floor(cz - 12), Math.ceil(cz + 12), (x, y, z) => Math.hypot(x - cx, z - cz) <= (typeof R === 'function' ? R(y - y0) : R) ? (typeof f === 'function' ? f(x, y, z) : f) : 0);
  const paint = f => { for (const v of m.values()) { const c = f(v[0], v[1], v[2], v[3]); if (c) v[3] = c; } };
  // 좌우 대칭: s는 -1과 1, a~b는 가운데에서 떨어진 거리
  const two = f => { for (const s of [-1, 1]) f(s, (a, b, y0, y1, z0, z1, c) => box(s > 0 ? a : -b, s > 0 ? b : -a, y0, y1, z0, z1, c)); };
  return { m, key, set, box, ball, has, face, cyl, paint, two };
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

// ── 앉아 있는 동물 친구들의 공통 몸 ──
function critter({ c, belly, muzzle = belly, nose = 'brown', eye = 'navy', foot = c, cheek = 'pink' }, more, core) {
  const g = grid(), { ball, two, face } = g;
  ball(0, 0, 0, 4.9, 5, 4.3, c); ball(0, 7, 0, 5.8, 4.9, 4.9, c);
  for (let x = -3; x <= 3; x++) for (let y = -4; y <= 2; y++) if ((x / 3.2) ** 2 + ((y + 1) / 3.4) ** 2 <= 1) face(x, y, 1, belly);
  ball(0, 5.2, 4, 2.5, 1.6, 1.7, muzzle); face(0, 6, 1, nose);
  two((s, b) => { face(3 * s, 8, 1, eye); face(3 * s, 7, 1, eye); if (cheek) face(4 * s, 5, 1, cheek); b(2, 4, -5, -4, 1, 5, foot); b(4, 5, -1, 1, 1, 3, c); });
  more(g); return finish(g, core);
}
const M = {
  strawberry() { const g = grid(), { cyl, box } = g;
    cyl(0, 0, 0, 9, i => [1.2, 2.1, 3, 3.7, 4.2, 4.6, 4.8, 4.7, 4.2, 3][i], (x, y, z) => (x * 2 + z * 3 + y * 5 + 60) % 9 === 0 && y < 9 ? 'yellow' : 'red');
    cyl(0, 0, 9, 9, 2.4, 'green'); for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) box(Math.min(x * 3, x * 4) - Math.abs(z), Math.max(x * 3, x * 4) + Math.abs(z), 9, 9, Math.min(z * 3, z * 4) - Math.abs(x), Math.max(z * 3, z * 4) + Math.abs(x), 'green'); box(0, 0, 10, 12, 0, 0, 'green');
    return finish(g, ['red', 'cream']); },
  watermelon() { const g = grid(); g.box(-9, 9, 0, 9, -2, 2, (x, y, z) => { const r = Math.hypot(x, 9 - y); return r > 9.4 ? 0 : r > 8.2 ? 'green' : r > 7.2 ? 'cream' : (x * 2 + y * 3 + 40) % 7 === 0 && (x + 20) % 2 === 0 && y < 9 ? 'navy' : 'red'; });
    return finish(g, ['red', 'cream']); },
  icecream() { const g = grid(), { cyl, ball, box, paint } = g;
    cyl(0, 0, 0, 8, i => .8 + i * .42, (x, y, z) => (x + y + z + 60) % 3 === 0 ? 'brown' : 'wood'); ball(0, 10.5, 0, 5, 3.6, 5, 'pink'); ball(0, 15, 0, 4.3, 3.4, 4.3, 'sky');
    paint((x, y, z, c) => c === 'sky' && (x * 5 + y * 3 + z * 7 + 90) % 11 === 0 ? 'brown' : c === 'pink' && y <= 8 && (x + z + 30) % 3 === 0 ? 'cream' : 0); ball(1, 19, 0, 1.6, 1.6, 1.6, 'red'); box(1, 1, 21, 21, 0, 0, 'green');
    return finish(g, ['pink', 'wood', 'sky']); },
  donut() { const g = grid(); g.box(-9, 9, -9, 9, -3, 3, (x, y, z) => { const q = Math.hypot(Math.hypot(x, y) - 5.6, z * 1.05); if (q > 3.1) return 0; const icing = z >= 1 && q < 3.1 && Math.hypot(x, y) < 8 + Math.sin(Math.atan2(y, x) * 5) * .7; return !icing ? 'wood' : z >= 2 && (x * 3 + y * 5 + 90) % 11 === 0 ? 'yellow' : z >= 2 && (x * 5 + y * 2 + 90) % 11 === 3 ? 'sky' : 'pink'; });
    return finish(g, ['wood', 'cream', 'pink']); },
  cupcake() { const g = grid(), { cyl, ball, box, paint } = g;
    cyl(0, 0, 0, 5, i => 3.8 + i * .3, (x, y, z) => Math.floor((Math.atan2(z, x) + 3.2) * 2.6) % 2 ? 'sky' : 'blue'); cyl(0, 0, 6, 14, i => [6.2, 6, 5.2, 4.9, 4, 3.7, 2.7, 2.2, 1.2][i], (x, y) => (y - 6) % 4 < 2 ? 'pink' : 'cream');
    paint((x, y, z, c) => y > 6 && y < 13 && (x * 3 + y * 7 + z * 5 + 90) % 17 === 0 ? 'yellow' : 0); ball(0, 16, 0, 1.7, 1.7, 1.7, 'red'); box(0, 0, 18, 18, 0, 0, 'green'); return finish(g, ['wood', 'cream', 'pink']); },
  burger() { const g = grid(), { cyl, box, paint } = g;
    cyl(0, 0, 0, 1, i => 5.9 + i * .5, 'wood'); cyl(0, 0, 2, 3, 6.5, 'brown'); box(-6, 6, 4, 4, -6, 6, (x, y, z) => Math.abs(x) + Math.abs(z) > 9 ? 0 : 'yellow'); for (const [x, z] of [[6, 0], [-6, 0], [0, 6], [0, -6]]) box(x - (z ? 1 : 0), x + (z ? 1 : 0), 3, 3, z - (x ? 1 : 0), z + (x ? 1 : 0), 'yellow');
    cyl(0, 0, 5, 5, 5.6, 'red'); box(-7, 7, 6, 6, -7, 7, (x, y, z) => Math.hypot(x, z) <= 6.7 + (Math.round(Math.atan2(z, x) * 4) % 2 ? .6 : -.4) ? 'green' : 0); cyl(0, 0, 7, 10, i => [6.5, 6.2, 5.2, 3.4][i], 'orange'); paint((x, y, z, c) => c === 'orange' && y > 7 && (x * 3 + z * 5 + 60) % 8 === 0 ? 'cream' : 0);
    return finish(g, ['brown', 'yellow', 'wood', 'red']); },
  sushi() { const g = grid(), { box, ball } = g;
    box(-8, 8, 0, 0, -5, 5, (x, y, z) => Math.abs(x) + Math.abs(z) > 12 ? 0 : 'blue'); box(-9, 9, 1, 1, -6, 6, (x, y, z) => Math.abs(x) + Math.abs(z) > 14 ? 0 : Math.abs(x) > 8 || Math.abs(z) > 5 ? 'sky' : 'blue');
    box(-6, 6, 2, 5, -3, 3, (x, y, z) => ((x / 6.6) ** 4 + (z / 3.7) ** 4 + ((y - 3) / 3) ** 4) <= 1 ? 'cream' : 0); box(-7, 7, 5, 7, -4, 4, (x, y, z) => { const t = 7 - Math.floor(Math.abs(x) / 5); return y > t || y < t - 1 || (Math.abs(x) === 7 && Math.abs(z) === 4) ? 0 : (x + z + 40) % 4 === 0 ? 'cream' : 'orange'; });
    box(-1, 1, 2, 8, -5, 5, (x, y, z) => Math.abs(z) === 5 || y === 8 && Math.abs(z) < 5 ? 'navy' : 0); box(-1, 1, 2, 7, 4, 4, 'navy'); box(-1, 1, 2, 7, -4, -4, 'navy'); ball(6.5, 2.4, 4, 1.4, 1.4, 1.2, 'green'); return finish(g, ['cream', 'orange', 'blue']); },
  cake() { const g = grid(), { cyl, box, paint } = g;
    cyl(0, 0, 0, 0, 7.6, 'sky'); cyl(0, 0, 1, 5, 6.4, (x, y) => y === 3 ? 'red' : y < 5 ? 'wood' : 'cream'); cyl(0, 0, 6, 9, 4.3, (x, y) => y === 9 ? 'cream' : 'pink'); paint((x, y, z, c) => y === 4 && Math.hypot(x, z) > 5.4 && Math.round(Math.atan2(z, x) * 3.8) % 2 ? 'cream' : y === 8 && Math.hypot(x, z) > 3.4 && (x + z + 20) % 2 ? 'cream' : 0);
    for (const [x, z] of [[-2, 1], [2, 1], [0, -2]]) { box(x, x, 10, 12, z, z, 'blue'); box(x, x, 13, 13, z, z, 'yellow'); } for (let a = 0; a < 8; a++) box(Math.round(Math.cos(a * .785) * 5.3), Math.round(Math.cos(a * .785) * 5.3), 6, 6, Math.round(Math.sin(a * .785) * 5.3), Math.round(Math.sin(a * .785) * 5.3), 'red'); return finish(g, ['wood', 'cream', 'pink']); },
  cat: () => critter({ c: 'orange', belly: 'cream', nose: 'pink' }, ({ two, box, paint, face }) => {
    two((s, b) => { b(2, 5, 11, 11, -1, 1, 'orange'); b(3, 5, 12, 12, -1, 1, 'orange'); b(4, 5, 13, 13, 0, 1, 'orange'); b(3, 4, 11, 12, 1, 1, 'pink'); }); paint((x, y, z, c) => c === 'orange' && (y === 11 || y === 10) && Math.abs(x) < 2 && x !== 0 || c === 'orange' && z < -1 && y % 3 === 0 ? 'wood' : 0);
    box(-4, 4, 3, 3, -4, 4, (x, y, z) => Math.hypot(x, z) <= 4.7 ? 'red' : 0); box(0, 1, 2, 3, 5, 5, 'yellow'); box(5, 6, -4, -3, -3, -1, 'orange'); box(6, 7, -2, 2, -3, -2, 'orange'); box(6, 7, 3, 4, -3, -2, 'cream'); }, ['orange', 'cream', 'wood']),
  dog: () => critter({ c: 'wood', belly: 'cream', nose: 'navy' }, ({ two, box, face, ball }) => {
    two((s, b) => { b(5, 6, 5, 10, -1, 2, 'brown'); b(6, 7, 4, 7, -1, 2, 'brown'); }); for (let y = 7; y < 10; y++) for (const x of [2, 3, 4]) face(x, y, 1, y < 9 && x === 3 ? 'navy' : 'brown'); box(-4, 4, 3, 3, -4, 4, (x, y, z) => Math.hypot(x, z) <= 4.7 ? 'blue' : 0); box(0, 0, 2, 2, 5, 5, 'yellow'); box(0, 1, 3, 3, 5, 6, 'pink'); box(-1, 0, -3, 0, -6, -5, 'wood'); box(-1, 0, 1, 2, -7, -6, 'brown');
    ball(0, 12, 0, 3.6, 1.8, 3.4, 'blue'); box(-3, 3, 11, 11, 3, 5, 'blue'); }, ['wood', 'cream', 'brown']),
  rabbit: () => critter({ c: 'cream', belly: 'pink', muzzle: 'cream', nose: 'pink' }, ({ two, box, ball }) => {
    two((s, b) => { b(1, 4, 11, 18, -1, 1, 'cream'); b(2, 3, 12, 17, 1, 1, 'pink'); b(2, 3, 19, 19, -1, 1, 'cream'); }); ball(0, -2, -4.6, 1.9, 1.9, 1.6, 'pink'); box(-1, 1, 0, 2, 5, 6, 'orange'); box(-1, 1, -1, -1, 5, 5, 'orange'); box(0, 0, -2, -2, 5, 5, 'orange'); box(-1, 1, 3, 3, 5, 6, 'green'); }, ['cream', 'pink', 'sky']),
  bear: () => critter({ c: 'brown', belly: 'wood' }, ({ two, ball, box }) => {
    two(s => { ball(4.4 * s, 11, 0, 2.3, 2.3, 1.5, 'brown'); ball(4.4 * s, 11, 1, 1.2, 1.2, 1, 'wood'); }); two((s, b) => { b(1, 3, 2, 4, 4, 5, 'red'); }); box(0, 0, 3, 3, 4, 6, 'yellow'); ball(0, -2, 5.6, 2.6, 2.4, 1.8, 'yellow'); box(-2, 2, 0, 0, 5, 7, 'cream'); }, ['brown', 'wood', 'yellow']),
  panda: () => critter({ c: 'cream', belly: 'cream', nose: 'navy', foot: 'navy' }, ({ two, ball, face, paint, box }) => {
    paint((x, y) => y >= 0 && y <= 2 ? 'navy' : 0); two((s, b) => { ball(4.4 * s, 11, 0, 2.2, 2.2, 1.5, 'navy'); for (const [x, y] of [[2, 7], [2, 8], [3, 8], [4, 7], [3, 7], [4, 6], [3, 6]]) face(x * s, y, 1, 'navy'); face(3 * s, 8, 1, 'cream'); b(4, 5, -1, 1, 1, 4, 'navy'); });
    box(3, 4, -5, 6, 5, 6, (x, y) => (y + 6) % 4 === 0 ? 'yellow' : 'green'); box(5, 6, 4, 5, 5, 6, 'green'); box(1, 2, 6, 7, 6, 6, 'green'); }, ['cream', 'navy', 'green']),
  pig: () => critter({ c: 'pink', belly: 'cream', muzzle: 'red', nose: 'red', cheek: 0 }, ({ two, box, face, cyl }) => {
    two((s, b) => { b(3, 5, 11, 11, 0, 1, 'pink'); b(4, 5, 12, 12, 0, 1, 'red'); face(s, 5, 1, 'brown'); }); cyl(0, 0, 11, 12, 2.6, 'yellow'); for (const [x, z] of [[2, 1], [-2, 1], [0, -2], [0, 2], [2, -1], [-2, -1]]) box(x, x, 13, 13, z, z, 'yellow'); face(0, 12, 1, 'blue'); box(0, 1, -2, -1, -6, -5, 'red'); }, ['pink', 'cream', 'yellow']),
  fox: () => critter({ c: 'orange', belly: 'cream', nose: 'navy', foot: 'navy', cheek: 'cream' }, ({ two, ball, box, face, paint }) => {
    two((s, b) => { b(2, 5, 11, 11, -1, 1, 'orange'); b(3, 5, 12, 13, -1, 1, 'orange'); b(4, 5, 14, 14, -1, 0, 'navy'); b(3, 4, 11, 12, 1, 1, 'cream'); for (const [x, y] of [[5, 5], [4, 4], [3, 4], [5, 6], [3, 5]]) face(x * s, y, 1, 'cream'); b(4, 5, -1, 0, 2, 4, 'navy'); });
    ball(6, -1, -3, 3, 4.2, 2.6, 'orange'); ball(7.5, 3, -3, 2.4, 2.6, 2.2, 'cream'); box(-4, 4, 3, 3, -4, 4, (x, y, z) => Math.hypot(x, z) <= 4.7 ? 'green' : 0); box(-3, -2, 0, 2, 5, 5, 'green'); }, ['orange', 'cream', 'brown']),
  frog() { const g = grid(), { ball, two, face, box, cyl } = g;
    cyl(0, 0, -6, -6, 8.4, (x, y, z) => x > 3 && Math.abs(z) < x - 3 ? 0 : 'blue'); ball(0, -1, 0, 6.6, 4.6, 5.4, 'green'); for (let x = -4; x <= 4; x++) for (let y = -5; y <= 0; y++) if ((x / 4.6) ** 2 + ((y + 2.5) / 3) ** 2 <= 1) face(x, y, 1, 'cream');
    two((s, b) => { ball(3.4 * s, 4, 1.4, 2.4, 2.5, 2.3, 'green'); face(3 * s, 5, 1, 'navy'); face(3 * s, 4, 1, 'navy'); face(4 * s, 4, 1, 'navy'); face(4 * s, 5, 1, 'cream'); face(5 * s, 1, 1, 'pink'); face(4 * s, 1, 1, 'pink'); b(5, 8, -5, -4, -1, 3, 'green'); b(3, 5, -5, -5, 3, 6, 'green'); }); for (let x = -2; x <= 2; x++) face(x, 1, 1, 'red');
    box(-7, -6, -5, -5, 4, 5, 'pink'); box(-7, -7, -4, -4, 4, 4, 'yellow'); return finish(g, ['green', 'cream', 'pink']); },
  owl() { const g = grid(), { ball, two, face, box } = g;
    ball(0, 0, 0, 5.6, 7.4, 4.9, 'purple'); for (let x = -3; x <= 3; x++) for (let y = -6; y <= 0; y++) if ((x / 3.8) ** 2 + ((y + 3) / 3.6) ** 2 <= 1) face(x, y, 1, (x + y + 20) % 3 ? 'cream' : 'wood');
    two((s, b) => { for (let x = 0; x <= 4; x++) for (let y = 1; y <= 5; y++) { const r = Math.hypot(x - 2.2, y - 3); if (r < 2.3) face(x * s, y, 1, r < .9 ? 'navy' : r < 1.6 ? 'yellow' : 'cream'); } b(3, 4, 6, 7, -1, 1, 'purple'); b(4, 5, 7, 8, -1, 1, 'purple'); b(5, 6, -4, 2, -2, 2, 'blue'); b(1, 2, -8, -7, 1, 4, 'orange'); });
    box(0, 0, 0, 1, 4, 6, 'orange'); box(-8, 8, -9, -9, 0, 2, 'brown'); box(6, 7, -8, -8, 1, 1, 'green'); box(7, 8, -7, -7, 1, 2, 'green'); return finish(g, ['purple', 'cream', 'blue']); },
  turtle() { const g = grid(), { ball, two, box, paint, set, face } = g;
    box(-7, 7, 0, 7, -7, 7, (x, y, z) => (x / 7.2) ** 2 + (z / 6.3) ** 2 + (y / 6.4) ** 2 <= 1 ? (y === 0 ? 'yellow' : (x + 14) % 4 === 0 || (z + 14) % 4 === 0 ? 'brown' : 'wood') : 0); box(-5, 5, -1, -1, -5, 5, (x, y, z) => Math.hypot(x, z) < 5.4 ? 'cream' : 0);
    ball(-9, 3, 0, 3.4, 3.2, 3, 'green'); box(-7, -6, 0, 2, -1, 1, 'green'); two((s) => { face(-10, 4, s, 'navy'); face(-10, 3, s, 'navy'); face(-9, 2, s, 'pink'); for (const x of [-5, 4]) box(x, x + 2, -3, -1, s > 0 ? 3 : -5, s > 0 ? 5 : -3, 'green'); }); box(7, 9, -1, 0, 0, 0, 'green');
    box(0, 0, 7, 7, 0, 0, 'yellow'); for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) set(x, 7, z, 'pink'); return finish(g, ['wood', 'cream', 'green']); },
  octopus() { const g = grid(), { ball, two, face, box, cyl } = g;
    ball(0, 4, 0, 5.8, 5.8, 5.4, 'purple'); for (let a = 0; a < 8; a++) { const c = Math.cos(a * .785 + .39), s = Math.sin(a * .785 + .39); for (let t = 0; t < 8; t++) { const R = 3 + t * .75, x = Math.round(c * R), z = Math.round(s * R), y = [-1, -2, -3, -4, -4, -4, -3, -2][t]; box(x, x + 1, y, y + 1, z, z + 1, t > 5 ? 'pink' : 'purple'); } }
    two(s => { for (const [x, y] of [[2, 4], [3, 4], [2, 5], [3, 5]]) face(x * s, y, 1, 'navy'); face(3 * s, 5, 1, 'cream'); face(4 * s, 2, 1, 'pink'); face(4 * s, 3, 1, 'pink'); }); face(0, 2, 1, 'red'); face(0, 3, 1, 'red'); cyl(0, 0, 9, 9, 4.6, 'yellow'); cyl(0, 0, 10, 12, 2.8, (x, y) => y === 10 ? 'red' : 'yellow'); return finish(g, ['purple', 'pink', 'cream']); },
  bee() { const g = grid(), { ball, two, face, box, paint } = g;
    ball(0, 0, 0, 7.6, 5, 5, 'yellow'); paint((x) => x > -2 && (x + 1) % 4 < 2 ? 'navy' : 0); two((s) => { ball(1, 5.4, 4 * s, 2.8, 2.6, 2.4, 'sky'); ball(4.4, 4.6, 3.6 * s, 2, 1.8, 2, 'cream'); face(-5, 1, s, 'navy'); face(-5, 0, s, 'navy'); face(-4, -1, s, 'pink'); box(-6, -6, 3, 6, s * 2, s * 2, 'navy'); box(-7, -6, 7, 8, s * 2, s * 2 + 1, 'orange'); }); box(8, 9, 0, 0, 0, 0, 'navy'); box(-5, -4, 3, 3, -2, 2, 'yellow');
    return finish(g, ['yellow', 'cream', 'orange']); },
  ladybug() { const g = grid(), { box, two, face, ball, paint } = g;
    box(-9, 9, -1, 0, -7, 7, (x, y, z) => (x / 9.5) ** 2 + (z / 7.2) ** 2 > 1 ? 0 : z === 0 || Math.abs(z) === ((x + 12) % 5) + 1 ? 'yellow' : 'green'); box(-5, 6, 1, 6, -5, 5, (x, y, z) => ((x - .5) / 6.2) ** 2 + (z / 5.6) ** 2 + ((y - 1) / 5.6) ** 2 <= 1 ? 'red' : 0); ball(-6, 2.6, 0, 2.8, 2.6, 3.2, 'navy');
    paint((x, y, z, c) => c !== 'red' ? 0 : z === 0 ? 'navy' : [[-1, 3], [3, 3]].some(([a, b]) => Math.hypot(x - a, Math.abs(z) - b) < 1.2) ? 'navy' : 0); two(s => { face(-7, 3, s, 'cream'); face(-8, 3, s, 'cream'); box(-8, -8, 5, 7, s, s, 'navy'); box(-8, -8, 8, 8, s, s, 'orange'); }); return finish(g, ['red', 'cream', 'green']); },
  fish() { const g = grid(), { ball, two, face, box, paint } = g;
    ball(0, 0, 0, 7.4, 5.4, 3.8, 'orange'); box(7, 11, -5, 5, -1, 1, (x, y) => Math.abs(y) <= (x - 6) + .5 && !(x > 9 && Math.abs(y) < x - 9) ? 'orange' : 0); box(-2, 4, 5, 8, 0, 1, (x, y) => x + 2 >= y - 5 ? 'orange' : 0); box(0, 3, -7, -5, 0, 1, 'orange');
    paint((x, y, z, c) => [-3, 3].some(a => Math.abs(x - a) < 1) ? 'cream' : [-3, 3].some(a => Math.abs(x - a) === 1) || x >= 11 || y === 8 ? 'navy' : 0); two(s => { face(-5, 1, s, 'navy'); face(-5, 2, s, 'navy'); face(-6, 1, s, 'cream'); face(-5, -1, s, 'pink'); box(0, 2, -2, 0, 4 * s, 4 * s, 'yellow'); }); box(-8, -7, -1, 0, 0, 0, 'red'); return finish(g, ['orange', 'cream', 'yellow']); },
  mushroom() { const g = grid(), { cyl, box, face, paint, ball } = g;
    cyl(0, 0, 0, 0, 7.4, 'green'); cyl(0, 0, 1, 7, i => 4.6 - (i > 3 ? .5 : 0), 'cream'); box(-8, 8, 7, 13, -8, 8, (x, y, z) => (x / 8) ** 2 + (z / 8) ** 2 + ((y - 6.5) / 7) ** 2 <= 1 ? 'red' : 0); paint((x, y, z, c) => c === 'red' && [[0, 0, 13], [5, 4, 9], [-5, 4, 9], [0, -7, 9], [6, -3, 9], [-6, -3, 9], [0, 7, 8]].some(([a, b, h]) => Math.hypot(x - a, z - b, y - h) < 2.1) ? 'cream' : 0);
    for (let x = -1; x <= 1; x++) for (let y = 1; y <= 4; y++) if (y < 4 || !x) face(x, y, 1, 'brown'); face(1, 2, 1, 'yellow'); for (const x of [-3, 3]) for (const y of [4, 5]) face(x, y, 1, 'yellow'); box(3, 4, 13, 15, -3, -2, 'brown'); box(3, 4, 11, 12, -3, -2, 'brown'); box(5, 5, 1, 2, 3, 3, 'pink'); box(-5, -5, 1, 2, 3, 3, 'pink'); return finish(g, ['cream', 'red', 'wood']); },
  rocket() { const g = grid(), { cyl, box, face, two } = g;
    cyl(0, 0, 0, 14, i => [3, 3.8, 4.3, 4.5, 4.6, 4.6, 4.5, 4.3, 4, 3.7, 3.2, 2.7, 2.1, 1.4, .8][i], (x, y) => y > 9 ? 'red' : y === 1 ? 'navy' : 'cream'); for (let x = -2; x <= 2; x++) for (let y = 4; y <= 8; y++) { const r = Math.hypot(x, y - 6); if (r < 2.4) face(x, y, 1, r < 1.3 ? 'sky' : 'navy'); }
    for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 0; i < 4; i++) { const a = 4 + i; box(x ? x * a : 0, x ? x * a : 0, -1 - (i > 1 ? 1 : 0), 4 - i, z ? z * a : 0, z ? z * a : 0, 'red'); } cyl(0, 0, -1, -1, 2.6, 'gray'); cyl(0, 0, -5, -2, i => [.8, 1.6, 2.2, 2.4][i], (x, y, z) => Math.hypot(x, z) < 1.2 || y < -4 ? 'yellow' : 'orange'); return finish(g, ['cream', 'gray', 'red']); },
  cactus() { const g = grid(), { cyl, two, box, face, ball, paint } = g;
    cyl(0, 0, 0, 5, i => i === 5 ? 5.6 : 3.8 + i * .25, (x, y) => y === 5 ? 'wood' : 'orange'); cyl(0, 0, 6, 6, 4.4, 'brown'); cyl(0, 0, 6, 17, i => i < 9 ? 3.6 : [3.2, 2.6, 1.6][i - 9], 'green'); two((s, b) => { const y = s > 0 ? 10 : 8; b(4, 7, y, y + 2, -1, 1, 'green'); b(6, 8, y + 2, y + 6, -1, 1, 'green'); b(7, 7, y + 7, y + 7, 0, 0, 'yellow'); face(2 * s, 12, 1, 'navy'); face(2 * s, 11, 1, 'navy'); face(3 * s, 10, 1, 'pink'); });
    paint((x, y, z, c) => c === 'green' && (x * 3 + y * 5 + z * 7 + 90) % 13 === 0 ? 'cream' : 0); face(0, 10, 1, 'red'); ball(0, 18, 0, 2.3, 1.2, 2.3, 'pink'); box(0, 0, 19, 19, 0, 0, 'yellow'); return finish(g, ['green', 'brown', 'orange']); },
  robot() { const g = grid(), { box, two, face, cyl } = g;
    box(-5, 5, 0, 7, -3, 3, 'blue'); box(-3, 3, 2, 5, 4, 4, 'gray'); box(-2, -2, 4, 4, 5, 5, 'red'); box(0, 0, 4, 4, 5, 5, 'yellow'); box(2, 2, 4, 4, 5, 5, 'green'); box(-2, 2, 2, 2, 5, 5, 'navy'); box(-1, 1, 8, 8, -1, 1, 'navy'); box(-6, 6, 9, 16, -4, 4, (x, y, z) => (Math.abs(x) === 6) + (y === 9 || y === 16) + (Math.abs(z) === 4) > 1 ? 0 : 'gray');
    box(-4, 4, 11, 14, 5, 5, 'navy'); two((s, b) => { b(2, 3, 12, 13, 6, 6, 'yellow'); b(7, 7, 11, 13, -1, 1, 'red'); b(6, 7, 4, 6, -1, 1, 'gray'); b(7, 8, 1, 4, -1, 1, 'gray'); b(7, 9, 0, 0, -1, 1, 'blue'); b(2, 4, -3, -1, -1, 1, 'gray'); b(1, 5, -5, -4, -2, 3, 'blue'); }); box(0, 0, 17, 19, 0, 0, 'navy'); box(-1, 1, 20, 21, -1, 1, 'red'); return finish(g, ['gray', 'blue', 'yellow']); },
  castle() { const g = grid(), { cyl, box, two, face } = g;
    box(-9, 9, 0, 0, -8, 8, (x, y, z) => Math.abs(x) + Math.abs(z) > 14 ? 0 : 'green'); box(-5, 5, 1, 7, -5, 4, 'gray'); box(-5, 5, 8, 8, -5, 4, (x, y, z) => (Math.abs(x) === 5 || z === -5 || z === 4) && (x + z + 20) % 2 ? 'gray' : 0); cyl(0, -1, 8, 13, 3.4, 'cream'); cyl(0, -1, 14, 19, i => 4.3 - i * .75, 'purple'); box(0, 0, 20, 23, -1, -1, 'brown'); box(1, 3, 22, 23, -1, -1, 'yellow');
    for (const [x, z] of [[-6, 4], [6, 4], [-6, -5], [6, -5]]) { cyl(x, z, 1, 10, 2.3, 'cream'); cyl(x, z, 11, 15, i => 3.1 - i * .65, 'purple'); if (z > 0) for (const y of [7, 8]) face(x, y, 1, 'yellow'); } for (let x = -2; x <= 2; x++) for (let y = 1; y <= 5; y++) if (Math.hypot(x, Math.max(0, y - 3)) < 2.5) face(x, y, 1, 'brown'); two(s => { for (const y of [11, 12]) face(s, y, 1, 'yellow'); }); box(-1, 1, 0, 0, 7, 8, 'wood'); return finish(g, ['gray', 'cream', 'purple', 'wood']); },
  cup, penguin, whale,
};
export const MODELS = M;
// 판 순서: [열쇠, 이름, 배경색, 버튼색]
const V = '#53358f', T = '#0e7480', R = '#c4513b', B = '#2c4fa3', G = '#2f7d57', P = '#b8436e', O = '#c9792b';
export const LIST = [
  ['strawberry', '새콤 딸기', G, '#e8456b'], ['watermelon', '수박 한 조각', V, '#e8456b'], ['icecream', '두 스쿱 아이스크림', B, '#e8456b'], ['donut', '별가루 도넛', T, '#e8456b'], ['cat', '방울 고양이', B, '#e5662a'],
  ['cupcake', '체리 컵케이크', V, '#e8456b'], ['rabbit', '당근 토끼', G, '#e8456b'], ['sushi', '연어 초밥', R, '#2468c4'], ['bee', '붕붕 꿀벌', T, '#e5662a'], ['bear', '꿀단지 곰', T, '#c93a4c'],
  ['cup', '하트 라테', V, '#e8456b'], ['pig', '왕관 돼지', B, '#e8456b'], ['ladybug', '잎사귀 무당벌레', O, '#c93a4c'], ['rocket', '꼬마 로켓', V, '#e5662a'], ['dog', '파란 모자 강아지', G, '#2468c4'],
  ['cactus', '웃는 선인장', P, '#2b8a57'], ['fish', '줄무늬 물고기', B, '#e5662a'], ['burger', '왕 햄버거', T, '#e5662a'], ['panda', '대나무 판다', R, '#2b8a57'], ['frog', '연못 개구리', P, '#2b8a57'],
  ['cake', '생일 케이크', G, '#e8456b'], ['fox', '꼬리 큰 여우', T, '#e5662a'], ['turtle', '꽃 단 거북이', B, '#e8456b'], ['owl', '밤 부엉이', O, '#7a45c4'], ['mushroom', '버섯 집', B, '#c93a4c'],
  ['octopus', '모자 쓴 문어', T, '#e8456b'], ['penguin', '겨울 펭귄', T, '#e5662a'], ['robot', '깡통 로봇', R, '#2468c4'], ['whale', '고래와 병아리', R, '#2468c4'], ['castle', '언덕 위의 성', V, '#e8456b'],
];
