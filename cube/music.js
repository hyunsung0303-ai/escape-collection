// 배경 음악: 파일 없이 그때그때 만드는 잔잔한 오르골. 사장조, 네 마디 화음을 돌며 가락만 조금씩 달라진다
const BEAT = .72, BAR = BEAT * 4, CH = [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 7]], TUNE = [0, 2, 4, 7, 9, 12, 14, 16];
const PHRASE = [[4, -1, 5, 4, 2, -1, 3, -1], [2, -1, 3, 4, 3, -1, -1, 1], [5, -1, 4, 2, 3, -1, 2, -1], [1, 2, 3, -1, 4, -1, -1, -1], [5, 6, 5, -1, 4, -1, 2, -1], [4, -1, 2, 3, 2, -1, 0, -1], [2, 3, 5, -1, 4, -1, 3, -1], [3, -1, 1, -1, 1, -1, -1, -1]];
export function band(ac, to = ac.destination) { // 소리가 지나가는 길: 부드럽게 깎고 살짝 메아리
  const out = ac.createGain(), lp = ac.createBiquadFilter(), d = ac.createDelay(1), fb = ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = 2600; d.delayTime.value = BEAT * .75; fb.gain.value = .28;
  lp.connect(out); lp.connect(d); d.connect(fb); fb.connect(d); fb.connect(out); out.connect(to); return { out, lp };
}
export function bar(ac, to, t, i) {
  const note = (n, at, len, vol, type, soft = .012) => { const o = ac.createOscillator(), g = ac.createGain(), s = t + at; o.type = type; o.frequency.value = 196 * 2 ** (n / 12); g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(vol, s + soft); g.gain.exponentialRampToValueAtTime(.0001, s + len); o.connect(g).connect(to); o.start(s); o.stop(s + len + .02); };
  const c = CH[i % 4]; c.forEach(n => note(n, 0, BAR * 1.1, .016, 'triangle', .5)); note(c[0] - 12, 0, BEAT * 3, .05, 'sine', .03); note(c[0] - 12, BEAT * 2.5, BEAT * 1.4, .03, 'sine', .03);
  if (i % 16 >= 2) [0, 2, 1, 3, 2, 1, 3, 2].forEach((k, j) => note(c[k] + 12, j * BEAT / 2, .5, .014, 'triangle'));
  if (i % 16 >= 4) PHRASE[(i + (i >> 3) * 3) % 8].forEach((k, j) => { if (k < 0) return; const n = TUNE[k] + 24; note(n, j * BEAT / 2, 1.1, .038, 'sine', .006); note(n + 12, j * BEAT / 2, .35, .008, 'sine', .004); });
}
export function music(ac) {
  const { out, lp } = band(ac); let next = 0, i = 0, timer = 0; out.gain.value = 0;
  const fill = () => { if (ac.state !== 'running') return; if (next < ac.currentTime) next = ac.currentTime + .12; while (next < ac.currentTime + 1.5) { bar(ac, lp, next, i++); next += BAR; } };
  return { get on() { return !!timer; }, set(on) { if (on === !!timer) return; const g = out.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? 1.8 : 0, t, on ? .5 : .12); if (on) { timer = setInterval(fill, 300); fill(); } else { clearInterval(timer); timer = 0; } } };
}
