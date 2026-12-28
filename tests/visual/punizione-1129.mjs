#!/usr/bin/env node
/* [giro 1005 PO-1129 — rosso __CPM_NO_G1129] GUARDIANO «LO STRUMENTO DI PROVA DELLE PUNIZIONI ESERCITA DAVVERO IL RAMO "GIA' CALCIATO"».
   Il giro 932 aveva lasciato la prova (B) «non esercitata»: nel gioco la punizione dell'eroe entra come scena in piu' e il motore la aspetta,
   quindi il ramo «gia' calciato» della scena programmata (src/15, giri 191/932) non si presentava mai. Lo strumento (solo ?cpmtest=1,
   __CPM_PROVA_PUN1129, con __CPM_PROVA_GIACALCIATO204 = niente ponte) fa due cose: (1) la punizione dell'eroe non entra come scena in piu'
   ma resta il fatto corrente; (2) la scena programmata aspetta (al piu' 8 minuti) che il motore l'abbia calciata.
   VERDE (3 partite vere, sonda-rigore-139 con CPM_PIAZ=1 CPM_K=0): almeno una punizione deviata (testimone __CPM_PUN1129M), almeno una
   trovata gia' calciata (__CPM_PUN932M) e tutte quelle trovate aperte in scena di sola visione, nessun errore in pagina.
   ROSSO __CPM_NO_G1129: lo strumento si spegne (0 deviate): il guardiano lo deve dichiarare NON ESERCITATO = rosso.
   Uso: node punizione-1129.mjs · CPM_SOLO=verde|rosso · CPM_NOMI=q2,q3,q4 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const SOLO = process.env.CPM_SOLO || '', OUT = process.env.CPM_TMP || '/tmp';
const NOMI = (process.env.CPM_NOMI || 'q2,q3,q4').split(',');
const gioca = (rosso) => new Promise((ok) => { const f = `${OUT}/punizione-1129-${rosso ? 'rosso' : 'verde'}.json`; try { fs.unlinkSync(f); } catch (e) {}
  const p = spawn('node', ['sonda-rigore-139.mjs'], { env: { ...process.env, CPM_NOMI: NOMI.join(','), CPM_PAR: String(NOMI.length), CPM_K: '0', CPM_PROD: '1', CPM_PROVA204: '1', CPM_PROVA1040: '1'/* [giro 3305] il motore calcia il piazzato al terzo passo, come in piazzato-204: senza, la scena lo trovava sempre ancora da battere */, CPM_PROVA1129: '1', CPM_ROSSO1129: rosso ? '1' : '', CPM_PIAZ: '1', CPM_OUT: f }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  p.on('close', () => { let J = null; try { J = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) {} ok({ J, log }); }); });
function giudica(r, rosso) {
  const res = (r.J && r.J.res) || []; if (!res.length) return { ok: false, righe: [`❌ nessun risultato dalla sonda: ${r.log.slice(-300)}`] };
  const dev = res.reduce((a, x) => a + (x.pun1129 || []).length, 0), gia = res.flatMap(x => (x.pun932 || []).map(q => ({ ...q, p: x.nome })));
  const errs = res.reduce((a, x) => a + (x.errs | 0), 0), chiuse = gia.filter(q => !q.aperta);
  const tx = `deviate ${dev} · trovate gia' calciate ${gia.length} (aperte ${gia.length - chiuse.length}${gia.some(q => q.ult && q.ult.eroe) ? ', con l\'eroe battitore' : ', battitore compagno'}) · errori ${errs}`;
  if (rosso) { const ok = dev === 0 && errs === 0;/* [giro 3366] il ramo «gia' calciato» oggi capita anche da solo in una partita su tre: lo strumento spento si riconosce dalle deviate */ return { ok, righe: [`${ok ? '✅' : '❌'} rosso __CPM_NO_G1129: ${tx} (atteso: 0 deviate, strumento spento)`] }; }
  const ok = dev >= 1 && gia.length >= 1 && !chiuse.length && errs === 0;
  return { ok, righe: [`${ok ? '✅' : '❌'} verde: ${tx}${dev < 1 ? ' — NESSUNA punizione deviata' : gia.length < 1 ? ' — ramo «gia\' calciato» NON ESERCITATO' : ''}${chiuse.length ? ` — chiuse: ${chiuse.map(q => `${q.p} ${q.min}' ${q.perche}`).join(', ')}` : ''}`] };
}
let tutto = true;
const bracci = [false, true].filter(r => !SOLO || SOLO === (r ? 'rosso' : 'verde'));
const R = await Promise.all(bracci.map(r => gioca(r)));
bracci.forEach((rosso, i) => { const g = giudica(R[i], rosso); for (const x of g.righe) console.log(x); tutto = tutto && g.ok; });
console.log(tutto ? '✅ punizione-1129 verde (e il rosso si vede)' : '❌ punizione-1129 rosso');
process.exit(tutto ? 0 : 1);
