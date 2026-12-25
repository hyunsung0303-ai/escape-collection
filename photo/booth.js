'use strict';
{
const $ = id => document.getElementById(id);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const today = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`; };

/* ───────── 데이터 ───────── */
// 크기는 300dpi 인화 기준 (600x1800 = 2x6인치, 1200x1800 = 4x6인치)
const LAY = {
  strip: { name: '세로 네컷', W: 600, H: 1800, c: 1, r: 4, x: 36, y: 40, w: 528, h: 372, g: 18, foot: [300, 1690, 520] },
  grid:  { name: '네모 네컷', W: 1200, H: 1800, c: 2, r: 2, x: 48, y: 52, w: 540, h: 718, g: 24, foot: [600, 1660, 1040] },
  wide:  { name: '가로 네컷', W: 1800, H: 1200, c: 2, r: 2, x: 54, y: 48, w: 834, h: 480, g: 24, foot: [900, 1118, 1500] },
  six:   { name: '여섯컷',   W: 1200, H: 1800, c: 2, r: 3, x: 48, y: 52, w: 540, h: 482, g: 24, foot: [600, 1672, 1040] },
};
const cells = L => Array.from({ length: L.c * L.r }, (_, i) => ({ x: L.x + (i % L.c) * (L.w + L.g), y: L.y + (i / L.c | 0) * (L.h + L.g), w: L.w, h: L.h }));

const fill = c => (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
const heart = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .8, y - s * 1.1, x, y - s * .35); g.bezierCurveTo(x + s * .8, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .9); g.fill(); };
const star = (g, x, y, s, n = 5, k = .45) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? s * k : s; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); };
const spread = (step, fn) => (g, W, H) => { let j = 0; for (let y = step / 2; y < H + step; y += step, j++) for (let x = (j % 2) * step / 2; x < W + step; x += step) fn(g, x, y, j); };
const over = (...f) => (g, W, H) => f.forEach(k => k(g, W, H));
// 크리스마스 프레임용 그림
const pine = (g, x, y, s) => { g.fillStyle = '#7a4a2a'; g.fillRect(x - s * .09, y + s * .5, s * .18, s * .2); g.fillStyle = '#1f7a4d'; for (const [t, w] of [[-.7, .34], [-.35, .46], [0, .58]]) { g.beginPath(); g.moveTo(x, y + s * t); g.lineTo(x + s * w, y + s * (t + .55)); g.lineTo(x - s * w, y + s * (t + .55)); g.fill(); } g.fillStyle = '#ffd92e'; star(g, x, y - s * .72, s * .16); };
const hill = (g, W, H) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .885); g.bezierCurveTo(W * .3, H * .85, W * .6, H * .915, W, H * .875); g.lineTo(W, H); g.fill(); const s = Math.min(W, H) * .1; pine(g, s * .75, H * .885, s); pine(g, W - s * .75, H * .88, s); };
const flakes = spread(84, (g, x, y, j) => { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x + (j * 29 % 40), y, 3 + j * 5 % 7, 0, 7); g.fill(); });
const FRAMES = [
  ['santa', '산타 마을', '#a80d28', over(fill('#c8102e'), flakes, hill)],
  ['eve', '이브의 밤', '#1b2a5c', over((g, W, H) => { const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#13204f'); l.addColorStop(1, '#4a6fb3'); g.fillStyle = l; g.fillRect(0, 0, W, H); }, flakes, hill)],
  ['candy', '지팡이 사탕', '#a80d28', over(fill('#fff'), (g, W, H) => { g.strokeStyle = '#d3122f'; g.lineWidth = 26; for (let x = -H; x < W; x += 74) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + H, 0); g.stroke(); } }), 1],
  ['trees', '트리 숲', '#14543a', over(fill('#e4f3e6'), spread(104, (g, x, y) => pine(g, x, y, 40))), 1],
  ['white', '화이트', '#2b0a11', fill('#fff')],
  ['black', '블랙', '#fff', fill('#161214')],
  ['cherry', '체리', '#fff', fill('#c8102e')],
  ['pink', '핑크', '#8f0a20', fill('#ffc2d1')],
  ['sky', '하늘', '#123a63', fill('#b4dcf7')],
  ['lemon', '레몬', '#4d3b00', fill('#ffe97a')],
  ['lilac', '라일락', '#3f2366', fill('#d9c8f5')],
  ['heart', '하트', '#a80d28', over(fill('#ffe3e8'), spread(92, (g, x, y) => { g.fillStyle = '#f2607c'; heart(g, x, y, 17); }))],
  ['check', '체커', '#111', over(fill('#fff'), (g, W, H) => { g.fillStyle = '#171717'; for (let y = 0; y < H; y += 40) for (let x = (y / 40 % 2) * 40; x < W; x += 80) g.fillRect(x, y, 40, 40); }), 1],
  ['ging', '깅엄', '#1d4b2c', over(fill('#fff'), (g, W, H) => { g.fillStyle = 'rgba(222,54,82,.42)'; for (let x = 0; x < W; x += 60) g.fillRect(x, 0, 30, H); for (let y = 0; y < H; y += 60) g.fillRect(0, y, W, 30); }), 1],
  ['night', '별밤', '#fff', over((g, W, H) => { const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#1b1b52'); l.addColorStop(1, '#5a3b8c'); g.fillStyle = l; g.fillRect(0, 0, W, H); }, spread(110, (g, x, y, j) => { g.fillStyle = j % 3 ? '#fff' : '#ffe14a'; star(g, x + (j * 37 % 50), y, j % 2 ? 7 : 15, 4, .3); }))],
  ['snow', '눈 오는 날', '#fff', over(fill('#1d6b52'), spread(84, (g, x, y, j) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + (j * 29 % 40), y, 4 + j * 5 % 9, 0, 7); g.fill(); }))],
  ['film', '필름', '#ffe9c9', over(fill('#1a1512'), (g, W, H) => { g.fillStyle = '#fff'; for (let y = 12; y < H; y += 44) for (const x of [7, W - 27]) { g.beginPath(); g.roundRect ? g.roundRect(x, y, 20, 24, 5) : g.rect(x, y, 20, 24); g.fill(); } })],
].map(([id, name, ink, draw, plate]) => ({ id, name, ink, draw, plate }));

const FILTERS = [
  { id: 'none', name: '원본', sat: 1, con: 1, bri: 0, k: [1, 1, 1], lift: 0, soft: 0 },
  { id: 'glow', name: '뽀샤시', sat: .95, con: .94, bri: .06, k: [1.02, 1, 1.01], lift: .02, soft: .3 },
  { id: 'peach', name: '복숭아', sat: 1.08, con: .96, bri: .04, k: [1.07, 1, .98], lift: .02, soft: .15 },
  { id: 'cool', name: '맑은 쿨톤', sat: .95, con: 1.04, bri: .04, k: [.96, 1, 1.07], lift: .01, soft: .08 },
  { id: 'film', name: '옛날 필름', sat: .78, con: .88, bri: .01, k: [1.06, 1, .88], lift: .06, soft: .05 },
  { id: 'vivid', name: '쨍하게', sat: 1.35, con: 1.12, bri: .01, k: [1, 1, 1], lift: 0, soft: 0 },
  { id: 'mono', name: '흑백', sat: 0, con: 1.05, bri: .03, k: [1, 1, 1], lift: .02, soft: .08 },
  { id: 'noir', name: '진한 흑백', sat: 0, con: 1.38, bri: -.01, k: [1, 1, 1], lift: 0, soft: 0 },
];
const FONTS = [['Gaegu', '손글씨', 700, 1.05], ['Jua', '둥근', 400, .95], ['Nanum Pen Script', '펜', 400, 1.25], ['Black Han Sans', '굵은', 400, .92]];
const PENS = ['#ffffff', '#2b0a11', '#e8203f', '#ff8fb0', '#ffd92e', '#35b56a', '#3f8cff', '#9a5be0'];
const POSES = ['브이', '볼하트', '꽃받침', '깜짝 놀란 표정', '손하트', '윙크', '어깨동무', '마음대로', '만세', '새침한 표정'];

const bow = c => `<path d="M50 50C30 22 10 24 8 32v36c2 8 22 10 42-18zM50 50c20-28 40-26 42-18v36c-2 8-22 10-42-18z" fill="${c}"/><rect x="41" y="38" width="18" height="24" rx="8" fill="${c}" stroke="#fff" stroke-width="3"/>`;
const STK = {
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
const ORDER = ['santa', 'deer', 'nose', 'beard', 'tree', 'snowman', 'cane', 'gift', ...Object.keys(STK)].filter((k, i, a) => a.indexOf(k) === i);
const stkImg = {};
for (const k in STK) { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 100 100">${STK[k][1]}</svg>`); stkImg[k] = i; }

/* ───────── 상태 ───────── */
const cfg = { lay: 'strip', sec: 5, extra: 4, sound: true, front: true };
try { Object.assign(cfg, JSON.parse(localStorage.getItem('fourcut-cfg') || '{}')); } catch (_) {}
if (!LAY[cfg.lay]) cfg.lay = 'strip';
const keep = () => { try { localStorage.setItem('fourcut-cfg', JSON.stringify(cfg)); } catch (_) {} };
const L = () => LAY[cfg.lay], need = () => L().c * L().r;
let shots = [];          // {src:canvas, clip:[canvas], flip}
let picks = [];          // shots 안의 객체들, 칸 순서대로
let hist = [], cur = 0, selI = -1, tab = 'frame', penC = PENS[0];
const fresh = () => ({ frame: 'santa', filter: 'none', bright: 0, round: false, cap: '메리 크리스마스', font: 0, date: true, stk: [], pen: [], crop: Array.from({ length: need() }, () => ({ x: 0, y: 0, z: 1, f: 0 })) });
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
function cropTo(src, w, h, k = { x: 0, y: 0, z: 1, f: 0 }) {
  const c = mk(w, h), g = c.getContext('2d'), s = Math.max(w / src.width, h / src.height) * k.z, sw = src.width * s, sh = src.height * s;
  g.imageSmoothingQuality = 'high';
  if (k.f) { g.translate(w, 0); g.scale(-1, 1); }
  g.drawImage(src, -(sw - w) * (.5 + k.x / 2), -(sh - h) * (.5 + k.y / 2), sw, sh); return c;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const cache = [];
function cellPic(e, ps, i, l) {
  const k = e.crop[i], key = [e.filter, e.bright, k.x, k.y, k.z, k.f, l.w, l.h].join(), o = cache[i];
  if (o && o.key === key && o.shot === ps[i]) return o.c;
  const c = tone(cropTo(ps[i].src, l.w, l.h, k), FILTERS.find(f => f.id === e.filter), e.bright);
  cache[i] = { key, shot: ps[i], c }; return c;
}
function putCell(g, e, r, pic) { g.save(); if (e.round) { rr(g, r.x, r.y, r.w, r.h, 34); g.clip(); } g.drawImage(pic, r.x, r.y, r.w, r.h); g.restore(); }
function drawBase(g, e, l, pics) {
  const fr = FRAMES.find(f => f.id === e.frame);
  g.save(); g.beginPath(); g.rect(0, 0, l.W, l.H); g.clip(); fr.draw(g, l.W, l.H); g.restore();
  cells(l).forEach((r, i) => pics[i] && putCell(g, e, r, pics[i]));
  const [x, y, mw] = l.foot, F = FONTS[e.font], big = l === LAY.strip ? 62 : 84, dt = e.date ? today() : '', cap = e.cap || '';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const font = (s) => `${F[2]} ${s * F[3]}px "${F[0]}", sans-serif`;
  const row = l === LAY.wide; let s1 = big; const s2 = big * .56, inline = row && cap && dt;
  g.font = font(s1); const lim = mw - (inline ? 420 : 0); let w = g.measureText(cap).width; if (w > lim) { s1 *= lim / w; w = lim; }
  g.font = font(s2); const dw = dt ? g.measureText(dt).width : 0;
  if (fr.plate && (cap || dt)) { const pw = inline ? w + dw + 60 : Math.max(w, dw), ph = row || !cap || !dt ? (cap ? s1 * 1.35 : s2 * 1.6) : s1 + s2 * 1.5 + 16; g.fillStyle = '#fff'; rr(g, x - pw / 2 - 28, y - ph / 2, pw + 56, ph, Math.min(26, ph / 2)); g.fill(); }
  g.fillStyle = fr.ink;
  if (inline) { const t = w + 40 + dw; g.font = font(s1); g.fillText(cap, x - t / 2 + w / 2, y); g.font = font(s2); g.fillText(dt, x + t / 2 - dw / 2, y + 6); }
  else if (cap && dt) { g.font = font(s1); g.fillText(cap, x, y - s2 * .62); g.font = font(s2); g.fillText(dt, x, y + s1 * .6); }
  else if (cap) { g.font = font(s1); g.fillText(cap, x, y); }
  else if (dt) { g.font = font(s2 * 1.1); g.fillText(dt, x, y); }
}
function drawTop(g, e, l) {
  g.lineCap = g.lineJoin = 'round';
  for (const p of e.pen) { g.strokeStyle = p.c; g.lineWidth = p.w; g.beginPath(); const a = p.p; g.moveTo(a[0], a[1]); if (a.length < 4) g.lineTo(a[0] + .1, a[1]); for (let i = 2; i < a.length - 2; i += 2) g.quadraticCurveTo(a[i], a[i + 1], (a[i] + a[i + 2]) / 2, (a[i + 1] + a[i + 3]) / 2); if (a.length >= 4) g.lineTo(a[a.length - 2], a[a.length - 1]); g.stroke(); }
  for (const s of e.stk) { g.save(); g.translate(s.x, s.y); g.rotate(s.a); g.drawImage(stkImg[s.k], -s.s / 2, -s.s / 2, s.s, s.s); g.restore(); }
}
function compose(e, ps, l) { const c = mk(l.W, l.H), g = c.getContext('2d'); drawBase(g, e, l, ps.map((_, i) => cellPic(e, ps, i, l))); drawTop(g, e, l); return c; }

/* 예시 사진: 두 친구가 포즈를 바꾼다 */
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
  g.restore();
  for (const h of o.hands || []) { // [x, y, 포즈]
    g.save(); g.translate(x + h[0], y + h[1]); g.strokeStyle = o.top; g.lineWidth = 88; g.beginPath(); g.moveTo(h[0] > 0 ? 40 : -40, 420); g.lineTo(0, 80); g.stroke();
    g.strokeStyle = '#ffd9bf'; g.lineWidth = 32;
    if (h[2] === 'v') { g.beginPath(); g.moveTo(-14, 0); g.lineTo(-36, -86); g.moveTo(14, 0); g.lineTo(38, -84); g.stroke(); }
    if (h[2] === 'up') { for (const f of [-36, -12, 12, 36]) { g.lineWidth = 25; g.beginPath(); g.moveTo(f * .8, 0); g.lineTo(f * 1.15, -66 + Math.abs(f) / 3); g.stroke(); } }
    el(0, 14, 50, 48, '#ffd9bf');
    if (h[2] === 'heart') { g.fillStyle = '#ee2f50'; heart(g, 0, -62, 34); }
    g.restore();
  }
}
const DEMO = [
  ['#ffd0da', { eye: 'smile', mouth: 'big', hands: [[-150, 150, 'v']], tilt: .06 }, { eye: 'open', mouth: '', hands: [[160, 140, 'v']], tilt: -.06 }],
  ['#bfe2f8', { eye: 'open', mouth: 'o', tilt: -.05, hands: [[-140, 170, 'up']] }, { eye: 'open', mouth: 'o', hands: [[150, 170, 'up']], tilt: .06 }],
  ['#fff0a8', { eye: 'wink', mouth: '', tilt: .14, hands: [[-150, 170, 'heart']] }, { eye: 'smile', mouth: 'big', tilt: -.12 }],
  ['#d9cbf6', { eye: 'smile', mouth: '', tilt: .1 }, { eye: 'wink', mouth: 'big', tilt: -.1, hands: [[155, 160, 'heart']] }],
  ['#c9ecd6', { eye: 'open', mouth: '', hands: [[-150, 40, 'up']] }, { eye: 'smile', mouth: 'big', hands: [[160, 30, 'up']] }],
  ['#ffd9b8', { eye: 'smile', mouth: 'big', tilt: -.1 }, { eye: 'open', mouth: '', tilt: -.1, hands: [[155, 150, 'v']] }],
  ['#ffc3cf', { eye: 'wink', mouth: 'big', hands: [[-150, 150, 'v']] }, { eye: 'wink', mouth: 'big', hands: [[160, 150, 'v']] }],
  ['#c5dcf9', { eye: 'open', mouth: '', tilt: .12 }, { eye: 'open', mouth: 'o', tilt: .02 }],
  ['#fbe3a2', { eye: 'smile', mouth: '', hands: [[-150, 160, 'heart']] }, { eye: 'smile', mouth: '', hands: [[160, 160, 'heart']] }],
  ['#e6d3f3', { eye: 'open', mouth: 'big', tilt: -.06 }, { eye: 'smile', mouth: 'big', tilt: .08 }],
];
function demoShot(n, wob = 0, S = 1200) {
  const c = mk(S, S), g = c.getContext('2d'), [bg, a, b] = DEMO[n % DEMO.length]; g.scale(S / 1200, S / 1200);
  g.fillStyle = bg; g.fillRect(0, 0, 1200, 1200); g.fillStyle = 'rgba(255,255,255,.3)'; for (let x = 0; x < 1200; x += 120) g.fillRect(x, 0, 46, 1200);
  person(g, 415, 590 + Math.sin(wob) * 14, { ...a, tilt: (a.tilt || 0) + Math.sin(wob) * .05, hair: '#4a2a22', long: 1, top: '#e8394f' });
  person(g, 790, 540 - Math.sin(wob) * 14, { ...b, tilt: (b.tilt || 0) - Math.sin(wob) * .05, hair: '#1f1a20', top: '#fff6e6' });
  return c;
}
const demoFull = n => ({ src: demoShot(n), clip: Array.from({ length: 12 }, (_, i) => demoShot(n, i / 11 * 3 - 1.5, 400)) });

/* ───────── 화면 전환 ───────── */
let where = 'home';
function show(id) { where = id; for (const s of ['home', 'shoot', 'pick', 'deco', 'done']) $(s).hidden = s !== id; if (id !== 'shoot') stopCam(); if (id !== 'done') stopClip(); scrollTo(0, 0); }
let tT; function toast(t) { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(tT); tT = setTimeout(() => $('toast').hidden = true, 3200); }
function seg(box, items, get, set) {
  const btns = items.map(([v, h]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = h; b.onclick = () => { set(v); draw(); }; box.append(b); return [v, b]; });
  const draw = () => btns.forEach(([v, b]) => b.setAttribute('aria-pressed', v === get())); draw(); return draw;
}
const goHome = () => { shots = []; picks = []; cache.length = 0; E = fresh(); hist = []; show('home'); drawAlbum(); };
document.querySelectorAll('[data-home]').forEach(b => b.onclick = () => { if (!shots.length || where === 'done') return goHome(); hold(true); $('ask').showModal(); });
$('askN').onclick = () => $('ask').close();
$('askY').onclick = () => { $('ask').close(); goHome(); };

/* ───────── 홈 ───────── */
{ const n = 17, y = t => 8 + 26 * Math.abs(Math.sin(t * Math.PI * 4)); $('bulbs').innerHTML = `<svg viewBox="0 0 100 54" preserveAspectRatio="none"><polyline points="${Array.from({ length: 81 }, (_, i) => i * 1.25 + ',' + y(i / 80)).join(' ')}" fill="none" stroke="#3d0710" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>` + Array.from({ length: n }, (_, i) => { const t = (i + .5) / n; return `<span style="left:calc(${t * 100}% - 6px);top:${y(t)}px;color:${['#ffe14a', '#7ff0a5', '#8fd0ff', '#ff9fb8'][i % 4]};animation-delay:${i % 4 * .6}s"></span>`; }).join(''); }
seg($('lay'), Object.entries(LAY).map(([k, l]) => { const s = 50 / Math.max(l.W, l.H), n = l.c * l.r; return [k, `<i style="width:${l.W * s + 6}px;height:${l.H * s}px;grid-template:repeat(${l.r},1fr)/repeat(${l.c},1fr)">${'<b></b>'.repeat(n)}</i>${l.name}`]; }), () => cfg.lay, v => { cfg.lay = v; keep(); numD(); });
seg($('sec'), [3, 5, 10].map(n => [n, n + '초']), () => cfg.sec, v => { cfg.sec = v; keep(); });
function numD() { $('num').textContent = ''; seg($('num'), [0, 4].map(x => [x, need() + x + '번']), () => cfg.extra, v => { cfg.extra = v; keep(); }); }
numD();
function hero() {
  const ps = [0, 1, 2, 3].map(i => ({ src: demoShot(i) })), W = LAY.strip, G = LAY.grid, base = { bright: 0, round: false, font: 0, date: true, pen: [], crop: ps.map(() => ({ x: 0, y: 0, z: 1, f: 0 })), filter: 'none' };
  cache.length = 0; const a = compose({ ...base, frame: 'santa', cap: '메리 크리스마스', stk: [{ k: 'heart', x: 540, y: 420, s: 110, a: .3 }, { k: 'bow', x: 70, y: 1230, s: 130, a: -.3 }] }, ps, W);
  const p2 = [4, 6, 8, 5].map(i => ({ src: demoShot(i) })); cache.length = 0;
  const b = compose({ ...base, frame: 'eve', round: true, cap: '겨울 방학', font: 1, stk: [{ k: 'tree', x: 1080, y: 790, s: 210, a: .12 }] }, p2, G); cache.length = 0;
  $('sample').replaceChildren(a, b);
}
hero(); Promise.all(Object.values(stkImg).map(i => i.decode())).then(() => { if (where === 'home') hero(); }).catch(() => {}); document.fonts && Promise.all([document.fonts.load('700 40px Gaegu', '메리 크리스마스0123456789.'), document.fonts.load('40px Jua', '겨울 방학0123456789.')]).then(() => { if (where === 'home') hero(); }).catch(() => {});
$('demo').onclick = () => { shots = Array.from({ length: need() + cfg.extra }, (_, i) => demoFull(i)); openPick(); };

/* ───────── 사진 불러오기 ───────── */
function load(file) {
  return new Promise((ok, no) => { const u = URL.createObjectURL(file), i = new Image(); i.onload = () => { const s = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), c = mk(i.naturalWidth * s, i.naturalHeight * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok({ src: c, clip: [] }); }; i.onerror = () => { URL.revokeObjectURL(u); no(); }; i.src = u; });
}
async function addFiles(list) { let bad = 0, n = 0; for (const f of [...list].slice(0, 30)) try { shots.push(await load(f)); n++; } catch (_) { bad++; } if (bad) toast(`${bad}장은 열 수 없는 형식이에요. JPG나 PNG로 다시 골라 주세요.`); return n; }
let fresh1 = false;
const album = first => { fresh1 = first; $('files').value = ''; $('files').click(); };
$('fromAlbum').onclick = () => album(true); $('more').onclick = () => album(false); $('alb2').onclick = () => album(false);
$('files').onchange = async e => { if (!e.target.files.length) return; if (fresh1) shots = []; const keepP = picks; if (await addFiles(e.target.files)) openPick(fresh1 ? [] : keepP); };
$('native').onclick = () => { $('one').value = ''; $('one').click(); };
$('one').onchange = async e => { if (!await addFiles(e.target.files)) return; roll(); if (shots.length >= need()) openPick(); else $('native').textContent = `다음 컷 찍기 (${shots.length}/${need()})`; };

/* ───────── 촬영 ───────── */
let stream = null, run = 0, held = false, now = false, ac = null, ring = [], ringT = 0, camReq = 0;
const total = () => need() + cfg.extra;
function stopCam() { run++; camReq++; clearInterval(ringT); ring = []; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; $('cam').srcObject = null; }
function beep(f, d, type = 'sine', v = .15) { if (!cfg.sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); }
function shutter() { if (!cfg.sound || !ac) return; const n = ac.sampleRate * .09 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; for (const t of [0, .11]) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = .5; s.connect(g).connect(ac.destination); s.start(ac.currentTime + t); } }
function fitView() { const b = $('finder').getBoundingClientRect(), l = L(), w = Math.min(b.width - 34, (b.height - 34) * l.w / l.h); $('view').style.width = w + 'px'; $('view').style.height = w * l.h / l.w + 'px'; }
function roll() { const n = total(); $('roll').innerHTML = '<span></span>'.repeat(n); [...$('roll').children].forEach((s, i) => { if (shots[i]) { const t = cropTo(shots[i].src, 90, 90); s.style.backgroundImage = `url(${t.toDataURL('image/jpeg', .7)})`; s.className = 'on'; } }); $('shotNo').textContent = `${Math.min(shots.length + 1, n)} / ${n}`; $('undoShot').disabled = !shots.length; }
function hold(v) { held = v; $('pause').textContent = v ? '계속 찍기' : '잠깐 멈춤'; }
$('start').onclick = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (_) {} shots = []; picks = []; $('native').textContent = '휴대폰 카메라로 한 장씩 찍기'; openCam(); };
$('retry').onclick = () => openCam();
async function openCam() {
  show('shoot'); stopCam(); const me = camReq; hold(false); roll(); $('nocam').hidden = true; $('view').hidden = false; $('cnt').textContent = ''; $('pose').textContent = '카메라 켜는 중'; document.querySelector('.ctl').hidden = false; fitView();
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw { name: 'none' };
    const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: cfg.front ? 'user' : 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
    if (me !== camReq || where !== 'shoot') return s.getTracks().forEach(t => t.stop());
    stream = s; const v = $('cam'); v.srcObject = s; await v.play(); $('view').classList.toggle('mir', cfg.front);
    s.getVideoTracks()[0].onended = () => { if (stream === s) noCam({ name: 'ended' }); };
    ringT = setInterval(() => { if (held || !v.videoWidth) return; ring.push(grab(400)); if (ring.length > 12) ring.shift(); }, 125);
    loop(++run);
  } catch (e) { if (me === camReq && where === 'shoot') noCam(e); }
}
function noCam(e) {
  stopCam(); $('view').hidden = true; $('nocam').hidden = false; document.querySelector('.ctl').hidden = true;
  $('why').textContent = e.name === 'NotFoundError' ? '연결된 카메라를 찾지 못했어요.' : e.name === 'NotReadableError' || e.name === 'ended' ? '다른 앱이 카메라를 쓰고 있는지 확인해 주세요.' : e.name === 'NotAllowedError' ? '카메라 권한이 꺼져 있거나 이 앱에서는 카메라를 바로 쓸 수 없어요. 아래 방법으로도 네컷을 만들 수 있어요.' : '이 브라우저에서는 카메라를 바로 쓸 수 없어요. 아래 방법으로도 네컷을 만들 수 있어요.';
}
function grab(max) { const v = $('cam'), s = Math.min(1, max / Math.max(v.videoWidth, v.videoHeight)), c = mk(v.videoWidth * s, v.videoHeight * s), g = c.getContext('2d'); if (cfg.front) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(v, 0, 0, c.width, c.height); return c; }
const wait = ms => new Promise(r => setTimeout(r, ms));
async function loop(id) {
  while (id === run && shots.length < total()) {
    now = false; roll(); $('pose').textContent = `추천 포즈: ${POSES[shots.length % POSES.length]}`;
    let left = cfg.sec * 10;
    while (left > 0 && !now) {
      if (id !== run) return;
      if (held) { $('cnt').textContent = ''; await wait(100); continue; }
      if (left % 10 === 0) { $('cnt').textContent = left / 10; beep(left <= 30 ? 880 : 620, .12); }
      await wait(100); left--;
    }
    if (id !== run || !$('cam').videoWidth) { if (id !== run) return; await wait(200); continue; }
    $('cnt').textContent = ''; const f = $('flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); shutter();
    shots.push({ src: grab(1920), clip: ring.slice() }); roll(); await wait(900);
  }
  if (id === run) { await wait(200); if (id === run) openPick(); }
}
$('snap').onclick = () => { if (!stream) return; hold(false); now = true; };
$('pause').onclick = () => hold(!held);
$('undoShot').onclick = () => { shots.pop(); if (stream) { hold(false); loop(++run); } else roll(); };
$('flip').onclick = () => { cfg.front = !cfg.front; keep(); openCam(); };
const sndD = () => { $('snd').textContent = cfg.sound ? '소리 켬' : '소리 끔'; $('snd').setAttribute('aria-pressed', cfg.sound); }; sndD();
$('snd').onclick = () => { cfg.sound = !cfg.sound; keep(); sndD(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && where === 'shoot') hold(true); });

/* ───────── 고르기 ───────── */
function openPick(p = []) {
  picks = p.filter(s => shots.includes(s)); if (!picks.length && shots.length === need()) picks = shots.slice(); show('pick'); const l = L();
  $('grid').replaceChildren(...shots.map((s, i) => { const b = document.createElement('button'); b.append(cropTo(s.src, 320, 320 * l.h / l.w)); b.setAttribute('aria-label', i + 1 + '번째 사진'); b.onclick = () => { const k = picks.indexOf(s); if (k >= 0) picks.splice(k, 1); else if (picks.length < need()) picks.push(s); else return toast(`${need()}장을 모두 골랐어요. 바꾸려면 고른 사진을 먼저 눌러 빼 주세요.`); mark(); }; return b; }));
  mark();
}
function mark() { [...$('grid').children].forEach((b, i) => { const k = picks.indexOf(shots[i]); b.setAttribute('aria-pressed', k >= 0); b.querySelector('em')?.remove(); if (k >= 0) { const e = document.createElement('em'); e.textContent = k + 1; b.append(e); } }); $('pickT').textContent = `${picks.length} / ${need()}장 골랐어요`; $('toDeco').disabled = picks.length !== need(); }
$('auto').onclick = () => { if (shots.length < need()) return toast(`사진이 ${need() - shots.length}장 더 필요해요.`); picks = shots.slice(0, need()); mark(); };
let lastPicks = [];
$('toDeco').onclick = () => { picks.forEach((s, i) => { if (lastPicks[i] !== s) E.crop[i] = { x: 0, y: 0, z: 1, f: 0 }; }); if (lastPicks.length !== picks.length || lastPicks.some((s, i) => s !== picks[i])) hist = []; lastPicks = picks.slice(); openDeco(); };

/* ───────── 꾸미기 ───────── */
const cv = $('cv'), stage = $('stage');
let dirty = true, base = null, raf = 0;
const paint = (b = true) => { dirty = dirty || b; if (!raf) raf = requestAnimationFrame(() => { raf = 0; const l = L(); if (cv.width !== l.W || cv.height !== l.H) { cv.width = l.W; cv.height = l.H; dirty = true; } const g = cv.getContext('2d'); if (dirty || !base) { base = mk(l.W, l.H); drawBase(base.getContext('2d'), E, l, picks.map((_, i) => cellPic(E, picks, i, l))); dirty = false; } g.drawImage(base, 0, 0); drawTop(g, E, l); marks(); }); };
const scale = () => stage.clientWidth / L().W;
function marks() {
  const s = scale(), k = E.stk[selI], d = $('sel'); d.hidden = !k || tab === 'pen' || tab === 'photo';
  if (k) Object.assign(d.style, { width: k.s * s + 'px', height: k.s * s + 'px', left: (k.x - k.s / 2) * s + 'px', top: (k.y - k.s / 2) * s + 'px', transform: `rotate(${k.a}rad)` });
  const c = cells(L())[cur]; $('cell').hidden = tab !== 'photo'; Object.assign($('cell').style, { left: c.x * s + 'px', top: c.y * s + 'px', width: c.w * s + 'px', height: c.h * s + 'px' });
}
const snapH = () => { hist.push(JSON.stringify(E)); if (hist.length > 60) hist.shift(); $('undo').disabled = false; };
$('undo').onclick = () => { if (!hist.length) return; const h = JSON.parse(hist.pop()); if (h.order) { picks = h.order.map(i => shots[i]); lastPicks = picks.slice(); delete h.order; } E = h; selI = -1; sync(); paint(); };
const fit = () => { const b = $('room').getBoundingClientRect(), l = L(), w = Math.min(b.width - 32, (b.height - 24) * l.W / l.H); if (w > 0) { stage.style.width = w + 'px'; stage.style.height = w * l.H / l.W + 'px'; marks(); } };
const ro = new ResizeObserver(() => { if (where === 'deco') fit(); if (where === 'shoot') fitView(); }); ro.observe($('room')); ro.observe($('finder'));

const chip = (box, id, name, c, fn) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; if (c) b.append(c); if (name) b.append(name); b.onclick = fn; box.append(b); return b; };
for (const f of FRAMES) { const c = mk(120, 120), g = c.getContext('2d'); g.save(); g.scale(.6, .6); f.draw(g, 200, 200); g.restore(); g.fillStyle = f.id === 'white' || f.id === 'trees' ? '#ffd3da' : '#fff'; g.globalAlpha = .92; g.fillRect(26, 22, 68, 50); chip($('frames'), f.id, f.name, c, () => { snapH(); E.frame = f.id; sync(); paint(); }); }
for (const k of ORDER) { const i = stkImg[k].cloneNode(); i.alt = STK[k][0]; chip($('sticks'), k, '', i, () => { snapH(); const l = L(), n = E.stk.length; E.stk.push({ k, x: l.W / 2 + (n % 3 - 1) * 60, y: l.H * .4 + (n % 4) * 50, s: l.W * (l.W > 1000 ? .2 : .32), a: 0 }); selI = n; paint(false); }); }
PENS.forEach((c, i) => { const b = chip($('pens'), c, '', null, () => { penC = c; sync(); }); b.style.background = c; b.setAttribute('aria-label', ['흰색', '검정', '빨강', '분홍', '노랑', '초록', '파랑', '보라'][i] + ' 펜'); });
const fontD = seg($('fonts'), FONTS.map(([f, n], i) => [i, `<span style="font-family:'${f}';font-size:18px">${n}</span>`]), () => E.font, v => { snapH(); E.font = v; fontsReady(); });
const fontsReady = async () => { paint(); try { const F = FONTS[E.font]; await document.fonts.load(`${F[2]} 40px "${F[0]}"`, E.cap + today()); } catch (_) {} paint(); };
const TABS = [['frame', '프레임'], ['filter', '필터'], ['photo', '사진'], ['stick', '스티커'], ['pen', '펜'], ['text', '글자']];
for (const [id, n] of TABS) { const b = document.createElement('button'); b.textContent = n; b.id = 't-' + id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'p-' + id); b.onclick = () => { tab = id; sync(); marks(); }; $('tabs').append(b); $('p-' + id).setAttribute('role', 'tabpanel'); }
function sync() {
  for (const [id] of TABS) { $('t-' + id).setAttribute('aria-selected', id === tab); $('p-' + id).hidden = id !== tab; }
  const on = (box, v) => [...$(box).children].forEach(b => b.setAttribute('aria-pressed', b.dataset.id === v)); on('frames', E.frame); on('filters', E.filter); on('pens', penC);
  $('round').checked = E.round; $('bright').value = E.bright; $('cap').value = E.cap; $('date').checked = E.date; $('zoom').value = E.crop[cur].z * 100; $('prevP').disabled = !cur; $('undo').disabled = !hist.length; fontD();
}
function openDeco() {
  show('deco'); cur = 0; selI = -1; dirty = true;
  $('filters').textContent = ''; for (const f of FILTERS) chip($('filters'), f.id, f.name, tone(cropTo(picks[0].src, 120, 120), f, 0), () => { snapH(); E.filter = f.id; sync(); paint(); });
  sync(); fit(); fontsReady();
}
$('backPick').onclick = () => openPick(picks);
// 슬라이더·글자는 한 번 만질 때 한 번만 되돌리기 기록을 남긴다
for (const [id, fn] of [['bright', v => E.bright = +v], ['zoom', v => E.crop[cur].z = v / 100], ['cap', v => E.cap = v]]) { let open = false; $(id).oninput = e => { if (!open) { snapH(); open = true; } fn(e.target.value); if (id === 'cap') fontsReady(); else paint(); }; $(id).onchange = () => open = false; }
$('round').onchange = e => { snapH(); E.round = e.target.checked; paint(); };
$('date').onchange = e => { snapH(); E.date = e.target.checked; fontsReady(); };
$('flipP').onclick = () => { snapH(); E.crop[cur].f ^= 1; paint(); };
$('prevP').onclick = () => { if (!cur) return; const o = JSON.parse(JSON.stringify(E)); o.order = picks.map(p => shots.indexOf(p)); hist.push(JSON.stringify(o)); const a = cur, b = cur - 1;[picks[a], picks[b]] = [picks[b], picks[a]];[E.crop[a], E.crop[b]] = [E.crop[b], E.crop[a]]; lastPicks = picks.slice(); cur = b; sync(); paint(); };
$('wipe').onclick = () => { if (E.pen.length) { snapH(); E.pen = []; paint(false); } };
const drop = () => { if (!E.stk[selI]) return; snapH(); E.stk.splice(selI, 1); selI = -1; paint(false); };
$('del').onclick = drop;

const pts = new Map(); let act = null;
const at = e => { const b = stage.getBoundingClientRect(), s = L().W / b.width; return { x: (e.clientX - b.left) * s, y: (e.clientY - b.top) * s }; };
const pair = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), a: Math.atan2(b.y - a.y, b.x - a.x) }; };
const once = () => { if (act && !act.saved) { snapH(); act.saved = true; } };
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('#del')) return; e.preventDefault(); stage.focus({ preventScroll: true }); if (document.activeElement !== stage) document.activeElement?.blur?.();
  const p = at(e); try { stage.setPointerCapture(e.pointerId); } catch (_) {} pts.set(e.pointerId, p);
  if (e.target.closest('#rot')) { const s = E.stk[selI]; act = { t: 'rot', s, d: Math.hypot(p.x - s.x, p.y - s.y), a: Math.atan2(p.y - s.y, p.x - s.x), s0: s.s, a0: s.a }; return; }
  if (pts.size === 2) { const s = tab === 'photo' ? null : E.stk[selI]; if (tab === 'photo') act = { t: 'pz', ...pair(), z0: E.crop[cur].z, saved: act?.saved }; else if (s && tab !== 'pen') act = { t: 'pinch', s, ...pair(), s0: s.s, a0: s.a, saved: act?.saved }; return; }
  if (pts.size > 2) return;
  if (tab === 'pen') { snapH(); act = { t: 'pen', p: { c: penC, w: +$('thick').value * L().W / 700, p: [Math.round(p.x), Math.round(p.y)] } }; E.pen.push(act.p); return paint(false); }
  if (tab === 'photo') { const i = cells(L()).findIndex(c => p.x >= c.x && p.x <= c.x + c.w && p.y >= c.y && p.y <= c.y + c.h); if (i >= 0) { cur = i; act = { t: 'crop', p, k: { ...E.crop[i] } }; sync(); marks(); } return; }
  selI = -1; for (let i = E.stk.length - 1; i >= 0; i--) { const s = E.stk[i], r = Math.max(s.s / 2, 24 / scale()); if (Math.hypot(p.x - s.x, p.y - s.y) < r) { selI = i; act = { t: 'move', s, dx: s.x - p.x, dy: s.y - p.y }; break; } } marks();
});
stage.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const p = at(e), l = L(); pts.set(e.pointerId, p); if (!act) return; const s = act.s, size = v => clamp(v, l.W * .05, l.W * 1.3);
  if (act.t === 'pen' && pts.size === 1) { act.p.p.push(Math.round(p.x), Math.round(p.y)); return paint(false); }
  if (act.t === 'move') { once(); s.x = clamp(p.x + act.dx, 0, l.W); s.y = clamp(p.y + act.dy, 0, l.H); return paint(false); }
  if (act.t === 'rot') { once(); s.s = size(act.s0 * Math.hypot(p.x - s.x, p.y - s.y) / act.d); s.a = act.a0 + Math.atan2(p.y - s.y, p.x - s.x) - act.a; return paint(false); }
  if (act.t === 'pinch' && pts.size >= 2) { once(); const q = pair(); s.s = size(act.s0 * q.d / act.d); s.a = act.a0 + q.a - act.a; return paint(false); }
  if (act.t === 'pz' && pts.size >= 2) { once(); E.crop[cur].z = clamp(act.z0 * pair().d / act.d, 1, 3); $('zoom').value = E.crop[cur].z * 100; return paint(); }
  if (act.t === 'crop') { once(); const k = E.crop[cur], src = picks[cur].src, z = Math.max(l.w / src.width, l.h / src.height) * k.z, sx = src.width * z - l.w, sy = src.height * z - l.h; if (sx > 1) k.x = clamp(act.k.x - (p.x - act.p.x) * 2 / sx * (k.f ? -1 : 1), -1, 1); if (sy > 1) k.y = clamp(act.k.y - (p.y - act.p.y) * 2 / sy, -1, 1); paint(); }
});
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, e => { pts.delete(e.pointerId); act = null; });
stage.addEventListener('keydown', e => {
  const s = E.stk[selI]; if (!s) return; const m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
  if (m) { snapH(); s.x = clamp(s.x + m[0], 0, L().W); s.y = clamp(s.y + m[1], 0, L().H); } else if (e.key === '+' || e.key === '=') { snapH(); s.s *= 1.1; } else if (e.key === '-') { snapH(); s.s *= .9; } else if ((e.key === 'Delete' || e.key === 'Backspace') && e.target === stage) return drop(); else return; e.preventDefault(); paint(false);
});

/* ───────── 인화 · 저장 ───────── */
let kind = 'one', files = {}, urls = [], clipRun = 0, dl = null, albumKey = null;
const inClaude = !!window.claude?.use;
if (inClaude) window.claude.use('downloads').then(d => dl = d).catch(() => {});
const blobOf = (c, t = 'image/jpeg') => new Promise(r => c.toBlob(r, t, .95));
const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return today().replace(/\./g, '') + '_' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()); };
$('print').onclick = async () => {
  $('print').disabled = true;
  try {
    const c = compose(E, picks, L()); files = { one: await blobOf(c) };
    if (cfg.lay === 'strip') { const d = mk(1200, 1800), g = d.getContext('2d'); g.drawImage(c, 0, 0); g.drawImage(c, 600, 0); files.two = await blobOf(d); }
    urls.forEach(URL.revokeObjectURL); urls = []; show('done'); kinds(); pickKind('one', true); beep(300, .25, 'triangle'); putAlbum(files.one);
  } catch (_) { toast('사진을 만들지 못했어요. 다시 눌러 주세요.'); }
  $('print').disabled = false;
};
const canClip = () => picks.some(p => p.clip.length > 3);
function kinds() { $('kind').textContent = ''; const k = [['one', '사진']]; if (files.two) k.push(['two', '두 줄 인화용']); if (canClip()) k.push(['clip', '움직이는 네컷']); $('kind').hidden = k.length < 2; kindD = seg($('kind'), k, () => kind, v => pickKind(v)); }
let kindD = () => {};
function pickKind(v, anim) {
  kind = v; stopClip(); kindD(); $('save').disabled = false; $('save').textContent = '저장';
  $('tip').textContent = v === 'two' ? '4x6 사이즈로 인화한 뒤 가운데를 자르면 두 장이 돼요.' : v === 'clip' ? '찍기 직전 순간이 담긴 짧은 영상이에요.' : '사진을 길게 눌러서 저장할 수도 있어요.';
  if (v === 'clip') playClip(); else { const i = new Image(); i.alt = '완성된 네컷 사진'; i.src = URL.createObjectURL(files[v]); urls.push(i.src); if (anim) i.className = 'pr'; $('paper').replaceChildren(i); }
  shareD();
}
function shareD() { const f = files[kind]; let ok = false; try { ok = !inClaude && f && navigator.canShare?.({ files: [new File([f], name(f), { type: f.type })] }); } catch (_) {} $('share').hidden = !ok; }
const name = f => `찰칵네컷_${stamp()}.${f.type.includes('mp4') ? 'mp4' : f.type.includes('webm') ? 'webm' : 'jpg'}`;
async function save(f) {
  if (!f) return;
  if (inClaude) { if (!dl) return toast(f.type.startsWith('image') ? '여기서는 사진을 길게 눌러 저장해 주세요.' : '여기서는 영상을 저장할 수 없어요.'); try { await dl.save({ filename: name(f), data: f }); toast('저장했어요.'); } catch (_) { toast('저장하지 않았어요. 사진은 길게 눌러서도 저장할 수 있어요.'); } return; }
  const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = name(f); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('저장했어요. 사진첩이나 다운로드 폴더를 확인해 주세요.');
}
$('save').onclick = () => save(files[kind]);
$('share').onclick = async () => { const f = files[kind]; try { await navigator.share({ files: [new File([f], name(f), { type: f.type })] }); } catch (e) { if (e.name !== 'AbortError') toast('공유하지 못했어요. 저장한 뒤 보내 주세요.'); } };
$('backDeco').onclick = () => { show('deco'); fit(); paint(); };

function stopClip() { clipRun++; }
function playClip() {
  const id = ++clipRun, l = L(), k = l.W > 1000 ? .6 : .9, even = v => Math.round(v * k / 2) * 2, c = mk(even(l.W), even(l.H)), g = c.getContext('2d'), rs = cells(l), F = FILTERS.find(f => f.id === E.filter);
  $('paper').replaceChildren(c); const still = compose({ ...E, pen: [], stk: [] }, picks, l), top = mk(l.W, l.H); drawTop(top.getContext('2d'), E, l);
  const fr = picks.map((p, i) => p.clip.map(q => tone(cropTo(q, rs[i].w / 2, rs[i].h / 2, E.crop[i]), F, E.bright)));
  const paintAt = n => { g.setTransform(c.width / l.W, 0, 0, c.height / l.H, 0, 0); g.drawImage(still, 0, 0); fr.forEach((a, i) => { if (a.length < 2) return; const m = n % (a.length * 2 - 2), j = m < a.length ? m : a.length * 2 - 2 - m; putCell(g, E, rs[i], a[j]); }); g.drawImage(top, 0, 0); };
  let rec = null; const t0 = performance.now();
  paintAt(0);
  if (!files.clip) {
    $('save').disabled = true; $('save').textContent = '영상 만드는 중';
    const type = window.MediaRecorder && c.captureStream && ['video/mp4;codecs=avc1.42E028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
    if (!type) $('save').textContent = '이 브라우저는 영상 저장이 안 돼요';
    else { const st = c.captureStream(24), out = []; rec = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 6e6 }); rec.ondataavailable = e => e.data.size && out.push(e.data); rec.onerror = () => { rec = null; if (id === clipRun) $('save').textContent = '영상을 만들지 못했어요'; }; rec.onstop = () => { st.getTracks().forEach(t => t.stop()); if (id !== clipRun) return; files.clip = new Blob(out, { type: type.split(';')[0] }); $('save').disabled = false; $('save').textContent = '영상 저장'; shareD(); }; rec.start(); }
  } else $('save').textContent = '영상 저장';
  const tick = t => { if (id !== clipRun) { if (rec?.state === 'recording') rec.stop(); return; } paintAt(Math.max(0, (t - t0) / 125 | 0)); if (rec?.state === 'recording' && t - t0 > 5500) rec.stop(); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
}

/* ───────── 사진첩 (IndexedDB, 이 기기에만) ───────── */
const db = new Promise((ok, no) => { try { const r = indexedDB.open('fourcut', 1); r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => ok(r.result); r.onerror = no; } catch (e) { no(e); } }); db.catch(() => {});
const tx = async (m, fn) => { const d = await db; return new Promise((ok, no) => { const t = d.transaction('photos', m), r = fn(t.objectStore('photos')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = no; }); };
let lastSet = null;
async function putAlbum(b) { if (lastSet !== shots) { lastSet = shots; albumKey = Date.now(); } const k = albumKey; try { const buf = await b.arrayBuffer(); await tx('readwrite', s => s.put(buf, k)); } catch (_) {} }
let look = null, albumU = [];
async function drawAlbum() {
  try {
    const [ks, vs] = [await tx('readonly', s => s.getAllKeys()), await tx('readonly', s => s.getAll())]; albumU.forEach(URL.revokeObjectURL); albumU = [];
    $('album').hidden = !ks.length; $('list').replaceChildren(...ks.map((k, i) => { const f = new Blob([vs[i]], { type: 'image/jpeg' }), u = URL.createObjectURL(f), b = document.createElement('button'), m = new Image(); albumU.push(u); m.src = u; m.alt = new Date(k).toLocaleString('ko-KR') + '에 만든 네컷'; b.append(m); b.onclick = () => { look = { k, f }; $('look').querySelector('img').src = u; $('look').showModal(); }; return b; }).reverse());
  } catch (_) { $('album').hidden = true; }
}
$('lookX').onclick = () => $('look').close(); $('lookS').onclick = () => { $('look').close(); save(look.f); };
$('lookD').onclick = async () => { try { await tx('readwrite', s => s.delete(look.k)); } catch (_) {} $('look').close(); drawAlbum(); toast('사진첩에서 지웠어요.'); };
drawAlbum();

if (!inClaude && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
