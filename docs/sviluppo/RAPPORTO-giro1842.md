# Giro 1842 / PO-2069: scarpini coi lacci

**Richiesta (Antonio, 24/12):** «migliora tutti i dettagli 3D».

**Difetto (foto da vicino, 384x758):** lo scarpino sembrava un calzino colorato: niente linguetta né lacci, chiazze scure del vecchio disegno sulla tomaia, bordo in alto a gobbe.

**Correzione (src/12):** nello shader dello scarpino, sulla posa di partenza: linguetta, sei giri di lacci con gli occhielli, cucitura attorno, chiazze attenuate e un collo imbottito dal bordo regolare (`_LACCI1842`, `_COLLO1842`, `_SCARPA1842`). Solo colore: nessun triangolo e nessuna trama in più. Lacci bianchi, o del secondo colore sugli scarpini chiari. Vale per tutti i livelli del corpo e per tutte le squadre. Rosso `__CPM_NO_G1842`.

**Prove**
- `lacci-1842` (nuovo, nella MAPPA): strisce chiare lungo la tomaia 7-13 col verde, 1-3 col rosso. Soglie fissate dopo le misure: verde >= 6, rosso <= 4.
- `suola-1794`, `scarpe-1791`, `scarpini-1745`, `mappa-unica`: verdi.
- Spogliatoio e parata: girati senza errori; guardata la foto dello spogliatoio.

**Budget-1631 ROSSO su questa macchina, due volte** (9 sfori con altri controlli insieme, 8 da solo), tutti sui tempi `jsMed`/`jsP90` di giorno, notte e pioggia. Programmi, trame, triangoli e chiamate non sforano. Non l'ho girato intero sul commit precedente, quindi non posso dire che fosse rosso già prima.
Confronto alternato con e senza la modifica, solo gi14 di giorno, tre coppie: media di `jsMed` 66,3 ms contro 64,9 (scena e conclusione insieme). La differenza è minore dello scarto fra corse uguali (59-72 ms). Notte e pioggia non confrontate. **Da rifare nel treno.**

**Non girati:** gate completo, partita-vera, sentinelle, pelle-240.
