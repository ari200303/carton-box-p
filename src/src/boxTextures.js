// Draws cardboard surfaces (paper grain, board lines, printing and tape) on a canvas.
function random(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

function paper(w, h, base, seed) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d'), r = random(seed);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 11) { // faint flute lines showing through the liner
    g.fillStyle = 'rgba(255,235,200,.07)'; g.fillRect(x, 0, 4, h);
    g.fillStyle = 'rgba(80,45,10,.05)'; g.fillRect(x + 6, 0, 3, h);
  }
  for (let i = 0; i < 26; i++) { // soft mottling
    const x = r() * w, y = r() * h, s = 40 + r() * 140;
    const blot = g.createRadialGradient(x, y, 0, x, y, s);
    blot.addColorStop(0, r() > 0.5 ? 'rgba(255,230,190,.12)' : 'rgba(95,55,20,.10)');
    blot.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = blot; g.fillRect(x - s, y - s, s * 2, s * 2);
  }
  for (let i = 0; i < w * h / 26; i++) { // grain and fibres
    g.fillStyle = r() > 0.5 ? `rgba(255,238,205,${r() * 0.28})` : `rgba(70,40,12,${r() * 0.24})`;
    g.fillRect(r() * w, r() * h, r() > 0.97 ? 5 + r() * 7 : 1.5, 1.2);
  }
  const edge = (x0, y0, x1, y1) => { // worn, darker edges
    const e = g.createLinearGradient(x0, y0, x1, y1);
    e.addColorStop(0, 'rgba(70,38,8,.32)'); e.addColorStop(1, 'rgba(70,38,8,0)');
    g.fillStyle = e; g.fillRect(0, 0, w, h);
  };
  edge(0, 0, 18, 0); edge(w, 0, w - 18, 0); edge(0, 0, 0, 14); edge(0, h, 0, h - 22);
  return [canvas, g];
}

function tape(g, x, y, w, h) {
  g.fillStyle = 'rgba(150,100,40,.55)'; g.fillRect(x, y, w, h);
  const vertical = h > w;
  const shine = vertical ? g.createLinearGradient(x, 0, x + w, 0) : g.createLinearGradient(0, y, 0, y + h);
  shine.addColorStop(0, 'rgba(255,255,255,0)'); shine.addColorStop(0.35, 'rgba(255,245,220,.34)');
  shine.addColorStop(0.55, 'rgba(255,255,255,.04)'); shine.addColorStop(1, 'rgba(60,30,0,.18)');
  g.fillStyle = shine; g.fillRect(x, y, w, h);
}

const ink = 'rgba(45,25,8,.82)';
function arrows(g, x, y) {
  g.fillStyle = g.strokeStyle = ink; g.lineWidth = 4;
  g.strokeRect(x, y, 92, 100);
  [x + 27, x + 65].forEach(cx => {
    g.beginPath(); g.moveTo(cx, y + 14); g.lineTo(cx + 17, y + 36); g.lineTo(cx + 6, y + 36);
    g.lineTo(cx + 6, y + 72); g.lineTo(cx - 6, y + 72); g.lineTo(cx - 6, y + 36); g.lineTo(cx - 17, y + 36); g.fill();
  });
  g.fillRect(x + 12, y + 80, 68, 7);
}

export function makeTextures(L, H, D) {
  const k = 2, out = {};
  const make = (name, w, h, seed, draw, base = '#b98a52') => {
    const [canvas, g] = paper(w * k, h * k, base, seed);
    if (draw) draw(g, w * k, h * k);
    out[name] = `url(${canvas.toDataURL('image/jpeg', 0.88)})`;
  };
  make('front', L, H, 11, (g, w, h) => {
    tape(g, w / 2 - 34, 0, 68, 62);
    g.fillStyle = ink; g.textAlign = 'center';
    g.font = '800 46px Manrope, Arial, sans-serif'; g.fillText('CHENNAI', w / 2, h * 0.46);
    g.font = '800 33px Manrope, Arial, sans-serif'; g.fillText('CORRUGATED CO.', w / 2, h * 0.46 + 44);
    g.fillRect(w / 2 - 120, h * 0.46 + 66, 240, 4);
    g.font = '700 22px Manrope, Arial, sans-serif'; g.fillText('3 · 5 · 7 PLY BOXES', w / 2, h * 0.46 + 106);
  });
  make('back', L, H, 23, (g, w, h) => {
    tape(g, w / 2 - 34, 0, 68, 62);
    g.fillStyle = ink; g.textAlign = 'center';
    g.font = '800 40px Manrope, Arial, sans-serif'; g.fillText('HANDLE WITH CARE', w / 2, h * 0.55);
    g.font = '700 22px Manrope, Arial, sans-serif'; g.fillText('MADE FOR CHENNAI BUSINESSES', w / 2, h * 0.55 + 44);
  });
  make('right', D, H, 37, (g, w, h) => { arrows(g, w / 2 - 46, h / 2 - 60); g.textAlign = 'center'; g.font = '800 24px Manrope, Arial, sans-serif'; g.fillText('THIS SIDE UP', w / 2, h / 2 + 76); }, '#b4844d');
  make('left', D, H, 41, (g, w, h) => {
    g.fillStyle = '#f1ece0'; g.fillRect(w * 0.14, h * 0.3, w * 0.72, h * 0.42);
    g.fillStyle = '#1c1c1c';
    for (let x = w * 0.2, i = 0; x < w * 0.8; i++) { const bar = 2 + (i * 7) % 6; g.fillRect(x, h * 0.52, bar, h * 0.15); x += bar + 3 + (i % 3); }
    g.font = '800 24px Manrope, Arial, sans-serif'; g.fillText('PACKING LABEL', w * 0.2, h * 0.39);
    g.fillRect(w * 0.2, h * 0.44, w * 0.45, 5);
  }, '#b4844d');
  make('bottom', L, D, 53, (g, w, h) => tape(g, 0, h / 2 - 34, w, 68), '#a97c46');
  make('frontFlap', L, D / 2, 61, (g, w, h) => tape(g, 0, 0, w, 34), '#c2945c');
  make('backFlap', L, D / 2, 67, (g, w, h) => tape(g, 0, 0, w, 34), '#c2945c');
  make('sideFlap', D, D / 2, 71, null, '#b98a52');
  make('inside', L, H, 83, (g, w, h) => {
    const dark = g.createLinearGradient(0, 0, 0, h);
    dark.addColorStop(0, 'rgba(40,20,0,.08)'); dark.addColorStop(1, 'rgba(40,20,0,.48)');
    g.fillStyle = dark; g.fillRect(0, 0, w, h);
  }, '#b58a57');
  return out;
}
