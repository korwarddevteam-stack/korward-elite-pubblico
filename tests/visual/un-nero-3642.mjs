/* GUARDIANO un-nero-3642 (giro 3642 PO-3869): nel cross col dribbling a meta' azione niente secondo nero un secondo dopo quello dell'esito.
   Cinque azioni riuscite, due volte ciascuna, seme 7, passo fisso: richieste di stacco per mettere a posto l'uomo del duello, e la sua distanza dal posto quando il dribbling comincia.
   [giro 3799] il cross dalla fascia senza finta non ha piu' il duello: qui si spegne quella regola nei due bracci, senno' restano 2 duelli su 10 e il controllo non giudica.
   Misurato: verde 0 neri, uomo a 3,1-4,6 u all'inizio e poi sotto 1 u · rosso (__CPM_NO_G3642) 6 neri a 1,19 s, uomo fino a 18 u. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = [17, 46, 82, 42, 77, 17, 46, 82, 42, 77]; // due volte: la variante dell'azione cambia con l'ordine
const braccio = fl => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'un3642-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_GI: GI.join(), CPM_ESITO: 'success', CPM_SEC: '3', CPM_OGNI: '0', CPM_ARRAY: '__CPM_G3642', CPM_FLAGS: '__CPM_NO_G3799,__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')) || []; } catch (e) {}
    const O = {}; for (const r of A) { const d = O[r[1]] = O[r[1]] || { neri: [], u: [] }; (r[0] === 'nero' ? d.neri : d.u).push(r[2]); }
    ok(Object.values(O).filter(d => d.u.length)); }); });
const [V, R] = await Promise.all([braccio(''), braccio(',__CPM_NO_G3642')]);
const neri = A => A.reduce((s, d) => s + d.neri.length, 0), riga = A => A.map(d => `neri ${d.neri.length} · uomo da ${d.u[0]} a ${Math.min(...d.u)}`).join(' | ');
console.log('VERDE', riga(V)); console.log('ROSSO', riga(R));
const letti = V.length >= 6 && R.length >= 6, ok = letti && neri(V) === 0 && V.every(d => d.u[0] <= 6 && Math.min(...d.u) <= 1.5), rosso = letti && neri(R) >= 4;
console.log(!letti ? `❌ NON GIUDICATO: duelli letti ${V.length} e ${R.length} (>= 6)` : `${ok && rosso ? '✅' : '❌'} neri in piu': verde ${neri(V)} (0), rosso ${neri(R)} (>= 4)`);
process.exit(ok && rosso ? 0 : 1);
