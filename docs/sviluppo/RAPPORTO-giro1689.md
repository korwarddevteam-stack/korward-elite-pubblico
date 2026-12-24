# Giro 1689 (PO-1916): il portiere va al suo posto coi passi, non a gambe ferme

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche; 24/12: «Spingi». Seconda passata, sulla 7.999.685.

## Misura
Nella presa comoda (clip catch-2) il portiere copriva 3,3-5,6 u in 0,6 s, fino a 10,7 u/s, con la clip ferma al primo fotogramma: pattinava.
Anche negli altri spostamenti di lato i piedi scivolavano: il portiere aveva solo la corsa in avanti (il 7.518 lo escludeva dai passi per direzione).

## Correzione (src/12, rosso `__CPM_NO_G1689`)
- Lo spostamento prende il tempo di volo del pallone (arriva 0,25 s prima), a velocita' quasi costante.
- Finche' si sposta le gambe sono quelle dei passi (di lato, all'indietro, avanti), poi entra la presa.
- I passi per direzione valgono per il portiere anche fuori dai gesti; la cadenza segue la velocita' vera.
Punto d'arrivo, esiti e probabilita' non cambiano.

## Risultato
Velocita' del piede piu' fermo rispetto al bacino (0 = piantato, 1 = scivola tutto): presa 0,77 -> 0,56; spostamenti 0,90 -> 0,66 (12 scene prima, 6 dopo).

## Guardiano
`npm run passi-portiere-1689` (~5 min): quota dello spostamento a gambe ferme, verde <= 0,3, rosso >= 0,4. Misurato verde / rosso: gi0 0 / 0,64 e 0,04 / 0,73 ·
gi97 0,23 / 0,47 e 0,22 / 0,44. gi7 non si giudica quando il portiere e' gia' sul posto.

## Non verificato
Telefono vero.
