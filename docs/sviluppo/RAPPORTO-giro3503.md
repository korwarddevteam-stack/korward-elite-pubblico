# Giro 3503 · PO-3730 — il ritorno dall'infortunio e l'ultima in casa si aprono subito

Le due scene (giri 2812 e 2813) prendono il posto dello spogliatoio prima dell'ingresso in campo e cominciavano a prepararsi al tocco. Ora si montano di nascosto mentre si leggono pre-partita e formazioni, con la stessa chiave dello spogliatoio (`spogliatoio`): di quelle tre se ne vede sempre una sola. Nessuna scena nuova, nessun cambio di contenuto.

Dal tocco su «Ingresso in campo» alla scena in luce (processore 2 volte piu' lento, scheda grafica simulata; telefono vero non misurato):

| | ritorno | ultima in casa |
|---|---|---|
| prima (`__CPM_NO_G3503`) | 8,1 s | 9,7 s |
| con la preparazione | 0,5-0,9 s | 0,6-0,8 s |

La scena e' pronta 15-18 s dopo l'arrivo alla pre-partita; il fermo piu' lungo delle formazioni mentre si prepara e' stato 0,9-1,2 s (2,0 s con un'altra prova in corso sulla stessa macchina).

Il ramo contiene l'unione di `claude/project-thread-aqxl9a` (giri 3437-3439), perche' le due scene usano il palco e il velo gia' adattati li' (`Palco2570`, `Velo2569`, `Dietro3437`). In src/12 della correzione doppia sulla memoria resta quella del 3463; la gemella `_luceF3439` e' tolta.

Guardiano `pronta-3503` (e `:rosso`), riga src/16.

Verdi dopo l'unione: pronta-3503 (e rosso), ritorno-addio-2812 (e rosso), pronta-3444, pronta-3464, pronta-3466, attesa-3467, gala-1175, mappa-unica, check-src. `pronta-3437`: A, C, D, E, F, G verdi; B (fermo piu' lungo della Home, tetto 1500 ms) rosso due volte per 45-583 ms con la macchina occupata, poi verde a bracci alternati e uguale al ramo di partenza (1058-1324 ms contro 1074-1123): il tetto e' stretto, non e' un peggioramento dell'unione. Mappa intera non girata.
