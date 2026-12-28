# Giro 3292 · PO-3519: sul pallone alto il pallone arriva dall'alto

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto.** Nelle azioni su pallone alto senza un cross già in corso il pallone stava dentro la testa dell'eroe per tutta la presentazione e la scelta (0,03-0,3 u: non si vedeva) e poi restava in equilibrio sulla fronte circa 0,6 s prima del colpo (partita seme 448, quarta azione).

**Correzione** (`src/12`, solo nel fotogramma disegnato, la logica non cambia): durante la scelta il pallone è in volo a circa 5,5 u e l'eroe lo guarda; dopo la scelta scende e arriva alla fronte, o al piede, quando parte il gesto. Se l'azione parte subito (cross, controllo) la raggiunge in un decimo di secondo senza scatti; se arriva a scena già aperta sale in mezzo secondo. Escluse le azioni difensive, i calci piazzati e i cross già in volo.

**Misura** (banco gi6, colpo di testa): distanza dalla testa durante la scelta 0,13 → 5,1 u; tempo fermo sulla fronte 0,63 → 0,03 s; la fronte lo tocca a 0,2 u.

**Guardiano** `npm run pallone-testa-3292` (testa, tiro, cross + rosso `__CPM_NO_G3292`). `film-1700.mjs` ha in più `CPM_ATTESA` (fotogrammi di scelta, di base 45 come prima).

**Limite.** Le scene il cui testo parla di pallone basso («ribattuta», «cross rasoterra») ma che il gioco classifica come pallone alto lo mostrano anch'esse scendere dall'alto.

**Verdi** (dopo l'unione con main 7.999.780): pallone-testa-3292, stacco-testa-3201, corsa-testa-3264, testa-angolo-2698, rovesciata-piede-3291, incornata-al-volo-2969, volee-cade-2539, volee-62, passaggio-piedi-3253, controllo-67, scivolata-riparte-3265, piede-pallone-3289, porta-corpi-3290 (nel braccio rosso basta un corpo dentro la porta: il numero balla fra 1 e 2, il verde resta 0).

**Rosso non di questo giro:** testa-76, solo il braccio rosso (identico col 3292 spento).

**Non girati:** gate completo, partita-vera, mappa intera.
