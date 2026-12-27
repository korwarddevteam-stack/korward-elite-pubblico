// [giro 2178 PO-2405] I PRIMI PIANI SOLO QUANDO CONTANO («Troppo tempo perso a zoomare sull'eroe ad ogni highlights e sul tiratore», poi «Una via di mezzo»).
// La stessa partita vera a passo fisso (ritmo-1979.mjs, seme 23) coi due bracci: secondi per highlight in cui l'eroe si vede da vicino (camera bassa dell'apertura, oppure eroe alto almeno il 20% del quadro).
// Verde: il primo highlight ha la sua apertura ma sotto 1,7 s; negli altri zero apertura da vicino; in media meno di meta' del rosso. Rosso (__CPM_NO_G2178): apertura da vicino in ogni highlight.
// La durata totale non deve crescere e gli highlight devono essere gli stessi (scelte ed esiti non toccati).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const d = fs.mkdtempSync(path.join(os.tmpdir(), 'mv2178-'));
const gioca = (nome, flags) => new Promise(ok => { const f = path.join(d, nome), p = spawn(process.execPath, ['ritmo-1979.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_SOLO: 'verde', CPM_BRACCIO: '', CPM_JSON: f, CPM_FLAGS: flags } });
  p.on('exit', () => { try { ok(JSON.parse(fs.readFileSync(f + '-verde'))); } catch (e) { ok(null); } }); });
const alt = q => !q.hf || !q.hh || q.hf[2] >= 1 || q.hh[2] >= 1 || Math.abs((q.hf[0] + q.hh[0]) / 2) > 1.1 || Math.abs((q.hf[1] + q.hh[1]) / 2) > 1.1 /* [giro 2819] nel tiro del compagno l'eroe sta sotto il bordo basso, nell'angolo: non e' un suo primo piano (contava 3 s) */ ? 0 : Math.abs(q.hh[1] - q.hf[1]) / 2;
const conta = R => { const H = {}; for (const q of R) { if (!q.ph.startsWith('hl_') || !q.c) continue; const h = H[q.hl] = H[q.hl] || { ap: 0, vicino: 0, tot: 0 }; h.tot += 0.033;
    const a = q.ph === 'hl_intro' ? q.c[1] < 3 : false; if (a) h.ap += 0.033; if (a || (q.ph !== 'hl_intro' && alt(q) >= 0.2)) h.vicino += 0.033; } return Object.values(H); };
let ko = 0; const dice = (ok, t) => { console.log((ok ? '✅ ' : '❌ ') + t); if (!ok) ko++; };
const [V, R] = await Promise.all([gioca('v', '__CPM_CONTA2178=,__CPM_NO_G3118'), gioca('r', '__CPM_CONTA2178=,__CPM_NO_G2178,__CPM_NO_G3118')/* [giro 3118] senza quel giro il primo highlight ha ancora la sua apertura: qui si giudica solo il 2178 */]);
fs.rmSync(d, { recursive: true, force: true });
if (!V || !R) { console.log('❌ partita non giudicata'); process.exit(1); }
const v = conta(V), r = conta(R), m = (H, k) => H.reduce((s, h) => s + h[k], 0) / Math.max(1, H.length);
for (const [n, H] of [['verde', v], ['rosso', r]]) console.log(`  ${n}: ${H.length} highlight · da vicino ${m(H, 'vicino').toFixed(2)} s · apertura ${H.map(h => h.ap.toFixed(1)).join(' ')} · durata ${m(H, 'tot').toFixed(2)} s`);
dice(v.length >= 3 && v.length === r.length, `stessi highlight nei due bracci (${v.length} e ${r.length})`);
dice(v[0].ap >= 0.5 && v[0].ap <= 1.7, `primo highlight: apertura da vicino ${v[0].ap.toFixed(2)} s (fra 0,5 e 1,7)`);
dice(v.slice(1).every(h => h.ap <= 0.1), 'negli altri highlight nessuna apertura da vicino');
dice(m(v, 'vicino') <= m(r, 'vicino') * 0.5, `eroe da vicino ${m(v, 'vicino').toFixed(2)} s per highlight contro ${m(r, 'vicino').toFixed(2)} (max meta')`);
dice(m(v, 'tot') <= m(r, 'tot') + 0.15, 'la durata non cresce');
dice(r.filter(h => h.ap > 1).length === r.length, 'rosso: apertura da vicino in ogni highlight');
console.log(ko ? 'mezza-via-2178 ❌' : 'mezza-via-2178 ✅'); process.exit(ko ? 1 : 0);
