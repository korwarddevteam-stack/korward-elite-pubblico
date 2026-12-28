#!/usr/bin/env node
/* [giro 2001 PO-2228] GUARDIANO: ALL'ARRIVO DEL TUFFO LA CLIP DEL PORTIERE NON SALTA.
   Prima del giro 2001, quando l'arco del pallone finiva prima che la distesa arrivasse in fondo, la clip saltava da 0,49 a 1,15 s in un fotogramma
   (partita vera, seme 306, 4o highlight: cosce 102-133 gradi, bacino 75).
   [giro 3568] Quella partita oggi prende un'altra strada e il caso non capita piu' in nessuno dei due bracci (0,147 e 0,147), dopo dieci minuti di prova.
   Ora si provoca: scena gi55, tiro parato, corpi accesi, e il gancio solo banco __CPM_ARR2001 (uguale nei due bracci) fa finire l'arco a meta' della
   distesa. Un testimone legge a ogni fotogramma il tempo della clip del tuffo (tempo di scena <= 0,06 s fra due fotogrammi).
   Verde: un tuffo, almeno 20 fotogrammi, passo massimo <= 0,25 s di clip. Rosso (__CPM_NO_G2001): passo >= 0,4. Una scena non giudicata si rifa' una volta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const TESTIMONE = `(function(){window.__T2001={n:0,max:0,dv:0};let tp=null,cp=null;const f=()=>{try{const AV=window.__CPM_AV1029&&window.__CPM_AV1029();const t=window.__CPM_SCENET||0;const dt=tp==null?0:t-tp;tp=t;
  const a=AV&&AV.find(x=>x&&x._isGk&&x._gName==='dive'&&x._gAct);const c=a?a._gAct.time:null;
  if(c!=null){if(cp==null)window.__T2001.dv++;if(cp!=null&&dt>0&&dt<=0.06){window.__T2001.n++;window.__T2001.max=Math.max(window.__T2001.max,c-cp);}}cp=c;}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);})();`;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function gioca(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_ARR2001 = 1; if (r) window.__CPM_NO_G2001 = 1; }, rosso);
  await page.addInitScript({ content: TESTIMONE });
  try {
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
    const sc = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
    const scena = async (s, max) => { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < max && (await sc()) - s0 < s) await sleep(100); };
    await page.evaluate(() => window.__CPM_FORCE_SIT(55, true)); await scena(1.2, 60000);
    await page.evaluate(() => { window.__T2001.n = 0; window.__T2001.max = 0; window.__T2001.dv = 0; window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); });
    await scena(4, 180000);
    return { T: await page.evaluate(() => window.__T2001), errori };
  } finally { await page.close(); }
}
const BR = process.env.CPM_BRACCIO ? [process.env.CPM_BRACCIO] : ['verde', 'rosso'];
let ok = true;
const giudicata = r => !!(r && r.T && r.T.dv >= 1 && r.T.n >= 20);
try {
  const E = await Promise.all(BR.map(async br => { let r = await gioca(br === 'rosso').catch(e => ({ T: null, errori: [String(e)] })); if (!giudicata(r)) r = await gioca(br === 'rosso').catch(e => ({ T: null, errori: [String(e)] })); return r; }));
  BR.forEach((br, i) => { const r = E[i], T = r.T, v = giudicata(r) && !r.errori.length && (br === 'rosso' ? T.max >= 0.4 : T.max <= 0.25); ok = ok && v;
    console.log(`braccio ${br}: ${v ? (br === 'rosso' ? 'OK, il salto torna' : 'OK') : (br === 'rosso' ? 'NON SEPARA' : 'ROSSO')} (tuffi ${T ? T.dv : 0}, fotogrammi ${T ? T.n : 0}, passo massimo ${T ? T.max.toFixed(3) : '-'} s di clip per fotogramma${r.errori.length ? ', errori ' + r.errori[0] : ''})`); });
} finally { await b.close(); srv.close(); }
console.log(ok ? '✅ tuffo-salto-2001 VERDE' : '❌ tuffo-salto-2001 ROSSO');
process.exit(ok ? 0 : 1);
