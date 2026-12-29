#!/usr/bin/env node
/* [giro 3638 · PO-3865] GUARDIANO: dopo un aggiornamento tornano in rete solo i file delle scene davvero cambiati.
   Il sw.js vero, una pagina di prova, 12 file di assets/, l'elenco impronte.json e un server che conta le richieste e risponde dopo 700 ms.
     1. versione A: tutti i file dalla rete;
     2. aggiornamento a B, cambiato solo m0: 1 richiesta sola e m0 arriva nuovo;
     3. aggiornamento a C senza aprire niente, poi a D: 0 richieste (il segno passa di versione in versione);
     4. rete muta dopo l'aggiornamento: i file rimasti uguali si leggono subito;
     5. aggiornamento a E senza elenco sul sito: si richiede tutto (mai un file vecchio creduto buono);
     6. elenco che non risponde (F): l'aggiornamento si installa lo stesso, entro 8 s, e il file cambiato arriva nuovo;
     7. la build del sito scrive l'elenco: ogni file di assets/ pubblicato c'e', con l'impronta giusta (CPM_NO_BUILD3638=1 riusa dist-web/).
     8. il deploy copia l'elenco nel sito e si ferma se manca.
   Uso: npm run impronte-3638 · CPM_ROSSO=1 toglie il confronto dal service worker (tutto torna in rete) e deve fallire 2, 3 e 4. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser } = await import('./lib/harness.mjs');
const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), ROSSO = process.env.CPM_ROSSO === '1', N = 12, imp = b => createHash('sha256').update(b).digest('hex').slice(0, 8);
let SW = fs.readFileSync(path.join(RADICE, 'sw.js'), 'utf8');
if (ROSSO) { const riga = '.then(porta3638, porta3638)'; if (SW.split(riga).length !== 2) { console.log('❌ punto del rosso non trovato in sw.js'); process.exit(2); } SW = SW.replace(riga, ''); }
let byte = 7, tace = false, viste = 0, elenco = 'si';
const file = i => Buffer.alloc(50000, i ? 1 : byte);
const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname, no = { 'Cache-Control': 'no-store' };
  if (u === '/') { r.writeHead(200, { 'Content-Type': 'text/html', ...no }); return r.end('<!doctype html><title>3638</title>prova'); }
  if (u === '/sw.js') { r.writeHead(200, { 'Content-Type': 'text/javascript', ...no }); return r.end(SW); }
  if (u === '/impronte.json') { if (elenco === 'muto') return; if (elenco === 'si') { r.writeHead(200, { 'Content-Type': 'application/json' }); return r.end(JSON.stringify(Object.fromEntries([...Array(N)].map((_, i) => [`assets/m${i}.glb`, imp(file(i))])))); } }
  const m = u.match(/^\/assets\/m(\d+)\.glb$/);
  if (m) { viste++; if (tace) return; const b = file(+m[1]); setTimeout(() => { r.writeHead(200, { 'Content-Type': 'model/gltf-binary', 'Cache-Control': 'public, max-age=0, must-revalidate' }); r.end(b); }, 700); return; }
  r.writeHead(404); r.end(); }).listen(0);
const URLG = `http://localhost:${srv.address().port}/`, b = await launchBrowser(), ctx = await b.newContext({ serviceWorkers: 'allow' }), p = await ctx.newPage(); await p.goto(URLG);
const versione = async v => { const t0 = Date.now(); await p.evaluate(async v => { const r = await navigator.serviceWorker.register('/sw.js?v=' + v, { updateViaCache: 'none' }); await new Promise(res => { const ok = () => { const w = r.active; if (w && w.scriptURL.endsWith('v=' + v) && w.state === 'activated') return res(); setTimeout(ok, 50); }; ok(); }); }, v);
  const ms = Date.now() - t0; await p.goto(URLG); await p.waitForFunction(v => navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL.endsWith('v=' + v), v); return ms; };
const leggi = async () => { viste = 0; const r = await p.evaluate(async n => { const t0 = performance.now(); let ok = 0, b0 = null; for (let i = 0; i < n; i++) { try { const a = new Uint8Array(await (await fetch('/assets/m' + i + '.glb')).arrayBuffer()); if (a.length === 50000) ok++; if (!i) b0 = a[0]; } catch (e) {} } return { ok, b0, ms: Math.round(performance.now() - t0) }; }, N); return { ...r, rete: viste }; };
const esiti = [], dico = (n, ok, r) => { esiti.push(ok); console.log(`  ${ok ? '✓' : '✗'} ${n}: ${JSON.stringify(r)}`); };
await versione('A'); let l = await leggi(); dico('1 prima lettura dalla rete', l.ok === N && l.rete === N, l);
byte = 9; await versione('B'); l = await leggi(); dico('2 aggiornamento con un file cambiato: 1 richiesta, file nuovo', l.ok === N && l.b0 === 9 && l.rete === 1, l);
await versione('C'); await versione('D'); l = await leggi(); dico('3 due aggiornamenti di fila, niente cambiato: 0 richieste', l.ok === N && l.b0 === 9 && l.rete === 0, l);
if (ROSSO) dico('4 rete muta', false, 'nel rosso ogni file aspetta 3 s: non si gioca'); else { await versione('D2'); tace = true; l = await leggi(); tace = false; dico('4 rete muta dopo l\'aggiornamento: subito', l.ok === N && l.ms < 700, l); }
elenco = 'no'; byte = 5; await versione('E'); l = await leggi(); dico('5 sito senza elenco: si richiede tutto', l.ok === N && l.b0 === 5 && l.rete === N, l);
elenco = 'muto'; byte = 3; const ms = await versione('F'); l = await leggi(); dico('6 elenco muto: installato lo stesso', ms < 8000 && l.ok === N && l.b0 === 3, { installato: ms, ...l });
await b.close(); srv.close();
if (!ROSSO) { if (process.env.CPM_NO_BUILD3638 !== '1') execFileSync('node', [path.join(RADICE, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
  const D = path.join(RADICE, 'dist-web'), E = JSON.parse(fs.readFileSync(path.join(D, 'impronte.json'), 'utf8')); let n = 0, male = 0; const giro = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, f.name); if (f.isDirectory()) giro(q); else { n++; if (E[path.relative(D, q).split(path.sep).join('/')] !== imp(fs.readFileSync(q))) male++; } } }; giro(path.join(D, 'assets'));
  dico('7 elenco della build', n > 500 && !male && Object.keys(E).length === n, { file: n, sbagliati: male, kb: Math.round(fs.statSync(path.join(D, 'impronte.json')).size / 1024) }); }
{ const W = fs.readFileSync(path.join(RADICE, '.github/workflows/deploy-pages.yml'), 'utf8'); dico('8 il deploy pubblica l\'elenco', /cp dist-web\/impronte\.json _site\/impronte\.json/.test(W) && /version\.json impronte\.json; do/.test(W), 'copia e controllo'); }
const v = esiti.every(Boolean); console.log(`${v ? '✅' : '❌'} impronte-3638 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(v ? 0 : 1);
