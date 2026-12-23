#!/usr/bin/env node
/* [giro 1461 · PO-1688] GUARDIANO: IL RIEPILOGO «📊 Misura» DICE QUANTO COSTANO LE LETTURE DI PIXEL (Misura1250/1075, src/19).
   Col Chrome 161 simulato del runner la PRIMA getImageData da una tela della scheda grafica costa ~2 s (giro 1424, tocco-720 PREP):
   prima di toccare il gioco va letta sul telefono vero, quindi la misura la registra.
   verde: Opzioni › «📊 Misura» acceso; una tela 2D letta (getImageData) e una tela 3D letta (readPixels) compaiono nella riga
          «letture di pixel: tela 2D prima N ms (menu) · 1 volte … · 3D prima N ms … · 1 volte …»; i pixel letti sono gli stessi
          senza misura; spenta la misura le funzioni originali tornano al loro posto; nessun errore di pagina.
   rosso (CPM_PROVA_ROSSO=1 → window.__CPM_NO_G1461): niente riga, il guardiano deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node pixel-1461.mjs */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apri, opzioni } from './misura-234.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const { page, cdp, errs } = await apri(b, port, 412, { h: 915, flags: ROSSO ? ['__CPM_NO_G1461'] : [] });
const op = await opzioni(page, cdp);
const tocca = () => page.evaluate(() => { const t = document.querySelector('[data-cpm="misura1250-tasto"]'); if (!t) return false; t.scrollIntoView({ block: 'center' }); t.click(); return true; });
const leggi = () => page.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'); x.fillStyle = '#3a7'; x.fillRect(0, 0, 4, 4);
  const p2 = Array.from(x.getImageData(0, 0, 4, 4).data.slice(0, 4));
  const g = document.createElement('canvas').getContext('webgl'); let p3 = null; if (g) { g.clearColor(0.2, 0.4, 0.6, 1); g.clear(g.COLOR_BUFFER_BIT); const u = new Uint8Array(4); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, u); p3 = Array.from(u); }
  return JSON.stringify([p2, p3]); });
const prima = await leggi();
const card = await tocca();
let acceso = false; for (let i = 0; i < 8 && card; i++) { await sleep(500); if (await page.$('#m1075b')) { acceso = true; break; } }
const durante = await leggi(); await sleep(300);
const testo = await page.evaluate(() => { const M = window.__CPM_M1075; return M && M.testo ? M.testo() : ''; });
const riga = (testo.split('\n').find(l => l.startsWith('letture di pixel:')) || '');
const okRiga = /tela 2D prima \d+ ms \([^)]+\) · 1 volte, max \d+ ms/.test(riga) && /3D prima \d+ ms \([^)]+\) · 1 volte/.test(riga);
const spento = card && await tocca(); await sleep(800);
const rimesse = await page.evaluate(() => !CanvasRenderingContext2D.prototype.getImageData.__m1461 && !WebGLRenderingContext.prototype.readPixels.__m1461);
await b.close(); srv.close();
console.log(`opzioni ${op.aperta} · acceso ${acceso} · riga «${riga}» · pixel uguali ${prima === durante} (${prima}) · originali rimesse ${rimesse}${errs.length ? ' · ERR ' + errs.join(' | ') : ''}`);
const ok = op.aperta && card && acceso && okRiga && prima === durante && spento && rimesse && !errs.length;
if (ROSSO) { if (!ok && !riga) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza il giro 1461 il riepilogo non dice le letture di pixel'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'}`); process.exit(ok ? 0 : 1);
