// [giro 3040 · PO-3267, Antonio 26/12 «spingi sulle ottimizzazioni»] I CARATTERI IN FILE A PARTE, CHE RESTANO SUL TELEFONO.
//   tools/build-dist.mjs --web toglie dalla pagina i sette caratteri in base64 (236 KB di testo riscaricati a ogni apertura) e li scrive
//   come font-<impronta>.woff2 con un preload. Questo guardiano costruisce il sito e controlla:
//   A  sette file di caratteri, nessun base64 rimasto nella pagina, sette preload, regola cache-first del service worker, pubblicazione;
//   B  alla prima comparsa della Home i caratteri che la Home usa sono GIA' caricati (nessun cambio di carattere visibile);
//   C  con il service worker: alla riapertura i caratteri NON tornano a chiederli alla rete; senza rete la pagina li ha lo stesso.
//   Rosso: CPM_ROSSO=1 costruisce con CPM_NO_G3040=1 (caratteri nella pagina, come prima) e deve vederlo rosso (allora esce 0).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..'), DIR = path.join(ROOT, 'dist-web');
const ROSSO = process.env.CPM_ROSSO === '1';
const costruisci = rosso => execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, env: { ...process.env, ...(rosso ? { CPM_NO_G3040: '1' } : {}) }, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
if (!process.env.CPM_NO_BUILD3040) costruisci(ROSSO);
const esiti = []; const g = (k, ok, msg) => { esiti.push([k, ok]); console.log(`${ok ? '✓' : '✗'} ${k} ${msg}`); };
const fonts = fs.readdirSync(DIR).filter(f => /^font-[0-9a-f]{12}\.woff2$/.test(f));
const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), dep = fs.readFileSync(path.join(ROOT, '.github/workflows/deploy-pages.yml'), 'utf8');
const pre = (html.match(/<link rel="preload" as="font" type="font\/woff2" crossorigin href="\.\/font-[0-9a-f]{12}\.woff2">/g) || []).length;
const swOk = /\\\/font-\[0-9a-f\]\{12\}\\\.woff2\$\/\.test\(/.test(sw), depOk = /cp dist-web\/font-\*\.woff2 _site\//.test(dep);
g('A', fonts.length === 7 && !/data:font\/woff2;base64/.test(html) && pre === 7 && fonts.every(f => html.includes(f)) && swOk && depOk,
  `file di caratteri ${fonts.length} · base64 nella pagina ${/data:font\/woff2;base64/.test(html)} · preload ${pre} · pagina ${(html.length / 1024) | 0} KB · service worker ${swOk} · pubblicazione ${depOk}`);
const M = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.ogg': 'audio/ogg' };
let chiesti = []; const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(DIR, p);
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  if (/\/font-/.test(p)) chiesti.push(p);
  r.writeHead(200, { 'content-type': M[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(fs.readFileSync(f));
}).listen(0); const URLB = `http://localhost:${srv.address().port}/`;
const browser = await chromium.launch({ executablePath: process.env.CPM_CHROME || '/opt/pw-browsers/chromium' });
// alla prima comparsa della Home: stato dei caratteri usati, misurato nello stesso fotogramma in cui la Home appare
const SPIA = () => { window.__F3040 = null; const t0 = performance.now(); const giro = () => { const b = document.body; if (b && /Nuova carriera|Continua/.test(b.innerText)) {
    const usate = new Set(); for (const el of document.querySelectorAll('body *')) { if (!el.childNodes.length || el.offsetParent === null) continue; if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
      const cs = getComputedStyle(el); usate.add(cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim() + '|' + cs.fontWeight); }
    const u2 = [...usate].filter(u => /Barlow|KWScript/.test(u));/* check(): vero se il carattere che serve a quel peso e' gia' caricato */
    window.__F3040 = { ms: Math.round(performance.now() - t0), usate: u2, np: u2.filter(u => { const [f, w] = u.split('|'); return ![...document.fonts].some(k => k.family.replace(/['"]/g, '') === f)/* [giro 2996] check() dice vero anche se il carattere NON e' dichiarato: cosi' il format doppio e' passato per 21 versioni */ || !document.fonts.check(`${w} 16px "${f}"`); }) }; return; } requestAnimationFrame(giro); }; requestAnimationFrame(giro); };
const nonPronte = s => s.np || [];
{ const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'block' }); const pg = await ctx.newPage(); await pg.addInitScript(SPIA);
  await pg.goto(URLB, { waitUntil: 'domcontentloaded' }); await pg.waitForFunction(() => window.__F3040, null, { timeout: 60000 }); const s = await pg.evaluate(() => window.__F3040);
  const np = nonPronte(s);
  g('B', s.usate.length >= 2 && !np.length, `Home a ${s.ms} ms · caratteri usati ${s.usate.join(', ')} · non ancora caricati ${np.length ? np.join(', ') : 'nessuno'}`); await ctx.close(); }
{ const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'allow' }); const pg = await ctx.newPage(); await pg.addInitScript(SPIA);
  await pg.goto(URLB, { waitUntil: 'load' }); await pg.waitForFunction(() => window.__F3040 && navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 60000 });
  const inCache = () => pg.evaluate(async () => { let n = 0; for (const k of await caches.keys()) { const c = await caches.open(k); n += (await c.keys()).filter(r => /\/font-[0-9a-f]{12}\.woff2$/.test(r.url)).length; } return n; });
  let n = 0; for (let i = 0; i < 40 && n < 7; i++) { await pg.waitForTimeout(500); n = await inCache(); }
  chiesti = []; await pg.goto(URLB, { waitUntil: 'load' }); await pg.waitForFunction(() => window.__F3040, null, { timeout: 60000 }); const s1 = await pg.evaluate(() => window.__F3040); const rete = chiesti.length;
  await ctx.setOffline(true); await pg.goto(URLB, { waitUntil: 'domcontentloaded' }).catch(() => {}); const ok2 = await pg.waitForFunction(() => window.__F3040, null, { timeout: 60000 }).then(() => true, () => false);
  const s2 = ok2 ? await pg.evaluate(() => window.__F3040) : { usate: [], np: [] };
  g('C', n >= 7 && rete === 0 && !nonPronte(s1).length && ok2 && !nonPronte(s2).length && s2.usate.length >= 2,
    `in cache ${n} · alla riapertura chiesti alla rete ${rete} · non caricati alla riapertura ${nonPronte(s1).length} · senza rete Home ${ok2}, non caricati ${nonPronte(s2).length}`);
  await ctx.close(); }
await browser.close(); srv.close();
if (ROSSO && !process.env.CPM_NO_BUILD3040) costruisci(false);/* rimette il sito coi caratteri a parte */
const rossi = esiti.filter(e => !e[1]).map(e => e[0]);
if (ROSSO) { console.log(rossi.length ? `braccio rosso: ROSSO come atteso (${rossi.join(', ')})` : 'braccio rosso: VERDE — il guardiano non vede la differenza'); process.exit(rossi.length ? 0 : 1); }
console.log(rossi.length ? `braccio verde: ROSSO (${rossi.join(', ')})` : 'braccio verde: VERDE'); process.exit(rossi.length ? 1 : 0);
