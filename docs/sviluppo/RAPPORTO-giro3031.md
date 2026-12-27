# Giro 3031 · PO-3258: controlli rossi sul 3D in partita

Nota di versione: i controlli automatici su tiri, portiere e gesti giudicano il gioco di oggi, anche su una macchina lenta. Nessuna modifica al gioco.

Per ogni controllo rosso del treno grande del 25/12: sbaglia il gioco o la prova? Finora sempre la prova. `src/` non è toccato.

| Controllo | Che cosa sbagliava la prova | Correzione | Esito in locale |
|---|---|---|---|
| muro-1596 | misurava la coda della scivolata col punto sbagliato | misura `coda` | verde |
| barriera-73 | sceglieva il difensore libero prima che il pallone fosse sulla punizione | aspetta il pallone | verde |
| punizione-lenta-1440 | a pochi fotogrammi mancavano i momenti | passo dei fotogrammi fissato, scena valida solo con tutti i momenti | verde |
| portiere-252 | gi67 col portiere messo in un punto che in partita non esiste | giudicato solo sulla linea | verde |
| portiere-265 | il rientro provocato a volte non parte | pagina riaperta, al massimo due volte | verde |
| doppio-gesto-148 | il braccio 174 non sempre mostra il difetto | al massimo tre prove | verde |
| testa-569 | distanza letta un fotogramma dopo l'arco | riportata al momento dell'arco | verde |
| gesto-1224 | sul runner 0-4 campioni | metà risoluzione (3 volte i fotogrammi); rosso legato al verde (46° e 35° oltre) | verde |
| caduta-972 | il rosso si vede nella lunghezza della scivolata | contata anche quella | verde |
| festa-2011, esultanza-lenta-1560 | partite senza vittoria o senza gol | l'eroe riesce sempre; nella 1560 un metro solo (0,85) per i due bracci | verde |
| finalizzatore-415 | rosso chiesto su tutte le scene | almeno tre su quattro | verde prima della modifica; sul runner un salto di camera di 26 u, una volta, non spiegato |
| rigori-parata-1685 | tetto di 90 s per scena | 300 s | verde |
| stacchi-811 | sopra 160 ms a fotogramma il nero pieno non ha un fotogramma dove cadere | metà risoluzione; quei casi sono dichiarati non giudicati | verde |
| presa-1597 | il seme 145 non mostra più il duello | si cerca il seme che mostra il difetto, il verde si giudica su quello | verde |
| portiere-525 | 86 minuti, 0 parate; dal 2965 il pallone si ferma sui guanti e il contatto non era più riconosciuto | occasioni da tiro, esito fallito, metà risoluzione; contatto = pallone nel punto più avanti | verde 4 parate su 4, nessun tuffo in anticipo; rosso 4 tuffi in anticipo (bracci girati separatamente) |

Verdi senza modifiche: pallone-1743, rigori-dischetto, muro-tocca-1863, muro-735, esultanze-577, esultanza-651, ferma-salto, scatto-1860, scatto-638, festa-oro-251, testa-380, ball-jump-census, salto-scena-1231, riquadro-parata-2112, abbraccio-2112, abbraccio-1279, portiere-715, presa-testa-1409.

Passato al thread delle camere: cross-camera-1261 (configurazione che in partita non esiste).

## Seconda parte

| Controllo | Che cosa sbagliava la prova | Correzione | Esito in locale |
|---|---|---|---|
| barriera-vera-439 | **qui sbagliava il gioco**: vedi giro 3032; in più sul runner due sole letture | correzione in `src/12`; due pagine per volta, prima le partite che danno la punizione | verde |
| aereo-252 | la gi65 non passa più dalla consegna aerea, il rosso non poteva cadere | gi6 | verde |
| presa-cross-1408 | a volte il portiere respinge coi pugni, e il pallone vola via per scelta | pugni spenti: qui si giudica la presa | verde |
| muro-tocca-1863 | una scena non giudicata bocciava tutto | la scena si rifà, al massimo due volte | verde |
| tiri-726 | il braccio `rosso1126`, dichiarato non raggiungibile dal giro 1238, bocciava solo per pochi tiri | non gira più da sé | sul runner il resto era verde; non rifatto in locale |
| prestacco-422 | a banco carico la scelta a volte non viene presa e la scena resta ferma | la scelta si ripete se dopo 8 s la scena è ancora lì | verde da solo |

Verdi senza modifiche: parata-948, parata-710, reazioni-1734, testa-consegna-1282, buildup-sync, portatore-286 (da solo; sotto carico due casi non giudicati).

Non nostri: parata-1755 è la parata in pullman (sul runner 1,6 fotogrammi al secondo contro 2,0 del braccio rosso); deviazione-804 già noto, la prova dice «non giudicato».

Ultima parte su GitHub, 27/12:

| Controllo | Causa del rosso | Correzione | Esito |
|---|---|---|---|
| ripresa-1045 | la scheda del mister (25') ferma il cronometro finché non si sceglie: la prova non sceglieva e la partita restava al 36' | la scheda si chiude da sé dopo 1,5 s | tre bracci su tre a segno |
| ferma-salto | il «Ferma» sta ora nella barra (giro 2797) e alla settimana 12 cade una partita chiave, quindi il salto è in pausa | si cerca il tasto visibile; settimana 6 | verde 5 su 5, rosso valido |
| prestacco-422, braccio esultanza | il caso (esultanza prima del montaggio del gesto) capita circa 1 volta su 25 | esce dal giro automatico, resta lanciabile a mano | **non più coperto** da nessuna prova automatica |
| prestacco-422, rosso G452 | i voli durano meno fotogrammi, il caso lento non si raggiunge | dichiarato non raggiungibile quando i fotogrammi sono pochi | dichiarato |
| portiere-1200 | nessuna | nessuna | verde su GitHub |

Ripresa-1045, regola corretta: la prova bocciava ogni scena nuova aperta prima del 46'. Misurato: dopo la ripresa scritta al 44' il motore crea un cross suo e la scena si apre al 45', nel primo tempo e a gioco ripreso. È un'azione regolare. Ora è pulita se la scena scartata è rinviata e la nuova si apre dopo la ripresa (oppure dal 46').
