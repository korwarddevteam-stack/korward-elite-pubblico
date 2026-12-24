#!/usr/bin/env node
/* [giro 1925 / PO-2152] FOGLIO DEI MARCHI: ogni sponsor di maglia (CLUB_SPONSOR_POOL) su quattro maglie, composto dai tre canali della tela delle scritte come fa lo shader.
   Sonda (non guardiano): FOTO=<file.png> scrive il foglio. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 400, height: 300 } });
await installCdnRoutes(page);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof _scritte1742 === 'function' && typeof CLUB_SPONSOR_POOL !== 'undefined', null, { timeout: 120000 });
const url = await page.evaluate(() => {
  const maglie = [['#7f1d2d', '#e8dcc0', 'solid'], ['#f4f4f4', '#d0d0d0', 'solid'], ['#1e3a8a', '#ffffff', 'stripes'], ['#a3e635', '#ffffff', 'hoops']], N = CLUB_SPONSOR_POOL, S = 2, cw = 256 * S, ch = 64 * S * 0.82;
  const out = document.createElement('canvas'); out.width = cw * maglie.length; out.height = ch * N.length; const o = out.getContext('2d');
  const q = h => { const s = String(h).replace('#', ''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); };
  N.forEach((n, r) => { const t = _scritte1742(null, '', n), M = t.mipmaps[0], C = M.data.length / (256 * 256);
    maglie.forEach(([hex, c2, pat], k) => { const L = (0.2126 * q(hex)[0] + 0.7152 * q(hex)[1] + 0.0722 * q(hex)[2]) / 255 > 0.62, fondo = L ? '#111827' : '#ffffff', bordo = L ? '#ffffff' : '#070910',
        acc = typeof accento1925 === 'function' ? accento1925(n, hex, c2, pat, fondo, bordo) : fondo, B = q(bordo), F = q(fondo), A = q(acc), c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'), im = g.createImageData(256, 64);
      for (let y = 0; y < 64; y++) for (let x = 0; x < 256; x++) { const i = (64 + y) * 256 + x, base = (pat === 'stripes' ? (x % 40 < 20) : pat === 'hoops' ? (y % 24 < 12) : true) ? q(hex) : q(c2), v = [M.data[C * i] / 255, M.data[C * i + 1] / 255, C > 2 ? M.data[C * i + 2] / 255 : 0];
        let d = base.slice(); for (let j = 0; j < 3; j++) { d[j] = d[j] + (B[j] - d[j]) * v[0] * 0.97; d[j] = d[j] + (F[j] - d[j]) * v[1]; d[j] = d[j] + (A[j] - d[j]) * v[2]; } const p = 4 * (y * 256 + x); im.data[p] = d[0]; im.data[p + 1] = d[1]; im.data[p + 2] = d[2]; im.data[p + 3] = 255; }
      g.putImageData(im, 0, 0); o.drawImage(c, k * cw, r * ch, cw, ch); }); t.dispose(); });
  return out.toDataURL('image/png'); });
fs.writeFileSync(process.env.FOTO || '/tmp/foglio-1925.png', Buffer.from(url.split(',')[1], 'base64'));
await b.close(); srv.close(); console.log('scritto');
