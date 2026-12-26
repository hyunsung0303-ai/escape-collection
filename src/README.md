# 소스 폴더 (개발용)

저장소 맨 위(`index.html` 등)는 **완성본(웹앱)** 이고, 이 `src/` 폴더는 그 완성본을 만드는 **원본 소스**예요.

## game/
- `before-rm.html` — 기본 틀 + 원래 테마 3개(등대 lh, 302호 p3, 박물관 mu)
- `rm_engine.js` — 새 테마용 공통 엔진, `th_*.js` — 새 테마들 (cb 산장, sc 분교, ob 궤도 정거장, mo 월요일, ep 에필로그)
- `meta.js` — 업적·도감·기록 카드, `calc.js` — 최상 난이도 계산 봉인, `home3.js` — 홈 화면
- `build.py` (+ `build_v6.py`, `bgm_new.py`) — 위 파일을 합쳐 `index.html` 한 파일로 만듦
- `pwa_build.py` — 웹앱용(아이콘·오프라인·글꼴), `and_build.py` — 안드로이드용 index.html 생성

빌드 스크립트 맨 위의 `D=` 경로를 이 폴더 경로로 바꿔서 `python3 build.py` → `python3 pwa_build.py` 순서로 실행해요.
글꼴은 저장소 맨 위 `fonts/`(필요한 글자만 남긴 woff2), 아이콘은 `icons/`에 있어요.

## android/
플레이 스토어용 안드로이드 프로젝트(Gradle, targetSdk 36). `app/src/main/assets/`에는 `and_build.py` 결과물과 `fonts/`를 넣어요.
**서명 키(escape.jks)는 여기에 없어요.** 키는 개발자가 따로 보관해요. 절대 저장소에 올리지 마세요.

## tests/
Playwright 테스트 (`rt.js` 테마 자동 플레이, `rt4.js` 최상 난이도 봉인 포함, `tcalc.js` 봉인 기능, `t17.js` 업적 등)

## store/
플레이 스토어 등록용 이미지와 출시 가이드

## 같은 주소의 사진 앱 (photo/)
`photo/`는 게임과 별개인 네컷 사진 앱(찰칵네컷)이에요. 게임의 `sw.js`를 새로 만들 때는 **이 저장소의 `pwa_build.py`** 를 쓰세요.
`photo/` 제외 줄이 빠지면, 게임을 열어 본 휴대폰에서 사진 앱 대신 게임이 나와요. 확인: `grep "photo/" sw.js`
