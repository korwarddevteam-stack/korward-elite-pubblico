#!/usr/bin/env node
/* [giro 1029 · PO-1219 «scene 3D molto credibili e di qualità alta, badando a prestazioni e memoria»] GUARDIANO: UNA MAPPA DEI
   CAPELLI PER COLORE. La scena degli autografi (la piu' affollata di corpi CGTrader fuori dalla partita) si monta da sola sul banco
   (?cpmtest=1, corpi accesi, 412x915) in una pagina nuova, PRIMA di qualunque partita: le immagini dei capelli non sono ancora
   preparate (prepara233) e tutti i corpi chiedono la mappa insieme, il caso che le moltiplicava.
   VERDE: (A) almeno un corpo con i capelli vestiti; (B) per ogni immagine dei capelli UNA sola mappa nella scena; (C) nessun errore
   di pagina. ROSSO window.__CPM_NO_G1029: piu' mappe che immagini (il difetto torna). Stampa anche le mappe vive nella scheda
   grafica (renderer.info.memory.textures) dei due bracci e salva una foto per braccio in out/capelli-1029/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/capelli-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029 = window.__CPM_NO_G1521 = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(CLUB => {
    try {
      const W = window.__R1029 = { n: 0 }, O = THREE.WebGLRenderer;
      const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { W.n++; if (s && s.isScene) { W.sc = s; W.r = r; } return R(s, c); }; return r; };
      N.prototype = O.prototype; THREE.WebGLRenderer = N;
      document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(AutografiStage883, { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }));
      return true;
    } catch (e) { return String(e && e.message || e); }
  }, CLUB);
  const R = { rosso, mont };
  if (mont === true) {
    /* si aspetta che i capelli siano arrivati (nessuna richiesta in fila) e che la scena giri da almeno 6 s */
    await page.waitForFunction(() => window.__R1029 && window.__R1029.n > 3, null, { timeout: 90000 }).catch(() => {});
    await sleep(6000);
    await page.waitForFunction(() => { const W = window.__R1029; let attesa = 0; W.sc && W.sc.traverse(o => { if (o.userData && o.userData.cpmNativeHair && o.userData.cpmNativeHair.pending) attesa++; }); return attesa === 0; }, null, { timeout: 60000 }).catch(() => {});
    await sleep(1500);
    await page.screenshot({ path: new URL(`${rosso ? 'rosso' : 'verde'}.jpg`, OUT).pathname, type: 'jpeg', quality: 82 });
    R.m = await page.evaluate(() => {
      const W = window.__R1029, per = {}; let vestiti = 0;
      W.sc.traverse(o => { if (o.userData && o.userData.cpmNativeHair && o.userData.cpmNativeHair.applied) vestiti++;
        if (!o.isMesh) return; [].concat(o.material || []).forEach(mt => { const t = mt && mt.map; const s = t && t.image && (t.image.currentSrc || t.image.src || t.image._src1035); if (s && /hair-colors/.test(s)) { const k = s.split('/').pop(); (per[k] = per[k] || new Set()).add(t.uuid); } }); });
      const mappe = {}; for (const k in per) mappe[k] = per[k].size;
      return { vestiti, mappe, immagini: Object.keys(mappe).length, totale: Object.values(mappe).reduce((a, x) => a + x, 0), textureVive: W.r.info.memory.textures, geometrie: W.r.info.memory.geometries };
    });
  }
  R.pageerror = pe; await ctx.close(); return R;
}
const V = await braccio(false), Rr = await braccio(true);
await b.close(); srv.close();
const m = V.m || {}, mr = Rr.m || {};
const ok = { A: V.mont === true && (m.vestiti || 0) >= 1, B: (m.immagini || 0) >= 1 && m.totale === m.immagini, C: V.pageerror.length === 0 };
const rossoOk = Rr.mont === true && (mr.totale || 0) > (mr.immagini || 0);
console.log(JSON.stringify({ verde: V, rosso: Rr }, null, 1));
console.log('esiti', JSON.stringify(ok), 'rosso', rossoOk ? `ok (${mr.totale} mappe per ${mr.immagini} immagini)` : 'NON ROSSO (nel braccio rosso le mappe non si sono moltiplicate)');
const tutti = Object.values(ok).every(Boolean) && rossoOk;
console.log(tutti ? `✅ capelli-1029 VERDE: ${m.totale} mappe per ${m.immagini} immagini (rosso ${mr.totale}); mappe vive ${m.textureVive} contro ${mr.textureVive}` : '❌ capelli-1029 ROSSO');
process.exit(tutti ? 0 : 1);
