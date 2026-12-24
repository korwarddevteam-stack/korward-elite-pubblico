#!/usr/bin/env node
/* [giro 1925 / PO-2152, Antonio 24/12 «migliora la grafica degli sponsor, in particolare sulla maglia»] GUARDIANO: I MARCHI VERI SUL PETTO.
   (A) ogni marchio di CLUB_SPONSOR_POOL nella tela delle scritte ha il simbolo nel terzo canale, la scritta nei primi due, sta nell'86% di mezzo della fascia (+ il bordo)
       ed e' diverso da tutti gli altri (impronta della riga);
   (B) il colore del simbolo stacca dalla maglia (o dal riquadro) per ogni marchio sulle maglie di tutti i club, altrimenti e' il colore della scritta;
   (C) la fascia dello sponsor resta sotto lo stemma (1838) e piu' grande di prima. Rosso FL=__CPM_NO_G1925 (scritta Arial su due canali). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1925'), male = [], cieco = [];
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 400, height: 300 } });
await installCdnRoutes(page); await page.addInitScript(f => { for (const k of f) window[k] = 1; }, FLAG);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof _scritte1742 === 'function' && typeof CLUB_SPONSOR_POOL !== 'undefined' && typeof CLUBS !== 'undefined', null, { timeout: 120000 }).catch(() => cieco.push('pagina'));
const r = cieco.length ? null : await page.evaluate(() => {
  const R = [], imp = new Set(); for (const n of CLUB_SPONSOR_POOL) { const t = _scritte1742(null, '', n), M = t.mipmaps[0], C = M.data.length / 65536; let s = 0, f = 0, x0 = 256, x1 = -1, h = 0;
    for (let y = 64; y < 128; y++) for (let x = 0; x < 256; x++) { const i = C * (y * 256 + x); if (C > 2 && M.data[i + 2] > 128) s++; if (M.data[i + 1] > 128) f++; if (M.data[i] > 40) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); } h = (h * 31 + (M.data[i] >> 6) + 4 * (M.data[i + 1] >> 6) + 16 * (C > 2 ? M.data[i + 2] >> 6 : 0)) >>> 0; }
    imp.add(h); R.push({ n, C, s, f, x0, x1 }); t.dispose(); }
  const d = (a, b) => { const q = h => { const s = String(h).replace('#', ''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) || 0); }, A = q(a), B = q(b); return Math.sqrt(0.30 * (A[0] - B[0]) ** 2 + 0.59 * (A[1] - B[1]) ** 2 + 0.11 * (A[2] - B[2]) ** 2); };
  let prove = 0; const cattivi = []; if (typeof accento1925 === 'function') for (const q of CLUBS) for (const [hex, c2] of [[q.c, q.c2], [q.c2, q.c]]) { if (!/^#/.test(String(hex))) continue; for (const n of CLUB_SPONSOR_POOL) { const M = marchio1925(n), fondo = '#ffffff', bordo = '#070910', a = accento1925(n, hex, c2, 'solid', fondo, bordo); prove++;
      const sotto = M.box ? fondo : hex; if (a !== fondo && a !== bordo && d(a, sotto) < 70) cattivi.push(n + ' su ' + hex); } }
  return { R, diversi: imp.size, prove, cattivi: cattivi.slice(0, 6), nc: cattivi.length, F: typeof _FASCIA1925 !== 'undefined' ? _FASCIA1925 : null, Q: typeof _QUI1838 !== 'undefined' ? _QUI1838 : null }; });
if (r) {
  for (const x of r.R) { console.log(`A · ${x.n}: canali ${x.C}, simbolo ${x.s} punti, scritta ${x.f}, da ${x.x0} a ${x.x1}`);
    if (x.C < 3 || x.s < 120) male.push(`${x.n}: niente simbolo a colori`); if (x.f < 150) male.push(`${x.n}: scritta assente`); if (x.x0 < 14 || x.x1 > 241) male.push(`${x.n}: esce dalla fascia`); }
  console.log(`A · impronte diverse ${r.diversi} su ${r.R.length}`); if (r.diversi < r.R.length) male.push('due marchi uguali');
  console.log(`B · ${r.prove} prove colore, ${r.nc} senza stacco ${r.cattivi.join(', ')}`); if (r.prove < 100) cieco.push('prove colore'); else if (r.nc) male.push('simbolo che non stacca dalla maglia');
  console.log('C · fascia', JSON.stringify(r.F), 'stemma', JSON.stringify(r.Q)); if (!r.F) male.push('fascia di prima (20 x 5 cm)'); else { if (r.F.y + r.F.h > (r.Q ? r.Q.y - r.Q.h / 2 : 1.292)) male.push('lo sponsor tocca lo stemma'); if (r.F.x * r.F.h <= 0.2 * 0.05) male.push('fascia non piu\' grande'); }
}
await b.close(); srv.close();
console.log(`[sponsor-1925] braccio ${ROSSO ? 'ROSSO' : 'verde'}`);
if (cieco.length) { console.log('NON GIUDICATO = rosso: ' + cieco.join(' · ')); process.exit(1); }
if (male.length) { console.log('ROSSO: ' + male.join(' · ')); process.exit(1); }
console.log('VERDE');
