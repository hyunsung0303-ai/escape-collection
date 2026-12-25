// 조건 매칭. 결과: ok(조건 일치) / check(모르는 조건 있음) / special(본문이 특정 대상만 지원) / no(대상 아님)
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

// 조건 코드는 '누구나'인데 본문이 특정 대상만 받는 혜택이 많다. 이름과 지원대상 글에서 찾는다.
// [표시할 이름, 찾는 말, 이 조건을 고른 사람은 제외하지 않음, 이 말이 있으면 해당하지 않음]
const SPECIAL = [
  ['범죄·폭력 피해자', /범죄|성폭력|가정폭력|성매매|폭력 ?피해|불법 ?사금융 ?피해|보이스피싱|채권추심|참고인|가습기살균제|오염피해/, []],
  ['군인·전역예정자', /장병|군인|상근예비역|군 ?복무|비정규군|전사자|전역/, []],
  ['교직원·언론인', /교직원|사학연금|교원|교사|언론|신문|보도매체/, []],
  ['건설노동자', /건설 ?(노동|근로)자|퇴직공제/, []],
  ['예술인', /예술인|예술단체|예술활동|예술지원|공예인|문학인/, []],
  ['농림어업', /수산|선원|산림(소유|사업|기술|탄소)|휴양시설 조성|산림을|조림|숲 ?조성|숲가꾸기|농가|어가|영농|스마트팜|농사용|농업용|농업 ?법인|도매시장|농산물|그린바이오|유휴토지/, ['0313', '0314', '0315', '0316']],
  ['사업자·창업자', /창업|소상공인|사업주|기업|사업자|HACCP|수출|수입요건|경영|특허|출원|초고속심사|지식재산|지재권|변리사/, ['biz'], /기업[^.]{0,14}(근로자|근무|재직)|근로자|노동자|무주택/],
  ['설비 교체·건물 소유자', /변압기|인버터|압축기|냉동기|사출|전동기|펌프|제동장치|고효율 LED|냉방설비|전기설비|계측장비|목재펠릿|건축물|소유자|재생에너지|발굴조사|대환|1주택/, []],
  ['질환·중독·금연', /중독|도박|금연|흡연|환자|우울|자살|불임|과몰입|심리|정신건강|C형간염|요양|알레르기|상병|돌봄/, ['0330'], /청년신체/],
  ['산재·체불·실직', /산재|체불|실직|실업|대지급금|구직급여|조기재취업|폐광|재해|재난|사망|소송대리|무급|구직단념|심판/, ['0327'], /재해보험|안전보험/],
  ['자녀·육아', /육아|출산휴가|자녀|학부모|어린이|아동|신혼|돌봄휴가/, ['0301', '0302', '0303', '0403', '0411'], /무주택|미혼|근로장려금|전세|임대|누구나|지역 ?주민/],
  ['복지·보훈', /장애인|국가유공자|유공|기초생활|기초 생활|차상위|복지할인|노숙|자립준비|보호아동|시설 ?입소|의사상자|보훈병원|북한이탈|한부모|저소득|취약계층|사회적 약자|관람료/, ['0328', '0329', '0402', '0403', '0201'], /무주택|만 19세 이상의 국민/],
  ['외국인·귀화', /외국인|귀화|난민|사할린/, ['0401'], /포함|제외/],
  ['저신용·채무 조정', /채무|학자금 ?대출|하위 ?(20|100)|신용점수 하위|신복위|서민자립/, [], /신용점수 무관/],
  ['특정 직업·자격', /종사자|명장|숙련|실무자|담당자|자격 ?취득자|기술자(?!격)|채용예정|퇴직예정|해외취업|지도인력|지도자|경력이 있|안전지킴이|명예 ?감시원|교육연수|금고|마이스터|직업계고|후학습자|멘토/, []],
  ['특정 지역 주민', /납북|수계|주변지역|도서민|도서에|소음대책|소음 대책|개발제한구역|특별재난|서천군|인구감소지역|백두대간|1단계 시범|통행|왕릉/, [], /경차|출퇴근|친환경/],
];
const OPEN = /누구나|전 ?국민|모든 (국민|근로자)|국민 모두|제한 없음|일반 ?(국민|인|도민|시민|주택)|일반\(성인|(?<!주변)지역 ?주민|시민 모두|충청북도 도민|희망하는 국민|신청자격 없음/;
function special(r, p, nameOnly) {
  const name = r.n || '', body = r.t || '', all = name + ' ' + body;
  const use = SPECIAL.filter(([, , codes, not]) => !(not && not.test(all))
    && !codes.some(c => (c === 'biz' ? p.biz : ['life', 'home', 'income'].some(k => (p[k] || []).includes(c)))));
  // 이름에 적힌 대상이 먼저, 없으면 지원대상 글에서 가장 앞에 나온 대상
  const first = (text, list) => list.map(x => [text.search(x[1]), x[0]]).filter(x => x[0] >= 0).sort((x, y) => x[0] - y[0])[0]?.[1];
  if (/감면|할인/.test(name) && /감면 ?대상/.test(body)) return '감면 증빙이 있는 사람';
  if (nameOnly) return first(name, use) || '';
  return first(name, use) || (OPEN.test(body) ? '' : first(body, use)) || '';
}

// 본문 소득 상한(만원). 신혼·자녀 우대 금액은 빼고 가장 큰 값. 없으면 null
function incomeCap(inc, text = '') {
  const won = [];
  for (const line of inc || []) {
    if (!/이하|미만/.test(line)) continue;
    const plain = line.replace(/(신혼|자녀)[^\d,]{0,14}[\d.,]+\s*[천백]?\s*만/g, '');
    for (const m of plain.matchAll(/([\d.,]+)\s*([천백])?\s*만/g)) won.push(parseFloat(m[1].replace(/,/g, '')) * ({ 천: 1000, 백: 100 }[m[2]] || 1));
  }
  // '월 평균 보수 270만원 미만'은 12개월로, '연 5천만원 이하의 소득'은 그대로
  const pay = /월 ?평균 ?보수가? ?([\d,]+) ?만 ?원 ?(미만|이하)/.exec(text), year = /연 ?([\d.,]+) ?(천|백)?만 ?원 ?이하의 ?소득/.exec(text);
  if (pay) won.push(+pay[1].replace(/,/g, '') * 12);
  if (year) won.push(parseFloat(year[1].replace(/,/g, '')) * ({ 천: 1000, 백: 100 }[year[2]] || 1));
  return won.length ? Math.max(...won) : null;
}

function match(r, p) {
  const why = [], ask = [];
  let poor = false;
  const no = { state: 'no', why, ask };
  if (/시연 테스트/.test(r.n || '')) return no;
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
    if (hit.length) { why.push(...hit.map(c => LABEL[c])); if (g.key === 'income') poor = true; }
    // 성별·소득은 안 고르면 '모름', 생애·가구는 하나도 안 고르면 '모름'
    else if (!mine.length) ask.push(need.length > 3 ? g.name : need.map(c => LABEL[c]).join('·'));
    // 200% 이하로만 표시된 혜택은 본문에 소득 제한이 없거나 해마다 기준이 달라, 숨기지 않고 확인하게 한다
    else if (g.key === 'income' && need.length === 4 && mine[0] === '0205') ask.push('소득 200% 초과도 되는지');
    else return no;
  }
  const only = special(r, p);
  // 소득 조건이 맞은 혜택은 본문에 자녀·재난 같은 말이 섞여 있어도 숨기지 않고 확인하게 한다
  if (only && poor && !special(r, p, true)) ask.push('본문에 ' + only + ' 조건이 있는지');
  else if (only) return { state: 'special', why, ask: [...ask, only + ' 대상'] };
  // 1인가구는 '단독가구 : 2,200만 원 미만'처럼 따로 적힌 상한이 우선
  const solo = p.home.includes('0404') && /단독 ?가구\s*:?\s*([\d,]+) ?만 ?원/.exec((r.t || '') + ' ' + (r.crit || ''));
  const cap = solo ? +solo[1].replace(/,/g, '') : incomeCap(r.inc, r.t);
  if (p.pay && cap && p.pay > cap) ask.push(`소득 상한 ${cap.toLocaleString()}만원보다 많음, 기준 연도 확인`);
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
if (typeof module !== 'undefined') module.exports = { match, daysLeft, dueDate, special, incomeCap };
