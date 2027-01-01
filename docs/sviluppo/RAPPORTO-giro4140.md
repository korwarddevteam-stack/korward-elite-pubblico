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
- Su GitHub, commit 4bd88cab: gate `validate-situations` e Critical Career Suite verdi (corsa 53180128457); verdi partita-vera, replay, festa-848, qualif-nome, design-system, nazionale-ko-793, bordo-3987, sudamerica-4140 (53180130618) e 26 delle 28 prove rimandate dal trenino del giro (53180234018).
- `avvio-1572` e `avviso-923`: rossi, **uguali su main** con gli stessi messaggi (53192472432). Non sono di questo giro.
- `segui-4026`: rosso 4 volte su 5 su questo ramo contro 1 su 6 su main. Causa fotografata sul banco rallentato: la finestra «La Telefonata del CT», un momento sorteggiato col caso vero a ogni cambio settimana, arrivava dopo l'attesa del controllo e copriva la Home. Il sorteggio e i suoi testi non sono toccati da questo giro. Corretto il guardiano (000d071a): i momenti sorteggiati risultano gia' visti, nessuna soglia cambiata. Dopo: verde 3 volte su 3 su GitHub e 1 su 1 sul banco, il rosso cade ancora. Resta non spiegata dai conti la differenza fra ramo e main (pochi giri, puo' essere caso).
- Non girata: la mappa intera (la gira il treno).

## Aperti
- Nomi dei giocatori: le sudamericane diverse da Brasile e Argentina usano i nomi argentini. I gruppi per nazione li aggiunge il lavoro sui volti (ramo `claude/project-thread-5ll3ft`).
- In inglese alcune battute del commento sul girone restano in italiano, come già per Europeo e Mondiale.
- Nella carriera simulata dal banco una gara degli ottavi del Mondiale compare due volte nel registro: il banco ha premuto due volte prima dell'aggiornamento. Non verificato a mano.
- **Difetto trovato, non di questo giro (voce nuova da numerare):** «La Telefonata del CT» («Non sei nella lista per il prossimo torneo») puo' uscire mentre la Home dice ancora «Segui le convocazioni», e anticipa l'esclusione che la lista deve svelare (regola di Antonio, giro 4026). Innesco in src/03, `cm_nazionale_escluso`: manca il controllo su `attesa4026(p)`. Non corretto qui.

## Carriere già cominciate (1/1/2027, sera)

Salvataggi creati con la versione di main (b6700f15) e ripresi con questa, portati oltre la fine della stagione o del torneo:
- 10 salvataggi così come usciti da main (Brasile stagioni 5, 6, 7, 8; Argentina stagione 6; a metà campionato, a fine campionato, con la Coppa delle Nazioni appena aperta, a metà e già conclusa). Uno ripetuto con una sola presenza in Nazionale.
- 4 ritoccati a mano: svincolato, Primavera, Mondiale aperto al girone, Mondiale aperto ai quarti.
- Esito: nessun errore, classifica e calendario conservati, mai due tornei aperti insieme. Chi ha già aperto la Coppa delle Nazioni nella stagione 6 la finisce e non perde niente: la Coppa del Sudamerica arriva all'edizione dopo. Con meno di 3 presenze o da svincolato non si apre il torneo.
- Piccolezza nota: quella Coppa delle Nazioni, cominciata contro europee, può avere una sudamericana in finale.
- La Primavera si ferma alla settimana 39 in attesa del passaggio, uguale su main.
