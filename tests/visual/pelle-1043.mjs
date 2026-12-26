#!/usr/bin/env node
/* [giro 1043 · PO-1245] GUARDIANO: LA PELLE DELLE TESTE COTTE A VELO ALZATO negli impegni (spot, scuola) e negli autografi.
   Sonda misura-1043.mjs (scena montata da sola sul banco, corpi accesi, 412x915, testimone di pelle-240 a velo alzato, riquadro 0,18).
   VERDE: (A) ogni scena ha almeno una testa cotta misurata; (B) eroe degli impegni entro CIE76 6 dalla figurina (verde misurato 2-3,3 · rosso 8,7-10,1) e 8 dal ritratto;
   (C) eroe degli autografi entro 10 (verde misurato 6,3-8,7 · rosso 13,5-16) e mediana dei bambini entro 11 (luce diversa lungo la fila); (D) ogni viso misurato entro 12 dal ritratto sugli stessi pixel, salvo i bambini
   degli autografi (luce diversa lungo la fila: si giudica la mediana, entro 12); (E) firma, ufficio, ospedale, beneficenza, infermeria, ritiro e spogliatoio senza fattore nuovo
   (D532 uguale al rosso); (F) nessun errore di pagina.
   [giro 1054 · PO-1257] STABILE SOTTO CARICO: la sonda aspetta la cottura di ogni testa con un nome (il velo ha un tetto di 10 s) e tiene fermo il tempo di scena degli autografi
   a mezza fila (S.pin): prima la misura cadeva in «fila» o in «foto» secondo il carico (verde da solo 7/7, con sei pagine in parallelo rosso 6/6; ora verde 6/6 e rosso separa 6/6). Teste non cotte entro 150 s = rosso.
   ROSSO window.__CPM_NO_G1043 (fattore 1): deve cadere B o C.
   [giro 2663 · PO-2890] Questa sonda inquadra la BOCCA, che col capo chino e' in ombra: tarando li' il viso usciva pallido sullo schermo del giocatore. I giri 2621 (tifosi degli
   autografi) e 2663 (spot, scuola) tarano sul fotogramma vero e hanno i loro guardiani (autografi-gemelli-2621, viso-impegni-2663): qui restano spenti nei due bracci, e si giudica
   il solo fattore del giro 1043. Soglie non toccate.
   [giro 2962] Spot e scuola a orologio di scena fermo (misura-1043, S.fermo): la foto cadeva in un punto diverso del palleggio e lo spot ballava fra 5,8 e 6,3. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { SCENE, misuraScena } from './misura-1043.mjs';
const K = ['impegno-spot', 'impegno-scuola', 'autografi-883'];
const md = a => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const out = {};
  for (const k of K) out[k] = await misuraScena(b, port, SCENE.find(s => s.k === k), { rosso, flag: { __CPM_NO_G2663: 1, __CPM_NO_G2621: 1 } });
  return out;
}
function giudica(M) {
  const g = [];
  for (const k of K) { const R = M[k]; if (R.mont !== true) { g.push(`A ${k}: non montata ${R.mont}`); continue; } const V = (R.visi || []).filter(v => v.cotta && v.dFig != null);
    if (!V.length) { g.push(`A ${k}: nessuna testa cotta misurata`); continue; }
    if (R.cottura && R.cottura.scaduta) g.push(`A ${k}: teste non cotte entro 150 s (${R.cottura.cotte}/${R.cottura.tot}): non giudicato = rosso`);
    if (R.pe.length) g.push(`F ${k}: ${R.pe.join(' | ')}`);
    const capo = V.find(v => v.r === 'mister' || v.r === 'eroe');
    if (k !== 'autografi-883') { if (!capo || capo.dFig > 6) g.push(`B ${k}: viso a ${capo && capo.dFig} dalla figurina (soglia 6)`); if (!capo || capo.dRit == null || capo.dRit > 8) g.push(`B ${k}: viso a ${capo && capo.dRit} dal ritratto (soglia 8)`); }
    else { const bb = V.filter(v => v !== capo); if (!capo || capo.dFig > 10) g.push(`C ${k}: eroe a ${capo && capo.dFig}`); if (bb.length < 3 || md(bb.map(v => v.dFig)) > 11) g.push(`C ${k}: bambini mediana ${md(bb.map(v => v.dFig))} su ${bb.length}`);
      if (capo && capo.dRit != null && capo.dRit > 12) g.push(`D ${k}: eroe oltre 12 dal ritratto`); if (md(bb.map(v => v.dRit)) > 12) g.push(`D ${k}: bambini mediana dal ritratto ${md(bb.map(v => v.dRit))}`); }
  }
  return g;
}
const V = await braccio(false), Ro = await braccio(true);
/* E: le scene non toccate hanno lo stesso fattore nei due bracci (lettura diretta, senza disegno) */
const fattori = async rosso => { const ctx = await b.newContext(); const { installCdnRoutes } = await import('./lib/harness.mjs'); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(r => { if (r) window.__CPM_NO_G1043 = 1; }, rosso); await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => typeof _d532 === 'function', null, { timeout: 90000 }); const f = await p.evaluate(() => ['firma', 'ufficio', 'impegno-ospedale', 'impegno-beneficenza', 'infermeria', 'ritiro-day', 'spogliatoio', 'autografi-883'].map(k => k + ' ' + _d532(k).join(','))); await ctx.close(); return f; };
const FV = await fattori(false), FR = await fattori(true); await b.close(); srv.close();
const riga = M => K.map(k => `${k}: ${(M[k].visi || []).filter(v => v.cotta).map(v => `${v.r} ${v.dFig}/${v.dRit}`).join(' · ')}`).join('\n  ');
console.log('VERDE (figurina/ritratto)\n  ' + riga(V)); console.log('ROSSO\n  ' + riga(Ro)); console.log('fattori', JSON.stringify({ FV, FR }));
const gV = giudica(V), gR = giudica(Ro);
const E = FV.slice(0, 7).every((x, i) => x === FR[i]) && FV[7] !== FR[7]; if (!E) gV.push('E: un fattore delle scene non toccate e\' cambiato (o quello degli autografi no)');
const rossoOk = gR.some(x => /^[BC] /.test(x));
console.log('guasti verde', JSON.stringify(gV)); console.log('guasti rosso', JSON.stringify(gR), rossoOk ? 'rosso ok' : 'ROSSO NON SEPARA');
if (!gV.length && rossoOk) console.log('✅ pelle-1043 VERDE');
else { console.log('❌ pelle-1043 ROSSO'); process.exit(1); }
