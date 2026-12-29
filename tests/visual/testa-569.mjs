#!/usr/bin/env node
/* [giro 569 guardiano — «il pallone resta fermo sulla testa prima del colpo» (rapporto del giro 566, gi171 azione 1)]
   Colpi di testa DA IN PIEDI dopo un cross, scena forzata, corpi accesi (CGTrader), costruzione e teatro accesi (__CPM_CINE + __CPM_PRESENT),
   pagina nuova per scena. Dal testimone __CPM_TESTA33 (testa vera dell'eroe e pallone, fotogramma per fotogramma, tempo di scena):
     sosta = tempo in cui il pallone sta entro 0,6 u dalla testa PRIMA che parta l'arco del colpo
     v     = velocita' con cui il pallone si avvicina alla testa nell'ultimo 0,1 s prima dell'arco (u/s, tempo di scena)
   MISURATO su main (04/12): sosta 0,14-0,15 s a 1-2 u/s (il «control» incolla il pallone al corpo); col giro 569 0,03-0,06 s a 16-18 u/s.
   Giudizio (verde): ogni scena ha l'arco (altrimenti non giudicata = rosso), v >= 10 u/s e pallone entro 0,6 u dalla testa all'arco.
   La sosta si stampa ma NON si giudica: dipende dal passo dei fotogrammi (due bracci in parallelo sul banco: verde 0,05-0,09 s,
   rosso 0,08-0,15 s, si sovrappongono); la velocita' e' misurata su 0,1 s di tempo di scena e separa (verde 14,9-18,7 · rosso 0,9-6,9).
   Braccio rosso: CPM_ROSSO=__CPM_NO_G569 arma l'interruttore e il guardiano deve vedere il difetto (almeno meta' delle scene fuori soglia).
   [25/12] Dal giro 1282 molte scene di testa non rigiocano il cross dopo la scelta (il pallone e' gia' sulla testa): l'arco era al primo fotogramma e
   il controllo diceva «non visto». Qui si giudica l'arrivo del cross: __CPM_NO_G1282 lo riaccende in entrambi i bracci. Le scene senza cross le giudica testa-consegna-1282.
   [giro 3430] stesso controllo per il cross da lontano (gi86, 43 u): il volo non faceva in tempo e l'eroe colpiva col pallone a 6-8 u; rosso __CPM_NO_G3430 (CPM_LONT=1: il cross parte da 43 u, gi86 e gi90).
   Il braccio e il motivo si stampano per ultimi. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const CASI = (process.env.CPM_CASI || '7:0,55:0,86:0,90:0,76:2,171:1').split(',').map(x => x.split(':').map(Number));
const ROSSO = process.env.CPM_ROSSO || '';
const V_MIN = 10, D_MAX = 0.6, V_MAX = 40;/* [giro 3760] oltre 40 u/s il pallone non vola, salta (misurato 87-90 col rosso 3430, 12-17 in verde) */
export function misura(F) {
  const ia = F.findIndex(x => x.arc === 1); if (ia < 1) return null;
  let i0 = ia; while (i0 > 0 && F[i0 - 1].d <= 0.6) i0--;
  let j = ia - 1; while (j > 0 && F[ia - 1].t - F[j].t < 0.1) j--;
  const dt = F[ia - 1].t - F[j].t;
  const v = dt > 0 ? (F[j].d - F[ia - 1].d) / dt : null;
  /* [giro 3031] il contatto cade FRA i due fotogrammi: a 20 fotogrammi al secondo un pallone a 13-20 u/s ne percorre 0,65-1 u, e la distanza letta nel fotogramma prima dell'arco
     (0,614 su gi90) misurava il passo del banco. Si porta la distanza al momento dell'arco con la velocita' misurata; un pallone fermo lontano dalla testa (v ~ 0) resta bocciato. */
  const dArco = +Math.max(0, F[ia - 1].d - Math.max(0, v || 0) * (F[ia].t - F[ia - 1].t)).toFixed(3);
  return { tArco: F[ia].t, dArco, dPrima: F[ia - 1].d, sosta: +(F[ia].t - F[i0].t).toFixed(3), v: v == null ? null : +v.toFixed(1) };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  const out = [];
  const RIFATTE = new Set(), CODA = CASI.slice();
  while (CODA.length) { const [gi, ai] = CODA.shift();
    const page = await b.newPage({ viewport: { width: 380, height: 300 } }); await installCdnRoutes(page);
    await page.addInitScript(r => { window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TESTA33_REC = 1; window.__CPM_NO_G1282 = 1; if (r) window[r] = 1; }, ROSSO); if (process.env.CPM_LONT) await page.addInitScript(() => { window.__CPM_LONT3430 = 1; });/* [giro 3760] il cross parte da 43 u in entrambi i bracci: da solo gi86 oggi crossa da piu' vicino e il rosso taceva */
    await openMatch(page, port, { skipLoadAll: true, name: 'Testa569' }); await sleep(1500);
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, { timeout: 60000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_TESTA33 = null; window.__CPM_G569 = []; window.__CPM_FORCE_SIT(g, false); window.__CPM_FROZEN = false; }, gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', { timeout: 30000 }).catch(() => {});
    await sleep(800);
    await page.evaluate(a => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(a); }, ai);
    /* [giro 3430] si registra finche' il colpo si vede (arco partito e cinque fotogrammi dopo): prima bastavano due letture uguali a 0,6 s, e sul runner lento gi171 smetteva a 34 fotogrammi, prima del colpo */
    for (let i = 0; i < 80; i++) { await sleep(600); if (await page.evaluate(() => { const f = (window.__CPM_TESTA33 && window.__CPM_TESTA33.f) || [], a = f.findIndex(x => x.arc === 1); return a >= 0 && f.length > a + 5; })) break; }
    const W = await page.evaluate(() => ({ f: (window.__CPM_TESTA33 || {}).f || [], g: window.__CPM_G569 || [] })); await page.close();
    const m = misura(W.f);
    const r = { gi, ai, fotogrammi: W.f.length, ...(m || { err: 'arco del colpo non visto (non giudicata)' }), rimedio569: W.g.length ? W.g[0] : null };
    console.log(JSON.stringify(r));
    /* [giro 3430] RIPETIZIONE DICHIARATA: sul banco lento una volta su tre gi86 riceve il calcio un fotogramma prima che il pallone arrivi (0 u, poi 8,6, poi 0 a parita' di codice). Una scena del verde col difetto si rifa' UNA volta; due su due = rosso. */
    if (!ROSSO && (r.err || !(r.v >= V_MIN) || r.v > V_MAX || r.dArco > D_MAX) && !RIFATTE.has(gi)) { RIFATTE.add(gi); CODA.push([gi, ai]); console.log(`  gi${gi}: la rifaccio una volta`); continue; }
    out.push(r);
  }
  await b.close(); srv.close();
  const giud = out.filter(r => !r.err), fuori = giud.filter(r => !(r.v >= V_MIN) || r.v > V_MAX || r.dArco > D_MAX);
  const nonG = out.length - giud.length;
  let ok, motivo;
  if (!ROSSO) { ok = nonG === 0 && fuori.length === 0 && giud.length === CASI.length; motivo = `${giud.length}/${CASI.length} scene giudicate, ${fuori.length} col pallone fermo sulla testa (v fuori da ${V_MIN}-${V_MAX} u/s o pallone a piu' di ${D_MAX} u all'arco)${nonG ? `, ${nonG} non giudicate` : ''}`; }
  else if (/3430/.test(ROSSO)) { const lon = giud.filter(r => r.dArco > 2 || r.v > V_MAX); ok = nonG === 0 && lon.length > 0; motivo = `rosso ${ROSSO}: ${lon.length}/${giud.length} colpi di testa col pallone ancora a piu' di 2 u o che salta sulla testa (atteso almeno 1)`; }
  else { ok = nonG === 0 && fuori.length * 2 >= giud.length && giud.length > 0; motivo = `rosso ${ROSSO}: ${fuori.length}/${giud.length} scene col pallone fermo sulla testa${nonG ? `, ${nonG} non giudicate` : ''}`; }
  console.log('sosta (s):', giud.map(r => r.sosta).join(' · '), '| v (u/s):', giud.map(r => r.v).join(' · '));
  console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} — ${motivo}`);
  console.log(ok ? (ROSSO ? '✅ ROSSO come atteso (testa-569)' : '✅ PASS testa-569') : (ROSSO ? '❌ il rosso non riproduce (testa-569)' : '❌ FAIL testa-569'));
  process.exit(ok ? 0 : 1);
}
