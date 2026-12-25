# Giro 2635 · PO-2862: la stessa proposta, anni dopo, sa com'era andata

**Difetto misurato.** In nove stagioni da professionista, 7-11 scelte comuni della settimana tornavano identiche parola per parola (scuola calcio, partita di solidarietà, sogno, criptovaluta, orologi, scommessa…).

**Cosa cambia.** `RITORNI_2635` (src/03): 39 scelte. Quando una torna dopo almeno due stagioni, la frase parte dalla risposta data allora (`impMem`, già nel salvataggio). Dove il testo parla di persone del club vale solo nello stesso club (`c:1`). Tasti, effetti, frequenza, id e numero di finestre non cambiano; nessun campo nuovo nel salvataggio.

**Misura dopo** (un seme, nove stagioni, due profili, prima degli ultimi tre testi aggiunti: casa in città, bimbo, ciclo di forza): scelte identiche 0 e 6; di queste sei, tre hanno ora il loro testo e tre sono seguiti o momenti di calendario (`wi_cal57_riunione`, `wi_s93_bimbo`, `wi_seg_forza`). La misura non è stata rifatta con i tre testi aggiunti.

**Guardiano** `npm run ritorni-2635` (A catalogo, B flusso vero, C freni, D 360 px al 130 %). Rosso `window.__CPM_NO_G2635`: cade solo B. Nelle righe MAPPA di src/03 e src/18.

**Limite.** Se la stessa scelta torna una terza volta con la stessa risposta, la frase del ritorno è uguale alla seconda, cambia solo il numero di anni.

**Non girati:** gate 14/14, partita-vera, sentinelle, griglia-mobile.
