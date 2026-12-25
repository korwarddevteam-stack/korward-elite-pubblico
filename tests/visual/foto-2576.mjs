#!/usr/bin/env node
/* [giri 2576-2582] SONDA (non guardiano): foto delle scene dello staff e degli investimenti, una pagina per scena.
   Uso: node foto-2576.mjs prep1,prep3 [secondi 2,5]. CPM_VP=384x758 · CPM_DSF=2 · CPM_CAMERE='[[x,y,z,mx,my,mz],…]' = inquadrature da vicino. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/foto-2576/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const val = { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55 }, B = { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val };
const extra = process.env.CPM_PROPS ? JSON.parse(process.env.CPM_PROPS) : {};
const [vw, vh] = (process.env.CPM_VP || '384x758').split('x').map(Number), sec = (process.argv[3] || '3').split(',').map(Number), CAM = process.env.CPM_CAMERE ? JSON.parse(process.env.CPM_CAMERE) : [];
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
await Promise.all(process.argv[2].split(',').map(async nome => {
  const m = /^([a-z]+)(\d?)(.*)$/.exec(nome), page = await (await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: +(process.env.CPM_DSF || 1) })).newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([p, t, G]) => { window.__CPM_S2576_T = t; window.__CPM_S2576_G = G; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); window.__R = ReactDOM.createRoot(el); window.__R.render(p.velo ? React.createElement(eval('StaffScena2576'), { sc: p, player: { perkTrainer: true, perkTrainerFocus: p.fuoco, name: p.nome, avatarId: p.avatarId, jerseyNum: p.heroNum, club: p.club, form: 68, fatigue: 22, stats: { 'velocità': 74, fisico: 71, tiro: 77, dribbling: 72, tecnica: 73, passaggio: 70, 'mentalità': 69, posizionamento: 66 } }, onFine: () => {} }) : React.createElement(eval('StaffStage2576'), p)); }, [{ ...B, tipo: m[1], liv: +m[2] || 1, fuoco: m[3] || null, ...(m[1]==='inv' ? { variante: +/\d$/.exec(m[3])?.[0] || 0, val: { ...val, inv: /^su/.test(m[3]) ? { amt: 200000, gain: 58400 } : { amt: 200000, gain: -38600 } } } : {}), ...(m[1] === 'tatt' ? { tipo: 'mental', val: { ...val, tattica: true } } : {}), ...extra }, sec[0], !!process.env.CPM_GREZZO]);
  await page.waitForFunction(() => window.__CPM_S2576 && (window.__CPM_S2576.pronta || window.__CPM_S2576.err), null, { timeout: 120000 }).catch(() => {}); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).catch(() => {}); await sleep(1500);
  const foto = async (suf) => { await page.evaluate(() => { const c = document.querySelector('canvas'); if (c) c.style.filter = 'none'; }); await page.screenshot({ path: decodeURIComponent(new URL(`${nome}${suf}.jpg`, OUT).pathname), type: 'jpeg', quality: 88 }); };
  for (const s of sec) { await page.evaluate(s => { window.__CPM_S2576_T = s; }, s); await sleep(1500); await foto('-t' + s); }
  for (let i = 0; i < CAM.length; i++) { await page.evaluate(c => { window.__CPM_S2576_C = c; }, CAM[i]); await sleep(1200); await foto('-c' + i); }
  const st = await page.evaluate(() => { const s = { ...window.__CPM_S2576 }; delete s.bocca; return s; }); console.log(nome, JSON.stringify(st), pe.join(' | '));
  await page.evaluate(() => window.__R.unmount()); await page.close();
}));
await b.close(); srv.close();
