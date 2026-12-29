# Giri 3614-3615 (PO-3841, PO-3842): le punizioni hanno la rincorsa dei rigori

Seguito del giro 3593. Richiesta di Antonio, 29/12: «La rincorsa dei rigoristi e l'impatto con il pallone non sono realistici».
Il giro 3593 ha corretto i rigori; le punizioni avevano ancora la rincorsa vecchia, su due rami diversi.

## Misure (ossa disegnate, passo fisso di scena 20 ms, prova `rincorsa-3593`)

| caso | | velocità massima | durata | angolo | piede d'appoggio | piede dal pallone alla partenza |
|---|---|---|---|---|---|---|
| punizione del compagno (sola visione) | prima | 5,46 m/s | 0,88 s | -16° (dal lato sbagliato) | scivola 0,22 u | 0,40 u |
| | dopo | 3,64 m/s | 1,64 s | 21° | fermo | 0,12 u |
| punizione dell'eroe (giocata) | prima | 5,26 m/s | 1,58 s | 5° | scivola 0,03 u | 0,10 u |
| | dopo | 3,55 m/s | 1,78 s | 21° | fermo | 0,24 u |
| palla in area da punizione (eroe) | dopo | 3,54 m/s | 1,76 s | 21° | fermo | 0,24 u |

Misure vere di riferimento: le stesse del `RAPPORTO-giro3593.md`.

## Che cosa cambia

- **3614** (rosso `__CPM_NO_G3614`): la punizione del compagno usa `_nuovo3593`/`_dove3593`. La linea del tempo comincia 0,90 s prima (`_EX3614`), esito e chiusura
  della scena si spostano di altrettanto. La camera sta fra il battitore e il pallone: prima il battitore stava sul bordo del quadro (8 campioni su 15 fuori).
- **3615** (rosso `__CPM_NO_G3615`): la punizione dell'eroe, tiro o palla in area. Se il pallone si mette a posto dopo l'apertura della scena la rincorsa si rifa' sul punto nuovo
  (due punizioni di fila: l'eroe restava a 16-34 u dal pallone). Il corpo finisce la clip anche se il gesto dura meno (si fermava di colpo 0,27 s dopo il tocco).
- Probabilita', esiti e punto d'arrivo del pallone non cambiano.

## Prove

- `rincorsa-3593`: nove casi invece di cinque (punizione del compagno, dell'eroe gia' battuta, giocata in porta e in area), al massimo tre pagine insieme.
- `punizione-ferma-3211`: finestra 3,9 s (la rincorsa dura di piu'); il primo fotogramma del volo non conta come scivolamento.
- `punizione-932`: aspetta la chiusura della visione precedente, come `punizione-926` dal giro 1445; accetta la clip del calcio da fermo.
- `barriera-area-1769`: la rincorsa si conta dal suo inizio nuovo (0,95 s prima); **soglia cambiata**: strada minima da 3 a 2,8 u, perche' la rincorsa nuova misura 2,9-3,0 u
  (era lunga 3,4 u ma percorsa in 0,88 s). Il rosso si distingue dal peso della corsa (0,00 contro 1,00), che non cambia. Finestra dell'arbitro piu' lunga di un secondo.
- `calcio-serie-1767`: sulla macchina lenta di GitHub la prima scena trovava i corpi non pronti (0 campioni): si rifa' una volta sola, poi resta «non giudicato» = rosso.
