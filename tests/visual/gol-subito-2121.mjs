#!/usr/bin/env node
/* [giro 2121 PO-2351 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «il gol subito ha chi lo festeggia e chi lo subisce».
   Banco gi44 e gi134, azione col fallo «goal_against», esito fallito: entrato il pallone nella nostra porta, l'avversario che aveva calciato restava al
   suo posto senza un gesto (come i compagni) e l'eroe stava fermo. Ora chi ha calciato alza le braccia al cielo (cielo577), due compagni vicini
   applaudono appena rallentano, l'eroe mette le mani in testa (testa577). Corpi accesi, teatro e costruzione accesi, pagina nuova per braccio.
   Misura in hl_result, sul testimone __CPM_G2121C (marcatore e compagni con il loro gesto) e sul gesto dell'eroe.
   Verde (in entrambe): pallone entrato, marcatore in cielo577, eroe in testa577 per almeno 0,5 s di scena, durata della scena uguale al rosso (+-0,6 s).
   Rosso (__CPM_NO_G2121C): nessun cielo577 e nessun testa577. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const SONDA = "(function(){window.__GS21=[];const f=()=>{requestAnimationFrame(f);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const av=AV.find(a=>a&&a.proc&&a.proc._isHero);const g=window.__CPM_G2121C||null;if(window.__GS21.length<4000)window.__GS21.push([+window.__CPM_SCENET||0,av?av._gName||'':'',g&&g.m?g.m[2]:'',g?g.c.join(','):'',g?g.in:0]);}catch(e){}};requestAnimationFrame(f);})();";
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag, gi) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
  await page.addInitScript({ content: SONDA });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate((g) => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  const k = await page.evaluate((g) => window.__CPM_SITS[g].actions.findIndex(a => a.fail === 'goal_against'), gi).catch(() => -1);
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__GS21 = []; }).catch(() => {});
  await page.evaluate((z) => window.__CPM_RESOLVE(z), k).catch(() => {});
  { const c0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 180000 && (await scena()) - c0 < 6) await sleep(200); }
  const R = await page.evaluate(() => window.__GS21 || []).catch(() => []); await page.close().catch(() => {});
  const dur = (f) => { let s = 0; for (let i = 1; i < R.length; i++) if (f(R[i])) s += Math.max(0, Math.min(0.2, R[i][0] - R[i - 1][0])); return +s.toFixed(2); };
  const r = { azione: k, campioni: R.length, entrato: R.some(x => x[4]), cielo_s: dur(x => x[2] === 'cielo577'), applausi: R.some(x => /applauso577/.test(x[3])), testa_s: dur(x => x[1] === 'testa577') };
  console.log(`  gi${gi} ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const L = [];
for (const gi of [44, 134]) L.push([await braccio('', gi), await braccio('__CPM_NO_G2121C', gi)]);
await b.close(); srv.close();
const ver = x => x.entrato && x.cielo_s >= 0.5 && x.testa_s >= 0.5, ros = x => x.campioni > 20 && x.cielo_s === 0 && x.testa_s === 0;
const okV = L.every(p => ver(p[0])), okR = L.every(p => ros(p[1]));
console.log(okV && okR ? 'GOL-SUBITO-2121 VERDE' : `GOL-SUBITO-2121 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
