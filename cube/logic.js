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
// 줄의 한 칸 = [색, 개수, 짝번호?]. 짝번호가 같은 둘은 손을 잡고 있어 함께 나가고 대기칸도 둘이 필요하다
// i번 줄의 at번째(기본은 맨 앞)를 보낼 때 함께 나갈 자리들. 짝이 아직 맨 앞이 아니면 null (any면 짝이 어디 있든 데려온다)
export function group(s, i, at = s.ptr[i], any = false) {
  const e = s.cols[i][at]; if (!e) return null; if (!e[2]) return [[i, at]];
  for (let j = 0; j < s.cols.length; j++) for (let k = s.ptr[j]; k < s.cols[j].length; k++) if (s.cols[j][k][2] === e[2] && (j !== i || k !== at)) return any || k === s.ptr[j] ? [[i, at], [j, k]].sort((a, b) => a[0] - b[0]) : null;
  return [[i, at]];
}
// 자리들을 대기칸으로 옮긴다. 맨 앞이 아니면 그 자리만 빼낸다
export function take(s, g) {
  return g.map(([i, k]) => { const [c, n] = s.cols[i][k]; if (k === s.ptr[i]) s.ptr[i]++; else s.cols = s.cols.map((q, j) => j === i ? q.filter((_, x) => x !== k) : q); const l = { c, n }; s.slots.push(l); return l; });
}
export const moves = s => s.cols.map((_, i) => i).filter(i => { const g = group(s, i); return g && g[0][0] === i && s.slots.length + g.length <= s.cap; });
export function play(s, i) { const t = clone(s); take(t, group(t, i)); return settle(t); }
const one = (s, [i, at]) => { const [c, n] = s.cols[i][at], k = s.need[s.y][c] || 0; return k >= n ? 3 : k ? 2 : s.slots.length > 1 ? -1 : 0; };
const score = (s, i) => { const v = group(s, i).map(p => one(s, p)); return v.reduce((a, b) => a + b, 0) / v.length; };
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
