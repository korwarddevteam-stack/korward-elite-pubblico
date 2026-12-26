#!/usr/bin/env node
/* [giro 3053 · PO-3280] GUARDIANO «al fischio d'inizio il pallone sta al centro» — `npm run avvio-3053`.
   La prima riga del 1' si sceglie da dove sta il pallone. Il motore nasce dentro l'aggiornamento del cronometro: se React lo esegue
   dopo il battito, la vecchia deriva spostava il pallone da 50,50 a 35,49 e la riga cambiava (contrasto invece di passaggio) fra due
   partite uguali. Gioca l'avvio (3 minuti) della stessa partita intera e a soli salienti, CPM_N volte per modo, e confronta il libro mastro.
   VERDE: tutte le corse identiche sui primi 2 minuti. ROSSO (__CPM_NO_G3053): la prima voce dei soli salienti e' diversa dal verde.
   Corsa senza la voce del 1' = NON GIUDICATO = rosso. */
import { apriCarriera166, apriPrompt166, gioca166, seq166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const N = +(process.env.CPM_N || 4);
async function una(modo, rosso) {
  const A = await apriCarriera166({ nome: 'Collaudo Salienti', init: rosso ? { __CPM_NO_G3053: true } : {} });
  let voci = [], nota = '';
  try { await apriPrompt166(A.page); const g = await gioca166(A.page, modo, { seme: 7300, fermaAlMinuto: 3 });
    voci = seq166(g.ev || []).filter(e => (e.min | 0) <= 2); } catch (e) { nota = String(e.message).slice(0, 120); }
  if (A.errs.length) nota += ' errori: ' + A.errs[0];
  await A.b.close(); A.srv.close();
  const prima = voci.find(e => e.ev === 'recita' && e.min === 1);
  const c = { modo, giud: !!prima && !nota, arc: prima && prima.arc, imp: JSON.stringify(voci), n: voci.length, nota };
  console.log(`  ${rosso ? 'rosso' : 'verde'} · ${modo} · prima giocata ${c.arc || '-'} · voci ${c.n} ${nota}`); return c;
}
const V = []; for (let i = 0; i < N; i++) { V.push(await una('intera', false)); V.push(await una('solo', false)); }
const R = []; for (let i = 0; i < 2; i++) R.push(await una('solo', true));
const forme = new Set(V.map(c => c.imp)).size, ng = V.filter(c => !c.giud).length;
const verde = ng === 0 && forme === 1, rossoCade = R.some(c => c.giud && c.imp !== V[0].imp);
console.log(`MISURA — verde: ${V.length} avvii, ${forme} sequenze diverse, non giudicati ${ng} · rosso: ${R.filter(c => c.imp !== V[0].imp).length} diversi su ${R.length}`);
console.log(`VERDE: ${verde ? 'PASSA' : 'NON PASSA'}`);
console.log(`ROSSO: ${rossoCade ? 'CADE (come deve)' : 'NON CADE — il guardiano e\' cieco'}`);
process.exit(verde && rossoCade ? 0 : 1);
