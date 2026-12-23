# Giro 1513 (PO-1735) — il tasto «Gioca» di una qualificazione non dice piu' «Amichevole internazionale»

**Difetto trovato** con la sonda `misura-racconti-1480` (carriera FC Capitale, OVR 78, trasferimento dopo due stagioni, tre stagioni):
in stagione 3, settimana 9, la card diceva «PROSSIMA · QUALIFICAZIONI MONDIALE · GIORNATA 1 DI 8» e il tasto di gioco subito sotto
«Nazionale · Amichevole internazionale». Stessa cosa alle settimane 19, 28 e 35, e nelle qualificazioni all'Europeo.

**Causa.** Le gare del girone di qualificazione sono voci `national` del calendario con `q440` e `competition` («Qualificazioni Mondiale ·
giornata 1 di 8»). La card le legge (giro 1351); il tasto della Home (`getContinuaState`, src/18) aveva il testo «Amichevole
internazionale» scritto fisso per ogni gara della Nazionale.

**Correzione.** Per una gara `q440` il tasto dice la competizione, abbreviata come gli altri tasti della Nazionale: «Qualif. Mondiale» /
«Qualif. Europeo» (la versione lunga «Nazionale · Qualificazioni Mondiale» veniva tagliata a 412 px: foto controllata). Un'amichevole vera
resta «Nazionale · Amichevole internazionale». Rosso `__CPM_NO_G1513`.

**Guardiano** `npm run testi-1513`: gara di qualificazione in calendario → «Qualif. Mondiale» e niente «Amichevole»; amichevole vera →
«Amichevole internazionale»; rosso → «Amichevole» anche per la qualificazione. `CPM_FOTO1513=<file>` salva la foto del tasto.

**Altro dalla stessa carriera, controllato e non difettoso:** «Avversario 84/99 · più debole di voi» con un club da 84 (il confronto e'
sulla forza della squadra, non sul prestigio); «Avversario in zona retrocessione» con noi settimi (riguarda l'avversario).
Ripetizione da guardare: le tre risposte dell'intervista («Grazie alla squadra…», «Entusiasmo…», «sassolino…») uguali 5 volte in una stagione.

**Prove.** testi-1513, nazionale-155, cammino-440, nazionale-giocata-768, testi-1351, career-critical, test:logic, save-compat.
