# Giri 2398-2400 (PO-2625, 2626, 2627): la curva vive quello che succede in campo

Richiesta: evolvere bandiere, sciarpe, tifosi e coreografie entro il 26/12. Lavorato solo su cio' che mancava rispetto al giro 1734.

## Cosa mancava (misurato sulla 7.999.707)
- La reazione al gol finiva 1,8 s dopo il gol, mentre in campo l'esultanza continua.
- Su un'occasione sbagliata reagiva una sola tifoseria; una difesa riuscita dell'eroe non muoveva nessuno.
- L'attesa del rigore era uguale per le due tifoserie e mancava sui rigori contro.

## Cosa c'e' adesso
- 2398 (PO-2625): boato di 10,8 s. Ognuno parte e finisce a modo suo (8-10,6 s); da circa 4 s chi ha segnato salta insieme a tempo. Vale per casa e ospiti, e le loro bandiere sventolano finche' dura. Muore se comincia un'altra scena.
- 2399 (PO-2626): chi subisce passa dalle mani in testa alla delusione: braccia giu', bandierine basse, circa meta' di chi era in piedi si siede.
- 2400 (PO-2627): sull'occasione sbagliata chi si e' salvato si alza, esulta e applaude; sul rigore la curva avversaria agita le braccia contro chi tira, anche quando il rigore e' contro l'eroe.

## Dove
`buildFolla129` (src/11): una uniform nuova `uG` (secondi dal gol, chi tira) nei due shader gia' esistenti, corpi 3D e sagome. `src/12`: orologio `sr.current._g2398`. Nessuna mesh, nessun materiale, nessuna texture in piu'.

## Ritirata e controllo
`__CPM_NO_G2398` (anche `__CPM_NO_G1734` la spegne). Guardiano `npm run reazioni-2398`, verde + rosso (`CPM_ROSSO=1`), nella MAPPA di src/11-12. Foto a mano: `foto-1670.mjs` con `CPM_G2398=secondi,chi ha segnato,chi tira,orologio`.

## Misure
Sul codice di partenza (707): reazioni-2398 verde e rosso, reazioni-1734, tifo-1730, derby-1736, folla-499, folla-1670, scene-tifo-1737, pullman-tifo-1738, test:logic e budget-1631 (giorno, notte, pioggia) verdi. Disegni e triangoli della curva uguali prima e dopo (62-63 / 135.900 nella stessa vista). Dopo l'unione della 708: vedi in fondo.

Non girate le sentinelle ne' la mappa intera: le gira il treno. Mai provato su un telefono vero.

## Limite
Il canto dopo il gol si vede quando la camera inquadra la curva; nel gol subito la camera resta in basso e la delusione si vede poco.

## Dopo l'unione della 7.999.708
Rigirati reazioni-2398 (verde e rosso), reazioni-1734 e budget-1631 pioggia: tutti verdi.
