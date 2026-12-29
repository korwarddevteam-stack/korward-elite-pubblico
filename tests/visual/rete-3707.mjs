#!/usr/bin/env node
/* [giro 3707 · PO-3934] GUARDIANO — NESSUNA SCENA 3D RESTA FERMA PER SEMPRE.
   P · partita: nel momento saliente i disegni della tela 3D falliscono (come un ciclo che si rompe a ogni fotogramma): il 3D si rimonta da solo e torna a disegnare
   G · partita: la grafica si perde (WEBGL_lose_context): il 3D si rimonta su un contesto vivo
   S · scena a tutto schermo col suo «Salta» che smette di disegnare: va avanti da sola col suo tasto entro 25 s
   O · (giro 3709) la scena disegna ma un'attesa contata tiene fermi gli orologi: va avanti col suo tasto entro 45 s
   Uso: npm run rete-3707 · CPM_ROSSO=1 (__CPM_NO_G3707): P e G restano fermi, S resta aperta */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', SOLO = process.env.CPM_SOLO || 'PGSO';
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port;
const init = r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_RETE3707 = 1; if (r) window.__CPM_NO_G3707 = 1; };
async function partita(modo) { const O = { modo }; const pe = []; try {
  const pg = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(pg); pg.on('pageerror', e => { if (!/finto3707/.test(e.message)) pe.push(String(e.message).slice(0, 160)); });
  await pg.addInitScript(init, ROSSO); await openMatch(pg, port, { skipLoadAll: true, name: 'Rete' + modo });
  await pg.waitForFunction(() => /^hl_/.test(window.__CPM_PHASE()) && window.__CPM_R3707 && window.__CPM_R3707.__ult3707 > 0, null, { timeout: 120000, polling: 250 });
  O.r0 = await pg.evaluate(m => { const r = window.__CPM_R3707; window.__R0 = r; if (m === 'P') window.__CPM_FINTO3707 = 'partita'; else { const gl = r.getContext(); gl.getExtension('WEBGL_lose_context').loseContext(); } return true; }, modo);
  const t0 = Date.now(); let ok = false;
  while (Date.now() - t0 < 45000) { await sleep(1000);
    const s = await pg.evaluate(() => { const L = (window.__CPM_G3707 || {}).log || []; if (L.length) window.__CPM_FINTO3707 = ''; const r = window.__CPM_R3707; const gl = r && r.getContext();
      return { log: L.length, nuovo: !!r && r !== window.__R0, vivo: !!r && performance.now() - (r.__ult3707 || 0) < 3000, persa: !!(gl && gl.isContextLost()), f: window.__CPM_PHASE() }; });
    O.s = s; if (s.log && s.nuovo && s.vivo && !s.persa) { ok = true; O.ms = Date.now() - t0; break; } }
  O.ok = ok; O.pe = pe.slice(0, 2); await pg.close(); } catch (e) { O.err = String(e.message).slice(0, 200); } return O; }
async function scena() { const O = { modo: 'S' }; try {
  const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg); await pg.addInitScript(init, ROSSO);
  await pg.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction(() => typeof THREE !== 'undefined' && THREE.WebGLRenderer && THREE.WebGLRenderer.__v1029, null, { timeout: 60000 });
  /* una scena a tutto schermo col suo «Salta»: disegna 60 fotogrammi e poi si ferma (come un ciclo che si rompe) */
  await pg.evaluate(() => { const d = document.createElement('div'); d.id = 'finta3707'; d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000';
    const r = new THREE.WebGLRenderer({ antialias: false }); r.setSize(innerWidth, innerHeight); d.appendChild(r.domElement);
    const bt = document.createElement('button'); bt.textContent = 'Salta'; bt.style.cssText = 'position:absolute;top:10px;right:10px'; bt.onclick = () => { d.remove(); window.__SALTATA = 1; }; d.appendChild(bt); document.body.appendChild(d);
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 100); sc.add(new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial({ color: 0x3366ff }))); cam.position.z = 4;
    let n = 0; const giro = () => { if (n++ < 60) { r.render(sc, cam); requestAnimationFrame(giro); } }; giro(); });
  const t0 = Date.now();
  O.chiusa = await pg.waitForFunction(() => !!window.__SALTATA, null, { timeout: 25000, polling: 250 }).then(() => true, () => false); O.ms = Date.now() - t0;
  O.log = await pg.evaluate(() => ((window.__CPM_G3707 || {}).log || []).map(v => v.perche + '/' + v.tasto)); O.ok = O.chiusa && O.log.length > 0; await pg.close(); } catch (e) { O.err = String(e.message).slice(0, 200); } return O; }
/* [giro 3709 · PO-3936] O · scena a tutto schermo che disegna sempre, ma un'altra attesa resta contata (orologi fermi): va avanti col suo tasto entro 45 s.
   La regola del 3623 (che toglie l'attesa dimenticata dopo 8 s) e' spenta apposta: qui si prova la rete, non lei. */
async function orologio() { const O = { modo: 'O' }; try {
  const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg); await pg.addInitScript(init, ROSSO); await pg.addInitScript(() => { window.__CPM_NO_G3623 = 1; });
  await pg.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction(() => typeof THREE !== 'undefined' && THREE.WebGLRenderer && THREE.WebGLRenderer.__v1029 && typeof _conta3441 === 'function', null, { timeout: 60000 });
  O.conto = await pg.evaluate(() => { _conta3441({}); const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000';
    const r = new THREE.WebGLRenderer({ antialias: false }); r.setSize(innerWidth, innerHeight); d.appendChild(r.domElement);
    const bt = document.createElement('button'); bt.textContent = 'Salta'; bt.style.cssText = 'position:absolute;top:10px;right:10px'; bt.onclick = () => { d.remove(); window.__SALTATA = 1; }; d.appendChild(bt); document.body.appendChild(d);
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 100); sc.add(new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial({ color: 0x33aa66 }))); cam.position.z = 4;
    const giro = () => { if (!window.__SALTATA) { r.render(sc, cam); requestAnimationFrame(giro); } }; giro(); return _VELATI1029; });
  const t0 = Date.now();
  O.chiusa = await pg.waitForFunction(() => !!window.__SALTATA, null, { timeout: 50000, polling: 250 }).then(() => true, () => false); O.ms = Date.now() - t0;
  O.log = await pg.evaluate(() => ((window.__CPM_G3707 || {}).log || []).map(v => v.perche + '/' + v.tasto)); O.ok = O.chiusa && O.log.some(x => /orologio/.test(x)); await pg.close(); } catch (e) { O.err = String(e.message).slice(0, 200); } return O; }
const R = await Promise.all([...SOLO].map(m => m === 'S' ? scena() : m === 'O' ? orologio() : partita(m)));
for (const O of R) console.log(`  ${O.ok ? '✓' : '✗'} ${JSON.stringify(O)}`);
const buono = ROSSO ? R.every(O => !O.err && !O.ok) : R.every(O => O.ok);
console.log(ROSSO ? (buono ? 'PASS [rosso] senza la rete il 3D resta fermo' : 'FAIL [rosso] la rete agisce lo stesso, o la prova non e\' andata') : (buono ? 'PASS [verde] il 3D fermo riparte da solo' : 'FAIL [verde]'));
await b.close(); srv.close(); process.exit(buono ? 0 : 1);
