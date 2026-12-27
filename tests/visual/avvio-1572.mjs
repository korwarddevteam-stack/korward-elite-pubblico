#!/usr/bin/env node
/* [giro 1572 · PO-1799] GUARDIANO del PRIMO AVVIO CON RETE LENTA sul sito pubblicato (dist-web, come lo apre la TWA dei tester nuovi).
   Telefono vergine (nessuna cache), rete 1,6 Mbit/s con 300 ms di latenza, CPU 4x, file serviti SENZA compressione (caso peggiore e
   ripetibile; con la compressione di Pages lo stesso avvio dura ~13 s). Misurato prima del giro: 9 s di pagina vuota prima del logo
   (script delle librerie nella testa) e 15 s di pagina VUOTA fra la fine della schermata di caricamento (rete di sicurezza dei 15 s) e
   l'arrivo del gioco.
   Verde: logo entro 6 s · mai la pagina vuota dopo il logo (schermata di caricamento nascosta con #root ancora vuoto) · oltre i 15 s
          la schermata dice «Rete lenta» · il gioco arriva (#root con figli) entro 100 s.
   Rosso (CPM_ROSSO=1): la stessa build con gli script rimessi nella testa e window.__CPM_NO_G1572 → deve ricomparire almeno uno dei
          due vuoti (logo oltre 6 s o pagina vuota dopo il logo per 3 s o piu').
   Uso: node ../../tools/build-dist.mjs --web && node avvio-1572.mjs && CPM_ROSSO=1 node avvio-1572.mjs */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO === '1', ROSSO3172 = process.env.CPM_ROSSO === '3172';
const QUI = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(process.env.CPM_DIST || path.join(QUI, '../../dist-web'));
if (!fs.existsSync(path.join(SRC, 'index.html'))) { console.error(`manca ${SRC}/index.html: eseguire node tools/build-dist.mjs --web`); process.exit(2); }
/* copia della pagina (gli altri file per collegamento): il rosso riscrive solo index.html */
const DIST = fs.mkdtempSync(path.join(os.tmpdir(), 'avvio1572-'));
for (const n of fs.readdirSync(SRC)) if (n !== 'index.html') fs.symlinkSync(path.join(SRC, n), path.join(DIST, n));
let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
if (ROSSO) {
  const libs = [...html.matchAll(/<link rel="preload" as="script" href="\.\/(lib-[0-9a-f]+\.js)">\n?/g)];
  if (!libs.length) { console.error('❌ avvio-1572 [rosso]: la build non ha il preload del giro 1572 (non giudicato)'); process.exit(1); }
  const nLib = libs[0][1];
  html = html.replace(/<link rel="preload" as="script" href="\.\/[^"]+">\n?/g, '').replace(`<script src="./${nLib}"></script>\n`, '');
  html = html.replace('<title>', `<script src="./${nLib}"></script>\n<title>`);
}
fs.writeFileSync(path.join(DIST, 'index.html'), html);
const BASE = '/Carrier-manager-/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (!u.startsWith(BASE)) { r.writeHead(404); return r.end(); }
  u = u.slice(BASE.length) || 'index.html'; const f = path.join(DIST, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r); }).listen(0);
const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'allow' });
if (ROSSO) await ctx.addInitScript(() => { window.__CPM_NO_G1572 = 1; });
if (ROSSO3172) await ctx.addInitScript(() => { window.__CPM_NO_G3172 = 1; });
await ctx.addInitScript(() => { window.__CPM_MSG3172 = []; const t0 = performance.now(); const arma = () => { const m = document.getElementById('sp3msg'); if (!m) return setTimeout(arma, 20);
  new MutationObserver(() => window.__CPM_MSG3172.push([Math.round(performance.now() - t0), m.textContent || ''])).observe(m, { childList: true, characterData: true, subtree: true }); }; arma(); });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
const cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
const t0 = Date.now(); page.goto(`http://localhost:${port}${BASE}?app=twa`).catch(() => {});
let logo = null, gioco = null, vuoto = 0, vuotoMax = 0, lentoDetto = false, campioni = 0, avvisoVisto = false, tornato = '';
while (Date.now() - t0 < 100000) {
  await sleep(500);
  const s = await page.evaluate(() => { const ld = document.getElementById('ld'); const r = document.getElementById('root');
    const vis = ld && getComputedStyle(ld).display !== 'none' && +getComputedStyle(ld).opacity > 0.5;
    return { ld: !!ld, vis, root: r ? r.children.length : 0, msg: ((document.getElementById('sp3msg') || {}).textContent || '') }; }).catch(() => null);
  if (!s) continue; campioni++; const t = (Date.now() - t0) / 1000;
  if (logo == null && s.vis) logo = t;
  if (s.root > 0) { gioco = t; break; }
  if (logo != null && !s.vis) { vuoto += 0.5; vuotoMax = Math.max(vuotoMax, vuoto); } else vuoto = 0;
  if (t > 16 && /Rete lenta/.test(s.msg)) lentoDetto = true;
  /* [giro 3172 PO-3399] detto l'avviso, la schermata non torna ai messaggi calcistici (un cambio in dissolvenza rimasto in volo lo
     copriva dopo mezzo secondo: l'avviso si leggeva solo se il gioco arrivava tardi) */
  /* ogni scrittura del messaggio la registra un osservatore nella pagina (un campione ogni 0,5 s puo' perdere mezzo secondo) */
  const sq = await page.evaluate(() => (window.__CPM_MSG3172 || []).splice(0)).catch(() => []);
  for (const [tm, x] of sq) { if (/Rete lenta|primo avvio/.test(x)) avvisoVisto = true; else if (avvisoVisto && x && !tornato) tornato = `${(tm / 1000).toFixed(1)} s «${x.slice(0, 40)}»`; }
}
await b.close(); srv.close(); try { fs.rmSync(DIST, { recursive: true, force: true }); } catch (_e) {}
const lungo = gioco == null || gioco > 16;
console.log(`[${ROSSO3172 ? 'rosso3172' : ROSSO ? 'rosso' : 'verde'}] logo a ${logo ?? '—'} s · gioco a ${gioco ?? '—'} s · pagina vuota dopo il logo per ${vuotoMax} s · «Rete lenta» ${lentoDetto ? 'detto' : 'no'} · campioni ${campioni} · errori ${errs.length}`);
let ok, motivo;
if (!campioni || logo == null) { ok = false; motivo = 'non giudicato: nessun campione o logo mai visto'; }
else if (ROSSO3172) { ok = !!tornato; motivo = ok ? `senza il giro 3172 l'avviso viene coperto (${tornato})` : 'il rosso 3172 non riproduce l\'avviso coperto (guardiano cieco)'; }
else if (ROSSO) { ok = logo > 6 || vuotoMax >= 3; motivo = ok ? 'senza il giro 1572 torna il vuoto' : 'il rosso non riproduce il vuoto (guardiano cieco)'; }
else { const f = []; if (logo > 6) f.push(`logo a ${logo} s`); if (vuotoMax > 0) f.push(`pagina vuota ${vuotoMax} s`); if (gioco == null) f.push('il gioco non arriva in 100 s');
  if (lungo && !lentoDetto) f.push('oltre 15 s la schermata non dice «Rete lenta»'); if (tornato) f.push(`dopo l'avviso di rete lenta torna un messaggio calcistico (${tornato})`); if (errs.length) f.push('errori: ' + errs[0]); ok = !f.length; motivo = f.join(' · ') || 'logo subito, nessun vuoto, avviso di rete lenta'; }
console.log(`${ok ? '✅' : '❌'} avvio-1572 [${ROSSO3172 ? 'rosso3172' : ROSSO ? 'rosso' : 'verde'}]: ${motivo}`); process.exit(ok ? 0 : 1);
