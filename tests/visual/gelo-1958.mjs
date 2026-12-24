#!/usr/bin/env node
/* [giro 1958 · PO-2185] GUARDIANO DEL GELO DI GAMBE E BRACCIA. Banco, corpi accesi, telefono 412x915, highlight gi14 in scelta, 4 s.
   A (meno lavoro): calcoli di matrici locali (Object3D.updateMatrix) per fotogramma, contati sul prototipo: col giro 1958 almeno il 7% in
     meno a gelo spento, sulla STESSA pagina a finestre alternate di 10 fotogrammi (8 per lato): il conto non dipende dalla macchina.
   B (stessi numeri): ogni volta che un antenato gelato dal 1958 salta il ricalcolo, la sonda lo ricalcola di nascosto e confronta la
     matrice: zero differenze oltre 1e-9 su almeno 500 salti. Se un antenato cambiasse durante la regola, qui si vedrebbe.
     (Il gelo vecchio del giro 1334 su spine_02 NON passa questo controllo: rapporto 1958, segnalato a parte.)
   ROSSO (CPM_ROSSO1958=1): il gelo resta spento in entrambe le finestre: la differenza deve stare sotto il 3%. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1958 === '1', GI = +(process.env.CPM_GI1958 || 14);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = false, R = {};
try {
  const { page } = await apriPartita780(b, port, { name: 'Gel1958' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_NO_ESIT2112 = 1;
      const iv = setInterval(() => { if (!window.THREE || !THREE.Object3D) return; clearInterval(iv); const C = window.__G1958 = { on: false, um: 0 };
        const P = THREE.Object3D.prototype, UM = P.updateMatrix; P.updateMatrix = function () { if (C.on) C.um++; return UM.apply(this, arguments); }; }, 2); }); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI);
  await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, GI, { timeout: 90000 }).catch(() => {});
  await sleep(2500);
  /* finestre alternate di 10 fotogrammi (spento, acceso, spento, ...): la scena cambia nel tempo, l'alternanza fitta la toglie dal confronto */
  const alt = await page.evaluate(async rosso => { const C = window.__G1958; const A = { s: { um: 0, fr: 0 }, a: { um: 0, fr: 0 } };
    for (let k = 0; k < 16; k++) { const lato = k % 2 ? 'a' : 's'; window.__CPM_NO_G1958 = (lato === 's' || rosso) ? 1 : undefined;
      await new Promise(r => requestAnimationFrame(() => r())); C.um = 0; C.on = true;
      await new Promise(r => { let n = 0; const f = () => { if (++n < 10) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); }); C.on = false; A[lato].um += C.um; A[lato].fr += 10; }
    window.__CPM_NO_G1958 = undefined; return A; }, ROSSO);
  R.rosso = { fr: alt.s.fr, umPerFr: Math.round(alt.s.um / alt.s.fr) }; R.verde = { fr: alt.a.fr, umPerFr: Math.round(alt.a.um / alt.a.fr) };
  /* B: controllo di esattezza dei salti */
  R.esatto = await page.evaluate(async () => { window.__CPM_NO_G1958 = undefined; if (typeof _uwm1334 !== 'function') return { salti: 0, diff: 0, max: 0, nota: 'gelo mai installato' };
    const P = THREE.Object3D.prototype, W = P.updateWorldMatrix; const E = { salti: 0, diff: 0, max: 0 }; const M = new THREE.Matrix4();
    P.updateWorldMatrix = function (a, c) { if (this._gel1334 && this._g1958 && E.salti < 20000) { E.salti++; M.copy(this.matrixWorld); this._gel1334 = false; try { _uwm1334.call(this, a, c); } finally { this._gel1334 = true; }
        let mx = 0; for (let i = 0; i < 16; i++) mx = Math.max(mx, Math.abs(M.elements[i] - this.matrixWorld.elements[i])); if (mx > 1e-9) E.diff++; E.max = Math.max(E.max, mx); this.matrixWorld.copy(M); return; } return W.call(this, a, c); };
    await new Promise(r => setTimeout(r, 4000)); P.updateWorldMatrix = W; return E; });
  R.errori = pe.length;
  const meno = R.rosso.umPerFr > 0 ? 1 - R.verde.umPerFr / R.rosso.umPerFr : 0; R.meno = +(meno * 100).toFixed(1) + '%';
  const okA = meno >= 0.07, okB = R.esatto.salti >= 500 && R.esatto.diff === 0;
  esito = ROSSO ? (meno < 0.03 && pe.length === 0) : (okA && okB && pe.length === 0 && R.verde.fr > 5);
} catch (e) { R.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(R));
console.log(ROSSO ? (esito ? '✅ PASS gelo-1958 rosso: senza il gelo il conto delle matrici non scende' : '❌ FAIL gelo-1958 rosso: il guardiano non separa')
  : (esito ? '✅ PASS gelo-1958: meno matrici, stessi numeri' : '❌ FAIL gelo-1958'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
