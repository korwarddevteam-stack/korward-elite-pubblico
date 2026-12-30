/* [giro 3889 · PO-4116] GUARDIANO: IL DIFENSORE BATTUTO NON RESTA UNA STATUA DOPO IL GOL. Partita vera (seme 661, terza scena, «Piazzato nell'angolo basso»): a gol segnato
   l'avversario a un passo dall'eroe si dispera (gesto montato e mani all'altezza della testa sul corpo disegnato). Rosso __CPM_NO_G3889: braccia lungo i fianchi. Circa un minuto.
   Uso: CPM_CHROME=... node difensore-gol-3889.mjs */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const qui = path.dirname(new URL(import.meta.url).pathname);
const gioca = rosso => new Promise(ok => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'dg3889-'));
  const p = spawn('node', ['film-1700.mjs'], { cwd: qui, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, CPM_OUT: out, CPM_SEME: '661', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '412', CPM_H: '758',
    CPM_TETTO: '260000', CPM_ARRAY: '__CPM_G3889', CPM_FLAGS: rosso ? '__CPM_NO_G3889' : '' } });
  let log = ''; p.stdout.on('data', d => log += d); p.stderr.on('data', d => log += d);
  p.on('close', () => { let v = []; try { v = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) { log += e; } ok({ v, log }); });
});
const [V, R] = await Promise.all([gioca(false), gioca(true)]), righe = [];
const giudica = (n, q) => { const testa = q.v.find(x => 'd' in x), c = q.v.filter(x => 'g' in x), s = f => c.filter(f).reduce((a, x) => a + x.dt, 0);
  const r = { ok: !!(testa && testa.d != null && c.length > 20), gesto: s(x => x.g === 'miss'), su: s(x => x.m > -0.1), max: c.length ? Math.max(...c.map(x => x.m)) : null };
  righe.push(`${n}: difensore a ${testa ? testa.d : '?'} u · gesto montato ${r.gesto.toFixed(2)} s · mani alla testa ${r.su.toFixed(2)} s (mano piu' alta ${r.max} u dalla testa) · campioni ${c.length}`); if (!r.ok) righe.push('  ' + q.log.slice(-400)); return r; };
const v = giudica('verde', V), r = giudica('rosso', R);
const no = []; if (!v.ok) no.push('verde non giudicato'); else if (!(v.gesto >= 0.6 && v.su >= 0.4)) no.push('verde: il difensore resta fermo');
if (!r.ok) no.push('rosso non giudicato'); else if (r.gesto > 0 || r.su > 0) no.push('rosso: non separa');
console.log(righe.join('\n')); console.log((no.length ? '❌' : '✅') + ' difensore-gol-3889 ' + (no.length ? no.join(' · ') : '(verde + rosso)')); process.exit(no.length ? 1 : 0);
