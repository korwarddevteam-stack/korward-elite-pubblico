#!/usr/bin/env node
/* [giro 2121 PO-2348 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «dalla scivolata ci si rialza».
   Dopo la scivolata vinta (banco gi31 az.0 riuscito, clip mx-soccer-tackle-3) l'eroe passava da disteso a in piedi in 0,5 s di scena e intanto
   la sua guida lo trascinava 3 u: sembrava tirato su da un filo. Corpi accesi, teatro e costruzione accesi, pagina nuova per braccio.
   Misura in tempo di scena sul corpo disegnato: quota del bacino sopra la radice e posizione dell'eroe. Il rialzo va dal primo campione dopo il
   minimo (bacino sotto 0,2 m) in cui il bacino sale di 0,04 m, a quando supera 0,85 m. Verde: rialzo >= 0,7 s e spostamento <= 0,5 u.
   Rosso (__CPM_NO_G2121): rialzo < 0,65 s o spostamento >= 1,5 u. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const SONDA = "(function(){window.__RZ21=[];let pel=null,av=null;const f=()=>{requestAnimationFrame(f);try{if(!window.THREE)return;const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;if(!av||!AV.includes(av)){av=AV.find(a=>a&&a.proc&&a.proc._isHero);pel=null;}if(!av)return;const r=av.visualRoot||av.root;if(!pel)r.traverseVisible(x=>{if(!pel&&x.isSkinnedMesh&&x.skeleton)pel=x.skeleton.bones.find(b=>/pelvis$|Hips$/i.test(b.name))||null;});if(!pel)return;const v=new THREE.Vector3(),rt=new THREE.Vector3();pel.getWorldPosition(v);av.root.getWorldPosition(rt);if(window.__RZ21.length<2000)window.__RZ21.push([+window.__CPM_SCENET||0,v.y-rt.y,av.proc.position.x,av.proc.position.z,av._gName||'']);}catch(e){}};requestAnimationFrame(f);})();";
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
  await page.addInitScript({ content: SONDA });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(31, true)).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__RZ21 = []; }).catch(() => {});
  await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {});
  { const c0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 120000 && (await scena()) - c0 < 4.5) await sleep(200); }
  const R = await page.evaluate(() => window.__RZ21 || []).catch(() => []); await page.close().catch(() => {});
  let iMin = -1; for (let i = 0; i < R.length; i++) if (R[i][4] === 'tackle' && (iMin < 0 || R[i][1] < R[iMin][1])) iMin = i;
  let s = -1, e = -1; if (iMin >= 0 && R[iMin][1] < 0.2) { for (let i = iMin; i < R.length; i++) { if (s < 0 && R[i][1] > R[iMin][1] + 0.04) s = i; if (s >= 0 && R[i][1] > 0.85) { e = i; break; } } }
  const r = { campioni: R.length, minimo: iMin >= 0 ? +R[iMin][1].toFixed(2) : null, rialzo: s >= 0 && e > 0 ? +(R[e][0] - R[s][0]).toFixed(2) : null, spostamento: s >= 0 && e > 0 ? +Math.hypot(R[e][2] - R[s][2], R[e][3] - R[s][3]).toFixed(2) : null };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = await braccio(''), Rr = await braccio('__CPM_NO_G2121');
await b.close(); srv.close();
const okV = V.rialzo != null && V.rialzo >= 0.7 && V.spostamento <= 0.5, okR = Rr.rialzo != null && (Rr.rialzo < 0.65 || Rr.spostamento >= 1.5);
console.log(okV && okR ? 'RIALZO-2121 VERDE' : `RIALZO-2121 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
