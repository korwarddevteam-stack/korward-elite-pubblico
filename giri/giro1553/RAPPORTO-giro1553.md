# Giro 1553 — sessione lunga: partite di fila con poca memoria

Richiesta (coordinatore 23/12): «15 partite di fila con poca memoria, tempi e memoria alla prima e all'ultima».
Esito: **nessun difetto, nessuna correzione, nessun guardiano.**

## Come ho misurato
Banco (Chrome 158, CPU rallentata x2, pagina sola senza ricariche), carriera vera: per ogni partita
`__CPM_CAREER.playMatch` + pilota automatico, partita intera fino al fischio e al dopo partita, poi la
partita successiva sulla stessa pagina. Memoria del JS letta prima, all'inizio del gioco e alla fine,
anche dopo una raccolta forzata (GC). Dopo ogni partita la sonda toglie i propri agganci `__CPM_*` di collaudo
(che sotto cpmtest tengono viva la partita precedente e falsavano il conto).

## Numeri (10 partite di campionato di fila)

| Partita | Attesa Gioca→campo | Durata | Memoria dopo GC a fine partita | Memoria processo dopo GC |
|---|---|---|---|---|
| 1ª | 13,2 s | 199 s | 299 MB | 2,0 GB |
| 5ª | 15,8 s | 188 s | 305 MB | 1,7 GB |
| 10ª | 15,2 s | 198 s | 301 MB | 1,8 GB |

- Memoria a fine partita dopo GC: 287-324 MB su tutte e dieci, senza crescita: nessuna perdita.
- Attesa all'avvio: 12,9-15,8 s, senza peggiorare partita dopo partita.
- Fotogrammi in partita: mediana 23-30 ms, uguale dalla 1ª alla 10ª.
- In due partite (2ª e 8ª) all'inizio ci sono due scene 3D vive (picco 676-730 MB prima del GC): la seconda
  è la scena nascosta di preparazione (giri 714/1251) e a fine partita ne resta una sola. La bisezione
  (togliere tutti gli agganci) lascia le due scene: non le tiene la sonda, è il gioco, ed è voluto.
- La 7ª partita: l'eroe parte in panchina ed entra al 55'; la sonda l'ha vista ferma perché il pilota
  aspettava la scena d'ingresso (4,6 s), poi la partita è finita regolarmente.
- L'11ª era della Nazionale: il pilota della sonda non la avvia (scelta del pre-partita della Nazionale),
  quindi la corsa si ferma lì. Limite dello strumento, non del gioco; non ho misurato le partite 11-15.

Non confermato sul telefono. Con «poca memoria» del telefono non ho una misura: sul banco il tetto del JS
non è mai stato toccato (picco 730 MB prima del GC).

Voce nuova possibile: sonda di sessione lunga che sappia avviare anche le partite della Nazionale.
