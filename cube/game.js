import * as T from './vendor/three.min.js';
import { MODELS, PAL, LIST } from './models.js';
import { LEVELS } from './levels.js';
import { nth, daily, deal } from './endless.js';
import { _, setLang, dress, NAME } from './i18n.js';
import { music } from './music.js';
import * as Share from './share.js';
import { layers, start, settle, clone, moves, won, skip, solve, group, take, ice, stuck } from './logic.js';

const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const info = (names, o) => Object.defineProperty(o, 'name', { get: () => _(...names) }); // 이름은 지금 언어로 읽힌다
const INFO = Object.fromEntries(LIST.map(([id, name, bg, key], i) => [id, info([name, NAME[id]], { bg, key, no: i + 1 })]));
const PAIR = () => _('<p>손을 잡은 친구 둘은 <u>함께</u> 나가요. 둘 다 맨 앞에 와야 하고 대기칸도 두 개가 필요해요.</p><p>막힐 것 같으면 <u>꺼내기</u>로 뒤에 있는 친구를 먼저 데려오거나, <u>칸 +1</u>로 대기칸을 늘리세요.</p>',
  '<p>Friends holding hands leave <u>together</u>. Both must be at the front, and they need two empty slots.</p><p>Feeling stuck? <u>Pull</u> a friend out from behind, or add a slot with <u>Slot +1</u>.</p>');
const BOX = () => _('<p><u>선물 상자</u> 속에는 누가 있는지 몰라요. 맨 앞에 오면 상자가 열리고 색과 숫자가 보여요.</p><p>대기칸을 넉넉히 비워 두고 열어 보세요.</p>',
  '<p>You cannot see who is inside a <u>gift box</u>. It opens when it reaches the front and shows its color and number.</p><p>Keep a few slots free before you open one.</p>');
const COLD = () => _('<p><u>얼음 친구</u>는 꽁꽁 얼어 있어요. 다른 친구를 얼음에 적힌 숫자만큼 보내면 녹아요.</p><p>급하면 <u>꺼내기</u>로 얼음째 데려올 수 있어요.</p>',
  '<p>An <u>ice friend</u> is frozen solid. Send as many other friends as the number on the ice and it melts.</p><p>In a hurry? <u>Pull</u> gets it out, ice and all.</p>');
const KEYS = () => _('<p><u>자물쇠</u>가 걸린 친구는 나갈 수 없어서 그 줄이 막혀요. <u>열쇠를 든 친구</u>를 보내면 자물쇠가 열려요.</p><p>자물쇠가 둘이면 색과 무늬가 같은 열쇠를 찾으세요.</p>',
  '<p>A <u>locked</u> friend cannot leave, so its whole line is stuck. Send the friend <u>holding the key</u> to open the lock.</p><p>Two locks? Match the key with the same color and mark.</p>');
const LENS = () => _('<p>5탄부터는 필요한 색을 알려주지 않아요. 모형을 <u>손으로 돌려</u> 네모 홈의 색을 찾아보세요. 위로 밀면 아래쪽도 보여요.</p><p>못 찾겠으면 <u>돋보기</u>를 쓰세요. 3겹 동안 필요한 색이 보여요. 늘 보고 싶으면 설정에서 켤 수 있어요.</p>',
  '<p>From level 5, the colors you need are hidden. <u>Spin the model</u> and look for the square holes. Swipe up to see it from below.</p><p>Stuck? The <u>Lens</u> shows the colors for 3 layers. You can also keep them on in Settings.</p>');
const RULE = () => _('<p>동물 친구를 누르면 숫자만큼 큐브를 뱉어요. 모형은 가운데부터 한 겹씩 자라요.</p><p>모형에 파인 네모 홈이 지금 필요한 색이에요. 위쪽 <u>필요</u> 줄의 동물을 누르면 그 색 자리만 보여줘요. 아직 필요 없는 친구는 대기칸에서 자요. 대기칸이 꽉 차서 막히면 실패!</p>',
  '<p>Tap an animal friend and it shoots as many cubes as its number. The model grows from the middle, one layer at a time.</p><p>The square holes on the model show the colors you need now. Tap a friend in the <u>Need</u> row to see only its spots. Friends that are not needed yet nap in the waiting slots. If the slots fill up and nobody can move, you lose!</p>');
// 동물 친구: 색마다 귀 모양이 달라 색을 구별하기 어려워도 알아볼 수 있다
const EARS = {
  rabbit: '<ellipse cx="21" cy="13" rx="6.500" ry="13"/><ellipse cx="43" cy="13" rx="6.500" ry="13"/><g class="in"><ellipse cx="21" cy="13" rx="2.800" ry="8"/><ellipse cx="43" cy="13" rx="2.800" ry="8"/></g>',
  cat: '<path d="M8 32L10 7Q11 4 14 6L30 18zM56 32L54 7Q53 4 50 6L34 18z"/><path class="in" d="M13 22l1-10 9 7zM51 22l-1-10-9 7z"/>',
  bear: '<circle cx="13" cy="17" r="9"/><circle cx="51" cy="17" r="9"/><g class="in"><circle cx="13" cy="17" r="4.500"/><circle cx="51" cy="17" r="4.500"/></g>',
  mouse: '<circle cx="12" cy="15" r="12"/><circle cx="52" cy="15" r="12"/><g class="in"><circle cx="12" cy="15" r="7"/><circle cx="52" cy="15" r="7"/></g>',
  dog: '<path d="M17 12Q3 9 2 26Q1 41 9 42Q15 42 18 26zM47 12Q61 9 62 26Q63 41 55 42Q49 42 46 26z"/>',
  fox: '<path d="M5 34L4 5Q4 2 7 4L28 17zM59 34L60 5Q60 2 57 4L36 17z"/><path class="in" d="M9 20L8 10l9 7zM55 20l1-10-9 7z"/>',
  bird: '<path d="M30 18Q16 10 20 1Q30 3 32 12Q34 3 44 1Q48 10 34 18z"/>',
  sheep: '<circle cx="18" cy="17" r="8"/><circle cx="27" cy="12" r="8"/><circle cx="37" cy="12" r="8"/><circle cx="46" cy="17" r="8"/><path d="M8 26q-8 2-6 11q8 1 11-7zM56 26q8 2 6 11q-8 1-11-7z"/>',
  dragon: '<path d="M12 22L15 6L25 16L32 1L39 16L49 6L52 22z"/>',
  frog: '<circle cx="18" cy="16" r="10"/><circle cx="46" cy="16" r="10"/><g fill="#fff"><circle cx="18" cy="15" r="5.500"/><circle cx="46" cy="15" r="5.500"/></g><g fill="#2a1626"><circle cx="18" cy="15" r="2.800"/><circle cx="46" cy="15" r="2.800"/></g>',
  unicorn: '<path d="M10 26L12 9Q22 12 24 20zM54 26L52 9Q42 12 40 20z"/><path fill="#ffe08a" d="M26 19L32-4L38 19z"/><path stroke="#d9a53a" stroke-width="2" d="M28.500 11l6-3M27 17l9-4"/>',
  koala: '<circle cx="9" cy="22" r="11"/><circle cx="55" cy="22" r="11"/><g class="in"><circle cx="9" cy="22" r="6.500"/><circle cx="55" cy="22" r="6.500"/></g>',
  chick: '<path d="M32 17Q22 8 27 4Q31 4 32 9Q34 1 39 3Q42 8 32 17z"/>',
};
const pal = (c, n) => `<svg class="pal" viewBox="0 0 64 66" style="${css(c)}" aria-hidden="true"><g class="ear">${EARS[PAL[c][2]]}</g><ellipse class="lo" cx="32" cy="41" rx="29" ry="24"/><ellipse class="bd" cx="32" cy="38" rx="29" ry="23.500"/><ellipse class="hi" cx="32" cy="23" rx="17" ry="5"/><g class="aw"><circle cx="19" cy="31" r="3.600"/><circle cx="45" cy="31" r="3.600"/><g fill="#fff"><circle cx="20.200" cy="29.800" r="1.200"/><circle cx="46.200" cy="29.800" r="1.200"/></g></g><path class="zz" d="M15 31q4 3.500 8 0M41 31q4 3.500 8 0"/>${PAL[c][2] === 'chick' ? '<path class="bk" d="M27 30h10l-5 6z"/>' : '<path class="mo" d="M28 32q2 2.500 4 0q2 2.500 4 0"/>'}<ellipse class="op" cx="32" cy="32" rx="6" ry="5"/><text x="32" y="56">${n}</text></svg>`;
const GIFT = '<svg class="pal gift" viewBox="0 0 64 66" aria-hidden="true"><rect x="7" y="25" width="50" height="37" rx="7" fill="#e9d3b4"/><rect x="7" y="49" width="50" height="13" rx="7" fill="#cfae86"/><rect x="3" y="15" width="58" height="15" rx="6" fill="#fff4e2"/><path d="M32 15C22 15 15 11 18 5s13 1 14 10c1-9 11-16 14-10s-4 10-14 10z" fill="#ff5b86" stroke="#2a1626" stroke-width="2" stroke-linejoin="round"/><text x="32" y="56">?</text></svg>';
// 얼음, 열쇠, 자물쇠는 동물 위에 겹쳐 그린다. 열쇠 번호는 색과 무늬(동그라미, 네모) 둘 다로 구별된다
const FROST = (n, c) => `<svg class="pal top" viewBox="0 0 64 66" aria-hidden="true"><path d="M6 20L16 7l32-1 11 14 1 32-9 10-38 1-9-12z" fill="#bfeaff" fill-opacity=".34" stroke="#eafaff" stroke-width="3" stroke-linejoin="round"/><path d="M13 27l10-13M13 37l17-22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="50" cy="13" r="13" fill="#1f7fc4" stroke="#fff" stroke-width="2.500"/><text class="sm" x="50" y="20">${n}</text><text x="32" y="56">${c}</text></svg>`;
const TINT = v => v === 1 ? '#ffc93c' : '#5fe0c8', MARK = (v, x, y) => v === 1 ? `<circle cx="${x}" cy="${y}" r="3.600" fill="#2a1626"/>` : `<rect x="${x - 3.500}" y="${y - 3.500}" width="7" height="7" fill="#2a1626"/>`;
const KEY = v => `<svg class="pal top" viewBox="0 0 64 66" aria-hidden="true"><g stroke="#2a1626" stroke-width="2.500" stroke-linejoin="round" fill="${TINT(v)}"><path d="M50 12h5v13h6v5h-6v4h-5z"/><circle cx="52.500" cy="6" r="9.500"/></g>${MARK(v, 52.5, 6)}</svg>`;
const LOCK_ = (v, c) => `<svg class="pal top" viewBox="0 0 64 66" aria-hidden="true"><g stroke="#2a1626" stroke-width="9" stroke-linecap="round"><path d="M4 30L60 58M60 30L4 58"/></g><g stroke="#c9ccd8" stroke-width="5" stroke-linecap="round" stroke-dasharray="5 7"><path d="M4 30L60 58M60 30L4 58"/></g><path d="M25 12V6a7 7 0 0 1 14 0v6" fill="none" stroke="#2a1626" stroke-width="8"/><path d="M25 12V6a7 7 0 0 1 14 0v6" fill="none" stroke="#e8eaf2" stroke-width="4"/><rect x="18.500" y="10" width="27" height="21" rx="5" fill="${TINT(v)}" stroke="#2a1626" stroke-width="2.500"/>${MARK(v, 32, 20.5)}<text x="32" y="56">${c}</text></svg>`;
const extra = e => e[3] === 2 ? ice(S, e) ? FROST(ice(S, e), e[1]) : '' : e[3] === 3 ? KEY(e[4]) : e[3] === 4 && stuck(S, e) ? LOCK_(e[4], e[1]) : '';
const IDS = Object.keys(INFO), dark = new Set(['brown', 'navy', 'blue', 'purple', 'red']);
const css = c => `--c:${PAL[c][0]};--k:${dark.has(c) ? '#fff' : '#33201c'}`;
let save = { done: {}, bgm: true, sfx: true, vib: true, fast: false }, old = null; try { old = localStorage.getItem('memcube'); save = { ...save, ...JSON.parse(old || '{}') }; } catch { }
if (save.mute) save.bgm = save.sfx = save.vib = false; delete save.mute; // 옛 음소거 기록을 새 설정으로 옮긴다
save.lang ??= old ? 'ko' : 'en'; // 영어가 기본. 언어 선택이 생기기 전부터 하던 사람은 한국어를 그대로 쓴다
const speak = () => { setLang(save.lang); dress(); }; speak();
const keep = () => { try { localStorage.setItem('memcube', JSON.stringify(save)); } catch { } };

// ── 3D ──
const gl = $('gl'), R = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true, preserveDrawingBuffer: false });
const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 1, 400), spin = new T.Group(); scene.add(spin);
scene.add(new T.HemisphereLight('#ffffff', '#8a6a86', 1.75)); const sun = new T.DirectionalLight('#fff1d8', 3); sun.position.set(-20, 34, 22); scene.add(sun);
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .06; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 5, far: 90 });
const MAX = 2600, geo = new T.RoundedBoxGeometry(.98, .98, .98, 1, .12);
const mesh = new T.InstancedMesh(geo, new T.MeshStandardMaterial({ roughness: .42 }), MAX); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; spin.add(mesh);
const floor = new T.Mesh(new T.PlaneGeometry(90, 90), new T.ShadowMaterial({ opacity: .26 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; spin.add(floor);
// 붙을 자리 표시. ghost: 면에 파인 네모 홈, behind: 색 하나만 볼 때 모형에 가려져 흐리게 비치는 홈. 무늬는 그림 파일 없이 셰이더로 그린다
const mark = (geo, code, opt) => { const t = new T.MeshBasicMaterial(opt); t.defines = { USE_UV: '' }; t.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nvec2 q = vUv - .5;\n' + code); }; const m = new T.InstancedMesh(geo, t, 1000); m.frustumCulled = false; m.count = 0; spin.add(m); return m; };
const HOLE = `float o = length(max(abs(q) - .3, 0.)) - .18; if (o > 0.) discard;
float n = length(max(abs(q) - .225, 0.)) - .08, w = max(fwidth(q.x) + fwidth(q.y), .004) * .7; vec3 c = diffuseColor.rgb;
vec3 deep = c * mix(.12, .03, smoothstep(.23, .26, max(q.y, -q.x)));
diffuseColor.rgb = mix(deep, c, smoothstep(-w, w, n)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .97, .88), smoothstep(-.024 - w, -.024 + w, o) * .75);`;
const PLATE = new T.PlaneGeometry(.94, .94), ghost = mark(PLATE, HOLE, { side: T.DoubleSide }), behind = mark(PLATE, HOLE, { side: T.DoubleSide, transparent: true, depthWrite: false, opacity: .55, depthFunc: 6 }); // 6: 앞이 가려진 곳에만 그린다
let focus = null, target = null; // focus: 그 색 자리만 볼 때의 색, target: 그때 저절로 돌아갈 [좌우, 위아래] 각도
const O = new T.Object3D(), COL = Object.fromEntries(Object.entries(PAL).map(([k, v]) => [k, new T.Color(v[0])]));
let low = 0, vox = [], mid = 0, yaw = .6, tilt = .42, dist = 60, area = [0, 1];
const put = (m, i, x, y, z, s, a = 0) => { O.position.set(x, y - mid, z); O.scale.setScalar(s); O.rotation.set(a, a * .7, 0); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
const NT = 90, tails = new T.InstancedMesh(new T.BoxGeometry(.42, .42, 1), new T.MeshBasicMaterial({ transparent: true, opacity: .62, depthWrite: false }), NT); tails.frustumCulled = false; spin.add(tails);
{ O.scale.setScalar(0); O.updateMatrix(); for (let i = 0; i < NT; i++) { tails.setMatrixAt(i, O.matrix); tails.setColorAt(i, new T.Color('#fff')); } tails.count = 0; }
// ── 효과 ── fx: 큐브별 튀어오름과 번쩍임, parts: 조각, rings: 충격파, body: 모형 전체의 출렁임
const fx = new Map(), WHITE = new T.Color('#fffdf2'), TMP = new T.Color(), NP = 260;
const bits = new T.InstancedMesh(new T.BoxGeometry(.5, .5, .5), new T.MeshStandardMaterial({ roughness: .5 }), NP); bits.frustumCulled = false; scene.add(bits);
const parts = Array.from({ length: NP }, () => ({ life: 0, p: new T.Vector3(), v: new T.Vector3() })); let pi = 0;
parts.forEach((_, i) => { O.scale.setScalar(0); O.updateMatrix(); bits.setMatrixAt(i, O.matrix); bits.setColorAt(i, WHITE); });
const rings = Array.from({ length: 5 }, () => { const m = new T.Mesh(new T.RingGeometry(.86, 1, 72), new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; m.k = 1; spin.add(m); return m; }); let ri = 0;
const air = new T.InstancedMesh(new T.BoxGeometry(.3, .3, .3), new T.MeshBasicMaterial({ transparent: true, opacity: .7 }), 36); air.frustumCulled = false; scene.add(air);
const motes = Array.from({ length: 36 }, (_, i) => [Math.sin(i * 12.99) * 24, (i * 7.31) % 44, -9 - (i * 5.7) % 16, .5 + (i % 5) * .22]);
const body = { y: 0, v: 0, x: 0 };
function spark(x, y, z, c, n, pow) { if (calm) return; for (; n-- > 0;) { const q = parts[pi], a = Math.random() * 6.28, h = Math.random(); q.p.set(x, y, z); q.v.set(Math.cos(a) * pow * (.4 + h), pow * (.7 + Math.random()), Math.sin(a) * pow * (.4 + h)); q.life = q.max = .5 + Math.random() * .5 + pow * .025; q.s = .5 + Math.random() * .8; bits.setColorAt(pi, c); pi = (pi + 1) % NP; } bits.instanceColor.needsUpdate = true; }
function ring(y, size, c = WHITE) { if (calm) return; const m = rings[ri++ % 5]; m.position.y = y - mid; m.k = 0; m.size = size; m.material.color.copy(c); m.visible = true; }
const thud = n => { if (!calm) body.v -= n; };
function effects(dt, now) {
  let dirty = false, col = false;
  for (const [i, f] of fx) { const k = (now - f.t) / f.d, v = vox[i]; if (k < 0) continue; dirty = true;
    if (k >= 1) { put(mesh, i, v[0], v[1], v[2], 1); mesh.setColorAt(i, COL[v[3]]); col = true; fx.delete(i); continue; }
    const q = Math.sin(k * Math.PI) * (1 - k * .5), g = 1 + f.hop * q / (Math.hypot(v[0], v[1], v[2]) || 1); put(mesh, i, v[0] * g, v[1] * g, v[2] * g, 1 + f.amp * q); mesh.setColorAt(i, TMP.copy(COL[v[3]]).lerp(WHITE, f.glow * (1 - k))); col = true; }
  if (dirty) mesh.instanceMatrix.needsUpdate = true; if (col) mesh.instanceColor.needsUpdate = true;
  parts.forEach((q, i) => { if (q.life <= 0) return; q.life -= dt; q.v.y -= 30 * dt; q.p.addScaledVector(q.v, dt); O.position.copy(q.p); O.rotation.set(q.life * 9, q.life * 7, i); O.scale.setScalar(q.life > 0 ? q.s * Math.min(1, q.life / q.max * 2) : 0); O.updateMatrix(); bits.setMatrixAt(i, O.matrix); bits.instanceMatrix.needsUpdate = true; });
  for (const m of rings) if (m.visible) { m.k += dt / .6; if (m.k >= 1) { m.visible = false; continue; } const e = 1 - (1 - m.k) ** 3; m.scale.setScalar(.1 + m.size * e); m.material.opacity = .85 * (1 - m.k); }
  motes.forEach((m, i) => { if (!calm) m[1] = (m[1] + dt * m[3] * 1.4) % 44; O.position.set(m[0] + Math.sin(now * m[3] + i) * 1.2, m[1] - 22, m[2]); O.rotation.set(now * m[3], now * .6, 0); O.scale.setScalar(m[3] * (1 + .4 * Math.sin(now * 3 * m[3] + i))); O.updateMatrix(); air.setMatrixAt(i, O.matrix); }); air.instanceMatrix.needsUpdate = true;
  body.v += (-body.y * 420 - body.v * 17) * dt; body.y = Math.max(-1.6, Math.min(1.6, body.y + body.v * dt));
}
const world = v => new T.Vector3(v[0], v[1] - mid, v[2]).applyMatrix4(spin.matrixWorld);
function load(id) {
  vox = MODELS[id]().sort((a, b) => a[4] - b[4] || Math.atan2(a[2], a[0]) - Math.atan2(b[2], b[0]));
  mid = 0; fx.clear(); let r = 0, h = 0; vox.ext = []; // ext[겹] = 그 겹까지의 반지름과 높이
  for (const v of vox) { r = Math.max(r, Math.hypot(v[0], v[2])); h = Math.max(h, Math.abs(v[1]) * 2 + 1); vox.ext[v[4]] = [r, h]; } vox.r = r; vox.h = h; floor.position.y = -h / 2 - .1;
  vox.forEach((v, i) => mesh.setColorAt(i, COL[v[3]])); mesh.instanceColor.needsUpdate = true; mesh.count = vox.length;
  // 자석판이 붙을 면: 먼저 놓이는 안쪽 이웃 쪽을 고른다
  const at = new Map(vox.map((v, i) => [v[0] + ',' + v[1] + ',' + v[2], i]));
  for (const v of vox) { v.d = null; for (const j of [0, 1, 2].sort((a, b) => Math.abs(v[b]) - Math.abs(v[a]))) for (const g of [-Math.sign(v[j]) || 1, Math.sign(v[j]) || -1]) { if (v.d) break; const q = [v[0], v[1], v[2]]; q[j] += g; const o = vox[at.get(q.join())]; if (o && o[4] < v[4]) v.d = [j, g]; } }
}
const TIERN = [['쉬움', 'Easy'], ['보통', 'Normal'], ['어려움', 'Hard']], dealt = id => deal(id, INFO[id].no, INFO[id].day), difOf = id => LEVELS[id] && INFO[id] ? dealt(id).d ?? 1 : 1, tierTag = id => `<b class="tier t${difOf(id)}">${_(...TIERN[difOf(id)])}</b>`;
const DIM = new T.Color('#2b2140'), known = id => id === IDS[0] || starOf(id) > 0, got = () => IDS.filter(id => save.done[id]).length;
// 늘 지금보다 앞의 판이 남아 있게 채워 둔다. 그래서 끝이 없다
// 새 모형이 늘면 색다른 판의 번호가 뒤로 밀린다. 이미 깬 판은 진열장에서 사라지지 않게 그 자리까지 늘린다
const lost = () => IDS.length < 900 && Object.keys(save.done).some(id => save.done[id] && id.includes('~') && !INFO[id]);
function grow() { while (IDS.length < got() + 12 || lost()) { const [id, name, bg, key] = nth(IDS.length - LIST.length); INFO[id] = info(name, { bg, key, no: IDS.length + 1 }); IDS.push(id); } }
grow();
// 오늘의 큐브: 판 이름은 day-20261228, 별은 save.days에 날짜별로 남는다
const dayOf = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(); };
const dayId = () => { const day = dayOf(), [id, name, bg, key] = daily(day); INFO[id] ??= info(name, { bg, key, day }); return id; }, dayName = day => { const m = Math.floor(day / 100) % 100, d = day % 100; return _(`${m}월 ${d}일`, `${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m - 1]} ${d}`); }, st_ = n => `${n} star${n > 1 ? 's' : ''}`, cn = c => _(PAL[c][1], c === 'wood' ? 'tan' : c);
const streak = () => { const D = save.days || {}; let n = 0, b = D[dayOf()] ? 0 : 1; while (D[dayOf(b)]) { n++; b++; } return n; };
const unlocked = id => INFO[id].no <= got() + 3 || !!save.done[id]; // 막혀도 두 판 앞까지는 먼저 해 볼 수 있다
const theme = id => { document.documentElement.style.setProperty('--bg', INFO[id].bg); document.documentElement.style.setProperty('--key', INFO[id].key); };
const paint = hide => { vox.forEach((v, i) => mesh.setColorAt(i, hide ? DIM : COL[v[3]])); mesh.instanceColor.needsUpdate = true; };
const showAll = () => { tails.count = 0; vox.forEach((v, i) => put(mesh, i, v[0], v[1], v[2], 1)); mesh.instanceMatrix.needsUpdate = true; ghost.count = behind.count = 0; look(null); };
let view = [10, 20]; // 카메라가 담는 크기. 모형이 자랄수록 뒤로 물러난다
function zoom(dt) { const [r, h] = S && !over && !won(S) ? vox.ext[S.y].map((n, i) => n + (i ? 2 : 1.2)) : [vox.r, vox.h], k = calm ? 1 : 1 - Math.exp(-dt * 2.6); if (Math.abs(r - view[0]) + Math.abs(h - view[1]) < .02) return; view[0] += (r - view[0]) * k; view[1] += (h - view[1]) * k; aim(); }
function aim() { // 모형을 화면의 빈 영역 가운데에 맞춘다
  const w = innerWidth, h = innerHeight, [t, b] = area, ah = Math.max(120, b - t), f = Math.tan(cam.fov * Math.PI / 360);
  const need = Math.max((view[1] * Math.cos(tilt) + 2 * view[0] * Math.abs(Math.sin(tilt))) / 2 * 1.06 / (f * ah / h), view[0] * 1.08 / (f * Math.min(w, 760) / h));
  dist = need + view[0] * .6; cam.aspect = w / h; cam.setViewOffset(w, h, 0, h / 2 - (t + b) / 2, w, h);
  cam.position.set(0, Math.sin(tilt) * dist, Math.cos(tilt) * dist); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
function fit() { R.setPixelRatio(Math.min(devicePixelRatio, low ? 1.25 : 2)); R.setSize(innerWidth, innerHeight, false); measure(); }
function measure() { const p = !$('play').hidden, end = !$('say').hidden && !$('say').classList.contains('mid');
  const t = (p ? $('bar') : $('home').querySelector('p')).getBoundingClientRect().bottom + 12;
  const b = (end ? $('say').firstElementChild.offsetTop : (p ? $('need') : $('now')).getBoundingClientRect().top) - 12; // offsetTop은 등장 움직임의 영향을 받지 않는다
  area = [t, b]; aim(); }
addEventListener('resize', () => { if (!$('shelf').hidden) return; fit(); if (S && !$('play').hidden) rope(); });
let drag = null;
gl.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; spinV = 0; gl.setPointerCapture(e.pointerId); });
gl.addEventListener('pointermove', e => { if (!drag) return; const dx = (e.clientX - drag[0]) * .009; yaw += dx; spinV = Math.max(-5, Math.min(5, spinV * .6 + dx * 24)); tilt = Math.min(1.25, Math.max(-.9, tilt + (e.clientY - drag[1]) * .006)); target = null; drag = [e.clientX, e.clientY]; aim(); });
for (const n of ['pointerup', 'pointercancel']) gl.addEventListener(n, () => drag = null);

// ── 소리 ──
let ac; const SC = [0, 2, 4, 7, 9];
function tone(n, len = .12, vol = .08, type = 'triangle', at = 0) { if (!save.sfx || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = 392 * 2 ** (n / 12); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); }
let bgm = null; const tune = () => { if (ac && (bgm || save.bgm)) (bgm ??= music(ac)).set(save.bgm); };
addEventListener('pointerdown', () => { try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); tune(); } catch { } }, true);
document.addEventListener('visibilitychange', () => { if (ac) (document.hidden ? ac.suspend() : ac.resume()).catch(() => { }); if (!document.hidden && !$('home').hidden) today(); }); // 화면을 벗어나면 음악도 멈춘다
function slide(a, b, len, vol, type = 'sine') { if (!save.sfx || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); }
const buzz = n => { try { if (save.vib) navigator.vibrate?.(n); } catch { } };

// ── 게임 ──
// S.slots의 순서는 들어온 순서, box는 화면에서 앉은 칸
let cur = IDS[0], base = cur, paused = false, S = null, open = [], left = 0, fly = [], hist = [], undo = 3, hint = 3, pick = 2, more = 1, lens = 3, lit = 0, gift = 0, chain = 0, picking = false, over = true, acc = 0, combo = 0, lastPop = 0, session = 0, uid = 0, done = [];
const total = () => vox.length;
function openLayer() { skip(S); open = {}; vox.forEach((v, i) => { if (v[4] === S.y && !vox.on[i]) (open[v[3]] ??= []).push(i); }); for (const c in open) open[c].reverse(); look(null); drawGhost(); }
// 다음 자리의 면에 파인 네모 홈. out: 홈이 바라보는 [축, 방향]. 닿는 면이 없는 자리는 바깥을 보고 떠 있다
const FZ = new T.Vector3(0, 0, 1), AX = new T.Vector3(), out = v => { if (v.d) return [v.d[0], -v.d[1]]; const j = [0, 1, 2].sort((a, b) => Math.abs(v[b]) - Math.abs(v[a]))[0]; return [j, Math.sign(v[j]) || 1]; };
function drawGhost() {
  let n = 0; for (const c in open) { if (focus && c !== focus) continue; for (const i of open[c]) { const v = vox[i], [j, g] = out(v); if (n >= 1000) break;
    O.position.set(v[0], v[1] - mid, v[2]); O.scale.setScalar(1); if (v.d) O.position.setComponent(j, O.position.getComponent(j) - g * .475); O.quaternion.setFromUnitVectors(FZ, AX.set(0, 0, 0).setComponent(j, g)); O.updateMatrix(); for (const m of [ghost, behind]) { m.setMatrixAt(n, O.matrix); m.setColorAt(n, COL[c]); } n++; } }
  ghost.count = n; behind.count = focus ? n : 0;
  for (const m of [ghost, behind]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
}
// 색 하나만 보기: 모형을 어둡게 하고 그 색 자리만 남긴다. 그 자리가 가장 많이 보이는 쪽으로 저절로 돈다
function look(c) {
  if (focus === c) return; focus = c; mesh.material.color.set(c ? '#8b8494' : '#ffffff'); target = c ? best(c) : tilt < .08 ? [yaw, .38] : null; for (const e of $('need').children) if (e.dataset.c) chip(e);
}
const chip = e => { const on = e.dataset.c === focus; e.setAttribute('aria-pressed', on); e.classList.toggle('off', !!focus && !on); };
function best(c) {
  const all = open[c] || [], some = all.filter((_, i) => i % Math.ceil(all.length / 24) === 0), at = new Set(); vox.forEach((v, i) => { if (vox.on[i]) at.add(v[0] + ',' + v[1] + ',' + v[2]); }); let top = -1, to = [yaw, tilt];
  for (const t of [.38, .9, -.5]) for (let k = 0; k < 16; k++) { const a = yaw + (k > 8 ? k - 16 : k) * Math.PI / 8, d = [-Math.sin(a) * Math.cos(t), Math.sin(t), Math.cos(a) * Math.cos(t)]; let n = 0;
    for (const i of some) { const v = vox[i], [j, g] = out(v), up = d[j] * g; if (up < .3) continue; let r = 1; for (; r < 30; r += .5) if (at.has([0, 1, 2].map(j => Math.round(v[j] + d[j] * r)).join())) break; if (r >= 30) n += up; }
    n -= Math.abs(a - yaw) * .03 + (t === .38 ? 0 : some.length * .12); if (n > top) { top = n; to = [a, t]; } }
  return to;
}
// 하던 판 저장: 탭할 때마다 '다 쌓인 뒤의 상태'를 판별로 남긴다. ver는 레벨이 바뀌면 달라져서 옛 기록을 버리게 한다
const slot = id => 'memcube-run-' + id, ver = id => { let h = 7; for (const c of JSON.stringify(LEVELS[id])) h = h * 31 + c.charCodeAt() | 0; return h; };
const drop = id => { try { localStorage.removeItem(slot(id)); } catch { } };
function stash() {
  if (!S || !S.touched && !hist.length) return; const t = clone(S); settle(t); let rest = 0; t.need.forEach(o => { for (const c in o) rest += o[c]; });
  const thin = o => ({ need: o.need, y: o.y, cols: o.cols, ptr: o.ptr, slots: o.slots, sent: o.sent, pick: o.pick });
  try { localStorage.setItem(slot(cur), JSON.stringify({ v: ver(cur), s: thin(t), cap: S.cap, undo, hint, pick, more, lens, lit, gift, hist: undo ? hist.slice(-undo).map(thin) : [], pct: Math.floor(100 * (1 - rest / total())) })); if (!INFO[cur].day) { save.last = cur; keep(); } } catch { }
}
function kept(id) { try { const o = JSON.parse(localStorage.getItem(slot(id))); if (!o) return null; if (o.v === ver(id)) return o; drop(id); } catch { } return null; }
function resume(id) {
  const o = kept(id); begin(id); if (!o) return; ({ undo, hint, more, lens = 3, lit = 0, gift = 0 } = o); hist = o.hist; S.touched = true;
  $('slots').innerHTML = '<div></div>'.repeat(o.cap); S.cap = o.cap; for (const h of [o.s, ...hist]) for (const l of h.slots) uid = Math.max(uid, l.id); restore({ ...o.s, pick: o.pick }); view = [...vox.ext[Math.min(S.y, vox.ext.length - 1)]]; measure();
}
// 별: 아이템을 안 쓰면 3개, 두 번까지 2개, 그보다 많으면 1개. 별이 생기기 전에 깬 판은 1개로 친다
// 연승으로 받은 선물은 아이템으로 치지 않는다
const up0 = n => Math.max(0, n), used = () => up0(3 - undo) + up0(3 - hint) + 2 - pick + (gift > 2 ? 0 : 1 - more) + up0(3 - lens), stars = () => used() === 0 ? 3 : used() < 3 ? 2 : 1, starOf = id => INFO[id].day ? save.days?.[INFO[id].day] || 0 : save.done[id] ? save.star?.[id] || 1 : 0;
const starRow = n => `<span class="star" role="img" aria-label="${_(`별 ${n}개`, st_(n))}">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.600 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.600 6.800-.8z"/></svg>`).join('')}</span>`;
// 연승 선물: 처음 깨는 판을 '다시 하기' 없이 이어서 깨면 save.win이 는다. 아이템으로 위기를 넘기면 이어지고, 다시 깨는 판과 오늘의 큐브는 세지 않는다
// 1연승 힌트, 2연승 돋보기(필요 줄이 늘 보이는 판에서는 되돌리기), 3연승부터 대기칸 +1까지. gift = 이 판을 시작할 때 받은 선물 수
const fresh = id => !INFO[id].day && !save.done[id], wins = n => _(`${n}연승`, n > 1 ? `${n}-win streak` : 'First win');
const gifts = id => [['hint', _('힌트 +1', 'Hint +1')], save.peek || INFO[id].no < 5 ? ['undo', _('되돌리기 +1', 'Undo +1')] : ['lens', _('돋보기 +1', 'Lens +1')], ['plus', _('대기칸 +1', 'Slot +1')]];
const present = () => { if (!gift) return tip(); const g = gifts(cur).slice(0, gift); toast(_(`${wins(save.win)} 선물! ${g.map(e => e[1]).join(', ')}`, `${wins(save.win)} gift! ${g.map(e => e[1]).join(', ')}`), 3000); [7, 12, 16].slice(0, gift).forEach((t, i) => tone(t, .2, .07, 'triangle', .1 + i * .1));
  if (!calm) g.forEach(([k], i) => (k === 'plus' ? $('slots').lastElementChild : $(k)).animate([{ transform: 'none' }, { transform: 'scale(1.28)', offset: .4 }, { transform: 'scale(.94)', offset: .7 }, { transform: 'none' }], { duration: 480, delay: 150 + i * 160 })); };
const again = () => { if (fresh(cur) && save.win) { save.win = 0; keep(); } drop(cur); begin(cur); };
function begin(id) {
  stopAuto(); paused = false; if (!INFO[id].day) base = id;
  cur = id; session++; theme(id); load(id); vox.on = new Uint8Array(total()); vox.forEach((v, i) => { const on = vox.on[i] = v[4] < 0 ? 1 : 0; put(mesh, i, v[0], v[1], v[2], on); if (on && !calm) fx.set(i, { t: performance.now() / 1000 + i * .07, d: .4, amp: .3, hop: .5, glow: .8 }); }); view = [2, 4]; paint(false); mesh.instanceMatrix.needsUpdate = true;
  cheer = 0; { const D = dealt(id); S = start(layers(vox), D.cols, D.cap); }; fly = []; done = []; hist = []; undo = hint = lens = 3; lit = 0; pick = 2; more = 1; chain = 0; gift = fresh(id) ? Math.min(3, save.win || 0) : 0; if (gift) hint++; if (gift > 1) gifts(id)[1][0] === 'lens' ? lens++ : undo++; if (gift > 2) { S.cap++; more = 0; } picking = false; over = false; left = vox.on.filter(o => !o).length; acc = 0;
  $('home').hidden = true; $('play').hidden = false; $('play').style.visibility = ''; $('say').hidden = true; $('name').textContent = INFO[id].day ? _(`오늘의 큐브 ${dayName(INFO[id].day)}`, `Daily Cube, ${dayName(INFO[id].day)}`) : `${INFO[id].no}. ${known(id) ? INFO[id].name : _('무엇일까요?', 'What is it?')}`; tilt = .38; yaw = .5; tails.count = 0;
  $('slots').innerHTML = '<div></div>'.repeat(S.cap); openLayer(); hud(); cols(); measure();
}
const ICON = { lens: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>', undo: '<path d="M8.500 5L4 9.500 8.500 14M4 9.500h10a5.500 5.500 0 0 1 0 11h-3"/>', hint: '<path d="M9 17.500h6M10 21h4M8.700 14.500a6.500 6.500 0 1 1 6.600 0c-.4.3-.6.7-.6 1.200v1.800H9.300v-1.800c0-.5-.2-.9-.6-1.200z"/>', pick: '<path d="M12 20V8M7 12.500L12 7.500l5 5M5 3.500h14"/>', plus: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>' };
const tool = (id, name, n, off, on = false) => { const b = $(id), k = name + n; b.disabled = off; b.setAttribute('aria-pressed', on); if (b.dataset.n === k) return; b.dataset.n = k; b.setAttribute('aria-label', _(`${name} ${n}번 남음`, `${name}, ${n} left`)); b.innerHTML = `<svg viewBox="0 0 24 24">${ICON[id]}</svg>${name}<i>${n}</i>`; };
const gauge = () => { const p = Math.floor(100 * (1 - left / total())); $('bar').firstElementChild.style.width = p + '%'; const k = p + '%' + stars(); if ($('pct').dataset.k !== k) { $('pct').dataset.k = k; $('pct').innerHTML = p + '%' + starRow(stars()); } };
// 필요 줄: 4탄까지만 늘 보인다. 그다음부터는 모형을 돌려 네모 홈을 찾고, 돋보기를 쓰면 3겹 동안 보인다. 설정에서 늘 보이게 할 수도 있다
const early = () => save.peek || INFO[cur].no < 5, shown = () => early() || S.y < lit;
function hud() {
  const see = shown(), end = won(S) || !!auto, now = end || !see ? [] : Object.entries(S.need[S.y] || {}).filter(e => e[1]), n3 = see && !early() ? lit - S.y : 0, ks = [save.lang, see, end, n3, ...now.map(e => e[0])].join(); if (focus && !now.some(e => e[0] === focus)) { look(null); drawGhost(); }
  if ($('need').dataset.k !== ks) { $('need').dataset.k = ks; $('need').innerHTML = end ? '' : !see ? `<span class="seek">${_('모형을 돌려 네모 홈을 찾아요', 'Spin the model to find the holes')}</span>` : `<span>${_('필요', 'Need')}${n3 ? `<small>${_(`${n3}겹`, `${n3} left`)}</small>` : ''}</span>` + now.map(([c, n]) => `<button class="nd" data-c="${c}">${pal(c, n)}</button>`).join(''); } // 숫자만 바뀌면 단추를 새로 만들지 않는다. 쏘는 중에도 눌리게
  for (const [c, n] of now) { const e = $('need').querySelector(`[data-c="${c}"]`); e.querySelector('text').textContent = n; e.setAttribute('aria-label', _(`${cn(c)} ${n}개 필요. 누르면 자리를 보여줘요`, `${cn(c)}, ${n} needed. Tap to see where`)); chip(e); }
  [...$('slots').querySelectorAll('div:not(.gun)')].forEach((d, i) => { const l = S.slots.find(l => l.box === i), k = l ? '' + l.id : '';
    if (d.dataset.k !== k) { if (!l && d.dataset.k && !over && !calm) d.animate([{ transform: 'scale(1.3)', background: '#fffaf4' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' }); d.dataset.k = k; d.innerHTML = l ? `<div class="gun">${pal(l.c, l.n)}</div>` : ''; d.dataset.n = l ? l.n : ''; }
    if (l) { const g = d.firstElementChild; if (d.dataset.n !== '' + l.n) { d.dataset.n = l.n; g.querySelector('text').textContent = l.n; g.setAttribute('aria-label', _(`${cn(l.c)} ${l.n}개 대기 중`, `${cn(l.c)}, ${l.n} waiting`)); } g.classList.toggle('fire', !over && can(l)); g.classList.toggle('nap', !can(l)); } });
  $('slots').classList.toggle('warn', S.slots.length >= S.cap - 1 && !S.slots.some(can));
  gauge();
  const lock = over || auto; tool('undo', _('되돌리기', 'Undo'), undo, !undo || !hist.length || lock); tool('lens', _('돋보기', 'Lens'), lens, !lens || lock || shown()); tool('hint', _('힌트', 'Hint'), hint, !hint || lock); tool('pick', picking ? _('취소', 'Cancel') : _('꺼내기', 'Pull'), pick, lock || !picking && !pick, picking); tool('plus', _('칸 +1', 'Slot +1'), more, !more || lock);
  $('cols').classList.toggle('picking', picking);
}
function cols() {
  $('cols').innerHTML = '<svg id="rope" aria-hidden="true"></svg>' + S.cols.map((q, i) => { const r = q.slice(S.ptr[i], S.ptr[i] + 3), g = r.length && group(S, i), w = r.length && r[0][2]; return `<button data-i="${i}" ${r.length ? '' : 'disabled'} aria-label="${r.length ? _(`${i + 1}번 줄 ${cn(r[0][0])} ${r[0][1]}개 보내기`, `Line ${i + 1}: send ${cn(r[0][0])} ${r[0][1]}`) + (r[0][3] === 3 ? _(', 열쇠를 들고 있음', ', holding a key') : '') + (ice(S, r[0]) ? _(`, 얼음, ${ice(S, r[0])}명 더 보내면 녹음`, `, frozen, melts after ${ice(S, r[0])} more`) : stuck(S, r[0]) ? _(', 자물쇠로 잠김', ', locked') : '') + (w ? g ? _(', 짝과 함께', ', with partner') : _(', 짝을 기다리는 중', ', waiting for partner') : '') : _('빈 줄', 'Empty line')}">${r.map((e, k) => `<span class="gun ${!k && !g ? 'nap' : ''}" data-k="${k}">${k && e[3] === 1 ? GIFT : pal(e[0], e[1]) + extra(e)}</span>`).join('')}</button>`; }).join('');
  rope();
}
const colBtn = i => $('cols').querySelector(`[data-i="${i}"]`);
function rope() { // 짝끼리 잡은 손. 짝이 화면 밖이면 아래로 이어진 줄만 보인다
  const W = $('cols').offsetWidth, H = $('cols').offsetHeight, spot = {};
  S.cols.forEach((q, i) => q.forEach((e, at) => { if (!e[2] || at < S.ptr[i]) return; const b = colBtn(i), g = b.children[at - S.ptr[i]], seen = g && g.offsetWidth; (spot[e[2]] ??= []).push({ c: PAL[e[0]][0], x: b.offsetLeft + b.offsetWidth / 2, y: seen ? g.offsetTop + g.offsetHeight * .6 : H + 40, seen }); }));
  $('rope').setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('rope').innerHTML = Object.values(spot).filter(p => p.length === 2 && (p[0].seen || p[1].seen)).map(([a, b]) => { const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; return `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="#2a1626" stroke-width="13"/><path d="M${a.x} ${a.y}L${x} ${y}" stroke="${a.c}" stroke-width="8"/><path d="M${x} ${y}L${b.x} ${b.y}" stroke="${b.c}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="6.500" fill="#fffaf4" stroke="#2a1626" stroke-width="2.500"/>`; }).join('');
}
const can = l => (S.need[S.y]?.[l.c] || 0) > 0;
const calmNow = () => won(S) || !S.slots.some(can);
$('need').onclick = e => { const b = e.target.closest('.nd'); if (!b || over || auto || !S) return; look(focus === b.dataset.c ? null : b.dataset.c); drawGhost(); $('toast').hidden = true; tone(focus ? 9 : 4, .1); if (!save.look) { save.look = 1; keep(); } };
let tt; function toast(m, ms = 1700) { $('toast').textContent = m; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => $('toast').hidden = true, ms); }
const shiver = e => { if (!calm && e) e.animate([0, -6, 6, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 260 }); };
function send(i, k = 0, bot = false) {
  if (over || auto && !bot || S.ptr[i] + k >= S.cols[i].length) return;
  const g = group(S, i, S.ptr[i] + k, picking), el = colBtn(i).children[k];
  if (!g) { const e = S.cols[i][S.ptr[i] + k]; shiver(el); tone(-9, .12, .08, 'square'); return toast(ice(S, e) ? _(`꽁꽁 얼었어요. ${ice(S, e)}명을 더 보내면 녹아요.`, `Frozen! Send ${ice(S, e)} more to melt it.`) : stuck(S, e) ? _('자물쇠가 걸렸어요. 열쇠를 든 친구를 먼저 보내세요.', 'Locked! Send the friend with the key first.') : _('짝도 맨 앞에 와야 함께 나갈 수 있어요.', 'Both partners must be at the front to go.')); }
  if (S.slots.length + g.length > S.cap) { shiver($('slots')); return toast(g.length > 1 && S.slots.length < S.cap ? _('짝꿍은 대기칸이 두 개 필요해요.', 'Partners need two empty slots.') : _('대기칸이 꽉 찼어요. 잠깐만요!', 'The slots are full. Wait a moment!')); }
  // 되돌리기용: 쌓이는 중이라도 다 쌓인 뒤의 상태를 저장한다
  const h = settle(clone(S)); h.pick = pick; hist.push(h); if (!bot) { chain = g.every(([c, at]) => h.need[h.y]?.[S.cols[c][at][0]] > 0) ? chain + 1 : 0; praise(); } if (focus && !bot) { look(null); drawGhost(); } if (picking) { picking = false; pick--; }
  const from = g.map(([c, at]) => (colBtn(c).children[at - S.ptr[c]] || colBtn(c)).getBoundingClientRect()), row = g.map(([c, at]) => at - S.ptr[c]);
  const held = S.cols.flatMap((q, c) => q.slice(S.ptr[c], S.ptr[c] + 3).filter(e => stuck(S, e)).map(e => [c, e]));
  const seated = take(S, g); for (const l of seated) { let box = 0; while (S.slots.some(o => o.box === box)) box++; l.box = box; l.id = ++uid; }
  stash();
  slide(260, 620, .13, .13, 'triangle'); if (g.length > 1) slide(330, 780, .16, .1, 'triangle'); buzz(g.length > 1 ? 24 : 14); cols(); hud();
  if (calm) return; seated.forEach((l, j) => { const e = $('slots').children[l.box].firstElementChild, to = e.getBoundingClientRect(), f = from[j]; // 줄에서 대기칸으로 뛰어오른다
    e.animate([{ transform: `translate(${f.left + f.width / 2 - to.left - to.width / 2}px,${f.top - to.top}px) scale(1.35)` }, { transform: 'translate(0,-12px) scale(1.16)', offset: .7 }, { transform: 'scale(1.12,.85)', offset: .86 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
    [...colBtn(g[j][0]).children].forEach((e, k) => { if (k >= row[j]) e.animate([{ transform: `translateY(${k ? 20 : 50}px) scale(${k ? .7 : .55})` }, { transform: 'translateY(-5px) scale(1.05)', offset: .7 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); }); });
  for (const [i, at] of g) if (at === S.ptr[i] - 1 && S.cols[i][at + 1]?.[3] === 1) unbox(colBtn(i).children[0]);
  for (const [c, e] of held) if (!stuck(S, e)) { const at = S.cols[c].indexOf(e) - S.ptr[c]; if (at >= 0) thaw(colBtn(c).children[at], e); }
  if (!calm) $('rope').animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], { duration: 340 });
}
// 지금 필요한 색을 이어서 보내면 칭찬이 커진다: 3, 6, 10, 15번째와 그 뒤 다섯 번마다
const PRAISE = [['좋아요!', 'Nice!'], ['멋져요!', 'Great!'], ['대단해요!', 'Amazing!'], ['완벽해요!', 'Perfect!']];
function praise() {
  const k = [3, 6, 10].indexOf(chain), t = k >= 0 ? k : chain >= 15 && chain % 5 === 0 ? 3 : -1, e = $('wow'); if (t < 0) { if (!chain) e.hidden = true; return; }
  e.innerHTML = `${_(...PRAISE[t])}<small>${_(`${chain}번 연속`, `${chain} in a row`)}</small>`; e.className = 'w' + t; e.hidden = false; $('toast').hidden = true; clearTimeout(praise.t); praise.t = setTimeout(() => e.hidden = true, 1100);
  [0, 4, 7, 12, 16].slice(0, t + 2).forEach((n, i) => tone(n + 5, .2, .06, 'triangle', .08 + i * .06)); buzz(14 + t * 8); if (calm) return;
  e.animate([{ transform: 'translateX(-50%) scale(.3) rotate(-6deg)', opacity: 0 }, { transform: `translateX(-50%) scale(${1.12 + t * .06}) rotate(2deg)`, opacity: 1, offset: .22 }, { transform: 'translateX(-50%)', offset: .36 }, { transform: 'translateX(-50%)', opacity: 1, offset: .78 }, { transform: 'translate(-50%,-18px)', opacity: 0 }], { duration: 1100, easing: 'ease-out' });
  const R0 = view[0] + 1, C = Object.values(COL).filter((_, i) => i !== 2 && i !== 4), n = [8, 16, 28, 44][t]; for (let i = 0; i < n; i++) { const a = i / n * 6.283; spark(Math.sin(a) * R0, view[1] * .3, Math.cos(a) * R0, C[i % C.length], 1, 5 + t * 2); }
  if (t > 1) { ring(0, R0 + 3 + t); thud(3 + t * 2); }
}
function unbox(gun) { // 맨 앞에 온 상자가 들썩이다 펑 열린다
  gun.insertAdjacentHTML('beforeend', GIFT); const lid = gun.lastElementChild, who = gun.firstElementChild; lid.classList.add('lid');
  lid.animate([{ transform: 'none' }, { transform: 'rotate(-9deg)', offset: .3 }, { transform: 'rotate(9deg)', offset: .5 }, { transform: 'scale(1.12,.86)', offset: .68 }, { transform: 'translateY(-26px) scale(1.35)', opacity: 0 }], { duration: 480, easing: 'ease-in-out' }).onfinish = () => lid.remove();
  who.animate([{ transform: 'scale(0)' }, { transform: 'scale(0)', offset: .62 }, { transform: 'scale(1.22)', offset: .85 }, { transform: 'none' }], { duration: 560 });
  [0, 4, 9].forEach((t, i) => tone(t + 5, .14, .06, 'triangle', .3 + i * .05)); buzz(18);
}
function thaw(gun, e) { // 얼음이 깨지거나 자물쇠가 떨어져 나간다
  const cold = e[3] === 2; gun.insertAdjacentHTML('beforeend', cold ? FROST('', '') : LOCK_(e[4], '')); const lid = gun.lastElementChild; lid.classList.add('lid');
  lid.animate(cold ? [{ transform: 'none' }, { transform: 'scale(1.06)', offset: .35 }, { transform: 'scale(.97)', offset: .5 }, { transform: 'scale(1.5)', opacity: 0 }] : [{ transform: 'none' }, { transform: 'translateY(-6px) rotate(-8deg)', offset: .4 }, { transform: 'translateY(34px) rotate(24deg)', opacity: 0 }], { duration: 520, easing: 'ease-in' }).onfinish = () => lid.remove();
  (cold ? [16, 21, 12] : [0, 7, 12]).forEach((t, i) => tone(t, .12, .06, cold ? 'sine' : 'triangle', .22 + i * .06)); buzz(18);
}
function plus() { // 대기칸 +1, 한 판에 한 번
  if (over || !more) return; more--; const d = document.createElement('div'); $('slots').append(d); S.cap++; S.touched = true; stash(); hud(); slide(300, 900, .22, .14, 'triangle'); buzz(20);
  if (!calm) d.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.25)', offset: .7 }, { transform: 'none' }], { duration: 320 });
}
$('plus').onclick = plus;
$('pick').onclick = () => { if (over || !picking && !pick) return; picking = !picking; hud(); if (picking) toast(_('데려올 친구를 누르세요. 뒤에 있어도 돼요.', 'Tap the friend to pull out, even from behind.')); };
$('cols').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) send(+b.dataset.i, picking ? +(e.target.closest('.gun')?.dataset.k || 0) : 0); });
$('cols').addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('button'); if (b) send(+b.dataset.i); } }); // 키보드
function restore(h) { // 상태 h에 맞춰 놓인 큐브를 다시 계산. 늘린 대기칸은 그대로 둔다
  look(null); const cap = S.cap; S = clone(h); S.cap = cap; pick = h.pick; picking = false; fly = []; done = []; fx.clear(); vox.forEach((v, i) => mesh.setColorAt(i, COL[v[3]])); mesh.instanceColor.needsUpdate = true; over = false; const n = {}; left = 0; if (!won(S)) for (const c in S.need[S.y]) n[c] = S.need[S.y][c];
  for (let i = total() - 1; i >= 0; i--) { const v = vox[i]; let on = v[4] < S.y; if (v[4] === S.y) { on = !(n[v[3]] > 0); if (!on) n[v[3]]--; } vox.on[i] = on; if (!on) left++; put(mesh, i, v[0], v[1], v[2], on ? 1 : 0); }
  mesh.instanceMatrix.needsUpdate = true; openLayer(); hud(); cols();
}
$('undo').onclick = () => { if (!undo || !hist.length || over) return; undo--; chain = 0; restore(hist.pop()); S.touched = true; stash(); tone(-3, .15); };
$('retry').onclick = () => {
  if (over || !save.win || !fresh(cur) || !S.sent) return again();
  paused = true; say(_('처음부터 다시 할까요?', 'Start over?'), `<p>${_(`다시 시작하면 ${wins(save.win)}이 끊겨요.`, 'Starting over ends your win streak.')}</p>`, [[_('다시 시작', 'Start over'), again, 'alt'], [_('계속하기', 'Keep playing'), () => { paused = false; }]], true);
};
$('lens').onclick = () => {
  if (over || auto || !lens || shown()) return; lens--; lit = S.y + 3; picking = false; S.touched = true; stash(); hud(); tone(7, .16); tone(12, .22, .08, 'triangle', .09); buzz(20);
  toast(_('3겹 동안 필요한 색이 보여요. 동물을 누르면 자리도 알려줘요.', 'You can see the colors for 3 layers. Tap a friend to see its spots.'), 2600);
};
$('hint').onclick = () => {
  if (!hint || over) return; const r = solve(S, 20000);
  if (r === null) return toast(_('이대로는 막혀요. 되돌리기나 도구를 써 보세요.', 'This path is stuck. Try Undo or another tool.'));
  if (!r) return toast(_('지금은 길이 잘 안 보여요. 한 수 더 두고 눌러 보세요.', 'No clear path yet. Make a move and try again.'));
  if (!r.length) return toast(_('이제 기다리면 완성돼요!', 'Just wait, it is almost done!'));
  hint--; picking = false; S.touched = true; stash(); hud(); for (const [c] of group(S, r[0])) colBtn(c).classList.add('tip'); toast(_('반짝이는 발사대를 보내 보세요.', 'Send the glowing friend.'));
};
const P = new T.Vector3(), Q = new T.Vector3();
function muzzle(box) { const r = $('slots').children[box].getBoundingClientRect(); P.set((r.left + r.width / 2) / innerWidth * 2 - 1, 1 - (r.top + 8) / innerHeight * 2, .5).unproject(cam).sub(cam.position).normalize().multiplyScalar(dist * .72).add(cam.position); return spin.worldToLocal(P.clone()); }
const rush = () => save.fast === true; // save.fast: false 1배속, 2 2배속, true 빠르게(예전 '2배속' 기록이 그대로 이어진다)
// 1배속은 초당 4칸, 2배속은 8칸으로 톡톡 시작해 같은 친구가 이어 쏘면 3배까지 빨라진다. 친구가 바뀌면 다시 톡톡
let gun = 0, run = 0; const beat = () => auto ? .006 : rush() ? .012 : (save.fast ? .125 : .25) / Math.min(3, 1.12 ** Math.max(0, run - 3));
function shoot(now) { // 색마다 먼저 온 발사대가 한 개씩 쏜다
  const seen = new Set(); let any = false;
  for (const l of S.slots) { if (seen.has(l.c) || !can(l)) continue; seen.add(l.c); const i = open[l.c].pop(); l.n--; S.need[S.y][l.c]--; vox.on[i] = 1; const a = muzzle(l.box); fly.push({ i, a, t: now }); any = true; if (!rush() && !auto) { run = l.id === gun ? run + 1 : 0; gun = l.id; break; } } // 1·2배속에서는 한 번에 한 칸만. 빠르게는 색마다 한꺼번에
  if (!any) { run = 0; return false; }
  S.slots = S.slots.filter(l => l.n); const y = S.y; skip(S); if (S.y !== y) { for (let k = y; k < S.y; k++) done.push({ y: k, t: now + (calm ? 0 : auto || rush() ? .3 : .32) }); openLayer(); } return true;
}
// 자동 마무리: 남은 친구가 모두 빈 대기칸에 앉을 수 있으면 질 수 없다. 풀이 순서대로 보내고 빠르게 쌓는다
let auto = null; const stopAuto = () => { auto = null; $('last').hidden = true; };
function autopilot(now) {
  if (over || !S || won(S)) return; const rest = S.cols.reduce((a, q, i) => a + q.length - S.ptr[i], 0);
  if (!auto) { if (rest > S.cap - S.slots.length) return; const plan = solve(S); if (!plan) return; auto = { plan, t: now + .45, k: 0 }; picking = false; if (rest) { const e = $('last'); $('toast').hidden = true; e.hidden = false; slide(420, 1250, .32, .12, 'triangle'); buzz(30); if (!calm) e.animate([{ transform: 'translateX(-50%) scale(.3)', opacity: 0 }, { transform: 'translateX(-50%) scale(1.18)', opacity: 1, offset: .6 }, { transform: 'translateX(-50%)' }], { duration: 340, easing: 'ease-out' }); } hud(); }
  if (auto.plan.length && now >= auto.t) { auto.t = now + .16; auto.k++; send(auto.plan.shift(), 0, true); }
}
function check() {
  if (won(S)) { if (!fly.length && !done.length) finish(); return; }
  if (!fly.length && calmNow() && !moves(S).length) fail();
}
function tick(dt, now) {
  if (!S || over || paused) return;
  acc += dt; let shot = false;
  for (let step; acc > (step = beat());) { acc -= step; if (!won(S)) shot = shoot(now) || shot; else acc = 0; }
  if (shot) { drawGhost(); hud(); }
  if (fly.length) {
    let pop = 0, nt = 0; const D = calm ? .01 : auto || rush() ? .3 : .32, at = (f, k) => { // 바깥쪽으로 돌아 들어와 겉면에 꽂힌다
      const v = vox[f.i], e = k ** 1.25, u = 1 - e, g = 1 + 11 / (Math.hypot(v[0], v[1], v[2]) + 1), w = 2 * u * e, q = e * e; return [0, 1, 2].map(j => u * u * f.a.getComponent(j) + w * v[j] * g + q * v[j]); };
    fly = fly.filter(f => { const k = Math.min(1, (now - f.t) / D), v = vox[f.i], p = at(f, k);
      put(mesh, f.i, ...p, .6 + .4 * k, (1 - k) * 9);
      if (!calm && nt < NT && f.i % 2 === 0) { const b = at(f, Math.max(0, k - .24)); P.set(...p); Q.set(...b); const L = P.distanceTo(Q); O.position.copy(P).add(Q).multiplyScalar(.5); O.lookAt(P); O.scale.set(1, 1, L); O.updateMatrix(); tails.setMatrixAt(nt, O.matrix); tails.setColorAt(nt++, TMP.copy(COL[v[3]]).lerp(WHITE, .08)); }
      if (k === 1) { pop++; left--; if (!calm) { fx.set(f.i, { t: now, d: .26, amp: .3, hop: 0, glow: .75 }); if (f.i % 4 === 0) { const p = world(v); spark(p.x, p.y + .5, p.z, COL[v[3]], 2, 5); } } } return k < 1; });
    mesh.instanceMatrix.needsUpdate = true; tails.count = nt; tails.instanceMatrix.needsUpdate = true; tails.instanceColor.needsUpdate = true;
    if (pop) thud(Math.min(2.4, pop * .9));
    if (pop && now - lastPop > .05) { combo = now - lastPop > .6 ? 0 : combo + 1; lastPop = now; const s = combo % 15; tone(SC[s % 5] + 12 * (s / 5 | 0) + (auto ? Math.min(7, auto.k * 2) : 0), .1, .055); slide(210, 90, .06, .07); slide(2100, 1300, .022, .035, 'square'); if (combo % 4 === 0) buzz(5); }
    if (pop) gauge();
  }
  while (done.length && now >= done[0].t) { // 한 겹 완성: 가운데서 번지는 물결과 충격파. 큰 겹일수록 세다
    const { y } = done.shift(); let n = 0, R0 = 0; vox.forEach((v, i) => { if (v[4] !== y) return; n++; const d = Math.hypot(v[0], v[2]); R0 = Math.max(R0, d); if (!calm) fx.set(i, { t: now + (v[1] + 10) * .012, d: .42, amp: .12, hop: .9, glow: .9 }); });
    const big = Math.min(1, n / 160); thud(5 + 13 * big); ring(0, R0 + 3 + 5 * big); buzz(12 + 22 * big | 0); slide(170, 42, .22, .12 + .16 * big);
    [0, 4, 7].forEach((t, i) => tone(t + Math.min(12, y), .28, .05, 'triangle', i * .035));
    if (!calm) vox.forEach((v, i) => { if (v[4] === y && i % 9 === 0) { const p = world(v); spark(p.x, p.y, p.z, COL[v[3]], 1, 6 + 4 * big); } });
  }
  autopilot(now); check();
}
function say(title, html, btns, mid = false) { $('say').classList.toggle('mid', mid); const d = $('say').firstElementChild; d.innerHTML = `<h2>${title}</h2>${html}<div class="row${btns.length >= 4 ? ' four' : ''}">${btns.map((b, i) => `<button class="go ${b[2] || ''}" data-b="${i}">${b[0]}</button>`).join('')}</div>`; d.scrollTop = 0; d.onclick = e => { const a = e.target.closest('[data-act]'); if (a) return ACT[a.dataset.act](a); const b = e.target.closest('[data-b]'); if (b) { $('say').hidden = true; measure(); btns[b.dataset.b][1](); } }; $('say').hidden = false; measure(); d.querySelector('.go:last-child').focus({ preventScroll: true }); }
function finish() {
  const id = cur, day = INFO[id].day, st = stars(), best = starOf(id), win = fresh(id) ? save.win = (save.win || 0) + 1 : 0; over = true; $('last').hidden = $('wow').hidden = true; if (day) (save.days ??= {})[day] = Math.max(st, best); else { save.done[id] = 1; grow(); (save.star ??= {})[id] = Math.max(st, best); }
  drop(id); keep(); look(null); target = null; if (tilt < .2) tilt = .38; ghost.count = behind.count = 0; party(); [0, 4, 7, 12, 16, 19].forEach((n, i) => tone(n, .5, .09, 'triangle', i * .11)); buzz([30, 50, 60]); cheer = 1; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); front = yaw - .1; yaw = .1; spinV = 0; const s = session;
  setTimeout(() => { if (s === session) result(id, st, best, win); }, calm ? 500 : 2100);
}
function result(id, st, best, win) {
  const day = INFO[id].day, n = day && streak(); $('play').style.visibility = 'hidden'; const off = f => () => { $('play').style.visibility = ''; f(); };
  const word = st > best && best ? _('내 최고 기록이에요!', 'New personal best!') : best ? '' : !day ? _(`진열장에 ${got()}번째 작품이 놓였어요.`, `Cube no. ${got()} joined your collection.`) : n > 1 ? _(`${n}일 연속 도전 중이에요!`, `You are on a ${n}-day streak!`) : _('내일 또 새로운 큐브가 와요.', 'A new cube arrives tomorrow.');
  const retry = st < 3 ? [[_('다시 하기', 'Try again'), off(() => begin(id)), 'alt']] : [], share = [_('자랑하기', 'Share'), () => boast(id, st, () => result(id, st, best, win)), 'alt'];
  const next = IDS[IDS.indexOf(id) + 1]; if (!day && next && unlocked(next)) base = next; // 홈으로 가면 다음 판이 기다린다
  const btns = [...day ? [] : [[_(st < 3 ? '진열장' : '진열장 보기', 'Collection'), off(() => { home(); shelf(); }), 'alt']], share, ...retry, [_('홈으로', 'Home'), off(up)]];
  say(_(`${INFO[id].name} 완성!`, `${INFO[id].name} complete!`), `<div class="win">${starRow(st)}</div><p>${st < 3 ? _('아이템을 안 쓰면 별 3개예요. ', 'Use no items for 3 stars. ') : _('아이템 없이 완성했어요! ', 'Finished with no items! ')}${word}</p>${win ? `<div class="streak"><b>${_(`${wins(win)}! 다음 판 선물`, `${wins(win)}! Gifts for the next level`)}</b><div>${gifts(next || id).map(([k, n], i) => `<span class="${i < win ? 'on' : ''}"><svg viewBox="0 0 24 24">${ICON[k]}</svg>${n}</span>`).join('')}</div>${win < 3 ? `<small>${_('이어서 깨면 선물이 늘어요.', 'Keep winning for more gifts.')}</small>` : ''}</div>` : ''}`, btns);
}
function party() { // 완성: 섬광, 아래에서 위로 번지는 물결, 축포 세 번
  slide(200, 36, .5, .34); if (calm) return; const n = performance.now() / 1000, s = session;
  $('flash').animate([{ opacity: .85 }, { opacity: 0 }], { duration: 480, easing: 'ease-out' }); thud(24);
  vox.forEach((v, i) => fx.set(i, { t: n + v[4] * .055, d: .5, amp: .22, hop: 1.1, glow: .8 }));
  const C = Object.values(COL).filter((_, i) => i !== 2 && i !== 4);
  [0, 380, 760].forEach((ms, k) => setTimeout(() => { if (s !== session) return; ring((k - 1) * vox.h * .4, vox.r + 10, C[k + 1]); if (k) { thud(9); slide(240, 60, .2, .16); buzz(30); } for (let j = 0; j < 80; j++) spark((k - 1) * 9, -vox.h * .2, 4, C[j % C.length], 1, 14 + Math.random() * 9); }, ms));
}
function fail() {
  over = true; $('toast').hidden = $('wow').hidden = true; slide(220, 55, .5, .2, 'sawtooth'); buzz([60, 40, 120]); hud(); if (!calm) $('play').animate([0, -11, 10, -8, 6, -3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 }); thud(16);
  const full = S.slots.length >= S.cap, b = [[_('다시 하기', 'Try again'), again, 'alt']], go = f => () => { over = false; hud(); f(); };
  if (hist.length && undo) b.push([_('한 수 되돌리기', 'Undo one move'), () => { undo--; restore(hist.pop()); S.touched = true; stash(); }]);
  if (!full && pick) b.push([_('뒤에서 꺼내기', 'Pull a friend'), go(() => $('pick').click())]); else if (more) b.push([_('대기칸 늘리기', 'Add a slot'), go(plus)]);
  if (b.length === 1) b[0][2] = '';
  say(full ? _('대기칸이 꽉 찼어요', 'The slots are full') : _('짝꿍이 앉을 자리가 없어요', 'No room for the partners'), `<p>${Math.floor(100 * (1 - left / total()))}${_('% 완성했어요. 지금 필요 없는 색은 아껴 두세요.', '% done. Save the colors you do not need yet.')}${b.length > 1 && save.win && fresh(cur) ? _(` 지금 넘기면 ${wins(save.win)}이 이어져요.`, ' Get past this to keep your win streak.') : ''}</p>`, b);
}
let told = 0; const tip = () => { if (save.look || !shown() || told++ || INFO[cur].no === 1) return; toast(_('필요 줄의 동물을 누르면 그 자리를 보여줘요', 'Tap a friend in the Need row to see its spots'), 3600); }; // 아직 안 써 본 사람에게 앱을 켤 때마다 한 번만
function enter(id) { // 새 규칙이 나오는 판에서는 먼저 한 번 알려준다
  deeper(); const old = kept(id); if (old) resume(id); else begin(id);
  const has = k => S.cols.some(q => q.some(e => k ? e[3] === k : e[2])), face = (o) => `<div class="meet"><span>${pal('sky', 20)}${o}</span></div>`;
  const news = [['pair', 0, _('손잡은 짝꿍', 'Partners'), PAIR], ['box', 1, _('새 친구: 선물 상자', 'New: gift boxes'), () => `<div class="meet">${GIFT}</div>` + BOX()], ['ice', 2, _('새 친구: 얼음 친구', 'New: ice friends'), () => face(FROST(5, 20)) + COLD()], ['key', 4, _('새 친구: 열쇠와 자물쇠', 'New: keys and locks'), () => `<div class="meet"><span>${pal('pink', 20)}${KEY(1)}</span><span>${pal('sky', 20)}${LOCK_(1, 20)}</span></div>` + KEYS()]].filter(([k, n]) => !save[k] && !old && has(n)); if (!save.lens && !shown() && !over) news.unshift(['lens', 0, _('이제 직접 찾아봐요', 'Now find them yourself'), LENS]);
  if (old && !news.length) return; const hi = () => old || present();
  const t = id === IDS[0] && !old && !save.done[id] ? [_('이렇게 쌓아요', 'How to build'), RULE(), _('쌓기 시작', 'Start building')] : news.length ? [news.length > 1 ? _('새 친구들', 'New friends') : news[0][2], news.map(n => n[3]()).join(''), _('알겠어요', 'Got it'), news.map(n => n[0])] : 0; if (!t) return hi();
  over = true; $('play').style.visibility = 'hidden'; say(t[0], t[1], [[t[2], () => { for (const k of t[3] || []) save[k] = 1; keep(); $('play').style.visibility = ''; over = false; hud(); measure(); hi(); }]]); }
function choose(id) { cur = base = id; theme(id); load(id); showAll(); paint(!known(id)); const n = INFO[id].no;
  $('now').querySelector('b').textContent = known(id) ? INFO[id].name : _('무엇일까요?', 'What is it?'); $('now').querySelector('small').innerHTML = _(`${n}번째 판`, `Level ${n}`) + ' · ' + tierTag(id); $('mine').innerHTML = save.done[id] ? starRow(starOf(id)) : save.win && !kept(id) ? `<span class="streak">${wins(save.win)} ${gifts(id).slice(0, Math.min(3, save.win)).map(([k, n]) => `<svg viewBox="0 0 24 24" role="img" aria-label="${n}">${ICON[k]}</svg>`).join('')}</span>` : '';
  $('prev').disabled = n === 1; $('next').disabled = !unlocked(IDS[n]); const run = kept(id); $('go').textContent = run ? _(`이어하기 ${run.pct}%`, `Continue ${run.pct}%`) : save.done[id] ? _('다시 쌓기', 'Build again') : _('시작하기', 'Play'); $('shelfgo').textContent = _(`진열장 ${got()}개`, `Collection ${got()}`); $('boast').hidden = !save.done[id]; today(); measure(); }
function today() { $('daygo').innerHTML = `${_('오늘의 큐브', 'Daily Cube')}${got() >= 3 ? save.days?.[dayOf()] ? '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' : '<i></i>' : ''}`; $('daygo').setAttribute('aria-label', _('오늘의 큐브', 'Daily Cube') + (save.days?.[dayOf()] ? _(' 완성함', ', done') : '')); }
function home() { stopAuto(); $('wow').hidden = true; paused = false; cur = base; session++; S = null; over = true; cheer = 0; fly = []; $('play').hidden = true; $('home').hidden = false; $('say').hidden = true; tilt = .42; yaw = .3; choose(cur); }
$('prev').onclick = () => choose(IDS[INFO[cur].no - 2]); $('next').onclick = () => choose(IDS[INFO[cur].no]);
// 진열장: 완성작은 색으로, 열린 판은 실루엣으로. 그림은 실제 모형을 한 프레임에 하나씩 찍는다
const thumb = {}; let shooting = [];
const LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function shelf() {
  deeper();
  const key = id => id + (known(id) ? 1 : 0); $('shelf').hidden = false; $('home').hidden = true; $('sum').innerHTML = `${_(got() + '개', got())} <svg viewBox="0 0 24 24" class="on"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.600 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.600 6.800-.8z"/></svg>${IDS.reduce((a, id) => a + starOf(id), 0)}`;
  const show = IDS.slice(0, Math.ceil((Math.max(got() + 3, ...IDS.map(id => save.done[id] ? INFO[id].no : 0)) + 3) / 3) * 3);
  $('rack').innerHTML = show.map(id => { const o = unlocked(id), k = known(id); return `<button data-id="${id}" ${o ? '' : 'disabled'} aria-label="${_(INFO[id].no + '번', 'Level ' + INFO[id].no)} ${k ? INFO[id].name : o ? _('아직 모르는 모형', 'not discovered yet') : _('잠긴 판', 'locked')}"><span>${o ? `<img alt="" ${thumb[key(id)] ? `src="${thumb[key(id)]}"` : ''}>` : LOCK}</span><small>${save.done[id] ? starRow(starOf(id)) : ''}${o ? `<i class="dot t${difOf(id)}"></i>` : ''}${k ? INFO[id].name : INFO[id].no}</small></button>`; }).join('');
  shooting = show.filter(id => unlocked(id) && !thumb[key(id)]); const el = $('rack').querySelector(`[data-id="${cur}"]`); el?.scrollIntoView({ block: 'center' });
}
function snap() { // 진열장이 화면을 덮고 있는 동안에만 쓴다
  // 보고 있는 칸부터 찍고, 멀리 있는 칸은 가까이 올 때까지 미룬다
  const H = innerHeight, far = id => { const b = $('rack').querySelector(`[data-id="${id}"]`).getBoundingClientRect(); return Math.abs((b.top + b.bottom) / 2 - H / 2); };
  let best = -1, d0 = H * 1.6; shooting.forEach((id, i) => { const d = far(id); if (d < d0) { d0 = d; best = i; } }); if (best < 0) return;
  const id = shooting.splice(best, 1)[0], k = known(id); load(id); showAll(); paint(!k); shoot3d(200);
  thumb[id + (k ? 1 : 0)] = gl.toDataURL(); const i = $('rack').querySelector(`[data-id="${id}"] img`); if (i) i.src = thumb[id + (k ? 1 : 0)];
}
function shoot3d(n) { // 지금 불러온 모형만 투명한 바탕에 n×n으로 그린다. 끝나면 fit()으로 화면을 되돌려야 한다
  R.setPixelRatio(1); R.setSize(n, n, false); const hide = [air, floor, bits, ...rings], was = hide.map(o => o.visible); hide.forEach(o => o.visible = false); spin.rotation.y = .45; spin.position.y = 0; spin.scale.setScalar(1); cam.aspect = 1; cam.clearViewOffset();
  const d = Math.max(vox.r * 1.08, vox.h * .62) / Math.tan(cam.fov * Math.PI / 360) + vox.r * .5; cam.position.set(0, Math.sin(.36) * d, Math.cos(.36) * d); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); R.render(scene, cam); hide.forEach((o, i) => o.visible = was[i]);
}
// ── 뒤로 가기 ── 게임이나 진열장에 들어갈 때 방문 기록을 한 칸 쌓아, 휴대폰의 뒤로 가기가 첫 화면으로 데려가게 한다
let deep = false; try { deep = !!history.state?.cube; } catch { }
function deeper() { if (deep) return; try { history.pushState({ cube: 1 }, ''); deep = true; } catch { } }
function toHome() { shooting = []; $('shelf').hidden = true; home(); fit(); }
function up() { if (!deep) return toHome(); try { history.back(); } catch { deep = false; toHome(); } }
addEventListener('popstate', e => { deep = !!e.state?.cube; if (deep) return; boasting++; if ($('home').hidden) toHome(); else { $('say').hidden = true; measure(); } });
function leave(id) { cur = base = id; up(); }
$('shelfgo').onclick = shelf; $('unshelf').onclick = () => leave(base); $('rack').onclick = e => { const b = e.target.closest('button'); if (b) leave(b.dataset.id); };
$('go').onclick = () => enter(cur); $('back').onclick = up;
function quick() { const t = rush() ? _('빠르게', 'Fast') : save.fast ? _('2배속', '2x speed') : _('1배속', '1x speed'); $('fast').textContent = t; $('fast').setAttribute('aria-label', _('채우는 속도: ', 'Fill speed: ') + t); $('fast').classList.toggle('on', !!save.fast); }
$('fast').onclick = () => { save.fast = !save.fast ? 2 : save.fast === 2; keep(); quick(); }; quick();

// ── 창: 오늘의 큐브, 자랑하기, 환경설정 ── 첫 화면에서 연 창은 휴대폰의 뒤로 가기로도 닫힌다
const shut = () => up();
$('daygo').onclick = () => {
  if (got() < 3) return toast(_(`${3 - got()}판만 더 깨면 열려요!`, `Clear ${3 - got()} more to open this!`));
  deeper(); const id = dayId(), D = save.days || {}, t = dayOf(), y = Math.floor(t / 1e4), m = Math.floor(t / 100) % 100, first = new Date(y, m - 1, 1).getDay(), len = new Date(y, m, 0).getDate(), run = kept(id), n = streak(); let sum = 0, cells = [..._('일월화수목금토', 'SMTWTFS')].map(w => `<b>${w}</b>`).join('') + '<span></span>'.repeat(first);
  for (let d = 1; d <= len; d++) { const k = y * 1e4 + m * 100 + d, st = D[k]; if (st) sum++; cells += `<span class="${st ? 'did' : ''} ${k === t ? 'now' : ''}" ${st ? `aria-label="${_(`${d}일 별 ${st}개`, `${d}: ${st_(st)}`)}"` : ''}>${d}${st ? `<i>${'<u></u>'.repeat(st)}</i>` : ''}</span>`; }
  say(_(`오늘의 큐브 · ${dayName(t)}`, `Daily Cube · ${dayName(t)}`), `<p>${_('하루에 하나, 모두에게 같은 판이 나와요.', 'One cube a day, the same for everyone.')}</p><div class="cal">${cells}</div><p class="sum">${n ? `<u>${_(`${n}일 연속`, `${n}-day streak`)}</u> · ` : ''}${_(`이번 달 ${sum}개`, `${sum} this month`)}</p>`, [[_('닫기', 'Close'), shut, 'alt'], [run ? _(`이어하기 ${run.pct}%`, `Continue ${run.pct}%`) : D[t] ? _('다시 하기', 'Try again') : _('도전하기', 'Play'), () => enter(id)]], true);
};
let boasting = 0, ask = null; // ask: 브라우저가 준 설치 안내
async function boast(id, st, back) { // 보내기 전에 그림을 먼저 만들어 둔다. 공유 창은 버튼을 누른 순간에만 열 수 있기 때문이다
  const me = ++boasting, day = INFO[id].day, name = INFO[id].name, n = day && streak(), text = _(`${day ? `오늘의 큐브(${dayName(day)}) ` : ''}${name} 완성! 별 ${st}개${n > 1 ? `, ${n}일 연속` : ''}`, `${day ? `Daily Cube (${dayName(day)}): ` : ''}I built ${name} with ${st_(st)}!${n > 1 ? ` ${n}-day streak!` : ''}`);
  fx.clear(); paint(false); showAll(); shoot3d(830); const pic = document.createElement('canvas'); pic.width = pic.height = 830; pic.getContext('2d').drawImage(gl, 0, 0); fit();
  const c = await Share.card({ shot: pic, bg: INFO[id].bg, name, stars: st, tag: day ? _(`오늘의 큐브 · ${dayName(day)}`, `Daily Cube · ${dayName(day)}`) : '', line: n > 1 ? _(`${n}일 연속 도전 중!`, `${n}-day streak!`) : _('한 겹씩 쌓아 완성했어요', 'Built layer by layer'), scan: _('찍고 같이 해요', 'Scan to play') }), blob = await new Promise(f => c.toBlob(f, 'image/png')); if (me !== boasting || !$('say').hidden && $('say').classList.contains('mid')) return;
  const data = c.toDataURL('image/png'), can = Share.canPicture(blob), go = b => async () => { const r = await Share.send(text, b, data); if (r === 'copied') toast(_('링크를 복사했어요. 붙여 넣어 보내세요.', 'Link copied. Paste it to send.')); if (r === 'failed') toast(_('보내지 못했어요. 다시 눌러 주세요.', 'Could not send. Please try again.')); };
  const open = () => say(_('자랑하기', 'Share'), `<img class="card" alt="${name}" src="${data}">${can ? '' : `<p>${_('이 화면을 캡처해서 링크와 함께 보내 주세요.', 'Take a screenshot and send it with the link.')}</p>`}`, [[_('닫기', 'Close'), back, 'alt'], can ? [_('그림 보내기', 'Send picture'), () => { open(); go(blob)(); }] : [_('링크 복사', 'Copy link'), () => { open(); go(null)(); }]], true); open();
}
$('boast').onclick = () => { deeper(); boast(cur, starOf(cur), shut); };
// 아이폰·아이패드: 설치 창을 띄울 수 없어 '홈 화면에 추가' 방법을 그림으로 알려준다. 첫 방문에 한 번, 그 뒤로는 환경설정에서
const UA = navigator.userAgent, IOS = (/iPhone|iPad|iPod/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1) && !navigator.standalone && !matchMedia('(display-mode:standalone)').matches && /github\.io$|^localhost$/.test(location.hostname);
const KAKAO = /KAKAOTALK/i.test(UA), INAPP = KAKAO || /Instagram|FBAN|FBAV|NAVER|DaumApps|\bLine\//i.test(UA); // 다른 앱 안의 브라우저
function guide(back) {
  const step = (pic, text) => `<li><span>${pic}</span><p>${text}</p></li>`, svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`, dots = svg('<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></g>');
  save.a2h = 1; keep();
  if (INAPP) return say(_('사파리에서 열어 주세요', 'Open in Safari'), `<p>${_('지금은 다른 앱 안에서 열려 있어요. 사파리로 열면 홈 화면에 추가할 수 있어요.', 'You are inside another app. Open this in Safari to add it to your Home Screen.')}</p><ol class="ios">${KAKAO ? step(svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>'), _('아래 <u>사파리로 열기</u>를 눌러요. 안 열리면 링크를 복사해 사파리에 붙여 넣어요.', 'Tap <u>Open in Safari</u> below. If nothing happens, copy the link and paste it into Safari.')) : step(dots, _('화면의 메뉴에서 <u>사파리로 열기</u>를 눌러요.', 'Choose <u>Open in Safari</u> or <u>Open in browser</u> from the menu.')) + step(svg('<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V5.500A1.500 1.500 0 0 0 14.500 4h-9A1.500 1.500 0 0 0 4 5.500v9A1.500 1.500 0 0 0 5.500 16H8"/>'), _('메뉴가 없으면 링크를 복사해 사파리에 붙여 넣어요.', 'No menu? Copy the link and paste it into Safari.'))}</ol>`,
    [[_('나중에', 'Later'), back, 'alt'], ...KAKAO ? [[_('링크 복사', 'Copy link'), () => { guide(back); link(); }, 'alt'], [_('사파리로 열기', 'Open in Safari'), () => { guide(back); location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(Share.URL_); }]] : [[_('링크 복사', 'Copy link'), () => { guide(back); link(); }]]], true);
  say(_('홈 화면에 추가하기', 'Add to Home Screen'), `<p>${_('앱처럼 아이콘을 눌러 바로 열 수 있어요.', 'Open the game from an icon, just like an app.')}</p><ol class="ios">${step(svg('<path d="M12 15V3.500M7.500 8L12 3.500 16.500 8M8 10.500H5.500v10h13v-10H16"/>'), _('<u>공유 버튼</u>을 눌러요. 안 보이면 점 세 개 버튼 안에 있어요.', 'Tap the <u>Share</u> button. If you cannot see it, look inside the three-dot button.'))}${step(svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>'), _('목록을 내려 <u>홈 화면에 추가</u>를 누르고, <u>추가</u>를 눌러요.', 'Scroll down, tap <u>Add to Home Screen</u>, then tap <u>Add</u>.'))}${step('<img alt="" src="icon-192.png">', _('홈 화면에 생긴 <u>Anicube 3D</u>로 시작해요.', 'Start from the new <u>Anicube 3D</u> icon.'))}</ol><p class="tiny">${got() ? _('지금까지의 기록은 여기에만 남고, 홈 화면 앱으로 옮겨지지 않을 수 있어요.', 'Your progress so far stays here and may not move to the Home Screen app.') : _('기록이 따로 저장될 수 있으니 추가한 아이콘으로 시작하는 게 좋아요.', 'Progress may be saved separately, so it is best to start from the icon.')}</p>`, [[_('알겠어요', 'Got it'), back]], true);
}
const link = async () => toast(await Share.copy(Share.URL_) ? _('링크를 복사했어요.', 'Link copied.') : _('복사하지 못했어요. 다시 눌러 주세요.', 'Could not copy. Please try again.'));
const SW = () => [['bgm', _('배경 음악', 'Music')], ['sfx', _('효과음', 'Sound effects')], ...navigator.vibrate ? [['vib', _('진동', 'Vibration')]] : [], ['peek', _('필요한 색 항상 보기', 'Always show needed colors')]], VER = '1.2';
function settings() {
  const play = !$('play').hidden; if (play && over) return; if (play) paused = true; else deeper();
  const line = (act, name, cls = '') => `<button class="ln ${cls}" data-act="${act}">${name}</button>`;
  say(play ? _('잠깐 멈춤', 'Paused') : _('환경설정', 'Settings'), `<div class="set">${SW().map(([k, n]) => `<button class="ln sw" role="switch" aria-checked="${!!save[k]}" data-act="flip" data-k="${k}">${n}<i></i></button>`).join('')}${play ? '' : `<div class="ln sw"><span>${_('언어', 'Language')}</span><span class="seg">${[['en', 'English'], ['ko', '한국어']].map(([k, n]) => `<button lang="${k}" aria-pressed="${save.lang === k}" data-act="lang" data-k="${k}">${n}</button>`).join('')}</span></div>`}${line('help', _('게임 방법', 'How to play'))}${play ? '' : line('invite', _('친구에게 알리기', 'Tell a friend')) + (ask ? line('install', _('앱으로 설치', 'Install app')) : '') + (IOS ? line('home', _('홈 화면에 추가', 'Add to Home Screen')) : '') + line('policy', _('개인정보처리방침', 'Privacy policy')) + line('wipe', _('기록 초기화', 'Reset progress'), 'red')}</div>${play ? '' : `<p class="ver">Anicube 3D ${VER}</p>`}`,
    play ? [[_('그만하기', 'Quit'), up, 'alt'], [_('계속하기', 'Resume'), () => { paused = false; }]] : [[_('닫기', 'Close'), shut]], true);
}
const ACT = {
  flip(b) { const k = b.dataset.k; save[k] = !save[k]; keep(); b.setAttribute('aria-checked', save[k]); if (k === 'bgm') tune(); if (k === 'sfx') tone(7, .2); if (k === 'vib') buzz(40); if (k === 'peek' && S) hud(); },
  lang(b) { save.lang = b.dataset.k; keep(); speak(); quick(); choose(cur); settings(); $('say').querySelector('[data-k=' + save.lang + ']').focus({ preventScroll: true }); },
  help() { say(_('게임 방법', 'How to play'), RULE() + LENS() + PAIR() + BOX() + COLD() + KEYS() + _('<p>남은 친구가 빈 칸에 모두 앉을 수 있으면 자동으로 마무리돼요. 아이템을 안 쓰면 별 3개예요.</p><p>처음 깨는 판을 이어서 깨면 <u>연승 선물</u>을 받고 시작해요. 선물은 써도 별이 줄지 않아요. 중간에 처음부터 다시 하면 연승이 끊겨요.</p>', '<p>When every friend left fits in the empty slots, the level finishes by itself. Use no items for 3 stars.</p><p>Clear new levels in a row to start the next one with <u>streak gifts</u>. Gifts never cost stars. Starting over ends the streak.</p>'), [[_('알겠어요', 'Got it'), settings]], true); },
  async invite() { const r = await Share.send(_('동물 친구들과 한 겹씩 쌓는 3D 큐브 퍼즐, 같이 해요!', 'Build 3D cube models with animal friends. Come play Anicube 3D!')); if (r === 'copied') toast(_('링크를 복사했어요. 붙여 넣어 보내세요.', 'Link copied. Paste it to send.')); if (r === 'failed') toast(_('보내지 못했어요. 다시 눌러 주세요.', 'Could not send. Please try again.')); },
  install() { ask?.prompt(); ask = null; settings(); },
  home() { guide(settings); },
  policy() { location.href = 'privacy.html' + _('#ko', ''); },
  wipe() { say(_('기록을 모두 지울까요?', 'Erase all progress?'), _('<p>모은 작품, 별, 오늘의 큐브 기록, 하던 판이 모두 사라지고 되돌릴 수 없어요. 소리 설정은 그대로 둬요.</p>', '<p>Your collection, stars, Daily Cube records and unfinished levels will be gone for good. Sound and language settings stay.</p>'), [[_('지우기', 'Erase'), () => { try { for (const k of Object.keys(localStorage)) if (k.startsWith('memcube-run-')) localStorage.removeItem(k); } catch { } for (const k of ['done', 'star', 'days', 'pair', 'box', 'ice', 'key', 'lens', 'win', 'last']) delete save[k]; save.done = {}; keep(); base = IDS[0]; shut(); choose(base); toast(_('처음부터 새로 시작해요.', 'Fresh start!')); }, 'alt'], [_('그대로 두기', 'Keep it'), settings]], true); },
};
$('gear').onclick = $('menu').onclick = settings;

let front = 0, cheer = 0, prev = 0, spinV = .5;
// 느린 기기에서는 그림자 정밀도와 해상도를 스스로 낮춘다
let slow = 0; function pace(dt) { slow = Math.max(0, slow + (dt > .03 ? dt : -dt * 2)); if (slow > 2 && low < 2) { slow = 0; low++; if (low === 1) R.setPixelRatio(Math.min(devicePixelRatio, 1.25)); else { R.shadowMap.enabled = false; sun.castShadow = false; } } }
function frame(ms) {
  const now = ms / 1000, dt = Math.min(.05, now - prev); prev = now;
  if (!$('shelf').hidden) { if (shooting.length) snap(); return requestAnimationFrame(frame); }
  tick(dt, now); if (over || !fly.length) tails.count = 0; { const g = calm ? 1 : 1 + .14 * Math.sin(now * 5); for (const m of [ghost, behind]) m.material.color.setScalar(g); } zoom(dt); effects(dt, now); if (target && !drag) { const k = calm ? 1 : 1 - Math.exp(-dt * 6); yaw += (target[0] - yaw) * k; tilt += (target[1] - tilt) * k; spinV = 0; aim(); if (Math.abs(target[0] - yaw) + Math.abs(target[1] - tilt) < .01) target = null; } else if (!drag) { spinV += ((focus ? 0 : S && !over ? .3 : .5) * (calm ? .5 : 1) - spinV) * Math.min(1, dt * 1.6); yaw += spinV * dt; } // 가만히 둬도 천천히 한 바퀴씩 돈다. 손으로 밀면 그 힘이 남았다가 잦아든다
  cheer = Math.max(0, cheer - dt / 1.6); const turn = calm ? 0 : (1 - (1 - cheer) ** 3) * -6.283 + (cheer > 0 ? front * cheer ** 2 : 0);
  spin.position.y = body.y * .8; spin.scale.set(1 - body.y * .035, 1 + body.y * .07, 1 - body.y * .035);
  spin.rotation.y = yaw + turn; pace(dt); spin.updateMatrixWorld(); R.render(scene, cam); requestAnimationFrame(frame);
}
cur = save.last && INFO[save.last] && kept(save.last) ? save.last : IDS.find(id => !save.done[id] && unlocked(id)) || IDS[0]; base = cur; keep(); home(); fit(); document.fonts?.ready.then(measure); requestAnimationFrame(frame);
try { for (const k of Object.keys(localStorage)) if (k.startsWith('memcube-run-day-') && k !== 'memcube-run-day-' + dayOf()) localStorage.removeItem(k); } catch { } // 지난 날의 하던 판
if (IOS && !save.a2h) { deeper(); guide(shut); }
window.__cube = { get S() { return S; }, enter, get cur() { return cur; }, get over() { return over; }, get left() { return left; }, get fly() { return fly.length; }, moves, send, solve, begin };

// ── 설치와 오프라인 ── claude.ai 미리보기 안에서는 쓸 수 없어 조용히 넘어간다
if (/github\.io$|^localhost$/.test(location.hostname) && 'serviceWorker' in navigator) {
  // 열 때와 앱으로 돌아올 때 새 버전을 직접 확인한다(브라우저에 맡기면 확인이 늦거나 빠진다). 받은 버전은 첫 화면에서만 적용해 놀던 판을 끊지 않는다
  const W = navigator.serviceWorker; let had = !!W.controller, fresh = false; const swap = () => { if (fresh && !$('home').hidden) { fresh = false; location.reload(); } };
  const packed = navigator.userAgent.match(/memcube-\w+/)?.[0]; // 안드로이드 앱에 담긴 버전. 첫 실행에서 더 새 버전을 받았으면 바로 바꾼다
  W.addEventListener('controllerchange', async () => { const go = had || packed && !(await caches.has(packed)); had = true; if (go) { fresh = true; swap(); } });
  W.register('sw.js').then(r => { const look = () => r.update().catch(() => { }); look(); document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); }); }).catch(() => { });
  new MutationObserver(swap).observe($('home'), { attributes: true, attributeFilter: ['hidden'] });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
}
