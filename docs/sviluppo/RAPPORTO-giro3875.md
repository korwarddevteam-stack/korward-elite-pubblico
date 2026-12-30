# Giro 3875 (PO-4102) — Chi sta sulla strada del compagno che scappa si sposta in anticipo

**Richiesta** (Antonio, citato dal coordinatore 27/12): «gli highlights secondo me sono ancora migliorabili»; completa il giro 3833.

**Difetto.** Seme 637 hl 2, «Chiusura immediata» persa: ogni tanto chi scappa passava ancora a 1,2-2,1 u dal compagno fermo. `strada-libera-3833` usciva rosso di rado (1,16 e 1,18 u); la causa non era stata trovata nel 3834. Prima della correzione, 14 prove a due per volta: 8 fra 1,8 e 2,15 u, 6 sopra 4,7. A tre per volta 18 su 18 sopra 4,4: il ramo dipende dal carico.

**Causa.** Il 3833 teneva 3 u di lato dalla quota che chi scappa ha IN QUEL MOMENTO: lui taglia il campo di sbieco, quindi il compagno restava fermo finche' l'altro non gli era accanto e aveva tre decimi per scostarsi.

**Correzione** (`src/12`, blocco 3833). I 3 u si contano dalla linea di corsa; finche' chi scappa non e' partito la linea e' quella del pallone, cosi' il compagno si muove 0,7 s prima. Rosso `__CPM_NO_G3875`. Esito e durata uguali.

**Misura.** Stessa partenza in tutti i bracci (11 · -14,6), tre volte: 3,27-3,29 u; senza il 3875 1,38; senza il 3833 0,87-1,08. Partenza naturale: 6,2-6,6 u in tre prove. Scena guardata con la camera vera.

**Guardiano.** `npm run strada-libera-3833`, rifatto: la sonda mette il compagno sulla strada nei primi 0,12 s dell'esito, quindi non dipende piu' dal carico. Soglia del verde alzata da 1,6 a 2 u; rosso 3875 al piu' 1,7; rosso 3833 al piu' 1,2. ~90 s.

**Verdi.** strada-libera-3833 (tre volte), compagno-largo-3766, rincorsa-corpo-3539, perde-palla-1594, perso-subito-3422, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical.
