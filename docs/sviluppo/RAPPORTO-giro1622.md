# Giro 1622 · PO-1849 — sei controlli rossi rimessi in pari col gioco

Nessun cambiamento per il giocatore. Corsa 51365153199: di sette rossi, due erano difetti veri (giri 1620 e 1621); gli altri erano controlli rimasti indietro.

| Controllo | Perché era rosso | Riparazione |
|---|---|---|
| `salto-323` | cercava `simulateAndAdvance=()=>`, ora la funzione ha un argomento | il controllo statico accetta l'argomento |
| `badge-255` | il badge sparisce del tutto (giro 1369), la sonda aspettava la posizione | assente dopo 10 s = sparito |
| `esiti-96` D14/D15 | cliccava «Vedi le formazioni», testo tolto | avanza con Invio |
| `portiere-295` | dal giro 1282 metà delle scene non ha costruzione dell'azione: 6 giudicate su 8 richieste | sei pagine in più per il solo braccio 1; soglia 8 invariata |
| `contatto-103` | il rosso guardava la distanza minima di tutta la scena, che dopo la respinta scende da sola | si giudica la distanza nel fotogramma della respinta, difetto oltre 4 u nei due bracci (prima 6) |

`tiri-367` punto 4 è nel giro 1621.

**Misure.** `portiere-295`: verde 0 difetti su 14 (8 pagine «costruzione» di prova) · 8 · 8 · 8; rosso 12 su 12 · 8 · 8 · 8 (i due colori in corse separate,
`CPM_MISURA=1`). `contatto-103`: verde respinte a 2,2-3,1 u, rosso 5,2 e 5,4 u. `salto-323` 23 su 23, `badge-255` verde, `esiti-96` solo punti D14 e D15.
**Gioco.** In `src/12` solo il testimone di collaudo `__CPM_CT103` (attivo con `?cpmtest=1`).
