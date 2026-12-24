# Giro 1940 — anticipare la preparazione della partita dalla Home (7.999.678)

**Voce:** coordinatore 24/12 10:34: con 30 s di anticipo il velo scende a 0,4 s → anticipare dalla Home i pezzi leggeri
(modelli, teste) a piccoli passi, solo se la Home resta fluida e la memoria non sale. Solo rapporto: nessun codice cambiato.

## Misura (banco v2, percorso vero, CPU x2, 3 s di formazioni)
- Profilo del filo principale dall'apertura del pre-partita: occupato al 100% per ~11 s. Ripartizione (1 s per riga):
  montaggio React + `buildStadium` + cartelloni 0-2 s · corpi in campo (`_buildAvatars907`, `_buchi1745`, `_rI720`) 2-4 s ·
  corpi della formazione 4-7 s · panchina 7-9 s · compilazione 9-11 s · teste (`_msg534`/`_cuoci470g`) ~2 s sparse su tutto il tratto.
  Poi la prova del primo fotogramma, che è attesa della scheda grafica simulata (giro 1639).
- Modelli: all'apertura del pre-partita sul banco ne mancavano 17 su 28 (corpi leggeri, clip, 10 animazioni). Ma è il banco:
  la sonda accende i corpi DOPO l'apertura della carriera, quindi `prepara233('partita')` (src/18, entrando in carriera) trova i
  corpi spenti e non parte. Sul telefono parte. Rifatta la misura com'è sul telefono (`prepara233('partita')` in Home, 26 file
  pronti in 1,2-1,3 s): **velo tolto 10,2 e 7,5 s, contro 10,9 / 10,2 / 8,0 / 9,5 s senza**. Dentro il rumore del banco: i modelli
  non sono la leva.
- Teste: sul banco la cottura costa ~2 s di filo nel pre-partita, ma sotto `?cpmtest=1` la cache su disco delle teste (giro 502)
  è spenta; sul telefono i volti già cotti si rileggono dal disco. E le teste non bloccano il velo (giro 1237).

## Conclusione
Quello che si può anticipare senza costruire la scena (scaricare e leggere i modelli, decodificare i ritratti, la cache delle teste)
sul telefono parte già prima della partita (giri 233, 237, 502). Tutto il resto dei ~11 s di filo vive dentro la scena 3D della
partita: anticiparlo in Home vuol dire tenerci la scena nascosta, cioè la memoria della partita (~+160 MB sopra la Home: 286 MB
dopo pulizia a partita aperta) già in Home. È la condizione che il coordinatore ha escluso, quindi lascio com'è.
Non confermato sul telefono.

## Per le sonde
Una sonda sull'avvio della partita che accende i corpi dopo l'apertura della carriera misura i modelli scaricati nel pre-partita:
chiamare `prepara233('partita')` (o accendere `__CPM_GLB` con `addInitScript`) per misurare come sul telefono.
Sonda: `/tmp/sonde/tl1940.mjs` (HOME_ATTESA=1 chiama prepara233 in Home, PROF=<file> profilo CPU dei primi 12 s; non committata).
