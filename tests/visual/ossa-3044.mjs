#!/usr/bin/env node
/* [giro 3044 · PO-3271] GUARDIANO: L'ANIMAZIONE DEI CORPI CALCOLA SOLO CIO' CHE SI MUOVE. Banco, corpi accesi, telefono 384x758, un highlight in
   scelta e poi la sua conclusione. Dopo ogni giro del mixer la sonda guarda, corpo per corpo, le tracce lasciate fuori:
   A (meno lavoro): tracce interpolate per giro (THREE.Interpolant.evaluate contate sul prototipo): almeno il 45% in meno che a regola spenta,
     sulla stessa pagina a finestre alternate. E' un conto, non un tempo: non dipende dalla macchina.
   B (corpo identico): scala e posizione di ogni osso lasciato fuori valgono quanto varrebbero col giro intero: nessuno scarto oltre 0,01 cm nella
     posizione e 0,001 nella scala. Omero, clavicola e bacino, che altre regole spostano di proposito, non si lasciano mai fuori.
   C (dita): nessun corpo entro 30 u apparenti salta le dita.
   ROSSO (CPM_ROSSO3044=1): regola spenta in tutte le finestre, il conto non scende. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO3044 === '1', GI = +(process.env.CPM_GI3044 || 50);
const srv = await startServer(), b = await launchBrowser(); let esito = false, R = {};
try {
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Ossa3044' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(() => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_NO_ESIT2112 = 1;
    const iv = setInterval(() => { if (!window.THREE || !THREE.AnimationMixer) return; clearInterval(iv);
      const C = window.__C3044 = { lato: 'n', s: { ev: 0, giri: 0 }, a: { ev: 0, giri: 0 }, n: { ev: 0, giri: 0 }, D: { s: {}, a: {}, n: {} }, visti: 0, dentro: false };
      const I = THREE.Interpolant.prototype, E = I.evaluate; I.evaluate = function (t) { if (C.dentro) C[C.lato].ev++; return E.call(this, t); };
      const P = THREE.AnimationMixer.prototype, U = P.update; P.update = function (d) { const S = this._s3044; if (!S) return U.call(this, d);
        C.dentro = true; try { U.call(this, d); } finally { C.dentro = false; } C[C.lato].giri++;
        for (const m of S.pm) { if (m._l3044 !== 1) continue; const q = m.binding.parsedPath, no = m.binding.node, v = no && no[q.propertyName]; if (!v) continue; C.visti++; const o = 3 * m.valueSize;
          const s = Math.max(Math.abs(v.x - m.buffer[o]), Math.abs(v.y - m.buffer[o + 1]), Math.abs(v.z - m.buffer[o + 2])); if (s > (q.propertyName === 'scale' ? 1e-3 : 1e-2)) { const k = no.name + '.' + q.propertyName; const D = C.D[C.lato]; D[k] = Math.max(D[k] || 0, +s.toFixed(3)); } }
        return this; }; }, 2); }) });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI);
  await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, GI, { timeout: 60000 }).catch(() => {});
  await sleep(2500); await page.evaluate(() => { window.__CPM_G3044 = {}; });
  const giro = (n, fot) => page.evaluate(async ([n, fot, rosso]) => { const C = window.__C3044; for (let k = 0; k < n; k++) { const v = k % 2 === 1; window.__CPM_NO_G3044 = (v && !rosso) ? undefined : 1;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); C.lato = v ? 'a' : 's'; await new Promise(r => { let i = 0; const f = () => { if (++i < fot) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); }); C.lato = 'n'; } window.__CPM_NO_G3044 = rosso ? 1 : undefined; }, [n, fot, ROSSO]);
  await giro(8, 20);
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); }); await sleep(1200); await giro(8, 20);
  const C = await page.evaluate(() => ({ s: __C3044.s, a: __C3044.a, D: __C3044.D, visti: __C3044.visti, G: window.__CPM_G3044, fase: window.__CPM_PHASE() }));
  const pg = x => x.giri ? x.ev / x.giri : 0; R = { spento: +pg(C.s).toFixed(1), acceso: +pg(C.a).toFixed(1), giri: [C.s.giri, C.a.giri], G: C.G, visti: C.visti, fase: C.fase, errori: pe };
  R.meno = R.spento ? +(100 * (1 - R.acceso / R.spento)).toFixed(1) : 0; R.spostati = C.D;
    const basta = C.s.giri > 200 && C.a.giri > 200 && (ROSSO || C.visti > 10000) && !pe.length;
  esito = ROSSO ? basta && Math.abs(R.meno) < 15 : basta && R.meno >= 45 && Object.keys(C.D.a).length === 0 && (C.G.d2min === undefined || C.G.d2min > 30);
} catch (e) { R.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(R));
console.log(`${esito ? '✅ PASS' : '❌ FAIL'} ossa-3044 (${ROSSO ? 'rosso' : 'verde'}): tracce per giro ${R.spento} -> ${R.acceso} (${R.meno}% in meno)`);
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
