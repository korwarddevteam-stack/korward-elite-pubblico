# Giro 2989 · PO-3216 — Nei soli momenti salienti il campo 2D si vede

Antonio, 26/12 14:39: «Il campo 2D nello sfondo non si vedeva proprio» (dopo «La partita 2d non si vede più tra un azione ed un altra»).

Causa misurata, due pezzi (src/15):
1. il velo del giro 166 copriva il campo con opacita' 0,92;
2. nei salienti un minuto durava ~25 ms e i minuti correvano anche sotto lo stacco nero (~0,5 s) che chiude un'azione: un tratto corto passava tutto
   sotto il nero (misurati fino a 7 minuti in un tratto). La tela del campo e' disegnata: era coperta.

Correzione: niente velo, scritta e «Torna al campo» in una fascia sotto il campo, che si stringe per farle posto; un minuto dura 140 ms (`PASSO2989`), cosi' il
campo corre in avanti e si segue; i minuti aspettano che il nero sia del tutto aperto. Le righe di cronaca, a quel passo un lampo, non si mostrano nei salienti.
Costo: una partita a soli salienti dura circa 10-15 secondi in piu'. Stessi battiti nello stesso ordine: libro mastro e scene identici (battito-264).

- Guardiano `npm run salienti-2987` riscritto (campo libero, tasto, ritorno, scelta che non resta, minuti sotto il nero), 384x758, 384x853, 360x640 testo
  grande. Rosso `__CPM_NO_G2989`. Verde ripetuto con 0 minuti sotto il nero in ogni tratto.
- Verdi: battito-264, momento-173, salienti-253, tasti-498, tocco-doppio-2985, design-system. battito-264, momento-173 e salienti-253 girati prima degli
  ultimi due ritocchi (attesa del nero da 0,7 a intera; posizione della fascia dalla panchina). NON girati: gate completo, partita-vera, solo-highlight-166.
- `passaggio-476`: rosso gia' sulla 743, e' la prova che legge il modo del tasto 150 ms dopo il tocco, a scena seguente gia' partita (giro 2988, a parte).
