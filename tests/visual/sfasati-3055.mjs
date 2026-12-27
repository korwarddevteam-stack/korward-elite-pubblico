/* [giro 3055 PO-3282] I GIOCATORI LONTANI SI AGGIORNANO A TURNO, NON TUTTI INSIEME. Dopo il gol la ripresa e' larga e molti corpi hanno la posa ogni due, tre o quattro fotogrammi:
   il contatore partiva uguale per tutti, quindi 23 corpi in un fotogramma e 4 nel successivo. Banco gi50 riuscito, corpi accesi, la stessa pagina nei due bracci.
   Misura: corpi aggiornati per fotogramma (scheduler di __CPM_ANIM_AUDIT) nei 7 s dopo la scelta. Verde: 97esimo percentile <= 18 (misurato 14-16). Rosso (__CPM_NO_G3055): >= 21 (misurato 23).
   Meno di 30 fotogrammi: «non giudicato» = rosso. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
const { page } = await apriPartita780(b, srv.address().port, { name: 'Festa' }, { pagina: { viewport: { width: 128, height: 252 } }, prepara: p => p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; window.__CPM_NO_TESTE496 = 1; }) });
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {}); await sleep(2000);
await page.evaluate(() => { window.__F3055 = []; let u = -1; const R = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => R(ts => { cb(ts); const s = window.__CPM_ANIM_AUDIT && window.__CPM_ANIM_AUDIT().scheduler; if (s && s.frames !== u) { u = s.frames; window.__F3055.push(s.lastFrameUpdates); } }); });
const giro = async rosso => {
  await page.evaluate(r => { window.__CPM_NO_G3055 = r; window.__CPM_FORCE_SIT(50, true); }, rosso);
  await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {}); await sleep(500);
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__F3055 = []; window.__CPM_RESOLVE(0); }); await sleep(7000);
  const a = (await page.evaluate(() => window.__F3055.slice())).sort((x, y) => x - y); return { n: a.length, p97: a[Math.floor(a.length * 0.97)], min: a[0] };
};
const V = await giro(0), R = await giro(1); await b.close(); srv.close();
const okV = V.n >= 30 && V.p97 <= 18, okR = R.n >= 30 && R.p97 >= 21;
console.log(`${okV ? '✓' : '✗'} verde ${JSON.stringify(V)}\n${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}\n${okV && okR ? '✅ sfasati-3055 verde' : '❌ sfasati-3055 ROSSO'}`);
process.exit(okV && okR ? 0 : 1);
