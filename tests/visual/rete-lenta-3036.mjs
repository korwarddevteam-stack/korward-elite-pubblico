#!/usr/bin/env node
/* [giro 3036 · PO-3263] GUARDIANO: un modello gia' controllato da questa versione si legge dal telefono, senza tornare in rete.
   Il sw.js vero, una pagina di prova, 12 file di assets/ e un server che conta le richieste e risponde dopo 700 ms (poco campo).
     1. versione A, prima lettura: tutti i file dalla rete;
     2. pagina riaperta, stessa versione: 0 richieste al server, 12 file in meno di 700 ms;
     3. rete muta, stessa versione: come sopra;
     4. AGGIORNAMENTO a B con un file cambiato: arriva il file nuovo, non la copia;
     5. pagina riaperta sotto B: 0 richieste e il file nuovo;
     6. chi pretende la rete (cache no-store) la ottiene.
   Rosso: CPM_ROSSO3036=1 serve il sw.js di prima (git show e2a3f317:sw.js) e deve fallire ai passi 2, 3 e 5. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser, sleep } = await import('./lib/harness.mjs');
const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), ROSSO = process.env.CPM_ROSSO3036 === '1', N = 12;
let prima; if (ROSSO) { try { prima = execSync('git show e2a3f317:sw.js', { cwd: RADICE, stdio: ['ignore', 'pipe', 'ignore'] }).toString(); } catch (e) { /* clone corto: lo stesso codice senza la scorciatoia e con l'attesa di prima */
  prima = fs.readFileSync(path.join(RADICE, 'sw.js'), 'utf8').replace('pronto3036(req).then(gia', 'Promise.resolve(null).then(gia').replace('}, 3000);', '}, 6000);'); } }
const SW = ROSSO ? prima : fs.readFileSync(path.join(RADICE, 'sw.js'), 'utf8');
let byte = 7, tace = false, viste = 0;
const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname;
  if (u === '/') { r.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' }); return r.end('<!doctype html><title>3036</title>prova'); }
  if (u === '/sw.js') { r.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' }); return r.end(SW); }
  if (/^\/assets\/m\d+\.glb$/.test(u)) { viste++; if (tace) return; const b = Buffer.alloc(50000, u === '/assets/m0.glb' ? byte : 1); setTimeout(() => { r.writeHead(200, { 'Content-Type': 'model/gltf-binary', 'Cache-Control': 'public, max-age=0, must-revalidate' }); r.end(b); }, 700); return; }
  r.writeHead(404); r.end(); }).listen(0);
const URLG = `http://localhost:${srv.address().port}/`, b = await launchBrowser(), ctx = await b.newContext({ serviceWorkers: 'allow' }), p = await ctx.newPage(); await p.goto(URLG);
const versione = async v => { await p.evaluate(async v => { const r = await navigator.serviceWorker.register('/sw.js?v=' + v, { updateViaCache: 'none' }); await new Promise(res => { const ok = () => { const w = r.active; if (w && w.scriptURL.endsWith('v=' + v) && w.state === 'activated') return res(); setTimeout(ok, 50); }; ok(); }); }, v);
  await p.goto(URLG); await p.waitForFunction(v => navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL.endsWith('v=' + v), v); };
/* in fila, come le catene di una scena (modello, poi clip, poi trame) */
const leggi = async (cache = 'default') => { viste = 0; const r = await p.evaluate(async ([n, cache]) => { const t0 = performance.now(); let ok = 0, b0 = null; for (let i = 0; i < n; i++) { try { const r = await fetch('/assets/m' + i + '.glb', { cache }); const a = new Uint8Array(await r.arrayBuffer()); if (r.ok && a.length === 50000) ok++; if (!i) b0 = a[0]; } catch (e) {} } return { ok, b0, ms: Math.round(performance.now() - t0) }; }, [N, cache]); await sleep(500); return { ...r, rete: viste }; };
const esiti = [], dico = (n, ok, r) => esiti.push([n, ok, JSON.stringify(r)]);
await versione('A'); let l = await leggi(); dico('1 prima lettura dalla rete', l.ok === N && l.rete === N, l);
await p.goto(URLG); l = await leggi(); dico('2 riaperta, stessa versione: niente rete', l.ok === N && l.rete === 0 && l.ms < 700, l);
tace = true; if (ROSSO) { esiti.push(['3 rete muta', false, 'nel rosso ogni file aspetta 6 s: non si gioca']); } else { l = await leggi(); dico('3 rete muta: niente attesa', l.ok === N && l.ms < 700, l); } tace = false;
byte = 9; await versione('B'); l = await leggi(); dico('4 dopo un aggiornamento il file nuovo', l.ok === N && l.b0 === 9 && l.rete === N, l);
await p.goto(URLG); l = await leggi(); dico('5 riaperta sotto la versione nuova: niente rete, file nuovo', l.ok === N && l.b0 === 9 && l.rete === 0, l);
l = await leggi('no-store'); dico('6 chi pretende la rete la ottiene', l.ok === N && l.rete === N, l);
await b.close(); srv.close();
for (const [n, ok, d] of esiti) console.log(`${ok ? '✓' : '✗'} ${n}: ${d}`);
const verde = esiti.every(e => e[1]); console.log(`${ROSSO ? 'ROSSO (service worker di prima)' : 'VERDE'} · ${verde ? '✅ i modelli gia\' controllati non tornano in rete' : '❌ i modelli gia\' scaricati si richiedono di nuovo'}`); process.exit(verde ? 0 : 1);
