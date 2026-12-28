#!/usr/bin/env node
/* [giro 3399 · PO-3626] LA PRIMA SCENA 3D NON SCARICA I RITRATTI ORIGINALI DEI CAPELLI (5 MB in due file) PER FARE UNA MASCHERA DA 256 PUNTI.
     A  i pesi: aperta la firma del contratto da una pagina nuova, nessun file di hair-colors/source-textures; totale scaricato dagli asset sotto 6 MB;
     B  la maschera e' la stessa: al massimo lo 0,5% dei punti diversi da quella fatta con gli originali, stessa quota di capelli (entro 0,002).
   ROSSO (__CPM_NO_G3399): tornano i due PNG, piu' di 4 MB. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(), b = await launchBrowser(), ROOT = new URL('../../', import.meta.url).pathname; let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function braccio(rosso) {
  const p = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage(), F = new Map(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  p.on('request', r => { const u = decodeURIComponent(new URL(r.url()).pathname); if (u.includes('/assets/')) try { F.set(u, fs.statSync(ROOT + u).size); } catch (e) { F.set(u, 0); } });
  await p.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1 }); if (r) window.__CPM_NO_G3399 = 1; }, rosso);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); F.clear();
  await p.evaluate(() => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); const f = () => {};
    ReactDOM.createRoot(el).render(React.createElement(FirmaStage1019, { club: CLUBS[0], tipo: 'trasferimento', avatarId: 3, heroNum: 9, nome: 'Marco Ferrante', onDone: f, onClose: f, onFine: f })); });
  await p.waitForFunction(() => _MASC240.stato >= 2, null, { timeout: 80000 }).catch(() => {}); await p.waitForFunction(() => !_veloAttivo1029(), null, { timeout: 30000 }).catch(() => {}); await sleep(500);
  const m = await p.evaluate(() => { if (_MASC240.stato !== 2) return null; const c = _MASC240.u.value.image, d = c.getContext('2d').getImageData(0, 0, 256, 256).data; let s = ''; for (let i = 0; i < d.length; i += 4) s += d[i] ? '1' : '0'; return { cap: _MASC240.cap, s }; });
  await p.context().close(); const L = [...F], kb = L.reduce((a, x) => a + x[1], 0) / 1024; return { m, err, mb: +(kb / 1024).toFixed(1), png: L.filter(x => x[0].includes('/source-textures/')).map(x => x[0].split('/').pop()) }; }
try { const [V, R] = await Promise.all([braccio(false), braccio(true)]);
  console.log(`A · verde ${V.mb} MB, originali ${V.png.length} · rosso ${R.mb} MB, originali ${R.png.length}`);
  if (V.png.length) no('A: scaricati ' + V.png); if (!(V.mb > 1 && V.mb < 6)) no('A: peso ' + V.mb + ' MB'); if (R.png.length !== 2 || R.mb - V.mb < 4) no('rosso: non tornano gli originali');
  if (!V.m || !R.m) no('B: non giudicato, maschera mai pronta'); else { let d = 0; for (let i = 0; i < V.m.s.length; i++) if (V.m.s[i] !== R.m.s[i]) d++; console.log(`B · punti diversi ${d} su 65536 · capelli ${V.m.cap} e ${R.m.cap}`); if (d > 327 || Math.abs(V.m.cap - R.m.cap) > 0.002 || !(V.m.cap > 0.02)) no('B: maschera diversa'); }
  if (V.err.length) no('errori di pagina: ' + V.err[0]);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'capelli-leggeri-3399: VERDE · rosso come atteso' : 'capelli-leggeri-3399: ROSSO'); process.exit(ok ? 0 : 1);
