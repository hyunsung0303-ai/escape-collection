// 새로 생겼거나 다시 열린 맞춤 혜택 찾기
// node newcheck.js '<조건 JSON: sido, city, born, sex, income, life, home, biz>' [이전 갱신일 YYYY-MM-DD]
// 비교 기준(app/data/seen.json)이 없으면 이전 갱신일 이틀 전부터 등록된 것을 새 혜택으로 본다.
const fs = require('fs'), path = require('path');
const { match, daysLeft } = require('./app/match.js');

// 생일을 모르므로 올해 가능한 두 나이 중 하나라도 맞으면 대상으로 본다
function best(r, p, year) {
  const [a, b] = [year - p.born, year - p.born - 1].map(age => match(r, { ...p, age }));
  const rank = { ok: 0, check: 1, special: 2, no: 3 };
  return rank[a.state] <= rank[b.state] ? a : b;
}
function findNew(rows, p, seen, since, now = new Date()) {
  const open = due => { const d = daysLeft(due, now); return d === null || d >= 0; };
  return rows.flatMap(r => {
    if (!open(r.due)) return [];
    let kind;
    if (!seen) kind = since && String(r.reg || '').slice(0, 8) >= since ? '새 혜택' : null;
    else if (!(r.id in seen)) kind = '새 혜택';
    else if (seen[r.id] !== (r.due || '') && !open(seen[r.id])) kind = '다시 열림';
    const m = kind && best(r, p, now.getFullYear());
    return m && m.state !== 'no' ? [{ kind, m, r }] : [];
  }).sort((a, b) => ['ok', 'check', 'special'].indexOf(a.m.state) - ['ok', 'check', 'special'].indexOf(b.m.state) || b.m.why.length - a.m.why.length);
}
module.exports = { best, findNew };

if (require.main === module) {
  process.env.TZ = 'Asia/Seoul';
  const p = JSON.parse(process.argv[2]), dir = path.join(__dirname, 'app/data'), file = path.join(dir, 'seen.json');
  const read = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const meta = read('meta.json');
  const full = fs.existsSync(path.join(dir, 'full.json')) ? read('full.json') : {};
  const rows = ['전국', p.sido].flatMap(k => read(meta.files[k]).map(r => ({ ...r, region: k })));
  const seen = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  let since = null;
  if (process.argv[3]) { const d = new Date(process.argv[3] + 'T12:00:00'); d.setDate(d.getDate() - 2); since = d.toLocaleDateString('sv').replace(/-/g, ''); }
  const found = findNew(rows, p, seen, since);
  console.log(`비교 기준: ${seen ? 'seen.json' : since ? since + ' 이후 등록' : '없음(기준만 저장)'} / 새 혜택 ${found.length}건`);
  for (const { kind, m, r } of found.slice(0, 15)) console.log(JSON.stringify({ kind, name: r.n, org: r.o, sum: r.s, due: r.due, income: r.inc, target: (full[r.id] || [r.t])[0], crit: (full[r.id] || [0, r.crit])[1], content: (full[r.id] || [0, 0, r.c])[2], why: m.why, ask: m.ask, url: r.url }));
  // 위젯용: 지금 신청할 수 있고 조건에 맞는 혜택을 조회수(인기) 순으로
  const left = r => daysLeft(r.due), top = rows.map(r => ({ r, m: best(r, p, new Date().getFullYear()) })).filter(x => ['ok', 'check'].includes(x.m.state) && !(left(x.r) !== null && left(x.r) < 0));
  top.sort((a, b) => (+b.r.v || 0) - (+a.r.v || 0));
  const near = x => left(x.r) !== null && left(x.r) <= 14, local = x => x.r.region !== '전국';
  console.log('인기순');
  for (const x of top.filter((x, i) => i < 25 || near(x) || local(x))) console.log(JSON.stringify({ name: x.r.n, views: +x.r.v || 0, sum: x.r.s, due: x.r.due, left: left(x.r), ask: x.m.ask, url: x.r.url }));
  fs.writeFileSync(file, JSON.stringify(Object.fromEntries(rows.map(r => [r.id, r.due || '']))));
}
