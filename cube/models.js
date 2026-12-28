// 추억 모형 3개. 좌표는 x(좌우) y(높이) z(앞뒤, +가 앞). 색은 PAL의 열쇠.
export const PAL = {
  wood: ['#c98a55', '나무색'], pink: ['#f0647c', '분홍'], cream: ['#fff3dc', '크림'], brown: ['#6f4030', '갈색'],
  green: ['#5cae62', '연두'], pine: ['#2b7a62', '진초록'], orange: ['#f58a3c', '주황'], yellow: ['#ffd34d', '노랑'],
  blue: ['#2f7fd1', '파랑'], sky: ['#86cdf0', '하늘'], gray: ['#a3abb8', '회색'], purple: ['#6a56a8', '보라'],
};
function grid() {
  const m = new Map(), k = (x, y, z) => x + ',' + y + ',' + z;
  const set = (x, y, z, c) => c ? m.set(k(x, y, z), [x, y, z, c]) : m.delete(k(x, y, z));
  const each = (x0, x1, y0, y1, z0, z1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) set(x, y, z, c); } };
  return { m, set, each };
}
function cup() {
  const { m, set, each } = grid();
  each(-8, 8, 0, 0, -8, 8, (x, y, z) => Math.abs(x) + Math.abs(z) > 14 ? 0 : (Math.floor((x + 8) / 3) % 2 ? 'wood' : 'brown'));
  each(-7, 7, 1, 1, -7, 7, (x, y, z) => { const r = Math.hypot(x, z); return r > 7.2 ? 0 : r > 5.9 ? 'pink' : 'cream'; });
  each(-6, 6, 2, 10, -6, 6, (x, y, z) => {
    const r = Math.hypot(x, z), R = [3.3, 4.3, 5, 5.3, 5.5, 5.5, 5.5, 5.5, 5.5][y - 2];
    if (r > R) return 0;
    if (y === 9 && r <= R - 1) return heart(x, -z) ? 'cream' : 'brown';
    if (y > 2 && r <= R - 1.1) return 0;
    return y === 5 || y === 6 ? 'pink' : 'cream';
  });
  for (const [x, y] of [[6, 4], [7, 4], [8, 5], [8, 6], [8, 7], [7, 8], [6, 8]]) for (const z of [0, 1]) set(x, y, z, 'cream');
  each(-6, -4, 2, 2, 4, 5, 'wood'); set(-5, 2, 4, 'brown');
  // 잔 위로 떠오르는 하트
  const H = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];
  H.forEach((r, i) => [...r].forEach((b, j) => { if (+b) for (const z of [0, 1]) set(j - 3, 18 - i, z, i === 1 && j === 1 ? 'cream' : 'pink'); }));
  return [...m.values()];
}
const heart = (x, y) => (['0110110', '1111111', '0111110', '0011100', '0001000'][2 - y] || '')[x + 3] === '1';
function tent() {
  const { m, set, each } = grid();
  each(-10, 10, 0, 0, -8, 8, (x, y, z) => Math.abs(x) + Math.abs(z) > 16 ? 0 : Math.hypot(x - 5, z - 5) < 2.6 ? 'brown' : (x * 7 + z * 5 + 70) % 6 < 2 ? 'pine' : 'green');
  // 텐트
  for (let y = 1; y <= 8; y++) { const w = Math.round(6.6 - y * .8);
    each(-3 - w, -3 + w, y, y, -5, 3, (x, _, z) => {
      const e = Math.abs(x + 3) >= w - (y === 8 ? 9 : 0), front = z === 3, back = z === -5;
      if (front && Math.abs(x + 3) <= Math.round(3.4 - y * .55) && y < 6) return 0;
      return e || front || back ? ((z + 5) % 4 === 1 ? 'cream' : 'orange') : z === -3 && y < 4 ? 'yellow' : 0;
    }); }
  each(-6, 0, 1, 1, -3, 4, (x, y, z) => m.has([x, y, z].join()) ? 0 : 'cream');
  // 모닥불
  for (const [x, z] of [[4, 5], [6, 5], [5, 4], [5, 6], [4, 4], [6, 6]]) set(x, 1, z, 'brown');
  set(5, 1, 5, 'orange'); set(5, 2, 5, 'orange'); set(4, 2, 5, 'orange'); set(5, 2, 4, 'orange'); set(5, 3, 5, 'yellow'); set(5, 4, 5, 'yellow');
  // 나무
  each(7, 7, 1, 2, -5, -5, 'brown');
  for (let y = 3; y <= 11; y++) { const r = [2.9, 2.3, 1.5][(y - 3) % 3] - (y > 8 ? .7 : 0); each(4, 10, y, y, -8, -2, (x, _, z) => Math.hypot(x - 7, z + 5) <= r ? (y % 3 === 2 ? 'green' : 'pine') : 0); }
  set(7, 12, -5, 'yellow');
  // 초승달과 별
  each(-9, -1, 12, 20, -4, -3, (x, y) => Math.hypot(x + 5, y - 16) <= 4.3 && Math.hypot(x + 2.8, y - 16.6) > 3.3 ? 'yellow' : 0);
  for (const [x, y, z] of [[1, 15, -4], [4, 18, -5]]) for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) set(x + a, y + b, z, a || b ? 'cream' : 'yellow');
  return [...m.values()];
}
function bridge() {
  const { m, set, each } = grid();
  each(-12, 12, 0, 0, -8, 8, (x, y, z) => (x + z * 3 + 60) % 7 < 2 ? 'sky' : 'blue');
  // 건너편 건물
  const hs = [[-12, 6], [-8, 10], [-4, 7], [0, 12], [4, 8], [8, 9]];
  hs.forEach(([x0, h], i) => each(x0, x0 + 3, 1, h, -8, -6, (x, y, z) => {
    const inside = z === -7 && x > x0 && x < x0 + 3 && y < h; if (inside) return 0;
    return z === -6 && y % 2 === 0 && y < h && (x - x0 + i + y / 2) % 2 === 0 ? 'yellow' : i % 2 ? 'gray' : 'purple'; }));
  // 다리: 교각, 상판, 아치
  for (const c of [-8, 0, 8]) each(c - 1, c + 1, 1, 3, -2, 1, 'gray');
  each(-12, 12, 4, 4, -3, 2, (x, y, z) => z === -3 || z === 2 ? 'cream' : z === -1 && x % 3 === 0 ? 'cream' : 'gray');
  for (const c of [-6, 6]) for (let x = -6; x <= 6; x++) { const h = Math.round(5 * Math.sqrt(1 - (x / 6.3) ** 2)); const h2 = Math.round(5 * Math.sqrt(Math.max(0, 1 - ((Math.abs(x) + 1) / 6.3) ** 2)));
    for (const z of [-3, 2]) { for (let y = Math.min(h, h2 + 1); y <= h; y++) set(c + x, 4 + y + 1, z, 'pink'); set(c + x, 5, z, 'pink'); if (x % 3 === 0) for (let y = 1; y < h; y++) set(c + x, 5 + y, z, 'cream'); } }
  each(-7, -4, 5, 6, 0, 1, (x, y) => y === 6 && (x === -7 || x === -4) ? 0 : y === 6 ? 'sky' : 'yellow');
  each(3, 6, 5, 6, -2, -1, (x, y) => y === 6 && (x === 3 || x === 6) ? 0 : y === 6 ? 'sky' : 'purple');
  // 오리배
  each(-3, 3, 1, 2, 5, 7, (x, y, z) => Math.abs(x) === 3 && (z !== 6 || y === 1) ? 0 : 'yellow');
  each(1, 3, 3, 5, 5, 7, (x, y, z) => 'yellow'); each(4, 5, 4, 4, 5, 7, 'pink'); set(3, 5, 7, 'purple'); set(3, 5, 5, 'purple');
  set(-3, 3, 6, 'yellow'); each(-2, 0, 3, 3, 5, 7, 'cream');
  return [...m.values()];
}
export const MODELS = { cup, tent, bridge };
