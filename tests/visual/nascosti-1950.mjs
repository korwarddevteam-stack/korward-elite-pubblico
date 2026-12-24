#!/usr/bin/env node
/* [giro 1950 · PO-2177] GUARDIANO «I CORPI NASCOSTI NON SI RICALCOLANO, E L'IMMAGINE NON CAMBIA».
   src/12 (_aggiorna1950 dentro _disegna1525) salta il ricalcolo delle posizioni dei gruppi nascosti appesi alla scena della partita.
   Partita vera, corpi accesi, 412x915, highlight gi50 in scelta, fotogramma fermo (__CPM_FROZEN, dt=0). Giudica tre cose:
     A  il risparmio c'e': il testimone __CPM_W1950 conta almeno 10 gruppi saltati per fotogramma;
     B  stessa immagine: fotogramma con la correzione e fotogramma col ricalcolo di three su tutto (__CPM_NO_G1950) differiscono
        quanto due fotogrammi fermi uguali fra loro (rumore del banco), mai di piu' di 0,2% dei punti;
     C  un corpo nascosto che RICOMPARE e' giusto subito: un gruppo nascosto con ossa viene messo davanti alla camera, mentre e' nascosto
        gli si gira il bacino, poi si mostra: l'immagine col salto deve coincidere con quella col ricalcolo completo.
   ROSSO (CPM_ROSSO1950=1): la pagina parte con __CPM_NO_G1950 (la correzione spenta): A deve bocciare.
   Uso: node nascosti-1950.mjs */
import fs from 'node:fs';
import { PNG } from 'pngjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep, canvasShot } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1950 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_NO_ESIT2112 = 1; if (r) window.__CPM_NO_G1950 = 1;
  const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer;
    const N = function (x) { const rr = new O(x); const R = rr.render.bind(rr); rr.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) { window.__SC1950 = sc; window.__CAM1950 = c; } return R(sc, c); }; return rr; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5); }, ROSSO); };
const { page } = await apriPartita780(b, port, { name: 'Nas1950' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
const codaVuota = async () => { let ok = 0; for (let i = 0; i < 480 && ok < 6; i++) { const n = await page.evaluate(() => { try { return _MCQ496.length; } catch (e) { return 0; } }); ok = n === 0 ? ok + 1 : 0; await sleep(500); } };
await codaVuota();
await page.evaluate(() => window.__CPM_FORCE_SIT(50, true));
const inScelta = await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 50 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 }).then(() => true).catch(() => false);
await codaVuota(); await sleep(1500);
await page.evaluate(() => { window.__CPM_FROZEN = true; }); await sleep(1500);
const fotogrammi = async n => { const f0 = await page.evaluate(() => (window.__CPM_W1950 || {}).fot | 0); const t0 = Date.now(); let tot = 0;
  /* il testimone conta solo col salto acceso: col ricalcolo completo si aspetta un tempo pari a n fotogrammi del banco */
  while (Date.now() - t0 < 20000) { const f = await page.evaluate(() => (window.__CPM_W1950 || {}).fot | 0); if (f - f0 >= n) return; tot++; await sleep(150); if (await page.evaluate(() => !!window.__CPM_NO_G1950) && Date.now() - t0 > 400 * n) return; } };
const foto = async () => PNG.sync.read(await canvasShot(page));
const diff = (a, c) => { if (a.width !== c.width || a.height !== c.height) return 1; let d = 0; const n = a.width * a.height; for (let i = 0; i < n; i++) { const k = i * 4; if (Math.abs(a.data[k] - c.data[k]) > 8 || Math.abs(a.data[k + 1] - c.data[k + 1]) > 8 || Math.abs(a.data[k + 2] - c.data[k + 2]) > 8) d++; } return d / n; };
const setRosso = async on => { await page.evaluate(o => { if (o) window.__CPM_NO_G1950 = 1; else delete window.__CPM_NO_G1950; }, on); await fotogrammi(3); };
const sfori = [];
/* confronto numerico, senza rumore: le matrici di mondo degli oggetti VISIBILI (o di un sottoalbero) dopo il disegno contro un ricalcolo
   forzato di three. Lo scarto massimo deve essere da arrotondamento. */
const scarto = (soloG) => page.evaluate(sg => { const S = window.__SC1950; const radice = sg ? window.__G1950 : S; const L = [];
  const vis = o => { let x = o; while (x) { if (!x.visible) return false; x = x.parent; } return true; };
  radice.traverse(o => { if (vis(o)) L.push([o, o.matrixWorld.elements.slice()]); }); S.updateMatrixWorld(true); let m = 0;
  for (const [o, e] of L) { const f = o.matrixWorld.elements; for (let i = 0; i < 16; i++) { const d = Math.abs(f[i] - e[i]); if (d > m) m = d; } } return { n: L.length, max: m }; }, soloG);
/* A */
await fotogrammi(3); const W = await page.evaluate(() => ({ ...(window.__CPM_W1950 || {}) }));
if (!((W.saltati | 0) >= 10)) sfori.push(`A: gruppi nascosti saltati ${W.saltati | 0} per fotogramma (servono almeno 10): il ricalcolo completo e' tornato`);
let B = null, C = null;
if (!ROSSO) {
  /* B */
  const v1 = await foto(); await fotogrammi(3); const v2 = await foto(); await setRosso(true); const r1 = await foto(); await setRosso(false); const v3 = await foto();
  const nB = await scarto(false); if (!(nB.max < 1e-4)) sfori.push(`B: matrici degli oggetti visibili diverse dal ricalcolo completo (scarto ${nB.max} su ${nB.n} oggetti)`);
  const rum = Math.max(diff(v1, v2), diff(v2, v3)), d = diff(v1, r1); B = { matrici: nB, rumore: +(rum * 100).toFixed(3), salto_vs_completo: +(d * 100).toFixed(3) };
  if (d > Math.max(0.002, rum * 2 + 0.0005)) sfori.push(`B: con la correzione l'immagine cambia (${(d * 100).toFixed(3)}% dei punti, rumore ${(rum * 100).toFixed(3)}%)`);
  /* C */
  const prep = await page.evaluate(() => { const S = window.__SC1950, cam = window.__CAM1950;
    /* un gruppo di prova con una catena di tre «ossa» e un cubo in punta, davanti alla camera: lo gestisce solo la sonda */
    const g = new THREE.Group(); g.name = 'prova1950'; let p = g; const cat = [];
    for (let k = 0; k < 3; k++) { const o = new THREE.Object3D(); o.position.set(0, 0.6, 0); p.add(o); cat.push(o); p = o; }
    p.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshBasicMaterial({ color: 0xff00ff })));
    const D = new THREE.Vector3(); cam.getWorldDirection(D); g.position.copy(cam.position).addScaledVector(D, 6); S.add(g);
    window.__G1950 = g; window.__O1950 = cat[0]; return { ok: true }; });
  if (!prep) sfori.push('C: gruppo di prova non montato (non giudicato)');
  else {
    await fotogrammi(3); const vis0 = await foto();
    await page.evaluate(() => { window.__G1950.visible = false; }); await fotogrammi(3);
    const salta = await page.evaluate(() => (window.__CPM_W1950 || {}).saltati | 0);
    await page.evaluate(() => { window.__O1950.rotation.z += 0.9; window.__G1950.position.x += 0.6; }); await fotogrammi(3);
    await page.evaluate(() => { window.__G1950.visible = true; }); await fotogrammi(2); const cv = await foto();
    const nC = await scarto(true); if (!(nC.n >= 5 && nC.max < 1e-4)) sfori.push(`C: il gruppo ricomparso ha posizioni ferme al momento in cui era nascosto (scarto ${nC.max} su ${nC.n} oggetti)`);
    await setRosso(true); const cr = await foto(); await setRosso(false);
    const d = diff(cv, cr), mosso = diff(vis0, cv); C = { matrici: nC, saltatiDaNascosto: salta, ricomparso_vs_completo: +(d * 100).toFixed(3), cambio_visibile: +(mosso * 100).toFixed(3) };
    if (d > Math.max(0.002, (B ? B.rumore / 100 : 0) * 2 + 0.0005)) sfori.push(`C: il gruppo ricomparso e' disegnato vecchio (${(d * 100).toFixed(3)}% dei punti diversi dal ricalcolo completo)`);
    await page.evaluate(() => { const g = window.__G1950; g.parent.remove(g); });
  }
}
if (!inScelta) sfori.push('highlight gi50 non arrivato in scelta (non giudicato)');
if (pe.length) sfori.push('errori di pagina: ' + pe.slice(0, 3).join(' | '));
console.log(JSON.stringify({ braccio: ROSSO ? 'rosso' : 'verde', testimone: W, B, C }));
await b.close(); srv.close();
for (const x of sfori) console.log('  ✗ ' + x);
if (ROSSO) { const ok = sfori.some(x => x.startsWith('A:')); console.log(ok ? '✅ PASS nascosti-1950 [rosso]: col ricalcolo completo il testimone boccia' : '❌ FAIL nascosti-1950 [rosso]: il testimone non vede la correzione spenta'); process.exit(ok ? 0 : 1); }
console.log(sfori.length ? `❌ FAIL nascosti-1950 (${sfori.length})` : '✅ PASS nascosti-1950: corpi nascosti saltati, immagine e matrici identiche'); process.exit(sfori.length ? 1 : 0);
