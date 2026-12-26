# Giri 2812-2813 · PO-3039/3040 · Il ritorno e l'ultima in casa

Richiesta di Antonio (25/12, scheda «Tutte e sette»): due scene della vita del calciatore. Voce nuova nel registro della regia (giro 2593) per ciascuna.

## Cosa vede il giocatore
- **Il ritorno (2812)**: prima gara in casa col club dopo uno stop di almeno 6 settimane. Il mister ti chiama dalla panchina, tutto lo stadio si alza, saluti. 12 secondi, «Salta» sempre visibile. Se parti dalla panchina il testo lo dice.
- **L'ultima in casa (2813)**: ultima di campionato in casa della stagione d'addio. Esci dal tunnel col figlio per mano (dai 2 anni; statura secondo l'eta', pelle fra i due genitori, capelli del papa'), striscione «GRAZIE COGNOME», saluto. Senza figli c'e' un bambino del vivaio. 13,5 secondi.
- Si aprono da «Ingresso in campo», al posto dello spogliatoio (mai tutte e due). Nessun effetto su equilibrio o risultato. Giro 2814 / PO-3041: si vedono in OGNI modo di giocare, anche con «Gioca solo i momenti salienti», «Salta l'ingresso» e «Salta formazioni e ingresso»; finita o saltata la scena si va dove il giocatore aveva scelto (dest2812Ref in src/15). Rosso `__CPM_NO_G2814`. Non si vedono se la partita e' simulata.

- Revisione braccia (giro 2814): il gesto del mister e il saluto partono dalla mano com'e' e salgono in rampa (`riposo2814`). Passo massimo del polso a 1/30 s: 11 cm il mister (prima 49), 13 cm l'eroe. A 384 px le dita restano dentro il quadro (0,77 su 1).

## Dove
- src/16 in fondo: stadio2812, montaRitorno2812, montaAddio2813, regole rientro2812/addio2813. Tabelle della pelle `stadio2812-night|dusk|day` (eroe, addio, compagno, mister).
- src/15: rit2812 in `_avvia703`.
- Rossi: `__CPM_NO_G2812`, `__CPM_NO_G2813`.

## Trappola
In `_mano1019` le direzioni della mano (a, c) e il gomito (p) stanno nel riferimento del CORPO, il bersaglio (w) nel mondo: con l'eroe girato di 180 gradi, specchiarle mandava il gomito dentro il petto.

## Misure
- Pelle, distanza media dal ritratto su cinque visi: 3,8-6,1 il viso, 2,7-6,9 le braccia (prima della taratura 18-25 e 29-33 per l'eroe del ritorno).
- Mano del bambino in quella del papa': 3,5 cm fra i due medi.
- Memoria: 3 giri delle due scene, 6 contesti chiusi su 6, 1.845 → 1.846 oggetti vivi, 52,8 / 56,6 / 53,9 MB.

## Controlli
- `npm run ritorno-addio-2812`: regole, partita vera per ritorno, addio e vivaio; verde 0 guai, rosso 4 guai. Riga src/16 della MAPPA.
- `memoria-2570` ha le due scene in piu' (girata solo su queste: verde).
- Verdi: vita-2570, braccia-vita-2570 (solo braccio verde), test:logic, design-system, tema-unico, mappa-unica, asset-pubblici, check-src.
- NON girati qui: sentinelle, gate completo, career-critical (al trenino).
- `node tara-stadio-2812.mjs <night|dusk|day> [giri] [ruolo]` rifa' la taratura della pelle.
