# Giro 2166 · PO-2393 — Dove va l'attesa dell'ingresso in campo (gioco vero, modelli accesi)

Solo rapporto: nessun codice cambiato.

## Banco
main 7.999.694 (0aa41b37), modelli 3D accesi (giro 2165), CPU x2, percorso vero coi tocchi dalla Home alla Home.
Sonde in /mnt/project-files/misure/giro2166/: `att2166.mjs` (tocco per tocco; NOSALTA=1 non salta nulla dopo il fischio)
e `p2166.mjs` (LEGGI=ms di lettura su pre-partita e formazioni, PROF=1 profilo dell'ingresso, TL=1 programmi, velo e
compiti lunghi), `fin2.py <profilo> <da s> <a s>` (chi lavora in una finestra di tempo).

## Partita intera, nulla saltato
Tutti i tocchi stanno fra 0,1 e 0,6 s: Continua, Vivi la Settimana, l'impulso della settimana, Gioca, Gioca la partita,
il secondo tempo, e dopo il fischio la scelta, il giornale e la classifica. L'unica attesa lunga è il velo dopo «Ingresso in
campo»: 36,6 s se tocchi subito, 27,8 s dopo 4 + 4 s di lettura.

## Cosa c'è sotto il velo (4 + 4 s di lettura, profilo campionato a 0,5 ms)
- 0-22 s: `readPixels` del fotogramma di prova vale 8,8 s di 15 s di JS. Poi vengono la cottura delle teste (`_cuoci470g`,
  1,4 s), la compilazione (1,1 s), la panchina (`_benchGen720`, 0,8 s), il livello di dettaglio dei mixer (0,7 s) e la
  postura (0,5 s). Tutto è già a pezzi (giri 1252, 1464, 1467, 1550).
- Il compito più lungo, 5,3 s a 22 s dal tocco, è per il 62% lavoro nativo della grafica simulata (`(program)`) e per il
  resto il primo disegno vero.

Se tocchi subito (0 + 0 s) la scena nascosta non ha ancora cominciato (si prepara dal pre-partita dopo 700 ms) e il lavoro
sotto il velo è quello di preparazione: corpi della formazione 4,1 s, maglie 2,3 s, gesti 2,2 s, panchina 1,6 s,
calzettoni 1,2 s. I due compiti più lunghi sono il montaggio dello stadio (2,4 s, `buildStadium` + folla + cartelloni) e i
gesti dei 907 (`_buildAvatars907` → `_mkGestures`, 1,5 s): fermano l'animazione del velo per poco più di un secondo, non
allungano l'attesa.

## Conclusione
Sul banco l'attesa che resta è grafica simulata (lettura del fotogramma di prova e lavoro nativo), quindi non è
giudicabile qui: non confermato sul telefono. Le parti che girano sul processore sono già a pezzi e partono dal
pre-partita. Non c'è niente da accorciare a immagine identica senza toccare il disegno.
Voce possibile, non fatta: i gesti dei 907 in un generatore come il 1550, che toglierebbe il fermo di 1,5 s del velo nel
caso «tocco subito». Non accorcia l'attesa.
