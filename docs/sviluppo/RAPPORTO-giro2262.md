# Giri 2262 e 2293 / PO-2489 e PO-2520: insegna dello stadio e bordo del tetto

**Difetti.**
- 2262: il pannello col nome dello stadio stava sempre a z 36,2, sopra la linea laterale, mentre il filo della copertura è più indietro: pendeva nel vuoto davanti alla tribuna (18-21 u di vuoto sotto, storico da 45.000 posti) e da vicino copriva i tifosi.
- 2293: la falda sale verso il campo, ma gronda, vetro, striscia di luce, fari e frontone erano alla quota del bordo dietro: staccati sotto il filo fino a 2,85 u.

**Correzione.** `addStand` esporta il punto d'appoggio di ogni tribuna (`curve.insegna`); il pannello poggia lì, sul filo del tetto o sopra l'ultima fila, con cassa e puntelli, e cresce con la distanza (fino a 1,45). Negli stadi senza copertura torna anche sul lato del tunnel, in alto. La gronda e ciò che regge salgono al bordo della falda. Rossi `__CPM_NO_G2262`, `__CPM_NO_G2293`.

**Guardiano `insegna-2262`.** Quattro stadi in partita: vuoto sotto l'insegna entro 3,5 u (misurati 0,8-3,3), braccio rosso 18-21. 102 falde: gronda a 0,10 u dal bordo, rosso 2,85.

**Guardiani riparati** (nessuna soglia toccata).
- `tribune-1672`: contava i disegni di tutto il fotogramma, giocatori compresi (66-93 a parità di stadio). Ora conta il solo impianto in quadro.
- `cielo-1673`: rosso già sulla versione di prima, perché il tetto entrava nella fascia di cielo misurata. Ora fotografa il solo cielo.
- `torri-497`: i fari sono saliti col bordo e nello spagnolo uscivano dal quadro della camera di misura: mira alzata da 8 a 11.

**Controlli verdi:** insegna-2262, tribune-1672, cielo-1673, torri-497, luce-1676, leggero-2258, retro-2260, retro-cartelloni-2261, mappa-unica, test:logic.

**Peso (budget-1631).** Pioggia verde; notte non misurata. Giorno, scena 14: due corse rosse sui soli tempi (4 sfori nella peggiore). Tre corse successive per versione, alternate, tutte verdi: mediana 41,5-57,0 ms prima, 46,5-56,5 dopo; conclusione 48,6-50,9 prima, 48,4-53,4 dopo. Nessun peggioramento distinguibile dal rumore; triangoli e chiamate pari.

**Non girati:** angoli-2112 fino in fondo (tempo scaduto), gate completo, sentinelle, telefono vero. Foto: `foto-giro2262/prima-dopo.jpg` (corpi semplici del banco).
