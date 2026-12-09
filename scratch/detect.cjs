// Détecte les petites traces claires isolées (oiseaux lointains, silhouettes) dans une zone d'une image.
const sharp = require('sharp');
const [file, rx, ry, rw, rh] = process.argv.slice(2);
(async () => {
  const img = sharp(file);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const X = +rx, Y = +ry, W = +rw, H = +rh, w = info.width, ch = info.channels;
  const seen = new Uint8Array(w * (Y + H));
  const out = [];
  const lum = (x, y) => { const i = (y * w + x) * ch; const r = data[i], g = data[i + 1], b = data[i + 2]; return { l: 0.3 * r + 0.59 * g + 0.11 * b, s: Math.max(r, g, b) - Math.min(r, g, b) }; };
  for (let y = Y; y < Y + H; y++) for (let x = X; x < X + W; x++) {
    const k = y * w + x;
    if (seen[k]) continue;
    const p = lum(x, y);
    if (p.l < 178 || p.s > 110) continue;
    const stack = [[x, y]]; seen[k] = 1;
    let n = 0, minx = x, maxx = x, miny = y, maxy = y, sx = 0, sy = 0;
    while (stack.length) {
      const [cx, cy] = stack.pop(); n++; sx += cx; sy += cy;
      if (cx < minx) minx = cx; if (cx > maxx) maxx = cx; if (cy < miny) miny = cy; if (cy > maxy) maxy = cy;
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < X || ny < Y || nx >= X + W || ny >= Y + H) continue;
        const nk = ny * w + nx; if (seen[nk]) continue; seen[nk] = 1;
        const q = lum(nx, ny); if (q.l >= 178 && q.s <= 110) stack.push([nx, ny]);
      }
    }
    const bw = maxx - minx + 1, bh = maxy - miny + 1;
    if (Math.max(bw, bh) >= 9) out.push({ cx: Math.round(sx / n), cy: Math.round(sy / n), bw, bh, n, fill: +(n / (bw * bh)).toFixed(2) });
  }
  out.sort((a, b) => a.cy - b.cy || a.cx - b.cx);
  for (const o of out) console.log(JSON.stringify(o));
})();
