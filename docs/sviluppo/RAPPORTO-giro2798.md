# Giro 2798: Rosa, Classifica intera, Contratto, Coppe e Procuratore del filo, dopo la quinta prova

Voce nuova: PO-3027. Solo col filo acceso.

## Cosa vede il giocatore
- **Rosa**: un campo con le linee, le maglie nei colori e nel disegno del club col numero sopra, il portiere di un altro colore, la fascia «C» sulla maglia del capitano (se il capitano non gioca, si legge «oggi in panchina»). Il ruolo è detto chiaro: titolare, leader, «Ti giochi il posto» (sul campo «Tu o Krieger»), «Parti dalla panchina» (non sei disegnato fra gli undici, e nemmeno fra i titolari di «Tutta la rosa»). Rigori, punizioni e capitano hanno tutti la freccia.
- **Classifica intera**: posto in grande, «3 posti sopra l'obiettivo» (o «sotto», «in linea», «In testa, 19 punti sulla seconda»), cosa chiede il club, distanza dalla prima, forma. Legenda dei colori sopra la tabella, coi posti. Nomi corti al posto delle sigle. Titolo una volta. Col testo grande restano giocate, differenza e punti.
- **Contratto**: stipendio solo a settimana, in grande; barre «Tu» e «Altrove»; scadenza detta una volta, con la barra delle stagioni. In Primavera la strada verso il contratto e i tuoi numeri.
- **Coppe**: la prossima partita, oppure «Eliminato in semifinale», oppure «Quest'anno niente coppe» col motivo (sorteggio già fatto, seconda divisione, Europa non raggiunta). Il cammino in Coppa Nazionale turno per turno, coi risultati. Via il calendario generico «9 · 19 · 28 · 35» (le settimane vere sono altre: 8, 18, 27, 36 salvo spostamenti).
- **Procuratore**: «Dagli il compito della settimana». «Dobbiamo parlare» non c'è più: dice cosa serve.
- Icone disegnate al posto delle emoji in queste pagine e in quelle dietro.

## Come è fatto
In `src/17`: `Campo2795`/`Rosa2795` rifatti, `panca2798`, `Posto2798`, `Legenda2798` (raggruppa le zone vere delle righe), `disegni2798` (cammina nell'albero già costruito: emoji sola → icona, davanti a un testo → via; bandiere e stelline restano). `Porte2794` accetta `ico`. In `src/18` i punti sono sotto `_fil`.

## Prove
Guardiani `squadra-2795` (cinque salvataggi, aggiunta la riserva e la Classifica intera) e `affari-2796` (dieci situazioni, aggiunta «senza coppa»), ognuno a 384x758, 412x915 e testo grande. Regole nuove: undici maglie su un campo, ruolo e fascia uguali al salvataggio, legenda uguale ai colori delle righe, posto e obiettivo veri, nomi corti, scadenza detta una volta, nessuna emoji.
Non girati: treno e gate completo.

Esito: `squadra-2795` verde (102 porte, 9 classifiche), `affari-2796` verde (519 porte, 7 tasti), `filo-2794` verde (114 porte), `design-system`, `mappa-unica`, `asset-pubblici` verdi. A filo spento, 30 pagine su 3 salvataggi confrontate con fc3c173c: identiche (cambia solo l'ora del salvataggio).
