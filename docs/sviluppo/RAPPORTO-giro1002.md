# Rapporto giro 1002 — PO-1199 «parata-legibility oscilla su main (57,8-64,8 contro soglia 64)»

Ramo `claude/project-thread-5sh836`, da main `90e5fad`. GAME_VERSION, src/, docs/governo e ROSSI-DICHIARATI non toccati: solo il controllo.

## Causa (misurata)

Il guardiano non sbagliava la luce: **fotografava un solo fotogramma di una scena che cambia inquadratura ogni 7,5 s**. La regia della parata
(`src/16`, `SHOTS`, `SHOT_T` 7,5 s, `BLEND` 1,6 s) gira su un orologio di parete dalla montatura, quindi il punto del giro in cui cadeva lo scatto
dipendeva da quanto aveva impiegato il caricamento (clic di gala, attese): ogni corsa misurava una inquadratura diversa, ognuna con la sua luce.

Sonda locale (40 fotogrammi di fila, camera letta da `__CPM_PARATA.cam`; stessi numeri in due caricamenti diversi):

| inquadratura (posizione camera) | luminosità | quasi nero |
|---|---|---|
| (12,5 · 8,8 · 25) | ~67,5 | ~13% |
| (-17,5 · 3,3 · 33) | 66-75 | 5-10% |
| (-5,5 · 7,4 · 19) | ~63,0 | ~15,5% |
| (1,8 · 8,7 · 10) | 72-81 | 10-22% |
| passaggio fra due inquadrature | 57,9-58,5 | 9-14% |

Quindi 57,8 = scatto in un passaggio; 63,4-64,1 = inquadratura 3 (sotto 64); 64,8 = inizio di un'altra. Non c'è un difetto di luce nel gioco: la scena
vera è ~68 di media su tutto il giro, sopra la soglia.

## Cosa cambia (solo `tests/visual/parata-legibility-test.mjs`, parte (2))

Si campiona **un giro intero** (almeno 31 s e almeno 3 fotogrammi buoni per inquadratura, tetto 75 s); ogni fotogramma è attribuito alla sua inquadratura dalla
camera vera; i fotogrammi di passaggio (camera a più di 3 u da ogni inquadratura) si scartano; si giudica la **media delle mediane** delle quattro
inquadrature, quindi non dipende da dove si parte né da quanti fotogrammi cadono in ciascuna. **Soglie identiche** (luminosità 64, quasi nero 25%).
Se un'inquadratura ha meno di 3 fotogrammi buoni, o la camera non è esposta, la misura è «non giudicata» = rossa.

Cosa NON cambia: soglie, parte (1) (scritta e contrasto), il gioco, la mappa.

## Misure del controllo nuovo

Locale (1 corsa) e GitHub Actions (ubuntu-latest, 5 corse completate; la sesta era ancora in coda alla chiusura del rapporto):

| | luminosità media | quasi nero | mediane per inquadratura (#0/#1/#2/#3) |
|---|---|---|---|
| **verde**, 6 misure | 68,2 · 68,2 · 68,4 · 68,4 · 68,5 · 68,5 | 12,9-13,8% | 67,6-67,9 / 66,6-67,6 / 63,0-63,2 / 74,5-76,1 |
| **rosso** (`CPM_NO_G961=1`, scena scurita a metà) | 34,1-34,6 | 46,3-47,0% | tutte sotto 40 |

Spread del verde su 6 misure: 0,3 punti di luminosità (prima: 7 punti, 57,8-64,8). Il rosso boccia sempre, con entrambi i motivi (buio e quasi nero). Il numero di
fotogrammi per corsa varia (37-74) senza spostare il risultato.

Lo stesso build, con la misura vecchia: 57,8 · 63,4 · 64,1 · 64,8 (giro 996).

## Per strada

- Il workflow di ripetizione `.github/workflows/stabile-1002.yml` (a mano o al push dei due file; 6 corse in parallelo, verde + rosso) resta nel repo come strumento.
  La prima stesura segnava «failure» sul braccio rosso per un mio errore di shell (la pipe con `grep` nascondeva l'uscita di node); corretto con `shell: bash` e file di uscita.
- Nessun difetto di gioco trovato, nessuna voce nuova.

## Resta aperto

- parata-legibility resta fuori dalla MAPPA (decisione dei giri 747/961): ora che è stabile si può dare una riga, ma è una scelta del treno, non l'ho presa io.
- Durata del controllo: ~35-45 s di campionamento invece di un fotogramma.
- Non girati: gate 14/14, partita-vera, catena (il gioco non è toccato).
