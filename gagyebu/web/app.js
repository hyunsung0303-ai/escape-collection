'use strict';
const PV = 1; // 해석기를 고치면 올린다 → '못 읽은 알림'을 새 해석기로 다시 읽는다
const N = window.Native || mock();
const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const won = n => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('ko-KR') + '원';
const two = n => String(n).padStart(2, '0');
const D = ts => new Date(ts), ym = ts => D(ts).getFullYear() + '-' + two(D(ts).getMonth() + 1), ymd = ts => ym(ts) + '-' + two(D(ts).getDate());
const hm = ts => two(D(ts).getHours()) + ':' + two(D(ts).getMinutes());
let cfg, txs, lg, raws = new Map(), tab = 'list', month = ym(Date.now()), filt = 'all', selM = null;
const learned = () => cfg.learned, opt = () => ({ me: cfg.me });

function load() {
  const d = JSON.parse(N.docs());
  cfg = Object.assign({ start: '2027-01-01', me: '', budget: 0, last: 0, learned: {}, pv: PV, backup: 0 }, JSON.parse(d.cfg || '{}'));
  txs = []; lg = {};
  for (const k in d) { if (k.startsWith('tx:')) txs.push(JSON.parse(d[k])); else if (k.startsWith('lg:')) lg[k.slice(3)] = JSON.parse(d[k]); }
}
function save(changed, logs) {
  const o = { cfg: JSON.stringify(cfg) };
  for (const x of changed || []) o['tx:' + x.id] = x.gone ? null : JSON.stringify(x);
  for (const k in logs || {}) { if (logs[k].s === 'tx') { delete lg[k]; o['lg:' + k] = null; } else { lg[k] = logs[k]; o['lg:' + k] = JSON.stringify(logs[k]); } }
  N.put(JSON.stringify(o));
}
window.sync = function () {
  const nw = JSON.parse(N.raws(String(raws.size ? Math.max(...raws.keys()) : 0)));
  nw.forEach(r => raws.set(r.id, r));
  let todo = nw.filter(r => r.id > cfg.last);
  if (cfg.pv !== PV) { todo = [...raws.values()].filter(r => r.id <= cfg.last && lg[r.id] && lg[r.id].s === 'unknown').concat(todo); cfg.pv = PV; }
  if (todo.length) {
    const r = Parser.ingest(todo, txs, learned(), opt());
    cfg.last = Math.max(cfg.last, ...todo.map(x => x.id));
    save(r.changed, r.log);
  }
  if (!dlg.open) render();
};
const review = () => txs.filter(x => x.review).sort((a, b) => b.ts - a.ts);
const unknown = () => Object.keys(lg).filter(k => lg[k].s === 'unknown' && raws.has(+k)).map(k => raws.get(+k)).reverse();
const total = (list, t) => list.reduce((s, x) => s + (x.type === t ? x.amt : 0), 0);
const isTrial = m => m < cfg.start.slice(0, 7);
function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }

function render() {
  const n = review().length + unknown().length;
  $('#nav').innerHTML = [['list', '내역'], ['stat', '통계'], ['chk', '확인' + (n ? `<i>${n}</i>` : '')], ['set', '설정']].map(([k, l]) => `<button data-tab="${k}" ${tab === k ? 'aria-current="page"' : ''}>${l}</button>`).join('');
  $('#fab').hidden = tab !== 'list';
  app.innerHTML = !N.granted() && !cfg.skip ? vSetup() : ({ list: vList, stat: vStat, chk: vChk, set: vSet })[tab]();
}
const steps = `<ol><li>아래 <b>알림 접근 켜기</b>를 눌러 목록에서 <b>자동 가계부</b>를 켭니다.</li><li>"제한된 설정"이라며 막히면 <b>앱 정보 열기</b> → 오른쪽 위 <b>⋮</b> → <b>제한된 설정 허용</b>을 누른 뒤 1번을 다시 합니다.</li></ol>
<button class="btn pri" data-a="access">알림 접근 켜기</button><button class="btn" data-a="info">앱 정보 열기</button>`;
const vSetup = () => `<div class="card" style="margin-top:20px"><h3>입출금 알림을 읽을 수 있게 해주세요</h3><p>은행·카드 알림이 오면 자동으로 장부에 적습니다. 이 앱에는 인터넷 권한이 없어 내역이 폰 밖으로 나가지 않습니다.</p>${steps}<button class="btn" data-a="skip">나중에 하기</button></div>`;
const monBar = () => `<div class="mon"><button data-a="pm" aria-label="이전 달">‹</button><h1>${month.slice(0, 4)}년 ${+month.slice(5)}월</h1><button data-a="nm" aria-label="다음 달">›</button></div>`;

function row(x) {
  const c = x.type === 'in' ? 'in' : x.type === 'move' ? 'move' : '';
  const amt = x.fx && !x.amt ? esc(x.fx) : (x.type === 'in' ? '+' : '') + won(x.amt);
  return `<button class="row" data-tx="${esc(x.id)}"><div><strong>${esc(x.m || '(이름 없음)')}${x.review ? '<span class="tag">확인</span>' : ''}</strong><small>${hm(x.ts)} · ${esc(x.cat)}${x.cancel ? ' · 취소' : ''}${x.inst ? ` · ${x.inst}개월` : ''} · ${esc(x.src)}${x.raws && x.raws.length > 1 ? ` · 알림 ${x.raws.length}개 합침` : ''}</small>${x.memo ? `<small style="display:block">${esc(x.memo)}</small>` : ''}</div><span class="num ${c}">${amt}</span></button>`;
}
function vList() {
  const all = txs.filter(x => ym(x.ts) === month), o = total(all, 'out'), i = total(all, 'in');
  const list = all.filter(x => filt === 'all' || x.type === filt).sort((a, b) => b.ts - a.ts);
  let h = '';
  if (!N.granted()) h += `<div class="note">알림 접근이 꺼져 있어 자동 기록이 멈춰 있습니다.<button data-a="setup">켜는 방법 보기</button></div>`;
  else if (txs.length > 20 && Date.now() - cfg.backup > 30 * 864e5) h += `<div class="note">백업한 지 한 달이 넘었습니다. 폰을 잃어버리면 내역도 사라집니다.<button data-a="backup">지금 백업하기</button></div>`;
  if (isTrial(month)) h += `<div class="note">연습 기간입니다. 정식 가계부는 ${cfg.start.replace(/-0?/g, '.')}부터이고, 연습 기록은 설정에서 한 번에 지울 수 있습니다.</div>`;
  h += monBar() + `<div class="sum"><span>이번 달 쓴 돈</span><b class="big num">${won(o)}</b>`;
  if (cfg.budget) { const p = Math.round(o / cfg.budget * 100); h += `<div class="bar ${p > 100 ? 'over' : ''}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div><span>예산 ${won(cfg.budget)} 중 ${p}% · ${o > cfg.budget ? won(o - cfg.budget) + ' 초과' : won(cfg.budget - o) + ' 남음'}</span>`; }
  h += `<div class="two"><div><span>들어온 돈</span><b class="num">${won(i)}</b></div><div><span>차액</span><b class="num">${won(i - o)}</b></div></div></div>`;
  h += `<div class="chips">${[['all', '전체'], ['out', '지출'], ['in', '수입'], ['move', '이체']].map(([k, l]) => `<button data-f="${k}" aria-pressed="${filt === k}">${l}</button>`).join('')}</div>`;
  if (!list.length) return h + `<p class="empty">아직 기록이 없습니다.<br>은행·카드 알림이 오면 여기에 자동으로 적힙니다.</p>`;
  const days = {}; list.forEach(x => (days[ymd(x.ts)] = days[ymd(x.ts)] || []).push(x));
  for (const d in days) { const s = total(days[d], 'out'), t = D(days[d][0].ts); h += `<h2><span>${t.getDate()}일 ${'일월화수목금토'[t.getDay()]}요일</span><span class="num">${s ? won(s) : ''}</span></h2><div class="list">${days[d].map(row).join('')}</div>`; }
  return h;
}
function vStat() {
  const all = txs.filter(x => ym(x.ts) === month && x.type === 'out'), o = total(all, 'out'), y = month.slice(0, 4);
  const by = {}; all.forEach(x => { by[x.cat] = (by[x.cat] || 0) + x.amt; });
  const cs = Object.entries(by).filter(c => c[1]).sort((a, b) => b[1] - a[1]), mx = Math.max(1, ...cs.map(c => c[1]));
  let h = monBar() + `<div class="card"><h3>분류별 지출 <span class="num">${won(o)}</span></h3>` + (cs.length ? cs.map(([c, v]) => `<button class="cat" data-cat="${esc(c)}"><b>${esc(c)} <small>${o > 0 ? Math.round(v / o * 100) : 0}%</small></b><span class="num">${won(v)}</span><span class="t"><i style="width:${Math.max(0, v) / mx * 100}%"></i></span></button>`).join('') : '<p>이 달에는 지출이 없습니다.</p>') + '</div>';
  const ms = Array.from({ length: 12 }, (_, k) => { const l = txs.filter(x => ym(x.ts) === y + '-' + two(k + 1)); return { i: total(l, 'in'), o: total(l, 'out') }; });
  const top = Math.max(1, ...ms.flatMap(m => [m.i, m.o])), px = v => Math.max(0, v) / top * 118, s = selM == null ? +month.slice(5) - 1 : selM;
  h += `<div class="card"><h3>${y}년 흐름</h3><p class="lg"><span><i style="background:var(--in)"></i>수입</span><span><i style="background:var(--out)"></i>지출</span></p>
  <p class="num"><b style="color:var(--ink)">${s + 1}월</b> 수입 ${won(ms[s].i)} · 지출 ${won(ms[s].o)}</p>
  <div class="yr">${ms.map((m, k) => `<button data-m="${k}" aria-pressed="${k === s}" aria-label="${k + 1}월 수입 ${won(m.i)}, 지출 ${won(m.o)}"><i class="a" style="height:${px(m.i)}px"></i><i class="b" style="height:${px(m.o)}px"></i></button>`).join('')}</div><div class="yx">${ms.map((_, k) => `<span>${k + 1}</span>`).join('')}</div>
  <details style="margin-top:12px"><summary>표로 보기</summary><table><tr><th>월</th><th>수입</th><th>지출</th><th>차액</th></tr>${ms.map((m, k) => m.i || m.o ? `<tr class="num"><td>${k + 1}월</td><td>${won(m.i)}</td><td>${won(m.o)}</td><td>${won(m.i - m.o)}</td></tr>` : '').join('')}<tr class="num"><td>합계</td><td>${won(ms.reduce((a, m) => a + m.i, 0))}</td><td>${won(ms.reduce((a, m) => a + m.o, 0))}</td><td>${won(ms.reduce((a, m) => a + m.i - m.o, 0))}</td></tr></table></details></div>`;
  return h;
}
function vChk() {
  const r = review(), u = unknown(), ig = Object.keys(lg).filter(k => lg[k].s === 'ignore' && raws.has(+k)).slice(-50).reverse();
  let h = `<div class="mon"><h1 style="text-align:left">확인할 것</h1></div>`;
  if (!r.length && !u.length) h += `<p class="empty">확인할 거래가 없습니다.</p>`;
  if (r.length) h += `<h2>내용이 덜 채워진 거래</h2><div class="list">${r.map(row).join('')}</div>`;
  if (u.length) h += `<h2>읽지 못한 알림</h2>` + u.map(x => `<div class="card"><b>${esc(x.label)} · ${esc(x.title)}</b><p>${ymd(x.ts)} ${hm(x.ts)} · ${esc(lg[x.id].w)}</p><pre>${esc(x.text)}</pre><button class="btn pri" data-a="mk" data-id="${x.id}">거래로 적기</button><button class="btn" data-a="ig" data-id="${x.id}">거래 아님</button></div>`).join('') + `<button class="btn" data-a="shareu">읽지 못한 알림 공유하기 (숫자 가림)</button>`;
  if (ig.length) h += `<details style="margin-top:24px"><summary>자동으로 제외한 알림 ${ig.length}개</summary>${ig.map(k => { const x = raws.get(+k); return `<div class="card" style="margin-top:8px"><p>${ymd(x.ts)} ${hm(x.ts)} · ${esc(lg[k].w)}</p><pre>${esc(x.title)}\n${esc(x.text)}</pre><button class="btn" data-a="mk" data-id="${k}">거래로 적기</button></div>`; }).join('')}</details>`;
  return h;
}
function vSet() {
  const last = raws.size ? Math.max(...[...raws.values()].map(r => r.ts)) : 0, by = {};
  raws.forEach(r => { by[r.label] = Math.max(by[r.label] || 0, r.ts); });
  const trial = txs.filter(x => ymd(x.ts) < cfg.start).length;
  return `<div class="mon"><h1 style="text-align:left">설정</h1></div>
  <div class="card"><h3>자동 기록 ${N.granted() ? (N.connected() ? '켜짐' : '연결 중') : '꺼짐'}</h3><p>${last ? `마지막으로 받은 알림: ${ymd(last)} ${hm(last)}` : '아직 받은 입출금 알림이 없습니다.'}</p>${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([l, t]) => `<p>${esc(l)} — ${ymd(t)}</p>`).join('')}<button class="btn" data-a="access">알림 접근 설정</button><button class="btn" data-a="info">앱 정보 (배터리·제한된 설정)</button></div>
  <div class="card"><label style="margin:0">내 이름<input id="me" value="${esc(cfg.me)}" placeholder="통장에 찍히는 이름" autocomplete="off"></label><p>내 이름으로 오간 돈은 '내 계좌 이체'로 보고 수입·지출에서 뺍니다.</p>
  <label>한 달 예산 (원)<input id="budget" inputmode="numeric" value="${cfg.budget || ''}" placeholder="비워두면 표시하지 않음"></label>
  <label>가계부 시작일<input id="start" type="date" value="${esc(cfg.start)}"></label><button class="btn pri" data-a="saveset">저장</button></div>
  <div class="card"><h3>백업</h3><p>내역은 이 폰에만 있습니다. 백업 파일을 구글 드라이브 등에 저장해 두세요. ${cfg.backup ? '마지막 백업: ' + ymd(cfg.backup) : '아직 백업한 적이 없습니다.'}</p><button class="btn pri" data-a="backup">백업 파일 저장</button><button class="btn" data-a="csv">엑셀용(CSV)으로 내보내기</button><button class="btn" data-a="restore">백업에서 복원</button></div>
  ${trial ? `<div class="card"><h3>연습 기록 ${trial}건</h3><p>시작일(${cfg.start}) 전에 적힌 기록입니다.</p><button class="btn del" data-a="wipe">연습 기록 모두 지우기</button></div>` : ''}`;
}

function sheet(h) { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
let ed = null;
const catOpts = (t, c) => Parser.CATS[t].map(k => `<option ${k === c ? 'selected' : ''}>${k}</option>`).join('');
function edit(x, isNew, rawId) {
  ed = { x, isNew, rawId };
  const rs = (x.raws || []).map(i => raws.get(i)).filter(Boolean);
  sheet(`<h3>${isNew ? '거래 적기' : '거래 고치기'}</h3>
  ${isNew && !rawId ? `<label>받은 문자 붙여넣기 (선택)<textarea id="paste" rows="2" placeholder="은행·카드 문자를 붙여넣으면 자동으로 채웁니다"></textarea></label>` : ''}
  ${x.fx ? `<p class="note" style="margin-top:12px">해외 결제 ${esc(x.fx)} — 원화 금액을 적어주세요.</p>` : ''}
  <label>종류<select id="e_type">${[['out', '지출'], ['in', '수입'], ['move', '이체 (합계에서 제외)']].map(([k, l]) => `<option value="${k}" ${x.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  <label>금액 (원)<input id="e_amt" inputmode="${x.amt < 0 ? 'text' : 'numeric'}" value="${x.amt || ''}"></label>
  <label>내용<input id="e_m" value="${esc(x.m)}" placeholder="가게나 사람 이름" autocomplete="off"></label>
  <label>분류<select id="e_cat">${catOpts(x.type, x.cat)}</select></label>
  <label style="color:var(--ink)"><input type="checkbox" id="e_learn" checked>다음부터 같은 이름은 이 분류로</label>
  <label>날짜와 시각<input id="e_ts" type="datetime-local" value="${ymd(x.ts)}T${hm(x.ts)}"></label>
  <label>메모<input id="e_memo" value="${esc(x.memo)}" autocomplete="off"></label>
  <button class="btn pri" data-a="esave">저장</button>
  ${rs.length ? `<details style="margin-top:12px"><summary>받은 알림 원문</summary>${rs.map(r => `<pre>${esc(r.label)} · ${esc(r.title)}\n${esc(r.text)}</pre>`).join('')}</details>` : ''}
  ${rs.length > 1 ? '<button class="btn" data-a="split">서로 다른 거래로 나누기</button>' : ''}
  <button class="btn" data-a="close">닫기</button>${isNew ? '' : '<button class="btn del" data-a="edel">이 거래 지우기</button>'}`);
}
const blank = ts => ({ id: 'm' + Date.now(), ts: ts || Date.now(), type: 'out', cat: '식비', amt: 0, m: '', src: '직접 입력', memo: '', raws: [] });
function saveEdit() {
  const x = ed.x, amt = parseInt($('#e_amt').value.replace(/[,\s원]/g, '').replace('−', '-'), 10), ts = new Date($('#e_ts').value).getTime();
  if (!amt) return toast('금액을 숫자로 적어주세요'); if (!ts) return toast('날짜를 확인해주세요');
  const before = x.type + x.cat;
  Object.assign(x, { type: $('#e_type').value, cat: $('#e_cat').value, amt, m: $('#e_m').value.trim(), memo: $('#e_memo').value.trim(), review: false, edited: true });
  if (Math.floor(x.ts / 6e4) !== Math.floor(ts / 6e4)) x.ts = ts;
  const ch = [x], key = x.m.replace(/\s/g, '');
  if ($('#e_learn').checked && key && (ed.isNew || before !== x.type + x.cat)) {
    const dir = x.dir || (x.type === 'move' ? 'out' : x.type);
    cfg.learned[dir + ':' + key] = { type: x.type, cat: x.cat };
    let n = 0;
    for (const y of txs) if (y !== x && !y.edited && !y.pair && y.dir === dir && y.m.replace(/\s/g, '') === key) { y.type = x.type; y.cat = x.cat; ch.push(y); n++; }
    if (n) toast(`같은 이름 ${n}건도 바꿨습니다`);
  }
  let logs; if (ed.isNew) { txs.push(x); if (ed.rawId) { x.raws = [ed.rawId]; logs = { [ed.rawId]: { s: 'tx' } }; } month = ym(x.ts); }
  save(ch, logs); dlg.close(); render();
}
function remove(list) {
  const logs = {};
  for (const x of list) { x.gone = true; (x.raws || []).forEach(i => { logs[i] = { s: 'deleted', w: '지운 거래' }; }); }
  // 이체 짝을 지우면 남은 쪽의 짝 표시를 푼다
  const mates = txs.filter(y => !y.gone && y.pair && list.some(x => x.id === y.pair)); mates.forEach(y => { delete y.pair; });
  txs = txs.filter(y => !y.gone); save([...list, ...mates], logs);
}
function ask(msg, yes, fn) { sheet(`<h3>${msg}</h3><button class="btn pri" id="yes">${yes}</button><button class="btn" data-a="close">취소</button>`); $('#yes').onclick = () => { dlg.close(); fn(); render(); }; }
const mask = s => String(s).replace(/[가-힣](?=[가-힣]{1,3}\s?님)/g, '○').replace(/\d/g, '0');
let afterSave = null;
window.saved = () => { if (afterSave) afterSave(); afterSave = null; toast('저장했습니다'); render(); };
window.onBack = () => { if (dlg.open) { dlg.close(); return true; } if (tab !== 'list') { tab = 'list'; render(); return true; } return false; };

const A = {
  access: () => N.openAccess(), info: () => N.openAppInfo(), skip: () => { cfg.skip = true; save(); render(); }, setup: () => sheet(`<h3>알림 접근 켜기</h3>${steps}<button class="btn" data-a="close">닫기</button>`),
  pm: () => shift(-1), nm: () => shift(1), close: () => { dlg.close(); render(); }, esave: saveEdit,
  edel: () => { const x = ed.x; ask('이 거래를 지울까요?', '지우기', () => remove([x])); },
  split: () => {
    const x = ed.x, rest = x.raws.slice(1), ch = [x]; x.raws = [x.raws[0]]; x.keys = [x.keys[0]]; x.noMerge = true;
    for (const i of rest) { const y = Parser.ingest([raws.get(i)], [], learned(), opt()).changed[0]; if (y) { y.noMerge = true; txs.push(y); ch.push(y); } }
    save(ch); dlg.close(); render(); toast('나눴습니다');
  },
  mk: e => { const r = raws.get(+e.dataset.id); const b = blank(r.ts); b.src = r.label; edit(b, true, r.id); },
  ig: e => { save([], { [e.dataset.id]: { s: 'ignore', w: '직접 제외함' } }); render(); },
  shareu: () => N.share('가계부 앱이 읽지 못한 알림입니다 (숫자는 0으로 가림)\n\n' + unknown().slice(0, 20).map(r => `앱: ${r.label} (${r.pkg})\n제목: ${mask(r.title)}\n내용: ${mask(r.text)}`).join('\n---\n')),
  saveset: () => {
    cfg.me = $('#me').value.trim(); cfg.budget = parseInt($('#budget').value.replace(/\D/g, ''), 10) || 0; cfg.start = $('#start').value || cfg.start;
    const ch = []; const key = cfg.me.replace(/\s/g, '');
    if (key) for (const x of txs) if (!x.edited && !x.card && x.type !== 'move' && x.m.replace(/\s/g, '') === key) { x.type = 'move'; x.cat = '내 계좌 이체'; ch.push(x); }
    save(ch); toast('저장했습니다'); render();
  },
  backup: () => { const t = Date.now(); afterSave = () => { cfg.backup = t; save(); }; N.save(`가계부백업_${ymd(t)}.json`, 'application/json', JSON.stringify({ app: 'gagyebu', v: 1, at: t, raws: [...raws.values()], docs: { ...JSON.parse(N.docs()), cfg: JSON.stringify({ ...cfg, backup: t }) } })); },
  csv: () => {
    // 엑셀이 =,+,-,@ 로 시작하는 글자를 수식으로 실행하지 않게 막는다
    const q = s => '"' + String(s == null ? '' : s).replace(/^[=+\-@\t]/, "'$&").replace(/"/g, '""') + '"', T = { out: '지출', in: '수입', move: '이체' };
    N.save(`가계부_${ymd(Date.now())}.csv`, 'text/csv', '\ufeff날짜,시각,종류,분류,내용,금액,수단,메모\r\n' + txs.filter(x => ymd(x.ts) >= cfg.start).sort((a, b) => a.ts - b.ts).map(x => [ymd(x.ts), hm(x.ts), T[x.type], q(x.cat), q(x.m), x.amt, q(x.src), q(x.memo)].join(',')).join('\r\n'));
  },
  restore: () => ask('지금 폰의 내역을 모두 지우고 백업 내용으로 바꿉니다.', '백업 파일 고르기', () => N.restore()),
  wipe: () => ask(`${cfg.start} 전 연습 기록을 모두 지울까요? 되돌릴 수 없습니다.`, '모두 지우기', () => { remove(txs.filter(x => ymd(x.ts) < cfg.start)); toast('지웠습니다'); }),
};
function shift(n) { const d = new Date(+month.slice(0, 4), +month.slice(5) - 1 + n, 1); month = ym(d); selM = null; render(); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.a) A[d.a](b);
  else if (d.tab) { tab = d.tab; render(); scrollTo(0, 0); }
  else if (d.f) { filt = d.f; render(); }
  else if (d.tx) edit(txs.find(x => x.id === d.tx));
  else if (d.m) { selM = +d.m; render(); }
  else if (d.cat) sheet(`<h3>${+month.slice(5)}월 ${esc(d.cat)}</h3><div class="list">${txs.filter(x => ym(x.ts) === month && x.type === 'out' && x.cat === d.cat).sort((p, q) => q.amt - p.amt).map(row).join('')}</div><button class="btn" data-a="close">닫기</button>`);
  else if (b.id === 'fab') edit(blank(), true);
});
document.addEventListener('change', e => { if (e.target.id === 'e_type') $('#e_cat').innerHTML = catOpts(e.target.value); });
document.addEventListener('input', e => {
  if (e.target.id !== 'paste') return;
  const p = Parser.parse({ id: 0, pkg: 'paste', label: '', title: '', chat: true, text: e.target.value, ts: Date.now() }, opt());
  if (p.status !== 'tx') return;
  const c = Parser.categorize(p.tx, learned(), opt());
  Object.assign(ed.x, { src: p.src || '직접 입력', card: p.tx.card, inst: p.tx.inst, fx: p.tx.fx, cancel: p.tx.cancel });
  $('#e_type').value = c.type; $('#e_cat').innerHTML = catOpts(c.type, c.cat); $('#e_amt').value = p.tx.amt || ''; $('#e_m').value = p.tx.m; $('#e_ts').value = `${ymd(p.tx.ts)}T${hm(p.tx.ts)}`;
});

/* 브라우저에서 화면을 볼 때 쓰는 가짜 저장소 (폰에서는 쓰이지 않음) */
function mock() { const m = window.__mock || { raws: [], docs: {} }; return { raws: a => JSON.stringify(m.raws.filter(r => r.id > +a)), docs: () => JSON.stringify(m.docs), put: s => { const o = JSON.parse(s); for (const k in o) o[k] === null ? delete m.docs[k] : m.docs[k] = o[k]; }, granted: () => m.granted !== false, connected: () => true, openAccess() { }, openAppInfo() { }, save: (n, t, b) => { window.__saved = b; window.saved(); }, restore() { }, share: t => { window.__shared = t; } }; }

load(); sync(); if (N.ready) N.ready();
