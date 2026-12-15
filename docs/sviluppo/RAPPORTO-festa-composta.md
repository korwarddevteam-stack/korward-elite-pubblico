# Rapporto — festa composta in premiazione (voce nuova)

Voce nuova: «festeggiamenti della premiazione: compagni fermi o braccia al cielo; coppa passata di mano dal capitano all'eroe» (Antonio, 10/12 20:01, foto KCC).

## Causa misurata (main 2f9af5e, corpi 3D accesi, sonda a cerimonia forzata `cup`)
- I compagni in fila suonavano la clip `idle` del corpo: un'attesa di 8,2 s con ginocchia piegate, peso che si sposta e un ginocchio che si alza (l'effetto «pipì sotto»). Escursione mediana delle ossa in 3,2 s: **0,28**.
- Il ruolo «applaude» del modello procedurale alzava e abbassava la radice del corpo 3D: saltello **0,076**.
- Passaggio della coppa: il capitano la teneva sopra la testa (mx-victory congelata) e la coppa volava con un arco (+0,2) fino alle mani alzate dell'eroe.
- Trovato strada facendo: le pose fatte da noi (`*577`) a fine clip venivano rilasciate e ri-armate ogni ~2 s (riga «clip finita → _want=null»).

## Correzione (solo src/12, rosso `window.__CPM_NO_FESTA_COMPOSTA`)
- Tre pose nuove nella tabella CHIAVI577: `composto577` (fermo, posa base tenuta), `cielo577` (braccia al cielo), `porge577` (braccia avanti al petto).
- Compagni: fermi durante consegna/capitano/passaggio; all'alzata 2 su 3 braccia al cielo, 1 su 3 applaude, partenze sfalsate; quota a 0.
- Capitano: nel passaggio porge (non alza), all'alzata applaude. Eroe: riceve con `porge577` (slot `sr.current._porgeE`, `_cerLift` 0 nel passaggio).
- Coppa: presa per i manici sulle mani di entrambi, passa da mani a mani senza arco nel tratto 40-80% del beat; la regola «coppa sopra la testa» vale da quando l'eroe la alza.
- In premiazione la posa `*577` si tiene (niente ri-armo).
- Testimone solo collaudo `window.__CPM_FESTAV()` (clip, pesi, ossa nel riferimento del corpo).

## Misure
| | prima (rosso) | dopo |
|---|---|---|
| attesa: escursione mediana ossa | 0,283 | 0,001 |
| alzata, posa raggiunta | 0,287 | 0,005 |
| saltello | 0,077 | 0,009 |

Guardiano nuovo `npm run festa-composta` (verde + rosso, ~4 min): VERDE. Da mettere in una riga della MAPPA (src/12).
Guardiani rigirati: `premiazione-132` verde (e i rossi cadono), `cerimonie-192` verde (A,B,C,D), `test:logic` 51/51.
Non girati: gate completo, partita-vera, catena completa, altre premiazioni (league/int fotografate solo con cup; eroe-capitano coperto da cerimonie-192 B).

Foto: `docs/sviluppo/festa-composta/festa-prima-dopo.jpg` (passaggio e alzata, prima/dopo), `passaggio-coppa-sequenza.jpg`.
