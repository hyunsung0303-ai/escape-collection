// 모든 레벨: 큐브 수와 발사대 합계가 맞고, 풀 수 있는지 확인
import { MODELS, LIST, SEED } from '../../cube/models.js'; import { LEVELS } from '../../cube/levels.js'; import { NAME } from '../../cube/i18n.js'; import { nth, daily, deal } from '../../cube/endless.js';
import { maxOf } from './gen.mjs'; import { layers, start, settle, play, solve, won, wrap, free } from '../../cube/logic.js';
for (let n = 0; n < 500; n++) nth(n); for (let n = 0; n < 500; n++) { const d = new Date(Date.UTC(2026, 11, 28 + n)); daily(d.getUTCFullYear() * 1e4 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate()); } // 색다른 판 10바퀴도 함께 확인
// 큐브 5개로 시작하고, 나머지는 모두 앞 겹의 큐브와 면이 닿는다
const attached = v => { const at = new Map(v.map(q => [q[0] + ',' + q[1] + ',' + q[2], q[4]])); return v.filter(q => q[4] < 0).length === SEED && v.every(q => q[4] < 0 || [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(d => at.get([q[0] + d[0], q[1] + d[1], q[2] + d[2]].join()) < q[4])); };
for (const id in LEVELS) { const v = MODELS[id](), t = {}; for (const [, , , c, y] of v) if (y >= 0) t[c] = (t[c] || 0) + 1; for (const q of LEVELS[id].cols) for (const [c, n] of q) t[c] -= n;
  let s = settle(start(layers(v), LEVELS[id].cols, LEVELS[id].cap)); const r = solve(s); for (const i of r || []) s = play(s, i);
  const ok = Object.values(t).every(n => !n) && attached(v) && LEVELS[id].cols.flat().every(e => e[1] <= maxOf(v.length)) && r && won(s) && !s.slots.length; console.log(id, ok ? '통과' : '실패'); if (!ok) process.exitCode = 1; }
// 상자 친구: 색·숫자·짝은 그대로이고, 맨 앞이나 짝꿍은 상자가 아니며, 시작 화면에 하나는 보인다
{ let seed = 11; for (const id in LEVELS) for (const rate of [.15, .4]) { const a = LEVELS[id].cols, b = wrap(a, rate, seed++), same = a.every((q, i) => q.every((e, k) => e[0] === b[i][k][0] && e[1] === b[i][k][1] && (e[2] || 0) === (b[i][k][2] || 0))), good = b.every(q => q.every((e, k) => !e[3] || k && !e[2]));
  if (!same || !good || !b.some(q => q[1]?.[3] || q[2]?.[3])) { console.log('실패: 상자', id); process.exitCode = 1; } } }
// 실제로 시작하는 판(직접 만든 80판과 색다른 판 500개): 특별한 친구를 얹어도 색·숫자·짝이 그대로이고, 풀리며, 얼음이나 자물쇠만으로 막히는 일이 없다
const all = [...LIST.map(e => e[0]), ...Array.from({ length: 500 }, (_, n) => nth(n)[0])];
all.forEach((id, i) => { const D = deal(id, i + 1), L = LEVELS[id], s0 = settle(start(layers(MODELS[id]()), D.cols, D.cap)), sol = solve(s0); let s = s0; for (const i of sol || []) s = play(s, i);
  const same = L.cols.every((q, i) => q.length === D.cols[i].length && q.every((e, k) => { const x = D.cols[i][k]; return x[0] === e[0] && x[1] === e[1] && (x[2] || 0) === (e[2] || 0) && !(x[2] && x[3]); }));
  const keys = D.cols.flat().filter(e => e[3] === 3).map(e => e[4]).sort().join(), locks = D.cols.flat().filter(e => e[3] === 4).map(e => e[4]).sort().join(), ok = same && keys === locks && sol && won(s) && !s.slots.length && free(start([], D.cols, 99));
  console.log(i + 1, id, ok ? '통과(실제 판)' : '실패(실제 판)'); if (!ok) process.exitCode = 1; });
for (const id in MODELS) if (!/[~-]/.test(id) && !NAME[id]) { console.log('실패: 영어 이름 없음', id); process.exitCode = 1; }
