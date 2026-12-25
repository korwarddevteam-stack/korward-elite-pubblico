// [giro 2234 · PO-2461] Schermi bassi: la striscia «Sostieni il progetto · Problemi e idee» resta dov'e' (decisione PO, G195-10)
// ma sotto i 700 px d'altezza non supera 38 px (era 46: barre + Gioca + schede 192 px su 640). L'area di tocco di ogni voce
// (riquadro ∪ ::after) resta >= 44 px e un tocco 3 px sopra il bordo prende ancora la voce. Sopra i 700 px nulla cambia.
// Verde + rosso (__CPM_NO_G2234).
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = process.argv.includes('--rosso') || process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc, max, min] of [[360, 640, 130, 38, 0], [360, 640, 100, 38, 0], [412, 915, 100, 50, 40]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2234 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); }); await sleep(1000);
  const r = await page.evaluate(() => { const st = document.querySelector('.cpm-nav-strisce'), tb = document.querySelector('.cpm-nav-tabs'); if (!st || !tb) return null;
    const bs = [...st.querySelectorAll('button')]; const q = st.getBoundingClientRect(), t = tb.getBoundingClientRect();
    return { h: Math.round(q.height), sopra: q.bottom <= t.top + 1, presa: bs.every(x => { const k = x.getBoundingClientRect(); const e = document.elementFromPoint(k.left + k.width / 2, k.top - 3); return e && x.contains(e); }), bt: bs.map(x => Math.round(Math.max(x.getBoundingClientRect().height, parseFloat(getComputedStyle(x, '::after').height) || 0)))/* [giro 2234] area di tocco = riquadro ∪ ::after di .cpm-t40 */, testo: bs.map(x => x.innerText.replace(/\s+/g, ' ').trim()) }; });
  const ok = !!r && r.h <= max && r.h >= min && r.sopra && r.presa && r.bt.every(x => x >= 44) && /Sostieni il progetto/.test(r.testo[0] || '');
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}/${pc}%: striscia ${r ? r.h : '?'} px (tetto ${max}) · tasti ${r ? r.bt.join('/') : '?'} px · tocco sopra il bordo ${r ? r.presa : '?'} · sopra le schede ${r ? r.sopra : '?'} → ${ok ? 'ok' : 'NO'}`);
  if (process.env.CPM_FOTO && w === 360 && pc === 130) await page.screenshot({ path: process.env.CPM_FOTO });
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] strisce-2234: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
