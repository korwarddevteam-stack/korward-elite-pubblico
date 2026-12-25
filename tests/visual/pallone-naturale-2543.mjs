#!/usr/bin/env node
/* [giri 2543, 2708, 2709, 2710 · PO-2770, 2935, 2936, 2937] GUARDIANO: IL PALLONE NON SCATTA, NON SI PIANTA E NON SI SPEGNE. Dalla caccia larga (caccia-2543, 48 azioni vere).
   A · tiro del compagno (gi57): nei 14 fotogrammi dopo il calcio la velocita' resta la stessa (minima >= 80% della massima). Rosso: parte a 48 u/s e scende a 15.
   B · cross e punizione tesa (gi14, gi46): dal calcio dell'eroe al colpo di testa mai oltre 32 u/s. Rosso: scatto oltre 34 sul colpo di testa.
   C · eroe saltato (gi137, gi135, azione 1): finito il tocco il pallone rotola (>= 4 u/s nei 5 fotogrammi dopo). Rosso: fermo di colpo (sotto 1,5).
   D · cross del compagno per il terzo uomo (gi108, gi188): mai oltre 40 fotogrammi (1,3 s) in aria (sopra 0,6 m) sotto 7 u/s prima dell'arrivo in porta, e nessuno scatto da 48 u/s.
       Rosso: scatto oltre 44 in tutte e due (il galleggiare di 3 s di gi108 dipende dalle scene provate prima, il rosso non lo pretende).
   Il tempo e' quello finto di film-1700 (33 ms per fotogramma): il risultato non dipende dal carico del banco. Una scena che non da' il dato = rosso.
   Uso: node pallone-naturale-2543.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'pn2543-'));
const film = (nome, gi, az, esito, sec, flags) => new Promise(ok => { const out = path.join(TMP, nome); fs.mkdirSync(out);
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_GI: gi, CPM_AZ: String(az), CPM_ESITO: esito, CPM_SEC: String(sec), CPM_OGNI: '0', CPM_FLAGS: flags } });
  const t = setTimeout(() => p.kill(), 240000); p.on('exit', () => { clearTimeout(t); try { ok(JSON.parse(fs.readFileSync(path.join(out, 'scene.json')))); } catch (e) { ok({}); } }); });
const vel = F => F.map((f, i) => i ? Math.hypot(...f.bw.map((q, j) => q - F[i - 1].bw[j])) / 0.033 : 0);
const fine = F => F.findIndex((f, i) => i && F[i - 1].arc && !f.arc);
const tiro = F => { if (!F) return null; const v = vel(F), f = fine(F), i0 = v.findIndex((q, i) => i > f + 2 && q > 20); if (f < 0 || i0 < 0) return null; const s = v.slice(i0 + 1, i0 + 15);
  return s.length < 14 ? null : +(Math.min(...s) / Math.max(...s)).toFixed(2); };
const testa = F => { if (!F) return null; const i1 = fine(F); return i1 < 20 ? null : +Math.max(...vel(F).slice(2, i1 + 2)).toFixed(1); };
const rotola = F => { if (!F) return null; const i1 = fine(F); return i1 < 5 ? null : +Math.min(...vel(F).slice(i1, i1 + 5)).toFixed(1); };
const terzo = F => { if (!F) return null; const i1 = fine(F), v = vel(F); if (i1 < 5 || F.length < i1 + 90) return null; let k = F.findIndex((f, i) => i > i1 && f.bw[0] > 47); if (k < 0) k = F.length;
  return { gal: F.filter((f, i) => i > i1 + 2 && i < k && f.bw[1] > 0.6 && v[i] < 7).length, max: +Math.max(...v.slice(i1 + 3, k)).toFixed(1) }; };
let ko = 0;
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const fl = br === 'rosso' ? '__CPM_NO_G2543,__CPM_NO_G2708,__CPM_NO_G2709,__CPM_NO_G2710' : '';
  const [S, D, T, U] = await Promise.all([film(br + 'a', '57,14,46', 0, 'success', 7, fl), film(br + 'c', '137,135', 1, 'fail', 3.5, fl), film(br + 'd', '108', 0, 'success', 7, fl), film(br + 'e', '188', 0, 'success', 7, fl)]);
  const A = [tiro(S[57])], B = [testa(S[14]), testa(S[46])], C = [rotola(D[137]), rotola(D[135])], G = [terzo(T[108]), terzo(U[188])], giud = [...A, ...B, ...C, ...G].every(x => x != null);
  const e = br === 'verde' ? [Math.min(...A) >= 0.8, Math.max(...B) <= 32, Math.min(...C) >= 4, giud && Math.max(G[0].gal, G[1].gal) <= 40, giud && Math.max(G[0].max, G[1].max) <= 36] : [Math.min(...A) < 0.6, Math.max(...B) > 34, Math.min(...C) < 1.5, giud && Math.min(G[0].max, G[1].max) > 44];
  const ok = giud && e.every(Boolean); if (!ok) ko = 1;
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: A tiro del compagno minima/massima ${A.join(' e ')} · B massimo fino alla testa ${B.join(' e ')} u/s · C dopo il tocco che salta l'eroe ${C.join(' e ')} u/s · D terzo uomo ${JSON.stringify(G)}${giud ? '' : ' · NON GIUDICATO'}`);
}
fs.rmSync(TMP, { recursive: true, force: true });
console.log(ko ? '❌ pallone-naturale-2543 ROSSO' : '✅ pallone-naturale-2543: il pallone non scatta, non si pianta e non si spegne'); process.exit(ko);
