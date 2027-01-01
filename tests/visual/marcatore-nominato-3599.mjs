/* [giro 3599 · PO-3826] DAVANTI ALL'EROE STA IL DIFENSORE CHE LA SCRITTA NOMINA.
   Due partite vere a passo fisso (film-1700, semi 731 e 736, difensore, tutti gli highlight fino al settimo), braccio verde e rosso. Testimone __CPM_W266L al primo fotogramma della scelta:
   per ogni scena il difensore nominato dal motore e l'avversario di movimento piu' vicino all'eroe, misurati sui corpi. Si giudicano le scene in cui il nominato ha preso il posto di un altro
   (scambio _sw219). Verde: il nominato non sta mai oltre 4 u piu' lontano del piu' vicino. Rosso (__CPM_NO_G3599): succede almeno una volta. Meno di 3 scene con lo scambio = non giudicato = rosso. */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (seme, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3599-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_HL: '7', CPM_RUOLO: 'Difensore', CPM_POLITICA: 'seeded', CPM_TOD: 'day', CPM_OGNI: '9999', CPM_MAXF: '1', CPM_ARRAY: '__CPM_W266L', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0,__CPM_W266' + flag }, timeout: 540000/* [giro 4074] su GitHub due partite intere non stanno in 170 s: il film veniva interrotto e non restava nessuna scena */ }, () => {
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')) || []; } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  ok(A.filter(a => a.dif && a.vic && a.dif.sw != null).map(a => ({ s: seme, min: a.cast && a.cast.min, chi: a.dif.nome, d: a.dif.d, vicino: a.vic.nome, dv: a.vic.d }))); }); });
const braccio = async flag => { const R = []; for (const s of ['731', '736']) R.push(...await film(s, flag)); return R; };
const [v, r] = await Promise.all([braccio(''), braccio(',__CPM_NO_G3599')]), brutte = R => R.filter(a => a.d - a.dv > 4);
console.log('verde', v.length, 'scene, lontane', JSON.stringify(brutte(v))); console.log('rosso', r.length, 'scene, lontane', JSON.stringify(brutte(r)));
const E = []; if (v.length < 3) E.push('verde: non giudicato'); else if (brutte(v).length) E.push('verde: davanti all\'eroe non c\'e\' il difensore nominato'); if (r.length < 3) E.push('rosso: non giudicato'); else if (!brutte(r).length) E.push('rosso: CIECO');
console.log(E.length ? '❌ marcatore-nominato-3599: ' + E.join(' · ') : '✅ marcatore-nominato-3599'); process.exit(E.length ? 1 : 0);
