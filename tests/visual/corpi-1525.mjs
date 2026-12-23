/* [giro 1525 PO-1752] Guardiano: i corpi fuori quadro non si disegnano e l'immagine resta IDENTICA.
   Per ogni stadio e ogni scena, in tre momenti: con l'orologio della pagina fermo si disegna lo STESSO fotogramma due volte
   (prima tutto come prima, __CPM_NO_G1525; poi col taglio) e si confrontano i pixel dello schermo e le chiamate di disegno.
   Verde: pixel identici in ogni momento, e almeno una chiamata risparmiata in totale.
   Rosso A (CPM_PROVA_ROSSO=1): taglio spento in entrambi i disegni -> nessuna chiamata risparmiata.
   Rosso B (CPM_PROVA_ROSSO=B): ogni corpo saltato (__CPM_K1525=-1) -> pixel diversi: prova che il confronto vede. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const TPLS = (process.env.CPM_STADI || 'storico_it,vela').split(',');
const GIS = (process.env.CPM_GI || '14,50,120').split(',').map(Number);
const ROSSO = process.env.CPM_PROVA_ROSSO || '';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let tot = { mom: 0, diversi: 0, pxDiversi: 0, chiamateRosso: 0, chiamateVerde: 0, saltate: 0, nonGiudicati: 0 };
for (const tpl of TPLS) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_STADIUM_TPL_FORCE = o.tpl; if (o.rosso === 'B') window.__CPM_K1525 = +(o.k || -1);
    const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer;
      const N = function (op) { const r = new O(op); window.__R1525G = r; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5); }, { tpl, rosso: ROSSO, k: process.env.CPM_K });
  await openMatch(page, port, { skipLoadAll: true, name: 'Corpi1525' }); await sleep(1000);
  for (const gi of GIS) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    const ok = await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose' && typeof window.__CPM_DIS1525 === 'function'; } catch (e) { return false; } }, gi, { timeout: 90000 }).then(() => true).catch(() => false);
    if (!ok) { tot.nonGiudicati++; console.log(tpl, 'gi' + gi, 'NON GIUDICATA (scena non arrivata in scelta)'); continue; }
    await sleep(2500);
    for (let k = 0; k < 3; k++) {
      const m = await page.evaluate(rosso => { const r = window.__R1525G, gl = r.getContext(); const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
        const P = performance.now.bind(performance), D = Date.now, t = P(), td = D(); performance.now = () => t; Date.now = () => td;
        const leggi = () => { const a = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a); return a; };
        try { window.__CPM_NO_G1525 = true; window.__CPM_DIS1525(); const cR = r.info.render.calls; const A = leggi();
          window.__CPM_NO_G1525 = rosso === '1'; const s0 = window.__CPM_W1525 ? window.__CPM_W1525.saltate : 0; window.__CPM_DIS1525(); const cV = r.info.render.calls; const B = leggi();
          const sal = (window.__CPM_W1525 ? window.__CPM_W1525.saltate : 0) - s0;
          let dif = 0; for (let i = 0; i < A.length; i += 4) if (A[i] !== B[i] || A[i + 1] !== B[i + 1] || A[i + 2] !== B[i + 2]) dif++;
          return { w, h, cR, cV, sal, dif };
        } finally { performance.now = P; Date.now = D; window.__CPM_NO_G1525 = false; } }, ROSSO);
      tot.mom++; tot.chiamateRosso += m.cR; tot.chiamateVerde += m.cV; tot.saltate += m.sal; if (m.dif) { tot.diversi++; tot.pxDiversi += m.dif; }
      console.log(tpl.padEnd(11), ('gi' + gi).padEnd(6), 'momento', k, '· chiamate prima', m.cR, 'ora', m.cV, '· maglie saltate', m.sal, '· pixel diversi', m.dif, 'su', m.w * m.h);
      await sleep(700);
    }
  }
  await page.close();
}
await b.close(); srv.close();
const risp = tot.chiamateRosso - tot.chiamateVerde;
console.log(`\nmomenti ${tot.mom} · chiamate ${tot.chiamateRosso} -> ${tot.chiamateVerde} (${risp} risparmiate, ${(100 * risp / Math.max(1, tot.chiamateRosso)).toFixed(1)}%) · maglie saltate ${tot.saltate} · momenti con pixel diversi ${tot.diversi} (${tot.pxDiversi} px) · scene non giudicate ${tot.nonGiudicati}`);
const motivi = [];
if (tot.nonGiudicati) motivi.push('scene non giudicate');
if (tot.mom < 3) motivi.push('troppo pochi momenti');
if (tot.diversi) motivi.push('immagine diversa col taglio');
if (!(risp > 0) || !(tot.saltate > 0)) motivi.push('nessuna chiamata risparmiata');
console.log(`braccio ${ROSSO ? 'rosso ' + ROSSO : 'verde'} · ${motivi.length ? 'ROSSO: ' + motivi.join(', ') : 'VERDE'}`);
process.exit(motivi.length ? 1 : 0);
