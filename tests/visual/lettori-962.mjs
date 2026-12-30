#!/usr/bin/env node
/* [giro 962 PO-927] I lettori di POSIZIONI di matchPlayersRef rimasti fuori dal 813/830 leggono l'ultimo disegno confermato.
   Dal 699: lo specchio `matchPlayersRef` lo scrivono anche aggiornamenti DENTRO la funzione di setMatchPlayers, quindi chi lo legge
   puo' trovarlo avanti di un aggiornamento (dipende dalla pagina). Il 813 ha messo sul motore i lettori del tick, il 830 ha rimesso sullo
   specchio quelli che col motore acceso non girano mai. Restavano due lettori di posizioni vivi col motore acceso, nelle scene:
   la base della scena 23 (B3) e il portatore delle scene difensive (pressing 84). In scena il motore e' fermo e la scena muove i corpi,
   quindi la sorgente giusta e' l'ultimo disegno confermato (_mpC699), non il motore.
   MISURATO (misura-927, 4 partite intere, 1x/1,5x/2x): lo specchio letto da base23 (21 letture) e pal84 (19) e' SEMPRE uguale al confermato.
   Il difetto d'istante su questi due lettori non si riproduce: il guardiano tiene il fatto e il censimento.
   STATICO (~1 s): A · letture di matchPlayersRef.current in src/15 = CENSITE (chi ne aggiunge una la classifica qui e nel commento del
     testimone _tes927) · B · lettori sul motore (_mp813) = 4 · C · testimone sui due lettori. Rosso statico CPM_NO_G962=1: un lettore in piu'.
   PARTITE (~5 min): due pagine verdi (Marco Bellandi 1x, Livio Corradini 2x, partita intera) + una rossa (window.__CPM_NO_G962, 45').
     VERDE: almeno 3 letture per sito sulle due pagine (se no «non giudicato» = rosso), nessuna con lo specchio diverso dal confermato.
     ROSSO: il testimone confronta col motore (la sorgente sbagliata in scena) e deve vedere almeno una lettura diversa: prova che vede.
   Uso: node lettori-962.mjs   (CPM_SOLO962=statico salta le partite) */
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const D = path.dirname(new URL(import.meta.url).pathname); const ROSSO = process.env.CPM_NO_G962 === '1';
const CENSITE = 48; /* [giro 3855] 3 del giro 2199: sono lo scrittore stesso (setMatchPlayers aggiorna lo specchio e _d2199.flush lo consegna a React), non lettori di scena · 3 base23/pal84 (una e' il testimone) · 4 strumenti (__CPM_MP, __CPM_SPOT073, __CPM_POS959) e testimoni sotto __CPM_REC · nomi/gk · 21 morti del 830 · _mp813 · nascita del motore */
let src = fs.readFileSync(path.join(D, '../../src/15-live-match.jsx'), 'utf8');
if (ROSSO) src += '\nconst _x962=(matchPlayersRef.current||[])[0];';
const letture = (src.match(/matchPlayersRef\.current(?!\s*=[^=])/g) || []).length;
const esiti = [
  { nome: `A letture di matchPlayersRef.current censite (${CENSITE})`, ok: letture === CENSITE, info: `trovate ${letture}${letture !== CENSITE ? ' — lettore nuovo o tolto: classificarlo (motore? confermato? solo nomi?) e aggiornare CENSITE' : ''}` },
  { nome: 'B lettori del tick sul motore (_mp813) = 4', ok: (src.match(/_mp813\('/g) || []).length === 4, info: `${(src.match(/_mp813\('/g) || []).length}` },
  { nome: 'C testimone sui due lettori di scena', ok: src.includes("_tes927('base23',") && src.includes("_tes927('pal84',"), info: 'base23 · pal84' },
];
const statico = esiti.every(e => e.ok);
for (const e of esiti) console.log(`${e.ok ? '✅' : '❌'} ${e.nome} — ${e.info}`);
if (ROSSO || process.env.CPM_SOLO962 === 'statico') { console.log(`${ROSSO ? "STATICO, BRACCIO ROSSO (CPM_NO_G962=1, un lettore in piu')" : 'STATICO'} → ${statico ? 'VERDE' : 'ROSSO'}`); process.exit(statico ? 0 : 1); }
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { apriCarriera166, apriPrompt166, gioca166 } = await import(pathToFileURL(path.join(D, 'lib/partita-166.mjs')).href);
async function pagina(rosso, nome, vel, min) {
  const init = rosso ? { __CPM_MP927ON: 1, __CPM_NO_G962: 1 } : { __CPM_MP927ON: 1 };
  const o = await apriCarriera166({ init, nome, vel });
  try { await apriPrompt166(o.page, null, 'starter'); const g = await gioca166(o.page, 'intera', { fermaAlMinuto: min, tetto: 500000 });
    const W = await o.page.evaluate(() => (window.__CPM_MP927 && window.__CPM_MP927.siti) || {});
    return { minMax: g.minMax, errs: o.errs.length, W };
  } finally { await o.b.close().catch(() => {}); o.srv.close(); }
}
const t0 = Date.now(); const colpe = []; if (!statico) colpe.push('statico rosso');
const [V1, V2, R] = await Promise.all([pagina(false, 'Marco Bellandi', '1', 0), pagina(false, 'Livio Corradini', '2', 0), pagina(true, 'Marco Bellandi', '1', 45)]);
const somma = (Ps, s, k) => Ps.reduce((a, P) => a + ((P.W[s] && P.W[s][k]) | 0), 0);
for (const [l, P] of [['verde 1x', V1], ['verde 2x', V2], ['rosso', R]]) console.log(`${l}: min ${P.minMax} · ${Object.entries(P.W).map(([k, s]) => `${k} n ${s.n} · diverso dal confermato ${s.dc} (max ${s.maxc}) · dal motore ${s.dm} (max ${s.maxm})`).join(' | ')} · errori ${P.errs}`);
for (const s of ['base23', 'pal84']) {
  const n = somma([V1, V2], s, 'n'), dc = somma([V1, V2], s, 'dc');
  if (n < 3) colpe.push(`verde non giudicato: ${s} letto ${n} volte (servono 3)`);
  if (dc) colpe.push(`verde: ${s} ha letto ${dc} volte lo specchio diverso dall'ultimo disegno confermato`);
}
if (V1.minMax < 90 || V2.minMax < 90 || R.minMax < 45) colpe.push(`partite non arrivate in fondo (${V1.minMax}/${V2.minMax}/${R.minMax})`);
const errs = V1.errs + V2.errs + R.errs; if (errs) colpe.push(`${errs} errori di pagina`);
const dR = somma([R], 'base23', 'dc') + somma([R], 'pal84', 'dc');
if (!dR) colpe.push('rosso: il testimone col motore come riferimento non vede nessuna lettura diversa — il guardiano e\' cieco');
console.log(`MISURA — verde: base23 ${somma([V1, V2], 'base23', 'n')} letture, pal84 ${somma([V1, V2], 'pal84', 'n')}, diverse dal confermato ${somma([V1, V2], 'base23', 'dc') + somma([V1, V2], 'pal84', 'dc')} · rosso: ${dR} letture viste diverse · ${((Date.now() - t0) / 1000) | 0} s`);
if (colpe.length) { console.log('❌ lettori-962 ROSSO\n  - ' + colpe.join('\n  - ')); process.exit(1); }
console.log('✅ lettori-962 VERDE — statico 3/3 · base23 e pal84 leggono l\'ultimo disegno confermato · il rosso vede');
