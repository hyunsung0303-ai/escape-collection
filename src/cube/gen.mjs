// 레벨 생성기: node src/cube/gen.mjs > /tmp/l.js  (CPU 수만큼 나눠서 돌린다)
// 이미 있는 판은 그대로 두고 새 판만 만든다(유저가 하던 판이 바뀌지 않게). 모두 새로 만들려면 --all
import { spawn } from 'node:child_process'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { MODELS, LIST } from '../../cube/models.js';
import * as OLD from '../../cube/levels.js';
import { layers, start, settle, moves, play, won, solve, score } from '../../cube/logic.js';
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// 난이도 곡선: 뒤로 갈수록 발사대와 짝꿍이 늘고, 5판마다 고비, 그다음 판은 쉬어 가기
function spec(i, cubes) {
  const k = i < 30 ? i / 29 : Math.min(1, .62 + .38 * (i - 30) / 29), // 31판부터는 살짝 쉬워졌다가 다시 어려워진다
     avg = Math.max(14, Math.min(60, cubes / (12 + 32 * k ** .8)));
  return { nc: i < 4 ? 3 : 4, cap: cubes > 2000 ? 6 : 5, links: i < 5 ? 0 : i < 30 ? Math.min(8, 1 + Math.floor((i - 5) / 3)) : Math.min(9, 4 + Math.floor((i - 30) / 6)), size: [Math.round(avg * .7), Math.round(avg * 1.3)], mix: 2 + 2 * k,
    want: [Math.max(0, .85 - .09 * i), Math.min(1, 1.02 - .6 * k - (i % 5 === 4 ? .14 : 0) + (i % 5 === 0 ? .08 : 0))] }; // [아무렇게나 탭, 지금 필요한 색부터] 목표 승률
}
function make(i, cap) {
  const id = LIST[i][0], vox = MODELS[id](), need = layers(vox), sp = spec(i, vox.length); if (cap) sp.cap = cap; let best = null;
  // 못 찾으면 짝꿍을 둘씩 줄여 다시 찾는다
  for (let seed = 1; seed <= 480 || !best && seed <= 1920; seed++) { if (seed > 480 && seed % 480 === 1) sp.links = Math.max(0, sp.links - 2); const z = [1, .85, .7, .58, .48][seed % 5], lo = Math.max(6, Math.round(sp.size[0] * z)), hi = Math.round(sp.size[1] * z); // 발사대 크기도 여러 가지로 시도
    const r = rng(seed * 977 + i * 131), pool = {}, seq = [], tot = {}, cum = {};
    need.forEach(o => { for (const c in o) tot[c] = (tot[c] || 0) + o[c]; });
    need.forEach((o, y) => { for (const c in o) { cum[c] = (cum[c] || 0) + o[c]; pool[c] ??= 0;
      while (pool[c] < cum[c]) { let n = lo + Math.floor(r() * (hi - lo + 1)); const rest = tot[c] - pool[c]; if (rest - n < 6) n = rest; seq.push([y + r() * .9, c, n]); pool[c] += n; } } });
    seq.sort((a, b) => a[0] - b[0]);
    const order = seq.map((e, j) => [j + r() * (seed % 2 ? sp.mix : 1.5), e[1], e[2]]).sort((a, b) => a[0] - b[0]), cols = Array.from({ length: sp.nc }, () => []);
    order.forEach(([, c, n], j) => cols[j % sp.nc].push([c, n]));
    // 옆줄의 비슷한 높이끼리 손을 잡게 한다. 서로 엇갈려 영영 못 나오는 조합은 뺀다
    for (let k = 1, t = 0; k <= sp.links && t < 200; t++) { const c = Math.floor(r() * (sp.nc - 1)), a = 1 + Math.floor(r() * (cols[c].length - 1)), b = a + Math.floor(r() * 3) - 1, A = cols[c][a], C = cols[c + 1][b]; if (!A || !C || A[2] || C[2]) continue;
      A[2] = C[2] = k; const p = cols.map(() => 0); for (let go = true; go;) { go = false; for (let x = 0; x < sp.nc; x++) { const e = cols[x][p[x]]; if (!e) continue; if (!e[2]) { p[x]++; go = true; } else { const d = cols.findIndex((q, j) => j !== x && q[p[j]]?.[2] === e[2]); if (d >= 0) { p[x]++; p[d]++; go = true; } } } }
      if (cols.every((q, x) => p[x] === q.length)) k++; else { A.length = 2; C.length = 2; } }
    const s0 = settle(start(need, cols, sp.cap)); if (!solve(s0, 3000)) continue;
    const rate = (smart, N) => { let w = 0; for (let k = 0; k < N; k++) { let s = s0; for (;;) { if (won(s)) { w++; break; } let m = moves(s); if (!m.length) break; if (smart) { const v = m.map(j => score(s, j)), b = Math.max(...v); m = m.filter((_, j) => v[j] === b); } s = play(s, m[Math.floor(r() * m.length)]); } } return w / N; };
    const a = rate(0, 60), b = rate(1, 100), d = Math.abs(a - sp.want[0]) * .5 + Math.abs(b - sp.want[1]) + Math.max(0, order.length - 58) * .012; // 너무 긴 판은 피한다
    if (!best || d < best.d) best = { d, a, b, cols }; if (best.d < .02) break;
  }
  if (sp.cap < 6 && (!best || best.b < sp.want[1] - .15 || best.cols.flat().length > 70)) return make(i, 6); // 색이 많은 모형은 대기칸 6개로
  if (!best) throw Error(id + ': 풀 수 있는 배치를 못 찾았다');
  const n = best.cols.flat().length;
  return { id, line: `  ${id}: ${JSON.stringify({ cap: sp.cap, cols: best.cols })},`, log: `${String(i + 1).padStart(2)} ${id.padEnd(11)} 큐브 ${vox.length} 겹 ${need.length} 칸 ${sp.cap} 발사대 ${n} 짝 ${new Set(best.cols.flat().map(e => e[2]).filter(Boolean)).size} 무작위 ${best.a.toFixed(2)} 생각 ${best.b.toFixed(2)} (목표 ${sp.want[1].toFixed(2)})` };
}
if (/^\d/.test(process.argv[2] || '')) for (const i of process.argv[2].split(',')) console.log(JSON.stringify(make(+i)));
else {
  const n = Math.max(1, os.availableParallelism()), out = {}; let err = 0; const keep = process.argv[2] === '--all' ? {} : OLD.LEVELS, todo = LIST.map((_, i) => i).filter(i => !keep[LIST[i][0]]);
  for (const id in keep) out[id] = { log: '', line: `  ${id}: ${JSON.stringify(keep[id])},` };
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise(ok => { const ids = todo.filter((_, j) => j % n === k).join(); if (!ids) return ok(); let s = ''; const p = spawn(process.execPath, [fileURLToPath(import.meta.url), ids], { stdio: ['ignore', 'pipe', 'inherit'] }); p.stdout.on('data', d => s += d); p.on('close', c => { err ||= c; for (const l of s.trim().split('\n').filter(Boolean)) { const o = JSON.parse(l); out[o.id] = o; } ok(); }); })));
  if (err) process.exit(1);
  for (const [id] of LIST) if (out[id].log) console.error(out[id].log);
  console.log('// src/cube/gen.mjs가 만든 파일. 모두 풀 수 있는지 확인된 배치다.\nexport const LEVELS = {\n' + LIST.map(([id]) => out[id].line).join('\n') + '\n};');
}
