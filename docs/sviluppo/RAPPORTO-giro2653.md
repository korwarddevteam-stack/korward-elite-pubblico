# Giri 2653-2654 (PO-2880, PO-2881): i primi dieci minuti, una cosa alla volta

Richiesta: dall'icona alla fine della prima partita in Primavera, chi apre il gioco per la prima volta deve sapere
sempre cosa premere, senza lezioni lunghe e senza la stessa spiegazione due volte.

## Come e' stato misurato
Partita da zero con tocchi veri a 384x758 (sonda che preme solo cio' che si vede e si puo' toccare), prima e dopo.

## Punti trovati e correzioni
| Dove | Prima | Dopo |
|---|---|---|
| Titolo | tre passi con spiegazione ciascuno | i tre passi, senza spiegazioni |
| Scheda del provino 1 | 155 parole (lezione «Come si gioca» compresa) | 67 parole |
| Come si gioca | letta prima di vedere il campo | nuvoletta di 41 parole al calcio d'inizio, a orologio fermo, solo nel primo provino |
| Fra un provino e l'altro | riepilogo, scheda della sfida, pre-partita | riepilogo, pre-partita (un tocco) |
| Pre-partita dei provini | tre tasti | due strade (il terzo portava allo stesso posto) |
| Esito della giocata | testo ripetuto, « · conta: X»; il palo diceva «Fallito» | una volta sola; «Legno!» |
| Offerte | gol e media scritti due volte | una volta |
| Arrivo in Home | 4 schede di guida | una scheda; la guida intera resta nell'ingranaggio |
| Apertura di stagione | scelta fra due velocita', riepilogo, «Tutto pronto!» | una finestra sola con obiettivi veri; «Un passo alla volta» resta |
| Prima partita | «Hai poco tempo?», «Due strade», «I tuoi momenti salienti» in fila | nessuna; «Hai poco tempo?» arriva dopo due partite |

Non toccati, perche' scelte del PO: due strade in pre-partita (336), «Vedere sempre l'ingresso» (246), riga dei momenti
salienti (318), apertura in due velocita' (1138: ora un tasto dentro la finestra unica).

## Guardiano
`npm run primi-minuti-2653`: A titolo e calcio d'inizio del primo provino · B provino giocato fino alla fine e un tocco
alla pre-partita del successivo · C offerte, Home, apertura, settimana. Rosso (`--rosso`): `__CPM_NO_G2653` + `__CPM_NO_G2654`.
Aggiornati i guardiani che contavano le schermate tolte: flussi-115, guida-922, guida-929, guida-1365, apertura-425,
apertura-1430, estate-ritiro-2245, avviso-1645.
