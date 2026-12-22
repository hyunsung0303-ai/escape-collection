# 자동 가계부

은행·카드·간편결제 알림(앱 푸시, 문자, 카카오 알림톡)을 읽어 입금·출금을 자동으로 적는 안드로이드 앱.
인터넷 권한이 없어 거래 내역은 폰 밖으로 나가지 않는다.

- `web/parser.js` 알림 해석, 중복 합치기, 내 계좌 이체 짝짓기 / `web/app.js`, `web/index.html` 화면
- `android/.../Listener.java` 알림 수신, `Filter.java` 저장할 알림 고르기(개인 대화 제외), `Db.java` 저장
- 검사: `node tests/parser.test.js`, `node tests/ui.test.js`(playwright), `tests/FilterTest.java`
- 빌드: `cd android && gradle assembleRelease`. 서명키(`android/keystore/key.jks`, `password.txt`)는 저장소에 없다. 같은 키로 서명해야 기존 내역을 유지한 채 업데이트된다. 버전을 낼 때마다 `versionCode`를 올린다.
- 해석기를 고치면 `web/app.js`의 `PV`를 올린다. 폰에 쌓인 '읽지 못한 알림'을 새 해석기로 다시 읽는다.
