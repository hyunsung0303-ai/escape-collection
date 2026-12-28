import * as T from './vendor/three.min.js';
import { MODELS, PAL } from './models.js';
import { LEVELS } from './levels.js';
import { layers, start, settle, clone, moves, won, skip, solve } from './logic.js';

const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const INFO = {
  cup: { name: '첫 만남의 커피', lv: '쉬움', intro: ['7시 30분, 소개팅 날', [['', '지금 층에 필요한 색을 골라 보내세요. 아래층부터 쌓여요.'], ['', '아직 필요 없는 색은 대기칸에서 기다려요. 대기칸이 꽉 차서 막히면 실패!']]],
    end: ['커피가 식는 줄도 몰랐던 날', [['소연', '하트가 예뻐서 못 마시겠어요.'], ['현성', '식으면 아까운데… 그럼 한 잔 더 시킬까요?'], ['소연', '좋아요. 조금 더 있고 싶었거든요.']]] },
  tent: { name: '영월의 별밤', lv: '보통', intro: ['영월, 별이 쏟아지는 밤', [['소연', '자기야, 텐트는 내가 칠게. 자기는 불 좀 피워 줘!'], ['현성', '호텔이었으면 지금쯤 누워 있을 텐데….']]],
    end: ['호텔보다 좋은 밤', [['소연', '봐, 천장이 전부 별이잖아.'], ['현성', '인정. 별 다섯 개짜리 호텔은 가 봤어도 이건 못 세겠다.'], ['소연', '그럼 다음에도 캠핑이다, 자기야?']]] },
  bridge: { name: '한강의 밤', lv: '어려움', intro: ['한강에서 만나', [['현성', '자기야, 오리배 시간당 요금 봤어?'], ['소연', '봤지. 그래서 벌써 표 샀어!']]],
    end: ['달라서 좋은 밤', [['현성', '페달은 나만 밟는 것 같은데?'], ['소연', '나는 야경 담당이잖아. 저기 불빛 좀 봐.'], ['현성', '…그래, 돈값 하네.']]] },
};
const IDS = Object.keys(INFO), dark = new Set(['brown', 'pine', 'blue', 'purple']);
const css = c => `--c:${PAL[c][0]};--k:${dark.has(c) ? '#fff' : '#33201c'}`;
let save = { done: {}, mute: false }; try { save = { ...save, ...JSON.parse(localStorage.getItem('memcube') || '{}') }; } catch { }
const keep = () => { try { localStorage.setItem('memcube', JSON.stringify(save)); } catch { } };

// ── 3D ──
const gl = $('gl'), R = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true, preserveDrawingBuffer: false });
const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 1, 400), spin = new T.Group(); scene.add(spin);
scene.add(new T.HemisphereLight('#ffffff', '#b98f8f', 2.1)); const sun = new T.DirectionalLight('#fff4e0', 2.2); sun.position.set(14, 30, 22); scene.add(sun);
const MAX = 1600, geo = new T.RoundedBoxGeometry(.98, .98, .98, 1, .12);
const mesh = new T.InstancedMesh(geo, new T.MeshLambertMaterial(), MAX); mesh.frustumCulled = false; spin.add(mesh);
const ghost = new T.InstancedMesh(new T.BoxGeometry(.8, .16, .8), new T.MeshBasicMaterial({ transparent: true, opacity: .62 }), 700); ghost.frustumCulled = false; spin.add(ghost);
const O = new T.Object3D(), COL = Object.fromEntries(Object.entries(PAL).map(([k, v]) => [k, new T.Color(v[0])]));
let vox = [], mid = 0, yaw = .6, tilt = .42, idle = 0, dist = 60, area = [0, 1];
const put = (m, i, x, y, z, s) => { O.position.set(x, y - mid, z); O.scale.setScalar(s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
function load(id) {
  vox = MODELS[id]().sort((a, b) => a[1] - b[1] || Math.atan2(a[2], a[0]) - Math.atan2(b[2], b[0]));
  const h = vox.at(-1)[1]; mid = h / 2; let r = 0; for (const v of vox) r = Math.max(r, Math.hypot(v[0], v[2])); vox.r = r; vox.h = h;
  vox.forEach((v, i) => mesh.setColorAt(i, COL[v[3]])); mesh.instanceColor.needsUpdate = true; mesh.count = vox.length;
}
const showAll = () => { vox.forEach((v, i) => put(mesh, i, v[0], v[1], v[2], 1)); mesh.instanceMatrix.needsUpdate = true; ghost.count = 0; };
function aim() { // 모형을 화면의 빈 영역 가운데에 맞춘다
  const w = innerWidth, h = innerHeight, [t, b] = area, ah = Math.max(120, b - t), f = Math.tan(cam.fov * Math.PI / 360);
  const need = Math.max((vox.h * Math.cos(tilt) + 2 * vox.r * Math.sin(tilt)) / 2 * 1.06 / (f * ah / h), vox.r * 1.05 / (f * Math.min(w, 760) / h));
  dist = need + vox.r * .6; cam.aspect = w / h; cam.setViewOffset(w, h, 0, h / 2 - (t + b) / 2, w, h);
  cam.position.set(0, Math.sin(tilt) * dist, Math.cos(tilt) * dist); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
function fit() { R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(innerWidth, innerHeight, false); measure(); }
function measure() { const p = !$('play').hidden, end = !$('say').hidden;
  const t = (p ? $('bar') : $('home').querySelector('p')).getBoundingClientRect().bottom + 12;
  const b = (end ? $('say').firstElementChild : p ? $('need') : $('now')).getBoundingClientRect().top - 12; area = [t, b]; aim(); }
addEventListener('resize', fit);
let drag = null;
gl.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; gl.setPointerCapture(e.pointerId); });
gl.addEventListener('pointermove', e => { if (!drag) return; yaw += (e.clientX - drag[0]) * .009; tilt = Math.min(1.25, Math.max(.08, tilt + (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY]; idle = 0; aim(); });
for (const n of ['pointerup', 'pointercancel']) gl.addEventListener(n, () => drag = null);

// ── 소리 ──
let ac; const SC = [0, 2, 4, 7, 9];
function tone(n, len = .12, vol = .08, type = 'triangle', at = 0) { if (save.mute || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = 392 * 2 ** (n / 12); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); }
addEventListener('pointerdown', () => { try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); } catch { } }, true);
const buzz = n => { try { if (!save.mute) navigator.vibrate?.(n); } catch { } };
const icon = () => { $('snd').innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/>${save.mute ? '<path d="M16 9.5l5 5M21 9.5l-5 5"/>' : '<path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'}</svg>`; $('snd').setAttribute('aria-pressed', !save.mute); };

// ── 게임 ──
// S.slots의 순서는 들어온 순서, box는 화면에서 앉은 칸
let cur = 'cup', S = null, open = [], left = 0, fly = [], hist = [], undo = 3, hint = 3, over = true, acc = 0, combo = 0, lastPop = 0, session = 0;
const total = () => vox.length;
function openLayer() { skip(S); open = {}; vox.forEach((v, i) => { if (v[1] === S.y && !vox.on[i]) (open[v[3]] ??= []).push(i); }); for (const c in open) open[c].reverse(); drawGhost(); }
function drawGhost() { let n = 0; for (const c in open) for (const i of open[c]) { const v = vox[i]; if (n >= 700) break; O.scale.setScalar(1); put(ghost, n, v[0], v[1] - .38, v[2], 1); ghost.setColorAt(n++, COL[c]); } ghost.count = n; ghost.instanceMatrix.needsUpdate = true; if (ghost.instanceColor) ghost.instanceColor.needsUpdate = true; }
function begin(id) {
  cur = id; session++; document.body.dataset.t = id; load(id); vox.on = new Uint8Array(total()); vox.forEach((_, i) => put(mesh, i, 0, 0, 0, 0)); mesh.instanceMatrix.needsUpdate = true;
  S = start(layers(vox), LEVELS[id].cols, LEVELS[id].cap); fly = []; hist = []; undo = hint = 3; over = false; left = total(); acc = 0;
  $('home').hidden = true; $('play').hidden = false; $('play').style.visibility = ''; $('say').hidden = true; $('name').textContent = INFO[id].name; tilt = .5; yaw = .5;
  $('slots').innerHTML = '<div></div>'.repeat(S.cap); openLayer(); hud(); cols(); measure();
}
const ICON = { undo: '<path d="M8.5 5L4 9.5 8.5 14M4 9.5h10a5.5 5.5 0 0 1 0 11h-3"/>', hint: '<path d="M9 17.5h6M10 21h4M8.7 14.5a6.5 6.5 0 1 1 6.6 0c-.4.3-.6.7-.6 1.2v1.8H9.300v-1.800c0-.5-.2-.9-.6-1.200z"/>' };
const tool = (id, name, n) => { const b = $(id); if (b.dataset.n === '' + n) return; b.dataset.n = n; b.setAttribute('aria-label', `${name} ${n}번 남음`); b.innerHTML = `<svg viewBox="0 0 24 24">${ICON[id]}</svg><i>${n}</i>`; };
function hud() {
  $('need').innerHTML = (won(S) ? '' : '필요 ') + Object.entries(S.need[S.y] || {}).filter(e => e[1]).map(([c, n]) => `<span style="${css(c)}"><i></i>${n}</span>`).join('');
  [...$('slots').children].forEach((d, i) => { const l = S.slots.find(l => l.box === i), k = l ? l.c + l.n : ''; if (d.dataset.k !== k) { d.dataset.k = k; d.innerHTML = l ? `<div class="gun" style="${css(l.c)}" aria-label="${PAL[l.c][1]} ${l.n}개 대기 중">${l.n}</div>` : ''; } });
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
  S.slots.push({ c, n, box }); tone(-5, .09, .1, 'square'); buzz(8); idle = 0; cols(); hud();
}
$('cols').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) send(+b.dataset.i); });
$('cols').addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('button'); if (b) send(+b.dataset.i); } }); // 키보드
function restore(h) { // 상태 h에 맞춰 놓인 큐브를 다시 계산
  S = clone(h); fly = []; over = false; const n = {}; left = 0; if (!won(S)) for (const c in S.need[S.y]) n[c] = S.need[S.y][c];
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
  S.slots = S.slots.filter(l => l.n); const y = S.y; skip(S); if (S.y !== y) openLayer(); return true;
}
function check() {
  if (won(S)) { if (!fly.length) finish(); return; }
  if (!fly.length && calmNow() && !moves(S).length) fail();
}
function tick(dt, now) {
  if (!S || over) return;
  acc += dt; let shot = false; while (acc > .024) { acc -= .024; if (!won(S)) shot = shoot(now) || shot; else acc = 0; }
  if (shot) { drawGhost(); hud(); }
  if (fly.length) {
    let pop = 0; const D = calm ? .01 : .38;
    fly = fly.filter(f => { const k = Math.min(1, (now - f.t) / D), v = vox[f.i], e = k * k * (3 - 2 * k), arc = Math.sin(k * Math.PI) * 3.5;
      put(mesh, f.i, f.a.x + (v[0] - f.a.x) * e, f.a.y + mid + (v[1] - f.a.y - mid) * e + arc, f.a.z + (v[2] - f.a.z) * e, .45 + .55 * e); if (k === 1) { pop++; left--; } return k < 1; });
    mesh.instanceMatrix.needsUpdate = true;
    if (pop && now - lastPop > .05) { combo = now - lastPop > .6 ? 0 : combo + 1; lastPop = now; const s = combo % 15; tone(SC[s % 5] + 12 * (s / 5 | 0), .1, .05); if (combo % 4 === 0) buzz(4); }
    if (pop) $('bar').firstElementChild.style.width = 100 * (1 - left / total()) + '%';
  }
  check();
}
const talk = L => L.map(([w, t]) => `<p>${w ? `<b class="${w === '현성' ? 'h' : ''}">${w}</b>` : ''}${t}</p>`).join('');
function say(title, html, btns) { const d = $('say').firstElementChild; d.innerHTML = `<h2>${title}</h2>${html}<div class="row">${btns.map((b, i) => `<button class="go ${b[2] || ''}" data-b="${i}">${b[0]}</button>`).join('')}</div>`; d.onclick = e => { const b = e.target.closest('[data-b]'); if (b) { $('say').hidden = true; measure(); btns[b.dataset.b][1](); } }; $('say').hidden = false; measure(); d.querySelector('.go:last-child').focus({ preventScroll: true }); }
function finish() {
  over = true; save.done[cur] = 1; keep(); ghost.count = 0; [0, 4, 7, 12, 16, 19].forEach((n, i) => tone(n, .5, .09, 'triangle', i * .11)); buzz([30, 50, 60]); cheer = 1; idle = 2.6; const s = session;
  setTimeout(() => { if (s !== session) return; const nx = IDS[IDS.indexOf(cur) + 1], [t, l] = INFO[cur].end; $('play').style.visibility = 'hidden'; const off = f => () => { $('play').style.visibility = ''; f(); };
    say(t, talk(l), nx ? [['처음으로', off(home), 'alt'], ['다음 추억', off(() => enter(nx))]] : [['한 번 더', off(() => begin(cur)), 'alt'], ['처음으로', off(home)]]); }, 900);
}
function fail() {
  over = true; tone(-8, .4, .1, 'sawtooth'); buzz(120); hud();
  const b = [['다시 하기', () => begin(cur), hist.length && undo ? 'alt' : '']]; if (hist.length && undo) b.push(['한 수 되돌리기', () => { undo--; restore(hist.pop()); }]);
  say('대기칸이 꽉 찼어요', `<p>${Math.floor(100 * (1 - left / total()))}% 완성했어요. 지금 층에 없는 색은 아껴 두세요.</p>`, b);
}
function enter(id) { begin(id); const [t, l] = INFO[id].intro; over = true; $('play').style.visibility = 'hidden'; say(t, talk(l), [['쌓기 시작', () => { $('play').style.visibility = ''; over = false; hud(); measure(); }]]); }
function pick(id) { cur = id; document.body.dataset.t = id; load(id); showAll(); for (const b of $('lv').children) b.setAttribute('aria-pressed', b.dataset.id === id); $('now').innerHTML = `${INFO[id].name}<small>${INFO[id].lv}</small>`; measure(); }
function home() { session++; S = null; over = true; fly = []; $('play').hidden = true; $('home').hidden = false; $('say').hidden = true; tilt = .42; idle = 9; cards(); pick(cur); }
const thumb = {};
function cards() { $('lv').innerHTML = IDS.map(id => `<button data-id="${id}" aria-label="${INFO[id].name}, ${INFO[id].lv}${save.done[id] ? ', 완성' : ''}"><img alt="" src="${thumb[id]}">${save.done[id] ? '<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 7"/></svg>' : ''}</button>`).join(''); }
$('lv').onclick = e => { const b = e.target.closest('button'); if (b) pick(b.dataset.id); };
$('go').onclick = () => enter(cur); $('back').onclick = home;
$('snd').onclick = () => { save.mute = !save.mute; keep(); icon(); };

let cheer = 0, prev = 0, sway = 0;
function frame(ms) {
  const now = ms / 1000, dt = Math.min(.05, now - prev); prev = now; idle += dt;
  tick(dt, now); if (!drag && !calm) { if (over && idle > 2.5) { sway += dt; const w = .42 + Math.sin(sway * .6) * .55; yaw = Math.atan2(Math.sin(yaw - w), Math.cos(yaw - w)) * Math.exp(-dt * 3) + w; } else if (!over && idle > 5) yaw += dt * .12; }
  if (cheer > 0) { cheer = Math.max(0, cheer - dt / 1.2); if (!calm) { spin.scale.setScalar(1 + Math.sin(cheer * Math.PI * 3) * .06 * cheer); } } else spin.scale.setScalar(1);
  spin.rotation.y = yaw; spin.updateMatrixWorld(); R.render(scene, cam); requestAnimationFrame(frame);
}
// 목록 그림은 실제 모형을 찍어서 쓴다
R.setPixelRatio(1); R.setSize(220, 220, false);
for (const id of IDS) { load(id); showAll(); spin.rotation.y = .6; cam.aspect = 1; cam.clearViewOffset(); const d = Math.max(vox.r * 1.1, vox.h * .62) / Math.tan(cam.fov * Math.PI / 360) + vox.r * .5; cam.position.set(0, Math.sin(.42) * d, Math.cos(.42) * d); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); R.render(scene, cam); thumb[id] = gl.toDataURL(); }
icon(); home(); fit(); document.fonts?.ready.then(measure); requestAnimationFrame(frame);
window.__cube = { get S() { return S; }, get over() { return over; }, get left() { return left; }, get fly() { return fly.length; }, send, solve, begin };
