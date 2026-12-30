# Giro 3915 · PO-4142 · Dopo la parata sul tiro del compagno si vede chi ha tirato

**Richiesta** (coordinatore, 30/12 13:20 Roma): dopo il tiro, quando sale il riquadro dell'esito, la camera deve tenere nella parte visibile il protagonista, con la sua reazione. Da controllare nel gioco vero a 360 e 412.

**Controllo.** «Assist perfetto · fuori» (seme 1001 hl 3): a schermo intero, a 360x740 e 412x915, chi tira si vede intero sopra il riquadro con le mani in testa. Le sole gambe erano nel ritaglio del video. «Assist da gol · parato» (seme 1001 hl 5): il difetto c'e' anche in gioco.

**Causa.** Col compagno a meno di 5 u dall'eroe la camera del tiratore (1807) non entra. Dopo lo zoom sul portiere (948) la camera tornava per circa 1 s verso la sua base lontana, quasi solo prato, e il finale partiva solo dopo. La reazione di chi ha tirato si consumava fuori schermo.

**Correzione** (`src/12-three-match-view.jsx`, spenta da `__CPM_NO_G3915`): durante lo zoom la camera resta ferma; appena lo zoom si scioglie un carrello di 0,8 s la porta 10,5 u dietro a chi ha tirato, appena di lato, con eroe e porta nel quadro; la reazione aspetta lo zoom (1,3 s al massimo). Nessuno stacco, nessun primo piano, durata invariata.

**Misura.** Fra 1,9 e 3,6 s dopo il calcio, chi ha tirato fuori quadro o lontano: 1,06 s prima, 0 dopo. Reazione vista: 0 s prima, 1,06 dopo.

**Guardiano.** `parata-prato-3915` (partita vera, verde + rosso).

**Verdi.** parato-porta-3159, area-finale-3156, area-piazzato-2180, parata-tiratore-3571, parata-quadro-3731, compagno-1807, compagno-sbaglia-2141, assist-fuori-2179, girata-compagno-3914, finale-1801 (il 3915 e' spento nei suoi due bracci: spegne apposta la 1807 e prova il passaggio all'eroe), gol-compagno-2779, parata-cross-2658, parata-porta-2206, cross-finale-1802, mappa-unica, test:logic.

**Rossi gia' prima.** palo-compagno-2273 (braccio rosso che non separa, identico senza il 3915).

**Non girati.** Gate completo, partita-vera, career-critical.
