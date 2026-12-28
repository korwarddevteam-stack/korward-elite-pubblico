# Giro 3202 · PO-3429 — I contrasti: l'eroe parte subito e il piede tocca il pallone

Richiesta (Antonio, riportata dal coordinatore, 27/12): «possono diventare ancora più naturali», «la preparazione dei gesti in generale».

**Difetto** (banco a passo fisso, dieci interventi riusciti, traccia per fotogramma). Il rallentatore dell'esito (0,28 per 1,6 s) teneva l'eroe quasi fermo da 0,6 a 1,4 s. Il pallone vinto partiva da solo a 0,6-1,15 u di quota e in due scene su dieci gli passava dentro il corpo per 10 fotogrammi. La scivolata sorteggiava tre clip: due arrivano coi piedi dietro o con una capriola. Il recupero «in pressione» era una corsetta, senza nessun tocco.

**Correzione** (src/12, rosso `__CPM_NO_G3202`). Il gesto difensivo parte a 0,8 della velocità invece di 0,28. Il pallone vinto rotola e gira attorno all'eroe. L'eroe in scivolata usa solo mx-soccer-tackle-2 (gamba tesa in avanti). Il recupero in pressione riuscito, col pallone vicino, monta l'anticipo. Scivolata e allungo aspettano la gamba distesa prima di far partire il pallone. Esiti e probabilità non cambiano.

**Misura.** Partenza dell'eroe 0,6-1,4 → 0,17 s nei gesti in piedi; quota del pallone vicino all'eroe 0,6-1,15 → 0,28 u (fuori dai rinvii alti); fotogrammi dentro il corpo 10 → 0; piede-pallone nella scivolata 1,07 → 0,19 u, nel recupero in pressione 1,12 → 0,22 u. Partita vera, seme 260 hl 2: dopo l'anticipo l'eroe riparte verso la porta visto di spalle (prima di faccia e poi di profilo).

**Guardiano** `npm run contrasto-terra-3202` (~2 min, due bracci).

**Verdi:** contrasto-terra-3202, contrasto-1690, spalla-1599, scivolata-1996, scivolata-finita-1595, allungo-605 (braccio verde), tiro-eroe-644, duello-perso-1593, perde-palla-1594, area-finale-3156, contrasto-perso-2761, braccia-contrasto-1696, gesti-difesa-2321, stacco-testa-3201, mappa-unica. scivolata-1996, scivolata-finita-1595, spalla-1599 e tiro-eroe-644 sono stati girati prima dell'ultima taratura dell'allungo.

**Controlli adeguati.** recupero-dietro-3158 e recupero-viso-2783: due bracci col 3202 spento, perché la scena nuova inquadra già l'eroe di spalle verso la porta. contrasto-1690: accetta la clip specchiata (giro 2379) e guarda solo la corsetta dell'eroe; il suo braccio verde era rosso anche senza questo giro.

**Rossi non di questo giro** (identici con `__CPM_NO_G3202`): difesa-persa-1975 (sulla gi135 il braccio rosso non cade: 0,205 contro 0,2), contrasti-2379 («famiglia invariata»: la famiglia comprende il disappunto).

**Non finiti per tempo:** pressione-1492 (braccio verde a posto, rosso non arrivato), allungo-605 braccio rosso.
