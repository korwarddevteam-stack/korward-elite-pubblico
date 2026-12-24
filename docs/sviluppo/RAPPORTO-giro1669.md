# Giro 1669 — «Nations Cup» in italiano

Nella carriera di quattro stagioni del giro 1668 la Coppa delle Nazioni compariva col nome inglese in due frasi visibili:
la riga del diario dopo ogni gara («🌍 Nations Cup: 2-1 vs …») e l'avviso fra una gara e l'altra del girone («🌍 Nations Cup:
Partita 2/3 del girone completata — ancora 1 da giocare!»). Il censimento del giro 1665 non le aveva viste perché la regola
dell'inglese non conosceva «nations». Ora: «Coppa delle Nazioni» (src/18, rosso `__CPM_NO_G1669`), e testi-1665 ha «nations»
nella regola dell'inglese (verde 12.689 frasi, 0 segnalate).

Guardiano `npm run testi-1669` (statico): «Nations Cup» solo nei commenti e nei due rami del rosso, e la regola di testi-1665 la
riconosce. Verdi: testi-1665, testi-1669, test:logic.

Blocco 1660-1669 finito.
