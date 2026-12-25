#!/usr/bin/env node
/* [giro 2122 PO-2352 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «quando il capitano alza la coppa la squadra esulta».
   Premiazione forzata della Coppa Nazionale dopo il fischio d'inizio (come coppa-strip-1582), corpi accesi, 384x758. Prima il capitano teneva la coppa
   sopra la testa ~6 s mentre i compagni dietro stavano composti (composto577) e si muovevano solo al sollevamento dell'eroe. Misura in pagina, ogni 250 ms:
   nei campioni col capitano in «lift», quanti compagni (non eroe, non capitano) hanno cielo577 o applauso577.
   Verde: almeno 8 campioni col capitano che alza e mediana dei compagni che esultano >= 5. Rosso (__CPM_NO_G2122): mediana 0. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const SONDA = "window.__CG=[];let lt=0;const g=()=>{requestAnimationFrame(g);try{const n=performance.now();if(n-lt<250)return;lt=n;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const row=[];AV.forEach(a=>{if(!a||!a.proc)return;const r=a.visualRoot||a.root;if(r&&r.visible===false)return;row.push([a.proc._isHero?1:0,a._gName||'',a.proc._cel577||'']);});if(window.__CG.length<600)window.__CG.push(row);}catch(e){}};requestAnimationFrame(g);";
const srv = await startServer(); const b = await launchBrowser();
async function braccio(flag) {
  const prepara = p => p.addInitScript(([f, s]) => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; if (f) window[f] = 1; (0, eval)(s); }, [flag, SONDA]);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Coppa2122' }, { viewport: { width: 384, height: 758 }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
  await page.evaluate(() => { window.__CG = []; window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' }); });
  /* fino a quando l'eroe alza la coppa (o 90 s) */
  const t0 = Date.now(); while (Date.now() - t0 < 90000) { const ok = await page.evaluate(() => (window.__CG || []).some(r => r.some(x => x[0] && x[1] === 'lift'))).catch(() => false); if (ok) break; await sleep(1000); }
  const R = await page.evaluate(() => window.__CG || []).catch(() => []); await page.close().catch(() => {});
  const cap = R.filter(r => r.some(x => !x[0] && x[1] === 'lift'));
  const n = cap.map(r => r.filter(x => !x[0] && x[1] !== 'lift' && /^(cielo577|applauso577)$/.test(x[2])).length).sort((a, c) => a - c);
  const res = { campioni: R.length, capitano: cap.length, mediana: n.length ? n[Math.floor(n.length / 2)] : 0, massimo: n.length ? n[n.length - 1] : 0 };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); return res;
}
const V = await braccio(''), Rr = await braccio('__CPM_NO_G2122');
await b.close(); srv.close();
const okV = V.capitano >= 8 && V.mediana >= 5, okR = Rr.capitano >= 8 && Rr.mediana === 0;
console.log(okV && okR ? 'COPPA-CAPITANO-2122 VERDE' : `COPPA-CAPITANO-2122 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
