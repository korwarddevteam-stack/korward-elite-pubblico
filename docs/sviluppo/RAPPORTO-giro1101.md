Numero assegnato dal treno: giri 1189 e 1190, PO-1415 e PO-1416 (erano 1101-1102, PO-1331-1332 provvisori).

# Rapporto giri 1101-1102 · PO-1331/1332 (numeri provvisori)

Antonio 21/12 20:36: «sicuramente toglierei il rivale … E quella dopo l'infortunio» e «Le ultime giornate le devi bloccare solo
se sono in lizza effettivamente per qualcosa, altrimenti possono andare avanti da sole».

## Cosa cambia (src/08, posta165 solo per la corsa, opt.corsa1060)
- 1101: «⚔️ Il tuo rivale» e «🩹 Primo match dopo l'infortunio» non fermano più la corsa. Gli altri lettori di posta165
  (tasto dei salienti, avvisi) restano come prima. Rosso `__CPM_NO_G1101`.
- 1102: «… ultime giornate» (decisiva185) e «🏁 Finale di stagione» fermano solo se il club è IN LIZZA in matematica
  (`inLizza1102`): titolo non ancora vinto né perso, salvezza aperta (prima divisione che retrocede, ultime 3), posto europeo
  (`postiEuropa530`) o promozione (seconda divisione, primi 3) ancora raggiungibile e non già sicuro. Rosso `__CPM_NO_G1102`.

## Misura (misura-1060 con __CPM_POP224, 7.999.507, da W2, una stagione)
- FC Alanya (zona salvezza): 7 → 3 fermate (saga d'estate, salvezza scontro diretto, fine stagione).
- FC Istanbul (vertice, 2° posto): 12 → 10 (spariti rivale e primo match dopo l'infortunio; le ultime giornate restano
  perché era in corsa per il titolo).

## Guardiani
- Nuovo `npm run salto-1101` (verde + rosso): rivale e rientro non fermano la corsa ma restano per il tasto dei salienti;
  a W37 a metà classifica senza niente in palio la corsa va avanti, in lizza per l'Europa si ferma.
- Verdi: salto-1101, salto-1100, salta-163, momento-165, momento-173, momento-185, verdetto-deciso.
- interviste-211 rosso (2 ko, domande incoerenti) anche su main 7.999.507 senza questa modifica: non dipende da qui.

Voce nuova: interviste-211 rosso su main (domande scelte incoerenti con risultato ed esito, 13).
