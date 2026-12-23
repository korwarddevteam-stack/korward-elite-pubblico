# Giro 1527 · PO-1754 — «Il blocco all'avvio di ogni partita è invariato»: era la sonda

Voce (coordinatore 23/12 13:21): «Trovare errori giocando carriere intere» riferisce che sulla 7.999.645 (che contiene i giri
1464 e 1467) il blocco di 5-11 s all'avvio di ogni partita è invariato (corsa Actions 51308404731, modelli veri), mentre nei
giri 1464/1467 era sceso da 7-8,5 s a circa 1 s. Capire chi ha ragione.

## Causa

`candidato-1245.mjs` apre la pagina con `?cpmtest=1` e non accende `__CPM_COMEVERO703`. Sotto il banco la preparazione della
partita del gioco vero è spenta: attesa dei corpi 703, scena nascosta 714, prova e corpi a pezzi 720/1464/1467 (`_g720`,
`_on703`, `_on714` in src/12 e src/15). La sonda misurava quindi un percorso che il giocatore non fa: tutto il lavoro cadeva nei
primi fotogrammi a schermo, al minuto 0'. Nei log della corsa 51308404731 i blocchi sono infatti al minuto 0' in `playing`, due
per partita (5,2-5,8 s e 3,2-5,2 s), più 7,2 s e 11,4 s di massimo.

## Misura, stessa carriera, Chrome 161 (quello del runner)

Sonda `b1467` (salvataggio c177, due partite di fila), blocchi sopra 1 s:

| percorso | partita 1 | partita 2 |
|---|---|---|
| banco (come la sonda del candidato) | 8,1 s + 8,3 s | 11,8 s |
| gioco vero (`__CPM_COMEVERO703`) | 4,6 s | 2,7 s |

`candidato-1245` corretto, qui sul Chrome 161, creazione guidata + 3 partite: **blocco massimo 2,5 s** (era 7,2 s già nei
provini e 11,4 s nelle partite). Per partita: 1,6 s in `playing` e 1,6 s al primo highlight; nessuno in `playing`; 1,6 s in
`playing` e 1,8 s al primo highlight. Esito VERDE, 7.999.650. Heap uguale a prima (863/1039/1236 MB): le scene 3D sono le stesse.

⚠️ Nel percorso vero la riga «dall'avvio al campo» della sonda scende a 1 s perché la fase diventa `playing` sotto il velo
dell'attesa: quel numero non conta più l'attesa vista dal giocatore. I blocchi invece sì (il contatore è della pagina).

Residuo 1,5-4,6 s: la prima lettura di pixel che aspetta la scheda grafica simulata, già dichiarata nel giro 1467. Sul telefono
la misura è la riga «letture di pixel» del 📊.

## Correzione (solo sonda)

`candidato-1245.mjs`: `__CPM_COMEVERO703` acceso (CPM_BANCO=1 torna al percorso di prima), riga `RIS PERCORSO`, riga
`BLOCCHI partita N` con ogni blocco sopra 1,5 s e la sua fase, tetto dell'elenco dei blocchi da 60 a 300. Nessun codice di gioco.
Corsa di verifica su Actions: 51345492710 (4 partite, modelli veri, ramo claude/project-thread-7gfdz0).
