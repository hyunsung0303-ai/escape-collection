# 추억 큐브 (시제품)
게임 파일은 `/cube/`에 있다. 빌드 없이 그대로 열린다.
- `models.js` 모형, `logic.js` 규칙과 풀이, `levels.js` 발사대 배치(자동 생성), `game.js` 화면
- 모형을 바꾸면 꼭 다시 생성: `node src/cube/gen.mjs > /tmp/l.js && cp /tmp/l.js cube/levels.js && node src/cube/test.mjs`
- `cube/vendor/three.min.js`는 three 0.187.0에서 쓰는 것만 묶은 파일(MIT)
- 규칙: 모형은 가운데 알맹이에서 한 겹씩 자란다. 모형은 속이 꽉 차고 모두 이어져 있어야 한다(아니면 생성기가 오류를 낸다)
