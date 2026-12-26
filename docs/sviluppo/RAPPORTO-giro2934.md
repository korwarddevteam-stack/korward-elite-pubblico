# Giro 2934 · PO-3161 · Il compagno servito si gira col pallone al piede

**Nota di versione:** il compagno che riceve spalle alla porta si gira portandosi il pallone davanti e poi tira, invece di lasciarlo dietro di sé e calciare l'aria.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»

**Difetto visto (partita vera, seme 883, terza azione, «Uno-due»).** Il compagno ferma il pallone rivolto a chi glielo ha dato, si volta verso la porta e calcia; il pallone restava dov'era, circa 0,7 u dietro di lui, e partiva da solo.

**Causa (src/12, beat di controllo del ricevente).** Dal momento in cui parte il gesto del calcio il pallone teneva la sua distanza dalla radice del compagno senza seguire la rotazione del corpo.

**Correzione.** Finché dura il beat lo scarto del pallone ruota insieme al corpo. Tempi, esito e bersaglio non cambiano. Rosso `__CPM_NO_G2934`.

**Guardiano** `npm run gira-pallone-2934` (testimone `__CPM_G2934`: quanto il pallone sta davanti a chi calcia quando parte il tiro).

**Video:** `giri/giro2934/prima-dopo.mp4`.
