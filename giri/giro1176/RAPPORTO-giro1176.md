# Giro 1176 · PO-1402 · ufficio-862 braccio B: «dopo Salta manca la domanda»

**Rosso visto sul treno e sul banco** (dalla 7.999.488): `❌ B verde: dopo «Salta» finestra normale {"domanda":false,"risposte":1}`.

**Causa (misurata).** Il gioco è giusto: dopo «Salta» la finestra «💬 Il mister ti cerca» c'è, con la domanda e le tre risposte (foto
`docs/sviluppo/giro1176/dopo-salta.png`). Il salvataggio di prova S12 (10 stagioni) apre al caricamento anche «🎞️ Dieci anni di te»
(giro 447, `data-cpm="dieci-anni-447"`), che resta sotto il colloquio. Il guardiano leggeva la PRIMA `[role=dialog]` del documento, cioè
quella dei dieci anni: niente domanda e un solo tasto («Che viaggio!»).

Elenco delle finestre aperte dopo «Salta» (z-index): dieci-anni-447 (9997, sotto) · colloquio del mister (9998, sopra).

**Correzione (solo strumento).** `tests/visual/ufficio-862.mjs`, braccio B: la finestra giudicata è quella che il giocatore vede, cioè quella
in cima nel suo punto centrale (`elementFromPoint`). Nessun codice di gioco toccato.

**Esito.** `ufficio-862` VERDE: `B verde: dopo «Salta» finestra normale {"domanda":true,"risposte":3}`; rosso `__CPM_NO_G862` separa come prima.

**Nota per Antonio (non toccata, è una scelta).** Con un salvataggio che compie dieci anni, il riepilogo «Dieci anni di te» e il colloquio
col mister si aprono insieme, uno sopra l'altro. Non è un difetto del colloquio, ma si può valutare di far aspettare il colloquio finché
il riepilogo non è chiuso.
