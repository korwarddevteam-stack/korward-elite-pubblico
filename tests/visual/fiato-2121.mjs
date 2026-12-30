#!/usr/bin/env node
/* [giro 2121 PO-2349 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «finita l'esultanza si riprende fiato».
   Banco gi64 az.0 riuscito (gol di testa, esultanza normale): finita l'esultanza (giro 2085: l'eroe resta dove ha festeggiato, davanti alla camera)
   l'eroe stava fermo come una statua, braccia lungo i fianchi, fino a Continua (~3 s di scena in primo piano). Ora riprende fiato: mani sui fianchi
   (fiato577) e il petto che respira a ciclo. Corpi accesi, teatro e costruzione accesi, pagina nuova per braccio. Misura sul corpo disegnato, in tempo
   di scena, dopo l'ultimo fotogramma dell'esultanza: quota del gesto fiato577 e ampiezza del respiro (spine_03 rispetto al bacino, avanti-indietro).
   Anche dopo il disappunto del rigore sbagliato (gi5 az.0 fallito): mani sui fianchi e testa bassa.
   Verde (in entrambe): dopo l'esultanza o il disappunto almeno 1,5 s giudicati, fiato577 >= 60% dei fotogrammi e respiro >= 1 cm. Rosso (__CPM_NO_G2121B): fiato577 < 10%. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const SONDA = "(function(){window.__FI21=[];let sp=null,pel=null,av=null;const f=()=>{requestAnimationFrame(f);try{if(!window.THREE)return;const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;if(!av||!AV.includes(av)){av=AV.find(a=>a&&a.proc&&a.proc._isHero);sp=null;pel=null;}if(!av)return;const r=av.visualRoot||av.root;if(!sp)r.traverseVisible(x=>{if(!sp&&x.isSkinnedMesh&&x.skeleton){sp=x.skeleton.bones.find(b=>b.name==='spine_03')||null;pel=x.skeleton.bones.find(b=>/pelvis$|Hips$/i.test(b.name))||null;}});if(!sp||!pel)return;const a=new THREE.Vector3(),b=new THREE.Vector3();sp.getWorldPosition(a);pel.getWorldPosition(b);const y=av.root.rotation.y;const fw=(a.x-b.x)*Math.sin(y)+(a.z-b.z)*Math.cos(y);if(window.__FI21.length<3000)window.__FI21.push([+window.__CPM_SCENET||0,av._gName||'',fw]);}catch(e){}};requestAnimationFrame(f);})();";
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag, gi, esito) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
  await page.addInitScript({ content: SONDA });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate((g) => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate((e) => { window.__CPM_FORCE_OUTCOME = e; window.__FI21 = []; }, esito).catch(() => {});
  await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {});
  { const c0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 180000 && (await scena()) - c0 < 9) await sleep(200); }
  const R = await page.evaluate(() => window.__FI21 || []).catch(() => []); await page.close().catch(() => {});
  let iL = -1, f0 = false; for (let i = 0; i < R.length; i++) { if (R[i][1] === 'fiato577') f0 = true; if (f0 && /^(applauso|grinta|cielo)577$/.test(R[i][1])) break; if (R[i][1] === 'lift' || R[i][1] === 'miss' || /577$/.test(R[i][1]) && R[i][1] !== 'fiato577' && R[i][1] !== 'sconforto577') iL = i; }
  /* [giro 2678] dopo il fiato la festa continua verso il pubblico (festa-2678): qui si giudica il solo fiato, nel primo secondo e mezzo dopo l'esultanza */
  const D0 = iL >= 0 ? R.slice(iL + 1) : [], D1 = D0.filter(x => x[0] - D0[0][0] <= 1.6);
  /* [giro 3942] oggi il gol di gi64 si festeggia senza un gesto col nome (pugni e braccia al cielo della festa, visto nelle foto): senza segnaposto si giudica il secondo e mezzo prima che riparta la festa verso il pubblico */
  const iF = R.findIndex(x => /^(applauso|grinta|cielo)577$/.test(x[1])), iH = R.map(x => x[1]).lastIndexOf('header'), D = iL >= 0 ? D1 : iF > 0 ? R.slice(0, iF).filter(x => R[iF][0] - x[0] <= 1.5) : iH > 0 ? R.filter(x => x[0] - R[iH][0] >= 3.5 && x[0] - R[iH][0] <= 5) : [];/* braccio rosso: nessuna ripresa col nome, stesso tratto contato dalla fine del colpo di testa */
  const fi = D.filter(x => x[1] === 'fiato577' || x[1] === 'sconforto577'/* giro 2981: dopo un errore il gesto ha il suo nome */), fw = fi.slice(Math.floor(fi.length / 3)).map(x => x[2]);
  const r = { campioni: R.length, esultanza: iL >= 0 || iF > 0 || iH > 0, dopo_s: D.length ? +(D[D.length - 1][0] - D[0][0]).toFixed(2) : 0, fiato: D.length ? +(fi.length / D.length).toFixed(2) : 0, respiro_cm: fw.length ? +((Math.max(...fw) - Math.min(...fw)) * 100).toFixed(1) : 0 };
  console.log(`  gi${gi} ${esito} ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = await braccio('', 64, 'success'), Rr = await braccio('__CPM_NO_G2121B', 64, 'success'), V2 = await braccio('', 5, 'fail'), R2 = await braccio('__CPM_NO_G2121B', 5, 'fail');
await b.close(); srv.close();
const ver = x => x.esultanza && x.dopo_s >= 1.4 && x.fiato >= 0.6 && x.respiro_cm >= 1, ros = x => x.esultanza && x.dopo_s >= 1.4 && x.fiato < 0.1;
const okV = ver(V) && ver(V2), okR = ros(Rr) && ros(R2);
console.log(okV && okR ? 'FIATO-2121 VERDE' : `FIATO-2121 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
