// 특별한 친구 배치기: node src/cube/twist.mjs > /tmp/t.js  (levels.js의 배치는 그대로 두고 그 위에 상자·얼음·열쇠를 얹는다)
// 21판~ 얼음, 31판~ 열쇠, 41판~ 섞어서. MIX는 81판부터 이어지는 색다른 판용. 여러 배치를 만들어 목표 승률에 가장 가까운 것을 고른다
import { spawn } from 'node:child_process'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { MODELS, LIST } from '../../cube/models.js'; import { LEVELS } from '../../cube/levels.js';
import { layers, start, settle, moves, play, won, solve, score, free } from '../../cube/logic.js'; import { tierOf as base } from './gen.mjs';
const tierFor = (i, mix) => !mix && (i === 23 || i === 35) ? 2 : base(i); // 24판과 36판은 원래 어려운 판이라 어려움으로 둔다
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const WANT = [.82, .6, .4];
function kinds(i, mix) { // [상자, 얼음, 열쇠]를 몇 개씩
  const t = tierFor(i, mix), n = [[3, 2, 1], [6, 4, 1], [9, 5, 2]][t], on = (...k) => n.map((x, j) => k.includes(j) ? x : 0);
  if (!mix && i < 30) return i === 20 || t === 0 || i % 2 && t < 2 ? on(1) : on(0, 1);
  if (!mix && i < 40) return i === 30 || t === 0 || i % 2 === 0 ? on(2) : on(1, 2);
  return t === 0 ? on(i / 5 % 3) : t === 2 ? on(0, 1, 2) : on(...[[0, 1], [1, 2], [0, 2]][i % 3]);
}
function make(i, mix) {
  const id = LIST[i][0], L = LEVELS[id], need = layers(MODELS[id]()), t = tierFor(i, mix), full = kinds(i, mix), first = !mix && (i === 20 || i === 30); let best = null;
  const rate = (cols, cap, N, r) => { const s0 = settle(start(need, cols, cap)); let w = 0; for (let k = 0; k < N; k++) { let s = s0; for (;;) { if (won(s)) { w++; break; } let m = moves(s); if (!m.length) break; const v = m.map(j => score(s, j)), b = Math.max(...v); m = m.filter((_, j) => v[j] === b); s = play(s, m[Math.floor(r() * m.length)]); } } return w / N; };
  for (let seed = 1; seed <= (t === 2 ? 700 : 240) || !best && seed <= 1200; seed++) {
    const cap = L.cap < 6 && seed % 2 === 0 ? 6 : L.cap, cut = [1, .8, .6, .4][(seed >> 1) % 4], [nb, ni, nk] = full.map(n => Math.ceil(n * cut)), soft = seed % 3 * 2; // 너무 어려우면 수를 줄이거나 얼음을 빨리 녹게 한다
    const r = rng(seed * 613 + i * 97 + (mix ? 5e5 : 0)), cols = L.cols.map(q => q.map(e => [...e])), at = [], put = (c, k, type, val) => { const e = cols[c]?.[k]; if (!e || e[2] || e[3]) return false; cols[c][k] = [e[0], e[1], 0, type, val]; at.push(val === undefined ? [c, k, type] : [c, k, type, val]); return true; };
    const pickC = () => Math.floor(r() * cols.length), ok = () => free(start(need, cols, 99)), undo = () => { const [c, k] = at.pop(); cols[c][k] = [...L.cols[c][k]]; };
    for (let n = 0, g = 0; n < nk && g < 200; g++) { // 자물쇠와 그보다 비슷하거나 조금 깊은 옆줄의 열쇠
      const c = pickC(), k = first && !n ? 0 : 1 + Math.floor(r() * (cols[c].length - 3)), d = pickC(), h = first && !n ? 1 + Math.floor(r() * 2) : k + Math.floor(r() * 4) - 1; if (c === d || h < 1 || !put(c, k, 4, n + 1)) continue;
      if (!put(d, h, 3, n + 1)) { undo(); continue; } if (ok()) n++; else { undo(); undo(); } }
    for (let n = 0, g = 0; n < ni && g < 200; g++) { // 얼음: 제 차례가 올 무렵보다 조금 더 보내야 녹는다
      const c = pickC(), k = first && !n ? 1 : 1 + Math.floor(r() * (cols[c].length - 1)); if (put(c, k, 2, Math.max(3, Math.round(k * cols.length + r() * 7 - 1 - soft)))) if (ok()) n++; else undo(); }
    for (let n = 0, g = 0; n < nb && g < 200; g++) { const c = pickC(); if (put(c, n ? 1 + Math.floor(r() * (cols[c].length - 1)) : 1, 1)) n++; }
    if (at.filter(e => e[2] === 1).length < nb || at.filter(e => e[2] === 2).length < ni || at.filter(e => e[2] === 3).length < nk) continue;
    if (!solve(settle(start(need, cols, cap)), 3000)) continue;
    const far = b => Math.abs(b - WANT[t]) + (1 - cut) * .1 + (t === 2 && b > .45 ? .1 : 0); if (best && far(rate(cols, cap, 30, r)) > best.d + .2) continue; let b = rate(cols, cap, 100, r); if (best && far(b) > best.d + .05) continue;
    // 가까워 보이면 여러 번 다시 잰다
    b = rate(cols, cap, 500, r); const d = far(b);
    if (!best || d < best.d) best = { d, n: [nb, ni, nk], cap, at, cols }; if (d < .025) break;
  }
  if (!best) throw Error(id + ': 배치를 못 찾았다');
  const r = rng(9e6 + i), was = rate(L.cols, L.cap, 400, r), now = rate(best.cols, best.cap, 600, r), dif = now >= .70 ? 0 : now >= .48 ? 1 : 2; // 고를 때와 다른 난수로 다시 재서 이름을 붙인다
  return { key: (mix ? 'm' : 't') + id, line: `  ${id}: ${JSON.stringify({ cap: best.cap, d: dif, at: best.at })},`, log: `${mix ? '색다른' : String(i + 1).padStart(4)} ${id.padEnd(11)} 상자${best.n[0]} 얼음${best.n[1]} 열쇠${best.n[2]} 칸 ${L.cap}→${best.cap} 승률 ${was.toFixed(2)}→${now.toFixed(2)} (목표 ${WANT[t].toFixed(2)}) ${'쉬보어'[t]}→${'쉬보어'[dif]}` };
}
if (process.argv[2]) for (const a of process.argv[2].split(',')) console.log(JSON.stringify(make(+a.slice(1), a[0] === 'm')));
else {
  const jobs = [...LIST.keys()].flatMap(i => [...i >= 20 ? ['t' + i] : [], ...i >= 10 ? ['m' + i] : []]), out = {}, n = os.availableParallelism(); let bad = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (jobs.length) { const j = jobs.shift(); await new Promise(done => { let s = ''; const p = spawn(process.execPath, [fileURLToPath(import.meta.url), j], { stdio: ['ignore', 'pipe', 'inherit'] }); p.stdout.on('data', d => s += d); p.on('close', c => { bad ||= c; if (!c) { const o = JSON.parse(s); out[o.key] = o; } done(); }); }); } }));
  if (bad) process.exit(1);
  const body = m => LIST.map(([id]) => out[m + id]).filter(Boolean); for (const o of [...body('t'), ...body('m')]) console.error(o.log);
  console.log('// src/cube/twist.mjs가 만든 파일. at = [줄, 자리, 종류, 값]. 종류는 logic.js 참고. 모두 풀 수 있는지 확인된 배치다.');
  for (const [name, m] of [['TWIST', 't'], ['MIX', 'm']]) console.log(`export const ${name} = {\n${body(m).map(o => o.line).join('\n')}\n};`);
}
