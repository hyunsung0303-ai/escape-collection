'use strict';
{
const $ = id => document.getElementById(id);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const today = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`; };
const inClaude = !!window.claude?.use;
/* 계절: 12/1~25 크리스마스, 12/26~2월 말 새해(설날 포함), 그 외 평소. 기본 문구·모자·스티커 순서가 저절로 바뀐다 */
const SEASON = (() => { const d = new Date(), m = d.getMonth() + 1, y = d.getFullYear() + (m === 12 ? 1 : 0);
  if (m === 12 && d.getDate() <= 25) return { id: 'xmas', y, cap: 'Merry Christmas', hint: '메리 크리스마스', cheer: '메리 크리스마스' };
  if (m === 12 || m <= 2) return { id: 'newyear', y, cap: 'Happy New Year', hint: '새해 복 많이 받아', cheer: '해피 뉴 이어' };
  return { id: 'daily', y, cap: 'Our Happy Day', hint: '우리 오늘 최고', cheer: '만세' }; })();
const KO = /[ㄱ-ㅎㅏ-ㅣ가-힣]/;

/* ───────── 니트 무늬: 코 하나하나를 V자로 그린다 ───────── */
function knit(cols, rows, at) { // at(x, y) → [r, g, b]
  const w = 24, h = 20, c = mk(cols * w, rows * h), g = c.getContext('2d'); g.lineCap = 'round';
  const mod = (a, n) => (a % n + n) % n, rgb = (p, k) => `rgb(${p.map(v => clamp(v * k, 0, 255) | 0)})`;
  g.fillStyle = rgb(at(0, 0), .5); g.fillRect(0, 0, c.width, c.height);
  for (let y = -1; y <= rows; y++) for (let x = 0; x < cols; x++) {
    const p = at(x, mod(y, rows)), j = .94 + ((x * 73 + mod(y, rows) * 151) % 17) / 130, X = x * w, Y = y * h;
    for (const s of [-1, 1]) {
      const a = X + 12 + s * 9, b = X + 12 + s * 3, leg = (dx, lw, col) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(a + dx, Y - 1); g.quadraticCurveTo(a - s * 1 + dx, Y + 9, b + dx, Y + 18); g.stroke(); };
      leg(0, 11.5, rgb(p, .62 * j)); leg(-.6, 8.6, rgb(p, (s < 0 ? 1.04 : .9) * j)); leg(-1.6, 1.4, rgb(p, 1.25 * j));
    }
  } return c;
}
const RED = [150, 22, 42], GRN = [28, 82, 58], CRM = [238, 226, 198], WIN = [112, 16, 34];
const plain = p => knit(6, 6, () => p);
const nordic = knit(24, 40, (x, y) => {
  const d = (cx, cy) => { const a = Math.abs(x - cx), b = Math.abs(y - cy); return [Math.max(a, b), Math.min(a, b), a + b]; };
  if (y < 25) { const [a, b] = d(12, 12); if (b >= 1 && a <= 9 && b <= Math.min(a - 1, 10 - a)) return CRM; if (a === 0) return CRM; const e = Math.min(d(0, 12)[2], d(24, 12)[2]); if (e === 2 || e === 0) return CRM; const f = Math.min(d(0, 2)[2], d(24, 2)[2], d(0, 22)[2], d(24, 22)[2]); return f === 0 || f === 1 ? CRM : RED; }
  if (y === 25 || y === 39) return x % 2 ? CRM : RED; if (y === 26 || y === 38) return x % 2 ? GRN : CRM;
  const m = (x + 6) % 12 - 6, a = Math.abs(m), b = Math.abs(y - 32); return a + b === 4 || a + b <= 1 ? CRM : GRN;
});
const winek = plain(WIN), creamk = plain(CRM);
{ const s = document.documentElement.style, css = c => `url(${c.toDataURL('image/jpeg', .85)})`; s.setProperty('--nordic', css(nordic)); s.setProperty('--ns', nordic.width * .6 + 'px'); s.setProperty('--winek', css(winek)); s.setProperty('--creamk', css(creamk)); s.setProperty('--ps', winek.width * .42 + 'px'); }

/* ───────── 배경지·필터·스티커 ───────── */
const fill = c => (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
const heart = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .8, y - s * 1.1, x, y - s * .35); g.bezierCurveTo(x + s * .8, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .9); g.fill(); };
const star = (g, x, y, s, n = 5, k = .45) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? s * k : s; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); };
const spread = (step, fn) => (g, W, H) => { let j = 0; for (let y = step / 2; y < H + step; y += step, j++) for (let x = (j % 2) * step / 2; x < W + step; x += step) fn(g, x, y, j); };
const over = (...f) => (g, W, H) => f.forEach(k => k(g, W, H));
const pine = (g, x, y, s) => { g.fillStyle = '#7a4a2a'; g.fillRect(x - s * .09, y + s * .5, s * .18, s * .2); g.fillStyle = '#1f7a4d'; for (const [t, w] of [[-.7, .34], [-.35, .46], [0, .58]]) { g.beginPath(); g.moveTo(x, y + s * t); g.lineTo(x + s * w, y + s * (t + .55)); g.lineTo(x - s * w, y + s * (t + .55)); g.fill(); } g.fillStyle = '#ffd92e'; star(g, x, y - s * .72, s * .16); };
const hill = (g, W, H) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .885); g.bezierCurveTo(W * .3, H * .85, W * .6, H * .915, W, H * .875); g.lineTo(W, H); g.fill(); const s = Math.min(W, H) * .1; pine(g, s * .75, H * .885, s); pine(g, W - s * .75, H * .88, s); };
const flakes = spread(84, (g, x, y, j) => { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x + (j * 29 % 40), y, 3 + j * 5 % 7, 0, 7); g.fill(); });
const tile = (c, k) => (g, W, H) => { g.save(); g.scale(k, k); g.fillStyle = g.createPattern(c, 'repeat'); g.fillRect(0, 0, W / k, H / k); g.restore(); };
const snowflake = (g, x, y, r) => { g.strokeStyle = '#fff'; g.lineWidth = r * .14; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.save(); g.translate(x, y); g.rotate(i * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r); g.moveTo(-r * .3, -r * .9); g.lineTo(0, -r * .6); g.lineTo(r * .3, -r * .9); g.stroke(); g.restore(); } };
const PAPERS = [
  ['nordic', '노르딕 니트', tile(nordic, .78)],
  ['cream', '크림 니트', tile(creamk, .7)],
  ['wine', '와인 니트', tile(winek, .7)],
  ['navy', '네이비 눈꽃', over(fill('#182a52'), spread(150, (g, x, y, j) => { snowflake(g, x, y, j % 2 ? 30 : 44); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 75, y, 5, 0, 7); g.fill(); }))],
  ['candy', '캔디 줄무늬', over(fill('#fffaf2'), (g, W, H) => { g.strokeStyle = '#b8182f'; g.lineWidth = 36; for (let x = -H; x < W; x += 102) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + H, 0); g.stroke(); } })],
  ['dot', '크림 도트', over(fill('#faf1dd'), spread(60, (g, x, y) => { g.fillStyle = '#2a1a1c'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }))],
  ['trees', '트리 숲', over(fill('#dcebdc'), spread(150, (g, x, y) => pine(g, x, y, 58)))],
  ['town', '눈 오는 밤', over((g, W, H) => { const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#13204f'); l.addColorStop(1, '#5d82c0'); g.fillStyle = l; g.fillRect(0, 0, W, H); }, flakes, hill)],
].map(([id, name, draw]) => ({ id, name, draw }));
const FILTERS = [
  { id: 'mono', name: '흑백', sat: 0, con: 1.05, bri: .03, k: [1, 1, 1], lift: .02, soft: .08 },
  { id: 'noir', name: '진한 흑백', sat: 0, con: 1.38, bri: -.01, k: [1, 1, 1], lift: 0, soft: 0 },
  { id: 'none', name: '원본', sat: 1, con: 1, bri: 0, k: [1, 1, 1], lift: 0, soft: 0 },
  { id: 'glow', name: '뽀샤시', sat: .95, con: .94, bri: .06, k: [1.02, 1, 1.01], lift: .02, soft: .3 },
  { id: 'peach', name: '복숭아', sat: 1.08, con: .96, bri: .04, k: [1.07, 1, .98], lift: .02, soft: .15 },
  { id: 'cool', name: '맑은 쿨톤', sat: .95, con: 1.04, bri: .04, k: [.96, 1, 1.07], lift: .01, soft: .08 },
  { id: 'film', name: '옛날 필름', sat: .78, con: .88, bri: .01, k: [1.06, 1, .88], lift: .06, soft: .05 },
  { id: 'vivid', name: '쨍하게', sat: 1.35, con: 1.12, bri: .01, k: [1, 1, 1], lift: 0, soft: 0 },
];
const bow = c => `<path d="M50 50C30 22 10 24 8 32v36c2 8 22 10 42-18zM50 50c20-28 40-26 42-18v36c-2 8-22 10-42-18z" fill="${c}"/><rect x="41" y="38" width="18" height="24" rx="8" fill="${c}" stroke="#fff" stroke-width="3"/>`;
const DIGIT = ['M8 2C14 2 15 8 15 16S14 30 8 30 1 24 1 16 2 2 8 2z', 'M3 8L9 2V30', 'M1 9C1-1 15-1 15 9 15 17 1 22 1 30H15', 'M1 5C6-1 15 2 14 9 14 14 9 15 6 15 11 15 16 18 15 24 14 32 4 32 1 26', 'M11 30V2L1 21H15', 'M14 2H3L2 14C8 10 15 14 15 21 15 31 5 32 1 27', 'M13 3C4 4 1 14 1 21 1 33 15 33 15 21 15 12 4 11 1 20', 'M1 2H15L6 30', 'M8 15C1 14 1 2 8 2S15 14 8 15C0 16 0 30 8 30S16 16 8 15z', 'M14 11C12 20 1 19 1 10 1-1 15-1 15 10 15 20 12 29 4 30'];
const yearArt = [['#fff', 15], ['#c8102e', 10], ['#ffd84a', 5]].map(([c, w]) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${[...String(SEASON.y)].map((n, i) => `<path transform="translate(${9 + i * 22} 34)" d="${DIGIT[n]}"/>`).join('')}</g>`).join('');
const STK = {
  year: [SEASON.y + ' 숫자', yearArt],
  popper: ['폭죽', '<path d="M12 90L30 42 60 72z" fill="#c8102e"/><path d="M22 63l17 18M27 50l25 25" stroke="#ffd84a" stroke-width="6"/><ellipse cx="45" cy="57" rx="8" ry="21" transform="rotate(-45 45 57)" fill="#8f0a20"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M48 48C46 34 56 30 50 14" stroke="#3f8cff"/><path d="M56 56c12-2 16-12 32-6" stroke="#35b56a"/><path d="M54 46c8-6 6-14 18-20" stroke="#ffb400"/></g><path d="M78 12l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffd21f"/><g><circle cx="34" cy="24" r="5" fill="#ff7fa5"/><circle cx="66" cy="12" r="4" fill="#e8203f"/><circle cx="86" cy="66" r="5" fill="#9a5be0"/><circle cx="70" cy="66" r="4" fill="#ffb400"/><circle cx="88" cy="38" r="4" fill="#3f8cff"/></g>'],
  pouch: ['복주머니', '<path d="M30 34C8 46 4 90 24 92h52c20-2 16-46-6-58z" fill="#d3122f"/><path d="M28 34l-8-18c8 2 10-4 16-4s8 4 14 4 8-4 14-4 8 6 16 4l-8 18z" fill="#ee3a52"/><path d="M27 35h46" stroke="#ffd21f" stroke-width="7" stroke-linecap="round"/><path d="M68 38c6 6 2 12 6 18M74 38c8 4 6 10 12 14" stroke="#ffd21f" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="48" cy="66" r="21" fill="#ffd21f"/><path d="M40 53v11h16V53M40 58.500h16M48 64v6M35 70h26M40 75.500h16V83" fill="none" stroke="#a80d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
  sunrise: ['해돋이', '<g stroke="#ff9d2e" stroke-width="6" stroke-linecap="round"><path d="M50 8v12M20 20l8 10M80 20l-8 10M4 46l12 4M96 46l-12 4"/></g><path d="M20 66a30 30 0 0160 0z" fill="#ff5a36"/><path d="M29 66a21 21 0 0142 0z" fill="#ffb02e"/><path d="M4 66h92c-2 16-10 24-20 26H24C14 90 6 82 4 66z" fill="#2f6fb5"/><path d="M36 74h28M26 82h20M56 84h16" stroke="#ffd98a" stroke-width="4" stroke-linecap="round"/>'],
  heart: ['하트', '<path d="M50 86C4 54 12 16 36 18c8 1 12 7 14 12 2-5 6-11 14-12 24-2 32 36-14 68z" fill="#ee2f50"/><path d="M27 34c2-5 6-7 10-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  star: ['별', '<path d="M50 10l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4z" fill="#ffd21f" stroke="#ffd21f" stroke-width="6" stroke-linejoin="round"/>'],
  bow: ['리본', bow('#ff7fa5')],
  bow2: ['빨간 리본', bow('#d3122f')],
  cat: ['고양이 귀', '<path d="M6 74L16 22l30 26zM94 74L84 22 54 48z" fill="#2b2024" stroke="#2b2024" stroke-width="5" stroke-linejoin="round"/><path d="M15 60l5-24 14 14zM85 60l-5-24-14 14z" fill="#ff9db4"/>'],
  bunny: ['토끼 귀', '<path d="M34 92C14 60 16 12 28 10s22 40 18 82zM66 92c20-32 18-80 6-82S50 50 54 92z" fill="#fffafa" stroke="#e4c9ce" stroke-width="2"/><path d="M36 80c-11-24-11-50-7-56s12 28 11 56zM64 80c11-24 11-50 7-56S59 52 60 80z" fill="#ffb3c4"/>'],
  santa: ['산타 모자', '<path d="M14 72C18 34 42 14 62 20c16 4 24 20 26 36l-10 2c-4-8-8-12-12-12 6 8 8 18 8 26z" fill="#d3122f"/><rect x="6" y="66" width="76" height="20" rx="10" fill="#fff" stroke="#ecd5d8" stroke-width="2"/><circle cx="85" cy="62" r="10" fill="#fff" stroke="#ecd5d8" stroke-width="2"/>'],
  crown: ['왕관', '<path d="M12 78L8 32l22 18 20-32 20 32 22-18-4 46z" fill="#ffc917" stroke="#ffc917" stroke-width="5" stroke-linejoin="round"/><g fill="#e8203f"><circle cx="50" cy="62" r="7"/><circle cx="26" cy="65" r="5"/><circle cx="74" cy="65" r="5"/></g>'],
  shades: ['선글라스', '<path d="M4 40h92v8H4z" fill="#1c1416"/><path d="M8 40h36v12c0 12-8 18-18 18S8 64 8 52zM56 40h36v12c0 12-8 18-18 18s-18-6-18-18z" fill="#1c1416"/><path d="M16 48l8-4M64 48l8-4" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'],
  hglass: ['하트 안경', '<path d="M42 40h16" stroke="#e8203f" stroke-width="6"/><path d="M26 74C-4 52 6 28 18 32c4 1 6 4 8 8 2-4 4-7 8-8 12-4 22 20-8 42zM74 74C44 52 54 28 66 32c4 1 6 4 8 8 2-4 4-7 8-8 12-4 22 20-8 42z" fill="#ff5f7f" fill-opacity=".85" stroke="#e8203f" stroke-width="5"/>'],
  blush: ['볼터치', '<g fill="#ff7d95" fill-opacity=".6"><ellipse cx="20" cy="50" rx="16" ry="11"/><ellipse cx="80" cy="50" rx="16" ry="11"/></g><path d="M14 54l4-8M22 54l4-8M74 54l4-8M82 54l4-8" stroke="#e8435f" stroke-width="2.5" stroke-linecap="round"/>'],
  cherry: ['체리', '<path d="M32 62C36 40 48 24 66 14M70 66C70 44 68 26 66 14" stroke="#3d7a35" stroke-width="5" fill="none"/><path d="M66 14c10-8 22-4 26 4-10 6-20 4-26-4z" fill="#4fa044"/><circle cx="30" cy="72" r="18" fill="#d3122f"/><circle cx="70" cy="76" r="18" fill="#e8203f"/><path d="M22 66c2-4 5-5 8-5M62 70c2-4 5-5 8-5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  flower: ['꽃', '<g fill="#fff" stroke="#f3c6cf" stroke-width="2"><circle cx="50" cy="24" r="17"/><circle cx="75" cy="42" r="17"/><circle cx="65" cy="71" r="17"/><circle cx="35" cy="71" r="17"/><circle cx="25" cy="42" r="17"/></g><circle cx="50" cy="51" r="14" fill="#ffd21f"/>'],
  shine: ['반짝', '<path d="M40 14c4 24 10 30 32 34-22 4-28 10-32 36-4-26-10-32-32-36 22-4 28-10 32-34zM78 10c2 10 4 12 14 14-10 2-12 5-14 15-2-10-4-13-14-15 10-2 12-4 14-14z" fill="#fff36b" stroke="#fff" stroke-width="2"/>'],
  smile: ['스마일', '<circle cx="50" cy="50" r="40" fill="#ffdc2e"/><ellipse cx="37" cy="42" rx="5" ry="8" fill="#2b0a11"/><ellipse cx="63" cy="42" rx="5" ry="8" fill="#2b0a11"/><path d="M28 58c8 20 36 20 44 0" stroke="#2b0a11" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  tree: ['트리', '<path d="M44 80h12v14H44z" fill="#7a4a2a"/><path d="M50 14l20 26H60l18 22H66l18 22H16l18-22H22l18-22H30z" fill="#1f7a4d"/><path d="M50 4l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffd21f"/><g fill="#ee2f50"><circle cx="44" cy="40" r="4"/><circle cx="60" cy="56" r="4"/><circle cx="36" cy="72" r="4"/></g><g fill="#ffe14a"><circle cx="40" cy="57" r="4"/><circle cx="58" cy="75" r="4"/></g>'],
  deer: ['루돌프 뿔', '<g fill="none" stroke="#8a5530" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M34 88C30 60 22 50 14 20M25 54L6 46M20 38l14-14M66 88c4-28 12-38 20-68M75 54l19-8M80 38L66 24"/></g>'],
  nose: ['루돌프 코', '<circle cx="50" cy="50" r="30" fill="#e8203f"/><ellipse cx="40" cy="38" rx="9" ry="6" fill="#fff" fill-opacity=".8"/>'],
  beard: ['산타 수염', '<path d="M50 34c8-14 28-12 38 2 8 34-14 58-38 58S4 70 12 36c10-14 30-16 38-2z" fill="#fff" stroke="#ead6da" stroke-width="2"/><path d="M50 40c-10-12-26-8-32 4 10 8 24 8 32-4zM50 40c10-12 26-8 32 4-10 8-24 8-32-4z" fill="#fff" stroke="#dcc3c8" stroke-width="3"/><path d="M42 54c4 6 12 6 16 0z" fill="#d8405a"/>'],
  cane: ['지팡이', '<path d="M38 90V34c0-24 34-24 34 0v6" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M38 90V34c0-24 34-24 34 0v6" fill="none" stroke="#d3122f" stroke-width="15" stroke-dasharray="9 10"/>'],
  snowman: ['눈사람', '<circle cx="50" cy="68" r="26" fill="#fff" stroke="#c9dcec" stroke-width="2"/><circle cx="50" cy="34" r="19" fill="#fff" stroke="#c9dcec" stroke-width="2"/><path d="M32 46h36v8H32zM60 50h9v20h-9z" fill="#d3122f"/><g fill="#2b0a11"><circle cx="43" cy="31" r="2.5"/><circle cx="57" cy="31" r="2.5"/><circle cx="50" cy="66" r="3"/><circle cx="50" cy="78" r="3"/><path d="M34 16h32v5H34zM40 2h20v16H40z"/></g><path d="M50 35l14 4-14 3z" fill="#ff8a2b"/>'],
  gift: ['선물', '<path d="M16 44h68v44H16z" fill="#1f7a4d"/><path d="M10 30h80v16H10z" fill="#2a9560"/><path d="M43 30h14v58H43z" fill="#ffd21f"/><path d="M50 30C30 30 24 12 34 10c8-1 14 10 16 20 2-10 8-21 16-20 10 2 4 20-16 20z" fill="none" stroke="#ffd21f" stroke-width="7"/>'],
  bubble: ['말풍선', '<path d="M50 14c26 0 42 14 42 32S76 78 50 78c-4 0-8 0-12-1L20 90l4-19C13 65 8 56 8 46c0-18 16-32 42-32z" fill="#fff" stroke="#2b0a11" stroke-width="4" stroke-linejoin="round"/><path d="M50 64C30 50 36 32 45 36c3 1 4 3 5 5 1-2 2-4 5-5 9-4 15 14-5 28z" fill="#ee2f50"/>'],
};
const XM = ['santa', 'deer', 'nose', 'beard', 'tree', 'snowman', 'cane', 'gift'], NY = ['year', 'popper', 'pouch', 'sunrise'], ETC = Object.keys(STK).filter(k => !XM.includes(k) && !NY.includes(k));
const ORDER = { xmas: [...XM, ...ETC, ...NY], newyear: [...NY, 'snowman', ...ETC, ...XM.filter(k => k !== 'snowman')], daily: [...ETC, ...XM, ...NY] }[SEASON.id];
const stkImg = {};
for (const k in STK) { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 100 100">${STK[k][1]}</svg>`); stkImg[k] = i; }

/* ───────── 포즈 (예시 그림이자 체험용 사진) ───────── */
const POSES = [
  ['쉿, 비밀이야', '손가락을 입술 앞에 살짝 대기', '#e9d3c4', { eye: 'open', mouth: '', tilt: .06, hands: [[10, 125, 'one']] }],
  ['눈 옆에 브이', '브이를 눈가에 붙이고 윙크', '#c9d9e8', { eye: 'wink', mouth: 'big', tilt: -.08, hands: [[175, 40, 'v']] }],
  ['거기 멈춰', '손바닥을 카메라 쪽으로 쭉', '#e8dcb8', { eye: 'smile', mouth: 'big', tilt: .1, hands: [[-215, 60, 'up', 1.5]] }],
  ['꽃받침', '두 손을 턱 밑에 모으고 방긋', '#d3e2d0', { eye: 'smile', mouth: '', tilt: 0, hands: [[-105, 165, 'up'], [105, 165, 'up']] }],
  ['선물 받은 얼굴', '두 손을 볼에 대고 깜짝', '#e6cdd6', { eye: 'open', mouth: 'o', tilt: 0, hands: [[-150, 75, 'up'], [150, 75, 'up']] }],
  ['너한테 줄게', '카메라를 향해 손하트', '#d8d0ea', { eye: 'wink', mouth: '', tilt: .1, hands: [[-190, 90, 'heart']] }],
  [SEASON.cheer, '두 손을 번쩍 들고 만세', '#e8cfb6', { eye: 'smile', mouth: 'big', tilt: 0, hands: [[-255, -60, 'up'], [255, -60, 'up']] }],
  ['마지막 컷', '두 손으로 큰 하트, 활짝 웃기', '#cfdfe6', { eye: 'smile', mouth: 'big', tilt: 0, hands: [[-60, 235, 'v'], [60, 235, 'v']], love: 1 }],
];
function person(g, x, y, o) {
  g.save(); g.translate(x, y); g.rotate(o.tilt || 0);
  const el = (cx, cy, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, 7); g.fill(); };
  if (o.long) { g.fillStyle = o.hair; rr(g, -170, -90, 340, 400, 130); g.fill(); }
  g.fillStyle = o.top; rr(g, -210, 190, 420, 600, 130); g.fill(); g.fillStyle = 'rgba(60,0,20,.13)'; rr(g, 40, 200, 170, 600, 110); g.fill();
  g.fillStyle = '#eebb9c'; g.fillRect(-42, 110, 84, 100); el(0, 200, 62, 36, '#eebb9c');
  el(0, 0, 145, 158, '#ffd9bf');
  g.fillStyle = o.hair; g.beginPath(); g.moveTo(-160, 40); g.bezierCurveTo(-200, -240, 200, -240, 160, 40); g.bezierCurveTo(130, -40, o.long ? 40 : 90, -80, o.long ? 0 : -20, -84); g.bezierCurveTo(o.long ? -40 : -90, -80, -130, -40, -160, 40); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(-10, -10, 142, 3.9, 4.6); g.stroke();
  el(-84, 52, 28, 18, 'rgba(255,110,130,.45)'); el(84, 52, 28, 18, 'rgba(255,110,130,.45)');
  g.strokeStyle = '#3b1a1c'; g.fillStyle = '#3b1a1c'; g.lineWidth = 9;
  [-54, 54].forEach((ex, i) => { g.beginPath(); if (o.eye === 'smile' || (o.eye === 'wink' && i)) { g.arc(ex, 16, 20, 3.4, 6.0); g.stroke(); } else { g.ellipse(ex, 8, 13, 18, 0, 0, 7); g.fill(); el(ex + 5, 1, 5, 6, '#fff'); g.fillStyle = '#3b1a1c'; } });
  g.beginPath(); if (o.mouth === 'o') { g.fillStyle = '#a8263c'; g.ellipse(0, 78, 17, 23, 0, 0, 7); g.fill(); } else if (o.mouth === 'big') { g.fillStyle = '#a8263c'; g.arc(0, 62, 40, 0, 3.1416); g.fill(); el(0, 90, 20, 10, '#ff8a98'); } else { g.arc(0, 52, 28, .45, 2.7); g.stroke(); }
  if (o.hat === 'knit') { // 방울 달린 털모자
    el(0, -262, 46, 46, '#fff'); g.fillStyle = '#c21a33'; g.beginPath(); g.moveTo(-158, -80); g.bezierCurveTo(-165, -300, 165, -300, 158, -80); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 11; g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(-138 + i * 23, i % 2 ? -178 : -150); g.stroke();
    g.fillStyle = '#fff'; rr(g, -174, -124, 348, 66, 30); g.fill(); g.strokeStyle = 'rgba(120,60,60,.28)'; g.lineWidth = 6; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(i * 25, -112); g.lineTo(i * 25, -70); g.stroke(); }
    rr(g, -150, 188, 300, 58, 29); g.fillStyle = '#fff'; g.fill();
  }
  if (o.hat === 'santa') { // 산타 모자와 털 깃
    g.fillStyle = '#c21a33'; g.beginPath(); g.moveTo(-150, -88); g.bezierCurveTo(-130, -260, 40, -320, 130, -240); g.bezierCurveTo(200, -190, 210, -120, 206, -60); g.bezierCurveTo(180, -120, 160, -130, 146, -88); g.fill();
    g.fillStyle = '#fff'; rr(g, -176, -122, 344, 62, 31); g.fill(); el(206, -44, 36, 36, '#fff'); rr(g, -150, 188, 300, 58, 29); g.fillStyle = '#fff'; g.fill();
  }
  g.restore();
  for (const h of o.hands || []) { // [x, y, 포즈, 크기]
    g.save(); g.translate(x + h[0], y + h[1]); if (h[3]) g.scale(h[3], h[3]); g.strokeStyle = o.top; g.lineWidth = 88; g.beginPath(); g.moveTo(h[0] > 0 ? 40 : -40, 420); g.lineTo(0, 80); g.stroke();
    g.shadowColor = 'rgba(70,20,15,.75)'; g.shadowBlur = g.canvas.width / 70; g.strokeStyle = '#ffd9bf'; g.lineWidth = 32;
    if (h[2] === 'v') { g.beginPath(); g.moveTo(-14, 0); g.lineTo(-36, -86); g.moveTo(14, 0); g.lineTo(38, -84); g.stroke(); }
    if (h[2] === 'up') { for (const f of [-36, -12, 12, 36]) { g.lineWidth = 25; g.beginPath(); g.moveTo(f * .8, 0); g.lineTo(f * 1.15, -66 + Math.abs(f) / 3); g.stroke(); } }
    el(0, 14, 50, 48, '#ffd9bf');
    if (h[2] === 'one') { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -82); g.stroke(); }
    g.strokeStyle = '#fff'; g.lineWidth = 34; g.beginPath(); g.moveTo(-34, 74); g.lineTo(34, 74); g.stroke();
    if (h[2] === 'heart') { g.fillStyle = '#ee2f50'; heart(g, 0, -62, 34); }
    g.restore();
  }
}
function poseShot(n, wob = 0, S = 1100) {
  const c = mk(S, S * .75), g = c.getContext('2d'), [, , bg, o] = POSES[n % 8]; g.scale(S / 1100, S / 1100);
  g.fillStyle = bg; g.fillRect(0, 0, 1100, 825); g.fillStyle = 'rgba(255,255,255,.28)'; for (let x = 0; x < 1100; x += 110) g.fillRect(x, 0, 42, 825);
  person(g, 550, 425 + Math.sin(wob) * 12, { ...o, tilt: o.tilt + Math.sin(wob) * .06, hair: '#3a211d', long: 1, top: '#c21a33', hat: SEASON.id === 'xmas' ? 'santa' : 'knit' });
  if (o.love) { g.fillStyle = '#fff'; heart(g, 550, 610, 54); g.fillStyle = '#e8203f'; heart(g, 550, 610, 42); }
  return c;
}
const poseFull = n => ({ src: poseShot(n), clip: Array.from({ length: 12 }, (_, i) => poseShot(n, i / 11 * 3 - 1.5, 400)) });
const poseBW = Array.from({ length: 8 }, (_, i) => null);
const poseImg = (i, s) => { const p = poseBW[i] || (poseBW[i] = tone(cropTo(poseShot(i, 0, 600), 440, 440), FILTERS[0], 0)); const c = mk(s, s); c.getContext('2d').drawImage(p, 0, 0, s, s); return c; };

/* ───────── 상태 ───────── */
const cfg = { gap: 7, sound: true, front: true, mono: true, guide: true };
try { Object.assign(cfg, JSON.parse(localStorage.getItem('fourcut-cfg2') || '{}')); if (cfg.v !== 2) { cfg.gap = 7; cfg.v = 2; } } catch (_) {} // v2: 기본 간격 7초
const keep = () => { try { localStorage.setItem('fourcut-cfg2', JSON.stringify(cfg)); } catch (_) {} };
const N = 8, CUT = 4, CELL = { x: 36, y: 40, w: 528, h: 384, g: 14 }, SW = 600, SH = 1800;
const SIZES = { story: ['스토리 9:16', 1080, 1920], feed: ['피드 4:5', 1080, 1350], print: ['인화 4×6', 1200, 1800] };
// shots: 찍는 중에는 찍은 사진 전부, 고른 뒤에는 스트립에 들어갈 4장. pool: 고르기 전 전체
let shots = [], pool = [], picks = [], hist = [], selI = -1, where = 'enter';
const fresh = () => ({ paper: 'nordic', size: 'story', strip: 'one', cap: SEASON.cap, memo: today(), filter: cfg.mono ? 'mono' : 'none', bright: 0, rot: 0, stk: [], crop: Array.from({ length: CUT }, () => ({ x: 0, y: 0, z: 1 })) });
let E = fresh();

/* ───────── 그리기 ───────── */
function tone(c, f, bright) {
  if (f.id === 'none' && !bright) return c;
  const g = c.getContext('2d'), W = c.width, H = c.height;
  if (f.soft) { // 작게 줄였다 키운 그림을 겹쳐 부드러운 빛 번짐을 만든다
    const s = mk(Math.max(1, W / 14), Math.max(1, H / 14)); const sg = s.getContext('2d'); sg.imageSmoothingQuality = 'high'; sg.drawImage(c, 0, 0, s.width, s.height);
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = f.soft; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, W, H); g.restore();
  }
  const d = g.getImageData(0, 0, W, H), p = d.data, b = f.bri + bright / 100;
  const lut = f.k.map(k => Uint8ClampedArray.from({ length: 256 }, (_, v) => (((v / 255 - .5) * f.con + .5 + b) * k * (1 - f.lift) + f.lift) * 255));
  const [R, G, B] = lut, s = f.sat, cl = v => v < 0 ? 0 : v > 255 ? 255 : v | 0;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], q = p[i + 1], t = p[i + 2], m = .3 * r + .59 * q + .11 * t;
    p[i] = R[cl(m + (r - m) * s)]; p[i + 1] = G[cl(m + (q - m) * s)]; p[i + 2] = B[cl(m + (t - m) * s)];
  }
  g.putImageData(d, 0, 0); return c;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
function turned(s, r) { if (!r) return s.src; if (s.r === r) return s.rs; const o = s.src, c = r % 2 ? mk(o.height, o.width) : mk(o.width, o.height), g = c.getContext('2d'); g.translate(c.width / 2, c.height / 2); g.rotate(r * Math.PI / 2); g.drawImage(o, -o.width / 2, -o.height / 2); s.r = r; s.rs = c; return c; }
function cropTo(src, w, h, k = { x: 0, y: 0, z: 1 }) { const c = mk(w, h), g = c.getContext('2d'), s = Math.max(w / src.width, h / src.height) * k.z, a = src.width * s, b = src.height * s; g.imageSmoothingQuality = 'high'; g.drawImage(src, -(a - w) * (.5 + k.x / 2), -(b - h) * (.5 + k.y / 2), a, b); return c; }
let cache = [];
const filt = e => FILTERS.find(f => f.id === e.filter);
function pic(e, i) { const k = e.crop[i], key = [e.filter, e.bright, e.rot, k.x, k.y, k.z].join(), o = cache[i]; if (o && o.key === key && o.s === shots[i]) return o.c; const c = tone(cropTo(turned(shots[i], e.rot), CELL.w, CELL.h, k), filt(e), e.bright); cache[i] = { key, s: shots[i], c }; return c; }
const cy = i => CELL.y + i * (CELL.h + CELL.g);
function words(g, t, x, y, size, max) { const ko = KO.test(t), f = s => ko ? `${s * 1.05}px "Nanum Pen Script",cursive` : `${s}px "Great Vibes",cursive`; g.font = f(size); const w = g.measureText(t).width; if (w > max) g.font = f(size * max / w); g.fillText(t, x, y); }
function strip(e) {
  const c = mk(SW, SH), g = c.getContext('2d'); g.fillStyle = '#fffdf8'; g.fillRect(0, 0, SW, SH);
  for (let i = 0; i < 4; i++) g.drawImage(pic(e, i), CELL.x, cy(i));
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8d1428';
  words(g, e.cap, 300, e.memo ? 1690 : 1708, 74, 520); if (e.memo) { g.fillStyle = '#4a2a2c'; g.font = '54px "Nanum Pen Script",cursive'; const w = g.measureText(e.memo).width; if (w > 520) g.font = `${54 * 520 / w}px "Nanum Pen Script",cursive`; g.fillText(e.memo, 300, 1758); }
  return c;
}
function places(e) { const [, W, H] = SIZES[e.size], both = e.strip === 'two'; let h = H * (e.size === 'story' ? .82 : .89); if (both) h = Math.min(h, (W - 130) / 2 * 3); const w = h / 3;
  return both ? [{ x: W / 2 - w / 2 - 17, y: H / 2, r: 0, s: w / SW }, { x: W / 2 + w / 2 + 17, y: H / 2, r: 0, s: w / SW }] : [{ x: W / 2, y: H / 2, r: 0, s: w / SW }]; }
function drawBase(g, e) { const [, W, H] = SIZES[e.size], one = strip(e); PAPERS.find(p => p.id === e.paper).draw(g, W, H); for (const p of places(e)) { g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(p.s, p.s); g.shadowColor = 'rgba(30,5,10,.5)'; g.shadowBlur = 34; g.shadowOffsetY = 14; g.drawImage(one, -SW / 2, -SH / 2); g.restore(); } }
function drawTop(g, e) { for (const s of e.stk) { g.save(); g.translate(s.x, s.y); g.rotate(s.a); g.drawImage(stkImg[s.k], -s.s / 2, -s.s / 2, s.s, s.s); g.restore(); } }
function compose(e) { const c = mk(SIZES[e.size][1], SIZES[e.size][2]), g = c.getContext('2d'); drawBase(g, e); drawTop(g, e); return c; }
// 인터넷이 느려도 글꼴을 2.5초 넘게 기다리지 않는다
const fonts = async () => { try { await Promise.race([new Promise(r => setTimeout(r, 2500)), Promise.all([document.fonts.load('40px "Great Vibes"', (E.cap || '') + SEASON.cap), document.fonts.load('40px "Nanum Pen Script"', (E.cap || '') + (E.memo || '') + today())])]); } catch (_) {} };

/* ───────── 화면 ───────── */
const SCR = ['enter', 'shoot', 'pick', 'print', 'paper'];
function show(id) { where = id; SCR.forEach((s, i) => { $(s).hidden = s !== id; const li = $('steps').children[i]; s === id ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); }); if (id !== 'shoot') stopCam(); $('back').hidden = id === 'enter'; if ($('ask').open) $('ask').close(); scrollTo(0, 0); syncNav(); }

/* ───────── 이전 단계로 ─────────
   화면이 한 단계 나아갈 때마다 방문 기록도 하나씩 쌓아서, 휴대폰의 뒤로 가기가 '이전' 버튼과 똑같이 움직인다. */
let fromCam = true, depth = 0, skip = false;
function back() {
  const redoPhotos = () => ask(fromCam ? openCam : entrance);
  if (where === 'shoot') return shots.length ? ask(entrance) : entrance();
  if (where === 'pick') return redoPhotos();
  if (pool.length <= CUT) return redoPhotos();
  edited = where === 'paper'; showPick();
}
function syncNav() {
  if (inClaude || skip) return; const want = SCR.indexOf(where);
  try { while (depth < want) history.pushState({ d: ++depth }, ''); if (depth > want) { skip = true; history.go(want - depth); depth = want; setTimeout(() => { if (skip) { skip = false; syncNav(); } }, 600); } } catch (_) {}
}
addEventListener('popstate', e => {
  depth = e.state?.d || 0; if (skip) { skip = false; return syncNav(); }
  if (where === 'enter' || depth >= SCR.indexOf(where)) return syncNav();
  const open = document.querySelector('dialog[open]'); if (open) { open.close(); return syncNav(); }
  back();
});
$('back').onclick = () => back();
let tT; function toast(t) { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(tT); tT = setTimeout(() => $('toast').hidden = true, 3000); }
function seg(box, items, get, set) { const bs = items.map(([v, n]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { set(v); d(); }; box.append(b); return [v, b]; }); const d = () => bs.forEach(([v, b]) => b.setAttribute('aria-pressed', v === get())); return d; }
document.querySelectorAll('[data-x]').forEach(b => b.onclick = () => b.closest('dialog').close());
function entrance() { shots = []; pool = []; picks = []; cache = []; E = fresh(); hist = []; $('door').classList.remove('open'); show('enter'); drawAlbum(); }

/* 입구 */
$('cap').placeholder = '예: ' + SEASON.hint;
$('bulbs').innerHTML = '<i></i>'.repeat(10);
{ const c = mk(300, 800), g = c.getContext('2d'); g.fillStyle = '#fffdf8'; g.fillRect(0, 0, 300, 800); [0, 1, 4, 5].forEach((p, i) => g.drawImage(poseImg(p, 270), 0, 30, 270, 210, 15, 15 + i * 192, 270, 182)); $('samp').prepend(c); }
const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (_) {} };
$('door').onclick = () => { if ($('door').classList.contains('open')) return; audio(); $('door').classList.add('open'); noise(.7, .12); setTimeout(() => openCam(), matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1050); };

/* ───────── 소리 ───────── */
let ac = null;
const note = (f, t, d, v = .12, type = 'sine') => { if (!cfg.sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), T = ac.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.001, T + d); o.connect(g).connect(ac.destination); o.start(T); o.stop(T + d); };
const noise = (d, v, at = 0) => { if (!cfg.sound || !ac) return; const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), p = b.getChannelData(0); for (let i = 0; i < n; i++) p[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = v; s.connect(g).connect(ac.destination); s.start(ac.currentTime + at); };
// 인화할 때 나오는 짧은 종소리 멜로디. [음 높이(Hz), 박자]. 두 곡 모두 저작권이 만료된 옛 노래
const TUNES = {
  xmas: [.24, [[659, 1], [659, 1], [659, 2], [659, 1], [659, 1], [659, 2], [659, 1], [784, 1], [523, 1.5], [587, .5], [659, 4]]], // 징글벨
  newyear: [.28, [[523, 1], [698, 1.5], [698, .5], [698, 1], [880, 1], [784, 1.5], [698, .5], [784, 1], [880, 1], [698, 1.5], [698, .5], [880, 1], [1047, 1], [1175, 3]]], // 올드 랭 사인 첫 소절
  daily: [.34, [[523, 1], [659, 1], [784, 1], [1047, 3]]], // 딩동댕
};
const melody = () => { const [beat, notes] = TUNES[SEASON.id]; let t = 0; for (const [f, d] of notes) { const len = Math.max(.7, d * beat * 1.2); note(f * 2, t, len, .05); note(f, t, len * .8, .06, 'triangle'); t += d * beat; } };
const sndD = () => $('snd').textContent = cfg.sound ? '소리 켬' : '소리 끔'; sndD(); $('snd').onclick = () => { cfg.sound = !cfg.sound; keep(); sndD(); };

/* ───────── 촬영 ───────── */
let stream = null, run = 0, req = 0, ring = [], ringT = 0, busy = false, redo = false;
function stopCam() { run++; req++; busy = false; clearInterval(ringT); ring = []; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; $('cam').srcObject = null; $('mon').classList.remove('live'); }
function ui() {
  const i = Math.min(shots.length, N - 1), nx = i + 1 < N;
  $('ptitle').children[0].textContent = POSES[i][0]; $('ptitle').children[1].textContent = POSES[i][1]; $('no').textContent = `${i + 1} / ${N}`;
  const G = $('guide'); G.hidden = !cfg.guide; $('set').classList.toggle('nog', !cfg.guide); G.replaceChildren(poseImg(i, 360)); const a = document.createElement('div'); a.innerHTML = `<small>지금 따라하기</small><b>${POSES[i][1]}</b>`; G.append(a);
  if (nx) { const b = document.createElement('div'); b.className = 'nx'; b.innerHTML = `<div><small>다음</small><span>${POSES[i + 1][0]}</span></div>`; b.append(poseImg(i + 1, 100)); G.append(b); }
  $('roll').replaceChildren(...Array.from({ length: N }, (_, k) => { const s = document.createElement('span'); if (shots[k]) { const t = cropTo(shots[k].src, 100, 100); s.style.backgroundImage = `url(${(cfg.mono ? tone(t, FILTERS[0], 0) : t).toDataURL('image/jpeg', .7)})`; } else s.textContent = k + 1; if (k === shots.length) s.className = 'now'; return s; }));
  $('gap').textContent = `간격 ${cfg.gap}초`; $('col').textContent = cfg.mono ? '흑백으로 찍는 중' : '컬러로 찍는 중'; $('hideG').textContent = cfg.guide ? '포즈 예시 숨기기' : '포즈 예시 보기'; $('view').classList.toggle('mono', cfg.mono);
  for (const b of ['all', 'gap', 'demo', 'up1', 'flip']) $(b).hidden = busy; $('again').hidden = !busy; $('redo').hidden = !busy && !shots.length; $('redo').disabled = !shots.length;
}
const veil = (why, hint, go, nat) => { $('go').className = nat ? 'pill' : 'big'; $('native').className = nat ? 'big' : 'pill'; $('go').style.order = nat ? 3 : 0; $('hint').style.order = nat ? 4 : 0; $('enough').style.order = 2; $('enough').hidden = !nat || !shots.length; $('native').textContent = shots.length ? `다음 컷 찍기 (${shots.length}/${N})` : '휴대폰 카메라로 찍기'; $('veil').hidden = false; $('why').textContent = why; $('hint').textContent = hint; $('go').textContent = go; $('native').hidden = !nat; $('cnt').textContent = ''; $('prog').style.width = 0; };
const ready = () => veil('', `포즈 예시를 보면서 ${cfg.gap}초마다 여덟 장을 찍고, 마음에 드는 네 장을 골라요`, '촬영 시작하기');
async function openCam() {
  show('shoot'); stopCam(); const me = req; shots = []; $('fake').hidden = true; $('one').value = ''; ui(); veil('카메라를 켜고 있어요', '', '촬영 시작하기'); $('go').disabled = true;
  // 허용 창이 안 뜨거나 응답이 없는 앱에서도 멈춰 있지 않게 다른 방법을 보여 준다
  setTimeout(() => { if (me === req && where === 'shoot' && !stream) veil('카메라 응답을 기다리고 있어요. 허용 창이 보이면 허용을 눌러 주세요.', '계속 안 켜지면 위 버튼으로 찍을 수 있어요.', '카메라 다시 켜기', true), $('go').disabled = false; }, 4000);
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw { name: 'none' };
    const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: cfg.front ? 'user' : 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
    if (me !== req || where !== 'shoot') return s.getTracks().forEach(t => t.stop());
    stream = s; const v = $('cam'); v.srcObject = s; await v.play(); $('view').classList.toggle('mir', cfg.front); $('mon').classList.add('live');
    s.getVideoTracks()[0].onended = () => { if (stream === s) noCam({ name: 'NotReadableError' }); };
    ringT = setInterval(() => { if (!busy || !v.videoWidth) return; ring.push(grab(400)); if (ring.length > 12) ring.shift(); }, 125);
    $('go').disabled = false; ready();
  } catch (e) { if (me === req && where === 'shoot') noCam(e); }
}
function noCam(e) { stopCam(); shots = []; ui(); $('go').disabled = false; veil(e.name === 'NotFoundError' ? '연결된 카메라를 찾지 못했어요.' : e.name === 'NotReadableError' ? '다른 앱이 카메라를 쓰고 있는지 확인해 주세요.' : '이 앱에서는 화면 속 카메라를 켤 수 없어요. 대신 휴대폰 카메라로 찍어 주세요.', '한 컷 찍을 때마다 다음 포즈가 나와요. 앨범 사진은 아래 사진 올리기로 넣을 수 있어요.', '카메라 다시 켜기', true); }
function grab(max) { const v = $('cam'), s = Math.min(1, max / Math.max(v.videoWidth, v.videoHeight)), c = mk(v.videoWidth * s, v.videoHeight * s), g = c.getContext('2d'); if (cfg.front) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(v, 0, 0, c.width, c.height); return c; }
const wait = ms => new Promise(r => setTimeout(r, ms));
const pauseFor = async () => { const a = performance.now(); await wait(80); return performance.now() - a; }; // 확인 창이 떠 있는 동안 시간을 멈춘다
async function session(demo) {
  const id = ++run; shots = []; ring = []; busy = true; redo = false; $('veil').hidden = true; ui(); $('fake').hidden = !demo;
  while (id === run && shots.length < N) {
    if (redo) { redo = false; shots.pop(); ui(); }
    const n = shots.length, dur = (demo ? 1.1 : cfg.gap) * 1000; let last = -1, t0 = performance.now();
    for (let t = 0; t < dur; t = performance.now() - t0) {
      if (id !== run) return; if (redo) break; if ($('ask').open) { t0 += await pauseFor(); continue; } const left = Math.ceil((dur - t) / 1000 - .01); if (left !== last) { last = left; $('cnt').textContent = left; note(left === 1 ? 990 : 700, 0, .1); }
      $('prog').style.width = t / dur * 100 + '%'; if (demo) $('fake').getContext('2d').drawImage(cropTo(poseShot(n, t / 300, 528), 528, 384), 0, 0);
      await wait(demo ? 60 : 40);
    }
    if (id !== run) return; if (redo) continue; if (!demo && !$('cam').videoWidth) { await wait(200); continue; }
    const f = $('flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); noise(.08, .5); noise(.08, .4, .1);
    shots.push(demo ? poseFull(n) : { src: grab(1920), clip: ring.slice() }); ring = []; ui(); if (shots.length === N) await wait(1200); // 마지막 컷도 다시 찍을 틈
    if (redo || $('ask').open) { while ($('ask').open && id === run) await wait(80); if (redo && id === run) { redo = false; shots.pop(); ui(); } }
  }
  if (id === run) { $('cnt').textContent = ''; $('prog').style.width = 0; if (id === run) openPick(shots); }
}
$('go').onclick = () => { audio(); stream ? session(false) : openCam(); };
$('demo').onclick = () => { audio(); session(true); };
$('again').onclick = () => { run++; busy = false; shots = []; $('fake').hidden = true; ui(); stream ? ready() : openCam(); };
// 방금 찍은 한 장만 지우고 같은 포즈를 다시 찍는다
$('redo').onclick = () => { if (!shots.length) return; if (busy) redo = true; else { shots.pop(); ui(); nextNative(); } };
$('gap').onclick = () => { cfg.gap = { 3: 5, 5: 7, 7: 10, 10: 3 }[cfg.gap] || 7; keep(); ui(); if (stream) ready(); };
$('col').onclick = () => { cfg.mono = !cfg.mono; keep(); ui(); };
$('hideG').onclick = () => { cfg.guide = !cfg.guide; keep(); ui(); };
$('flip').onclick = () => { cfg.front = !cfg.front; keep(); openCam(); };
$('all').onclick = () => { if (!$('poses').children.length) POSES.forEach((p, i) => { const d = document.createElement('div'); d.append(poseImg(i, 300)); d.append(p[1]); $('poses').append(d); }); $('poseD').showModal(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && where === 'shoot' && busy && stream) { $('again').click(); toast('화면을 벗어나서 촬영을 멈췄어요. 다시 시작해 주세요.'); } });

/* 사진 올리기 */
function load(file) {
  return new Promise((ok, no) => { const u = URL.createObjectURL(file), i = new Image(); i.onload = () => { const s = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), c = mk(i.naturalWidth * s, i.naturalHeight * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok({ src: c, clip: [] }); }; i.onerror = () => { URL.revokeObjectURL(u); no(); }; i.src = u; });
}
async function files(list) { const got = []; let bad = 0; for (const f of [...list].slice(0, 20)) try { got.push(await load(f)); } catch (_) { bad++; } if (bad) toast(`${bad}장은 열 수 없는 형식이에요. JPG나 PNG로 골라 주세요.`); return got; }
for (const b of ['up0', 'up1']) $(b).onclick = () => { audio(); $('files').value = ''; $('files').click(); };
$('files').onchange = async e => { const g = await files(e.target.files); if (!g.length) return; if (where === 'shoot') stopCam(); if (g.length < CUT) toast(`${g.length}장으로 네 컷을 채웠어요.`); openPick(g, false); };
// 4장보다 많으면 고르고, 딱 맞거나 모자라면 바로 인화한다
function openPick(all, cam = true) {
  pool = all.slice(); picks = []; fromCam = where === 'shoot' && cam; if (pool.length <= CUT) { shots = Array.from({ length: CUT }, (_, i) => ({ ...pool[i % pool.length] })); return printOut(); } showPick();
}
function showPick() {
  show('pick'); $('grid').replaceChildren(...pool.map((s, i) => {
    const b = document.createElement('button'), c = cropTo(s.src, 396, 288); b.type = 'button'; b.append(cfg.mono ? tone(c, FILTERS[0], 0) : c); b.setAttribute('aria-label', `${i + 1}번째 사진`);
    b.onclick = () => { const k = picks.indexOf(s); if (k >= 0) picks.splice(k, 1); else if (picks.length < CUT) picks.push(s); else return toast('네 장을 모두 골랐어요. 바꾸려면 고른 사진을 다시 눌러 빼 주세요.'); mark(); }; return b;
  })); mark();
}
function mark() { [...$('grid').children].forEach((b, i) => { const k = picks.indexOf(pool[i]); b.setAttribute('aria-pressed', k >= 0); b.querySelector('em')?.remove(); if (k >= 0) { const e = document.createElement('em'); e.textContent = k + 1; b.append(e); } }); $('picked').textContent = `${picks.length} / ${CUT}장 골랐어요. 누른 순서대로 들어가요.`; $('okPick').disabled = picks.length !== CUT; }
let edited = false; // 배경지 화면에서 다시 고르러 왔으면 꾸민 내용을 남긴다
$('okPick').onclick = () => { if (picks.length !== CUT) return; const old = shots; shots = picks.slice(); if (!edited) return printOut(); shots.forEach((s, i) => { if (old[i] !== s) E.crop[i] = { x: 0, y: 0, z: 1 }; }); hist = []; cache = []; openPaper(); };
$('rePick').onclick = () => back();
$('retake').onclick = () => ask(openCam);
$('enough').onclick = () => openPick(shots);
$('native').onclick = () => { audio(); if (!stream) req++; $('one').value = ''; $('one').click(); };
$('one').onchange = async e => { const g = await files(e.target.files); if (!g.length) return; shots.push(...g); if (shots.length >= N) return openPick(shots); ui(); nextNative(); };
function nextNative() { veil(shots.length ? `${shots.length}컷 찍었어요. 다음 포즈: ${POSES[shots.length][0]}` : `첫 포즈: ${POSES[0][0]}`, '', '카메라 다시 켜기', true); $('go').disabled = false; }

/* ───────── 인화 ───────── */
async function printOut() {
  cache = []; hist = []; selI = -1; edited = false; E = fresh(); show('print'); $('tray').replaceChildren(); $('toPaper').hidden = true; await fonts(); if (where !== 'print') return;
  const t = $('tray'); t.replaceChildren(strip(E), strip(E)); t.classList.remove('run'); void t.offsetWidth; t.classList.add('run'); melody();
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; setTimeout(() => $('toPaper').hidden = false, calm ? 0 : 4300);
}
$('toPaper').onclick = () => openPaper();
document.fonts?.addEventListener?.('loadingdone', () => where === 'paper' && paint());
function openPaper() { show('paper'); selI = -1; $('rePick').hidden = pool.length <= CUT; $('filters').textContent = ''; for (const f of FILTERS) chip($('filters'), f.id, f.name, tone(cropTo(shots[0].src, 150, 110), f, 0), () => { snap(); E.filter = f.id; sync(); paint(); }); sync(); fit(); paint(); }

/* ───────── 배경지·꾸미기 ───────── */
const cv = $('cv'), stage = $('stage'); let base = null, dirty = true, raf = 0;
const paint = (b = true) => { dirty = dirty || b; if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (where !== 'paper') return; const [, W, H] = SIZES[E.size]; if (dirty || !base) { base = mk(W, H); drawBase(base.getContext('2d'), E); dirty = false; } if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; fit(); } const g = cv.getContext('2d'); g.drawImage(base, 0, 0); drawTop(g, E); marks(); }); };
const sc = () => stage.clientWidth / SIZES[E.size][1];
function marks() { const s = sc(), k = E.stk[selI], d = $('sel'); d.hidden = !k; if (k) Object.assign(d.style, { width: k.s * s + 'px', height: k.s * s + 'px', left: (k.x - k.s / 2) * s + 'px', top: (k.y - k.s / 2) * s + 'px', transform: `rotate(${k.a}rad)` }); }
const fit = () => { const b = $('room'), [, W, H] = SIZES[E.size], w = Math.min(b.clientWidth - 40, (b.clientHeight - 36) * W / H); if (w > 0) { stage.style.width = w + 'px'; stage.style.height = w * H / W + 'px'; marks(); } };
const ro = new ResizeObserver(() => where === 'paper' && fit()); ro.observe($('room'));
const snap = () => { hist.push(JSON.stringify(E)); if (hist.length > 60) hist.shift(); $('undo').disabled = false; };
$('undo').onclick = () => { if (hist.length) { E = JSON.parse(hist.pop()); selI = -1; sync(); paint(); } };
const chip = (box, id, name, c, fn) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; b.append(c); if (name) b.append(name); b.onclick = fn; box.append(b); };
for (const p of PAPERS) { const c = mk(160, 116), g = c.getContext('2d'); g.scale(.3, .3); p.draw(g, 534, 388); chip($('papers'), p.id, p.name, c, () => { snap(); E.paper = p.id; sync(); paint(); }); }
for (const k of ORDER) { const i = stkImg[k].cloneNode(); i.alt = STK[k][0]; chip($('sticks'), k, '', i, () => { snap(); const [, W, H] = SIZES[E.size], n = E.stk.length; E.stk.push({ k, x: W / 2 + (n % 3 - 1) * 90, y: H * .35 + n % 4 * 70, s: W * .24, a: 0 }); selI = n; paint(false); }); }
const sizeD = seg($('sizes'), Object.entries(SIZES).map(([k, v]) => [k, v[0]]), () => E.size, v => { if (v === E.size) return; snap(); const [, a, b] = SIZES[E.size], [, W, H] = SIZES[v]; for (const s of E.stk) { s.x *= W / a; s.y *= H / b; } E.size = v; paint(); });
const stripD = seg($('strips'), [['one', '한 줄'], ['two', '똑같이 두 줄']], () => E.strip, v => { snap(); E.strip = v; paint(); });
function sync() { for (const [b, v] of [['papers', E.paper], ['filters', E.filter]]) [...$(b).children].forEach(c => c.setAttribute('aria-pressed', c.dataset.id === v)); sizeD(); stripD(); $('cap').value = E.cap; $('memo').value = E.memo; $('bright').value = E.bright; $('undo').disabled = !hist.length; $('clip').hidden = !shots.some(s => s.clip.length > 3); }
for (const [id, fn] of [['bright', v => E.bright = +v], ['cap', v => E.cap = v], ['memo', v => E.memo = v]]) { let on = false; $(id).oninput = async e => { if (!on) { snap(); on = true; } fn(e.target.value); paint(); if (id !== 'bright') { await fonts(); paint(); } }; $(id).onchange = () => on = false; }
$('turn').onclick = () => { snap(); E.rot = (E.rot + 1) % 4; paint(); };
const drop = () => { if (!E.stk[selI]) return; snap(); E.stk.splice(selI, 1); selI = -1; paint(false); }; $('del').onclick = drop;

const pts = new Map(); let act = null;
const at = e => { const b = stage.getBoundingClientRect(), s = SIZES[E.size][1] / b.width; return { x: (e.clientX - b.left) * s, y: (e.clientY - b.top) * s }; };
const pair = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, a: Math.atan2(b.y - a.y, b.x - a.x) }; };
const once = () => { if (!act.saved) { snap(); act.saved = true; } };
function cellAt(p) { for (const q of places(E)) { const dx = p.x - q.x, dy = p.y - q.y, c = Math.cos(-q.r), s = Math.sin(-q.r), x = (dx * c - dy * s) / q.s + SW / 2, y = (dx * s + dy * c) / q.s + SH / 2; if (x < CELL.x || x > CELL.x + CELL.w) continue; for (let i = 0; i < 4; i++) if (y >= cy(i) && y <= cy(i) + CELL.h) return { i, s: q.s }; } return null; }
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('#del')) return; e.preventDefault(); stage.focus({ preventScroll: true }); const p = at(e); try { stage.setPointerCapture(e.pointerId); } catch (_) {} pts.set(e.pointerId, p);
  const s = E.stk[selI]; if (e.target.closest('#rot')) { act = { t: 'rot', s, d: Math.hypot(p.x - s.x, p.y - s.y) || 1, a: Math.atan2(p.y - s.y, p.x - s.x), s0: s.s, a0: s.a }; return; }
  if (pts.size === 2) { if (s) act = { t: 'pinch', s, ...pair(), s0: s.s, a0: s.a, saved: act?.saved }; else if (act?.c) act = { t: 'zoom', c: act.c, ...pair(), z0: E.crop[act.c.i].z, saved: act.saved }; return; }
  if (pts.size > 2) return; selI = -1; act = null;
  for (let i = E.stk.length - 1; i >= 0; i--) { const k = E.stk[i]; if (Math.hypot(p.x - k.x, p.y - k.y) < Math.max(k.s / 2, 24 / sc())) { selI = i; act = { t: 'move', s: k, dx: k.x - p.x, dy: k.y - p.y }; break; } }
  if (!act) { const c = cellAt(p); if (c) act = { t: 'crop', c, p, k: { ...E.crop[c.i] } }; } marks();
});
stage.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const p = at(e), [, W, H] = SIZES[E.size], size = v => clamp(v, W * .06, W * 1.2); pts.set(e.pointerId, p); if (!act) return; const s = act.s;
  if (act.t === 'move') { once(); s.x = clamp(p.x + act.dx, 0, W); s.y = clamp(p.y + act.dy, 0, H); paint(false); }
  else if (act.t === 'rot') { once(); s.s = size(act.s0 * Math.hypot(p.x - s.x, p.y - s.y) / act.d); s.a = act.a0 + Math.atan2(p.y - s.y, p.x - s.x) - act.a; paint(false); }
  else if (act.t === 'pinch' && pts.size > 1) { once(); const q = pair(); s.s = size(act.s0 * q.d / act.d); s.a = act.a0 + q.a - act.a; paint(false); }
  else if (act.t === 'zoom' && pts.size > 1) { once(); E.crop[act.c.i].z = clamp(act.z0 * pair().d / act.d, 1, 3); paint(); }
  else if (act.t === 'crop' && (act.saved || Math.hypot(p.x - act.p.x, p.y - act.p.y) > 8)) { once(); const k = E.crop[act.c.i], o = turned(shots[act.c.i], E.rot), z = Math.max(CELL.w / o.width, CELL.h / o.height) * k.z, sx = o.width * z - CELL.w, sy = o.height * z - CELL.h; if (sx > 1) k.x = clamp(act.k.x - (p.x - act.p.x) / act.c.s * 2 / sx, -1, 1); if (sy > 1) k.y = clamp(act.k.y - (p.y - act.p.y) / act.c.s * 2 / sy, -1, 1); paint(); }
});
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, e => { pts.delete(e.pointerId); act = null; });
stage.addEventListener('wheel', e => { const c = cellAt(at(e)); if (!c || selI >= 0) return; e.preventDefault(); const k = E.crop[c.i]; k.z = clamp(k.z * (e.deltaY < 0 ? 1.06 : .94), 1, 3); paint(); }, { passive: false });
stage.addEventListener('keydown', e => { const s = E.stk[selI]; if (!s) return; const m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (m) { snap(); s.x += m[0]; s.y += m[1]; } else if (e.key === '+' || e.key === '=') { snap(); s.s *= 1.1; } else if (e.key === '-') { snap(); s.s *= .9; } else if ((e.key === 'Delete' || e.key === 'Backspace') && e.target === stage) return drop(); else return; e.preventDefault(); paint(false); });
let leave = null; const ask = f => { leave = f; $('ask').showModal(); }; $('ask').addEventListener('close', () => syncNav()); $('askN').onclick = () => $('ask').close(); $('askY').onclick = () => { $('ask').close(); leave(); };
$('re').onclick = () => ask(openCam); $('home').onclick = () => ask(entrance);

/* ───────── 저장 ───────── */
let dl = null; if (inClaude) window.claude.use('downloads').then(d => dl = d).catch(() => {});
const blobOf = c => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/jpeg', .95));
// 파일 이름은 영문만 쓴다: 한글이면 일부 기기에서 이름과 확장자가 통째로 사라져 열리지 않는다
const name = f => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `photobooth_${today().replace(/\./g, '')}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.${f.type.includes('mp4') ? 'mp4' : f.type.includes('webm') ? 'webm' : 'jpg'}`; };
// 카카오톡·인스타그램 등 앱 속 브라우저는 파일 저장과 카메라를 막는다. 다 만든 뒤에 막히지 않도록 처음부터 밖으로 내보낸다
const UA = navigator.userAgent, iOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), kakao = /KAKAOTALK/i.test(UA), touch = matchMedia('(pointer:coarse)').matches;
const inApp = !inClaude && !navigator.standalone && (/KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|NAVER\(|Line\/|; wv\)/i.test(UA) || (iOS && /iPhone|iPad/.test(UA) && !/Safari\//.test(UA)));
const page = location.origin + location.pathname, outside = kakao ? 'kakaotalk://web/openExternal?url=' + encodeURIComponent(page) : /Android/i.test(UA) ? `intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end` : 'x-safari-' + page;
if (inApp) {
  const app = kakao ? '카카오톡' : /Instagram/i.test(UA) ? '인스타그램' : '이 앱', go = () => { location.href = outside; };
  $('gate').hidden = false; $('gateP').textContent = `${app} 안에서는 사진 저장이 막혀 있어요. 아래 버튼을 눌러 열면 카메라와 저장이 모두 돼요.`;
  $('gateH').textContent = `안 열리면 링크를 복사해서 ${iOS ? '사파리' : '크롬'} 주소창에 붙여넣어 주세요.`;
  $('openOut').onclick = go; $('stay').onclick = () => { $('gate').hidden = true; };
  $('copyL').onclick = async () => { try { await navigator.clipboard.writeText(page); } catch (_) { const t = document.createElement('textarea'); t.value = page; $('gate').append(t); t.select(); document.execCommand('copy'); t.remove(); } toast('링크를 복사했어요.'); };
  // 카카오톡은 버튼을 누르지 않아도 바깥 브라우저를 열 수 있다. 돌아왔을 때 되풀이되지 않게 한 번만 한다
  if (kakao) { let done = false; try { done = sessionStorage.getItem('out'); sessionStorage.setItem('out', '1'); } catch (_) {} if (!done) { let sent = false; const once = () => { if (!sent) { sent = true; go(); } }; if (document.readyState === 'complete') once(); else { addEventListener('load', () => setTimeout(once, 200)); setTimeout(once, 3000); } } }
}
const canShare = f => { try { return !inClaude && !!navigator.canShare?.({ files: [new File([f], name(f), { type: f.type })] }); } catch (_) { return false; } };
async function save(f) {
  // 아이폰은 내려받으면 '파일' 앱으로 가서 못 찾기 쉽다. 공유 창의 '이미지 저장'을 쓰면 사진 앱에 들어간다. 앱 속 브라우저도 이 길만 열려 있다
  if ((iOS || inApp) && canShare(f)) { try { await navigator.share({ files: [new File([f], name(f), { type: f.type })] }); } catch (e) { if (e?.name !== 'AbortError') toast('아래 저장 버튼을 한 번 더 눌러 주세요.'); } return; }
  if (inApp) return toast(f.type.startsWith('image') ? '여기서는 저장이 막혀 있어요. 사진을 길게 누르거나 화면을 캡처해 주세요.' : '영상은 크롬이나 사파리로 열어야 저장할 수 있어요.');
  if (inClaude) { if (!dl) return toast(f.type.startsWith('image') ? '여기서는 사진을 길게 눌러 저장해 주세요.' : '여기서는 영상을 저장할 수 없어요.'); try { await dl.save({ filename: name(f), data: f }); toast('저장했어요.'); } catch (_) { toast('저장하지 않았어요. 사진은 길게 눌러서도 저장할 수 있어요.'); } return; }
  const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = name(f); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('저장했어요. 사진첩이나 다운로드 폴더를 확인해 주세요.');
}
// 완성본을 크게 보여 주어, 저장이 막힌 곳에서도 길게 눌러 저장할 수 있게 한다
let look = null;
function openLook(node, f, key) { look = { f, key }; $('big').replaceChildren(node); $('lookD').hidden = key == null; $('lookS').disabled = !f; $('lookS').textContent = '저장'; $('lookN').hidden = !f?.type.startsWith('image'); $('lookN').textContent = iOS && canShare(f || new Blob([''], { type: 'image/jpeg' })) ? "공유 창에서 '이미지 저장'을 누르면 사진 앱에 들어가요." : '저장이 안 되면 위 사진을 길게 눌러 저장해 주세요.'; if (!$('look').open) $('look').showModal(); }
const imgOf = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => { const i = new Image(); i.alt = '완성된 네컷 사진'; i.src = r.result; ok(i); }; r.onerror = no; r.readAsDataURL(f); });
$('save').onclick = async () => { try { const f = await blobOf(compose(E)); putAlbum(f); if (touch || inApp || (inClaude && !dl)) openLook(await imgOf(f), f); save(f); } catch (_) { toast('사진을 만들지 못했어요. 다시 눌러 주세요.'); } };
try { $('share').hidden = inClaude || !navigator.canShare?.({ files: [new File([''], 'a.jpg', { type: 'image/jpeg' })] }); } catch (_) {}
$('share').onclick = async () => { try { const f = await blobOf(compose(E)); putAlbum(f); await navigator.share({ files: [new File([f], name(f), { type: f.type })] }); } catch (e) { if (e?.name !== 'AbortError') toast('공유하지 못했어요. 저장한 뒤 보내 주세요.'); } };
$('lookS').onclick = () => look?.f && save(look.f);
let clipRun = 0; $('look').addEventListener('close', () => clipRun++);
$('clip').onclick = () => {
  const id = ++clipRun, [, W, H] = SIZES[E.size], k = .667, even = v => Math.round(v * k / 2) * 2, c = mk(even(W), even(H)), g = c.getContext('2d'), e = JSON.parse(JSON.stringify(E)), still = mk(W, H), top = mk(W, H); drawBase(still.getContext('2d'), e); drawTop(top.getContext('2d'), e);
  const cells = places(e).flatMap(q => [0, 1, 2, 3].map(i => { const n = i, s = shots[n]; return { q, i, f: s.clip.map(x => tone(cropTo(turned({ src: x }, e.rot), CELL.w / 2, CELL.h / 2, e.crop[n]), filt(e), e.bright)) }; }));
  const draw = n => { g.setTransform(c.width / W, 0, 0, c.height / H, 0, 0); g.drawImage(still, 0, 0); for (const { q, i, f } of cells) { if (f.length < 2) continue; const m = n % (f.length * 2 - 2); g.save(); g.translate(q.x, q.y); g.rotate(q.r); g.scale(q.s, q.s); g.drawImage(f[m < f.length ? m : f.length * 2 - 2 - m], CELL.x - SW / 2, cy(i) - SH / 2, CELL.w, CELL.h); g.restore(); } g.drawImage(top, 0, 0); };
  draw(0); openLook(c, null); $('lookS').textContent = '영상 만드는 중'; const type = window.MediaRecorder && c.captureStream && ['video/mp4;codecs=avc1.42E028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); let rec = null;
  if (!type) $('lookS').textContent = '이 브라우저는 영상 저장이 안 돼요'; else { const st = c.captureStream(24), out = []; rec = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 6e6 }); rec.ondataavailable = x => x.data.size && out.push(x.data); rec.onstop = () => { st.getTracks().forEach(t => t.stop()); if (id !== clipRun) return; look.f = new Blob(out, { type: type.split(';')[0] }); $('lookS').disabled = false; $('lookS').textContent = '영상 저장'; }; rec.start(); }
  const t0 = performance.now(), tick = t => { if (id !== clipRun) { if (rec?.state === 'recording') rec.stop(); return; } draw(Math.max(0, (t - t0) / 125 | 0)); if (rec?.state === 'recording' && t - t0 > 5500) rec.stop(); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
};

/* ───────── 사진첩 (IndexedDB, 이 기기에만) ───────── */
const db = new Promise((ok, no) => { try { const r = indexedDB.open('fourcut', 1); r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => ok(r.result); r.onerror = no; } catch (e) { no(e); } }); db.catch(() => {});
const tx = async (m, fn) => { const d = await db; return new Promise((ok, no) => { const t = d.transaction('photos', m), r = fn(t.objectStore('photos')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = no; }); };
let set0 = null, key0 = 0, urls = [];
async function putAlbum(b) { if (set0 !== shots) { set0 = shots; key0 = Date.now(); } const k = key0; try { const buf = await b.arrayBuffer(); await tx('readwrite', s => s.put(buf, k)); } catch (_) {} }
async function drawAlbum() {
  try {
    const ks = await tx('readonly', s => s.getAllKeys()), vs = await tx('readonly', s => s.getAll()); urls.forEach(u => URL.revokeObjectURL(u)); urls = []; $('albB').hidden = !ks.length; if (!ks.length) $('album').close();
    $('list').replaceChildren(...ks.map((k, i) => { const f = new Blob([vs[i]], { type: 'image/jpeg' }), u = URL.createObjectURL(f), b = document.createElement('button'), m = new Image(); urls.push(u); m.src = u; m.alt = new Date(k).toLocaleString('ko-KR') + '에 만든 사진'; b.append(m); b.onclick = async () => openLook(await imgOf(f), f, k); return b; }).reverse());
  } catch (_) { $('albB').hidden = true; }
}
$('albB').onclick = () => $('album').showModal();
$('lookD').onclick = async () => { try { await tx('readwrite', s => s.delete(look.key)); } catch (_) {} $('look').close(); drawAlbum(); toast('사진첩에서 지웠어요.'); };

try { if (!inClaude) history.replaceState({ d: 0 }, ''); } catch (_) {}
show('enter'); drawAlbum();
if (!inClaude && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // 새 버전이 나오면 첫 화면에 있을 때만 저절로 새로 연다 (찍는 중에는 건드리지 않는다)
  const had = !!navigator.serviceWorker.controller; let fresh = false; const swap = () => { if (fresh && where === 'enter' && !document.querySelector('dialog[open]')) { fresh = false; location.reload(); } };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { fresh = true; swap(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) { swap(); r.update().catch(() => {}); } })).catch(() => {});
}
}
