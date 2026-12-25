# Giro 2341 / PO-2568 — I tabelloni luminosi non volano più

Antonio, 25/12 08:49: «Il tabellone led negli stadi piccoli vola, valuta di toglierlo solo nei piccoli».

**Misura.** Nei campi da 3.000 posti (Primavera: provincia, borgo) la tribuna arriva a 6-7 u e il tabellone col punteggio partiva da 8,8: stava contro il cielo.
Lo stesso l'insegna luminosa col nome e il secondo schermo sulla Curva Nord. Negli stadi medi senza copertura (es. comunale 18.000) restavano 2 u di cielo
sotto il pannello, coi montanti sottili nascosti dai tifosi.

**Cosa cambia.**
- Sotto i 12.000 posti: niente tabellone, niente secondo schermo, niente insegna col nome (src/11, src/12). Il punteggio resta nella barra in alto.
- Da 12.000 in su: i pannelli restano. Dove manca la copertura una base piena scura li unisce alla tribuna.
- Dietro la scritta dell'insegna non si vede più la striscia di cielo fra scritta e cassa.

Interruttore: `__CPM_NO_G2341`. Foto: `foto-giro2341/prima-dopo.jpg`.

**Controlli.** Nuovo `tabelloni-piccoli-2341` (7 casi verdi, 2 rossi visti rossi: 1-2,7 u di cielo). Verdi anche insegna-2262, schermo-2295, tabellone-2296,
insegna-piena-2338, jumbotron-anchor, stadi-70, stadi-1239, mappa-unica, test:logic.
Aggiornati perché pretendevano i pannelli nei piccoli: jumbotron-anchor, stadi-70, tabellone-521 (e sonda-458 nel braccio rosso).
tabellone-521: 11 tipi medi e grandi verdi nella corsa intera; i 3 piccoli erano rossi solo perché la bandiera «spento» mancava in un testimone,
corretta e rifatti in una corsa parziale (3 verdi, 2 rossi visti rossi). Non rifatta la corsa intera sulla versione finale.
budget-1631: verde di giorno e di notte. Non girati: pioggia, sentinelle, gate completo, telefono vero.
