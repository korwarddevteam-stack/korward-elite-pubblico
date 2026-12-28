#!/usr/bin/env node
/* [giro 3511 · PO-3738] GUARDIANO: CALCIATO IL PALLONE, IL TIRO SI VEDE A VELOCITA' VERA (Antonio 25/12 «le conclusioni sono veramente poco naturali»).
   Scene forzate di tiro di piede con la costruzione (film-1700, passo fisso di 33 ms). Per ogni scena: velocita' del pallone SULLO SCHERMO (u per secondo di orologio, mediana dei
   fotogrammi del volo dopo i primi 0,15 s) divisa per la velocita' del volo nel tempo della scena (distanza / durata, testimone __CPM_TIRO801).
   Verde: mediana dei rapporti almeno 0,85 e nessuna scena oltre 36 u/s. Rosso (__CPM_NO_G3511): mediana sotto 0,75. Il calcio e' il primo di quattro fotogrammi di fila oltre 8,5 u/s (la conduzione sta sotto 7). La misura si chiude col volo: su una parata il pallone non arriva al bersaglio. Scena senza calcio, murata o a pallonetto = non giudicata; servono almeno 4 scene per braccio. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GRUPPI = ['27,98,116', '160,110,40,93'];
const film = (gi, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv3511-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '1', CPM_GI: gi, CPM_AZ: '0', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.5', CPM_ARRAY: '__CPM_TIRO801', CPM_FLAGS: rosso ? '__CPM_NO_G3511' : '' } });
  const t = setTimeout(() => p.kill(), 420000); p.on('exit', () => { clearTimeout(t); let S = {}, A = []; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine({ S, A }); }); });
const med = L => { const o = L.slice().sort((a, z) => a - z); return o[o.length >> 1]; };
const leggi = ({ S, A }) => Object.entries(S).map(([g, F]) => { const o = A.filter(z => z.k % 10000 === +g).at(-1), no = perche => ({ g, perche }); if (!o || o.t !== 'shot') return no('nessun tiro'); if (o.es === 'blocked' || o.v === 'shot_chip') return no(o.es === 'blocked' ? 'murato' : 'pallonetto');
  const P = F.map(f => f.bw), v = P.map((p, i) => i && p && P[i - 1] ? Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1], p[2] - P[i - 1][2]) / 0.033 : 0), arco = F.findIndex(f => f.arc); if (arco < 0) return no('nessun arco');
  let k = -1; for (let i = arco + 4; i < v.length - 3; i++) if (Math.min(v[i], v[i + 1], v[i + 2], v[i + 3]) > 8.5) { k = i; break; } if (k < 0) return no('nessun calcio');
  const l = Math.hypot(o.tx - P[k - 1][0], o.tz - P[k - 1][2]), vera = l / o.dur, dentro = []; for (let i = k + 5; i < v.length && F[i].arc && Math.hypot(P[i][0] - P[k - 1][0], P[i][2] - P[k - 1][2]) < l * 0.9; i++) dentro.push(v[i]); if (dentro.length < 3) return no('volo troppo corto');
  const sch = med(dentro); return { g, r: +(sch / vera).toFixed(2), sch: +sch.toFixed(1), vera: +vera.toFixed(1) }; });
const esito = {}; for (const rosso of [false, true]) { const L = (await Promise.all(GRUPPI.map(g => film(g, rosso)))).flatMap(leggi), G = L.filter(z => z.r != null), n = rosso ? 'rosso' : 'verde';
  for (const z of L) console.log(`  ${n} gi${z.g}: ${z.r == null ? z.perche + ', non giudicata' : `sullo schermo ${z.sch} u/s, nella scena ${z.vera} (rapporto ${z.r})`}`);
  const m = G.length ? med(G.map(z => z.r)) : 0, mx = Math.max(0, ...G.map(z => z.sch)); esito[n] = G.length >= 4 && (rosso ? m < 0.75 : m >= 0.85 && mx <= 36); console.log(`${n.toUpperCase()} ${esito[n] ? 'ok' : 'KO'}: rapporto mediano ${m} su ${G.length} scene, massimo ${mx} u/s`); }
const ok = esito.verde && esito.rosso; console.log(ok ? '✅ tiro-vivo-3511: il tiro si vede a velocita\' vera' : '❌ tiro-vivo-3511 ROSSO'); process.exit(ok ? 0 : 1);
