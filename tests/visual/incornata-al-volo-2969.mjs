#!/usr/bin/env node
/* [giro 2969 · PO-3196] GUARDIANO: SUL CROSS IL COMPAGNO COLPISCE DI TESTA AL VOLO. gi46, cross riuscito, tempo finto di film-1700 (33 ms per fotogramma: non dipende dal banco).
   Dalla fine del volo si contano i fotogrammi col pallone sopra 1,2 m sotto gli 8 u/s, e il salto di quota all'arrivo.
   Verde: al massimo 2 fotogrammi di pausa e salto entro 0,2 u. Rosso (__CPM_NO_G2969): almeno 4 (il pallone resta attaccato alla fronte) e salto oltre 0,25. Dato assente = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'iv2969-'));
const film = (nome, flags) => new Promise(ok => { const out = path.join(TMP, nome); fs.mkdirSync(out);
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_GI: '46', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '6', CPM_OGNI: '0', CPM_FLAGS: flags } });
  const t = setTimeout(() => p.kill(), 240000); p.on('exit', () => { clearTimeout(t); try { ok(JSON.parse(fs.readFileSync(path.join(out, 'scene.json')))[46]); } catch (e) { ok(null); } }); });
const misura = F => { if (!F) return null; const f = F.findIndex((q, i) => i && F[i - 1].arc && !q.arc); if (f < 20 || F.length < f + 14) return null;
  const v = i => Math.hypot(...F[i].bw.map((q, j) => q - F[i - 1].bw[j])) / 0.033; let n = 0, su = 0;
  for (let i = f - 1; i < f + 12; i++) { if (F[i].bw[1] > 1.2 && v(i) < 8) n++; su = Math.max(su, F[i].bw[1] - F[i - 1].bw[1]); } return { quota: +F[f - 1].bw[1].toFixed(2), pausa: n, salto: +su.toFixed(2) }; };
const [v, r] = (await Promise.all([film('v', ''), film('r', '__CPM_NO_G2969')])).map(misura);
fs.rmSync(TMP, { recursive: true, force: true });
const okV = !!v && v.quota > 1.2 && v.pausa <= 2 && v.salto <= 0.2, okR = !!r && r.pausa >= 4 && r.salto > 0.25;
console.log(`ROSSO ${okR ? 'ok' : 'KO'}: ${JSON.stringify(r)}`); console.log(`VERDE ${okV ? 'ok' : 'KO'}: ${JSON.stringify(v)}`);
console.log(okV && okR ? '✅ incornata-al-volo-2969: il compagno colpisce il cross al volo' : '❌ incornata-al-volo-2969'); process.exit(okV && okR ? 0 : 1);
