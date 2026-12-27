# Giro 2972 · PO-3199 — la camera non finisce più sulla tribuna a fine azione

**Segnalazione** di un altro lavoro, a occhio, su due azioni della stessa partita vera (seme 950, highlight 4 e 5). Rivista e confermata sui filmati.

**Causa.** Nei «momenti che contano» la camera del finale cerca il viso dell'eroe. Se il pallone è lontano (contrasto vinto e pallone scappato a 7 u, passaggio intercettato a 8-14 u) gira di 100-150 gradi e nell'ultimo secondo restano lui di profilo e la tribuna.

**Correzione** (`src/12`, blocco O9). In questi due casi la camera resta dietro di lui verso la porta. Col pallone al piede vale come prima il 2783 (viso). La regola del 2970 ora vale anche nei momenti che contano.

**Prove.** Stesse due azioni rifilmate: porta, avversari e pallone in campo fino alla fine. Guardiano `finale-gira-2972` al banco (gi21 e gi168): porta nel quadro nell'ultimo secondo 100% contro 0% col rosso `__CPM_NO_G2972`. Nel gi168 «pallone lontano» è provocato dalla sonda.

**Vicini.** Verdi: viso-finale-2636, contrasto-perso-2761, intercetto-porta-2970. `recupero-viso-2783`: braccio verde a posto (5 fotogrammi di schiena, tetto 6), braccio rosso 11 invece di almeno 12. Stesso esito col 2972 spento: non viene da questo giro. Soglia non toccata.
