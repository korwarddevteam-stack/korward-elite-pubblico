#!/usr/bin/env node
/* Sonda: gli scatti degli highlights su un telefono lento (processore rallentato CPM_CPU volte), sul sito costruito CPM_SITO_DIR. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { launchBrowser, sleep } = await import('./lib/harness.mjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const KBS = +(process.env.CPM_KBS || 2000), LAT = +(process.env.CPM_LAT || 80);/* rete del telefono: 2000 KB/s = 16 Mbit/s, un 4G discreto */
const VELO = +(process.env.CPM_VELO || 45), SOVR = +(process.env.CPM_SOVR || 3), TMAX = +(process.env.CPM_TMAX || 240), CPU = +(process.env.CPM_CPU || 2);
const PARTITE = (process.env.CPM_PARTITE || 'intera,salienti').split(',');
const G2920 = process.env.CPM_G2920 === '1';/* [giro 2920 · PO-3147] giudica anche la prova rimandata degli oggetti nascosti (vuole __CPM_COMEVERO703 e __CPM_W720 in CPM_FLAGS) */
const DIR = path.resolve(ROOT, process.env.CPM_SITO_DIR || 'dist-web');
if (!process.env.CPM_SITO_DIR) 0 && execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
if (!fs.existsSync(path.join(DIR, 'index.html'))) { console.log(`❌ prova-sito NON GIUDICATA: manca ${DIR}/index.html`); process.exit(2); }
const versione = (() => { try { return JSON.parse(fs.readFileSync(path.join(DIR, 'version.json'), 'utf8')).versione; } catch (e) { return '?'; } })();

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p === '/' || p === '/CARRIER-MANAGER-AV.html') p = '/index.html';
  const fp = path.join(DIR, p); if (!fp.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); res.end(d); });
});
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;

const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const NHL = +(process.env.CPM_NHL || 4), FL = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : {}, FREDDA = process.env.CPM_GPU !== '1', PROF = process.env.CPM_PROF === '1';
const browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.route(/^https?:\/\//, r => /^https?:\/\/(localhost|127)/.test(r.request().url()) ? r.fallback() : r.abort());
await page.addInitScript(o => { if (!sessionStorage.getItem('ps')) { sessionStorage.setItem('ps', '1'); localStorage.setItem('cpm-v3', o.s); if (o.l) { localStorage.setItem('cpm-qualita-auto', 'ridotta'); localStorage.setItem('cpm-folla-decl', '1'); } }
  Object.assign(window, { __CPM_PRESENT: 1, __CPM_CINE: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_T196ON: 1, __CPM_GIOCO3919: 1, __CPM_REALWAIT: 1 }, o.i ? { __CPM_COMEVERO703: 1 } : {}, o.f);
  const F = window.__F = { on: false, fr: [], cur: null, vuoti: false };
  const RAF = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => RAF(ts => { if (!F.on) return cb(ts); if (!F.cur || F.cur.ts !== ts) { if (F.cur) F.fr.push(F.cur); let ph = null, k = null; try { ph = window.__CPM_PHASE(); k = window.__CPM_CURSIT().gi; } catch (e) {} const cop = ph === 'hl_intro' && !!document.querySelector('[data-cpm="vista2d"]'); F.cur = { cop, ts, a: performance.now(), js: 0, ph, k }; }
    const a = performance.now(); try { cb(ts); } finally { F.cur.js += performance.now() - a; } });
  if (o.c) { const P = WebGL2RenderingContext.prototype; window.__SY = {}; for (const m of ['getParameter','isTexture','isFramebuffer','isBuffer','isProgram','checkFramebufferStatus','getError','readPixels','getBufferSubData','getProgramParameter','getShaderParameter','getProgramInfoLog','getShaderInfoLog','getActiveUniform','getActiveAttrib','getUniformLocation','getAttribLocation','clientWaitSync','getSyncParameter','getQueryParameter','finish','flush','compileShader','linkProgram','texImage2D','texSubImage2D','getExtension','getContextAttributes','bufferData','getSupportedExtensions','getShaderPrecisionFormat']) { const f = P[m]; P[m] = function () { if (F.on && /^hl_/.test((F.cur && F.cur.ph) || '') && !(F.cur && F.cur.cop)) { const st = (new Error().stack || '').split('\n').slice(2, 5).map(x => (x.match(/at (\S+)/) || [])[1]).join('<'); const k = m + ' ' + st; const q = __SY[k] = __SY[k] || [0, new Set()]; q[0]++; q[1].add(F.cur.ts); } return f.apply(this, arguments); }; } }
  /* scheda grafica finta: le chiamate restano (costo del processore) ma non disegnano nulla, cosi' la grafica software del banco non copre gli scatti veri */
  const G = WebGL2RenderingContext.prototype; const dE = G.drawElements, dA = G.drawArrays, dI = G.drawElementsInstanced, aI = G.drawArraysInstanced;
  G.drawElements = function (m, c, t, x) { if (F.cur) { F.cur.dc = (F.cur.dc | 0) + 1; F.cur.tri = (F.cur.tri | 0) + c / 3; } return dE.call(this, m, F.vuoti ? 0 : c, t, x); }; G.drawArrays = function (m, f, c) { return dA.call(this, m, f, F.vuoti ? 0 : c); };
  G.drawElementsInstanced = function (m, c, t, x, n) { if (F.cur) { F.cur.dc = (F.cur.dc | 0) + 1; F.cur.tri = (F.cur.tri | 0) + c / 3 * n; } return dI.call(this, m, F.vuoti ? 0 : c, t, x, n); }; G.drawArraysInstanced = function (m, f, c, n) { return aI.call(this, m, f, F.vuoti ? 0 : c, n); };
}, { s: SAVE, f: FL, l: process.env.CPM_RIDOTTA === '1', c: process.env.CPM_CENSO === '1', i: process.env.CPM_FASE === 'ingresso' });
await page.goto(`http://localhost:${port}/?cpmtest=1`, { waitUntil: 'load' });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /continua/i.test(b.textContent || '')), null, { timeout: 60000 });
await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 });
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
const cdp = await ctx.newCDPSession(page); let via = false; const ING = process.env.CPM_FASE === 'ingresso';/* misura l'ingresso in campo invece degli highlight */ const parti = async () => { via = true;
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); if (PROF) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); await cdp.send('Profiler.start'); }
    await page.evaluate(f => { __F.vuoti = f; window.segna4054 = function segna4054() { const a = performance.now(); while (performance.now() - a < 30); return a; }; __F.t0 = window.segna4054(); __F.on = true; }, FREDDA); };
let n = 0, ult = null, tCh = 0; const t0 = Date.now(), fasi = [];
while (Date.now() - t0 < +(process.env.CPM_TETTO || 300) * 1000) {
  const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  if (ph !== ult) { fasi.push(ph + '@' + Math.round((Date.now() - t0) / 1000)); if (/^hl_/.test(ult || '') && !/^hl_/.test(ph || '') || ult === 'hl_result' && ph === 'hl_intro') { n++; if (n >= NHL) break; } ult = ph; tCh = Date.now(); }
  if (ING && ph === 'walkout' && !via && await page.evaluate(() => !!(window.__CPM_ATT703V && window.__CPM_ATT703V.tolta))) { await parti(); }
  if (ING && via && ph !== 'walkout') break;
  if (ph === 'matchday') { await page.locator('[data-cpm="solo-243"]').first().tap({ timeout: 3000 }).catch(() => {}); await sleep(800); }
  else if (ph === 'formations') await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Ingresso in campo|Siamo pronti|Diplomatico|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); });
  else if (ph === 'playing' && !via) { await sleep(300); await parti(); }
  else if (ph === 'playing') await page.evaluate(() => { window.__CPM_QUEUE_REACTIVE && window.__CPM_QUEUE_REACTIVE(); }).catch(() => {});
  else if (ph === 'hl_choose' && Date.now() - tCh > 4000) await page.evaluate(() => window.__CPM_RESOLVE && window.__CPM_RESOLVE(0)).catch(() => {});
  await sleep(250);
}
page.on('console', m => { if (/^ingresso/.test(m.text())) console.log(m.text()); });
const D = await page.evaluate(() => { __F.on = false; console.log("ingresso "+JSON.stringify([window.__CPM_I4058&&{li:__CPM_I4058.li,da:__CPM_I4058.da,ms:__CPM_I4058.ms,c:__CPM_I4058.copiati,p:__CPM_I4058.propri}])); if (window.__SY) console.log('x'); return { sy: window.__SY && Object.entries(__SY).map(([k, v]) => [k, v[0], v[1].size]).sort((a, b) => b[1] - a[1]).slice(0, 45), t0: __F.t0, fr: __F.fr, q: window.__CPM_Q1632 && __CPM_Q1632.scena, ada: window.__CPM_ADA547 && __CPM_ADA547.pr }; });
let prof = null; if (PROF) prof = (await cdp.send('Profiler.stop')).profile;
await browser.close(); srv.close();
/* tratti: ingresso = primo secondo di hl_intro · preparazione = resto fino alla scelta · scelta · calcio = primi 1,5 s dell'esito · esito = resto */
const fr = D.fr; for (let i = 0; i < fr.length; i++) fr[i].d = i + 1 < fr.length ? fr[i + 1].ts - fr[i].ts : 0;
let da = 0; for (let i = 0; i < fr.length; i++) { if (!i || fr[i].ph !== fr[i - 1].ph) da = fr[i].ts; const t = fr[i].ts - da, p = fr[i].ph; fr[i].t = t; fr[i].tr = fr[i].cop ? '1 coperta' : p === 'hl_intro' ? (t < 1000 ? '1 ingresso' : '2 preparazione') : p === 'hl_move' ? '2 preparazione' : p === 'hl_choose' ? '3 scelta' : p === 'hl_result' ? (t < 1500 ? '4 calcio' : '5 esito') : '0 ' + p; }
const q = (a, p) => { a = a.slice().sort((x, y) => x - y); return a.length ? Math.round(a[Math.min(a.length - 1, Math.floor(a.length * p))]) : 0; };
console.log(`${versione} x${CPU} ${FREDDA ? 'senza grafica' : 'grafica software'} highlight ${n} qualita ${D.q} def ${D.ada} errori ${errori.length} ${errori[0] || ''}`); console.log(fasi.join(' '));
if (D.sy) console.log(D.sy.map(x => `${x[1]} in ${x[2]} fot  ${x[0]}`).join('\n'));
const righe = {}; for (const f of fr) (righe[f.tr] = righe[f.tr] || []).push(f);
for (const k of Object.keys(righe).sort()) { const a = righe[k], d = a.map(f => f.d), s = d.reduce((x, y) => x + y, 0) / 1000, o = d.filter(x => x > 50); console.log(`${k.padEnd(15)} ${s.toFixed(1).padStart(5)} s  fps ${(a.length / s).toFixed(1).padStart(4)}  intervallo med ${q(d, .5)} p95 ${q(d, .95)} max ${q(d, 1)}  >50ms ${o.length} (${(100 * o.length / a.length).toFixed(0)}%)  >100ms ${d.filter(x => x > 100).length}  JS med ${q(a.map(f => f.js), .5)} max ${q(a.map(f => f.js), 1)}  disegni ${q(a.map(f => f.dc | 0), .5)} mila tri ${q(a.map(f => (f.tri | 0) / 1000), .5)}`); }
console.log('peggiori: ' + fr.filter(f => /^hl/.test(f.ph || '')).sort((a, b) => b.d - a.d).slice(0, 10).map(f => `${Math.round(f.d)}ms ${f.tr.slice(2)}+${(f.t / 1000).toFixed(1)}s gi${f.k} js${Math.round(f.js)}`).join(' · '));
if (process.env.CPM_OUT) fs.writeFileSync(process.env.CPM_OUT, JSON.stringify({ t0: D.t0, fr, prof }));
process.exit(0);
