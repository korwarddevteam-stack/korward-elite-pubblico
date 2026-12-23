/* [giro 1552 PO-1779] SONDA (non guardiano): prima apertura del sito a cache vuota su rete lenta.
   Serve dist-web (prima: node tools/build-dist.mjs --web) in HTTP/2 con un certificato di prova che Chrome accetta come valido
   (--ignore-certificate-errors-spki-list: con un certificato rifiutato Chrome non tiene la cache HTTP e ogni file sembra scaricato due
   volte), testi in gzip ed etag come Cloudflare Pages, banda CONDIVISA fra le risposte aperte (KBS, default 400 KB/s), latenza LAT
   (150 ms), processore CPU (x4), telefono 412x816, service worker acceso (SW=0 lo blocca). Conta i byte dal server, quindi anche quelli
   del service worker. Percorsi: NUOVO=<secondi> (Nuova carriera, tempo passato nella creazione, provino fino a corpi pronti);
   SALVA=1 (salvataggio fixture, Continua, Gioca, fino ai veli tolti); altrimenti Home + DOPO ms. HOLD=<regex> trattiene quei file
   fino al calcio d'inizio (attenzione: un file trattenuto puo' trattenere anche la partita). H2=0 torna a HTTP/1.1 (6 connessioni). */
import os from 'node:os'; import { execSync } from 'node:child_process'; import http from 'node:http'; import http2 from 'node:http2'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser, sleep, clickByText } = await import('./lib/harness.mjs');
const DIR = path.resolve('../../dist-web'), KBS = +(process.env.KBS || 400), LAT = +(process.env.LAT || 150), CPU = +(process.env.CPU || 4), SW = process.env.SW !== '0';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm', '.gz': 'application/gzip' };
let LIBERA = false; const TENUTI = []; const REQ = []; let T0 = Date.now(); const ATTIVI = [];
/* banda CONDIVISA a turno fra le risposte aperte (come una rete vera), passo 20 ms */
setInterval(() => { let budget = KBS * 20; while (budget > 0 && ATTIVI.length) { const q = Math.max(1024, Math.floor(budget / ATTIVI.length)); for (let i = ATTIVI.length - 1; i >= 0 && budget > 0; i--) { const a = ATTIVI[i]; const n = Math.min(q, a.body.length - a.off, budget); a.res.write(a.body.subarray(a.off, a.off + n)); a.off += n; budget -= n; if (a.off >= a.body.length) { a.res.end(); a.r.fine = Date.now() - T0; ATTIVI.splice(i, 1); } } } }, 20).unref();
const H2 = process.env.H2 !== '0'; const CD = path.join(os.tmpdir(), 'cert-1552');
if (H2 && !fs.existsSync(path.join(CD, 'spki.txt'))) { fs.mkdirSync(CD, { recursive: true }); execSync(`openssl req -x509 -newkey rsa:2048 -nodes -keyout k.pem -out c.pem -days 7 -subj /CN=localhost -addext subjectAltName=DNS:localhost 2>/dev/null && openssl x509 -in c.pem -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | base64 > spki.txt`, { cwd: CD, shell: '/bin/bash' }); } const srv = H2 ? http2.createSecureServer({ key: fs.readFileSync(path.join(CD, 'k.pem')), cert: fs.readFileSync(path.join(CD, 'c.pem')), allowHTTP1: true }, gestore) : http.createServer(gestore);
function gestore(req, res) {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p === '/') p = '/index.html';
  const fp = path.join(DIR, p); if (!fp.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (e, d) => { if (e) { res.writeHead(404); return res.end(); }
    const etag = '"' + d.length.toString(16) + '-' + (zlib.crc32 ? zlib.crc32(d).toString(16) : '0') + '"';
    if (req.headers['if-none-match'] === etag) { REQ.push({ t: Date.now() - T0, fine: Date.now() - T0 + LAT, p, byte: 0, raw: 0, n304: 1 }); return setTimeout(() => { res.writeHead(304, { etag }); res.end(); }, LAT); }
    const ext = path.extname(fp).toLowerCase(), testo = /\.(html|js|json|webmanifest|css|svg)$/.test(ext) && /gzip/.test(req.headers['accept-encoding'] || '');
    const body = testo ? zlib.gzipSync(d, { level: 6 }) : d; const ora = Date.now();
    const r = { t: ora - T0, fine: 1e12, p, byte: body.length, raw: d.length, dest: req.headers['sec-fetch-dest'] || '', inm: !!req.headers['if-none-match'], cc: req.headers['cache-control'] || req.headers['pragma'] || '', mode: req.headers['sec-fetch-mode'] || '' }; REQ.push(r);
    const HOLD = process.env.HOLD ? new RegExp(process.env.HOLD) : null; const parti = () => setTimeout(() => { res.writeHead(200, Object.assign({ 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'public, max-age=0, must-revalidate', etag }, testo ? { 'content-encoding': 'gzip' } : {})); ATTIVI.push({ res, body, off: 0, r }); }, LAT); if (HOLD && HOLD.test(p) && !LIBERA) { r.tenuto = 1; TENUTI.push(parti); } else parti(); });
}
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const b = await launchBrowser({ args: ['--ignore-certificate-errors-spki-list=' + fs.readFileSync(path.join(CD, 'spki.txt'), 'utf8').trim()] });
const ctx = await b.newContext({ viewport: { width: 412, height: 816 }, isMobile: true, hasTouch: true, serviceWorkers: SW ? 'allow' : 'block' });
const page = await ctx.newPage(); const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 120)));
const MB = (x) => (x / 1048576).toFixed(2);
const TAPPE = []; const tappa = (nome) => { TAPPE.push(nome); const t = Date.now() - T0; const fin = REQ.filter(r => r.fine <= t), tot = fin.reduce((s, r) => s + r.byte, 0); console.log(`${nome}: ${(t / 1000).toFixed(1)} s · ${fin.length} file · ${MB(tot)} MB arrivati (in coda ${REQ.length - fin.length})`); return t; };
const SALVA = process.env.SALVA === '1';
await page.addInitScript((o) => { if (o.s && !sessionStorage.getItem('m1552')) { sessionStorage.setItem('m1552', '1'); localStorage.setItem('cpm-v3', o.s); } window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_DISCO502 = 1; }, { s: SALVA ? SAVE : null });
T0 = Date.now();
await page.goto(`${H2 ? 'https' : 'http'}://localhost:${port}/?cpmtest=1`, { waitUntil: 'commit', timeout: 300000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => b.offsetParent && /continua|nuova carriera|inizia|crea/i.test(b.textContent || '')), null, { timeout: 300000, polling: 200 });
const tHome = tappa('Home pronta');
if (SALVA) {
  await page.getByText('Continua', { exact: false }).first().click();
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 120000 }); tappa('carriera aperta'); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 120000 }).catch(() => {}); tappa('pre-partita');
  for (const re of [/^\s*GIOCA LA PARTITA/i, /Ingresso in campo/i]) { await page.waitForFunction((s) => [...document.querySelectorAll('button')].some(b => b.offsetParent && new RegExp(s, 'i').test(b.textContent)), re.source, { timeout: 120000 }).catch(() => {}); await page.evaluate((s) => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && new RegExp(s, 'i').test(b.textContent)); x && x.click(); }, re.source); await sleep(1000); }
  await page.waitForFunction(() => window.__CPM_PHASE && /playing|hl_/.test(window.__CPM_PHASE()), null, { timeout: 400000, polling: 500 }).catch(() => {}); tappa('fase playing (sotto i veli)');
  await page.waitForFunction(() => window.__CPM_PHASE && /playing|hl_/.test(window.__CPM_PHASE()) && ![...document.querySelectorAll('[data-cpm="attesa703"],[data-cpm="attesa196"]')].some(e => e.offsetParent || e.getClientRects().length), null, { timeout: 400000, polling: 250 }).catch(() => {});
  const tK = tappa('partita in gioco, veli tolti'); { const ok = REQ.filter(r => r.fine <= tK && r.byte), no = REQ.filter(r => r.fine > tK && r.byte);
  const g = (L) => { const o = {}; for (const r of L) { const k = /audio/.test(r.p) ? 'audio' : r.p.replace(/-[0-9a-f]{8,}/, '-*'); o[k] = (o[k] || 0) + r.byte; } return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => '    ' + MB(v) + ' ' + k).join('\n'); };
  console.log('ARRIVATI prima del fischio:\n' + g(ok) + '\nIN VOLO al fischio:\n' + g(no)); } LIBERA = true; TENUTI.splice(0).forEach(f => f()); console.log('tenuti: ' + REQ.filter(r => r.tenuto).length + ' file ' + MB(REQ.filter(r => r.tenuto).reduce((s, r) => s + r.byte, 0)) + ' MB'); try { console.log('attesa703 ' + JSON.stringify(await page.evaluate(() => window.__CPM_ATT703V))); } catch (e) {} await sleep(+(process.env.DOPO || 30000)); tappa('partita + ' + (+(process.env.DOPO || 30000) / 1000) + ' s');
} else if (process.env.NUOVO) {
  if (!await clickByText(page, 'Nuova carriera')) throw new Error('Nuova carriera');
  const tC = tappa('creazione aperta'); await sleep(+process.env.NUOVO * 1000); tappa('fine tempo di creazione (' + process.env.NUOVO + ' s)');
  await page.evaluate(nm => { const i = document.querySelector('input[type="text"],input:not([type])'); if (i) { const s = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set; s.call(i, nm); i.dispatchEvent(new Event('input', { bubbles: true })); } }, 'Tester Nuovo');
  if (!await clickByText(page, 'INIZIA I PROVINI')) throw new Error('INIZIA I PROVINI'); await sleep(400);
  if (!await clickByText(page, 'Inizia il provino')) throw new Error('Inizia il provino'); const tP = tappa('tocco «Inizia il provino»');
  await page.waitForFunction(() => window.__CPM_PHASE && /playing|hl_/.test(window.__CPM_PHASE()) && ![...document.querySelectorAll('[data-cpm="attesa703"],[data-cpm="attesa196"],[data-cpm="corpi232"],[data-cpm="attesa241"]')].some(e => e.getClientRects().length) && (!window.__CPM_CORPI232 || window.__CPM_CORPI232().pronti), null, { timeout: 300000, polling: 250 }).catch(() => {});
  const tK = tappa('provino in gioco, corpi pronti'); console.log('ATTESA del tester dopo il tocco: ' + ((tK - tP) / 1000).toFixed(1) + ' s');
  console.log('pre237 ' + JSON.stringify(await page.evaluate(() => window.__CPM_PRE237).catch(() => null)));
} else { await sleep(+(process.env.DOPO || 30000)); tappa('Home + ' + (+(process.env.DOPO || 30000) / 1000) + ' s'); }
/* elenco per tipo */
const grp = {}; for (const r of REQ) { const k = r.p.startsWith('/assets/') ? r.p.split('/').slice(0, 3).join('/') + ' ' + path.extname(r.p) : r.p.replace(/-[0-9a-f]{8,}/, '-*'); grp[k] = grp[k] || { n: 0, b: 0, dup: new Set(), d: 0 }; grp[k].n++; grp[k].b += r.byte; if (grp[k].dup.has(r.p)) grp[k].d++; grp[k].dup.add(r.p); }
const dupl = {}; for (const r of REQ) if (r.byte) dupl[r.p] = (dupl[r.p] || 0) + 1; console.log('risposte 304: ' + REQ.filter(r => r.n304).length);
const prima = REQ.filter(r => r.t <= tHome);
console.log(`\nprima della Home: ${prima.length} file, ${MB(prima.reduce((s, r) => s + r.byte, 0))} MB (non compressi ${MB(prima.reduce((s, r) => s + r.raw, 0))})`);
console.log(prima.sort((a, b) => b.byte - a.byte).slice(0, 12).map(r => `  ${MB(r.byte)} MB ${r.p}`).join('\n'));
console.log(`\ntotale: ${REQ.length} file, ${MB(REQ.reduce((s, r) => s + r.byte, 0))} MB`);
console.log(Object.entries(grp).sort((a, b) => b[1].b - a[1].b).slice(0, 18).map(([k, v]) => `  ${MB(v.b)} MB · ${v.n} file${v.d ? ' · ' + v.d + ' RIPETUTI' : ''} · ${k}`).join('\n'));
console.log('scaricati piu\' volte: ' + JSON.stringify(Object.entries(dupl).filter(x => x[1] > 1).slice(0, 10)));
console.log('\nCRONOLOGIA (file > 50 KB):\n' + REQ.filter(r => r.byte > 51200 || /audio/.test(r.p)).map(r => `  chiesto ${(r.t / 1000).toFixed(1)} s · arrivato ${(r.fine / 1000).toFixed(1)} s · ${MB(r.byte)} MB ${r.p}`).join('\n'));
{ const vis = {}; for (const r of REQ) (vis[r.p] = vis[r.p] || []).push(r); const D = Object.entries(vis).filter(([, L]) => L.filter(x => x.byte).length > 1); console.log('DOPPI ' + D.length + ' file, ' + MB(D.reduce((s, [, L]) => s + L.slice(1).reduce((a, x) => a + x.byte, 0), 0)) + ' MB in piu\''); for (const [p, L] of D.slice(0, 8)) console.log('  ' + p + ' ' + L.map(x => `[${(x.t / 1000).toFixed(1)}s ${MB(x.byte)} inm=${x.inm} cc=${x.cc} ${x.dest}/${x.mode}]`).join(' ')); }
console.log('errori ' + JSON.stringify(errs.slice(0, 3)));
await b.close(); srv.close();
