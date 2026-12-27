# Giro 3190 (PO-3417): la parte bassa della partita 2D non salta più

**Richiesta (27/12, 10:11 di Roma):** «Occhio ai balzelli grafici in basso durante la partita 2D, la schermata si muove troppo».

## Causa misurata
Sonda `misura-3190.mjs` (posizione dei riquadri a ogni fotogramma):
- 384x758, testo normale: il riquadro della telecronaca passava da 30 a 89 px di altezza a ogni frase (16 cambi in 18 minuti di gioco, fino a 74 px) e stava sopra il campo in 1539 fotogrammi su 1546.
- 360x640, testo grande: si stringeva anche il campo (2 volte, 32 px).
- All'apertura di ogni momento la striscia in fondo (gol, energia, voto) spariva col campo ancora in vista: il campo cresceva di 40 px per circa 2,5 secondi.
- Partita intera: all'intervallo il pannello usciva di scena e l'erba saliva di 132 px, poi riscendeva alla ripresa.

## Correzione (solo `src/15-live-match.jsx`, rosso `__CPM_NO_G3190`)
- Telefono in verticale: fascia ad altezza fissa sotto il campo, intestazione sempre presente, testo che comincia sempre nello stesso punto; se una frase non ci sta si riduce il carattere, non cresce il riquadro.
- «Salienti» e «Salta» dentro la fascia (in panchina e da sostituito «Salienti» sta sopra).
- La percentuale di energia ha una larghezza fissa.
- La striscia in fondo resta finché resta il campo.
- All'intervallo il campo tiene il margine che aveva.
- Prezzo: il campo è un po' più basso e il volto del telecronista non compare più nella telecronaca 2D.

## Controllo
`npm run fermo-3190` (verde + rosso), nella riga di `src/15-` della MAPPA: due formati, fin dopo l'intervallo, zero spostamenti di campo, erba, fascia e inizio del testo. `cronaca-testo-533` e `telecronaca-1545` adeguate alla fascia: nessuna soglia abbassata.
Nel rosso di `telecronaca-1545` servono i due interruttori insieme (`G1545` e `G3190`).

## Noto
`panca-64` è rossa nel braccio verde («schede d'interazione in panchina 1») anche con questo giro spento: non dipende da qui.

## Prova riparata
`freccia-107` cercava il tasto Pausa dal simbolo, che ora è un disegno: non fermava più il gioco e a volte al 46' si apriva un'azione (un formato diverso ogni volta). Ora gioca l'azione e misura quando il campo torna; nessuna soglia cambiata.

## Giro 3191 (PO-3418), dopo la ripetizione su GitHub
- `cronaca-testo-533` a 360 px col testo al 130% trovava una riga tagliata: un cambio di misura arrivato mentre la riga si adattava andava perso. Ora si riprende dopo.
- `match-speed` era invecchiata (base 1700 ms, primo provino sempre almeno a 2x): tarata su 1700/1133/850, banda del 10% invariata; misurato 1611/1161/881.
- `salienti-2987`: verde anche là; il braccio rosso sul runner lento non fa vedere i minuti sotto il nero (parti B e C), sul banco sì.
- `panca-64` rossa: aperta, non dipende da qui.
