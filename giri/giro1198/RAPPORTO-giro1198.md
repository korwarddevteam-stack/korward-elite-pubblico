# Giro 1198 · PO-1424 — ufficio-1311: il volto di prova si cerca per ritratto, non per cognome

Via del coordinatore (21/12 23:11) dopo il rapporto del giro 1195.

## Causa (dal giro 1195)
Il guardiano del giro 1081 misurava «Mister Conti» perché allora aveva il volto della foto di Antonio (volto 587, ritratto 136,84,54), il più scuro e quello del PO-1311. Il giro 1099 ha tolto il 587 dallo staff (riflesso di studio sul contorno). Da allora «Conti» ha un altro volto (ritratto 108,73,48) e il guardiano misurava una faccia diversa: 8,5 contro la soglia 7,5.

## Cosa cambia (solo il guardiano, nessun codice di gioco)
- `ufficio-1311.mjs` misura Conti con `__CPM_NO_G1099`: lo staff pesca come prima del 1099 e Conti torna al volto 587.
- Poi controlla il **ritratto**. Se non è 136,84,54 (8 di tolleranza per canale), la misura è «non giudicata» e il guardiano è rosso, mai verde.
- Greco e Rossi restano come prima. Soglie invariate (Conti ≤ 7,5, media ≤ 7,5, rosso ≥ 10).

## Corsa (`CPM_PROVA_ROSSO=1`)

| Braccio | Volto | Resa | Ritratto | Scarto |
|---|---|---|---|---|
| verde | Conti (587) | 122,76,52 | 136,84,55 | 5,6 |
| verde | Greco | 129,89,63 | 127,94,71 | 4,5 |
| verde | Rossi | 127,79,60 | 112,75,55 | 5,9 |
| rosso `__CPM_NO_G1311` | Conti (587) | 104,57,33 | 138,85,56 | 12,4 |

Verde: media 5,3. Il rosso separa. → **ufficio-1311: VERDE**.

## Cosa resta aperto
Il volto che oggi ha «Mister Conti» (lo stesso di «Coralli») resta a 8,2-8,5. A schermo non è ustionato (foto del giro 1195). La regola dell'ufficio, che guarda solo il colore del ritratto, non lo chiude senza peggiorare Rossi e Lupinacci (giro 1195). Il rimedio vero sarebbe una correzione per volto calcolata alla cottura, che chiuderebbe anche Tarantola 9,8 e Bianchi 7,7: è un giro Opus a parte, da decidere.
