import * as T from './vendor/three.min.js';
import { MODELS, PAL } from './models.js';
import { LEVELS } from './levels.js';
import { layers, start, settle, clone, moves, won, skip, solve } from './logic.js';

const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const INFO = { cup: { name: '하트 라테', lv: '쉬움' }, tent: { name: '별밤 캠핑', lv: '보통' }, bridge: { name: '한강의 밤', lv: '어려움' } };
const RULE = '<p>지금 층에 필요한 색을 골라 보내세요. 아래층부터 쌓여요.</p><p>아직 필요 없는 색은 대기칸에서 기다려요. 대기칸이 꽉 차서 막히면 실패!</p>';
const IDS = Object.keys(INFO), dark = new Set(['brown', 'pine', 'blue', 'purple']);
const css = c => `--c:${PAL[c][0]};--k:${dark.has(c) ? '#fff' : '#33201c'}`;
let save = { done: {}, mute: false }; try { save = { ...save, ...JSON.parse(localStorage.getItem('memcube') || '{}') }; } catch { }
const keep = () => { try { localStorage.setItem('memcube', JSON.stringify(save)); } catch { } };

// ── 3D ──
const gl = $('gl'), R = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true, preserveDrawingBuffer: false });
const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 1, 400), spin = new T.Group(); scene.add(spin);
scene.add(new T.HemisphereLight('#ffffff', '#8a6a86', 1.75)); const sun = new T.DirectionalLight('#fff1d8', 3); sun.position.set(-20, 34, 22); scene.add(sun);
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .06; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 5, far: 90 });
const MAX = 1600, geo = new T.RoundedBoxGeometry(.98, .98, .98, 1, .12);
const mesh = new T.InstancedMesh(geo, new T.MeshStandardMaterial({ roughness: .42 }), MAX); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; spin.add(mesh);
const floor = new T.Mesh(new T.PlaneGeometry(90, 90), new T.ShadowMaterial({ opacity: .26 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; spin.add(floor);
const ghost = new T.InstancedMesh(new T.BoxGeometry(.8, .16, .8), new T.MeshBasicMaterial({ transparent: true, opacity: .62 }), 700); ghost.frustumCulled = false; spin.add(ghost);
const O = new T.Object3D(), COL = Object.fromEntries(Object.entries(PAL).map(([k, v]) => [k, new T.Color(v[0])]));
let low = 0, vox = [], mid = 0, yaw = .6, tilt = .42, idle = 0, dist = 60, area = [0, 1];
const put = (m, i, x, y, z, s, a = 0) => { O.position.set(x, y - mid, z); O.scale.setScalar(s); O.rotation.set(a, a * .7, 0); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
// ── 효과 ── fx: 큐브별 튀어오름과 번쩍임, parts: 조각, rings: 충격파, body: 모형 전체의 출렁임
const fx = new Map(), WHITE = new T.Color('#fffdf2'), TMP = new T.Color(), NP = 260;
const bits = new T.InstancedMesh(new T.BoxGeometry(.5, .5, .5), new T.MeshStandardMaterial({ roughness: .5 }), NP); bits.frustumCulled = false; scene.add(bits);
const parts = Array.from({ length: NP }, () => ({ life: 0, p: new T.Vector3(), v: new T.Vector3() })); let pi = 0;
parts.forEach((_, i) => { O.scale.setScalar(0); O.updateMatrix(); bits.setMatrixAt(i, O.matrix); bits.setColorAt(i, WHITE); });
const rings = Array.from({ length: 5 }, () => { const m = new T.Mesh(new T.RingGeometry(.86, 1, 72), new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; m.k = 1; spin.add(m); return m; }); let ri = 0;
const air = new T.InstancedMesh(new T.BoxGeometry(.3, .3, .3), new T.MeshBasicMaterial({ transparent: true, opacity: .7 }), 36); air.frustumCulled = false; scene.add(air);
const motes = Array.from({ length: 36 }, (_, i) => [Math.sin(i * 12.99) * 24, (i * 7.31) % 44, -9 - (i * 5.7) % 16, .5 + (i % 5) * .22]);
const AIR = { cup: '#fff6ee', tent: '#ffe58a', bridge: '#fff0c4' };
const body = { y: 0, v: 0, x: 0 };
function spark(x, y, z, c, n, pow) { if (calm) return; for (; n-- > 0;) { const q = parts[pi], a = Math.random() * 6.28, h = Math.random(); q.p.set(x, y, z); q.v.set(Math.cos(a) * pow * (.4 + h), pow * (.7 + Math.random()), Math.sin(a) * pow * (.4 + h)); q.life = q.max = .5 + Math.random() * .5 + pow * .025; q.s = .5 + Math.random() * .8; bits.setColorAt(pi, c); pi = (pi + 1) % NP; } bits.instanceColor.needsUpdate = true; }
function ring(y, size, c = WHITE) { if (calm) return; const m = rings[ri++ % 5]; m.position.y = y - mid; m.k = 0; m.size = size; m.material.color.copy(c); m.visible = true; }
const thud = n => { if (!calm) body.v -= n; };
function effects(dt, now) {
  let dirty = false, col = false;
  for (const [i, f] of fx) { const k = (now - f.t) / f.d, v = vox[i]; if (k < 0) continue; dirty = true;
    if (k >= 1) { put(mesh, i, v[0], v[1], v[2], 1); mesh.setColorAt(i, COL[v[3]]); col = true; fx.delete(i); continue; }
    const q = Math.sin(k * Math.PI) * (1 - k * .5); put(mesh, i, v[0], v[1] + f.hop * q, v[2], 1 + f.amp * q); mesh.setColorAt(i, TMP.copy(COL[v[3]]).lerp(WHITE, f.glow * (1 - k))); col = true; }
  if (dirty) mesh.instanceMatrix.needsUpdate = true; if (col) mesh.instanceColor.needsUpdate = true;
  parts.forEach((q, i) => { if (q.life <= 0) return; q.life -= dt; q.v.y -= 30 * dt; q.p.addScaledVector(q.v, dt); O.position.copy(q.p); O.rotation.set(q.life * 9, q.life * 7, i); O.scale.setScalar(q.life > 0 ? q.s * Math.min(1, q.life / q.max * 2) : 0); O.updateMatrix(); bits.setMatrixAt(i, O.matrix); bits.instanceMatrix.needsUpdate = true; });
  for (const m of rings) if (m.visible) { m.k += dt / .6; if (m.k >= 1) { m.visible = false; continue; } const e = 1 - (1 - m.k) ** 3; m.scale.setScalar(.1 + m.size * e); m.material.opacity = .85 * (1 - m.k); }
  motes.forEach((m, i) => { if (!calm) m[1] = (m[1] + dt * m[3] * 1.4) % 44; O.position.set(m[0] + Math.sin(now * m[3] + i) * 1.2, m[1] - 22, m[2]); O.rotation.set(now * m[3], now * .6, 0); O.scale.setScalar(m[3] * (1 + .4 * Math.sin(now * 3 * m[3] + i))); O.updateMatrix(); air.setMatrixAt(i, O.matrix); }); air.instanceMatrix.needsUpdate = true;
  body.v += (-body.y * 420 - body.v * 17) * dt; body.y = Math.max(-1.6, Math.min(1.6, body.y + body.v * dt));
}
const world = v => new T.Vector3(v[0], v[1] - mid, v[2]).applyMatrix4(spin.matrixWorld);
function load(id) {
  vox = MODELS[id]().sort((a, b) => a[1] - b[1] || Math.atan2(a[2], a[0]) - Math.atan2(b[2], b[0]));
  const h = vox.at(-1)[1]; mid = h / 2; floor.position.y = -mid - .52; fx.clear(); let r = 0; for (const v of vox) r = Math.max(r, Math.hypot(v[0], v[2])); vox.r = r; vox.h = h;
  vox.forEach((v, i) => mesh.setColorAt(i, COL[v[3]])); mesh.instanceColor.needsUpdate = true; mesh.count = vox.length; air.material.color.set(AIR[id]);
}
const showAll = () => { vox.forEach((v, i) => put(mesh, i, v[0], v[1], v[2], 1)); mesh.instanceMatrix.needsUpdate = true; ghost.count = 0; };
function aim() { // 모형을 화면의 빈 영역 가운데에 맞춘다
  const w = innerWidth, h = innerHeight, [t, b] = area, ah = Math.max(120, b - t), f = Math.tan(cam.fov * Math.PI / 360);
  const need = Math.max((vox.h * Math.cos(tilt) + 2 * vox.r * Math.sin(tilt)) / 2 * 1.06 / (f * ah / h), vox.r * 1.05 / (f * Math.min(w, 760) / h));
  dist = need + vox.r * .6; cam.aspect = w / h; cam.setViewOffset(w, h, 0, h / 2 - (t + b) / 2, w, h);
  cam.position.set(0, Math.sin(tilt) * dist, Math.cos(tilt) * dist); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
function fit() { R.setPixelRatio(Math.min(devicePixelRatio, low ? 1.25 : 2)); R.setSize(innerWidth, innerHeight, false); measure(); }
function measure() { const p = !$('play').hidden, end = !$('say').hidden;
  const t = (p ? $('bar') : $('home').querySelector('p')).getBoundingClientRect().bottom + 12;
  const b = (end ? $('say').firstElementChild.offsetTop : (p ? $('need') : $('now')).getBoundingClientRect().top) - 12; // offsetTop은 등장 움직임의 영향을 받지 않는다
  area = [t, b]; aim(); }
addEventListener('resize', fit);
let drag = null;
gl.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; gl.setPointerCapture(e.pointerId); });
gl.addEventListener('pointermove', e => { if (!drag) return; yaw += (e.clientX - drag[0]) * .009; tilt = Math.min(1.25, Math.max(.08, tilt + (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY]; idle = 0; aim(); });
for (const n of ['pointerup', 'pointercancel']) gl.addEventListener(n, () => drag = null);

// ── 소리 ──
let ac; const SC = [0, 2, 4, 7, 9];
function tone(n, len = .12, vol = .08, type = 'triangle', at = 0) { if (save.mute || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = 392 * 2 ** (n / 12); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); }
addEventListener('pointerdown', () => { try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); } catch { } }, true);
function slide(a, b, len, vol, type = 'sine') { if (save.mute || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); }
const buzz = n => { try { if (!save.mute) navigator.vibrate?.(n); } catch { } };
const icon = () => { $('snd').innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/>${save.mute ? '<path d="M16 9.5l5 5M21 9.5l-5 5"/>' : '<path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'}</svg>`; $('snd').setAttribute('aria-pressed', !save.mute); };

// ── 게임 ──
// S.slots의 순서는 들어온 순서, box는 화면에서 앉은 칸
let cur = 'cup', S = null, open = [], left = 0, fly = [], hist = [], undo = 3, hint = 3, over = true, acc = 0, combo = 0, lastPop = 0, session = 0, uid = 0, done = [];
const total = () => vox.length;
function openLayer() { skip(S); open = {}; vox.forEach((v, i) => { if (v[1] === S.y && !vox.on[i]) (open[v[3]] ??= []).push(i); }); for (const c in open) open[c].reverse(); drawGhost(); }
function drawGhost() { let n = 0; for (const c in open) for (const i of open[c]) { const v = vox[i]; if (n >= 700) break; O.scale.setScalar(1); put(ghost, n, v[0], v[1] - .38, v[2], 1); ghost.setColorAt(n++, COL[c]); } ghost.count = n; ghost.instanceMatrix.needsUpdate = true; if (ghost.instanceColor) ghost.instanceColor.needsUpdate = true; }
function begin(id) {
  cur = id; session++; document.body.dataset.t = id; load(id); vox.on = new Uint8Array(total()); vox.forEach((_, i) => put(mesh, i, 0, 0, 0, 0)); mesh.instanceMatrix.needsUpdate = true;
  S = start(layers(vox), LEVELS[id].cols, LEVELS[id].cap); fly = []; done = []; hist = []; undo = hint = 3; over = false; left = total(); acc = 0;
  $('home').hidden = true; $('play').hidden = false; $('play').style.visibility = ''; $('say').hidden = true; $('name').textContent = INFO[id].name; tilt = .5; yaw = .5;
  $('slots').innerHTML = '<div></div>'.repeat(S.cap); openLayer(); hud(); cols(); measure();
}
const ICON = { undo: '<path d="M8.5 5L4 9.5 8.5 14M4 9.5h10a5.5 5.5 0 0 1 0 11h-3"/>', hint: '<path d="M9 17.5h6M10 21h4M8.7 14.5a6.5 6.5 0 1 1 6.6 0c-.4.3-.6.7-.6 1.2v1.8H9.300v-1.800c0-.5-.2-.9-.6-1.200z"/>' };
const tool = (id, name, n) => { const b = $(id); if (b.dataset.n === '' + n) return; b.dataset.n = n; b.setAttribute('aria-label', `${name} ${n}번 남음`); b.innerHTML = `<svg viewBox="0 0 24 24">${ICON[id]}</svg><i>${n}</i>`; };
function hud() {
  $('need').innerHTML = (won(S) ? '' : '필요 ') + Object.entries(S.need[S.y] || {}).filter(e => e[1]).map(([c, n]) => `<span style="${css(c)}"><i></i>${n}</span>`).join('');
  [...$('slots').children].forEach((d, i) => { const l = S.slots.find(l => l.box === i), k = l ? '' + l.id : '';
    if (d.dataset.k !== k) { if (!l && d.dataset.k && !over && !calm) d.animate([{ transform: 'scale(1.3)', background: '#fffaf4' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' }); d.dataset.k = k; d.innerHTML = l ? `<div class="gun" style="${css(l.c)}"></div>` : ''; }
    if (l) { const g = d.firstElementChild; if (g.textContent !== '' + l.n) { g.textContent = l.n; g.setAttribute('aria-label', `${PAL[l.c][1]} ${l.n}개 대기 중`); } g.classList.toggle('fire', !over && can(l)); } });
  $('slots').classList.toggle('warn', S.slots.length >= S.cap - 1 && !S.slots.some(can));
  $('bar').firstElementChild.style.width = 100 * (1 - left / total()) + '%';
  tool('undo', '되돌리기', undo); $('undo').disabled = !undo || !hist.length || over; tool('hint', '힌트', hint); $('hint').disabled = !hint || over;
}
function cols() {
  $('cols').innerHTML = S.cols.map((q, i) => { const r = q.slice(S.ptr[i], S.ptr[i] + 3); return `<button data-i="${i}" ${r.length ? '' : 'disabled'} aria-label="${r.length ? `${i + 1}번 줄 ${PAL[r[0][0]][1]} ${r[0][1]}개 보내기` : '빈 줄'}">${r.map(([c, n]) => `<span class="gun" style="${css(c)}">${n}</span>`).join('')}</button>`; }).join('');
}
const can = l => (S.need[S.y]?.[l.c] || 0) > 0;
const calmNow = () => won(S) || !S.slots.some(can);
let tt; function toast(m) { $('toast').textContent = m; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => $('toast').hidden = true, 1700); }
function send(i) {
  if (over || S.ptr[i] >= S.cols[i].length) return;
  if (S.slots.length >= S.cap) { toast('대기칸이 꽉 찼어요. 잠깐만요!'); return; }
  // 되돌리기용: 쌓이는 중이라도 다 쌓인 뒤의 상태를 저장한다
  const h = settle(clone(S)); hist.push(h);
  const [c, n] = S.cols[i][S.ptr[i]++]; let box = 0; while (S.slots.some(l => l.box === box)) box++;
  const from = $('cols').children[i].firstElementChild.getBoundingClientRect(); S.slots.push({ c, n, box, id: ++uid }); slide(260, 620, .13, .13, 'triangle'); buzz(14); idle = 0; cols(); hud();
  if (calm) return; const g = $('slots').children[box].firstElementChild, to = g.getBoundingClientRect(); // 발사대가 줄에서 대기칸으로 뛰어오른다
  g.animate([{ transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px,${from.top - to.top}px) scale(1.35)` }, { transform: 'translate(0,-12px) scale(1.16)', offset: .7 }, { transform: 'scale(1.12,.85)', offset: .86 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  [...$('cols').children[i].children].forEach((e, k) => e.animate([{ transform: `translateY(${k ? 22 : 56}px) scale(${k ? .7 : .55})` }, { transform: 'translateY(-5px) scale(1.05)', offset: .7 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }));
}
$('cols').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) send(+b.dataset.i); });
$('cols').addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('button'); if (b) send(+b.dataset.i); } }); // 키보드
function restore(h) { // 상태 h에 맞춰 놓인 큐브를 다시 계산
  S = clone(h); fly = []; done = []; fx.clear(); vox.forEach((v, i) => mesh.setColorAt(i, COL[v[3]])); mesh.instanceColor.needsUpdate = true; over = false; const n = {}; left = 0; if (!won(S)) for (const c in S.need[S.y]) n[c] = S.need[S.y][c];
  for (let i = total() - 1; i >= 0; i--) { const v = vox[i]; let on = v[1] < S.y; if (v[1] === S.y) { on = !(n[v[3]] > 0); if (!on) n[v[3]]--; } vox.on[i] = on; if (!on) left++; put(mesh, i, v[0], v[1], v[2], on ? 1 : 0); }
  mesh.instanceMatrix.needsUpdate = true; openLayer(); hud(); cols();
}
$('undo').onclick = () => { if (!undo || !hist.length || over) return; undo--; restore(hist.pop()); tone(-3, .15); };
$('retry').onclick = () => begin(cur);
$('hint').onclick = () => {
  if (!hint || over) return; const r = solve(S, 20000);
  if (r === null) return toast('이대로는 막혀요. 되돌리기를 써 보세요.');
  if (!r) return toast('지금은 길이 잘 안 보여요. 한 수 더 두고 눌러 보세요.');
  if (!r.length) return toast('이제 기다리면 완성돼요!');
  hint--; hud(); $('cols').children[r[0]].classList.add('tip'); toast('반짝이는 발사대를 보내 보세요.');
};
const P = new T.Vector3(), Q = new T.Vector3();
function muzzle(box) { const r = $('slots').children[box].getBoundingClientRect(); P.set((r.left + r.width / 2) / innerWidth * 2 - 1, 1 - (r.top + 8) / innerHeight * 2, .5).unproject(cam).sub(cam.position).normalize().multiplyScalar(dist * .72).add(cam.position); return spin.worldToLocal(P.clone()); }
function shoot(now) { // 색마다 먼저 온 발사대가 한 개씩 쏜다
  const seen = new Set(); let any = false;
  for (const l of S.slots) { if (seen.has(l.c) || !can(l)) continue; seen.add(l.c); const i = open[l.c].pop(); l.n--; S.need[S.y][l.c]--; vox.on[i] = 1; const a = muzzle(l.box); fly.push({ i, a, t: now }); any = true; }
  if (!any) return false;
  S.slots = S.slots.filter(l => l.n); const y = S.y; skip(S); if (S.y !== y) { for (let k = y; k < S.y; k++) done.push({ y: k, t: now + (calm ? 0 : .44) }); openLayer(); } return true;
}
function check() {
  if (won(S)) { if (!fly.length && !done.length) finish(); return; }
  if (!fly.length && calmNow() && !moves(S).length) fail();
}
function tick(dt, now) {
  if (!S || over) return;
  acc += dt; let shot = false; while (acc > .024) { acc -= .024; if (!won(S)) shot = shoot(now) || shot; else acc = 0; }
  if (shot) { drawGhost(); hud(); }
  if (fly.length) {
    let pop = 0; const D = calm ? .01 : .44;
    fly = fly.filter(f => { const k = Math.min(1, (now - f.t) / D), v = vox[f.i], e = k ** 1.25, u = 1 - e, w = 2 * u * e, q = e * e, ay = f.a.y + mid;
      put(mesh, f.i, u * u * f.a.x + (w + q) * v[0], u * u * ay + w * (v[1] + 15) + q * v[1], u * u * f.a.z + (w + q) * v[2], .5 + .5 * e, (1 - k) * 9);
      if (k === 1) { pop++; left--; if (!calm) { fx.set(f.i, { t: now, d: .26, amp: .3, hop: 0, glow: .75 }); if (f.i % 4 === 0) { const p = world(v); spark(p.x, p.y + .5, p.z, COL[v[3]], 2, 5); } } } return k < 1; });
    mesh.instanceMatrix.needsUpdate = true;
    if (pop) thud(Math.min(2.4, pop * .9));
    if (pop && now - lastPop > .05) { combo = now - lastPop > .6 ? 0 : combo + 1; lastPop = now; const s = combo % 15; tone(SC[s % 5] + 12 * (s / 5 | 0), .1, .055); slide(210, 90, .06, .07); if (combo % 4 === 0) buzz(5); }
    if (pop) $('bar').firstElementChild.style.width = 100 * (1 - left / total()) + '%';
  }
  while (done.length && now >= done[0].t) { // 한 층 완성: 가운데서 번지는 물결과 충격파. 큰 층일수록 세다
    const { y } = done.shift(); let n = 0, R0 = 0; vox.forEach((v, i) => { if (v[1] !== y) return; n++; const d = Math.hypot(v[0], v[2]); R0 = Math.max(R0, d); if (!calm) fx.set(i, { t: now + d * .022, d: .42, amp: .12, hop: .9, glow: .9 }); });
    const big = Math.min(1, n / 70); thud(5 + 13 * big); ring(y + .7, R0 + 3 + 5 * big); buzz(12 + 22 * big | 0); slide(170, 42, .22, .12 + .16 * big);
    [0, 4, 7].forEach((t, i) => tone(t + Math.min(12, y), .28, .05, 'triangle', i * .035));
    if (!calm) vox.forEach((v, i) => { if (v[1] === y && Math.hypot(v[0], v[2]) > R0 - 1.6 && i % 4 === 0) { const p = world(v); spark(p.x, p.y + .6, p.z, COL[v[3]], 1, 6 + 4 * big); } });
  }
  check();
}
function say(title, html, btns) { const d = $('say').firstElementChild; d.innerHTML = `<h2>${title}</h2>${html}<div class="row">${btns.map((b, i) => `<button class="go ${b[2] || ''}" data-b="${i}">${b[0]}</button>`).join('')}</div>`; d.onclick = e => { const b = e.target.closest('[data-b]'); if (b) { $('say').hidden = true; measure(); btns[b.dataset.b][1](); } }; $('say').hidden = false; measure(); d.querySelector('.go:last-child').focus({ preventScroll: true }); }
function finish() {
  over = true; save.done[cur] = 1; keep(); ghost.count = 0; party(); [0, 4, 7, 12, 16, 19].forEach((n, i) => tone(n, .5, .09, 'triangle', i * .11)); buzz([30, 50, 60]); cheer = 1; idle = .6; const s = session;
  setTimeout(() => { if (s !== session) return; const nx = IDS[IDS.indexOf(cur) + 1]; $('play').style.visibility = 'hidden'; const off = f => () => { $('play').style.visibility = ''; f(); };
    say(`${INFO[cur].name} 완성!`, `<p>큐브 ${total().toLocaleString()}개를 모두 쌓았어요.</p>`, nx ? [['처음으로', off(home), 'alt'], ['다음 판', off(() => enter(nx))]] : [['한 번 더', off(() => begin(cur)), 'alt'], ['처음으로', off(home)]]); }, calm ? 500 : 2100);
}
function party() { // 완성: 섬광, 아래에서 위로 번지는 물결, 축포 세 번
  slide(200, 36, .5, .34); if (calm) return; const n = performance.now() / 1000, s = session;
  $('flash').animate([{ opacity: .85 }, { opacity: 0 }], { duration: 480, easing: 'ease-out' }); thud(24);
  vox.forEach((v, i) => fx.set(i, { t: n + v[1] * .05 + Math.hypot(v[0], v[2]) * .012, d: .5, amp: .22, hop: 1.1, glow: .8 }));
  const C = Object.values(COL).filter((_, i) => i !== 3 && i !== 10);
  [0, 380, 760].forEach((ms, k) => setTimeout(() => { if (s !== session) return; ring(k * vox.h / 2, vox.r + 10, C[k + 1]); if (k) { thud(9); slide(240, 60, .2, .16); buzz(30); } for (let j = 0; j < 80; j++) spark((k - 1) * 9, vox.h * .1, 4, C[j % C.length], 1, 14 + Math.random() * 9); }, ms));
}
function fail() {
  over = true; slide(220, 55, .5, .2, 'sawtooth'); buzz([60, 40, 120]); hud(); if (!calm) $('play').animate([0, -11, 10, -8, 6, -3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 }); thud(16);
  const b = [['다시 하기', () => begin(cur), hist.length && undo ? 'alt' : '']]; if (hist.length && undo) b.push(['한 수 되돌리기', () => { undo--; restore(hist.pop()); }]);
  say('대기칸이 꽉 찼어요', `<p>${Math.floor(100 * (1 - left / total()))}% 완성했어요. 지금 층에 없는 색은 아껴 두세요.</p>`, b);
}
function enter(id) { begin(id); if (id !== IDS[0] || save.done[id]) return; over = true; $('play').style.visibility = 'hidden'; say('이렇게 쌓아요', RULE, [['쌓기 시작', () => { $('play').style.visibility = ''; over = false; hud(); measure(); }]]); }
function pick(id) { cur = id; document.body.dataset.t = id; load(id); showAll(); for (const b of $('lv').children) b.setAttribute('aria-pressed', b.dataset.id === id); $('now').innerHTML = `${INFO[id].name}<small>${INFO[id].lv}</small>`; measure(); }
function home() { session++; S = null; over = true; fly = []; $('play').hidden = true; $('home').hidden = false; $('say').hidden = true; tilt = .42; idle = 9; cards(); pick(cur); }
const thumb = {};
function cards() { $('lv').innerHTML = IDS.map(id => `<button data-id="${id}" aria-label="${INFO[id].name}, ${INFO[id].lv}${save.done[id] ? ', 완성' : ''}"><img alt="" src="${thumb[id]}">${save.done[id] ? '<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 7"/></svg>' : ''}</button>`).join(''); }
$('lv').onclick = e => { const b = e.target.closest('button'); if (b) pick(b.dataset.id); };
$('go').onclick = () => enter(cur); $('back').onclick = home;
$('snd').onclick = () => { save.mute = !save.mute; keep(); icon(); };

let cheer = 0, prev = 0, sway = 0;
// 느린 기기에서는 그림자 정밀도와 해상도를 스스로 낮춘다
let slow = 0; function pace(dt) { slow = Math.max(0, slow + (dt > .03 ? dt : -dt * 2)); if (slow > 2 && low < 2) { slow = 0; low++; if (low === 1) R.setPixelRatio(Math.min(devicePixelRatio, 1.25)); else { R.shadowMap.enabled = false; sun.castShadow = false; } } }
function frame(ms) {
  const now = ms / 1000, dt = Math.min(.05, now - prev); prev = now; idle += dt;
  tick(dt, now); effects(dt, now); if (!drag && !calm) { if (over && idle > 2.5) { sway += dt; const w = .42 + Math.sin(sway * .6) * .55; yaw = Math.atan2(Math.sin(yaw - w), Math.cos(yaw - w)) * Math.exp(-dt * 3) + w; } else if (!over && idle > 5) yaw += dt * .12; }
  cheer = Math.max(0, cheer - dt / 1.6); const turn = calm ? 0 : (1 - (1 - cheer) ** 3) * -6.283;
  spin.position.y = body.y * .8; spin.scale.set(1 - body.y * .035, 1 + body.y * .07, 1 - body.y * .035);
  spin.rotation.y = yaw + turn; pace(dt); spin.updateMatrixWorld(); R.render(scene, cam); requestAnimationFrame(frame);
}
// 목록 그림은 실제 모형을 찍어서 쓴다
R.setPixelRatio(1); R.setSize(220, 220, false); air.visible = floor.visible = false;
for (const id of IDS) { load(id); showAll(); spin.rotation.y = .6; cam.aspect = 1; cam.clearViewOffset(); const d = Math.max(vox.r * 1.1, vox.h * .62) / Math.tan(cam.fov * Math.PI / 360) + vox.r * .5; cam.position.set(0, Math.sin(.42) * d, Math.cos(.42) * d); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); R.render(scene, cam); thumb[id] = gl.toDataURL(); }
air.visible = floor.visible = true; icon(); home(); fit(); document.fonts?.ready.then(measure); requestAnimationFrame(frame);
window.__cube = { get S() { return S; }, get over() { return over; }, get left() { return left; }, get fly() { return fly.length; }, send, solve, begin };
