# Giro 2384 · PO-2611 — «Voglio restare qui a vita»

**Da dove viene.** Antonio, 25/12: «spingi, c'è solo oggi e domani per evolvere». L'idea è nostra, non sua.

**Prima.** Il rinnovo lungo da bandiera arrivava solo da un momento raro col presidente (`cm_bandiera_rinnovo_simbolo`); l'eroe non poteva chiederlo.

**Ora.** Agente → «Chiedi al procuratore» → «Voglio restare qui a vita».
- Chi lo vede: professionista con procuratore e contratto, non in prestito, alla quinta stagione nel club oppure dai 28 anni con almeno 2 stagioni lì (regola PO-433; le 2 stagioni sono una scelta nostra).
- Il procuratore dice no, e perché, se hai annunciato il ritiro, hai già firmato in stagione, restano più di 2 stagioni di contratto, o il club rifiuta il rinnovo.
- Se è sì mostra durata totale e stipendio (con quello di oggi) e firmi: +3 stagioni, +2 dai 32 anni, +1 dai 34. La cifra è quella della trattativa di rinnovo: la formula è uscita da `openNegoModal` in `propostaRinnovo2384` senza cambiare i conti, la firma passa da `_acceptNegoWage`.
- Dopo la firma vale «voglio restare» (dich769). Popolarità e ricordo solo la prima volta in quel club. La fiducia del mister non cambia: la decidono i risultati (giro 2099).

**Salvataggi.** Un campo facoltativo `vita2384{id,s}`, nessun cambio di SAVE_VERSION.

**Controlli.** `npm run vita-2384` verde, rosso `__CPM_NO_G2384` bocciato. Verdi: presidente-1008, svincolato-198, rinnovo-270, rinnovo-354, rinnovo-1933, agente-198, cuore-2278, prestito-2383, agente-cuore, agente-1007, impulsi-769, design-system, griglia-mobile, test:logic, save-compat, career-critical, tripath-chokepoint, mappa-unica.
Rosso già prima: `rinnovo-238` (la corsa esaurisce il tempo a W26-27, stessi 3 punti rossi sulla base senza questo giro).
Non girati: gate 14/14, partita-vera, mappa intera.
