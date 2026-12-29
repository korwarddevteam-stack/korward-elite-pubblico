#!/usr/bin/env node
/* [giro 1280 PO-1507 · Antonio 21-22/12 «scene 3D credibili e realistiche»] GUARDIANO «chi vince il contrasto sta al centro del quadro».
   Su un highlight difensivo riuscito l'eroe vince il duello e porta via il pallone (vincitore del giro 2112), ma la regia d'esito
   difensiva guardava 4 u DIETRO il fuoco, verso la nostra porta: l'eroe col pallone finiva nell'angolo in alto a sinistra del quadro
   (ndc x fino a -0,75) e al centro restava l'avversario battuto. Ora (src/12, ramo P.hlDef dell'esito) con esito riuscito e pallone
   entro 3 u dall'eroe lo sguardo sta 1,5 u davanti a lui e sulla sua linea.
   Misura (corpi accesi, teatro acceso, notte, 412x915, pagina nuova per scena, esito forzato riuscito, attesa vera): posizione dell'eroe
   nel quadro fra 1,5 e 9 s dopo la scelta (dal giro 3421 sul fotogramma DISEGNATO, __CPM_NDC3421: __CPM_STATE().hero.ndc e' la camera della regia, regola 241) a ogni campione dell'esito; «comodo» = |x| <= 0,6 e y fra -0,4 (sopra il pannello delle scelte)
   e 0,55. Testimone __CPM_T1280 (fotogrammi in cui la regola vale).
   In tutti e due i bracci il finale 1800 e lo sguardo 3119 sono spenti: nel gioco comandano loro (vinto-quadro-3421, intervento-1800), qui si giudica solo la regola 1280 che ci sta sotto.
   Verde (gi168 «Tackle duro» e gi138): comodo in almeno il 75% dei campioni, testimone > 0.
   Rosso (__CPM_NO_G1280): la stessa misura scende sotto il 75% in almeno una scena (misurato 70% e 57% contro 95% e 100%). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const rosso = !!process.env.CPM_ROSSO1280;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const comodo = h => !!h && Math.abs(h.x) <= 0.6 && h.y >= -0.4 && h.y <= 0.55;
async function scena(gi) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1;
    window.__CPM_TOD = 'night'; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_T1280 = 0; window.__CPM_NDC3421 = []; window.__CPM_NO_G1800 = 1; window.__CPM_NO_G3119 = 1; if (r) window.__CPM_NO_G1280 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  /* subito dopo la forzatura la fase e' ancora quella della scena prima: si aspetta l'intro prima di cercare la scelta */
  await page.waitForFunction(() => { const f = window.__CPM_PHASE && window.__CPM_PHASE(); return f === 'hl_intro' || f === 'hl_choose'; }, null, { timeout: 20000 }).catch(() => {});
  const t0 = Date.now(); let ris = false, tRis = 0; const camp = [];
  while (Date.now() - t0 < 60000) {
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?');
    if (ph === 'hl_intro') await page.mouse.click(206, 560).catch(() => {});
    if (ph === 'hl_choose' && !ris && Date.now() - t0 > 2500) { await sleep(1500); ris = true; tRis = Date.now(); await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {}); }
    if (ris && ph === 'hl_result' && Date.now() - tRis > 1500) {/* il primo secondo e mezzo e' il contatto, non la corsa col pallone */
      const h = await page.evaluate(() => { const A = window.__CPM_NDC3421, a = A && A[A.length - 1]; return a && a[4] ? { x: a[1], y: a[2] } : null; }).catch(() => null);
      if (h) camp.push(h);
    }
    if (ris && Date.now() - tRis > 9000) break;/* la corsa col pallone dura qualche secondo; dopo l'eroe e' fermo e ogni regia lo inquadra */
    if (ris && ph !== 'hl_result' && Date.now() - tRis > 3000) break;
    await sleep(250);
  }
  const t = await page.evaluate(() => window.__CPM_T1280 || 0).catch(() => 0);
  await page.close();
  return { gi, n: camp.length, ok: camp.filter(comodo).length, t };
}
const out = []; for (const gi of [168, 138]) out.push(await scena(gi));
await b.close(); srv.close();
let verde = true, vede = false;
for (const r of out) {
  const q = r.n ? r.ok / r.n : 0, g = r.n >= 4 && q >= 0.75 && r.t > 0;
  if (!g) verde = false; if (r.n >= 4 && q < 0.75) vede = true;
  console.log(`gi${r.gi}: campioni ${r.n}, eroe ben inquadrato ${r.ok}/${r.n} (${(q * 100).toFixed(0)}%), fotogrammi con la regola ${r.t} ${g ? 'OK' : 'NO'}`);
}
if (out.some(r => r.n < 4)) { console.log('NON GIUDICATO: meno di 4 campioni in una scena'); process.exit(1); }
if (rosso) { console.log(`BRACCIO ROSSO (__CPM_NO_G1280): ${vede ? 'il guardiano vede il difetto' : 'FAIL'}`); process.exit(vede ? 0 : 1); }
console.log(`BRACCIO VERDE: ${verde ? 'PASS' : 'FAIL'}`);
process.exit(verde ? 0 : 1);
