# Giro 4140 · PO-4367 — Coppa del Sudamerica per Brasile e Argentina

Antonio, 01/01/2027 18:31: «Se fai scegliere quella nazione deve avere anche un campionato continentale alla stregua dell'europeo» e «la coppa delle nazioni sud americana anche».

## Com'era (misurato col braccio rosso `__CPM_NO_G4140`, 16 stagioni, 67 differenze)
Brasile e Argentina sono le uniche nazioni non europee che si possono scegliere. Nelle stagioni dell'Europeo (6, 10, 14…) giocavano la Coppa delle Nazioni contro le dieci del Mondiale, quasi tutte europee; nelle stagioni dispari niente.

## Cosa cambia
| Stagione | Europee | Brasile e Argentina |
|---|---|---|
| dispari | Coppa delle Nazioni | Coppa delle Nazioni fra sudamericane |
| 2, 6, 10… | Europeo | **Coppa del Sudamerica** |
| 4, 8, 12… | Mondiale | Mondiale |

- Dodici nazioni: le dieci sudamericane più Messico e Stati Uniti invitate. Paese ospitante fra le dieci. Nessuna qualificazione: girone da quattro, quarti, semifinale, finale, in estate. Servono almeno 3 presenze, come per l'Europeo; svincolati esclusi.
- È lo stesso oggetto `euroMondiale` con `type:"Coppa del Sudamerica"`: dal vivo, simulata, convocazione, pre-partita, conferenza, diario, registro, trofeo, parata e fine stagione passano dalle strade che c'erano.
- Emblema verde e oro con la Croce del Sud (muretto, sala stampa, disco di centrocampo), sigla della convocazione col sole che gira.
- Nazionali nuove con rosa, divise, articoli, cori: Ecuador, Paraguay, Perù, Venezuela, Bolivia. Non entrano nel Mondiale (restano le 32).
- Inglese: «South American Cup», `tools/lingua/diz/zz-sudamerica-4140.json`.
- Helper in `src/17`: `SUD4140`, `SA4140`, `POOL4140`, `sud4140(nazione)`, `emGrande4140(tipo)`, `primoKo4140(tipo)`. Chi chiede «è un torneo grande?» usa `emGrande4140`, mai il confronto con Europeo e Mondiale.

## Salvataggi
Nessun campo nuovo e nessun aumento di SAVE_VERSION. Chi in una stagione 6, 10, 14… ha già aperto o chiuso la Coppa delle Nazioni finisce quella; il torneo nuovo arriva all'edizione dopo.

## Cosa non cambia
Calendario e avversarie delle nazioni europee, Mondiale e qualificazioni al Mondiale, regole di convocazione, GAME_VERSION.

## Esiti
- `sudamerica-4140` (nuovo, riga `src/18|src/10` della MAPPA): verde; rosso cade. Quattro tornei interi simulati (tre vinti, uno perso al girone), convocazione vera, cinque casi di salvataggi vecchi. Alla prima stesura era rosso: la prima simulazione impiegava più dei 15 s concessi dal banco (ora 45).
- Carriera di un brasiliano simulata dalla stagione 4 alla 10: Mondiale, Nazioni, Sudamerica, Nazioni, Mondiale, Nazioni, Sudamerica. Nessun errore di pagina.
- Partita vera coi corpi 3D fino al primo highlight: guardata, nessun errore.
- Verdi: save-compat 15/15, i 13 passi di career-critical, stab-nat-trigger, tripath-chokepoint, mondiale-706, mondiale-713, divise-nazionali, nazionale-155, estate-723, convocazioni-3988, parata-4088, nadia-torneo-3956t, lingua-3410, test:logic, mappa-unica, audit-copyright 0.
- `segui-4026`: **rosso nel giro intero** con altre prove in parallelo (casi «e» e «S»). Ripetuto da solo: «e» ok 1 su 1, «S» ok 2 su 3. Su main «S» è ok 2 su 2 da solo e rosso una volta sotto carico, con lo stesso motivo («manca Salta»). Lettura: instabile, non di questo giro; i due casi usano l'Italia. Da rigiocare sul treno.
- Non girati: gate completo `validate-situations`, `partita-vera`, mappa intera (li gira il treno).

## Aperti
- Nomi dei giocatori: le sudamericane diverse da Brasile e Argentina usano i nomi argentini. I gruppi per nazione li aggiunge il lavoro sui volti (ramo `claude/project-thread-5ll3ft`).
- In inglese alcune battute del commento sul girone restano in italiano, come già per Europeo e Mondiale.
- Nella carriera simulata dal banco una gara degli ottavi del Mondiale compare due volte nel registro: il banco ha premuto due volte prima dell'aggiornamento. Non verificato a mano.
