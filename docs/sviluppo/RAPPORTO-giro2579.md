# Giro 2579 / PO-2806: il valore dello staff si vede nel tempo

**Richiesta** (Antonio, 25/12 12:01, scene che mostrano la conseguenza delle scelte): non solo il giorno dell'ingaggio, anche dopo mesi.

## Cosa vede il giocatore
- Con preparatore o personal trainer in squadra, dopo almeno 16 settimane e una volta a stagione, si rifà il test nella scena di sempre: tabellone «Secondo test» con valore di prima, di oggi e differenza.
- Titolo e riga seguono i numeri: guadagnato, fermo o perso. Il mental coach non fa test, perché non sposta questi valori.
- Niente test da infortunato, né nelle settimane 1-4 (sono della scena dell'investimento).

## Come funziona
- `player.prove2579`, facoltativo: valori del giorno dell'ingaggio. Un salvataggio vecchio li prende alla prima settimana utile. Nessun cambio di SAVE_VERSION. Nessun effetto di gioco.
- `registro2579`, `pronta2579`, `dati2579`, `parole2579` in src/16; aggancio in src/18. Regia comune: chiavi `prova-prep` e `prova-trainer`. Rosso `__CPM_NO_G2579`.

## Difetti corretti nelle scene del 2576 (segnalati dagli altri thread)
| Difetto | Prima | Ora |
|---|---|---|
| Pugno davanti al viso in corsa | nocche 16 cm sotto l'osso della testa, gomito 53° | 26 cm sotto, gomito 76-99° |
| Esultanza ferma con le braccia verticali | gomiti 170° dal secondo 2 al 6 | V con gomiti 122-150°, due scosse, giù entro 2,3 s, poi pugno piccolo |
| Seconda esultanza: il corpo cade di lato | fino a 3,25 s di clip | la clip si ferma a 2,35 s |
| Polso del preparatore che regge la cartellina | 45° | 36° |
| Piede d'appoggio negli scatti, primo tratto | 1,9-3,1 m/s (misura del thread gambe) | mediana 0,43 m/s |
| Testo al 200%: occhiello sotto «Salta» | fino a 82 px | 0 px a 360 e 412 |

## Memoria
`memoria-2576`: 21 aperture di fila sulla stessa pagina, 21 contesti grafici chiusi, nessuna tela rimasta; 19,5 · 19,6 · 19,6 MB e 392 oggetti di scena dopo ogni giro. Braccio rosso: 0 chiusi su 14.

## Controlli
Verdi sul codice finale: prova-2579 e staff-2576 (verde e rosso). Verdi subito prima dell'ultima riga (niente test nelle settimane 1-4): memoria-2576, scelte-2569, regia-2593, funzioni-2467, career-critical, design-system, mappa-unica. Verdi prima dei ritocchi a titolo e tasto: test:logic, save-compat, tripath-chokepoint.
**Non fatti:** gate completo, partita-vera, telefono vero.

## Seconda passata sulle esultanze (dopo la rimisura del thread braccia)
- V: corpo in piedi (non più accovacciato), nocche 29 cm sopra l'osso della testa, gomiti 130-155°; le mani salgono e scendono davanti al corpo, mai aperte di lato. Le ginocchia cedono poco nelle due scosse.
- Pugni: dopo due colpi torna dritto entro 2,65 s, braccia giù, respira. Lo sguardo è verso di noi.
- Il guardiano staff-2576 misura tutti e due (mani sopra la testa, braccia giù alla fine).
