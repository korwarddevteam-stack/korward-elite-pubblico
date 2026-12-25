#!/usr/bin/env node
/* [giro 2196 · PO-2423] GUARDIANO DELLA RICERCA A GRIGLIA DEL VISO NEUTRO (_neutro474, src/16). Banco, corpi accesi, telefono 412x915.
   Aspettata la prima testa cotta, per ogni livello della testa diverso dal lod0 si rifa' il calcolo su una geometria fresca due volte:
   con la scansione completa (__CPM_NO_G2196) e con la griglia, 5 volte ciascuno alternati.
   A (stessi numeri): le due posizioni coincidono bit per bit su ogni vertice.
   B (meno lavoro): la mediana con la griglia e' al massimo meta' di quella con la scansione (misurato 16,4 ms contro 4,8: il resto e' la saldatura dei vertici, uguale nei due bracci).
   ROSSO (CPM_ROSSO2196=1): la griglia resta spenta anche nel secondo braccio, B deve cadere. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780 } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2196 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = false;
try {
  const { page } = await apriPartita780(b, port, { name: 'Neutro2196' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; }); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => { try { return TESTE470.geo && TESTE470.geo.lod0 && (TESTE470.file2186 || TESTE470.geo.lod0).userData.neu474; } catch (e) { return false; } }, null, { timeout: 240000 });
  const R = await page.evaluate(rosso => { const S = TESTE470, g0 = S.file2186 || S.geo.lod0,/* [giro 2232] dal 2186 il campo nasce dalla geometria del file, prima della testa tonda */ out = [];
    const fresco = g => { const h = new THREE.BufferGeometry(); for (const k in g.attributes) h.setAttribute(k, g.attributes[k]); h.setIndex(g.index); return h; };
    const una = (g, spenta) => { window.__CPM_NO_G2196 = spenta ? 1 : 0; const h = fresco(g), t0 = performance.now(); const p = _neutro474(h); const ms = performance.now() - t0; window.__CPM_NO_G2196 = 0; return { p, ms }; };
    const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
    for (const k of Object.keys(S.geo)) { const g = S.geo[k]; if (!g || !g.isBufferGeometry || g === g0) continue; const tA = [], tB = []; let pA = null, pB = null;
      for (let r = 0; r < 5; r++) { const a = una(g, true); tA.push(a.ms); pA = a.p; const c = una(g, rosso); tB.push(c.ms); pB = c.p; }
      let diff = 0; const ua = new Uint32Array(pA.buffer, pA.byteOffset, pA.length), ub = new Uint32Array(pB.buffer, pB.byteOffset, pB.length); for (let i = 0; i < ua.length; i++) if (ua[i] !== ub[i]) diff++;
      out.push({ livello: k, vertici: g.attributes.position.count, diff, scansione: +med(tA).toFixed(2), griglia: +med(tB).toFixed(2) }); }
    return out; }, ROSSO);
  for (const x of R) console.log(`${x.livello}: ${x.vertici} vertici · ${x.diff} valori diversi · scansione ${x.scansione} ms · griglia ${x.griglia} ms`);
  const okA = R.length > 0 && R.every(x => x.diff === 0), okB = R.length > 0 && R.every(x => x.griglia <= x.scansione / 2);
  if (pe.length) console.log('errori pagina:', pe.slice(0, 3).join(' | '));
  esito = ROSSO ? (okA && !okB && !pe.length) : (okA && okB && !pe.length);
} catch (e) { console.log('errore:', String(e.message || e).slice(0, 200)); }
console.log(ROSSO ? (esito ? '✅ PASS neutro-2196 rosso: a griglia spenta il tempo resta quello della scansione' : '❌ FAIL neutro-2196 rosso: il guardiano non separa')
  : (esito ? '✅ PASS neutro-2196: stessi numeri bit per bit, molto meno lavoro' : '❌ FAIL neutro-2196'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
