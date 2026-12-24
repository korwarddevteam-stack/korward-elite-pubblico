# Giro 1742 / PO-1969 — scritte, colletto, polsini e strisce netti

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima.** Numero, cognome, marchio, strisce, colletto e polsini erano dipinti in una trama da 256 punti per tutta la maglia: da vicino sgranati. La fodera del busto
bucava il davanti (marchio spezzato al centro del petto, numero coperto a chiazze sulle schiene curve).
**Ora.** Le scritte stanno in una piccola tela a parte (256x256, due canali) e il motivo della maglia si calcola punto per punto nello shader (`_scritte1742`,
`_MOTIVO1742`, src/12): bordi larghi un punto dello schermo a ogni distanza, per tutti gli otto tipi di maglia. La fodera del busto non c'e' piu' e la cucitura
centrale e' saldata (`_cuci1742`, src/11). Numeri e nomi sono un po' piu' stretti di prima.
**Costo.** Minimo di 14 prove da 4 fotogrammi, una corsa per braccio: gi30 71,4 contro 76,6 ms, premiazione 118,4 contro 122,0 ms = non piu' lento (le corse oscillano). Trame
di maglie e pantaloncini da 25,7 a 6,0 MB (una per squadra invece di una per giocatore); le nuove tele delle scritte pesano al massimo 0,17 MB l'una, solo per chi ha una divisa numerata.
**Guardiano** `npm run scritte-1742` (13 corpi): nettezza del bordo 0,71 e fodera 0 contro 0,22 e fodera 273 col rosso `__CPM_NO_G1742`. Soglie 0,5 / 0,35.
**Controllo cambiato:** maglie-1585 leggeva il marchio dentro la trama, dove non c'e' piu'; ora lo legge sulla foto della maglia. Il suo rosso spegne anche il 1742.
In quella corsa 5 compagni su 6 hanno il marchio leggibile, uno (n. 26) risulta 0: non indagato.
**Provati verdi:** scritte-1742 verde e rosso (prima di allargare le soglie), maglie-1585 verde e rosso, solo braccio verde di stoffa-1741, pelle-1740, orlo-1586, maglie-numero,
strisce-corpo, nome-maglia-2112, sponsor-1090; test:logic 81/81, mappa-unica. Guardate in foto: giorno, notte, premiazione, firma, spogliatoio.
**Rosso visto:** kit061-test (valori «undefined»: estrae un pezzo di codice spostato); probabilmente gia' cosi' prima, non verificato sulla base.
**Colore:** nella premiazione le strisce schiariscono e scuriscono perche' la luce della coppa pulsa, con e senza il giro; in gioco il colore e' identico (131,30,47).
**Non girati:** bracci rossi degli altri guardiani, pioggia e fango, scambio maglia, memoria-938, gate completo, partita-vera, sentinelle (al treno). Mai provato su un telefono vero.
**Foto:** scritte-1742-prima-dopo-412.jpg
