#!/usr/bin/env node
/* GUARDIANO giro 688 (PO-887) — «il portiere non si sposta mentre leggi».
   Nelle scene dove le posizioni le scrive il vecchio ciclo del pressing (src/15: scene forzate del banco e della revisione, piazzati, scene
   difensive) i portieri fanno al piu' 4 passi della loro regola dalla base fotografata a inizio scena: la loro y e' funzione pura della scena,
   non di quanto il giocatore legge. Prima: gi86 da y 51 a 72 (il limite) in 18 giri, e la testa fuori da 0,7 m a 5-8 m dal palo.
   Tre parti, corpi spenti salvo la C:
     A  quattro scene forzate (gi86 testa, gi62 di prima, un piazzato, una difensiva): y dei due portieri logici al 5° e al 12° giro del ciclo
        (contatore __CPM_PRESS959). Verde: uguali (|Δ| <= 0,05) su tutte. Rosso: gi86 spostato di almeno 3 (misurato 7,6).
     B  «Rivedi»: gi86 forzata due volte sulla stessa pagina. Verde: la seconda riparte dalla sua base (al 12° giro stessa y della prima,
        |Δ| <= 0,05). Senza la chiave del progressivo delle forzature la seconda partirebbe col tetto gia' pieno.
     C  il tiro: gi86 «testa» naturale, fuori, scelta al 10° giro (corpi accesi, misura-367). Verde: esce sotto il tetto del giro 367 (2 su 2).
        Nel rosso e' solo informativa (misurato: 1 su 2 oltre, a 6,45 m).
   Una scena non giudicabile (giri non raggiunti, portiere non letto) e' ROSSA.
     CPM_CHROME=… node portiere-688.mjs        CPM_NO_G688=1 → braccio rosso (deve uscire ROSSO, codice 0 se il rosso riproduce)
     CPM_SOLO=AB|C */
import { startServer, openMatch, sleep, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
import { tiro, misura } from './misura-367.mjs';

/* [giro 966, PO-1180 pezzo 2] BANCO FEDELE (giro 960): le scene forzate hanno il motore del possesso e il ponte di due minuti come in partita vera.
   CPM_NO_G966=1 = banco di prima (ritirata, solo misura). */
const FEDELE966 = process.env.CPM_NO_G966 !== '1';
/* Misurato sul banco fedele (giro 966): il portiere parte dalla base fotografata dopo il ponte (y ~50,7) e fa i suoi passi piu' tardi che sul
   banco di prima: gi86 sale 50,7 → 55,4 e si ferma al giro 8 (prima: 4 giri, a 57,9); gi62 si ferma al giro 4-5. Quindi sul banco fedele il
   confronto «5° → 12° giro» cade dentro i passi (gi86 1,10) e si fa «10° → 18° giro», a passi finiti. Le y del testimone sono a un decimale: la
   tolleranza fedele e' 0,15 (un gradino d'arrotondamento: gi62 53,2 → 53,3 nasce da un sotto-decimo che attraversa il confine). Il rosso su gi86
   NON riproduce piu' (l'eroe di gi86 sta a y ~55: il portiere, che segue l'8% verso la sua y, non ha dove andare: 55,4 con e senza tetto); il
   braccio rosso fedele si fa su gi130 (eroe lontano dal centro): verde 44,3 → 44,3, rosso 42,9 → 34,4. CPM_NO_G966=1 = misure del banco di prima. */
const G1 = FEDELE966 ? 10 : 5, G2 = FEDELE966 ? 18 : 12, TOL = FEDELE966 ? 0.15 : 0.05, SCENA_ROSSO = FEDELE966 ? '130' : '86';
const ROSSO = process.env.CPM_NO_G688 === '1', SOLO = process.env.CPM_SOLO || 'ABC';
const TETTO = d => Math.min(4.0, Math.max(1.5, 1.0 + 0.10 * d));
const f = (x, n = 2) => x == null ? '—' : (+x).toFixed(n);
const srv = await startServer(); const port = srv.address().port;
const esiti = []; const voto = (nome, ok, det) => { esiti.push({ nome, ok }); console.log(`  ${ok ? '✓' : '✗'} ${nome}: ${det}`); };

async function pagina(b) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_REC = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G688 = 1; }, ROSSO);
  await openMatch(page, port, { name: 'Portiere688', banco960: FEDELE966 });
  return page;
}
/* forza la scena e legge la y dei due portieri logici quando il contatore dei giri raggiunge ciascuno dei valori chiesti */
async function giri(page, gi, quali) {
  await page.evaluate(g => { window.__CPM_PRESS959 = {}; window.__CPM_FORCE_SIT(+g, true); }, gi);
  const out = {}; const t0 = Date.now(); const max = Math.max(...quali);
  while (Date.now() - t0 < 90000) {
    const s = await page.evaluate(() => { const g = Object.values(window.__CPM_PRESS959 || {}).reduce((a, x) => a + (x | 0), 0); const mp = window.__CPM_MP ? window.__CPM_MP() : []; return { g, a: mp[10] && mp[10].y, h: mp[0] && mp[0].y, ph: window.__CPM_PHASE && window.__CPM_PHASE() }; }).catch(() => null);
    if (s) for (const q of quali) if (out[q] == null && s.g >= q) out[q] = s;
    if (out[max]) break; await sleep(40);
  }
  return out;
}

const b = await launchBrowser();
try {
  if (SOLO.includes('A') || SOLO.includes('B')) {
    const page = await pagina(b);
    const scene = await page.evaluate(() => { const i = k => SITUATIONS.findIndex(k); return { piazzato: i(s => /punizione/i.test(s.text || '') && s.type !== 'def'), dif: i(s => s.type === 'def') }; });
    const elenco = [['86', 'testa'], ['62', 'di prima'], [String(scene.piazzato), 'piazzato'], [String(scene.dif), 'difensiva']]; if (FEDELE966) elenco.push(['130', 'eroe lontano dal centro']);
    console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G688)' : 'VERDE'} · scene ${elenco.map(e => 'gi' + e[0] + ' ' + e[1]).join(' · ')}`);
    if (SOLO.includes('A')) {
      const mosse = {};
      for (const [gi, nome] of elenco) {
        const o = await giri(page, gi, [G1, G2]);
        if (!o[G1] || !o[G2] || o[G1].a == null || o[G2].a == null) { voto(`A gi${gi} ${nome}`, false, 'NON GIUDICATA (giri non raggiunti o portiere non letto)'); mosse[gi] = null; continue; }
        const da = Math.abs(o[G2].a - o[G1].a), dh = Math.abs(o[G2].h - o[G1].h); mosse[gi] = Math.max(da, dh);
        console.log(`    gi${gi} ${nome}: portiere ospite y ${o[G1].a} → ${o[G2].a} · di casa ${o[G1].h} → ${o[G2].h} (giri ${G1} → ${G2})`);
        if (!ROSSO) voto(`A gi${gi} ${nome}`, da <= TOL && dh <= TOL, `spostamento dopo il ${G1}° giro ${f(Math.max(da, dh))} (verde <= ${TOL})`);
      }
      if (ROSSO) voto('A rosso', mosse[SCENA_ROSSO] != null && mosse[SCENA_ROSSO] >= 3, `gi${SCENA_ROSSO} ${f(mosse[SCENA_ROSSO])} · gi86 ${f(mosse['86'])} · gi62 ${f(mosse['62'])} (rosso: gi${SCENA_ROSSO} >= 3; le altre ereditano il portiere della scena prima e possono stare gia' vicino al limite)`);
    }
    if (SOLO.includes('B') && !ROSSO) {
      const p1 = await giri(page, '86', [1, 12]), p2 = await giri(page, '86', [1, 12]);
      const ok = p1[12] && p2[12] && p1[12].a != null && Math.abs(p1[12].a - p2[12].a) <= TOL;
      voto('B rivedi gi86', !!ok, `1ª forzatura y ${p1[1] && p1[1].a} → ${p1[12] && p1[12].a} · 2ª ${p2[1] && p2[1].a} → ${p2[12] && p2[12].a}`);
    }
    await page.context().close();
  }
  if (SOLO.includes('C')) {
    const lati = [];
    for (let i = 0; i < 2; i++) {
      const o = await tiro(null, port, { gi: '86', ai: '0', fam: 'testa' }, { pz: null, tempoScena: true, prima: 0.3, giri: 10, no688: ROSSO, fedele: FEDELE966 });
      const m = misura(o); const giudicato = !m.nonGiud && !m.nonLinea && o.sc680 && o.sc680.giri === 10;
      lati.push(giudicato ? { lato: m.lato, tetto: TETTO(m.dist) } : null);
      console.log(`    tiro ${i + 1}: ` + (giudicato ? `da ${f(m.dist, 1)} m · esce a ${f(m.lato)} m dal palo (tetto ${f(TETTO(m.dist))}) · bersaglio portiere ${o.sc680.gk ? o.sc680.gk.y : '—'}` : 'NON GIUDICATO ' + (m.nonGiud || (m.nonLinea ? 'non arriva alla linea' : `scelta al giro ${o.sc680 && o.sc680.giri}`))));
    }
    const sotto = lati.filter(l => l && l.lato <= l.tetto).length, oltre = lati.filter(l => l && l.lato > l.tetto).length;
    if (!ROSSO) voto('C testa fuori al 10° giro', sotto === 2, `${sotto} su 2 sotto il tetto`);
    else console.log(`  · C rosso (informativo, non vota): ${oltre} su 2 oltre il tetto — la spinta oltre il tetto dipende anche dal tuffo, il giro 680 l'ha vista 5 volte su 6 in una serie e 0 su 4 in un'altra`);
  }
} finally { await b.close().catch(() => {}); srv.close(); }
const ko = esiti.filter(e => !e.ok);
console.log(`\n${ROSSO ? 'BRACCIO ROSSO' : 'BRACCIO VERDE'}: ${ko.length ? 'ROSSO (' + ko.map(e => e.nome).join(', ') + ')' : 'VERDE'} — ${esiti.length} controlli`);
setTimeout(() => process.exit(ko.length ? 1 : 0), 200);
