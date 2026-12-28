/* GIRO 3210 (PO-3437) — «Rigore con giocatori dentro l'area» (Antonio, 27/12, con foto).
   Partita VERA dal salvataggio della settimana 12 (misura-3210.mjs): si gioca fino al 9', il motore fischia un rigore per l'eroe e all'apertura
   della scena sei corpi stanno ancora in area con addosso la festa dell'azione prima (il caso della foto). Dall'annuncio fino al calcio, in OGNI
   fotogramma dopo il disegno:
     A) in area (16,5 m disegnati) e nella lunetta (9,15 m dal dischetto) solo eroe e portiere, delle due squadre;
     B) il pallone sta sul dischetto disegnato (37,6 · 0), scarto massimo 0,15 u;
     C) l'eroe aspetta DIETRO il pallone, almeno 0,5 u, e a non piu' di 1,5 u di lato.
   Braccio rosso (__CPM_NO_G3210): la stessa partita deve mostrare almeno quattro intrusi.
   Uso: npm run rigore-area-3210   (circa 8 minuti; CPM_RAPIDO=1 = solo verde) */
import { spawn } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'rig3210-')), X = 37.6;
const gioca = (nome, flag) => new Promise(ok => {
  const out = path.join(DIR, nome + '.json');
  const p = spawn(process.execPath, ['misura-3210.mjs'], { env: { ...process.env, CPM_KIND: 'pen', CPM_MIN: '8', CPM_PROVOCA: '1', CPM_FLAGS: flag, CPM_OUT: out, CPM_TETTO: '780000' } });
  let log = ''; p.stdout.on('data', d => log += d); p.stderr.on('data', d => log += d);
  p.on('close', () => { let L = []; try { L = JSON.parse(fs.readFileSync(out, 'utf8')); } catch (e) {} ok({ nome, L, log }); });
});
function giudica({ nome, L }) {
  let via = false, b0 = null, n = 0, lettura = 0; const intr = new Map(); let maxIntr = 0, palla = 0, dietro = 9, lato = 0, corpi = 99;
  for (const f of L) {
    if (f.ph !== 'hl_result') { b0 = f.b; lettura++; } else if (!b0 || Math.hypot(f.b[0] - b0[0], f.b[2] - b0[2]) > 0.3) via = true;
    if (via) break; n++;
    const q = f.L.filter(p => (p[0] === 'h' || p[0] === 'a') && ((p[1] >= 32.1 && Math.abs(p[2]) <= 20.16) || Math.hypot(p[1] - X, p[2]) < 9.15));
    if (q.length > maxIntr) maxIntr = q.length; if (q.length) intr.set(f.ph, Math.max(intr.get(f.ph) || 0, q.length));
    corpi = Math.min(corpi, f.L.filter(p => p[0] === 'h' || p[0] === 'a').length);
    if (f.ph !== 'hl_result') palla = Math.max(palla, Math.hypot(f.b[0] - X, f.b[2]));/* dopo la scelta il calcio e' il primo spostamento oltre 0,3 u: con i fotogrammi radi del runner un inizio di volo passava per pallone spostato */
    const e = f.L.find(p => p[0] === 'E'); if (e && f.ph !== 'hl_result') { dietro = Math.min(dietro, f.b[0] - e[1]); lato = Math.max(lato, Math.abs(e[2] - f.b[2])); }
  }
  const r = { nome, n, lettura, corpi, intrusi: maxIntr, fasi: [...intr].map(v => v.join(':')).join(' '), palla: +palla.toFixed(2), dietro: +dietro.toFixed(2), lato: +lato.toFixed(2), calcio: via };
  console.log(`[${nome}] fotogrammi prima del calcio ${n} (lettura ${lettura}) · corpi di movimento ${corpi} · intrusi in area o lunetta ${maxIntr}${r.fasi ? ' (' + r.fasi + ')' : ''} · pallone dal dischetto ${r.palla} · eroe dietro il pallone ${r.dietro}, di lato ${r.lato} · calcio ${via ? 'visto' : 'NON visto'}`); return r;
}
const R = await Promise.all([gioca('verde', ''), ...(process.env.CPM_RAPIDO ? [] : [gioca('rosso', '__CPM_NO_G3210')])]);
/* [giro 3269] almeno 8 fotogrammi di lettura (erano 12): sul runner lento di GitHub la stessa attesa ne da' 11 */
const guasti = [], [v, r] = R.map(giudica);
if (v.lettura < 8 || v.corpi < 18 || !v.calcio) { guasti.push('verde NON GIUDICATO: scena non vista fino al calcio'); console.log(R[0].log.slice(-900)); }
else { if (v.intrusi) guasti.push(`A ${v.intrusi} giocatori in area prima del calcio`); if (v.palla > 0.15) guasti.push(`B pallone a ${v.palla} dal dischetto`); if (v.dietro < 0.5 || v.lato > 1.5) guasti.push(`C eroe non dietro il pallone (${v.dietro}, lato ${v.lato})`); }
if (r && !(r.lettura >= 8 && r.intrusi >= 4)) guasti.push(`il braccio rosso non mostra il difetto (${r.intrusi} intrusi)`);
console.log(guasti.length ? 'ROSSO: ' + guasti.join(' · ') : 'VERDE: rigore con area e lunetta libere, pallone sul dischetto, eroe dietro il pallone');
process.exit(guasti.length ? 1 : 0);
