#!/usr/bin/env node
/* [giro 1029 · PO-1219, coordinatore 17/12 «ogni pezzo con misura della memoria»] GUARDIANO: NELLA PARATA I CAPELLI SALGONO A 1024.
   La parata si monta da sola sul banco (?cpmtest=1, corpi accesi, 412x915). Dopo 8 s: (A) ci sono materiali dei capelli nella scena;
   (B) tutti hanno la trama al massimo a 1024; (C) nessuna delle trame dei capelli a 2048 (cache _cgCapTex142) e' salita sulla scheda
   della parata (renderer.properties.__webglInit); (D) nessun errore di pagina. Rosso CPM_ROSSO=1 (__CPM_NO_G1029C): B e C devono cadere. */

import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1029C = true; });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
const comp = 'ParataBus3D', props = { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 };
const mont = await page.evaluate(([comp, props]) => {
    try {
      const C = window[comp] || (typeof eval(comp) === 'function' ? eval(comp) : null); if (!C) return 'manca ' + comp;
      const W = window.__R1029 = { r: [], n: 0, sc: null };
      const Orig = THREE.WebGLRenderer;
      const Nuovo = function (o) { const rr = new Orig(o); W.r.push(rr); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) { W.sc = s; W.ul = rr; } return Or(s, c); }; return rr; };
      Nuovo.prototype = Orig.prototype; try { THREE.WebGLRenderer = Nuovo; } catch (e) { return 'THREE bloccato'; } if (THREE.WebGLRenderer !== Nuovo) return 'THREE non scrivibile';
      document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.id = 'banco1029'; el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden';
      document.body.appendChild(el); const r = ReactDOM.createRoot(el); r.render(React.createElement(C, props)); return true;
    } catch (e) { return String(e && e.message || e); }
  }, [comp, props]);
let E = null;
if (mont === true) {
  await page.waitForFunction(() => window.__R1029 && window.__R1029.n > 3, null, { timeout: 90000 }).catch(() => {}); await sleep(8000);
  E = await page.evaluate(() => { const W = window.__R1029, rr = W.ul || W.r[0]; if (!rr || !W.sc) return null; const mats = new Map();
    W.sc.traverse(o => { if (o.isMesh && o.material && !Array.isArray(o.material) && /^KorwardNativeHair_/.test(o.material.name || '')) mats.set(o.material.uuid, o.material); });
    const lati = [...mats.values()].map(m => m.map && m.map.image ? m.map.image.width : 0); const su = [];
    try { _cgCapTex142.forEach((t, k) => { if (t.image && t.image.width > 1024 && rr.properties.get(t).__webglInit) su.push(k); }); } catch (e) { su.push('errore ' + e); }
    return { materiali: mats.size, lati, salite2048: su, texture: rr.info.memory.textures }; });
}
const g = []; if (mont !== true) g.push('montaggio: ' + mont); else if (!E) g.push('scena non misurata'); else {
  if (!E.materiali) g.push('A: nessun materiale dei capelli');
  if (E.lati.some(l => l > 1024)) g.push('B: capelli oltre 1024 ' + JSON.stringify(E.lati));
  if (E.salite2048.length) g.push('C: trame a 2048 sulla scheda ' + JSON.stringify(E.salite2048)); }
if (pe.length) g.push('D: errori di pagina ' + pe[0]);
console.log('parata', JSON.stringify(E), g.length ? g.join(' · ') : 'nessun guasto');
await ctx.close(); await b.close(); srv.close();
if (ROSSO) { const ok = g.some(x => /^B:/.test(x)) && g.some(x => /^C:/.test(x)) && !g.some(x => /^[AD]:|montaggio|non misurata/.test(x));
  console.log(`BRACCIO ROSSO (__CPM_NO_G1029C): ${ok ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(ok ? 0 : 1); }
console.log(`BRACCIO VERDE: ${g.length ? 'ROSSO' : 'VERDE'}`); process.exit(g.length ? 1 : 0);
