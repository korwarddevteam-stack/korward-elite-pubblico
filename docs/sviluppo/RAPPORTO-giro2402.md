# Giro 2402 (PO-2629): le coreografie d'ingresso senza buchi, lo stemma leggibile

- Difetto: nell'anello di sopra la coreografia era piena di strisce nere. I cartoncini stavano solo sui posti occupati (giro 1732) e la folla lascia vuoti a blocchi: fino a 7,5 u di fila.
- Correzione: `buildFolla129` (src/11) passa anche i posti liberi delle curve (`posti.curvaSudV/curvaNordV`), `_tess` (src/12) mette un cartoncino su ognuno. Restano aperte le scale (vuoto massimo 1,37 u). Cartoncini 817 -> 880, sempre un disegno solo per curva (+126 triangoli, solo durante l'ingresso).
- «Stemma»: era una croce spezzata dalle scale, ora uno scudo col bordo e la sigla del club.
- Ritirata: `__CPM_NO_G2402` (cartoncini sui soli posti occupati). Il disegno dello stemma non ha interruttore.
- Guardiano `npm run coreo-piena-2402`, verde + rosso; testimone `__CPM_COREO244.buco` = [vuoto massimo, vuoti oltre 2,2 u, posizioni rotte].
- Verdi: cartoncini-1732, folla-499, derby-1736, reazioni-2398, test:logic, mappa-unica, coreografie-244 (30 partite, senza il confronto fps). Sentinelle e mappa intera al treno.
- budget-1631 notte: primo giro rosso solo sui tempi JS (gi50 59,1 ms contro 55,3; disegni, triangoli, programmi nei tetti), secondo giro sullo stesso codice verde (46,1 ms). Oscillazione del banco gia' nota. Giorno e pioggia verdi sul codice dei giri 2398-2400, non rifatti qui.
