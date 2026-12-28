// 규칙(화면과 무관). 게임, 힌트, 레벨 생성기가 함께 쓴다.
// 모형은 가운데 알맹이에서 바깥으로 한 겹씩 자란다. 큐브=[x,y,z,색,겹]
// need[y][색]=y번째 겹에 남은 개수, cols=발사대 줄, ptr=줄마다 다음 차례, slots=[{c,n}] 들어온 순서
export function layers(vox) {
  const need = [];
  for (const [, , , c, y] of vox) { while (need.length <= y) need.push({}); need[y][c] = (need[y][c] || 0) + 1; }
  return need;
}
export const start = (need, cols, cap) => ({ need: need.map(o => ({ ...o })), y: 0, cols, ptr: cols.map(() => 0), slots: [], cap });
export const clone = s => ({ ...s, need: s.need.map(o => ({ ...o })), ptr: [...s.ptr], slots: s.slots.map(o => ({ ...o })) });
export const skip = s => { while (s.y < s.need.length && !Object.values(s.need[s.y]).some(Boolean)) s.y++; };
export const won = s => s.y >= s.need.length;
// 같은 색이 둘이면 먼저 들어온 쪽부터 쏘므로, 언제 탭해도 최종 결과가 같다
export function settle(s) {
  for (let go = true; go;) { go = false; skip(s); if (won(s)) break; const n = s.need[s.y];
    for (const l of s.slots) { const k = Math.min(l.n, n[l.c] || 0); if (k) { l.n -= k; n[l.c] -= k; go = true; } }
    s.slots = s.slots.filter(l => l.n); }
  return s;
}
export const moves = s => s.slots.length >= s.cap ? [] : s.cols.map((_, i) => i).filter(i => s.ptr[i] < s.cols[i].length);
export function play(s, i) { const t = clone(s), [c, n] = t.cols[i][t.ptr[i]++]; t.slots.push({ c, n }); return settle(t); }
const score = (s, i) => { const [c, n] = s.cols[i][s.ptr[i]], k = s.need[s.y][c] || 0; return k >= n ? 3 : k ? 2 : s.slots.length > 1 ? -1 : 0; };
// 이길 수 있으면 둘 순서를, 없으면 null, 한도를 넘기면 undefined
export function solve(s0, limit = 30000) {
  const seen = new Set(); let left = limit;
  const go = s => {
    if (won(s)) return []; if (--left < 0) return undefined;
    const key = s.ptr.join() + '|' + s.slots.map(l => l.c + l.n).join(); if (seen.has(key)) return null; seen.add(key);
    for (const i of moves(s).sort((a, b) => score(s, b) - score(s, a))) { const r = go(play(s, i)); if (r) return [i, ...r]; if (r === undefined) return r; }
    return null; };
  return go(settle(clone(s0)));
}
export { score };
