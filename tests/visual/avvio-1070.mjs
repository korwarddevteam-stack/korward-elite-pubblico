/* [giro 1070 — PO-1300, numeri provvisori] GUARDIANO avvio-1070: L'APP SI RIAPRE SENZA RISCARICARE NE' RICOMPILARE IL GIOCO.
   Misurato sul banco (CPU 4x, rete simulata 10 Mbit/s + 80 ms, service worker gia' installato, PROCESSO NUOVO come un telefono
   che riapre l'app): con la pagina unica di prima ogni apertura scaricava 19,8 MB (la pagina da 9,9 MB DUE volte: network-first
   + l'elenco cpm-cache arrivato prima della copia in cache) e la home arrivava a ~3,1 s; con librerie e gioco in file esterni a
   nome d'impronta (tools/build-dist.mjs --web) serviti dalla cache (sw.js, ramo 1070) 0,5 MB e ~0,45 s.
   Giudica, su N_FREDDI aperture a freddo dopo due visite di preparazione:
   (1) la home («Nuova carriera») arriva; (2) nessuna richiesta di rete per lib-/app-<impronta>.js (li serve la cache);
   (3) la pagina chiesta UNA volta per apertura; (4) byte scaricati per apertura <= SOGLIA_BYTE; (5) zero errori di pagina.
   Il tempo fino alla home si stampa (non si giudica: dipende dalla macchina; i byte e le richieste no).
   Prova del rosso: CPM_PROVA_ROSSO=1 costruisce la pagina unica di prima (CPM_DIST_INLINE=1) e DEVE vedere (4): esce 0 se la
   prova riesce. Uscita: 0 verde, 1 rosso, 2 non giudicato (= rosso). */
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const N_FREDDI = 3, SOGLIA_BYTE = 2 * 1024 * 1024, KBPS = 10000, RTT = 80;
const braccio = ROSSO ? 'ROSSO (pagina unica, CPM_DIST_INLINE=1)' : 'VERDE';
const fine = (code, msg) => { console.log(`\n[avvio-1070] braccio ${braccio} · ${msg}`); process.exit(code); };

const DIR = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'avvio1070-')), 'sito');
if (!process.env.CPM_AVVIO1070_NOBUILD) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore', env: { ...process.env, ...(ROSSO ? { CPM_DIST_INLINE: '1' } : {}) } });
const SRC = path.join(ROOT, 'dist-web');
if (!fs.existsSync(path.join(SRC, 'index.html'))) fine(2, 'NON GIUDICATO: manca dist-web/index.html');
fs.cpSync(SRC, DIR, { recursive: true });
/* il rosso non lascia dist-web nella forma vecchia: la cartella costruita e' gia' copiata, si ricostruisce subito quella vera */
if (ROSSO && !process.env.CPM_AVVIO1070_NOBUILD) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
const esterni = fs.readdirSync(DIR).filter(f => /^(app|lib)-[0-9a-f]{12}\.js$/.test(f));
console.log(`cartella: index.html ${(fs.statSync(path.join(DIR, 'index.html')).size / 1048576).toFixed(2)} MB · esterni ${esterni.join(', ') || 'nessuno'}`);

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
let conto = null;
/* rete lenta dentro il server: il service worker scarica fuori dalla pagina, un'emulazione di rete della pagina non lo rallenterebbe */
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const fp = path.join(DIR, p); if (!fp.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (e, b) => setTimeout(() => {
    if (e) { res.writeHead(404); return res.end(); }
    if (conto) { conto.byte += b.length; conto.url.push(p); if (process.env.CPM_DEBUG1070 && p==='/index.html') console.log('  req', req.url, req.headers['sec-fetch-mode'], req.headers['sec-fetch-dest'], req.headers['cache-control']||'', req.headers['service-worker']||''); }
    res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream', 'cache-control': 'public, max-age=0, must-revalidate' });
    const eff = /\.(html|js)$/.test(fp) ? b.length / 4 : b.length; /* testo compresso ~1/4 come brotli del sito */
    const step = 64 * 1024, n = Math.max(1, Math.ceil(b.length / step)), pausa = eff * 8 / KBPS / n; let off = 0;
    const manda = () => { if (off >= b.length) return res.end(); res.write(b.subarray(off, off + step)); off += step; setTimeout(manda, pausa); }; manda();
  }, RTT));
});
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;

const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'avvio1070-prof-'));
const lancia = async () => {
  const c = await chromium.launchPersistentContext(prof, { headless: true, viewport: { width: 412, height: 915 }, args: ['--no-sandbox'], ...(process.env.CPM_CHROME ? { executablePath: process.env.CPM_CHROME } : {}) });
  await c.addInitScript(() => { let h; Object.defineProperty(window, '_hide', { configurable: true, get() { return h; }, set(f) { h = function () { if (!window.__T1070) window.__T1070 = performance.now(); return f.apply(this, arguments); }; } }); });
  return c;
};
const apri = async (c) => {
  const page = c.pages()[0] || await c.newPage(); const err = [];
  page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  const cdp = await c.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  conto = { byte: 0, url: [] };
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load', timeout: 240000 });
  const home = await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /nuova carriera/i.test(b.textContent || '')), null, { timeout: 120000, polling: 100 }).then(() => true).catch(() => false);
  const t = await page.evaluate(() => Math.round(window.__T1070 || -1));
  const sw = await page.evaluate(() => !!navigator.serviceWorker.controller);
  return { page, home, t, sw, err, byte: conto.byte, url: conto.url.slice() };
};

const issues = [];
try {
  let c = await lancia();
  let a = await apri(c); await a.page.waitForTimeout(8000);
  await a.page.reload({ waitUntil: 'load' }); await a.page.waitForTimeout(8000); await c.close();
  const freddi = [];
  for (let i = 0; i < N_FREDDI; i++) {
    c = await lancia(); a = await apri(c); await c.close();
    const doc = a.url.filter(u => u === '/index.html').length, js = a.url.filter(u => /\/(app|lib)-[0-9a-f]{12}\.js$/.test(u));
    console.log(`apertura a freddo ${i + 1}: home ${a.home ? a.t + ' ms' : 'NON RAGGIUNTA'} · byte ${(a.byte / 1048576).toFixed(2)} MB · pagina chiesta ${doc} · script esterni dalla rete ${js.length} · SW ${a.sw} · richieste ${a.url.join(' ')}`);
    if (!a.home) issues.push(`apertura ${i + 1}: home non raggiunta`);
    if (!a.sw) issues.push(`apertura ${i + 1}: service worker non in controllo (preparazione non riuscita)`);
    if (js.length) issues.push(`apertura ${i + 1}: script esterni riscaricati ${js.join(' ')}`);
    if (doc !== 1) issues.push(`apertura ${i + 1}: pagina chiesta ${doc} volte (attesa 1)`);
    if (a.byte > SOGLIA_BYTE) issues.push(`apertura ${i + 1}: ${(a.byte / 1048576).toFixed(2)} MB scaricati > ${(SOGLIA_BYTE / 1048576).toFixed(0)} MB`);
    if (a.err.length) issues.push(`apertura ${i + 1}: errori di pagina ${a.err.slice(0, 2).join(' | ')}`);
    freddi.push(a.t);
  }
  const med = [...freddi].sort((x, y) => x - y)[freddi.length >> 1];
  console.log(`tempo fino alla home a freddo (stampato, non giudicato): mediana ${med} ms`);
} catch (e) { srv.close(); fine(2, 'NON GIUDICATO: ' + e.message.slice(0, 200)); }
srv.close();
if (issues.length) issues.forEach(x => console.log('  ✗ ' + x));
if (ROSSO) fine(issues.length ? 0 : 1, issues.length ? `PROVA DEL ROSSO RIUSCITA: la pagina unica di prima e' vista (${issues.length} rilievi)` : 'PROVA DEL ROSSO FALLITA: la pagina unica passa come verde');
if (issues.length) fine(1, `ROSSO (${issues.length})`);
fine(0, 'VERDE');
