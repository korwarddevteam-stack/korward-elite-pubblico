# Giro 3598 · PO-3825 — una scena alla volta

Antonio, 29/12: «Si è accavallata la scena dell'intervista post partita con la scena macchina nuova!»

**Causa.** Ogni scena della carriera decideva da sola se aprirsi. Quella delle scelte (auto, casa, staff) guardava un elenco di scene davanti in cui l'intervista non c'era: comprando l'auto con
l'intervista aperta si disegnavano insieme. Altre coppie avevano lo stesso buco (infermeria, impegni, autografi, festa, fascia, traguardi). Riprodotto sul banco col rosso.

**Regola.** Un turno unico (`turno98` / `finestra98`, src/18): chi vuole lo schermo si mette in fila, si vede il primo, gli altri aspettano che chiuda e nessuno si perde. Fra le
scene passa prima l'intervista. Offerta, intervista e «momento» arrivati insieme si aspettavano a vicenda e non se ne vedeva nessuno (c'era già prima): ora no. I 40 secondi dopo i quali una scelta si arrendeva non corrono più mentre davanti c'è altro. Due scelte insieme: la seconda va nella coda della regia, come le altre rimandate.
Chi è in infermeria non firma autografi: la regola del giro 2596 resta, tornano la settimana dopo.
«C'è una scena davanti?» si chiede con `davanti3576(selettore)` (giro 3576, thread dei volti), unito in questo ramo.

**Chi aggiunge una scena a schermo intero nella carriera mette `&&turno98('nome')` nella condizione che la disegna** (`finestra98` per le finestre). Il controllo, parte D, legge il codice e boccia chi manca.

Controllo `una-alla-volta-3598` (verde e `:rosso`, `__CPM_NO_G3598`): caso di Antonio con 48 s di lettura, tutte le coppie ordinate, tutte insieme nello stesso istante, codice.
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
