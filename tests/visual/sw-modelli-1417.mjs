#!/usr/bin/env node
/* [giro 1417 · PO-1644] GUARDIANO: i modelli 3D gia' scaricati restano sul telefono DOPO UN AGGIORNAMENTO.
   Il sw.js vero si serve da un server minimo (pagina di prova + assets/finto.glb). Passi:
     1. registra sw.js?v=A, scarica il modello con la rete (finisce nella cache del service worker);
     2. AGGIORNAMENTO: registra sw.js?v=B (l'attivazione cancella le cache delle altre versioni);
     3. SENZA RETE il modello si legge ancora, con gli stessi byte;
     4. RETE CHE TACE (il server non risponde): entro 6 s + margine arriva la copia;
     5. CON LA RETE torna il file pubblicato (versione nuova del modello), non la copia.
   Rosso: CPM_ROSSO1417=1 serve il sw.js della base (git show <base>:sw.js, base = CPM_BASE1417 o 7247269a) e deve fallire al passo 3. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const QUI = path.dirname(fileURLToPath(import.meta.url));
const RADICE = path.resolve(QUI, '../..');
const ROSSO = process.env.CPM_ROSSO1417 === '1';
const SW = ROSSO ? execSync(`git show ${process.env.CPM_BASE1417 || '7247269a'}:sw.js`, { cwd: RADICE }).toString() : fs.readFileSync(path.join(RADICE, 'sw.js'), 'utf8');
let modello = Buffer.alloc(200000, 7), tace = false;
const PAG = '<!doctype html><title>sw1417</title><body>prova</body>';
const srv = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x').pathname;
  if (u === '/' || u === '/index.html') { r.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' }); return r.end(PAG); }
  if (u === '/sw.js') { r.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' }); return r.end(SW); }
  if (u === '/assets/finto.glb') {
    if (tace) return; /* la rete tace: nessuna risposta */
    r.writeHead(200, { 'Content-Type': 'model/gltf-binary', 'Cache-Control': 'public, max-age=0, must-revalidate', 'Content-Length': modello.length }); return r.end(modello);
  }
  r.writeHead(404); r.end();
}).listen(0);
const port = srv.address().port, URLG = `http://localhost:${port}/`;
const b = await launchBrowser();
const ctx = await b.newContext({ serviceWorkers: 'allow' });
const p = await ctx.newPage();
await p.goto(URLG);
const registra = v => p.evaluate(async v => {
  const r = await navigator.serviceWorker.register('/sw.js?v=' + v, { updateViaCache: 'none' });
  await new Promise(res => { const ok = () => { const w = r.active; if (w && w.scriptURL.endsWith('v=' + v) && w.state === 'activated') return res(); setTimeout(ok, 50); }; ok(); });
}, v);
const leggi = (ms = 15000) => p.evaluate(async ms => {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); const t0 = performance.now();
  try { const r = await fetch('/assets/finto.glb', { signal: c.signal, cache: 'no-store' }); const a = new Uint8Array(await r.arrayBuffer()); return { ok: r.ok, n: a.length, b: a[0], ms: Math.round(performance.now() - t0) }; }
  catch (e) { return { ok: false, err: String(e), ms: Math.round(performance.now() - t0) }; } finally { clearTimeout(t); }
}, ms);
const esiti = [];
await registra('A'); await p.reload(); await p.waitForFunction(() => !!navigator.serviceWorker.controller);
const l1 = await leggi(); await sleep(800);
esiti.push(['1 prima lettura con la rete', l1.ok && l1.n === 200000 && l1.b === 7, JSON.stringify(l1)]);
await registra('B'); await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL.endsWith('v=B'));
const cache = await p.evaluate(() => caches.keys());
await ctx.setOffline(true);
const l3 = await leggi();
esiti.push(['3 dopo l\'aggiornamento, senza rete', l3.ok && l3.n === 200000 && l3.b === 7, JSON.stringify(l3) + ' cache ' + JSON.stringify(cache)]);
await ctx.setOffline(false);
if (!ROSSO) {
  tace = true; const l4 = await leggi(12000); tace = false;
  esiti.push(['4 rete che tace: copia entro 8 s', l4.ok && l4.n === 200000 && l4.ms < 8000, JSON.stringify(l4)]);
  modello = Buffer.alloc(150000, 9); const l5 = await leggi();
  esiti.push(['5 con la rete il file pubblicato', l5.ok && l5.n === 150000 && l5.b === 9, JSON.stringify(l5)]);
}
await b.close(); srv.close();
for (const [n, ok, d] of esiti) console.log(`${ok ? '✓' : '✗'} ${n}: ${d}`);
const verde = esiti.every(e => e[1]);
console.log(`braccio ${ROSSO ? 'ROSSO (sw.js della base)' : 'VERDE'} · ${verde ? '✅ modelli presenti dopo l\'aggiornamento' : '❌ modello perso o vecchio'}`);
process.exit(verde ? 0 : 1);
