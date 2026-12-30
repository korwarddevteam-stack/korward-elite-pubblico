/* GUARDIANO murato-pallone-3849 (giro 3849 PO-4076): tiro del compagno murato, il pallone che torna verso la camera resta nel quadro.
   Banco a passo fisso, scene gi/azione/partenza qui sotto, tiro del compagno murato (__CPM_SPRECA174=blocked): quota dei fotogrammi dell'esito, dal muro in poi (ultimi 75), col pallone dentro lo schermo
   Misurato: verde 1,00 in tutte · rosso (__CPM_NO_G3849) 0,00 · 0,55 · 0,00. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SCENE = (process.env.CPM_SCENE ? JSON.parse(process.env.CPM_SCENE) : [[41, 2, 1], [25, 0, 1], [26, 0, 1]]);
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = ([gi, az, caso], fl) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'mp3849-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '1', CPM_CASO: String(caso), CPM_GI: String(gi), CPM_AZ: String(az), CPM_ESITO: 'fail', CPM_SEC: '6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_FLAGS: '__CPM_SPRECA174=blocked,__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {}
    const F = (S[gi] || []).filter(x => x.ph === 'hl_result').slice(-75); if (F.length < 75) return ok(null);
    let v = 0; for (let i = 1; i < F.length; i++) v = Math.max(v, Math.hypot(F[i].c[0] - F[i - 1].c[0], F[i].c[2] - F[i - 1].c[2]));
    ok({ n: `gi${gi}/${az}/${caso}`, palla: F.filter(f => d(f.b)).length / 75, basso: Math.min(...F.map(f => f.b ? f.b[1] : 0)), cam: v }); }); });
const R = [], V = []; for (const s of SCENE) { const [v, r] = await Promise.all([film(s, ''), film(s, ',__CPM_NO_G3849')]); V.push(v); R.push(r); }
const riga = A => A.map(x => x ? `${x.n} pallone ${x.palla.toFixed(2)} (piu' basso ${x.basso.toFixed(2)}, camera ${x.cam.toFixed(2)} u per fotogramma)` : 'manca').join(' · ');
console.log('VERDE', riga(V)); console.log('ROSSO', riga(R));
const letti = V.every(Boolean) && R.every(Boolean), ok = letti && V.every(x => x.palla >= 0.95), rosso = letti && R.filter(x => x.palla <= 0.7).length >= 2;
console.log(!letti ? '❌ NON GIUDICATO: scene mancanti' : `${ok && rosso ? '✅' : '❌'} murato-pallone-3849: verde ${ok ? 'buono' : 'NO'} (pallone nel quadro >= 0,95 in ogni scena), rosso ${rosso ? 'separa' : 'NON separa'} (<= 0,70 in almeno due)`);
process.exit(ok && rosso ? 0 : 1);
