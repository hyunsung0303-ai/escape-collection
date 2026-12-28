// 자랑하기: 완성작 그림 한 장(QR 포함)을 만들고 보낸다. 앱에서는 앱의 공유 창(AnicubeApp), 웹에서는 휴대폰의 공유 창, 둘 다 없으면 링크 복사
export const URL_ = 'https://hyunsung0303-ai.github.io/escape-collection/cube/';
const QR = '1fc99767f/1042fdc41/1757b1b5d/17587a55d/175f23a5d/1059b5d41/1fd55557f/1d23c00/17caba67c/49316a6d/4321d14/110e62e1f/9470879b/a157e24b/18c2444ca/832d3aec/adc4f7b1/72816a6d/f72c0b6/c3074cbe/1ffda8539/1e986fe4d/13c96945e/1703a7f2e/12667b1f9/1c16f15/1fcfb1f56/105ba2b1d/17518c5fb/175727b97/1759798e8/1044508dc/1fd94b3a2'.split('/').map(r => parseInt(r, 16).toString(2).padStart(33, '0')); // URL_을 담은 QR. 주소가 바뀌면 다시 만든다
const STAR = new Path2D('M12 2.5l2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.6 6.8-.8z');
export async function card({ shot, bg, name, stars, tag, line, scan }) { // shot: 배경이 투명한 모형 그림
  await Promise.all(['64px Jua'].map(f => document.fonts.load(f, '가A'))).catch(() => { });
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1080; c.height = 1350;
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350); const r = g.createRadialGradient(540, 560, 60, 540, 560, 760); r.addColorStop(0, '#ffffff66'); r.addColorStop(1, '#ffffff00'); g.fillStyle = r; g.fillRect(0, 0, 1080, 1350);
  g.drawImage(shot, 125, 160, 830, 830);
  const text = (s, x, y, px, max, color, align = 'left') => { g.textAlign = align; g.fillStyle = color; do g.font = `${px}px Jua, sans-serif`; while (g.measureText(s).width > max && --px > 20); g.fillText(s, x, y); };
  text('Anicube 3D', 540, 118, 76, 900, '#fff4e2', 'center'); if (tag) text(tag, 540, 176, 40, 900, '#fff4e2', 'center');
  g.fillStyle = '#d9c3ae'; g.beginPath(); g.roundRect(50, 1012, 980, 298, 44); g.fill(); g.fillStyle = '#fffaf4'; g.beginPath(); g.roundRect(50, 1000, 980, 298, 44); g.fill();
  text(name, 96, 1092, 62, 640, '#452522');
  for (let i = 0; i < 3; i++) { g.save(); g.translate(92 + i * 78, 1112); g.scale(3, 3); g.fillStyle = i < stars ? '#f5b81f' : '#ead9c8'; g.fill(STAR); g.restore(); }
  text(line, 96, 1246, 38, 640, '#452522');
  const n = QR.length, u = Math.floor(236 / n), q = u * n, x = 1000 - q - 20, y = 1022; g.fillStyle = '#000'; QR.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') g.fillRect(x + i * u, y + j * u, u, u); }));
  text(scan, x + q / 2, 1280, 28, 240, '#452522', 'center'); return c;
}
export async function copy(s) { try { await navigator.clipboard.writeText(s); return true; } catch { } const t = document.createElement('textarea'); t.value = s; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { } t.remove(); return ok; }
const app = () => window.AnicubeApp;
export const canPicture = blob => { if (app()) return true; try { return !!blob && !!navigator.canShare?.({ files: [new File([blob], 'anicube3d.png', { type: 'image/png' })] }); } catch { return false; } };
// 돌려주는 값: 'sent' 보냄(또는 공유 창을 닫음), 'copied' 링크를 복사함, 'failed'
export async function send(text, blob, data) {
  const all = `${text}\n${URL_}`; if (app()) { try { app().share(blob ? data : '', all); return 'sent'; } catch { } }
  try { if (blob) { await navigator.share({ files: [new File([blob], 'anicube3d.png', { type: 'image/png' })], text: all }); return 'sent'; } if (navigator.share) { await navigator.share({ title: 'Anicube 3D', text, url: URL_ }); return 'sent'; } } catch (e) { if (e.name === 'AbortError') return 'sent'; }
  return await copy(all) ? 'copied' : 'failed';
}
