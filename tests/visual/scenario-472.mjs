/* [giro 472] LO SCENARIO FISSO della partita di prova delle rassegne (rassegna-202, rassegna-224, misura-472).
   Il seme della partita contiene il NOME dell'avversario (src/15: bgSimSeedRef, selectContextualSituations, sim209 usano
   opponent.n). Il giro 453 ha rinominato un club e la partita del seme 7304 e' passata da 1-1 a 3-1 con altre righe nel riquadro:
   il guardiano misurava un caso diverso senza dirlo. Qui:
   (1) fissaAvversario472: PRIMA del fischio d'inizio l'avversario che il calendario serve questa settimana prende un nome e una
       sigla scritti qui (inventati), quindi una rinomina in src/02 non cambia piu' la partita;
   (2) leggiScenario472: dopo il fischio legge punteggio e righe del riquadro del risultato;
   (3) SCENARIO472: lo scenario atteso (il caso peggiore misurato dal giro 472: 3-1, «Sostituito al 92'», «Fuochi d'artificio»).
       Se la partita non lo produce piu', il guardiano dice «scenario cambiato» e boccia (non giudicato = rosso): mai misurare in
       silenzio un altro caso. */
/* [giro 625 PO-800] dalla 7.999.250 «FC Rheinbogen» col seme 7304 finisce 1-1 (scenario cambiato: rassegna-202/224 non giudicati sul
   treno grande del 5/12). Lo scenario resta quello del giro 472; cambia solo l'avversario che lo produce oggi, trovato con
   cerca-scenario-625.mjs (16 nomi inventati provati, seme 7304: «FC Moselfurt» → 3-1, «Sostituito al 92'», «Fuochi»). */
export const AVV472 = { n: 'FC Altmuhl', a: 'ALT' };
/* [giro 1040 PO-1242] dalla 7.999.4xx «FC Moselfurt» col seme 7304 finisce 6-3, «Sostituito al 78'», «Fuochi» (rassegna-202/224 non
   giudicati nella corsa 49914800959). Il 92' non esce piu' con nessuno dei 12 nomi provati (cerca-scenario-625: la sostituzione cade al
   78' o all'88'). Scelta notturna, con la consigliata: si tiene un caso ALMENO cosi' duro — stesso riquadro (vittoria + riga della
   sostituzione con minuto di due cifre + riga dei fuochi) e tabellino piu' lungo (nove gol invece di quattro). Lo scenario si
   aggiorna QUI, dichiarato, mai in silenzio. */
/* [giro 1325 24/12] dalla 7.999.676 «FC Moselfurt» col seme 7304 finisce 4-3 SENZA riga della sostituzione (rassegna-202/224 rossi anche sulla
   base 95df3216: «scenario cambiato»). Cerca-scenario-625 su 9 nomi: nessuno rifa' i nove gol; «FC Altmuhl» (3-1) e «FC Grauwiese» (4-0) danno
   lo stesso riquadro (vittoria + «Sostituito al 78'» + fuochi) con quattro gol, come il caso originale del giro 472 (3-1). Si tiene «FC Altmuhl»:
   il tabellino e' piu' corto di quello del 1040, ma il riquadro e' quello pieno; dichiarato qui, soglie invariate. */
/* [giro 2242 · PO-2469, 25/12] sulla 7.999.698 la stessa partita finisce 3-0 (base e ramo uguali): stesso riquadro pieno, vittoria + «Sostituito
   al 78'» + fuochi, un gol in meno nel tabellino. Si aggiorna qui, dichiarato; soglie invariate. */
/* [giro 2686 · 25/12] QUINTA volta (625, 1040, 1325, 2242, oggi: 2-0, «Sostituito al 86'», fuochi): il punteggio esatto e il minuto esatto cambiano a ogni
   ritocco del motore e il guardiano diventa rosso senza che la rassegna abbia niente. Si pretende cio' che rende duro il caso, non i suoi numeri: vittoria,
   riga della sostituzione con minuto di due cifre, riga dei fuochi. Il punteggio vero resta stampato. Le soglie della rassegna (testo, sovrapposti, altezza,
   voci) NON cambiano. Una partita senza una delle tre righe resta «scenario cambiato» = rosso. */
export const SCENARIO472 = { min: /Sostituito al \d\d'/, festa: /Fuochi d'artificio/ };

export async function fissaAvversario472(page, avv = AVV472) {/* [giro 625] avv: solo per la sonda cerca-scenario-625 */
  return page.evaluate((A) => {
    try {
      const md = window.__CPM_CAREER.thisWeekMd(); if (!md || typeof CLUBS === 'undefined') return { ok: false, perche: 'nessuna gara o CLUBS assente' };
      const c = CLUBS.find(x => x.id === md.oppId); if (!c) return { ok: false, perche: "avversario " + md.oppId + " non in CLUBS" };
      const prima = c.n; c.n = A.n; c.a = A.a;
      return { ok: true, id: c.id, prima, dopo: c.n };
    } catch (e) { return { ok: false, perche: String(e && e.message) }; }
  }, avv);
}

export async function leggiScenario472(page) {
  return page.evaluate(() => {
    const sc = window.__CPM_SCORE ? window.__CPM_SCORE() : null;
    const box = document.querySelector('[data-cpm="post-v2"]');
    const t = box ? box.innerText : '';
    const r = document.querySelector('[data-cpm="post-risultato-v2"]');
    const cifre = r ? (r.innerText.match(/\d+/g) || []).map(Number) : [];
    return { score: sc, mio: cifre[0], loro: cifre[1], testo: t.replace(/\s+/g, ' ').slice(0, 400) };
  });
}
export function scenarioOk472(s) {
  return !!s && Number.isFinite(s.mio) && Number.isFinite(s.loro) && s.mio > s.loro && SCENARIO472.min.test(s.testo) && SCENARIO472.festa.test(s.testo);
}
