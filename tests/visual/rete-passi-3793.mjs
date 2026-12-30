#!/usr/bin/env node
/* [giro 3793 · PO-4020] GUARDIANO — UNA SCENA 3D FERMA A PIU' PASSI SI SBLOCCA TUTTA, NON SOLO DI UN PASSO.
   S · «Avanti →» e «Salta» insieme, come nella presentazione alla squadra: la rete tocca «Salta» e la scena si chiude
   A · solo «Avanti →», tre passi sulla stessa scena ferma: la rete ritocca finche' la scena si chiude
   Uso: npm run rete-passi-3793 · CPM_ROSSO=1 (__CPM_NO_G3793): un passo solo, poi resta ferma */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser();
async function prova(salta) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(pg);
  await pg.addInitScript(r => { window.__CPM_RETE3707 = 1; if (r) window.__CPM_NO_G3793 = 1; }, ROSSO);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction(() => typeof THREE !== 'undefined' && THREE.WebGLRenderer && THREE.WebGLRenderer.__v1029, null, { timeout: 60000 });
  await pg.evaluate(salta => { window.__TOCCHI = []; let passo = 0; const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; const chiudi = () => { d.remove(); window.__CHIUSA = 1; };
    const r = new THREE.WebGLRenderer({ antialias: false }); r.setSize(innerWidth, innerHeight); d.appendChild(r.domElement); let i = 0;
    const tasto = (t, f) => { const x = document.createElement('button'); x.textContent = t; x.style.cssText = `position:absolute;top:10px;left:${10 + i++ * 120}px`; x.onclick = () => { window.__TOCCHI.push(t); f(); }; d.appendChild(x); };
    tasto('Avanti →', () => { if (++passo >= 3) chiudi(); }); if (salta) tasto('Salta', chiudi); document.body.appendChild(d);
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 100); sc.add(new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial({ color: 0x3366ff }))); cam.position.z = 4;
    let n = 0; const giro = () => { if (n++ < 60) { r.render(sc, cam); requestAnimationFrame(giro); } }; giro(); }, salta);
  const t0 = Date.now(), chiusa = await pg.waitForFunction(() => !!window.__CHIUSA, null, { timeout: 50000, polling: 250 }).then(() => true, () => false);
  const T = await pg.evaluate(() => window.__TOCCHI); await pg.context().close(); return { chiusa, ms: Date.now() - t0, T }; }
let ec = 0; for (const [nome, salta] of [['S', true], ['A', false]]) try { const o = await prova(salta);
  const ok = ROSSO ? !o.chiusa && o.T.length === 1 : o.chiusa && (salta ? o.T.join() === 'Salta' : o.T.length === 3); if (!ok) ec = 1;
  console.log(`  ${ok ? '✓' : '✗'} ${nome} ${o.chiusa ? 'chiusa dopo ' + (o.ms / 1000).toFixed(1) + ' s' : 'ancora aperta dopo 50 s'}, tocchi: ${o.T.join(' · ') || 'nessuno'}`); } catch (e) { ec = 1; console.log(`  ✗ ${nome} errore: ${String(e.message).slice(0, 200)}`); }
console.log(ROSSO ? (ec ? 'FAIL [rosso]' : 'PASS [rosso] com\'era: un passo solo, poi ferma') : ec ? 'FAIL [verde]' : 'PASS [verde] la scena ferma si sblocca tutta');
await b.close(); srv.close(); process.exit(ec);
