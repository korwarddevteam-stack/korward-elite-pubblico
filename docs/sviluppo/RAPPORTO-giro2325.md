# Giro 2325 (PO-2552): la testa segue il pallone

Richiesta: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## Misura
- Scatti di bacino, busto, collo e testa: 6 azioni, corpi nel quadro, massimo 12 gradi in un fotogramma. Niente da correggere.
- Sguardo (6 azioni, corpi nel quadro a meno di 30 u, senza gesto): fra testa e pallone 65 gradi in mediana, 68% oltre 30. Solo i portieri lo
  seguivano. In partita nessuna regola girava la testa: restava quella della clip.

## Correzione
`_occhi2325` (src/12), negli highlight: collo 45% e testa il resto girano verso il pallone, al massimo 64 gradi dal corpo (45 se il pallone è alle
spalle, senza cambiare lato di colpo), con partenza morbida. Esclusi portieri, chi fa un gesto e chi ha il pallone fra i piedi; a pallone fermo da
1,5 s dopo l'esito la testa torna alla clip. Si scrive subito prima del disegno e si toglie dopo, come il 2323. Rosso `__CPM_NO_G2325`.

Con il pallone davanti (entro 65 gradi dal busto), prima stesura: errore mediano da 28 a 3-7 gradi dopo il tiro. Poi reso un poco più pronto.

## Guardiano
`npm run sguardo-pallone-2325`: verde 1,9 gradi, rosso 20,3 (soglie 10 e 15); testa al massimo a 67 gradi dal busto e 6,6 in un fotogramma.

Una corsa ha trovato una testa che girava di 68 gradi in un fotogramma: al cambio di scena lo sguardo si riallineava di colpo anche se il corpo non si
era mosso. Ora riparte già girato solo un corpo che cambia posto: 5 corse verdi su 5, massimo 6,1 gradi.

## Costo
0,04-0,05 ms a fotogramma al banco, tutti i corpi. Non misurato su un telefono.

## Controlli
Verdi: validate-situations, replay, test:logic, mappa-unica, arbitro-braccio-2324, disegno-1957.
Rossi solo nel braccio rosso (il difetto spento non si vede più), col braccio verde a posto: `testa-76` (uguale con `__CPM_NO_G2325`) e
`testa-vera-63` (misura la quota del pallone; non rifatto senza il 2325). Non girati: partita-vera, career-critical, design-system.

Dopo l unione con la 7.999.706: 10 controlli su 10 verdi (validate-situations, replay, test:logic, mappa-unica, sguardo-pallone-2325,
arbitro-braccio-2324, corpo-tiro-2314, braccia-portiere-2323, gol-subito-2121, portiere-fluido-2268).
