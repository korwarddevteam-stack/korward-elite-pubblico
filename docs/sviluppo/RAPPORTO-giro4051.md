# Giro 4051 · PO-4278 — I primi passi: la stagione in Primavera e' un racconto

**Prima.** In Primavera la settimana pescava dal mazzo comune: nessun filo, nessun sogno, nessuna casa lontana.

**Ora.** Diciassette momenti in ordine di stagione (`VIVAIO_4051`, src/03): la prima notte, il sogno detto a voce alta, la scuola, l'utilitaria
del club, il sabato degli altri, raccattapalle nella gara piu' importante in casa della prima squadra (gara vera del suo calendario), la chiamata
della domenica, i genitori in tribuna, gli scarpini per la scuola calcio, Natale, la partita contro i grandi, l'auto in panne, la valigia del
compagno, il campetto, l'armadietto vuoto, la pagella, la notte prima della firma. Tre versioni: citta' propria, lontano, estero. Il compagno di
stanza e' un compagno vero della rosa. Ogni momento prende il posto della scelta della settimana: mai una finestra in piu', mai due volte.

- Cadenza: le prime settimane quasi sempre, poi uno ogni due o tre; passa davanti a vita, spogliatoio e intervista solo se e' legato alla settimana,
  nelle prime sei, o se tace da tre. Una prima volta vera (primo gol) passa davanti al racconto. Andando veloci solo i momenti che contano.
- Salvataggio, campi facoltativi, nessun bump: `sogno4051={id,s,p:{compagno}}` (id squadra, nazionale, famiglia, gol), `vivaio4051.c`, righe di
  diario con `viv4051`. Il sogno si rilegge la notte della firma, sulla schermata della firma e in Tu › Attributi › Primavera.
- Rosso: `window.__CPM_NO_G4051`. Guardiano `npm run vivaio-4051`.

**Misura (stagioni intere giocate a schermo).** 16 momenti in ciascuna di quattro stagioni, mai piu' di 4 settimane vissute senza; braccio rosso: 0.

**Controlli verdi:** vivaio-4051 (verde e rosso), un-anno-4050, test:logic, save-compat, career-critical, career-invariants, prime-2595, regia-2593,
testi-1601, primavera-260, salto-323, lingua-3410, design-system, coerenza-2943, altezza-114, profilo-2810, una-alla-volta-3598, viso-3093,
mappa-unica, audit-copyright. Alcuni girati prima dell'ultimo ritocco alla precedenza e a una virgoletta inglese; rifatti dopo: vivaio, critical,
prime, regia, testi, lingua, audit.
**Rosso anche su main (7.999.840):** rari-2594 («la settimana apre l'evento raro»).
**Nota:** testi-1601, braccio rosso, spegne anche il 4050: senza, il vecchio ruolo «primavera» da professionista non esiste piu'.
regia-2593 rosso una volta sotto carico, verde alla ripetizione.
**Non girati:** gate 191 scene, partita-vera, mappa intera, carriere-intere.

**Dopo la produzione (scene 3D nuove):** la stanza del convitto, l'utilitaria nel parcheggio, il raccattapalle a bordo campo.

## Seguito: il sogno non si perde, il guardiano e' stabile
- **Gioco.** La finestra del sogno chiusa senza rispondere (tasto Indietro, gioco spento) segnava il momento come visto: `sogno4051` restava
  vuoto per tutta la carriera. Ora si richiede, al massimo tre volte e fino alla settimana 30.
- **Sonda.** Aspettava 110 ms sul proprio orologio; la finestra si apre 50 ms dopo il passo e, con piu' prove insieme, veniva chiusa prima di
  essere vista (momenti saltati nel conto, sogno senza risposta). Ora aspetta sull'orologio della pagina. Soglia invariata (4).
- **Misura.** Tre giri insieme: prima 3 rossi su 3, ora 3 verdi su 3 (3 o 4 settimane al massimo). Rifatti verdi sull'unione con l'anno in
  Lega B: annob-4059, un-anno-4050, career-critical, prime-2595, lingua-3410, save-compat, test:logic.
