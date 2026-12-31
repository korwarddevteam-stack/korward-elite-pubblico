#!/usr/bin/env node
// [giro 3173 · PO-3400, solo prestazioni] GUARDIANO «eventi e interviste arrivano dopo la Home».
//   Dal 3173 anche cio' che la Home non usa di src/03 (eventi narrativi) e src/07 (interviste, social, rosa) sta nel secondo file.
//   Misurato (sonda prima apertura, 400 KB/s, 150 ms, CPU 4x): primo file 0,98 -> 0,88 MB sul filo, Home a freddo 4,3-4,4 -> 4,0 s.
//   A  file: SEGUITI_2393 (src/03) e IV_TONE_LBL (src/07) dichiarati nel secondo file e non nel primo; primo sotto 0,93 MB compresso.
//   B  col secondo file in viaggio: Home, «Nuova carriera» e la schermata che segue senza errori; arrivato il file, la spinta
//      sciolta di src/03 (SEGUITI_2393 in WEEKLY_IMPULSES) e' stata eseguita: la tabella cresce.
//   Rosso: CPM_ROSSO=1 costruisce il sito con CPM_NO_G3173=1 (03 e 07 nel primo file, come prima) e deve vederlo rosso.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process'; import { chromium } from 'playwright';
const QUI = path.dirname(new URL(import.meta.url).pathname), ROOT = path.resolve(QUI, '..', '..'), DIR = path.join(ROOT, 'dist-web');
const R4011 = process.env.CPM_ROSSO === '4011', ROSSO = process.env.CPM_ROSSO === '1' || R4011;
const costruisci = rosso => execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, env: { ...process.env, ...(rosso ? (R4011 ? { CPM_NO_G4011: '1' } : { CPM_NO_G3173: '1' }) : {}) }, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
if (!process.env.CPM_NO_BUILD3173) costruisci(ROSSO);
const esiti = []; const g = (k, ok, msg) => { esiti.push([k, ok]); console.log(`${ok ? '✓' : '✗'} ${k} ${msg}`); };
const files = fs.readdirSync(DIR); const a1 = files.find(f => /^app1-[0-9a-f]{12}\.js$/.test(f)), a2 = files.find(f => /^app2-[0-9a-f]{12}\.js$/.test(f));
const t1 = a1 ? fs.readFileSync(path.join(DIR, a1), 'utf8') : '', t2 = a2 ? fs.readFileSync(path.join(DIR, a2), 'utf8') : '';
const gz1 = t1 ? zlib.gzipSync(t1, { level: 6 }).length : 0;
const dichiara = (t, n) => new RegExp(`(const\\s|let\\s|var\\s|function\\b\\s*\\*?)\\s*${n}\\b`).test(t);
const nel2 = ['SEGUITI_2393', 'IV_TONE_LBL'].every(n => dichiara(t2, n) && !dichiara(t1, n));
g('A', !!(a1 && a2 && nel2 && gz1 <= 0.93 * 1048576), `primo file ${(gz1 / 1048576).toFixed(2)} MB compresso (tetto 0,93) · SEGUITI_2393 e IV_TONE_LBL solo nel secondo ${nel2}`);

/* [giro 4011 · PO-4238] le funzioni che il primo file non chiama mai stanno solo nel secondo (rosso: CPM_ROSSO=4011, sito costruito con CPM_NO_G4011=1) */
const solo2 = ['buildStadiumG3588', 'Scena3838', 'CareerEndScreen'], fuori = solo2.filter(n => !dichiara(t2, n) || dichiara(t1, n));
g('C', !!(t1 && t2) && !fuori.length, `stadio, scena delle formazioni e fine carriera solo nel secondo file${fuori.length ? ': NO ' + fuori.join(', ') : ''}`);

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
  await pg.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'domcontentloaded' });
  const home = await pg.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /Nuova carriera/.test(b.innerText)), null, { timeout: 60000 }).then(() => true, () => false);
  const prima = await pg.evaluate(() => window.__CPM_Q409 ? window.__CPM_Q409().ev.length : -1);
  const cliccato = home && await pg.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => /Nuova carriera/.test(b.innerText)); const b = bs[bs.length - 1]; if (!b) return false; b.click(); return true; });
  await pg.waitForTimeout(2500); const dopoClic = await pg.evaluate(() => !/Nuova carriera\s*→?\s*$/.test(document.body.innerText.trim().slice(0, 40)) && document.body.innerText.length > 50);
  const p2assente = await pg.evaluate(() => !window.__CPM_PEZZO2);
  tieni = false; attesi.splice(0).forEach(f => f());
  const arriva = await pg.waitForFunction(() => window.__CPM_PEZZO2 === 1, null, { timeout: 30000 }).then(() => true, () => false);
  const poi = await pg.evaluate(() => window.__CPM_Q409 ? window.__CPM_Q409().ev.length : -1);
  g('B', home && cliccato && dopoClic && p2assente && arriva && prima > 0 && poi > prima && !err.length, `Home ${home} · Nuova carriera toccato ${cliccato}, schermata dopo ${dopoClic} (secondo file ancora assente ${p2assente}) · secondo file arrivato ${arriva} · WEEKLY_IMPULSES ${prima} -> ${poi} · errori ${err.length}${err.length ? ' (' + err[0] + ')' : ''}`);
  await ctx.close();
} finally { await br.close(); srv.close(); }
if (ROSSO && !process.env.CPM_NO_BUILD3173) costruisci(false);/* rimette il sito come si pubblica */
const rossi = esiti.filter(e => !e[1]).map(e => e[0]);
console.log(`${ROSSO ? (R4011 ? 'braccio rosso (funzioni mai chiamate nel primo file)' : 'braccio rosso (03 e 07 nel primo file)') : 'braccio verde'}: ${rossi.length ? 'ROSSO (' + rossi.join(',') + ')' : 'VERDE'}`);
process.exit(ROSSO ? ((R4011 ? rossi.includes('C') : rossi.length) ? 0 : 1) : (rossi.length ? 1 : 0));
