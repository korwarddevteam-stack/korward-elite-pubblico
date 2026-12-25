# Giro 2534 · PO-2761 · La gente della parata, vista da vicino

**Difetto.** Nei primi dieci secondi la camera guarda il marciapiede di sinistra a pochi metri: 5-7 tifosi radi, senza una sciarpa e senza niente fra loro e il pullman. In più, chi passava vicino alla camera perdeva gambe e busto: la maglia ha scala 0,01 (la posa la danno le ossa), quindi la sfera usata per scartare i singoli pezzi era un punto fra i piedi, e appena i piedi uscivano dal quadro il pezzo spariva.

**Cosa cambia** (`src/16`, `ParataBus3D`).
- I 48 corpi di sinistra stanno in quattro file fitte vicino alla camera; chi resta indietro rientra e torna davanti.
- Transenne lungo i due marciapiedi (una mesh a istanze), sciarpe del club al collo di circa metà dei tifosi, più maglie coi colori del club.
- Decide il corpo intero se disegnarsi, non i suoi pezzi.
- I corpi del lato lontano oltre 30 u non si disegnano: lì davanti c'è la folla leggera.

**Costo.** Triangoli nel quadro, a pari secondo: prima 246-391 mila, ora 167-358 mila; disegni 290-481 contro 215-442. Punta più bassa di prima.

**Guardiano.** `npm run parata-gente-2534`: tifosi vicini (mediana 12, minimo 9), sciarpe, transenne, nessuno sovrapposto o che salta, nessun tifoso vicino con pezzi del corpo non disegnati. Rosso `CPM_ROSSO=1` (`__CPM_NO_G2534`): 7 vicini, niente sciarpe, niente transenne.

**parata-1074 riparato.** La misura chiesta da fuori cadeva a volte fra movimento e disegno e trovava tutti i tifosi spostati di un passo (3 corse su 6 anche col giro spento). Ora misura subito dopo il disegno; soglia invariata, 6 su 6 verde, rosso riuscito.

**Controlli.** Verdi: parata-gente-2534 (verde e rosso), parata-1074 (verde e rosso), parata-705, parata-833, parata-969, parata-1029, parata-1163, scene-tifo-1737, mappa-unica, test:logic. Non girati: le sentinelle e la mappa intera (al treno), un telefono vero.
