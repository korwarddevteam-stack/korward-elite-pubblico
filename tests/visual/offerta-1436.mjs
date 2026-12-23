// [giro 1436 · PO-1663] Offerta ufficiale a 360x640 col testo al 130%: la fascia del club prendeva ~180 px e lo stipendio andava a capo
// («€19,2 / mln/anno»): il confronto restava quasi tutto sotto. Misure: (A) sotto i 760 px la fascia del club e' alta al massimo 130 px;
// (B) le cifre dello stipendio stanno su una riga; (C) la riga dello stipendio si vede intera sopra il piede coi tasti; (D) a 412x915
// la fascia resta quella di prima (>= 90 px). Verde + rosso (__CPM_NO_G1436).
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 640, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1436 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.forceOffer(); });
  await page.waitForSelector('[data-cpm="offerta-v2"]', { timeout: 15000 }).catch(() => {}); await sleep(900);
  const r = await page.evaluate(() => { const f = document.querySelector('[data-cpm="offerta-v2"]'), c = document.querySelector('[data-cpm="confronto-v2"]'); if (!f || !c) return null;
    const piede = document.querySelector('[data-cpm="finestra-piede"]'); const pt = piede ? piede.getBoundingClientRect().top : innerHeight;
    const riga = [...c.children].find(x => /Stipendio/.test(x.innerText)); if (!riga) return { hf: Math.round(f.getBoundingClientRect().height), stip: null };
    const nums = [...riga.querySelectorAll('.cpm-num')].map(x => { const lh = parseFloat(getComputedStyle(x).lineHeight) || parseFloat(getComputedStyle(x).fontSize) * 1.25; return Math.round(x.getBoundingClientRect().height / lh) + (x.scrollWidth > x.clientWidth + 1 ? 10 : 0); });/* fuori dalla colonna = rosso */
    return { lw: [...riga.querySelectorAll('.cpm-num')].map(x => x.scrollWidth + '/' + x.clientWidth).join(' '), hf: Math.round(f.getBoundingClientRect().height), stip: nums, fondo: Math.round(riga.getBoundingClientRect().bottom), piede: Math.round(pt), testo: riga.innerText.replace(/\s+/g, ' ') }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/offerta-1436-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  let ok = !!r && !!r.stip && r.stip.every(n => n <= 1);
  if (ok && h < 760) ok = r.hf <= 130 && r.fondo <= r.piede;
  if (ok && h >= 760) ok = r.hf >= 90;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}/${pc}%: fascia ${r ? r.hf : '?'} px · stipendio «${r ? r.testo : '?'}» (${r ? r.lw : ''}) righe ${r && r.stip ? r.stip.join('/') : '?'} · fondo riga ${r ? r.fondo : '?'} / piede ${r ? r.piede : '?'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] offerta-1436: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
