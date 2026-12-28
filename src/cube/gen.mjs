// 레벨 생성기: node src/cube/gen.mjs > cube/levels.js
import { MODELS } from '../../cube/models.js';
import { layers, start, settle, moves, play, won, solve, score } from '../../cube/logic.js';
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// smart=[탭만 아무렇게나, 지금 필요한 색부터 고르기] 두 흉내 플레이어의 목표 승률
const SPEC = { cup: { links: 0, nc: 3, cap: 5, size: [18, 34], mix: 3, want: [.35, .93] }, penguin: { links: 5, nc: 4, cap: 5, size: [28, 52], mix: 3, want: [.08, .65] }, whale: { links: 7, nc: 4, cap: 5, size: [28, 54], mix: 3, want: [.02, .38] } };
const out = {};
for (const [id, sp] of Object.entries(SPEC)) {
  const need = layers(MODELS[id]()); let best = null;
  for (let seed = 1; seed <= 500; seed++) {
    const r = rng(seed * 977), pool = {}, seq = [];
    const tot = {}; need.forEach(o => { for (const c in o) tot[c] = (tot[c] || 0) + o[c]; });
    const cum = {};
    need.forEach((o, y) => { for (const c in o) { cum[c] = (cum[c] || 0) + o[c]; pool[c] ??= 0;
      while (pool[c] < cum[c]) { let n = sp.size[0] + Math.floor(r() * (sp.size[1] - sp.size[0] + 1)); const rest = tot[c] - pool[c]; if (rest - n < 6) n = rest; seq.push([y + r() * .9, c, n]); pool[c] += n; } } });
    seq.sort((a, b) => a[0] - b[0]);
    const order = seq.map((e, i) => [i + r() * sp.mix, e[1], e[2]]).sort((a, b) => a[0] - b[0]);
    const cols = Array.from({ length: sp.nc }, () => []);
    order.forEach(([, c, n], i) => cols[i % sp.nc].push([c, n]));
    // 옆줄의 비슷한 높이끼리 손을 잡게 한다. 서로 엇갈려 영영 못 나오는 조합은 뺀다
    for (let id = 1, t = 0; id <= sp.links && t < 200; t++) { const i = Math.floor(r() * (sp.nc - 1)), a = 1 + Math.floor(r() * (cols[i].length - 1)), b = a + Math.floor(r() * 3) - 1, A = cols[i][a], B = cols[i + 1][b]; if (!A || !B || b < 0 || A[2] || B[2]) continue;
      A[2] = B[2] = id; const p = cols.map(() => 0); for (let go = true; go;) { go = false; for (let c = 0; c < sp.nc; c++) { const e = cols[c][p[c]]; if (!e) continue; if (!e[2]) { p[c]++; go = true; } else { const d = cols.findIndex((q, j) => j !== c && q[p[j]]?.[2] === e[2]); if (d >= 0) { p[c]++; p[d]++; go = true; } } } }
      if (cols.every((q, c) => p[c] === q.length)) id++; else { A.length = 2; B.length = 2; } }
    const s0 = settle(start(need, cols, sp.cap)); if (!solve(s0, 4000)) continue;
    const rate = smart => { let w = 0; for (let k = 0; k < 150; k++) { let s = s0; for (;;) { if (won(s)) { w++; break; } let m = moves(s); if (!m.length) break; if (smart) { const b = Math.max(...m.map(i => score(s, i))); m = m.filter(i => score(s, i) === b); } s = play(s, m[Math.floor(r() * m.length)]); } } return w / 150; };
    const a = rate(0), b = rate(1), d = Math.abs(a - sp.want[0]) + Math.abs(b - sp.want[1]);
    if (!best || d < best.d) best = { d, a, b, seed, cols, n: order.length };
  }
  console.error(id, '큐브', MODELS[id]().length, '겹', need.length, '발사대', best?.n, '무작위', best?.a, '생각', best?.b, 'seed', best?.seed);
  out[id] = { cap: sp.cap, cols: best.cols };
}
console.log('// src/cube/gen.mjs가 만든 파일. 모두 풀 수 있는지 확인된 배치다.\nexport const LEVELS = {\n' + Object.entries(out).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join('\n') + '\n};');
