# Giri 2967-2968 · PO-3194/3195 · Il tiro fuori non si inceppa, il tuffo si chiama tuffo

**Nota di versione:** il pallone calciato fuori supera la linea di fondo senza bloccarsi per un istante; su una parata in tuffo il riquadro non dice più «Conclusione centrale».

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»

## 2967 · PO-3194
**Difetto (caccia-2543, 98 tiri arrivati in fondo, 10 volte netto).** Nel fotogramma in cui finiva il volo il pallone scendeva da 13-23 u/s a 0,3-8, poi ripartiva.
**Causa (src/12).** L'ultimo passo del volo si chiude sul bersaglio dopo pochi centimetri, e la corsa oltre la linea partiva dal fotogramma dopo.
**Correzione.** La parte di fotogramma che avanza si fa già con la velocità nuova. Rosso `__CPM_NO_G2967`.
**Dopo (5 tiri):** da 13,1 a 13,6 u/s (prima 1,9), da 19,7 a 20,3 (prima 4,0).
**Guardiano** `npm run linea-continua-2967` (verde e rosso, circa 2 minuti).

## 2968 · PO-3195
**Difetto (seme 912, quinta azione).** Riquadro «Conclusione centrale» sopra la riga «Tuffo del portiere: la toglie dall'angolo». Sul banco 3 volte su 9 righe di tuffo.
**Causa (src/15).** Riquadro e riga pescano a parte dallo stesso gruppo di frasi.
**Correzione.** Se la riga racconta un tuffo, il riquadro non dice «centrale». Rosso `__CPM_NO_G2968`.
**Guardiano** `npm run riquadro-tuffo-2968` (verde e rosso, meno di 1 minuto).

**Esiti, probabilità e durata delle azioni non cambiano.**

**Video:** `giri/giro2967/prima-dopo.mp4`.
