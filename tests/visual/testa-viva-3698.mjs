#!/usr/bin/env node
/* [giro 3698 · PO-3925] GUARDIANO: IL COLPO DI TESTA SI VEDE A VELOCITA' VERA (seguito di tiro-vivo-3511, che valeva solo per il piede).
   Sei scene forzate di testa con la costruzione (film-1700, passo fisso di 33 ms, corpi accesi). Velocita' del pallone SULLO SCHERMO nel volo, saltati i primi 5 fotogrammi (mediana).
   Verde: ogni scena fra 11 e 30 u/s, mediana delle scene almeno 14 e, sulle scene giudicate in entrambi i bracci, almeno 1,2 volte il rosso (__CPM_NO_G3698); rosso: almeno una scena sotto 8,5 u/s.
   Servono 4 scene giudicate per braccio (una murata o deviata non si giudica). */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GRUPPI = (process.env.CPM_GRUPPI || '6,7,80;64,86,171').split(';');
const film = (gi, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv3698-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '1', CPM_GI: gi, CPM_AZ: '0', CPM_SEC: '3.5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.5', CPM_FLAGS: rosso ? '__CPM_NO_G3698' : '' } });
  const t = setTimeout(() => p.kill(), 600000); p.on('exit', () => { clearTimeout(t); let S = {}; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) { /* nessuna scena */ } fs.rmSync(dir, { recursive: true, force: true }); fine(gi.split(',').map(g => leggi(g, S[g]))); }); });
const med = L => { const o = L.slice().sort((a, z) => a - z); return o[o.length >> 1]; };
const leggi = (g, F) => { if (!F) return { g, perche: 'nessuna scena' }; const P = F.map(f => f.bw), v = P.map((p, i) => i && p && P[i - 1] ? Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1], p[2] - P[i - 1][2]) / 0.033 : 0), a = F.findIndex(f => f.arc); if (a < 0) return { g, perche: 'nessun volo' };
  let k = -1; for (let i = a + 2; i < v.length - 3; i++) if (Math.min(v[i], v[i + 1], v[i + 2]) > 5.5) { k = i; break; } if (k < 0) return { g, perche: 'nessun colpo' };
  const L = []; for (let i = k + 5; i < v.length && F[i].arc; i++) L.push(v[i]); return L.length < 3 ? { g, perche: 'volo troppo corto' } : { g, v: +med(L).toFixed(1) }; };
const R = {}; for (const n of ['verde', 'rosso']) { R[n] = (await Promise.all(GRUPPI.map(g => film(g, n === 'rosso')))).flat(); for (const z of R[n]) console.log(`  ${n} gi${z.g}: ${z.v == null ? z.perche + ', non giudicata' : z.v + ' u/s sullo schermo'}`); }
const V = R.verde.filter(z => z.v), O = R.rosso.filter(z => z.v), rap = V.map(z => [z, O.find(o => o.g === z.g)]).filter(c => c[1]).map(([z, o]) => z.v / o.v), ko = [];
if (V.length < 4 || O.length < 4) ko.push(`giudicate ${V.length} e ${O.length}, ne servono 4`);
for (const z of V) if (z.v < 11 || z.v > 30) ko.push(`verde gi${z.g} a ${z.v} u/s`);
if (V.length && med(V.map(z => z.v)) < 14) ko.push(`mediana verde ${med(V.map(z => z.v))}`);
if (!rap.length || med(rap) < 1.2) ko.push(`verde solo ${rap.length ? med(rap).toFixed(2) : 0} volte il rosso`);
if (!O.some(z => z.v < 8.5)) ko.push('nel rosso nessuna scena lenta');
console.log(ko.length ? '❌ testa-viva-3698 ROSSO: ' + ko.join(' · ') : `✅ testa-viva-3698: il colpo di testa si vede a velocita' vera (mediana ${med(V.map(z => z.v))} u/s, ${med(rap).toFixed(2)} volte il rosso)`); process.exit(ko.length ? 1 : 0);
