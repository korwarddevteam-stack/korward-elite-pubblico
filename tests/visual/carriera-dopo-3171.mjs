#!/usr/bin/env node
// [giro 3171 · PO-3398, solo prestazioni] GUARDIANO «la carriera arriva dopo la Home».
//   Dal giro 3039 il gioco del sito e' in due file; dal 3171 anche src/18 (CareerApp) sta nel secondo, perche' la Home non lo usa.
//   Misurato (sonda prima apertura, 400 KB/s, 150 ms, CPU 4x): primo file 1,32 -> 0,98 MB sul filo, Home a freddo 5,3 -> 4,2 s.
//   A  file: CareerApp e' dichiarato nel secondo file e non nel primo; il primo sta sotto 1,10 MB compresso.
//   B  «Continua» toccato col secondo file ancora in viaggio: compare l'attesa (data-attesa3039="CareerApp"), poi, arrivato il
//      file, la carriera vera (calendario della stagione), senza attesa rimasta e senza errori.
//   C  [giro 3448 · PO-3675] la carriera e' gia' tradotta quando si tocca «Continua»: nel secondo file CareerApp e' scritta come funzione fra
//      parentesi (il browser la traduce mentre carica il file, non dentro il tocco). Rosso: CPM_ROSSO3448=1 (sito con CPM_NO_G3448=1).
//   Rosso: CPM_ROSSO=1 costruisce il sito con CPM_NO_G3171=1 (carriera nel primo file, come prima) e deve vederlo rosso.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process'; import { chromium } from 'playwright';
const QUI = path.dirname(new URL(import.meta.url).pathname), ROOT = path.resolve(QUI, '..', '..'), DIR = path.join(ROOT, 'dist-web');
const R48 = process.env.CPM_ROSSO3448 === '1', ROSSO = process.env.CPM_ROSSO === '1' || R48;
const costruisci = rosso => execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, env: { ...process.env, ...(rosso ? (R48 ? { CPM_NO_G3448: '1' } : { CPM_NO_G3171: '1' }) : {}) }, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
if (!process.env.CPM_NO_BUILD3171) costruisci(ROSSO);
const esiti = []; const g = (k, ok, msg) => { esiti.push([k, ok]); console.log(`${ok ? '✓' : '✗'} ${k} ${msg}`); };
const files = fs.readdirSync(DIR); const a1 = files.find(f => /^app1-[0-9a-f]{12}\.js$/.test(f)), a2 = files.find(f => /^app2-[0-9a-f]{12}\.js$/.test(f));
const t1 = a1 ? fs.readFileSync(path.join(DIR, a1), 'utf8') : '', t2 = a2 ? fs.readFileSync(path.join(DIR, a2), 'utf8') : '';
const gz1 = t1 ? zlib.gzipSync(t1, { level: 6 }).length : 0, dich = /function CareerApp\s*\(/;
g('A', !!(a1 && a2 && dich.test(t2) && !dich.test(t1) && gz1 <= 1.10 * 1048576), `primo file ${(gz1 / 1048576).toFixed(2)} MB compresso (tetto 1,10) · CareerApp nel secondo ${dich.test(t2)}, nel primo ${dich.test(t1)}`);
g('C', /var CareerApp=\(function CareerApp\(/.test(t2), 'CareerApp tradotta al caricamento del secondo file');

const save = (() => { const j = JSON.parse(fs.readFileSync(path.join(QUI, 'fixtures/save-1535-carriera.json'), 'utf8')); const s = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; s.player.tutorialDone = true; return s; })();
const M = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
let tieni = true; const attesi = [];
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(DIR, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  const via = () => { r.writeHead(200, { 'content-type': M[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); };
  if (/\/app2-/.test(p) && tieni) { attesi.push(via); return; } via(); }).listen(0);
const br = await chromium.launch({ executablePath: process.env.CPM_CHROME || '/opt/pw-browsers/chromium' });
try {
  const ctx = await br.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'block' }); const pg = await ctx.newPage(); const err = [];
  pg.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(s => { try { if (!sessionStorage.getItem('g3171')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g3171', '1'); } } catch (e) {} }, save);
  await pg.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'domcontentloaded' });
  const home = await pg.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /Continua/.test(b.innerText)), null, { timeout: 60000 }).then(() => true, () => false);
  const cliccato = home && await pg.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => /Continua/.test(b.innerText)); const b = bs[bs.length - 1]; if (!b) return false; b.click(); return true; });
  const attesa = await pg.waitForFunction(() => !!document.querySelector('[data-attesa3039="CareerApp"]'), null, { timeout: 8000 }).then(() => true, () => false);
  tieni = false; attesi.splice(0).forEach(f => f());
  const arriva = await pg.waitForFunction(() => window.__CPM_PEZZO2 === 1, null, { timeout: 30000 }).then(() => true, () => false);
  const vera = await pg.waitForFunction(() => !document.querySelector('[data-attesa3039]') && /Settimana/.test(document.body.innerText), null, { timeout: 20000 }).then(() => true, () => false);
  g('B', home && cliccato && attesa && arriva && vera && !err.length, `Home ${home} · Continua toccato ${cliccato} · attesa della carriera ${attesa} · secondo file arrivato ${arriva} · carriera vera ${vera} · errori ${err.length}${err.length ? ' (' + err[0] + ')' : ''}`);
  await ctx.close();
} finally { await br.close(); srv.close(); }
if (ROSSO && !process.env.CPM_NO_BUILD3171) costruisci(false);/* rimette il sito come si pubblica */
const rossi = esiti.filter(e => !e[1]).map(e => e[0]);
console.log(`${ROSSO ? 'braccio rosso (carriera nel primo file)' : 'braccio verde'}: ${rossi.length ? 'ROSSO (' + rossi.join(',') + ')' : 'VERDE'}`);
process.exit(ROSSO ? (rossi.length ? 0 : 1) : (rossi.length ? 1 : 0));
