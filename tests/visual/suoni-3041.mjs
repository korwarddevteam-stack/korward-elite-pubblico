// [giro 3041 · PO-3268, Antonio 26/12 «spingi sulle ottimizzazioni»] I SUONI NON SI RISCARICANO A OGNI VERSIONE.
//   Prima i 70 file audio (3 MB) stavano nella cache del service worker che porta la versione nel nome: a ogni aggiornamento la cache
//   veniva cancellata e l'install li riscaricava tutti. Ora stanno nella cache dei modelli (giro 1417). Il guardiano serve il sito
//   costruito, apre la versione 1 (service worker installato, suoni in cache), poi fa arrivare un service worker di versione nuova
//   e conta i file audio chiesti alla rete durante l'aggiornamento: devono essere zero, e i 70 suoni devono restare in cache.
//   Rosso: CPM_ROSSO=1 serve il sw.js della base (git show <base>:sw.js, base = CPM_BASE3041 o dd331872): li riscarica, e il guardiano
//   deve vederlo (allora esce 0). Il sito si costruisce prima (CPM_NO_BUILD3041=1 per saltare).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { execFileSync, execSync } from 'node:child_process';
import { chromium } from 'playwright';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..'), DIR = path.join(ROOT, 'dist-web');
const ROSSO = process.env.CPM_ROSSO === '1';
if (!process.env.CPM_NO_BUILD3041) execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
const SW = ROSSO ? execSync(`git show ${process.env.CPM_BASE3041 || 'dd331872'}:sw.js`, { cwd: ROOT }).toString() : fs.readFileSync(path.join(DIR, 'sw.js'), 'utf8');
const NAUDIO = ((/const AUDIO149 = \[(.*?)\];/.exec(SW) || [])[1] || '').split(',').filter(Boolean).length;
const M = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.glb': 'model/gltf-binary' };
let ogg = 0;
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  if (p === '/sw.js') { r.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-cache' }); r.end(SW); return; }
  const f = path.join(DIR, p); if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (/\.ogg$/.test(p)) ogg++;
  r.writeHead(200, { 'content-type': M[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(fs.readFileSync(f));
}).listen(0); const URLB = `http://localhost:${srv.address().port}/`;
const browser = await chromium.launch({ executablePath: process.env.CPM_CHROME || '/opt/pw-browsers/chromium' });
const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'allow' }); const pg = await ctx.newPage(); const err = [];
pg.on('pageerror', e => err.push(e.message.slice(0, 160)));
// la versione del service worker la decide la sonda: «-1» poi «-2» in coda all'indirizzo di registrazione (stesso effetto di un rilascio)
await pg.addInitScript(() => { try { const sw = navigator.serviceWorker, reg = sw.register.bind(sw); sw.register = (u, o) => reg(String(u) + '-' + (localStorage.getItem('fase3041') || '1'), o); } catch (_e) {} });
const suoni = () => pg.evaluate(async () => { if (typeof caches === 'undefined') return -1; const s = new Set(); for (const k of await caches.keys()) { const c = await caches.open(k); for (const r of await c.keys()) if (/\.ogg$/.test(r.url)) s.add(r.url); } return s.size; });
const attivo = () => pg.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return r && r.active ? r.active.scriptURL : ''; });
await pg.goto(URLB, { waitUntil: 'load' }); await pg.waitForFunction(() => /Nuova carriera|Continua/.test(document.body.innerText), null, { timeout: 60000 });
let n1 = 0; for (let i = 0; i < 60 && (n1 < NAUDIO || !/-1$/.test(await attivo())); i++) { await pg.waitForTimeout(500); n1 = await suoni(); }
const ogg1 = ogg; ogg = 0;
await pg.evaluate(() => localStorage.setItem('fase3041', '2')); await pg.reload({ waitUntil: 'load' });
let a2 = ''; for (let i = 0; i < 60 && !/-2$/.test(a2); i++) { await pg.waitForTimeout(500); a2 = await attivo(); }
await pg.waitForTimeout(1500); const ogg2 = ogg;
await pg.waitForTimeout(1000); const n3 = await suoni();/* dopo l'activate del service worker nuovo (la cache della versione 1 e' gia' cancellata) */
await browser.close(); srv.close();
const ok = NAUDIO >= 60 && n1 >= NAUDIO && /-2$/.test(a2) && ogg2 === 0 && n3 >= NAUDIO && !err.length;
console.log(`${ok ? '✓' : '✗'} suoni nel registro ${NAUDIO} · prima apertura: in cache ${n1}, chiesti ${ogg1} · aggiornamento (service worker nuovo attivo ${/-2$/.test(a2)}): suoni chiesti alla rete ${ogg2} · dopo l'aggiornamento suoni in cache ${n3} · errori ${err.length}${err.length ? ' (' + err[0] + ')' : ''}`);
if (ROSSO) { console.log(ok ? 'braccio rosso (sw.js della base): VERDE — il guardiano non vede la differenza' : 'braccio rosso (sw.js della base): ROSSO come atteso'); process.exit(ok ? 1 : 0); }
console.log(ok ? 'braccio verde: VERDE' : 'braccio verde: ROSSO'); process.exit(ok ? 0 : 1);
