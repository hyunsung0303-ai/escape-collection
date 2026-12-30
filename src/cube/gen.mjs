// 레벨 생성기: node src/cube/gen.mjs > /tmp/l.js  (CPU 수만큼 나눠서 돌린다)
// 이미 있는 판은 그대로 두고 새 판만 만든다(유저가 하던 판이 바뀌지 않게). 모두 새로 만들려면 --all
import { spawn } from 'node:child_process'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { MODELS, LIST } from '../../cube/models.js';
import * as OLD from '../../cube/levels.js';
import { layers, start, settle, moves, play, won, solve, score } from '../../cube/logic.js';
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// 난이도: 평평한 보통을 기본으로, 5판째(5,10,15…)는 어려움, 그 다음 판은 쉬어 가기. 1~2판은 쉬움(튜토리얼)
// tier 0쉬움 1보통 2어려움. want[1]=똑똑하게 둘 때 목표 승률(낮을수록 어렵다). 생성기가 이 승률에 맞게 배치를 고른다
export const tierOf = i => { const L = i + 1; return L <= 2 ? 0 : i % 5 === 4 ? 2 : i % 5 === 0 ? 0 : 1; };
// 친구 한 명의 큐브는 30개까지. 큰 모형은 한 판이 65명 안팎에서 끝나도록 모형 크기에 맞춰 50개까지
export const maxOf = cubes => Math.max(30, Math.min(50, Math.round(cubes / 48)));
function spec(i, cubes) {
  const tier = tierOf(i), big = Math.min(1, cubes / 1700), // 큰 모형일수록 짝꿍을 더 넣을 수 있다
     max = maxOf(cubes), avg = Math.max(14, Math.min(max * .8, cubes / 20));
  // 짝꿍 수: 보통은 평평하게(2~3), 어려움은 많게(5~9, 모형이 클수록 더), 쉬움은 거의 없음
  const links = tier === 0 ? (i < 2 ? 0 : 1) : tier === 1 ? 2 + Math.round(big) : Math.min(9, 5 + Math.round(4 * big));
  return { nc: i < 4 ? 3 : 4, cap: cubes > 2000 ? 6 : 5, links, max, size: [Math.round(avg * .7), Math.min(max, Math.round(avg * 1.3))], mix: [1, 2, 3.5][tier], tier,
    want: [[.5, .25, .08][tier], [.82, .6, .4][tier]] }; // [아무렇게나 탭, 지금 필요한 색부터] 목표 승률
}
function make(i, cap) {
  const id = LIST[i][0], vox = MODELS[id](), need = layers(vox), sp = spec(i, vox.length); if (cap) sp.cap = cap; let best = null;
  // 못 찾으면 짝꿍을 둘씩 줄여 다시 찾는다
  for (let seed = 1; seed <= 300 || !best && seed <= 1200; seed++) { if (seed > 300 && seed % 300 === 1) sp.links = Math.max(0, sp.links - 2); const z = [1, .95, .9][seed % 3], lo = Math.max(6, Math.round(sp.size[0] * z)), hi = Math.round(sp.size[1] * z); // 발사대 크기도 여러 가지로 시도
    const r = rng(seed * 977 + i * 131), pool = {}, seq = [], tot = {}, cum = {};
    need.forEach(o => { for (const c in o) tot[c] = (tot[c] || 0) + o[c]; });
    // 겹이 끝나는 곳에 숫자를 맞추면 남는 큐브가 없어 쉬워진다. 맞추는 비율(fit)도 여러 가지로 시도한다
    const fit = [0, .35, .7, 1][(seed >> 2) % 4], ends = {}; { const sum = {}; need.forEach(o => { for (const c in o) (ends[c] ??= []).push(sum[c] = (sum[c] || 0) + o[c]); }); }
    need.forEach((o, y) => { for (const c in o) { cum[c] = (cum[c] || 0) + o[c]; pool[c] ??= 0;
      while (pool[c] < cum[c]) { let n = lo + Math.floor(r() * (hi - lo + 1)); if (r() < fit) { const f = ends[c].map(e => e - pool[c]).filter(e => e >= lo * .6 && e <= hi); if (f.length) n = f[Math.floor(r() * f.length)]; } const rest = tot[c] - pool[c]; if (rest - n < 6) n = rest <= sp.max ? rest : rest - 6; seq.push([y + r() * .9, c, n]); pool[c] += n; } } });
    seq.sort((a, b) => a[0] - b[0]);
    const order = seq.map((e, j) => [j + r() * sp.mix * [1, .7, .4, 1.4][seed % 4], e[1], e[2]]).sort((a, b) => a[0] - b[0]), cols = Array.from({ length: sp.nc }, () => []);
    order.forEach(([, c, n], j) => cols[j % sp.nc].push([c, n]));
    // 옆줄의 비슷한 높이끼리 손을 잡게 한다. 서로 엇갈려 영영 못 나오는 조합은 뺀다
    for (let k = 1, t = 0; k <= sp.links && t < 200; t++) { const c = Math.floor(r() * (sp.nc - 1)), a = 1 + Math.floor(r() * (cols[c].length - 1)), b = a + Math.floor(r() * 3) - 1, A = cols[c][a], C = cols[c + 1][b]; if (!A || !C || A[2] || C[2]) continue;
      A[2] = C[2] = k; const p = cols.map(() => 0); for (let go = true; go;) { go = false; for (let x = 0; x < sp.nc; x++) { const e = cols[x][p[x]]; if (!e) continue; if (!e[2]) { p[x]++; go = true; } else { const d = cols.findIndex((q, j) => j !== x && q[p[j]]?.[2] === e[2]); if (d >= 0) { p[x]++; p[d]++; go = true; } } } }
      if (cols.every((q, x) => p[x] === q.length)) k++; else { A.length = 2; C.length = 2; } }
    const s0 = settle(start(need, cols, sp.cap)); if (!solve(s0, 3000) || !solve(settle(start(need, [...cols].reverse(), sp.cap)), 3000)) continue; // 색다른 판은 줄을 뒤집는다. 색이 같은 짝꿍은 들어오는 순서에 따라 결과가 달라서 따로 확인한다
    const rate = (smart, N) => { let w = 0; for (let k = 0; k < N; k++) { let s = s0; for (;;) { if (won(s)) { w++; break; } let m = moves(s); if (!m.length) break; if (smart) { const v = m.map(j => score(s, j)), b = Math.max(...v); m = m.filter((_, j) => v[j] === b); } s = play(s, m[Math.floor(r() * m.length)]); } } return w / N; };
    if (best && Math.abs(rate(1, 30) - sp.want[1]) > best.d + .2) continue;
    const a = rate(0, 60), b = rate(1, 100), d = Math.abs(a - sp.want[0]) * .5 + Math.abs(b - sp.want[1]) + Math.max(0, order.length - 66) * .012; // 너무 긴 판은 피한다
    if (!best || d < best.d) best = { d, a, b, cols }; if (best.d < .02) break;
  }
  if (sp.cap < 6 && (!best || best.b < sp.want[1] - .15)) return make(i, 6); // 색이 많은 모형은 대기칸 6개로
  if (!best) throw Error(id + ': 풀 수 있는 배치를 못 찾았다');
  const n = best.cols.flat().length, dif = best.b >= .70 ? 0 : best.b >= .48 ? 1 : 2; // 실제 승률로 쉬움/보통/어려움
  return { id, dif, line: `  ${id}: ${JSON.stringify({ cap: sp.cap, cols: best.cols, d: dif })},`, log: `${String(i + 1).padStart(2)} ${id.padEnd(11)} 큐브 ${vox.length} 겹 ${need.length} 칸 ${sp.cap} 발사대 ${n} 짝 ${new Set(best.cols.flat().map(e => e[2]).filter(Boolean)).size} 무작위 ${best.a.toFixed(2)} 생각 ${best.b.toFixed(2)} (목표 ${sp.want[1].toFixed(2)}) 모드 ${'쉬보어'[sp.tier]}→${'쉬보어'[dif]}` };
}
if (process.argv[1] !== fileURLToPath(import.meta.url)) {} // 다른 파일이 tierOf만 가져다 쓸 때
else if (/^\d/.test(process.argv[2] || '')) for (const i of process.argv[2].split(',')) console.log(JSON.stringify(make(+i)));
else {
  const n = Math.max(1, os.availableParallelism()), out = {}; let err = 0; const keep = process.argv[2] === '--all' ? {} : OLD.LEVELS, todo = LIST.map((_, i) => i).filter(i => !keep[LIST[i][0]]);
  for (const id in keep) out[id] = { log: '', line: `  ${id}: ${JSON.stringify(keep[id])},` };
  await Promise.all(Array.from({ length: n }, async () => { while (todo.length) await new Promise(ok => { const ids = '' + todo.shift(); let s = ''; const p = spawn(process.execPath, [fileURLToPath(import.meta.url), ids], { stdio: ['ignore', 'pipe', 'inherit'] }); p.stdout.on('data', d => s += d); p.on('close', c => { err ||= c; for (const l of s.trim().split('\n').filter(Boolean)) { const o = JSON.parse(l); out[o.id] = o; } ok(); }); }); }));
  if (err) process.exit(1);
  for (const [id] of LIST) if (out[id].log) console.error(out[id].log);
  console.log('// src/cube/gen.mjs가 만든 파일. 모두 풀 수 있는지 확인된 배치다.\nexport const LEVELS = {\n' + LIST.map(([id]) => out[id].line).join('\n') + '\n};');
}
