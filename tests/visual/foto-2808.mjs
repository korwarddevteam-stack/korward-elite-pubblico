#!/usr/bin/env node
/* [giri 2808-2811] SONDA (non guardiano): foto delle scene con la scelta (contestazione, lite). Una pagina sola, molti istanti.
   Uso: node foto-2808.mjs contesta a@1,a@4,0@2,1@3   (a = prima della scelta · 0/1/2 = secondi dopo quella scelta)
   CPM_VP=412x915 · CPM_DSF=2 · CPM_VAR=1 · CPM_CORPI=1 = per ogni istante anche ogni persona da davanti e dai due lati · CPM_CAM=[[x,y,z,mx,my,mz]] */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/foto-2808/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const [tipo, L] = [process.argv[2], process.argv[3].split(',')], [vw, vh] = (process.env.CPM_VP || '384x758').split('x').map(Number), VR = +(process.env.CPM_VAR || 0), CAM = JSON.parse(process.env.CPM_CAM || '[]');
const CLUB = JSON.parse(process.env.CPM_CLUB || '{"id":"prova1029","n":"Atletico Valdora","a":"ATV","c":"#8a1c2b","c2":"#f2d14b","p":70,"lg":"ita"}'), pre = process.env.CPM_NOME || tipo + VR;
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: +(process.env.CPM_DSF || 1) })).newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; window.__CPM_S2576_B = 1; window.__CPM_S2576_T = 0; });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
await page.evaluate(p => { window.__RG = p.val.regia = { s: null, t1: null }; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); window.__R = ReactDOM.createRoot(el); window.__R.render(React.createElement(eval('StaffStage2576'), p)); },
  { tipo, liv: 1, variante: VR, club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val: { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55, insegna: CLUB.n, ...JSON.parse(process.env.CPM_VAL || '{}') } });
await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_S2576; return s && (s.pronta || s.err) && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).catch(() => console.log('velo non aperto')); await sleep(1200);
const scatta = async f => { await page.evaluate(() => { const k = document.querySelector('canvas'); if (k) k.style.filter = 'none'; }); await page.screenshot({ path: f, type: 'jpeg', quality: 88 }); return f; }, F = [];
for (const q of L) { const [s, t] = q.split('@'); await page.evaluate(([s, t]) => { window.__CPM_S2576_C = null; const R = window.__RG; if (s === 'a') { R.s = null; R.t1 = null; window.__CPM_S2576_T = t; } else { R.s = +s; R.t1 = 4; window.__CPM_S2576_T = 4 + t; } }, [s, +t]); await sleep(1100);
  F.push(await scatta(`${OUT}${pre}-${s}-${t}.jpg`));
  for (let i = 0; i < CAM.length; i++) { await page.evaluate(c => { window.__CPM_S2576_C = c; }, CAM[i]); await sleep(500); F.push(await scatta(`${OUT}${pre}-${s}-${t}-c${i}.jpg`)); }
  if (process.env.CPM_CORPI) { const N = await page.evaluate(() => (window.__CPM_S2576.braccia || []).map(g => ({ ry: g.ry, s: g.s, eroe: g.eroe }))), G = [];
    for (let i = 0; i < N.length; i++) { const V = N[i], m = V.s[0][0].map((v, k) => (v + V.s[1][0][k]) / 2); if (m[2] > 10) continue; for (const a of [0, 1.25, -1.25]) { const c = [m[0] + Math.sin(V.ry + a) * 1.9, m[1] + 0.1, m[2] + Math.cos(V.ry + a) * 1.9, m[0], m[1] - 0.22, m[2]]; await page.evaluate(c => { window.__CPM_S2576_C = c; }, c); await sleep(350); G.push(await scatta(`${OUT}_${pre}_${i}${a}.jpg`)); } }
    execFileSync('montage', [...G, '-tile', '9x', '-resize', '260x', '-gravity', 'center', '-crop', '200x300+0+0', '-geometry', '+2+2', `${OUT}${pre}-${s}-${t}-corpi.jpg`]); G.forEach(f => fs.unlinkSync(f)); } }
execFileSync('montage', [...F, '-tile', `${Math.min(6, F.length)}x`, '-geometry', '330x+3+3', `${OUT}${pre}.jpg`]);
console.log(JSON.stringify(await page.evaluate(() => { const { braccia, ...s } = window.__CPM_S2576; return s; })), pe.join(' | ')); await page.evaluate(() => window.__R.unmount()); await sleep(400); console.log('chiusa', JSON.stringify(await page.evaluate(() => [window.__CPM_S2576.mem, window.__CPM_S2576.perso]))); await b.close(); srv.close();
