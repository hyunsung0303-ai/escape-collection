// 모든 레벨: 큐브 수와 발사대 합계가 맞고, 풀 수 있는지 확인
import { MODELS } from '../../cube/models.js'; import { LEVELS } from '../../cube/levels.js'; import { NAME } from '../../cube/i18n.js'; import { nth, daily } from '../../cube/endless.js';
import { layers, start, settle, play, solve, won } from '../../cube/logic.js';
for (let n = 0; n < 500; n++) nth(n); for (let n = 0; n < 500; n++) { const d = new Date(Date.UTC(2026, 11, 28 + n)); daily(d.getUTCFullYear() * 1e4 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate()); } // 색다른 판 10바퀴도 함께 확인
for (const id in LEVELS) { const v = MODELS[id](), t = {}; for (const [, , , c] of v) t[c] = (t[c] || 0) + 1; for (const q of LEVELS[id].cols) for (const [c, n] of q) t[c] -= n;
  let s = settle(start(layers(v), LEVELS[id].cols, LEVELS[id].cap)); const r = solve(s); for (const i of r || []) s = play(s, i);
  const ok = Object.values(t).every(n => !n) && r && won(s) && !s.slots.length; console.log(id, ok ? '통과' : '실패'); if (!ok) process.exitCode = 1; }
for (const id in MODELS) if (!/[~-]/.test(id) && !NAME[id]) { console.log('실패: 영어 이름 없음', id); process.exitCode = 1; }
