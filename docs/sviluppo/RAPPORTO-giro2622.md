# Giro 2622 · PO-2849 — Il viso della figurina non va più a pezzi
**Difetto (già presente, trovato provando il 2621).** La mappa dei capelli del pacchetto arriva da un file. Se la testa del ritratto era già indossata, `cgCapelli142` le rimetteva la trama vecchia sulla forma nuova: viso a mosaico fino alla fine della scena. Succede quando i volti sono pronti prima (cotti in anticipo, in memoria o sul disco) e la mappa dei capelli no.
**Correzione** (`src/12`, `suo2622` in `cgCapelli142`, rosso `__CPM_NO_G2622`): la mappa dei capelli non tocca un materiale che è già del ritratto. Vale per tutte le scene.
**Misura.** Mappe dei capelli in ritardo di 6 s: 9 visi su 9 a pezzi senza correzione, 0 su 9 con. Senza ritardo provocato: 1-2 visi su 9.
**Costo.** Nessuna trama, nessun programma in più.
**Guardiano** `npm run viso-intero-2622` (~1 min, verde + rosso).
**Controlli.** Verdi: volto-1612, volti-1029, capelli-1029, capelli-2230, maschera-1551, viso-spogliatoio-2619. tifosi-1029 ROSSO: conta 73 tifosi nella parata invece di 72, in ogni braccio; questi due giri non toccano la parata, ma non l'ho rifatto sulla base.
**Non girati.** Gate, partita-vera, sentinelle, spalle-146, pelle-240.
