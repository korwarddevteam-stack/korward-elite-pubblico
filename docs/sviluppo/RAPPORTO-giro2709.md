# Giro 2709 (PO-2936) · Saltato l'eroe, il pallone rotola avanti

**Nota di versione:** quando l'avversario salta l'eroe, il pallone rotola avanti e lui lo rincorre, invece di fermarsi di colpo o tornare indietro.

- **Causa misurata:** finito il tocco il pallone passava da 14 a 0 u/s in un fotogramma e poi tornava verso il corpo.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2709`): velocità residua con attrito; chi porta palla la raggiunge.
- **Misura:** 7,2 u/s dopo il tocco (prima 0), poi scende con gradualità.
- **Guardiano:** `pallone-naturale-2543`, parte C. Riparato `duello-perso-1593`.
