# Giro 3631 · PO-3858 — Dopo una conclusione murata si rincorre chi ha davvero il pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali». Completa il giro 3630.

**Difetto.** Partita vera, seme 546 hl 4 (colpo di testa piazzato, murato): l'eroe seguiva un avversario a 8,6 u mentre un altro gli portava via il pallone passandogli accanto.

**Causa.** L'avversario da seguire si sceglieva col cross ancora in volo, il più vicino al pallone in quel momento, e non cambiava più. Inoltre l'eroe arrivava a 1,2 u dal pallone libero, lo superava di slancio e sbarrava la strada al difensore.

**Correzione** (`src/12`, blocco `_ins2322`, rosso `__CPM_NO_G3631`). La scelta parte solo a conclusione partita (`_vol31`); se il pallone lo raccoglie un altro (`_pkCol415`) si segue lui; col pallone libero l'eroe si ferma a 2,2 u. Vale per tiro e testa murati, il dribbling perso non cambia.

**Misura dopo.** Avversario seguito a 3,2 u (prima 8,6); strada del pallone portato via 6,7 u (prima 2,1, bloccato).

**Guardiano.** `npm run testa-insegue-3631` (~1 min, verde + rosso, due giri uguali).

**Verdi.** murato-pallone-3630, testa-murata-2933, finta-reagisce-3420, muro-tocca-1863, ladro-scappa-3483, tiro-perso-3122, murato-corpo-1855, barriera-respinge-2955, volee-incontro-3583, mappa-unica, test:logic.

**Adeguato.** compagno-cross-3582: il braccio rosso si giudica sulla distanza minima (0,51-0,76 u contro 3,1-3,4 del verde) e non sulla durata, che ballava fra due giri uguali; tolta la ripetizione del 3630. Il limite del verde è invariato, più uno sulla distanza.

**Rosso già prima.** muro-1596 (vedi giro 3630).

**Non girati.** Gate completo, partita-vera, career-critical.
