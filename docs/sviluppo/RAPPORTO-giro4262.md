# Giro 4262 (PO-4262) — L'auto sportiva si suda

Richiesta di Antonio (30/12 e 01/01 «Tutte e quattro»): la prima auto più difficile da comprare.

## Cosa cambia
- Auto sportiva (Ufficio → Beni): da 150.000 a **250.000 €**. La supercar resta a 500.000 €.
- Si compra solo **dopo la prima stagione da professionista** (`season > proSeason`; un U18 non può). Nessun blocco per i salvataggi senza `proSeason`.
- La riga dell'Ufficio, con l'auto bloccata, ha il tasto COMPRA spento e la scritta «Disponibile dopo la prima stagione da professionista»; il tocco forzato dà un avviso con lo stesso motivo.
- Stesso blocco/prezzo nei percorsi secondari: evento di vita `vita_auto` (ora -250.000) e impulsi dell'Ufficio (`uffOk289`, `uffCosto289`).
- Chi l'ha già comprata la tiene, nessuna differenza da pagare (il blocco guarda solo chi non ce l'ha).

## Cosa NON cambia
Auto aziendale del club (resta per dopo la produzione), supercar, altri beni, salvataggi (nessun campo nuovo, nessun bump SAVE_VERSION).

## Punti toccati
src/08 (listino, `autoBloccata4262`, `motivoBene4262`), src/18 (riga Ufficio), src/03 (evento vita). Ricomposto e `check-src` IDENTICO. GAME_VERSION non toccata.

## Controlli
- `npm run auto-4262` (nuovo): verde (A prima stagione: 250.000, tasto spento, motivo scritto, supercar 500.000; B dopo: acquisto -250.000; C già posseduta) e rosso `__CPM_NO_G4262` atteso (150.000, nessuna condizione). Riga nella MAPPA (src/08 e src/18).
- Aggiornati due fixture dei test: `impulsi-289` (atteso 250.000) e `acquisti-281` T6 (il giocatore della prova ora è pro con `proSeason`).
- Verdi: impulsi-289, acquisti-281, acquisti-759, patrimonio-303, test:logic (81/81), save-compat (15/15), mappa-unica.
- NON girati: gate completo, partita-vera, catena completa, design-system (modifica di soli testi/condizioni della schermata Ufficio, niente motore né CSS): li fa il treno.

## Resta aperto
Auto aziendale del club (stessa voce PO-4262). Dicitura esatta del blocco: «non posso confermarlo» che Antonio la preferisca; facile da cambiare in `motivoBene4262`.
