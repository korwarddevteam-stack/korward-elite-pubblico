#!/usr/bin/env node
/* [giro 1466 · PO-1693] GUARDIANO: IL RIEPILOGO «📊 Misura» DICE QUANTO COSTA LA COMPILAZIONE GRAFICA (Misura1075, src/19).
   Il filo fermo piu' lungo all'avvio (prova del primo fotogramma, giro 1463) e al rientro (sala stampa, giro 1465) e' la compilazione
   dei programmi dentro renderer.render; sul banco la scheda e' simulata, quindi la misura la registra sul telefono vero.
   verde: Opzioni › «📊 Misura» acceso; una scena con due materiali diversi disegnata due volte compare nella riga
          «compilazione grafica: scena 3D 2 programmi in 1 fotogrammi …» (il secondo fotogramma non compila e non conta); i pixel
          disegnati sono gli stessi della stessa scena disegnata con la misura spenta; nessun errore di pagina.
   rosso (CPM_PROVA_ROSSO=1 → window.__CPM_NO_G1466): niente programmi nella riga, il guardiano deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node compila-1466.mjs */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apri, opzioni } from './misura-234.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const { page, cdp, errs } = await apri(b, port, 412, { h: 915, flags: ROSSO ? ['__CPM_NO_G1466'] : [] });
const op = await opzioni(page, cdp);
const tocca = () => page.evaluate(() => { const t = document.querySelector('[data-cpm="misura1250-tasto"]'); if (!t) return false; t.scrollIntoView({ block: 'center' }); t.click(); return true; });
const disegna = () => page.evaluate(() => { const T = window.THREE; const c = document.createElement('canvas'); c.width = c.height = 16;
  const r = new T.WebGLRenderer({ canvas: c, preserveDrawingBuffer: true }); const sc = new T.Scene(); const cam = new T.PerspectiveCamera(50, 1, 0.1, 10); cam.position.z = 3;
  sc.add(new T.AmbientLight(0xffffff, 0.6)); const a = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial({ color: 0x33aa77 })); a.position.x = -0.6; sc.add(a);
  const m = new T.Mesh(new T.SphereGeometry(0.5, 8, 6), new T.MeshBasicMaterial({ color: 0xaa3344 })); m.position.x = 0.6; sc.add(m);
  r.render(sc, cam); r.render(sc, cam); const g = r.getContext(); const u = new Uint8Array(16 * 16 * 4); g.readPixels(0, 0, 16, 16, g.RGBA, g.UNSIGNED_BYTE, u);
  let h = 0; for (let i = 0; i < u.length; i++) h = (h * 31 + u[i]) >>> 0; const np = r.info.programs.length; r.dispose(); return h + ':' + np; });
const prima = await disegna();
const card = await tocca();
let acceso = false; for (let i = 0; i < 8 && card; i++) { await sleep(500); if (await page.$('#m1075b')) { acceso = true; break; } }
const durante = await disegna(); await sleep(300);
const testo = await page.evaluate(() => { const M = window.__CPM_M1075; return M && M.testo ? M.testo() : ''; });
const riga = (testo.split('\n').find(l => l.startsWith('compilazione grafica:')) || '');
const okRiga = /scena 3D 2 programmi in 1 fotogrammi, totale [\d.]+ s, max \d+ ms/.test(riga);
const spento = card && await tocca(); await sleep(800);
await b.close(); srv.close();
console.log(`opzioni ${op.aperta} · acceso ${acceso} · riga «${riga}» · pixel uguali ${prima === durante} (${prima} / ${durante})${errs.length ? ' · ERR ' + errs.join(' | ') : ''}`);
const ok = op.aperta && card && acceso && okRiga && prima === durante && spento && !errs.length;
if (ROSSO) { if (!ok && !/programmi/.test(riga)) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza il giro 1466 il riepilogo non dice la compilazione grafica'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'}`); process.exit(ok ? 0 : 1);
