// 끝없는 판: 직접 만든 모형(LIST)을 다 돌면, 색을 바꾸고 줄을 뒤집은 '색다른' 판이 같은 규칙으로 계속 이어진다.
// 색을 1대1로만 바꾸므로 원래 판이 풀리면 이 판도 반드시 풀린다. 열쇠는 '모형~바퀴'(예: cat~2)
import { MODELS, LIST } from './models.js'; import { LEVELS } from './levels.js';
const HUE = ['pink', 'orange', 'yellow', 'green', 'sky', 'blue', 'purple', 'red', 'wood', 'gray'], POOL = LIST.slice(10); // 처음 10판은 쉬워서 뺀다
export function nth(n) { // n번째(0부터) 색다른 판
  const r = 2 + Math.floor(n / POOL.length), i = n % POOL.length, [base, name] = POOL[i], [, , bg, key] = POOL[(i * 7 + r * 3) % POOL.length], id = base + '~' + r;
  const by = ((r - 2) % 9 + 1) * 3 % 10, swap = c => { const k = HUE.indexOf(c); return k < 0 ? c : HUE[(k + by) % 10]; };
  MODELS[id] ??= () => { const v = MODELS[base](); for (const q of v) q[3] = swap(q[3]); return v; };
  LEVELS[id] ??= { cap: LEVELS[base].cap, cols: (r % 2 ? [...LEVELS[base].cols] : [...LEVELS[base].cols].reverse()).map(q => q.map(([c, ...e]) => [swap(c), ...e])) };
  return [id, `색다른 ${name}${r > 2 ? ' ' + (r - 1) : ''}`, bg, key];
}
