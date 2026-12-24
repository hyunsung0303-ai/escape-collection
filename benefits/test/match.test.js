const test = require('node:test'), assert = require('node:assert');
const { match, daysLeft, dueDate } = require('../app/match.js');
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
