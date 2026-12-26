# Giro 2985 · PO-3212 — Il doppio tocco su «Gioca» copriva il campo 2D

Antonio, 26/12: «La partita 2d non si vede più tra un azione ed un altra».

- Riprodotto (7.999.742, 384x758, filo acceso): «Gioca» della Home sta a y 613-671; circa 0,2 s dopo, nello stesso punto, compare «Gioca solo i momenti
  salienti» (y 621-678). Un secondo tocco sceglie quel modo e il velo copre il campo 2D per tutta la partita. Con `?filo=0` «Gioca» sta a y 1153,
  fuori dalla prima schermata. E' la causa piu' probabile della segnalazione, NON confermata sul telefono di Antonio.
- Col modo intero il campo 2D si vede e si muove dopo ognuna delle azioni (partita vera, 5 azioni; anche testo grande, movimento ridotto, ritorno
  dallo sfondo).
- Correzione: `tocco2985` + `vista2985` (src/11). La pre-partita (src/13) ignora i tocchi nati entro 700 ms da quando si vede; il tasto
  «Campo 2D / Salienti» (src/15) ignora quelli nati entro 700 ms dalla fine dell'azione. Conta l'ora del tocco, non quella del gestore. Tastiera esclusa.
- Rosso `__CPM_NO_G2985`. Guardiano `npm run tocco-doppio-2985` (verde + rosso).
- Girati verdi: tocco-doppio-2985, formazioni-204, pulsante-477, ritorno-addio-2812, filo-2794, salto-2797, indietro-2797, design-system, tema-unico
  (prima dell'ultimo ritocco a `vista2985`, tranne il primo). NON concluso: solo-highlight-166 (15 minuti). NON girati: gate completo, partita-vera.
