# Anicube 3D (옛 이름: 추억 큐브)
게임 파일은 `/cube/`에 있다. 빌드 없이 그대로 열린다.
- `models.js` 모형, `logic.js` 규칙과 풀이, `levels.js` 발사대 배치(자동 생성), `game.js` 화면
- 모형을 바꾸면 꼭 다시 생성: `node src/cube/gen.mjs > /tmp/l.js && cp /tmp/l.js cube/levels.js && node src/cube/test.mjs`
- `cube/vendor/three.min.js`는 three 0.187.0에서 쓰는 것만 묶은 파일(MIT)
- 규칙: 모형은 가운데 알맹이에서 한 겹씩 자란다. 모형은 속이 꽉 차고 모두 이어져 있어야 한다(아니면 생성기가 오류를 낸다)
- `levels.js`의 한 칸은 `[색, 개수, 짝번호?]`. 짝번호가 같은 둘은 손을 잡고 함께 나간다. 판별 짝 수는 `gen.mjs`의 `links`
- 도구(판마다): 되돌리기 3, 힌트 3, 꺼내기 2, 대기칸 +1 한 번. 레벨은 도구 없이도 풀리게 만든다
- 판 순서와 이름은 `models.js`의 `LIST`. 판을 더하려면 모형 함수와 `LIST` 한 줄을 넣고 레벨을 다시 생성한다
- 오늘의 큐브(`endless.js`의 `daily`): 날짜만으로 판이 정해진다(495일 동안 안 겹침). `LIST`의 순서나 개수, `levels.js`가 바뀌면 그날부터 판도 달라지므로 모형을 더할 때는 하루가 바뀌는 때를 고려한다. 별은 `save.days`
- 자랑하기(`share.js`): QR이 든 그림 한 장. 앱은 `AnicubeApp.share`(1.1부터), 웹은 `navigator.share`, 안 되면 링크 복사
- 배경 음악(`music.js`): 파일 없이 WebAudio로 만든다. 설정은 `save.bgm/sfx/vib`, 버전 표시는 `game.js`의 `VER`
- `cube/`의 파일을 고치면 반드시 `node src/cube/pwa.mjs`로 `cube/sw.js`를 다시 만든다(안 하면 이미 설치한 사람에게 새 버전이 가지 않는다). 확인은 `--check`
- 저장: `memcube`(완성, 별, 설정), `memcube-run-<판>`(하던 판). 레벨이 바뀐 판의 하던 기록은 자동으로 버린다
- 글꼴 `cube/jua.woff2`는 Jua(OFL)에서 만들었다. 표시는 `cube/vendor/jua.LICENSE`
- 저장소 이름 `memcube`는 옛 이름이지만 바꾸지 않는다(바꾸면 유저의 기록이 사라진다)
- 안드로이드 앱: `src/cube/android/`. 서명 키는 저장소에 넣지 않는다. 게임만 고쳤다면 앱을 다시 만들 필요 없이 사이트에 반영하면 된다
- 자동 마무리(`autopilot`): 남은 친구 수 ≤ 빈 대기칸이면 풀이 순서대로 자동으로 보내고 4배 빠르게 쌓는다. 아이템으로 치지 않는다
- 끝없는 판(`cube/endless.js`): 직접 만든 60판을 다 깨면 색을 바꾸고 줄을 뒤집은 판이 계속 이어진다. 화면에는 전체 개수를 보여주지 않는다
- 새 모형을 더할 때는 `LIST` 맨 뒤에 붙인다. `gen.mjs`는 이미 있는 판을 바꾸지 않는다
