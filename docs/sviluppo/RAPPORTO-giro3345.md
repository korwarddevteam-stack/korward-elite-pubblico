# Giro 3345 · PO-3572 — Il salto dopo il gol

**Richiesta.** Gesti dell'eroe più naturali (Antonio 27/12, parole riportate dal coordinatore): «possono diventare ancora più naturali», «la preparazione dei gesti in generale».

**Difetto.** Visto guardando partite vere (seme 466 hl 7, seme 467 hl 4 e 5, corpi accesi). Dopo un gol dell'eroe con l'esultanza sul posto il corpo saliva dritto e rigido, coi piedi fino a 1,1-1,2 u dal prato in mezzo secondo, senza piegarsi né prima né dopo.

**Causa.** La quota era un seno di 0,5 s alto 1,2 u scritto sulla radice (`hero.position.y`), nato per il corpo a cilindri: solleva anche il corpo 3D, che non ha gambe da salto.

**Correzione** (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G3345`). `_salto3345`: carico 0,18 s, distensione, volo sulla parabola vera (0,46 u il salto, 0,20 il saltello), atterraggio. `_gambe3345`, dopo la clip e solo sull'eroe: cosce, polpacci e piedi si piegano, la radice scende di quanto si accorciano le gambe (piedi a terra), in volo le gambe si raccolgono; si disfa prima della clip del fotogramma dopo. Corse e scivolate non cambiano. Durata dell'esultanza invariata. Nessun calcolo fuori dal salto.

**Misura.** Altezza 1,14 → 0,46 u; piega del ginocchio prima dello stacco 0 → 77 gradi, all'atterraggio 0 → 55; piedi fermi nel carico entro 0,05 u; a fine salto la gamba torna com'era.

**Guardiano.** `salto-gol-3345` (verde + rosso insieme, circa 2,5 minuti).

**Verdi.** salto-gol-3345 e finta-resta-3298 rifatti dopo l'unione con la 7.999.784; esultanze-577, abbraccio-2112, festa-larga-3118, festa-vicino-2448, festa-avversario-3167 (prima dell'unione); test:logic, mappa-unica.

**Rossi non di questo giro.** abbraccio-raccordo-2688: il braccio rosso 2689 non separa, identico col 3345 spento. esultanza-152 (girati solo i gol forzati, braccio verde: per intero supera i 16 minuti): 12 esultanze su 14 a posto, rosse le due scivolate in ginocchio (gi6, gi13: piedi a 0,55 u nella clip `ginocchia577`), stessi numeri col 3345 spento.

**Non giudicato.** Il braccio ESULTANZA di prestacco-422 (non è in nessuno script): la provocazione 473 non scatta in 0 scene su 3; ora gira col 3345 spento perché imita il salto di allora.

**Non girati.** Gate completo, partita-vera, mappa intera, prestacco-422 intero, testa-342.
