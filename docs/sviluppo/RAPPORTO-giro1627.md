# Giro 1627 · PO-1854 — un tiro «rasoterra» non esce mai sopra la traversa

**Cosa vede il giocatore.** La punizione «Tiro rasoterra» sbagliata esce di lato. Prima poteva finire sopra la traversa (35%; rigore 20%, testa 50%).
**Causa.** `altoFuori1165` (`src/05`) guardava il nome del pulsante solo per i tiri su azione. **Correzione.** «Rasoterra» esclude il tiro alto
per ogni tipo. Cambia solo da che parte esce un tiro già sbagliato: le probabilità di gol restano uguali.
**Guardiano.** `npm run rasoterra-1627` (~1 s, 1000 semi per pulsante): verde 0%; rosso `__CPM_NO_G1627` fino al 70% (quota del rigore quando il nome
contiene anche «cucchiaio»).
