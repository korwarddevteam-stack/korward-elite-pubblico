# Giro 2338 / PO-2565: l'insegna dello stadio è piena

**Difetto.** L'insegna luminosa sul tetto scorre su una striscia di 2048 punti, ma il nome vi era scritto una volta sola: fino al 73 % di ciò che si vedeva era nero.
**Correzione.** Il nome si ripete a passo uguale su tutta la striscia, senza giunta; lettere più alte e in proporzione (prima schiacciate di un quarto), griglia dei punti meno scura. Vale anche per la scritta del gol. Rosso `__CPM_NO_G2338`.
**Guardiano `insegna-piena-2338`:** 249 nomi di stadio; tratto nero più lungo 23 % di ciò che si vede (soglia 34 %), rosso 73 %.

**Verdi:** insegna-2262, stadi-70, tabellone-2296 sulla versione finale; cielo-1673, mappa-unica, test:logic prima dell'ultimo ritocco alla larghezza delle lettere.
**budget-1631 di giorno:** una corsa intera rossa sui soli tempi (gi14 84,9 ms, tetto 72,8; gi50 58,9, tetto 55,3). gi14 rifatta alternando le versioni: prima 67,9 e 46,7 ms, dopo 58,2 e 52,0. Nessun peggioramento distinguibile dal rumore; gi50 non rifatta. Il disegno dell'insegna si fa una volta sola al caricamento.
**Non girati:** notte e pioggia, sentinelle, gate completo, telefono vero, scritta del gol a occhio.
