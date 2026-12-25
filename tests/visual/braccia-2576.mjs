#!/usr/bin/env node
/* [giri 2576-2578] SONDA (non guardiano): braccia e mani di ogni persona delle scene dello staff, ingrandite da tre lati, e l'angolo di gomito e polso.
   Uso: node braccia-2576.mjs prep3@3,trainer1velocità@4,inv2su0@3 → out/braccia-2576/<scena>.jpg (una riga per persona: davanti, da un lato, dall'altro, mano sinistra, mano destra). */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/braccia-2576/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const val = { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55 }, srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
const sub = (a, c) => a.map((v, i) => v - c[i]), n = a => Math.hypot(...a), ang = (a, c) => Math.acos(Math.max(-1, Math.min(1, a.reduce((s, v, i) => s + v * c[i], 0) / n(a) / n(c)))) * 57.3;
const lista = process.argv[2].split(','); await Promise.all([0, 1, 2].map(async k => { for (let j = k; j < lista.length; j += 3) {
  const [nome, t] = lista[j].split('@'), m = /^([a-z]+)(\d)(.*)$/.exec(nome), page = await (await b.newContext({ viewport: { width: 360, height: 360 } })).newPage(); await installCdnRoutes(page); await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; window.__CPM_S2576_B = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const su = /^su/.test(m[3]), P = { tipo: m[1] === 'tatt' ? 'mental' : m[1], liv: +m[2], fuoco: m[3] || null, club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' }, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, variante: +(/\d$/.exec(m[3]) || [0])[0], val: { ...val, tattica: m[1] === 'tatt', inv: { amt: 1e5, gain: su ? 3e4 : -3e4 } } };
  await page.evaluate(([p, t]) => { window.__CPM_S2576_T = t; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(StaffStage2576, p)); }, [P, +t]);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_S2576; return s && s.braccia && s.braccia.length && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).catch(() => console.log(nome, 'velo non aperto')); await sleep(1500);
  const N = await page.evaluate(() => window.__CPM_S2576.braccia.length), F = [];
  for (let i = 0; i < N; i++) { const V = await page.evaluate(i => window.__CPM_S2576.braccia[i], i), mid = V.s[0][0].map((v, q) => (v + V.s[1][0][q]) / 2);
    V.s.forEach((s, l) => { const u = sub(s[1], s[0]), f = sub(s[2], s[1]), h = sub(s[3], s[2]); console.log(`${nome} persona ${i}${V.eroe ? ' (eroe)' : ''} ${l ? 'destra ' : 'sinistra'} gomito ${ang(u, f).toFixed(0)}° polso ${ang(f, h).toFixed(0)}°`); });
    const C = [0, 1.3, -1.3].map(a => [mid[0] + Math.sin(V.ry + a) * 1.75, mid[1] + 0.15, mid[2] + Math.cos(V.ry + a) * 1.75, mid[0], mid[1] - 0.2, mid[2]]);
    for (const s of V.s) for (const a of [0.5, -1]) { const h = s[3], y = V.ry + (s === V.s[0] ? a : -a); C.push([h[0] + Math.sin(y) * 0.5, h[1] + 0.2, h[2] + Math.cos(y) * 0.5, h[0], h[1], h[2]]); }
    for (let c = 0; c < C.length; c++) { await page.evaluate(c => { window.__CPM_S2576_C = c; const k = document.querySelector('canvas'); if (k) k.style.filter = 'none'; }, C[c]); await sleep(500); const f = `${OUT}${nome}-${i}-${c}.jpg`; await page.screenshot({ path: f, type: 'jpeg', quality: 88 }); F.push(f); } }
  execFileSync('montage', [...F, '-tile', '7x', '-geometry', '280x280+2+2', `${OUT}${nome}.jpg`]); F.forEach(f => fs.unlinkSync(f)); await page.close(); } }));
await b.close(); srv.close();
