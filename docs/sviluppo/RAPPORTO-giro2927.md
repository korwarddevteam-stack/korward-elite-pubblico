# Giro 2927 · PO-3154 — I calzoncini di chi è seduto hanno il cavallo

**Cosa vede il giocatore.** Da seduto (lettino del fisioterapista e dell'infermeria, spogliatoio, panchina) fra le gambe si vedono ombra, cuciture e pieghe. Prima la stoffa era una tavola piatta. In piedi compare la cucitura al centro.

**Causa.** Lo shader dei calzoncini aveva la trama della stoffa ma niente sulla faccia interna delle cosce, che da seduti diventa la parte più in vista.

**Correzione.** `_CAVALLO2927` dentro `_stoffa1741` (src/12), sulla forma a riposo: ombra all'interno delle cosce e attorno al cavallo, cucitura centrale e interna, pieghe che partono dal cavallo. Stesso shader: nessuna trama e nessun programma in più. Rosso `__CPM_NO_G2927`.

**Misura** (`npm run cavallo-2927`, pochi secondi, calzoncini bianchi e blu): luce fra le cosce rispetto al davanti 0,98 → 0,82; cucitura interna leggibile 0 → 100 %; cucitura centrale 0 → 100 %; colore della coscia in piedi invariato (238 → 237).

**Limite.** Sotto il cavallo, verso il lettino, resta una linguetta più chiara. Scurirla macchiava il dietro dei calzoncini bianchi in piedi: tolto.

**Tifosi con la stessa faccia agli autografi.** Visti nelle foto a 14 s, sono la testa di riserva sul banco: la carriera prepara già le facce (giro 2715). Nessuna modifica.

**Verdi.** mappa-unica, calzoncini-banda-2894, orlo-2185, orlo-2049, bacino-2183, orlo-ombra-2667, ginocchia-2618, stoffa-1741, orlo-1793, fianco-2454, infermeria-1183, infermeria-1753. programmi-2194 rosso come prima (64 contro 68).
**Non girati:** gate completo, partita-vera, sentinelle.
