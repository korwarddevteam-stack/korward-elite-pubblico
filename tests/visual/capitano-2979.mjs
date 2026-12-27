#!/usr/bin/env node
/* GUARDIANO giro 2979 (PO-3206): data la coppa all'eroe il capitano ABBASSA le braccia. Premiazione vera sul banco (corpi accesi), testimone __CPM_PREMIO23
   letto a ogni fotogramma: altezza media delle mani del capitano nell'ultimo tratto del passaggio, dopo che la coppa e' nelle mani dell'eroe.
   VERDE: ultime mani sotto 1,25 (misurato 1,04) e poi, all'alzata, applaude. ROSSO (window.__CPM_NO_G2979): sopra 1,33 (misurato 1,46: alzate nel vuoto sopra la coppa).
   Uso: npm run capitano-2979 */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }), pe = []; await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G2979 = 1; window.__CPM_NO_G2981 = 1; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; }, rosso);
  await openMatch(page, srv.address().port); await sleep(2500); await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'COPPA NAZIONALE', kind: 'cup' }));
  await page.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 30000 }).catch(() => {}); await sleep(1500);
  await page.evaluate(() => { const C = window.__CPM_CER425; window.__K2979 = []; window.__CPM_CERT_SET = C.beatsD[0] + 0.1; const f = () => { const P = window.__CPM_PREMIO23; if (P && P.capitano) window.__K2979.push([P.beat, P.maniY, P.gesto]); requestAnimationFrame(f); }; f(); });
  await page.waitForFunction(() => { const K = window.__K2979; return K.length && K[K.length - 1][0] === 'lift' && K.filter(k => k[0] === 'lift').length > 6; }, null, { timeout: 90000 }).catch(() => {});
  const K = await page.evaluate(() => window.__K2979); await page.close(); const p = K.filter(k => k[0] === 'pass' && k[1] != null), l = K.filter(k => k[0] === 'lift');
  return { n: p.length, dopo: p.filter(k => k[2] !== 'porge577').length, fine: p.length ? p[p.length - 1][1] : null, alzata: l.length ? l[l.length - 1][2] : null, pe }; }
const V = await braccio(false), R = await braccio(true); await b.close(); srv.close(); console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const e = []; for (const [n, x] of [['verde', V], ['rosso', R]]) { if (x.pe.length) e.push(n + ': errore ' + x.pe[0]); if (x.dopo < 1) e.push(n + ' non giudicato: nessun fotogramma dopo la consegna'); }
if (!(V.fine <= 1.25)) e.push('verde: mani a ' + V.fine); if (V.alzata !== 'applauso577') e.push('verde: all\'alzata non applaude (' + V.alzata + ')'); if (!(R.fine >= 1.33)) e.push('il rosso non e\' rosso: ' + R.fine);
console.log(e.length ? '❌ capitano-2979 ROSSO: ' + e.join(' · ') : '✅ capitano-2979 VERDE'); process.exit(e.length ? 1 : 0);
