// 조건 매칭. 결과: ok(조건 일치) / check(모르는 조건 있음) / no(대상 아님)
const GROUPS = [
  { key: 'sex', name: '성별', codes: ['0101', '0102'] },
  { key: 'income', name: '소득', codes: ['0201', '0202', '0203', '0204', '0205'] },
  { key: 'life', name: '생애·직업', none: '0322', codes: ['0301', '0302', '0303', '0313', '0314', '0315', '0316', '0317', '0318', '0319', '0320', '0326', '0327', '0328', '0329', '0330'] },
  { key: 'home', name: '가구', none: '0410', codes: ['0401', '0402', '0403', '0404', '0411', '0412', '0413', '0414'] },
];
const LABEL = {
  '0101': '남성', '0102': '여성', '0201': '중위소득 50% 이하', '0202': '51~75%', '0203': '76~100%', '0204': '101~200%', '0205': '200% 초과',
  '0322': '해당 없음', '0410': '해당 없음',
  '0301': '예비부모·난임', '0302': '임산부', '0303': '출산·입양', '0313': '농업인', '0314': '어업인', '0315': '축산업인', '0316': '임업인',
  '0317': '초등학생', '0318': '중학생', '0319': '고등학생', '0320': '대학(원)생', '0326': '직장인', '0327': '구직자', '0328': '장애인', '0329': '국가보훈대상자', '0330': '질환자',
  '0401': '다문화가족', '0402': '북한이탈주민', '0403': '한부모·조손', '0404': '1인가구', '0411': '다자녀', '0412': '무주택', '0413': '신규 전입', '0414': '확대가족',
};

function match(r, p) {
  const why = [], ask = [];
  const no = { state: 'no', why, ask };
  const city = r.city;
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

// 자유 형식 신청기한에서 마지막 마감일을 찾는다. 상시·예산 소진·"n일 이내"처럼 날짜로 정할 수 없으면 null
function dueDate(text) {
  const t = (text || '').replace(/\([월화수목금토일]\)/g, ' ').replace(/\d{1,2}\s*:\s*\d{2}/g, ' ');
  if (/상시|연중|수시|이내|이후|~\s*(예산|자금|소진|별도|마감|[\/(※]|$)/.test(t)) return null;
  const re = /(20\d\d)([01]\d)([0-3]\d)(?!\d)|(20\d\d)\s*[.\-\/년]\s*(\d{1,2})(?!\d)(?:\s*[.\-\/월]\s*(\d{1,2})(?![\d월]))?|[~\-]\s*(\d{1,2})\s*[.\/월](?:\s*(\d{1,2})(?![\d월]))?/g;
  let year = 0, month = 0, last = null;
  for (const m of t.matchAll(re)) {
    let mo, day;
    if (m[1]) [year, mo, day] = [+m[1], +m[2], +m[3]];
    else if (m[4]) [year, mo, day] = [+m[4], +m[5], +m[6]];
    else if (year) { mo = +m[7]; day = +m[8]; if (mo < month) year++; }
    else continue;
    if (mo < 1 || mo > 12 || day > 31) continue;
    month = mo;
    const d = day ? new Date(year, mo - 1, day) : new Date(year, mo, 0);
    if (!last || d > last) last = d;
  }
  return last;
}
function daysLeft(text, now = new Date()) {
  const d = dueDate(text);
  return d ? Math.round((d - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5) : null;
}
if (typeof module !== 'undefined') module.exports = { match, daysLeft, dueDate };
