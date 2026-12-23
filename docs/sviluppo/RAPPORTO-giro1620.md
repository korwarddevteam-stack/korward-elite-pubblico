# Giro 1620 · PO-1847 — dopo il rigore segnato da un compagno le squadre si schierano sempre

**Cosa vede il giocatore.** Dopo il gol su rigore di un compagno il calcio d'inizio si batte con tutti nella propria metà campo e il
pallone fermo al centro. Prima, se un avversario tirava nello stesso minuto, si ripartiva con 6 giocatori nella metà sbagliata.

**Misura** (`ripartenza-piazzato-27`, caso compagno, 7.999.662, 12 partite): 6 gol su rigore, 6 volte su 6 battuta dopo 2 passi con 6 fuori posto.
**Causa.** La regola del giro 296 guarda l'ultimo tiro del motore; il motore gioca ancora prima che il tabellone si muova e il tiro
dell'avversario (12', BURKE) sostituiva il rigore dell'11'.
**Correzione.** `src/14`: l'ultimo rigore è tenuto a parte (`_ultRig1620`). `src/15`: la ripresa lo legge, solo se entrato e una volta sola.
**Dopo.** 0 fuori posto, 11 passi di palla ferma (stesso seme).
**Guardiano.** `npm run ripartenza-1620` (~1,5 min): verde 0 fuori posto e 11 passi, rosso `__CPM_NO_G1620` 7 fuori posto e 2 passi.
