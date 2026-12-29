# Giro 3543 · PO-3770 — Vinto il pallone, l'eroe spazza subito e sale con la squadra

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili…», «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 527 hl 1, «Chiusura immediata» riuscita): l'eroe arriva sul pallone a 1,0 s e resta in piedi, fermo, accanto all'avversario battuto; il calcio parte a 1,8 s. Dopo la spazzata fa un metro e mezzo e resta fermo, solo nel quadro, fino alla fine.

**Causa** (src/12): il calcio della spazzata era chiesto subito, ma con l'azione ancora «tackle» la guardia «un gesto per azione» lo contava come secondo gesto e lo teneva fuori fino alla fine della finestra del contrasto (1,7 s). Dopo il calcio il punto d'arrivo dell'eroe era a 1,5 u.

**Correzione**: la spazzata e' un'azione sua nella chiave della guardia; la richiesta si chiude 0,45 s dopo il calcio (altrimenti ne montava un secondo a vuoto); dopo il calcio l'eroe sale di 9 u con la squadra. Rosso `__CPM_NO_G3543`.

**Misura dopo**: pausa sul pallone 0,36 s contro 1,06; un calcio solo; l'eroe continua a correre. Durata dell'azione e probabilita' di riuscita invariate.

**Guardiano**: `npm run spazza-subito-3543` (seme 527 hl 1, verde e rosso, ~45 s).

**Prove adeguate**
- `spazza-2142`: chiedeva che l'eroe dopo il calcio restasse entro 3 u; ora che non raggiunga il pallone (alla fine almeno 8 u; misurati 18,8 e 19,1).
- `spazzato-riparte-3400`: rosso anche col 3543 spento (traccia identica nei due casi). La strada non separa piu' i bracci; finestra portata a 1,7 s con la stessa velocita' media, il rosso si giudica su posa (0,84 contro 0,14) e corpo girato (169 gradi contro 1).

**Verdi**: spazza-subito-3543, spazza-2142, spazzato-riparte-3400, vinto-corre-3348, piede-pallone-3289, vincitore-2112, limite-porta-3541, doppio-gesto-148, test:logic, mappa-unica. battuto-largo-3540: 1 rosso (il braccio rosso non separava, sotto carico) e 2 verdi da solo.

**Non girati**: gate completo, partita-vera, career-critical.
