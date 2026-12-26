// [giro 3039 · PO-3266, Antonio 26/12 «spingi sulle ottimizzazioni»] IL CODICE DELLE SCENE 3D ARRIVA DOPO LA HOME.
//   tools/build-dist.mjs --web divide il gioco in app1 (Home) e app2 (src/12, 15, 16 meno cio' che app1 usa). Misurato con la sonda
//   della prima apertura (400 KB/s, CPU x4): Home a freddo 9,7 -> 5,4 s. Questo guardiano costruisce il sito e controlla:
//   A  i due file ci sono, la pagina nomina solo app1, app1 sul filo <= 1,45 MB, service worker e pubblicazione li prendono;
//   B  con app2 TRATTENUTO la Home arriva senza errori (nessun ReferenceError: tutto cio' che la Home usa sta in app1);
//   C  un componente di app2 chiesto prima del suo arrivo mostra l'attesa e diventa quello vero all'arrivo;
//   D  se la prima richiesta di app2 cade, app1 la ripete e app2 arriva.
//   Rosso: CPM_ROSSO=1 costruisce il sito con CPM_NO_G3039=1 (un file solo, come prima) e deve vederlo rosso (allora esce 0).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..'), DIR = path.join(ROOT, 'dist-web');
const ROSSO = process.env.CPM_ROSSO === '1';
const costruisci = rosso => execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, env: { ...process.env, ...(rosso ? { CPM_NO_G3039: '1' } : {}) }, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
if (!process.env.CPM_NO_BUILD3039) costruisci(ROSSO);
const esiti = []; const g = (k, ok, msg) => { esiti.push([k, ok]); console.log(`${ok ? '✓' : '✗'} ${k} ${msg}`); };
const files = fs.readdirSync(DIR); const a1 = files.find(f => /^app1-[0-9a-f]{12}\.js$/.test(f)), a2 = files.find(f => /^app2-[0-9a-f]{12}\.js$/.test(f));
const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
const gz = f => zlib.gzipSync(fs.readFileSync(path.join(DIR, f)), { level: 6 }).length;
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), dep = fs.readFileSync(path.join(ROOT, '.github/workflows/deploy-pages.yml'), 'utf8');
const swRe = (/\/\((app[^)]*\|lib)\)-\[0-9a-f\]\{12\}\\\.js\$/.exec(sw) || [])[0];
let swOk = false; try { const re = new RegExp(swRe.slice(1, -1)); swOk = !!(a1 && a2 && re.test('/' + a1) && re.test('/' + a2)); } catch (_e) {}
g('A', !!(a1 && a2 && html.includes(a1) && !html.includes(a2) && gz(a1) <= 1450000 && swOk && /dist-web\/app\*-\*\.js/.test(dep) && fs.readFileSync(path.join(DIR, a1), 'utf8').includes(a2)),
  `file ${a1 || '-'} ${a1 ? (gz(a1) / 1e6).toFixed(2) + ' MB' : ''} + ${a2 || '-'} ${a2 ? (gz(a2) / 1e6).toFixed(2) + ' MB' : ''} · pagina nomina solo app1 ${!!(a1 && html.includes(a1) && !(a2 && html.includes(a2)))} · service worker ${swOk} · pubblicazione ${/dist-web\/app\*-\*\.js/.test(dep)}`);
const M = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
let tieni = true, cadute = 0, CADUTE = 0, richieste2 = 0; const attesi = [];
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(DIR, p);
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  const via = () => { r.writeHead(200, { 'content-type': M[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(fs.readFileSync(f)); };
  if (/\/app2-/.test(p)) { richieste2++; if (cadute < CADUTE) { cadute++; r.destroy(); return; } if (tieni) { attesi.push(via); return; } }
  via();
}).listen(0); const PORT = srv.address().port;
const browser = await chromium.launch({ executablePath: process.env.CPM_CHROME || '/opt/pw-browsers/chromium' });
async function apri() {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'block' }); const pg = await ctx.newPage(); const err = [];
  pg.on('pageerror', e => err.push(e.message.slice(0, 160))); pg.on('console', m => { if (m.type() === 'error' && /ReferenceError|is not defined|Crash/.test(m.text())) err.push(m.text().slice(0, 160)); });
  await pg.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' }); return { ctx, pg, err };
}
const home = pg => pg.waitForFunction(() => /Nuova carriera|Continua/i.test(document.body.innerText) && !/Qualcosa è andato storto/.test(document.body.innerText), null, { timeout: 60000 }).then(() => true, () => false);
// B + C: app2 trattenuto
{ const { ctx, pg, err } = await apri(); const ok = await home(pg); await pg.waitForTimeout(1500);
  const senza = await pg.evaluate(() => !window.__CPM_PEZZO2);
  g('B', ok && senza && !err.length, `Home senza app2: ${ok} · app2 ancora assente ${senza} · errori ${err.length}${err.length ? ' (' + err[0] + ')' : ''}`);
  const att = await pg.evaluate(() => { try { if (typeof __pz2 !== 'function') return 'nessun __pz2'; window.__Finto3039 = () => React.createElement('div', { 'data-finto3039': '1' }, 'vero');
    const d = document.createElement('div'); document.body.appendChild(d); ReactDOM.createRoot(d).render(React.createElement(__pz2('__Finto3039'))); return 'ok'; } catch (e) { return String(e); } });
  await pg.waitForTimeout(800); const prima = await pg.evaluate(() => ({ att: !!document.querySelector('[data-attesa3039="__Finto3039"]'), vero: !!document.querySelector('[data-finto3039]') }));
  tieni = false; attesi.splice(0).forEach(f => f());
  const arriva = await pg.waitForFunction(() => window.__CPM_PEZZO2 === 1, null, { timeout: 30000 }).then(() => true, () => false); await pg.waitForTimeout(800);
  const dopo = await pg.evaluate(() => ({ att: !!document.querySelector('[data-attesa3039="__Finto3039"]'), vero: !!document.querySelector('[data-finto3039]'), lm: typeof __pz2 === 'function' && __pz2('LiveMatch') === window.LiveMatch }));
  g('C', att === 'ok' && prima.att && !prima.vero && arriva && !dopo.att && dopo.vero && dopo.lm, `prima: attesa ${prima.att}, vero ${prima.vero} · app2 arrivato ${arriva} · dopo: attesa ${dopo.att}, vero ${dopo.vero}, LiveMatch vero ${dopo.lm}${att !== 'ok' ? ' · ' + att : ''} · errori ${err.length}`);
  await ctx.close(); }
// D: la prima richiesta di app2 cade
{ tieni = false; CADUTE = 1; cadute = 0; richieste2 = 0; const { ctx, pg, err } = await apri(); const ok = await home(pg);
  const arriva = await pg.waitForFunction(() => window.__CPM_PEZZO2 === 1, null, { timeout: 30000 }).then(() => true, () => false);
  g('D', ok && arriva && richieste2 >= 2 && !err.length, `rete caduta ${cadute} volta · richieste di app2 ${richieste2} · arrivato ${arriva} · errori ${err.length}`);
  await ctx.close(); }
await browser.close(); srv.close();
if (ROSSO && !process.env.CPM_NO_BUILD3039) costruisci(false);/* rimette il sito diviso */
const rossi = esiti.filter(e => !e[1]).map(e => e[0]);
console.log(`${ROSSO ? 'braccio rosso (un file solo)' : 'braccio verde'}: ${rossi.length ? 'ROSSO (' + rossi.join(',') + ')' : 'VERDE'}`);
process.exit(ROSSO ? (rossi.length ? 0 : 1) : (rossi.length ? 1 : 0));
