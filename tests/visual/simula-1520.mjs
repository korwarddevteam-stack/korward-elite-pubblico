// [giro 1520 PO-1747] «Simula» a pezzi. A meta' carriera (stagione 5, processore x4) ogni «Simula» fermava la pagina 270-720 ms: la
// partita del motore girava tutta dentro il tocco. Ora si gioca prima a pezzi da 40 ms (src/14 preparaSimula1520) e la Simula vera la
// trova pronta. Giudica, sulla stessa carriera e la stessa settimana: (1) risultati identici col braccio rosso (__CPM_NO_G1520 = tutto
// nel tocco), partita per partita; (2) la pausa piu' lunga fra due fotogrammi dopo il tocco, mediana sulle Simula, verde <= 0,5 x rosso;
// (3) il verde ha davvero giocato a pezzi (testimone __CPM_W1520). Il verde gira per primo (la seconda pagina e' piu' veloce).
// CPM_PROVA_ROSSO=1: entrambi i bracci col rosso, deve uscire rosso.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const N = 3, CPU = 4, ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(nome, flags) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(f => { for (const k of f) window[k] = 1; }, flags);
  await page.addInitScript(o => { if (!localStorage.getItem('cpm-v3')) for (const [k, v] of Object.entries(o)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    window.__GAP = []; let ul = 0; const f = n => { if (ul && n - ul > 34) window.__GAP.push([ul, n - ul]); ul = n; requestAnimationFrame(f); }; requestAnimationFrame(f); }, SAVE);
  const cdp = await ctx.newCDPSession(page);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  for (let i = 0; i < 40 && !(await page.evaluate(() => !!window.__CPM_CAREER)); i++) { await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /Continua/i.test(b.textContent || '')); if (x) x.click(); }).catch(() => {}); await sleep(1000); }
  await page.waitForFunction(() => window.__CPM_REC1418 !== 1, null, { timeout: 60000 }).catch(() => {}); await sleep(3000);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const C = (f, ...a) => page.evaluate(([f, a]) => { try { return window.__CPM_CAREER[f](...a); } catch (e) { return 'error:' + e.message; } }, [f, a]);
  const lun = () => page.evaluate(() => (window.__CPM_CAREER.snapshot().matchHistory || []).length);
  const sims = [];
  for (let k = 0; k < 40 && sims.length < N; k++) {
    await C('chiudi163'); await C('dismiss'); await sleep(300);
    const md = await C('thisWeekMd'); const lived = await page.evaluate(() => !!window.__CPM_CAREER.snapshot().weekLived);
    if (!(md && typeof md === 'object' && lived)) { const r = await C('step'); await sleep(1200); if (String(r).startsWith('error')) throw new Error(r); continue; }
    const h0 = await lun(); const t0 = await page.evaluate(() => { window.__GAP = []; return performance.now(); });
    const r = await C('step');
    await page.waitForFunction(h => (window.__CPM_CAREER.snapshot().matchHistory || []).length > h, h0, { timeout: 30000 }).catch(() => {});
    await sleep(800);
    const gap = await page.evaluate(t0 => Math.round(Math.max(0, ...window.__GAP.filter(x => x[0] + x[1] >= t0).map(x => x[1]))), t0);
    const h = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const e = p.matchHistory[p.matchHistory.length - 1]; return [p.season, e.week, e.opponent, e.homeScore, e.awayScore, e.goals, e.assists, e.rating].join('|'); });
    sims.push({ r, gap, h });
  }
  const w = await page.evaluate(() => window.__CPM_W1520 || null);
  await ctx.close(); console.log(`[${nome}]`, JSON.stringify(sims), 'testimone', JSON.stringify(w)); return { sims, w };
}
const V = await braccio('verde', ROSSO ? ['__CPM_SI1520', '__CPM_NO_G1520'] : ['__CPM_SI1520']);
const R = await braccio('rosso', ['__CPM_SI1520', '__CPM_NO_G1520']);
await b.close(); srv.close();
const med = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
const mv = med(V.sims.map(x => x.gap)), mr = med(R.sims.map(x => x.gap));
const uguali = V.sims.length === N && R.sims.length === N && V.sims.every((x, i) => x.h === R.sims[i].h);
const ok1 = uguali, ok2 = mv <= 0.5 * mr, ok3 = !!(V.w && V.w.n >= N && V.w.pezzi > 1);
console.log(`risultati identici: ${ok1 ? 'si' : 'NO'} · pausa massima mediana verde ${mv} ms, rosso ${mr} ms (tetto ${Math.round(0.5 * mr)}): ${ok2 ? 'ok' : 'NO'} · a pezzi: ${ok3 ? 'si' : 'NO'}`);
const verde = ok1 && ok2 && ok3;
console.log(ROSSO ? (verde ? 'ROSSO ATTESO MA VERDE ✗' : 'braccio rosso: rosso come atteso ✓') : (verde ? 'VERDE ✓' : 'ROSSO ✗'));
process.exit((ROSSO ? !verde : verde) ? 0 : 1);
