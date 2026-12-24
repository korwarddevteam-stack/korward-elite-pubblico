#!/usr/bin/env node
/* [giro 1029 · PO-1219] GUARDIANO degli alberi del ritiro (src/16, _g1029r + _chioma1029): ritiro aperto dal percorso vero (apriRitiro
   del giro 489, corpi accesi, 412x838, giorno), foto della scena di apertura.
   verde: A testimone __CPM_RIT1029 (chiome morbide); B il verde degli alberi non e' slavato: saturazione media della fascia degli alberi
   maggiore del rosso di almeno 0,04; C nessun errore di pagina.
   rosso (__CPM_NO_G1029R): testimone assente (alberi a facce piatte di prima). Foto in out/ritiro-1029/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta } from './misura-489.mjs';
const OUT = new URL('./out/ritiro-1029/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const { ctx, page, err, ok } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_NO_G1774: 1,/* il giro 1774 cambia gli alberi in entrambi i bracci: qui si giudica il 1029 da solo */ ...(rosso ? { __CPM_NO_G1029R: 1 } : {}) }, { viewport: { width: 412, height: 838 } });
  const s = await attendiPronta(page);
  /* [giro 1050 PO-1253] dal velo dei volti (giro 1029, «scene 3D solo con volti caricati») la tela resta trasparente finche' le teste
     cotte non sono pronte (tetto 10 s): la foto dopo 2,5 s fissi prendeva il velo (fascia senza un pixel verde, n=0 in entrambi i
     bracci, sul runner e sul banco). Si aspetta la rivelazione, come le altre sonde delle scene velate. */
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
  await sleep(2500);
  await page.screenshot({ path: `${OUT}guardiano-${rosso ? 'rosso' : 'verde'}.jpg`, type: 'jpeg', quality: 80 });
  const png = PNG.sync.read(await page.screenshot({ clip: { x: 20, y: 200, width: 330, height: 70 } }));
  let sat = 0, n = 0; for (let i = 0; i < png.data.length; i += 4) { const r = png.data[i], g = png.data[i + 1], bl = png.data[i + 2]; if (g < r || g < bl) continue; const mx = Math.max(r, g, bl), mn = Math.min(r, g, bl); if (mx < 30) continue; sat += (mx - mn) / mx; n++; }
  const t = await page.evaluate(() => window.__CPM_RIT1029 || null); await ctx.close();
  return { ok, pronta: !!(s && s.pronta), t, sat: n ? +(sat / n).toFixed(3) : 0, n, pe: err };
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const e = [];
if (!V.ok || !V.pronta) e.push('ritiro non aperto');
if (!V.t) e.push('A testimone assente');
if (!(V.sat >= R.sat + 0.04)) e.push(`B verde slavato: ${V.sat} contro rosso ${R.sat}`);
if (V.pe.length) e.push('C ' + V.pe[0]);
if (R.t) e.push('rosso: testimone ancora acceso');
await b.close(); srv.close();
if (e.length) { console.log('❌ ritiro-1029:\n - ' + e.join('\n - ')); process.exit(1); }
console.log(`✅ ritiro-1029: alberi morbidi, verde saturo ${V.sat} contro ${R.sat} di prima; rosso senza`);
