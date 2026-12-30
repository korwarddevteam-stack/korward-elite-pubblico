#!/usr/bin/env node
/* [giri 3927+ · «cura nei dettagli tutte tutte le scene!», Antonio 30/12] SONDA (non guardiano): foto di ogni scena 3D fuori dalla partita, a velo ALZATO.
   Uso: node foto-dettagli.mjs scena[,scena]   scene = quelle di censimento-scene-1029.mjs + staff:<tipo>[:liv[:variante]] (StaffStage2576).
   CPM_T=1,5 secondi dopo il velo · CPM_VP=412x915 · CPM_DSF=1.5 · CPM_OUT cartella · CPM_FLAGS='{"__CPM_NO_G3927":1}' · CPM_TRE=1 anche 360x800 e 1280x720 (stessa pagina).
   Per ogni scena stampa: ms al velo alzato, chiamate, triangoli, fotogrammi/s del banco, memoria JS. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pezzo = src.slice(src.indexOf('const CLUB ='), src.indexOf('/* [giro 2508 · PO-2735]'));
const { SCENE, CLUB } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE,CLUB};').toString('base64'));
const OUT = process.env.CPM_OUT || new URL('./out/foto-dettagli/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const VAL = { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55, num: 9, insegna: 'Accademia Ferrante', inv: { amt: 200000, gain: +(process.env.CPM_GAIN || 58400) } };
const vp = s => { const [w, h] = s.split('x').map(Number); return { width: w, height: h }; }, VP = process.env.CPM_VP || '412x915', T = (process.env.CPM_T || '1,5').split(',').map(Number);
const srv = await startServer(), b = await launchBrowser();
for (const nome of process.argv[2].split(',')) {
  const [k, tipo, liv, vr] = nome.split(':'), [comp, props] = k === 'staff' ? ['StaffStage2576', { tipo, liv: +(liv || 1), variante: +(vr || 0), club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val: VAL }] : (SCENE[k] || []), f = nome.replace(/:/g, '-');
  if (!comp) { console.log(nome, 'manca'); continue; }
  const ctx = await b.newContext({ viewport: vp(VP), deviceScaleFactor: +(process.env.CPM_DSF || 1.5) }), page = await ctx.newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
  await page.addInitScript(x => Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_TIENI1095: 1, __CPM_TETTO1050: 90000, __CPM_SCENE2569: 1 }, x), JSON.parse(process.env.CPM_FLAGS || '{}'));
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 60000 });
  await page.evaluate(([comp, props]) => { const W = window.__D = { n: 0, t0: performance.now() }, O = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new O(o), f = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && !s.userData.sagome1895) { W.n++; W.s = s; W.r = r; W.c = c; } return f(s, c); }; return r; }; THREE.WebGLRenderer.prototype = O.prototype;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); W.R = ReactDOM.createRoot(el); W.R.render(React.createElement(window[comp] || eval(comp), props)); }, [comp, props]);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return window.__D.n > 3 && (v ? v.velate > 0 && v.rivelate >= v.velate : window.__D.n > 60); }, null, { timeout: 50000 }).catch(() => pe.push('velo non aperto'));
  const t0 = Date.now(), ms = await page.evaluate(() => Math.round(performance.now() - window.__D.t0)); let costo = null;
  for (const t of T) { const a = t * 1000 - (Date.now() - t0); if (a > 0) await sleep(a); await page.screenshot({ path: `${OUT}/${f}-${t}.jpg`, type: 'jpeg', quality: 86 });
    if (!costo) costo = await page.evaluate(async () => { const W = window.__D; if (!W.r) return null; const n = W.n, i = W.r.info; await new Promise(r => setTimeout(r, 1200)); let ogg = 0; W.s.traverse(() => ogg++); return { fps: +((W.n - n) / 1.2).toFixed(1), ogg, ch: i.render.calls, tri: i.render.triangles, geo: i.memory.geometries, tex: i.memory.textures, heapMB: Math.round(performance.memory.usedJSHeapSize / 1048576) }; }); }
  /* CPM_SCATTI='[{"t":2,"c":[x,y,z,mx,my,mz]}]': scena ferma a t secondi vista da c (solo StaffStage2576) */
  for (const [i, q] of JSON.parse(process.env.CPM_SCATTI || '[]').entries()) { await page.evaluate(q => { window.__CPM_S2576_T = q.t; window.__CPM_S2576_C = q.c || null; }, q); await sleep(1500); await page.screenshot({ path: `${OUT}/${f}-s${i}.jpg`, type: 'jpeg', quality: 90 }); }
  const er = await page.evaluate(() => { const s = window.__CPM_S2576; return s ? Object.keys(s).filter(k => /^err/.test(k) && s[k]).map(k => k + ': ' + s[k]).join(' | ') : ''; }); if (er) pe.push(er);
  if (process.env.CPM_TRE) for (const v of ['360x800', '1280x720']) { await page.setViewportSize(vp(v)); await sleep(900); await page.screenshot({ path: `${OUT}/${f}-${v}.jpg`, type: 'jpeg', quality: 84 }); }
  console.log(nome, ms + 'ms', JSON.stringify(costo), pe.join(' | ')); await ctx.close();
}
await b.close(); srv.close();
