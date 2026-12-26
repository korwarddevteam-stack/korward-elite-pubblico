# Giro 2930 · PO-3157 — Il tiro da posizione defilata va davvero verso la porta

**Richiesta (Antonio, 25/12):** «rivedere un po' le distanze e rendere più naturali le conclusioni».

**Sintomo.** Colpo di testa dal secondo palo (gi86): il pallone tagliava davanti alla porta e il portiere lo parava tuffandosi oltre il palo. Sui gol da
posizione defilata il pallone arrivava davanti alla porta su una strada e poi piegava di colpo verso la rete.

**Causa, misurata.** Il bersaglio dell'arco sta 2-4 u prima della linea di porta ed era stretto fra i pali lì, non sulla linea. Su 269 tiri a segno o parati
(tutte le scene con premio gol), in 103 la retta del tiro tagliava la linea fuori dai pali, di solito 1-5 m, fino a oltre 7. In più il canale «in rete» portava il pallone
al bersaglio e non lungo la sua strada: svolta mediana 26-28 gradi.

**Correzione (src/12, rosso `__CPM_NO_G2930`).**
1. `_mira2930`: fra i pali ci deve stare il punto in cui la retta taglia la linea. Vale per gol e parate; i tiri già diretti in porta non cambiano.
2. `_calcio2930`: sul gol la mira si rifà al calcio, dalla posizione vera del pallone, e se il pallone passerebbe addosso al portiere (meno di 1,5 u) va sull'altro lato.
   Il tuffo già partito si rimira con le regole del gol.
3. `_inRete1701`: finito l'arco, il pallone prosegue dritto con la sua velocità anche dentro la rete.

Esiti e probabilità non cambiano: si sposta solo dove passa il pallone, senza sorteggi nuovi.

**Misura (29 gol, stesse scene).** Svolta mediana da 26 a 1 grado; svolte oltre 25 gradi da 16 a 2; gol col pallone a meno di 0,8 u dal portiere da 8 a 5; nessun gol perso.

**Testo.** Tiro alto: «Il pallone passa sopra la traversa.» al posto di «non di molto», che contraddiceva «Finisce in curva».

**Guardiano:** `npm run tiro-specchio-2930` (17 gol e 8 parate, verde e rosso, circa 80 s).

**Aperto:** gi2 azione 1 parata, tiro da 5 m quasi sul fondo: la retta resta larga.

**Nota di versione:** Tiri da posizione defilata: il pallone va dritto verso la porta ed entra senza cambiare strada.
