# Giro 2185 · PO-2412 — orlo dei pantaloni netto sulla scarpa

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12). Dove: chi porta la tuta o l'abito (tifosi, medico, mister, compagni), guardato ai piedi.

**Sintomo.** Il pantalone finiva sulla scarpa a denti e strappi.
**Causa misurata** (`_trama573`, src/12). La scarpa e' dipinta sulla trama delle gambe prendendo i triangoli interi guidati dalle ossa del piede: il confine correva lungo i loro spigoli, fino a 43 mm fuori da un taglio dritto.
**Correzione** (interruttore `__CPM_NO_G2185`). Lo stesso taglio col piano vero del polsino (giro 2184): un piano sotto la caviglia, un po' piu' alto davanti, con due punti di sfumatura; la scarpa continua 8 punti oltre il bordo dei suoi pezzi nella trama.
Nessun triangolo, trama o programma in piu'.

**Misura** (`npm run orlo-2185`): confine dal piano 43,1 → 0,7 mm; color pantalone appena fuori dai pezzi di scarpa 55,7 % → 0,0 %. La misura e' sulla gamba prima che il pantalone venga allargato: allargandolo l'orlo scende di lato di circa 1 cm, in modo liscio.
**Provati verdi:** orlo-2185, infermiera-1049, abito-573, abito-581, mister-tuta, polsini-1105, bacino-2183, tuta-2091, mano-2184, mappa-unica; orlo-1793, tuta-1106 e mister-583 prima dell'ultimo aggiustamento dell'inclinazione.
**Rosso gia' prima:** pantaloni-1717 (il suo braccio rosso non separa).
**Non provati:** gate completo, partita-vera, sentinelle, budget-1631 (li fa il treno).
