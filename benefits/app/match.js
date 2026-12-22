// 조건 매칭. 결과: ok(조건 일치) / check(모르는 조건 있음) / no(대상 아님)
const GROUPS = [
  { key: 'sex', name: '성별', codes: ['0101', '0102'] },
  { key: 'income', name: '소득', codes: ['0201', '0202', '0203', '0204', '0205'] },
  { key: 'life', name: '생애·직업', none: '0322', codes: ['0301', '0302', '0303', '0313', '0314', '0315', '0316', '0317', '0318', '0319', '0320', '0326', '0327', '0328', '0329', '0330'] },
  { key: 'home', name: '가구', none: '0410', codes: ['0401', '0402', '0403', '0404', '0411', '0412', '0413', '0414'] },
];
const LABEL = {
  '0101': '남성', '0102': '여성', '0201': '중위소득 50% 이하', '0202': '51~75%', '0203': '76~100%', '0204': '101~200%', '0205': '200% 초과',
  '0301': '예비부모·난임', '0302': '임산부', '0303': '출산·입양', '0313': '농업인', '0314': '어업인', '0315': '축산업인', '0316': '임업인',
  '0317': '초등학생', '0318': '중학생', '0319': '고등학생', '0320': '대학(원)생', '0326': '직장인', '0327': '구직자', '0328': '장애인', '0329': '국가보훈대상자', '0330': '질환자',
  '0401': '다문화가족', '0402': '북한이탈주민', '0403': '한부모·조손', '0404': '1인가구', '0411': '다자녀', '0412': '무주택', '0413': '신규 전입', '0414': '확대가족',
};

// 소관기관명 "충청북도 청주시" → 시군구. 도 단위면 ''
function cityOf(org) {
  const w = (org || '').split(/\s+/);
  return w.length > 1 && /[시군구]$/.test(w[1]) ? w[1] : '';
}

function match(r, p) {
  const why = [], ask = [];
  const no = { state: 'no', why, ask };
  const city = r.region === '전국' ? '' : cityOf(r.o);
  if (city) {
    if (!p.city) ask.push('거주 시군구');
    else if (city !== p.city) return no;
    else why.push(city);
  }
  if (r.u && !/개인|가구/.test(r.u) && !(p.biz && /소상공인/.test(r.u))) return no;
  if (!r.j) { ask.push('자격 조건'); return { state: 'check', why, ask }; }
  const [lo, hi] = (r.a || []).map(x => (x === null || x === '' || x === undefined ? null : Number(x)));
  if ((lo || 0) > 0 || (hi != null && hi < 100)) {
    const range = `${lo || 0}~${hi == null ? '' : hi}세`;
    if (p.age == null) ask.push('나이 ' + range);
    else if (p.age < (lo || 0) || (hi != null && p.age > hi)) return no;
    else why.push(range);
  }
  for (const g of GROUPS) {
    const need = g.codes.filter(c => r.j.includes(c));
    if (!need.length || need.length === g.codes.length || (g.none && r.j.includes(g.none))) continue;
    const mine = p[g.key];
    const hit = need.filter(c => mine.includes(c));
    if (hit.length) why.push(...hit.map(c => LABEL[c]));
    // 성별·소득은 안 고르면 '모름', 생애·가구는 하나도 안 고르면 '모름'
    else if (!mine.length) ask.push(need.length > 3 ? g.name : need.map(c => LABEL[c]).join('·'));
    else return no;
  }
  return { state: ask.length ? 'check' : 'ok', why, ask };
}

// 자유 형식 신청기한에서 마지막 날짜를 찾는다. 없으면 null
function dueDate(text) {
  const t = text || '';
  if (/상시|연중|수시/.test(t)) return null;
  const all = [...t.matchAll(/(20\d\d)\s*[.\-\/년]?\s*(1[0-2]|0?[1-9])\s*[.\-\/월]?\s*(3[01]|[12]\d|0?[1-9])(?!\d)/g)];
  if (!all.length) return null;
  const last = Math.max(...all.map(m => +new Date(+m[1], m[2] - 1, +m[3])));
  return new Date(last);
}
function daysLeft(text, now = new Date()) {
  const d = dueDate(text);
  return d ? Math.round((d - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5) : null;
}
if (typeof module !== 'undefined') module.exports = { match, daysLeft, cityOf };
