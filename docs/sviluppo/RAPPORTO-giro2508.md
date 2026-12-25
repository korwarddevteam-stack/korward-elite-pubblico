# Giri 2508-2512 · PO-2735-2739 — la città vera dietro le scene fuori dallo stadio

Antonio, 25/12: «prendi spunto dalla vera città se puoi nelle scenografie fuori dallo stadio» · «mi raccomando voglio anche Salerno, è la citta per me più importante» · «anche nella parate ed altre scene 3D in cui ha senso».

## Cosa si vede
- **Tutti i 252 club** hanno uno sfondo loro: 49 città disegnate una per una (27 italiane, 22 estere) e paesaggi per regione o paese per gli altri, senza monumenti inventati.
- **Salerno**: il castello di Arechi sul colle, i Picentini, il golfo, il campanile del duomo, il lungomare con le palme; la parata passa sul mare.
- **Dove**: parata (città del club), arrivo del pullman a ogni ora e atterraggio in aereo (città di chi ospita), autografi, serata di presentazione nei campi fino a 5.000 posti, finestra dell'ufficio del mister e della firma (nel piccolo la città oltre la rete; nel medio spunta sopra la tribuna; nel grande si vede l'interno dello stadio, senza città).
- In partita il fondale lo collega il thread degli stadi (giro 2526) con le stesse funzioni.

## Come
`citta2508(club)` → descrizione; `panorama2508(g,W,H,C,ora,V)` la dipinge su una tela trasparente; `cilindro2508(...)` la monta in scena; `finestra2508(...)` la mette in una vista già dipinta. Forme disegnate da noi: niente foto, modelli, marchi. Interruttore `__CPM_NO_G2508`.

## Costo (verde/rosso, npm run citta-2508, Salerno, banco)
| scena | chiamate | triangoli | tele Mpx | disegno ms |
|---|---|---|---|---|
| parata | 191/195 | 137.528/142.950 | 4,40/3,71 | 127,1/123,5 |
| pullman | 148/148 | 33.212/33.244 | 3,64/3,72 | 38,9/45,9 |
| autografi | 44/43 | 13.758/13.662 | 1,59/1,18 | 0,3/0,5 (non significativo) |
| presentazione | 59/59 | 13.500/13.500 | 5,49/5,49 | 59,9/60 |
| aereo | 95/95 | 21.206/21.238 | 2,91/2,85 | 38,1/34,8 |
| ufficio | 45/45 | 4.462/4.462 | 1,29/1,29 | 52/47,8 |

Chiamate, triangoli e tele SENZA i corpi. Costo in piu' vero: +0,69 Mpx di tele in parata (2% del totale con i corpi) e +0,41 in autografi (3%); i tempi differiscono fra -15% e +10%, dentro il rumore del banco. Limiti: +2% triangoli, +4% tele sul totale, +15% tempo.

Il guardiano conta a parte i corpi e usa lo stesso sorteggio nei due bracci: il dettaglio dei corpi spostava da solo il conto del 3-4%.

## Fonti
Salerno: italia.it (castello d'Arechi), cultura.gov.it (campanile del duomo), marcotogni.it, finestresullarte.info, consultate. Bergamo, Bologna, Palermo, Napoli, Lione, Dortmund: trovata una fonte per il riferimento (italia.it, bolognawelcome.com, napolike.it, atlasobscura.com, dortmund.de), solo il titolo, pagina non letta. **Le altre città sono disegnate da conoscenza generale e non sono state verificate su una fonte.** I colori delle singole case sono una scelta nostra.

## Controlli
Verdi: citta-2508 (252 club su 252, tre ore), pullman-1020/1180/1401, viaggi-1759, aereo-1348, autografi-1184, parata-705/1755, revisione-1775, carico-2052, dettagli-2054, ufficio-2416, mappa-unica, aereo-1181, firma-1178 (rosso una volta sui fotogrammi con altre prove in corso, verde da solo).
`pullman-1401` aggiornato: si aspetta la città del club al posto del fondale generico. carico-2052 è stato rosso una volta a macchina carica (corpi contati a metà), verde due volte da solo.
Non girati: gate completo, partita-vera (il giro non tocca la partita).

Autista del pullman nella parata: lo rifà il thread braccia (giro 2450).
