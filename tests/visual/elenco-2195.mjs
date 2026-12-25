#!/usr/bin/env node
/* [giro 2195 · PO-2422] GUARDIANO DELL'ELENCO DEI MATERIALI DEL CONTROLLO TEXTURE. Banco, corpi accesi, telefono 412x915.
   Si forzano piu' highlight di fila (la scena cambia forma: corpi, palloni, effetti) e ogni 400 ms si confronta l'elenco tenuto dal
   controllo (giro 1338) con una visita completa della scena.
   A (giusto): nessun elenco diverso dalla visita che resti in uso per due giri del controllo senza essere rifatto.
   B (meno lavoro): rifacimenti per giro del controllo sotto 1/20 (la prudenza di prima ne faceva uno ogni 8: 0,125).
   ROSSO (CPM_ROSSO2195=1): __CPM_NO_G2195 rimette la prudenza, B deve cadere. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2195 === '1', SCENE = (process.env.CPM_SCENE2195 || '14,50,79,133,161').split(',').map(Number);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = false;
try {
  const { page } = await apriPartita780(b, port, { name: 'Elenco2195' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G2195 = 1;
      const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const RR = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) window.__SC2195 = sc; return RR(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 2); }, ROSSO); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0 && window.__CPM_C2195 && window.__CPM_T1338, null, { timeout: 120000 }).catch(() => {});
  const conta = () => page.evaluate(() => { const C = window.__CPM_C2195, sc = window.__SC2195, T = window.__CPM_T1338; if (!C || !sc || !T) return null; const l = []; sc.traverse(o => { if (o.material) l.push(o); });
    let ug = C.l && C.l.length === l.length; if (ug) for (let i = 0; i < l.length; i++) if (l[i] !== C.l[i]) { ug = false; break; } return { ug, n: l.length, giri: T.n, rif: C.rifatti | 0 }; });
  const t0 = await conta(); let prove = 0, diversi = 0, sospesi = []; let fine = null;
  for (const gi of SCENE) { await page.evaluate(g => { try { window.__CPM_FORCE_SIT(g, true); } catch (e) {} }, gi);
    const te = Date.now(); while (Date.now() - te < 9000) { await sleep(400); const c = await conta(); if (!c) continue; prove++; fine = c;
      if (!c.ug) { sospesi.push(c); } const ancora = []; for (const s of sospesi) { if (c.rif > s.rif) continue; if (c.giri >= s.giri + 2) { if (!c.ug) diversi++; } else ancora.push(s); } sospesi = ancora; } }
  const giri = fine && t0 ? fine.giri - t0.giri : 0, rif = fine && t0 ? fine.rif - t0.rif : 0, q = giri ? rif / giri : 1;
  const okA = diversi === 0 && prove >= 40, okB = giri >= 60 && q < 0.05;
  console.log(`prove ${prove} · elenchi diversi rimasti in uso ${diversi} · giri del controllo ${giri} · rifacimenti ${rif} (${q.toFixed(3)} per giro, prudenza di prima 0,125)`);
  if (pe.length) console.log('errori pagina:', pe.slice(0, 3).join(' | '));
  esito = ROSSO ? (okA && !okB && !pe.length) : (okA && okB && !pe.length);
} catch (e) { console.log('errore:', String(e.message || e).slice(0, 200)); }
console.log(ROSSO ? (esito ? '✅ PASS elenco-2195 rosso: con la prudenza i rifacimenti tornano' : '❌ FAIL elenco-2195 rosso: il guardiano non separa')
  : (esito ? '✅ PASS elenco-2195: elenco sempre giusto, rifatto solo quando la scena cambia' : '❌ FAIL elenco-2195'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
