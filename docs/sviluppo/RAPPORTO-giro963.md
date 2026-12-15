# Giro 963 — PO-1179 + PO-1180 pezzo 1: bracci rossi rimessi, tiri-367 sul banco fedele

Solo controlli (tests/visual). GAME_VERSION, src/ e docs/governo non toccati.

## PO-1179 — braccio rosso di `deploy-326`
Il braccio `CPM_NO_G326=1` leggeva `git show c0dd9cf:…`: nel repo nuovo (storia dalla 7.999.287) quel commit non esiste e il braccio moriva con un errore di git.
Ora `prima326` ricostruisce in memoria i quattro file «come prima del giro 326» dai file di oggi (deploy con push e senza paths-ignore/nuovi tentativi,
treno senza max-parallel e con concorrenza per ramo, tetti 20/20, validate-situations su push/pull_request). Ogni trasformazione ha un controllo: se un file
cambia e un pezzo non si trova più, il braccio si ferma dichiarandolo (exit 3), mai un rosso finto. Il verde legge i file veri.
- verde: 0 controlli falliti · rosso: 13 controlli falliti (filtro percorsi, tentativi, max-parallel, concorrenza, tetti, coda simulata, validate-situations).

## PO-1180 pezzo 1 — `tiri-367` al banco fedele (giro 960)
`misura-367.tiro` accetta `fedele` (apre con `banco960`); `tiri-367` lo usa di default. `CPM_NO_G963=1` torna al banco di prima (solo misura).
Taratura sul nuovo braccio (soglie NON cambiate, corpi GLB accesi, CPM_PAR=2):
| braccio | esito |
|---|---|
| verde | 19/19 giudicati · scarto dal palo: mediana 0,87 m, massimo 4,00 m · scivolata dopo l'uscita ≤ 0,01 m · tutte le soglie (1)-(4) rispettate |
| rosso | 19/19 giudicati · 3+ provocati oltre 4,35 m (7,34-7,39 m: gi62, gi17, gi1) · 7 su 8 lontani dal bersaglio (0,39-4,08 m) · rigori senza 393 a 0,04-0,11 m dal palo |
Il banco fedele riproduce quindi gli stessi due comportamenti (verde sano, rosso riprodotto) senza ritarare nulla.

## Non girato
Catena completa, gate, partita-vera (nessun file di gioco toccato); una sola corsa per braccio, nessuna ripetizione di stabilità: la variabilità fra prove resta da
guardare al treno. Restano da portare al banco fedele `portiere-688`, `deviazione-628` e gli altri guardiani di posizione (PO-1180 pezzi successivi).
