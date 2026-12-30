#!/usr/bin/env node
// DOPO UNA MODIFICA AL GIOCO LA PAGINA SI TRADUCE UNA VOLTA SOLA (lib/precompila-237.mjs). Tre processi chiedono insieme la pagina di un sorgente mai visto (il gioco vero piu' un commento con
// un numero a caso). Si contano le traduzioni (testimone CPM_T237_TRAD, una riga per traduzione) e la memoria che ogni processo si tiene dopo, a pagina ottenuta.
// Verde: una traduzione, nessun processo oltre 400 MB, tre pagine uguali, nessuna serratura rimasta, e una serratura di un processo morto non blocca. Rosso (CPM_NO_UNA_TRADUZIONE=1), due processi: due traduzioni, oltre 600 MB.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const QUI = import.meta.dirname, D = fs.mkdtempSync(path.join(os.tmpdir(), 'una-')), CACHE = path.join(QUI, 'out', '.precompilata-237');
const giro = async (n, env, morta) => {
  const f = path.join(D, `g${Math.random()}.html`); fs.writeFileSync(f, fs.readFileSync(path.join(QUI, '..', '..', 'CARRIER-MANAGER-AV.html'), 'utf8') + `<!-- ${Math.random()} -->`);
  const h = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16), cf = path.join(CACHE, h + '.html'), log = f + '.log';
  if (morta) { fs.mkdirSync(CACHE, { recursive: true }); fs.writeFileSync(cf + '.lock', '999999999'); }
  const COD = `import(${JSON.stringify(pathToFileURL(path.join(QUI, 'lib', 'precompila-237.mjs')).href)}).then(m=>{const b=m.paginaTradotta(${JSON.stringify(f)});console.log(JSON.stringify({l:b.length,mb:Math.round(process.memoryUsage().rss/1048576)}))})`;
  const R = await Promise.all(Array.from({ length: n }, () => new Promise(ok => { let t = ''; const p = spawn(process.execPath, ['--input-type=module', '-e', COD], { env: { ...process.env, CPM_T237_TRAD: log, ...env }, stdio: ['ignore', 'pipe', 'inherit'] });
    p.stdout.on('data', d => t += d); p.on('exit', () => { try { ok(JSON.parse(t.trim().split('\n').pop())); } catch (e) { ok(null); } }); })));
  const trad = fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').length : 0, resta = fs.existsSync(cf + '.lock');
  fs.rmSync(cf, { force: true }); fs.rmSync(cf + '.lock', { force: true });
  return { trad, mb: R.map(r => r && r.mb), uguali: R.every(r => r && r.l > 1e6 && r.l === R[0].l), resta };
};
const v = await giro(3, { CPM_NO_UNA_TRADUZIONE: '' }, true), r = await giro(2, { CPM_NO_UNA_TRADUZIONE: '1' });
fs.rmSync(D, { recursive: true, force: true });
const okV = v.trad === 1 && v.uguali && !v.resta && Math.max(...v.mb) <= 400, okR = r.trad === 2 && r.uguali && Math.min(...r.mb) > 600;
console.log(`${okV ? '✓' : '✗'} verde ${JSON.stringify(v)}\n${okR ? '✓' : '✗'} rosso ${JSON.stringify(r)}\n${okV && okR ? '✅' : '❌'} una-traduzione: ${v.trad} traduzione per tre prove (prima una a testa)`);
process.exit(okV && okR ? 0 : 1);
