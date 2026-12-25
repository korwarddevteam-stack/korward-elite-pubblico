# Giro 2259 (PO-2486): controllo del pallone da vicino riparato, e quanto pesano i corpi in partita

## 1. pallone-1743
Il braccio rosso non riproduceva piu' il difetto: dal giro 1701 i 14 pallini della vecchia scia non si accendono piu', quindi la «nuvola» non poteva nascere (e il verde passava senza provare la regola).
Ora (solo il controllo, il gioco non cambia): il rosso rimette i pallini (`__CPM_NO_G1701`), il verde pretende spenta anche la scia nuova a pallone fermo, e un braccio in piu' prova la regola del 1743 coi pallini accesi.
Misurato: verde 0 / 0 / dettaglio 3,01 · verde coi pallini 0 / 0 / 3,02 · rosso 38.231 / 59.714 / 0,85. PASS i tre bracci. Soglie non toccate.

## 2. I corpi (sonda `tests/visual/corpi-2259.mjs`, telefono 412x915, processore rallentato 4 volte)
**Da dove veniva il rosso di budget-1631.** Dai corpi, non dallo stadio: i modelli del 24/12 (repo degli asset, giri 1749, 2113 e 2182) pesano di piu'. Il mio banco aveva ancora i modelli del 22/12.
Un corpo disegnato, testa e capelli compresi: vicino 10.586 -> 11.167, medio 10.401 -> 11.642, lontano 4.709 -> 5.734 (+600, +1.240, +1.025).

| gi50, lettura, giorno | triangoli | di cui corpi (4) |
|---|---|---|
| corpi del 22/12, col giro 2258 | 44.364 | 30.405 |
| corpi del 24/12, senza il giro 2258 | 56.259 | 34.752 |
| corpi del 24/12, col giro 2258 | 48.711 | 34.752 |

La seconda riga e' il numero letto da altri sulla 699 (56.258): la causa e' questa.

**Correzione al rapporto del 2258:** i 44.306 triangoli e i circa 10.000 di margine erano coi corpi vecchi. Coi corpi di oggi budget-1631 da' 49.976 di giorno e 47.136 con la pioggia: il margine vero su gi50 e' circa 4.500 di giorno.

| scena, corpi di oggi | corpi nel quadro | triangoli dei corpi / tutto | JS per fotogramma | di cui animazioni + ossa + disegno dei corpi |
|---|---|---|---|---|
| gi14 lettura | 13 | 116.488 / 144.014 | 49,1 ms | 12,4 ms |
| gi161 lettura | 17 | 156.673 / 179.966 | 50,2 ms | 12,9 ms |
| gi64 lettura | 7 | 69.793 / 90.073 | 39,6 ms | 7,9 ms |
| gi0 lettura | 5 | 52.417 / 72.097 | 35,7 ms | 5,3 ms |
| gi50 lettura | 4 | 34.752 / 48.711 | 30,0 ms | 5,0 ms |
| gi30 lettura | 3 | 22.635 / 44.819 | 32,9 ms | 5,5 ms |

I corpi sono fra il 50 e l'87% dei triangoli, e il 15-26% del tempo JS. Quest'ultima e' una quota minima: pose, braccia, piedi e spalle calcolate fuori dal mixer non sono contate.
Il numero massimo visto in una conclusione e' 185.035 (gi50, 17 corpi nel quadro).

**Margine per i movimenti.** Un movimento nuovo non aggiunge triangoli, aggiunge tempo. Su budget-1631 di oggi: gi14 45,7 ms con tetto 72,8; gi50 34,6 ms con tetto 55,2. I tetti dei tempi sono larghi apposta (il banco balla del 20-30%), quindi il margine sicuro e' meno della differenza.

**Dove c'e' ancora da togliere.** Il corpo medio pesa piu' di quello vicino (11.642 contro 11.167). E il passaggio al leggero avviene oltre 46 u di distanza, senza guardare l'ottica: corpi piccoli nel quadro restano a 11.642. Un livello medio da 6-7.000 toglierebbe a occhio 20-30.000 triangoli nelle scene affollate (stima, non misurata).

**Verdi:** budget-1631 giorno e pioggia (gi14 e gi50) coi corpi di oggi. **Non girati:** notte coi corpi di oggi, gate completo, sentinelle, telefono vero.
