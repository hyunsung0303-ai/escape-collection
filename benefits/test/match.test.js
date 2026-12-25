const test = require('node:test'), assert = require('node:assert');
const { match, daysLeft, dueDate, special, incomeCap } = require('../app/match.js');
const me = { city: '청주시', age: 34, sex: ['0101'], income: [], life: ['0326'], home: [], biz: false };
const r = (x = {}) => ({ region: '전국', o: '보건복지부', u: '개인', j: [], a: [null, null], ...x });
const s = (x, p = me) => match(r(x), p).state;
test('조건 없으면 일치', () => assert.equal(s(), 'ok'));
test('나이', () => { assert.equal(s({ a: [19, 34] }), 'ok'); assert.equal(s({ a: [65, 120] }), 'no'); assert.equal(s({ a: [65, 120] }, { ...me, age: null }), 'check'); });
test('지역', () => { const c = city => s({ region: '충북', city }); assert.equal(c('청주시'), 'ok'); assert.equal(c('충주시'), 'no'); assert.equal(c(undefined), 'ok'); });
test('소득 모름은 확인 필요', () => { assert.equal(s({ j: ['0201'] }), 'check'); assert.equal(s({ j: ['0201'] }, { ...me, income: ['0203'] }), 'no'); });
test('전체 선택과 해당없음은 제한 없음', () => { assert.equal(s({ j: ['0101', '0102', '0322', '0328'] }), 'ok'); });
test('직업', () => { assert.equal(s({ j: ['0326', '0327'] }), 'ok'); assert.equal(s({ j: ['0313'] }), 'no'); });
test('조건표 없으면 확인 필요, 법인 전용 제외', () => { assert.equal(s({ j: undefined }), 'check'); assert.equal(s({ u: '법인/시설/단체' }), 'no'); assert.equal(s({ u: '소상공인' }, { ...me, biz: true }), 'ok'); });
test('기한', () => { const n = new Date(2026, 11, 22, 15); assert.equal(daysLeft('2026.01.01~2026.12.31', n), 9); assert.equal(daysLeft('20261222', n), 0); assert.equal(daysLeft('상시신청', n), null); assert.equal(daysLeft('2026-11-30', n), -22); });
test('실제 기한 표기', () => {
  const f = x => { const d = dueDate(x); return d && `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  for (const [x, y] of [['2026.1.6.~3.5.', '2026-3-5'], ['2026. 1. 21. ~ 2. 13.', '2026-2-13'], ['2026.1. ~ 2026.12.', '2026-12-31'], ['2026.1.~6.', '2026-6-30'],
    ['2026-07 ~ 2026-11', '2026-11-30'], ['20260105-20260120', '2026-1-20'], ['2026.  3.  3. 09:00 ~ 2026. 11. 30. 23:59 ', '2026-11-30'], ['2026.10 ~11월중', '2026-11-30'],
    ['2025. 12. 1. ~ 1. 9.', '2026-1-9'], ['2026.4월~12월', '2026-12-31'], ['2025-07-14 ~ 예산소진 시까지', null], ['5년 이내(2012. 7. 1. 이후)', null], ['2026. 4월~', null], ['매년 1~2월', null], ['2026년 운영 중단', null]])
    assert.equal(f(x), y, x);
});
test('해당 없음을 고르면 특정 대상 혜택 제외', () => assert.equal(s({ j: ['0403'] }, { ...me, home: ['0410'] }), 'no'));
test('본문이 특정 대상만 받으면 따로 분류', () => {
  const none = { ...me, life: [] }, k = (n, t, p = none) => special({ n, t }, p);
  assert.equal(k('수산식품 무역상담회', '수산물 수출 관련 개인 또는 단체'), '농림어업');
  assert.equal(k('사립학교 교직원 퇴직수당', '재직기간 1년 이상'), '교직원·언론인');
  assert.equal(k('건설노동자 휴가지원', '적립일수 252일 이상'), '건설노동자');
  assert.equal(k('이전비 지원', '범죄피해자 또는 그 친족'), '범죄·폭력 피해자');
  assert.equal(k('송주법 지원사업', '변전소 주변지역 주민'), '특정 지역 주민');
  for (const [n, t] of [['지역화폐', '만14세이상 누구나'], ['국민임대주택공급', '무주택세대 구성원 우선 공급 - 장애인 등'], ['결혼공제', '미혼 청년이면서 도내 중소(중견)기업의 근로자·농업인·소상공인'],
    ['청년 국가기술자격시험 응시료 지원', '만 34세이하 청년 국가기술자격 시험의 응시료'], ['인권상담', '장병, 군무원, 일반 국민']]) assert.equal(k(n, t), '', n);
  assert.equal(k('농기계 지원', '농가', { ...me, life: ['0313'] }), ''); assert.equal(s({ n: '창업에듀', t: '' }), 'special');
});
test('본문 소득 상한', () => {
  assert.equal(incomeCap(['소득 5천만원 이하인 자(2자녀 이상 가구 6천만원 이하, 신혼']), 5000); assert.equal(incomeCap(['소득 4,500만원 이하)']), 4500); assert.equal(incomeCap(['소득이 35백만원 이하인 청년']), 3500);
  assert.equal(incomeCap(['연봉 2,600만 원 이상']), null); assert.equal(incomeCap([], '월 평균 보수가 270만 원 미만인'), 3240); assert.equal(incomeCap([], '연 5천만원 이하의 소득이 있는'), 5000);
  assert.equal(s({ inc: ['소득 5천만원 이하'] }, { ...me, pay: 5100 }), 'check'); assert.equal(s({ inc: ['소득 5천만원 이하'] }, { ...me, pay: 4900 }), 'ok'); assert.equal(s({ inc: ['소득 5천만원 이하'] }), 'ok');
});
test('1인가구는 단독가구 상한을 적용', () => {
  const x = { crit: '단독가구 : 2,200만 원 미만 홑벌이 가구 : 3,200만 원 미만' };
  assert.equal(s(x, { ...me, home: ['0404'], pay: 3000 }), 'check'); assert.equal(s(x, { ...me, home: ['0404'], pay: 2000 }), 'ok'); assert.equal(s(x, { ...me, pay: 3000 }), 'ok');
});
test('200% 이하 전체 표시는 초과자에게 확인 필요', () => {
  const rich = { ...me, income: ['0205'] };
  assert.equal(s({ j: ['0201', '0202', '0203', '0204'] }, rich), 'check'); assert.equal(s({ j: ['0201', '0202'] }, rich), 'no');
});
test('소득 조건이 맞은 혜택은 본문 단어만으로 숨기지 않는다', () => {
  const low = { ...me, income: ['0201'] }, j = ['0201', '0202'];
  assert.equal(s({ n: '청년월세 지원', t: '재난 피해 가구', j }, low), 'check'); assert.equal(s({ n: '육아휴직급여', t: '', j }, low), 'special');
});
