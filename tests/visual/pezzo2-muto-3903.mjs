#!/usr/bin/env node
/* [giro 3903 · PO-4130, Antonio 29/12 «deve essere veloce, stabile e di qualita' il gioco»] IL SECONDO FILE DEL GIOCO SENZA RISPOSTA.
   Sul sito il gioco e' in due file: la Home sta nel primo, carriera e partita nel secondo. Qui la prima richiesta del secondo file non risponde mai (ne' dati ne' errore); la seconda risponde.
   Si tocca «Continua» e si aspetta la carriera vera. Verde: aperta entro 30 s, due richieste. Rosso __CPM_NO_G3903: dopo 30 s ancora sull'attesa. Terzo braccio, rete sana: una richiesta sola. */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { chromium } from 'playwright';
const QUI = path.dirname(new URL(import.meta.url).pathname), ROOT = path.resolve(QUI, '..', '..'), DIR = path.join(ROOT, 'dist-web');
if (!process.env.CPM_NO_BUILD3903) execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
const save = (() => { const j = JSON.parse(fs.readFileSync(path.join(QUI, 'fixtures/save-1535-carriera.json'), 'utf8')); const s = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; s.player.tutorialDone = true; return s; })();
const M = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const br = await chromium.launch({ executablePath: process.env.CPM_CHROME || '/opt/pw-browsers/chromium' });
async function braccio(nome, muto, rosso) {
  let n = 0; const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; if (/\/app2-/.test(p) && ++n === 1 && muto) return;
    const f = path.join(DIR, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': M[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); }).listen(0);
  const ctx = await br.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'block' }), pg = await ctx.newPage(), err = []; pg.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { if (r) window.__CPM_NO_G3903 = 1; try { if (!sessionStorage.getItem('g3903')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g3903', '1'); } } catch (e) {} }, [save, rosso]);
  await pg.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'domcontentloaded' });
  const home = await pg.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /Continua/.test(b.innerText)), null, { timeout: 60000 }).then(() => true, () => false);
  const T = Date.now(); if (home) await pg.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => /Continua/.test(b.innerText)).pop(); b.click(); });
  const vera = home && await pg.waitForFunction(() => window.__CPM_PEZZO2 === 1 && !document.querySelector('[data-attesa3039]') && /Settimana/.test(document.body.innerText), null, { timeout: 30000 }).then(() => true, () => false);
  const o = { home, vera, s: (Date.now() - T) / 1000, n, err: err.length }; console.log(`BRACCIO ${nome}: Home ${home} · carriera ${vera ? 'aperta dopo ' + o.s.toFixed(1) + ' s' : 'NON aperta in 30 s'} · richieste del secondo file ${n} · errori ${err.length} ${err[0] || ''}`);
  await ctx.close(); srv.closeAllConnections(); srv.close(); return o;
}
const [v, r] = await Promise.all([braccio('verde', true, false), braccio('rosso', true, true)]), s = await braccio('rete sana', false, false); await br.close();
const verde = v.vera && v.n === 2 && !v.err && s.vera && s.n === 1 && !s.err, rosso = r.home && !r.vera;
console.log(verde && rosso ? 'VERDE: il secondo file si richiede e la carriera si apre; senza la correzione resta sull\'attesa' : !verde ? 'ROSSO: la carriera non si apre come deve' : 'ROSSO NON VISTO: senza la correzione si apre lo stesso'); process.exit(verde && rosso ? 0 : 1);
