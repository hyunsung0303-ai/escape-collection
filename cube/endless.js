// 끝없는 판: 직접 만든 모형(LIST)을 다 돌면, 색을 바꾸고 줄을 뒤집은 '색다른' 판이 같은 규칙으로 계속 이어진다.
// 색을 1대1로만 바꾸므로 원래 판이 풀리면 이 판도 반드시 풀린다. 열쇠는 '모형~바퀴'(예: cat~2)
import { MODELS, LIST } from './models.js'; import { LEVELS } from './levels.js'; import { NAME } from './i18n.js'; import { TWIST, MIX } from './twist.js'; import { wrap } from './logic.js';
const HUE = ['pink', 'orange', 'yellow', 'green', 'sky', 'blue', 'purple', 'red', 'wood', 'gray'], POOL = LIST.slice(10); // 처음 10판은 쉬워서 뺀다
export function nth(n) { // n번째(0부터) 색다른 판
  const r = 2 + Math.floor(n / POOL.length), i = n % POOL.length, [base, name] = POOL[i], [, , bg, key] = POOL[(i * 7 + r * 3) % POOL.length], id = base + '~' + r;
  const by = ((r - 2) % 9 + 1) * 3 % 10, swap = c => { const k = HUE.indexOf(c); return k < 0 ? c : HUE[(k + by) % 10]; };
  MODELS[id] ??= () => { const v = MODELS[base](); for (const q of v) q[3] = swap(q[3]); return v; };
  LEVELS[id] ??= { cap: LEVELS[base].cap, d: LEVELS[base].d, cols: (r % 2 ? [...LEVELS[base].cols] : [...LEVELS[base].cols].reverse()).map(q => q.map(([c, ...e]) => [swap(c), ...e])) };
  return [id, [`색다른 ${name}`, `${NAME[base]} Remix`].map(s => s + (r > 2 ? ' ' + (r - 1) : '')), bg, key];
}
// 실제로 시작할 판 = levels.js의 배치 + 특별한 친구(상자·얼음·열쇠). LEVELS는 그대로 두므로 업데이트 전에 하던 판의 기록이 버려지지 않는다
// 11판~ 상자, 21판~ 얼음, 31판~ 열쇠, 41판~ 섞어서. 오늘의 큐브는 누구나 하므로 넣지 않는다
export function deal(id, no, day) {
  const L = LEVELS[id]; if (day || no < 11) return L; if (no < 21) return { ...L, cols: wrap(L.cols, [.15, .25, .4][L.d], no) };
  const [base, r] = id.split('~'), t = (r ? MIX : TWIST)[base], cols = L.cols.map(q => [...q]);
  for (const [c, k, ...e] of t.at) { const j = r && r % 2 === 0 ? cols.length - 1 - c : c; cols[j][k] = [cols[j][k][0], cols[j][k][1], 0, ...e]; }
  return { cap: t.cap, d: t.d, cols };
}
// 오늘의 큐브: 날짜(20261228)만으로 정해져 그날은 누구에게나 같은 판이 나온다. 약 1년 4개월(495일) 동안 같은 판이 없다
const DAYS = LIST.slice(5, 60);
export function daily(day) {
  const n = Math.round(Date.UTC(Math.floor(day / 1e4), Math.floor(day / 100) % 100 - 1, day % 100) / 864e5), [base, name] = DAYS[n * 21 % DAYS.length], [, , bg, key] = DAYS[n * 13 % DAYS.length], id = 'day-' + day;
  const by = (n % 9 + 1) * 3 % 10, swap = c => { const k = HUE.indexOf(c); return k < 0 ? c : HUE[(k + by) % 10]; };
  MODELS[id] ??= () => { const v = MODELS[base](); for (const q of v) q[3] = swap(q[3]); return v; };
  LEVELS[id] ??= { cap: LEVELS[base].cap, d: LEVELS[base].d, cols: (n % 2 ? [...LEVELS[base].cols] : [...LEVELS[base].cols].reverse()).map(q => q.map(([c, ...e]) => [swap(c), ...e])) };
  return [id, [name, NAME[base]], bg, key];
}
