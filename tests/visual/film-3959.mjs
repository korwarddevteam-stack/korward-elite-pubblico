#!/usr/bin/env node
/* [giro 3959] SONDA (non guardiano): lo spogliatoio prima della partita, fotogramma per fotogramma a passo fisso.
   node film-3959.mjs <mister|cerchio|capitano> <cartella> [da s] [a s] [ogni n fotogrammi] [no]   · «no» = com'era (rosso) · 20 fotogrammi al secondo di scena
   CPM_CLUB=ricco|povero  CPM_TIPO=derby|finale|nazionale|debutto  CPM_DPR=1.75 */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const [, , SC, DIR, DA = '0', A = '30', OGNI = '1', NO] = process.argv; fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: process.env.CPM_CLUB === 'ricco' ? 92 : process.env.CPM_CLUB === 'povero' ? 30 : 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: +(process.env.CPM_DPR || 1.75) })).newPage(); await installCdnRoutes(page); page.on('pageerror', e => console.log('ERRORE', e.message));
await page.addInitScript(([sc, no]) => { window.__CPM_GLB = true; window.__CPM_SCENA_pre = sc; window.__CPM_PASSO854 = 0.05; if (no) window.__CPM_NO_G3959 = 1; localStorage.setItem('cpm-intro-seen', '1');
  const raf = window.requestAnimationFrame.bind(window); let q = []; window.__TIENI = false; window.requestAnimationFrame = f => window.__TIENI ? (q.push(f), 1e9 + q.length) : raf(t => window.__TIENI ? q.push(f) : f(t)); window.__PASSO = () => { const l = q; q = []; for (const f of l) f(performance.now()); return new Promise(r => raf(() => r())); }; }, [SC, NO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__CPM_APRI854, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(p => { document.getElementById('root').style.display = 'none'; window.__CPM_FERMA854 = 0.05; window.__CPM_APRI854(p); }, { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, mister: { name: 'Mister Valli', style: 'Pressing' }, tipo: process.env.CPM_TIPO || 'derby', cap854: SC === 'capitano' ? 'Paolo Greco' : null });
await page.waitForFunction(() => { const D = window.__CPM_G854_DBG; return D && D.uomini.length && D.uomini.every(u => u.av.userData.testa470 && u.av.userData.testa470.pronta); }, null, { timeout: 240000, polling: 500 }); await sleep(1500);
await page.evaluate(() => { window.__TIENI = true; }); await sleep(400); await page.evaluate(() => { window.__CPM_FERMA854 = null; });
let n = 0, k = 0; for (;;) { const s = await page.evaluate(async () => { await window.__PASSO(); const G = window.__CPM_G854; return [G.tScena, G.fine]; });
  if (s[0] >= +DA && k++ % +OGNI === 0) await page.screenshot({ path: `${DIR}/${String(n++).padStart(4, '0')}_${s[0].toFixed(2)}.jpg`, type: 'jpeg', quality: 88 }); if (s[1] || s[0] >= +A) break; }
console.log(SC, n, 'fotogrammi', JSON.stringify(await page.evaluate(() => { const G = window.__CPM_G854; return { insieme: G.insieme, cammina: G.cammina, piedi: G.piedi, cerchio: G.cerchio, fineS: G.fineS, errore: G.errore, err: G.err3601 || G.err1884 }; })));
await b.close(); srv.close();
