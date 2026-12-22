/* 알림 원문 → 거래 해석기. 화면과 무관한 순수 함수만 둔다 (tests/에서 node로 검사). */
(function (root) {
  'use strict';
  const BANKS = [
    ['카카오뱅크', /카카오뱅크/], ['케이뱅크', /케이뱅크|K뱅크/i], ['토스뱅크', /토스뱅크/],
    ['KB국민카드', /KB국민카드|KB국민체크|국민카드|KB카드|KB ?Pay/i], ['신한카드', /신한카드|신한체크|신한\(\d{4}\)승인/],
    ['삼성카드', /삼성카드|삼성\d{4}승인|삼성체크/], ['현대카드', /현대카드|\[현대\]/], ['롯데카드', /롯데카드|롯데\d\*/],
    ['우리카드', /우리카드|우리체크/], ['하나카드', /하나카드|하나\(\d\*\d\*\)|하나체크/], ['BC카드', /BC카드|비씨카드|페이북/i],
    ['농협카드', /NH농협카드|NH카드|농협카드|농협BC/i],
    ['국민은행', /KB국민은행|국민은행|\[KB\]|KB스타/i], ['신한은행', /신한은행|신한 ?SOL|^신한|\n신한|\]\s*신한/i],
    ['우리은행', /우리은행|우리WON|^우리|\n우리|\]\s*우리/i], ['하나은행', /하나은행|하나원큐|^하나,|\n하나,/],
    ['농협은행', /농협|NH스마트|NH올원/i], ['기업은행', /기업은행|IBK|\[기업\]|^기업|\n기업/i], ['SC제일은행', /제일은행|SC제일/i],
    ['새마을금고', /새마을금고|MG더뱅킹/i], ['신협', /신협/], ['수협은행', /수협/], ['우체국', /우체국/],
    ['부산은행', /부산은행/], ['iM뱅크', /iM뱅크|대구은행/i], ['경남은행', /경남은행/], ['광주은행', /광주은행/], ['전북은행', /전북은행/], ['제주은행', /제주은행/],
    ['네이버페이', /네이버 ?페이|Npay/i], ['카카오페이', /카카오페이/], ['삼성페이', /삼성 ?(월렛|페이)/], ['페이코', /페이코|PAYCO/i], ['토스', /토스|toss/i],
  ];
  const KW_OUT = '체크카드출금|자동이체|출금|승인|결제|사용|이체|송금|지급|납부|보냈|일시불|빠져나갔|인출';
  const KW_IN = '입금|받았|환급|들어왔';
  // 이 말 바로 뒤에 오는 숫자는 거래 금액이 아니다
  const NOT_AMT = /(잔액|잔고|누적|누계|한도|이용가능|가능액|남은|포인트|적립|할인|캐시백|수수료|합계|총액?|이번 ?달|당월|예정금액|통장잔액|잔여)\s*(금액|액|은|이|은행)?\s*[:：]?\s*[\(\[]?\s*$/;

  const clean = s => String(s || '').normalize('NFKC').replace(/[\u200b-\u200f\u2060\ufeff]/g, '').replace(/\r/g, '').replace(/[ \t\u00a0]+/g, ' ').trim();
  const num = s => parseInt(String(s).replace(/,/g, ''), 10);

  // 글에서 가장 먼저 나온 은행이 내 은행이다 (뒤에 나오는 은행 이름은 상대방)
  function firstBank(h) {
    let best = null;
    for (const [n, re] of BANKS) {
      const m = re.exec(h); if (!m) continue;
      const i = m.index + Math.max(0, m[0].search(/[가-힣A-Za-z]/));
      if (!best || i < best.i) best = { n, i };
    }
    return best && best.n;
  }
  function source(raw, body) {
    if (!raw.chat) {
      const l = firstBank(raw.label || '');
      if (l === '토스' && /토스뱅크/.test(body)) return '토스뱅크';
      if (l) return l;
    }
    return firstBank(body) || firstBank(raw.title || '') || raw.label || '기타';
  }

  function amounts(t) {
    const out = [];
    let m;
    const man = /(\d[\d,]*)\s*만\s*(?:(\d)\s*천)?\s*(\d{1,4}(?!\d))?\s*원/g;
    while ((m = man.exec(t))) out.push({ i: m.index, e: m.index + m[0].length, v: num(m[1]) * 1e4 + (m[2] ? +m[2] * 1000 : 0) + (m[3] ? +m[3] : 0), won: true });
    const re = /\d{1,3}(?:,\d{3})+|\d+/g;
    while ((m = re.exec(t))) {
      const i = m.index, e = i + m[0].length, b = t.slice(0, i), a = t.slice(e);
      if (out.some(o => i >= o.i && i < o.e)) continue;
      const won = /^\s*원(?!룸|두)/.test(a), comma = m[0].includes(',');
      const kw = new RegExp('(' + KW_OUT + '|' + KW_IN + '|취소|금액)\\)?\\s*[:：]?\\s*[-−]?\\s*$').test(b);
      if (!won && !comma && !kw) continue;
      if (!won && (/[*\-\/.:\d]$/.test(b) && !/\s[-−]$/.test(b) || /^[*\-\/:.]\d?|^\s*(월|일|시|분|개월|건|회|%)/.test(a))) continue;
      out.push({ i, e, v: num(m[0]), won, comma, kw });
    }
    return out.filter(o => o.v > 0 && !NOT_AMT.test(t.slice(0, o.i)));
  }

  function when(t, ts) {
    const m = /(?:(20\d\d|\d\d)[.\/-])?(\d{1,2})(?:[\/.-]|월 ?)(\d{1,2})일?\.?\s*(?:\([월화수목금토일]\)\s*)?(\d{1,2}):(\d{2})/.exec(t);
    if (!m) return ts;
    const mo = +m[2], d = +m[3], h = +m[4], mi = +m[5];
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59) return ts;
    let y = new Date(ts).getFullYear();
    let r = new Date(y, mo - 1, d, h, mi).getTime();
    if (r > ts + 864e5) r = new Date(y - 1, mo - 1, d, h, mi).getTime(); // 12/31 거래가 1/1에 도착
    // 열흘 넘게 차이 나면 거래 시각이 아닌 다른 날짜로 본다
    return Math.abs(r - ts) > 10 * 864e5 ? ts : r;
  }

  function merchant(t, dir, opt) {
    let m;
    const me = opt.me ? opt.me.replace(/[^가-힣A-Za-z ]/g, '') : '';
    const tidy = s => s.replace(/\(주\)|㈜|주식회사/g, '').replace(/^[\s\-–:：,.\/|·()\[\]]+|[\s\-–:：,.\/|·(\[]+$/g, '').trim().slice(0, 40);
    if ((m = /(?:가맹점명?|사용처|거래처|받는 ?분|보낸 ?분|적요|거래내용|상호)\s*[:：]?\s*([^\n]+)/.exec(t))) { const r = tidy(m[1]); if (r) return r; }
    if ((m = /([^\n]*?)\s*(?:→|->|➝|⇒)\s*([^\n]*)/.exec(t))) { const r = tidy((dir === 'in' ? m[1] : m[2]).replace(/[\d,]+원.*/, '')); if (r && !/^내 /.test(r)) return r; }
    if ((m = /([가-힣A-Za-z*○ ]{2,20}?)\s*님(?:에게|께|한테|이|으로부터|께서)/.exec(t))) { const r = tidy(m[1].split(' ').pop()); if (r && r !== me) return r; }
    if ((m = /(?:^|\n)([^\n]{1,30}?)에서\s*[\d,]+\s*원/.exec(t))) { const r = tidy(m[1]); if (r) return r; }
    let s = t
      .replace(/\[[^\]\n]{1,14}\]/g, '\n')
      .replace(/(잔액|잔고|누적|누계|한도|이용가능|잔여|포인트|적립|할인|수수료|합계|통장잔액)\s*(금액|액)?\s*[:：]?\s*[-−]?[\d,]+\s*(원|P|점)?/g, '\n')
      .replace(/(?:20\d\d[.\/-]|\d\d[.\/-](?=\d\d?[.\/-]))?\d{1,2}(?:[\/.-]|월 ?)\d{1,2}일?\s*(\([월화수목금토일]\))?\s*(\d{1,2}:\d{2}(:\d{2})?)?/g, (x, a, b) => (b || /[\/월]/.test(x)) ? '\n' : x)
      .replace(/\d{1,2}:\d{2}(:\d{2})?/g, '\n')
      .replace(/[\d*xX]+(?:-[\d*xX]+)+/g, '\n')
      .replace(/\(?\d*\*+\d*\*?\d*\)?(?![가-힣])/g, x => /\d/.test(x) ? '\n' : x)
      .replace(/[-−]?[\d,]+(?:\s*만(?:\s*\d천)?)?\s*원/g, '\n')
      .replace(/(^|\s)[-−]?\d{1,3}(,\d{3})+(?=\s|$)/g, '\n')
      .replace(/\(?\d{4}\)?\s*(?=승인|결제|사용|취소)/g, '\n')
      .replace(/[가-힣][*○][가-힣]?\s*(님|\(\d{4}\))?/g, '\n')
      .replace(/(일시불|할부|\d{1,2}개월)/g, '\n')
      .replace(/(KB국민카드|국민카드|신한카드|삼성카드|현대카드|롯데카드|우리카드|하나카드|BC카드|비씨카드|NH농협카드|NH카드|농협카드|카카오뱅크|케이뱅크|토스뱅크|KB국민은행|국민은행|신한은행|우리은행|하나은행|농협은행|기업은행|새마을금고)/g, '\n')
      .replace(/(^|\n)\s*(신한|우리|하나|농협|삼성|현대|롯데|기업|국민|KB|NH|IBK|신협|수협|우체국)(?=[\s,\d(]|체크|승인|$)/g, '\n')
      .replace(/(체크카드출금|스마트폰출금|인터넷출금|전자금융입금|타행입금|승인취소|매출취소|결제취소|취소승인|해외승인|국내승인|체크카드?|자동이체|입금|출금|승인|결제|취소|완료|이용금액|거래금액|금액|사용|알림|안내|정상|되었습니다|됐어요|했어요|하였습니다|입출금통장|계좌|통장)/g, '\n');
    if (me) s = s.split(me).join('\n');
    const parts = s.split('\n').map(x => tidy(x.replace(/^\s*님\s*|\(\s*\)/g, ''))).filter(x => /[가-힣A-Za-z]{2,}|[가-힣]/.test(x) && !/^(님|에서|을|를|이|가|은|는|으로|로|주|본인|고객님?|체크)$/.test(x) && !/(보냈|받았|했어요|됐어요|습니다|세요)/.test(x));
    if (parts.length) return parts[parts.length - 1];
    if (me && t.includes(me)) return me;
    if (!/승인|체크/.test(t) && (m = /(?:KB국민|국민|신한|삼성|현대|롯데|우리|하나|BC|비씨|농협)카드/.exec(t))) return m[0];
    return '';
  }

  function parse(raw, opt) {
    opt = opt || {};
    const text = clean(raw.text), title = clean(raw.title);
    const flat = text.replace(/\[(국제발신|Web ?발신)\]/gi, '').trim();
    const body = (raw.chat ? '' : title + '\n') + flat;
    const src = source(raw, body);
    const no = why => ({ status: 'ignore', why, src });
    if (/인증 ?번호|인증 ?코드|OTP/i.test(body)) return no('인증번호');
    if (/\(광고\)|^광고|수신거부/.test(body)) return no('광고');
    const k = body.replace(/입출금/g, '').replace(/(입금|출금|결제|송금|이체) ?(계좌|방법|하기|수단|일자|기한)/g, '');
    if (/거절|승인 ?불가|결제 ?실패|이체 ?실패|출금 ?실패|잔액 ?부족|한도 ?초과|처리되지 않/.test(k)) return no('실패한 거래');
    const appr = /승인|출금(?! ?예정)|입금(?! ?예정)/.test(k);
    if (/예정/.test(k) && !appr) return no('예정 안내');
    if (/(송금|입금|이체|결제|정산)\s?(을|를)?\s?(요청|해 ?주세요|하세요|바랍니다)|청구서|명세서|청구 ?금액|결제 ?대금 ?안내/.test(k)) return no('청구·요청 안내');
    if (/쿠폰|이벤트|응모|당첨|혜택|최대|무료|특가|적립금/.test(k) && !/승인|출금|입금|잔액|누적/.test(k)) return no('홍보');

    const fx = /(USD|US\$|JPY|EUR|CNY|GBP|THB|VND|TWD|\$|¥|€)\s*([\d,]+(?:\.\d+)?)|([\d,]+(?:\.\d+)?)\s*(USD|JPY|EUR|CNY|GBP|THB|VND|TWD|달러|엔화?|유로)(?![가-힣])/i.exec(body);
    const am = amounts(body);
    const kws = [];
    let m; const kre = new RegExp('(' + KW_OUT + ')|(' + KW_IN + ')', 'g');
    while ((m = kre.exec(body))) {
      if (/입$/.test(body.slice(0, m.index)) && m[0] === '출금') continue; // "입출금"
      if (m[0] === '사용' && /^ ?(가능|할 수)/.test(body.slice(m.index + 2))) continue;
      if (/^ ?(계좌|방법|수단|예정)/.test(body.slice(m.index + m[0].length))) continue;
      kws.push({ i: m.index, e: m.index + m[0].length, d: m[1] ? 'out' : 'in', w: m[0] });
    }
    if (!kws.length) return { status: 'unknown', why: '입금/출금 구분을 못 찾음', src };
    const won = am.filter(a => a.won || a.kw || a.comma);
    if (!won.length && !fx) return { status: 'unknown', why: '금액을 못 찾음', src };
    // 거래어에 가장 가까운 금액을 고른다. '원'이 붙었거나 거래어 바로 뒤면 우대
    let best = null;
    for (const a of won) for (const w of kws) {
      const gap = a.i >= w.e ? a.i - w.e : w.i - a.e;
      const sc = Math.max(0, gap) - (a.won ? 15 : 0) - (a.kw ? 30 : 0);
      if (!best || sc < best.sc) best = { a, w, sc };
    }
    let dir = best ? best.w.d : kws[0].d;
    // "OO님이 1만원을 보냈어요"는 받은 돈
    if (/님(이|께서)[^\n]*(보냈|송금)/.test(body)) dir = 'in';
    else if (/(에게|께|한테|(?:님|계좌|통장)으?로)[^\n]*(보냈|송금|이체)/.test(body)) dir = 'out';
    else if (kws.some(w => w.w === '승인') && !kws.some(w => w.d === 'in')) dir = 'out';
    const cancel = /취소/.test(k) && !/취소 ?(가능|수수료|하시려면|문의)/.test(k);
    const foreign = fx && !(best && best.a.won);
    const mch = merchant(flat.length > 5 || raw.chat ? (raw.chat ? flat : title + '\n' + flat) : body, dir, opt);
    const inst = /(\d{1,2})\s*개월/.exec(body);
    const tx = {
      ts: when(body, raw.ts), type: dir, src, m: mch,
      amt: foreign ? 0 : (cancel && dir === 'out' ? -best.a.v : best.a.v),
      cancel, card: /승인|체크카드|일시불|개월/.test(body), inst: inst && !foreign ? +inst[1] : 0,
      fx: foreign ? ((fx[1] || fx[4]) + ' ' + (fx[2] || fx[3])) : '',
      review: !!foreign || !mch,
    };
    return { status: 'tx', tx, src };
  }

  const CATS = {
    out: ['식비', '카페·간식', '장보기', '교통', '주거·통신', '쇼핑', '의료', '문화·여가', '교육', '경조사·선물', '보험·세금', '현금인출', '기타'],
    in: ['급여', '부수입', '용돈·받은돈', '이자·배당', '환급', '기타수입'],
    move: ['내 계좌 이체', '카드대금', '저축·투자'],
  };
  const RULES = [
    ['move', '카드대금', /카드 ?대금|카드값|(국민|신한|삼성|현대|롯데|우리|하나|BC|비씨|농협)카드(주식회사|\(주\))?$/],
    ['move', '저축·투자', /증권|적금|예금|청약|업비트|빗썸|코인원|펀드|ISA|IRP|연금저축/],
    ['in', '급여', /급여|월급|상여|성과급/], ['in', '이자·배당', /이자|배당|분배금/], ['in', '환급', /환급|국세청|환불/],
    ['out', '카페·간식', /스타벅스|투썸|이디야|메가커피|메가엠지씨|컴포즈|빽다방|커피|카페|폴바셋|할리스|파스쿠찌|공차|배스킨|던킨|파리바게|뚜레쥬르|베이커리|설빙/],
    ['out', '장보기', /이마트(?!24)|홈플러스|롯데마트|코스트코|하나로마트|트레이더스|컬리|마트|슈퍼|정육|오아시스/],
    ['out', '식비', /배달의민족|배민|우아한형제|본죽|죽집|요기요|쿠팡이츠|식당|김밥|치킨|피자|버거|맥도날드|롯데리아|맘스터치|국밥|분식|초밥|스시|고기|갈비|반점|식품|푸드|GS25|CU(?![A-Z])|씨유|세븐일레븐|이마트24|미니스톱|편의점|서브웨이|족발|냉면|칼국수|라멘|포차|호프/i],
    ['out', '교통', /택시|카카오T|카카오모빌리티|티머니|캐시비|버스|지하철|철도|코레일|KTX|SRT|주유|오일뱅크|SK에너지|GS칼텍스|S-OIL|에쓰오일|주차|하이패스|도로공사|쏘카|그린카/i],
    ['out', '주거·통신', /SKT|SK텔레콤|KT(?![A-Z])|케이티|LG ?U|유플러스|통신|관리비|월세|한국전력|한전|도시가스|수도|알뜰폰|브로드밴드/i],
    ['out', '의료', /병원|의원|약국|치과|한의원|내과|안과|피부과|이비인후과|정형외과|메디/],
    ['out', '문화·여가', /CGV|메가박스|롯데시네마|넷플릭스|NETFLIX|유튜브|YOUTUBE|디즈니|티빙|웨이브|멜론|스포티파이|방탈출|이스케이프|노래|PC방|볼링|헬스|호텔|야놀자|여기어때|항공|스팀|STEAM|인터파크|예스24/i],
    ['out', '쇼핑', /쿠팡|네이버|11번가|G마켓|지마켓|옥션|무신사|올리브영|다이소|유니클로|백화점|아울렛|SSG|지그재그|알리익스|ALI|TEMU|테무|애플|APPLE|자라|이케아/i],
    ['out', '교육', /학원|교보문고|서점|알라딘|클래스|인프런|대학/],
    ['out', '보험·세금', /보험|생명|화재|손해|세무서|지방세|국세|구청|시청|과태료/],
    ['out', '현금인출', /ATM|CD기|현금인출|현금지급/i],
  ];
  function categorize(tx, learned, opt) {
    const key = tx.m.replace(/\s/g, '');
    const l = learned && learned[tx.type + ':' + key];
    if (key && l) return { type: l.type, cat: l.cat };
    const me = opt && opt.me;
    if (me && !tx.card && key === me.replace(/\s/g, '')) return { type: 'move', cat: '내 계좌 이체' };
    for (const [t, c, re] of RULES) {
      if (t === 'move') { if (!tx.card && re.test(tx.m)) return { type: 'move', cat: c }; }
      else if (t === tx.type && re.test(tx.m)) return { type: t, cat: c };
    }
    return { type: tx.type, cat: tx.type === 'in' ? '기타수입' : '기타' };
  }

  /* 새 원문들을 장부(txs)에 반영. 중복 합치기·내 계좌 이체 짝짓기 포함. txs를 직접 고친다. */
  function ingest(raws, txs, learned, opt) {
    const changed = new Set(), log = {};
    for (const r of raws) {
      const p = parse(r, opt);
      log[r.id] = p.status === 'tx' ? { s: 'tx' } : { s: p.status, w: p.why };
      if (p.status !== 'tx') continue;
      const t = p.tx, key = (r.pkg || '') + '|' + t.src;
      const near = (x, min) => Math.abs(x.nts - r.ts) <= min * 6e4;
      // 글자가 똑같은데 잔액·누적이나 거래 시각까지 같으면 같은 알림이 다시 뜬 것이다
      const body = clean(r.title) + '|' + clean(r.text);
      const sig = /(잔액|누적)[^\d]{0,6}\d/.test(body) || (!r.chat && /\d{1,2}[\/.-]\d{1,2}\s*\d{1,2}:\d{2}/.test(body)) ? body : '';
      if (sig && txs.some(x => x.sig === sig && near(x, 1440))) { log[r.id] = { s: 'ignore', w: '같은 알림 반복' }; continue; }
      const dup = t.amt && txs.find(x => x.nts && near(x, 3) && x.amt === t.amt && x.dir === t.type && !x.noMerge && x.keys && !x.keys.includes(key));
      if (dup) {
        dup.keys.push(key); dup.raws.push(r.id);
        // 카드 승인 알림의 가맹점 이름이 통장 출금 알림보다 정확하다
        if (!dup.edited && !dup.pair && t.m && (!dup.m || (t.card && !dup.card))) {
          Object.assign(dup, { m: t.m, card: t.card || dup.card, src: t.src }, categorize({ ...t, card: t.card || dup.card }, learned, opt));
          dup.review = false;
        }
        changed.add(dup); continue;
      }
      const c = categorize(t, learned, opt);
      const x = { id: 'r' + r.id, ts: t.ts, nts: r.ts, dir: t.type, type: c.type, cat: c.cat, amt: t.amt, m: t.m, src: t.src, card: t.card, inst: t.inst, fx: t.fx, cancel: t.cancel, review: t.review, memo: '', raws: [r.id], keys: [key], sig };
      if (!t.card && !t.cancel && t.amt) {
        const mate = txs.find(y => y.nts && !y.pair && !y.edited && !y.card && !y.cancel && near(y, 5) && y.amt === t.amt && y.dir !== t.type && y.src !== t.src);
        if (mate) {
          x.pair = mate.id; mate.pair = x.id;
          for (const z of [x, mate]) if (z.type !== 'move') { z.type = 'move'; z.cat = '내 계좌 이체'; }
          changed.add(mate);
        }
      }
      txs.push(x); changed.add(x);
    }
    return { changed: [...changed], log };
  }

  const api = { parse, categorize, ingest, CATS, clean };
  if (typeof module !== 'undefined') module.exports = api; else root.Parser = api;
})(this);
