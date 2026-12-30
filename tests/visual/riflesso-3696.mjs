#!/usr/bin/env node
/* [giro 3696 · PO-3923] GUARDIANO — CON LA PIOGGIA LA FOTO DEL RIFLESSO NON FERMA LE FORMAZIONI.
   DA DOVE VIENE. Con pioggia o temporale il 3D fotografa lo stadio (sei facce) per il riflesso sul prato. Lo faceva dentro il montaggio, in un colpo:
   il filo restava fermo 1,5-2,2 s (CPU x4 3,4) in mezzo alla sigla delle formazioni. Ora chiede prima i materiali e poi scatta una faccia per volta.
   COSA GIUDICA. Percorso vero (save-1541, piove, tocchi subito): il velo del riflesso c'e', foto rimandata, sei facce, finita prima che la scena sia dichiarata pronta; e, contro
   la foto fatta in un colpo (secondo giro col rosso acceso), la stessa immagine: differenza media per faccia <= 6 su 255, nessuna faccia vuota.
   Conta e confronta, non cronometra. BRACCIO CPM_ROSSO=1: __CPM_NO_G3696, la foto torna dentro il montaggio e il guardiano deve fallire.   npm run riflesso-3696 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const errs = [];
const AV = '^[^A-Za-z]*(I numeri li guardo a giugno|Tienila per dopo|Tocca per continuare|Diplomatico|Siamo pronti|Continua|Vivi la Settimana|Avanza Settimana|Vedi le formazioni|Gioca vs|Gioca la partita|Salta la guida|Non ora|Rimanda a dopo|Ho capito)';
async function giro(rosso) {
  const b = await launchBrowser(); const ctx = await b.newContext({ viewport: { width: 384, height: 853 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => {
    if (!sessionStorage.getItem('v3696')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); sessionStorage.setItem('v3696', '1'); }
    window.__CPM_FOTO3696 = 1; if (r) window.__CPM_NO_G3696 = 1;
    const f = () => { const w = window.__CPM_W3696; if (w && window.__CPM_HYPER_COMPILED74 === true && !window.__pr3696) window.__pr3696 = { t: performance.now(), facce: w.facce, fine: w.fine }; requestAnimationFrame(f); }; requestAnimationFrame(f);
  }, [SAVE, rosso]);
  let R = null, piu = '';
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    const T0 = Date.now(); let montata = false;
    while (Date.now() - T0 < 200000) {
      const s = await page.evaluate(() => ({ w: !!window.__CPM_W3696, p: window.__pr3696 || null })).catch(() => ({})); if (s.p) break; montata = montata || !!s.w;
      if (!montata) piu = (await page.evaluate(src => { const R = new RegExp(src, 'i'), altro = /(Indietro|Chiudi|Sostieni|PayPal|Segnala|Home|Menu)/i;
        const L = [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]') || getComputedStyle(e).visibility === 'hidden') return false; const q = e.getBoundingClientRect(); if (q.width < 8 || q.height < 8) return false; e.scrollIntoView({ block: 'center' }); const z = e.getBoundingClientRect(), t = document.elementFromPoint(z.x + z.width / 2, z.y + z.height / 2); return !!t && (e === t || e.contains(t) || t.contains(e)); });
        const nome = e => (e.innerText || '').replace(/\s+/g, ' ').trim(); const x = L.find(e => R.test(nome(e))) || L.find(e => nome(e).length > 5 && !altro.test(nome(e))) || L.find(e => /Chiudi/i.test(nome(e))); if (!x) return ''; x.click(); return nome(x).slice(0, 40); }, AV).catch(() => '')) || piu;
      if (/^Gioca vs/i.test(piu)) for (let k = 0; k < 20 && !(await page.evaluate(() => [...document.querySelectorAll('button')].some(e => /Gioca la partita|Vedi le formazioni/i.test(e.innerText)))); k++) await sleep(50);
      if (/Gioca la partita|Vedi le formazioni/i.test(piu) && !montata) for (let k = 0; k < 40 && !montata; k++) { await sleep(200); montata = await page.evaluate(() => !!window.__CPM_W3696).catch(() => false); }
      await sleep(montata ? 250 : 700);
    }
    R = await page.evaluate(() => ({ w: window.__CPM_W3696 || null, velo: !!(window.__CPM_BAGNATO2112 && window.__CPM_BAGNATO1678), p: window.__pr3696 || null }));
  } catch (e) { piu = String(e.message).slice(0, 140); }
  await b.close(); return { ...(R || {}), piu };
}
const [A, B] = ROSSO ? [await giro(true), null] : await Promise.all([giro(false), giro(true)]);
srv.close();
console.log(`\n=== RIFLESSO 3696 · piove, tocchi subito${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3696' : ''} ===`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (!A.w || !A.p || (B && !(B.w && B.w.px))) { console.log(`  scena non arrivata: ultimo tasto «${A.piu}» ${B ? '/ «' + B.piu + '»' : ''}`); console.log('\n❌ non giudicato'); process.exit(2); }
const primaDelPronto = A.p.facce === 6 && A.p.fine > 0;
console.log(`  velo del riflesso sul prato: ${A.velo ? 'c\'e\'' : 'MANCA'}`);
console.log(`  foto rimandata: ${A.w.dopo ? 'si' : 'no'} · facce ${A.w.facce} · finita prima della scena pronta: ${primaDelPronto ? 'si' : 'no'} · faccia piu' lunga ${A.w.max} ms`);
if (ROSSO) { if (!A.w.dopo && A.w.facce === 0) { console.log('\n✅ braccio rosso: la foto torna dentro il montaggio e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
let uguale = !!A.w.px && A.w.px.length === 6;
for (let i = 0; uguale && i < 6; i++) { const a = A.w.px[i], c = B.w.px[i]; let d = 0, m = 0, n = 0; for (let k = 0; k < a.length; k++) if (k % 4 < 3) { d += Math.abs(a[k] - c[k]); m += a[k]; n++; } d /= n; m /= n; console.log(`  faccia ${i}: luce media ${m.toFixed(1)} · differenza dalla foto in un colpo ${d.toFixed(2)}`); if (d > 6 || m < 3) uguale = false; }
if (!(A.w.dopo && A.w.facce === 6 && primaDelPronto && uguale && A.velo) || errs.length) { console.log('\n❌ la foto del riflesso ferma ancora il montaggio, arriva tardi o e\' diversa'); process.exit(1); }
console.log('\n✅ foto a pezzi, pronta in tempo e uguale a prima');
