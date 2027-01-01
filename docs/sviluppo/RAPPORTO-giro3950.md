# Giro 3950 · PO-4177 · la prova «l'eroe riparte libero» con la partenza fissa

**Richiesta.** Segnalata dal thread dei tiri (1/1/2027): `vinto-libero-3724` rosso su GitHub (corsa 53102960293, commit 39150a364): compagno a 1,15 u dall'eroe e braccio rosso che non separa.

**Difetto.** Della prova. Sul banco, sopra 7.999.849: verde 2,98-3,90 u in quattro prove, rosso 0,62-1,72 (limite 0,9).

**Causa.** La distanza dipende da dove parte il compagno, e quella posizione balla col carico della macchina.

**Correzione.** Solo `tests/visual/vinto-libero-3724.mjs`: la sonda mette il compagno a (2,5 · -7,5) fino a 0,12 s dalla scelta, uguale nei due bracci. Soglie invariate, gioco non toccato.

**Misura.** Regola accesa, 19 partenze diverse: mai corpo dentro corpo; minimo 1,58 u dalla partenza piu' estrema provata (3 · -4), 1,72-4,43 dalle altre. Con la partenza fissa, cinque prove (quattro a due a due): verde 2,41-2,45, rosso 0,31-0,55.

**Guardiano.** `npm run vinto-libero-3724`.

**Verdi.** vinto-libero-3724 cinque volte su cinque, mappa-unica, test:logic.

**Non girati.** Il gate e gli altri guardiani: il gioco non cambia.

**Non posso confermarlo.** L'1,15 u del braccio verde su GitHub non l'ho riprodotto, e il registro di quella corsa non si scarica da qui.
