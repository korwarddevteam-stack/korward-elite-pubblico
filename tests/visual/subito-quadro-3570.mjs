/* [giro 3570 · PO-3797] NEL FINALE DEL GOL SUBITO PORTA ED EROE STANNO AL CENTRO DI CIO' CHE SI VEDE.
   Film a passo fisso (film-1700) di due gol subiti (gi44, gi33), verde e rosso. A riquadro dell'esito aperto si vede la tela da -0,88 a 0,61 (misura del giro 1703). Ultimo secondo di scena, mediane:
   verde: traversa <= 0,5 e piedi dell'eroe <= -0,35 (meno di un terzo di quadro di solo prato). Rosso (__CPM_NO_G3570): in tutte e due le scene i piedi restano sopra -0,35, e in gi44 la traversa finisce oltre 0,61. */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const med = a => a.sort((x, y) => x - y)[a.length >> 1];
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3570-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '1', CPM_GI: '44,33', CPM_FALLO: 'goal_against', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + flag }, timeout: 170000 }, () => {
  let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const r = {}; for (const g of ['44', '33']) { const F = (S[g] || []).slice(-30).filter(f => f.hf && f.op && f.op.t); r[g] = F.length < 20 ? null : { traversa: med(F.map(f => f.op.t[1])), piedi: med(F.map(f => f.hf[1])) }; } ok(r); }); });
const [v, r] = await Promise.all([film(''), film(',__CPM_NO_G3570')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r)); const E = [];
for (const g of ['44', '33']) { if (!v[g] || !r[g]) { E.push(`gi${g}: non giudicato`); continue; } if (v[g].traversa > 0.5 || v[g].piedi > -0.35) E.push(`verde gi${g}: fuori posto`); if (r[g].piedi <= -0.35) E.push(`rosso gi${g}: CIECO`); }
if (r['44'] && r['44'].traversa <= 0.61) E.push('rosso gi44: traversa visibile, CIECO');
console.log(E.length ? '❌ subito-quadro-3570: ' + E.join(' · ') : '✅ subito-quadro-3570'); process.exit(E.length ? 1 : 0);
