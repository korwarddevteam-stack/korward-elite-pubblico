# Giro 1700 · PO-1927 · L'eroe che esulta in primo piano

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Misura prima** (`film-1700.mjs`: partita vera a passo fisso di 33 ms, 412x915, corpi accesi, gol di notte): dopo il gol l'eroe era alto 0,10 dello schermo
(braccia al cielo) o 0,22 (corsa), di spalle, con mezzo schermo di prato, freccia e targhette sopra la testa. La camera davanti (giro 1413) partiva a corsa
finita e tornava indietro prima della fine: nei 2,2-2,8 s di un gol normale non si vedeva.

**Cosa cambia** (src/12, rosso `__CPM_NO_G1700`): la camera gira davanti all'eroe gia' durante la corsa, arretra davanti a lui, si ferma a 4,1 u all'altezza
del petto con gli spalti dietro e resta li' fino allo stacco. Vale anche per la scivolata sulle ginocchia e, un po' piu' larga, per l'abbraccio (giro 651).
Il fotogramma disegnato mira all'eroe; freccia e targhette spente nel primo piano. Durate dell'esultanza invariate.

**Misura dopo**: altezza 0,46 (braccia al cielo) · 0,35 (corsa) · 0,36 (scivolata e abbraccio), eroe centrato nel 100% dei fotogrammi (prima 57-67%), camera a
1,0-1,5 u (prima 3,3-5,8).

**Guardiano** `npm run primo-piano-1700` (verde + rosso, 3 minuti). **Sonda** `film-1700.mjs` (uso in testa al file).
Nessun oggetto o passata di disegno in piu': costo grafico invariato. La resa sul telefono vero non e' misurabile dal banco.

**Aggiunta (24/12)**: nell'abbraccio la camera gira solo quando l'eroe e' fermo e la dissolvenza entra 0,2 s prima.
Dichiarato: `esultanza-656` ha rossa la voce «nessuno davanti all'eroe» (quota media 0,05 contro 0,03): un compagno del coro passa davanti per 0,3 s.
Lo stesso controllo con `__CPM_NO_G1700` acceso da' 0,07-0,075: era rosso gia' prima e qui migliora. `abbraccio-2112` su questo banco e' rosso anche col
giro spento; non provato sulla base intatta. `freccia-1276` e `ginocchia-1406` non conclusi qui (oltre il tempo): li giudica il treno.
