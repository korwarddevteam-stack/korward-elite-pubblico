// [giro 1415 PO-1642] guardiano: le misure «a terra» delle clip (_alza366, giri 366/381) danno le STESSE tracce riparate, bit per bit,
// valutando solo i pezzi di vertici che possono stare sotto il minimo (_pezzi1415), e costano meno. Prima partita a telefono vuoto,
// CPU x2, percorso vero (__CPM_COMEVERO703), due pagine nuove per braccio alternate. Verde: impronte uguali al rosso 1415, rapporto
// dei ms di misura (__CPM_T1072) <= 0,8 e pezzi saltati. Rosso: CPM_ROSSO1415=1 spegne la potatura in ENTRAMBI i bracci (rapporto ~1).
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO1415;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function giro(spento) {
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((sp) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_W720 = { n: 0, log: [] }; window.__CPM_T1252 = {}; if (sp) window.__CPM_NO_G1415 = 1; }, spento);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 2 });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_T1252 && window.__CPM_T1252.vesti, null, { timeout: 90000, polling: 250 }).catch(() => {});
  await sleep(3000);
  const r = await page.evaluate(() => ({ ms: window.__CPM_T1072 && window.__CPM_T1072.ms, n: window.__CPM_T1072 && window.__CPM_T1072.n, calc: (window.__CPM_C703 && window.__CPM_C703.calc) || {}, t: window.__CPM_T1415 ? { ...window.__CPM_T1415 } : null }));
  await ctx.close(); return r;
}
const V = [], R = [];
for (let i = 0; i < 2; i++) { V.push(await giro(ROSSO)); R.push(await giro(true)); }
await b.close(); srv.close();
const imp = x => JSON.stringify(Object.keys(x.calc).sort().map(k => [k, x.calc[k]]));
const uguali = V.concat(R).every(x => imp(x) === imp(R[0])) && Object.keys(R[0].calc).length >= 3;
const sv = V.reduce((a, x) => a + (x.ms || 0), 0), sr = R.reduce((a, x) => a + (x.ms || 0), 0), rap = sr > 0 ? sv / sr : 9;
const saltati = V.every(x => x.t && x.t.pezzi > 0 && x.t.visti < x.t.pezzi);
console.log('verde ms', V.map(x => Math.round(x.ms)), 'rosso ms', R.map(x => Math.round(x.ms)), 'misure', V.map(x => x.n), 'pezzi', V.map(x => x.t && [x.t.visti, x.t.pezzi]));
console.log('tracce riparate', Object.keys(R[0].calc).length, uguali ? 'UGUALI bit per bit' : 'DIVERSE');
const ok = uguali && rap <= 0.8 && saltati;
console.log((ok ? '✅ VERDE' : '❌ ROSSO') + ' suola-1415' + (ROSSO ? ' [braccio rosso]' : '') + ': rapporto ' + rap.toFixed(2) + ' (<= 0,8), impronte ' + (uguali ? 'uguali' : 'diverse') + ', pezzi saltati ' + saltati);
process.exit(ok ? 0 : 1);
