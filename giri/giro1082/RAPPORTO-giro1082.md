# Giro 1082 · PO-1312 (numeri provvisori, da confermare dal treno) — i tifosi spariti dagli spalti

Richiesta di Antonio (17/12 21:16, due foto, Monaco–Paris IDF di giorno): «Mancano i tifosi!». Già il 13/12 a Istanbul (finale KEC, notte):
«I tifosi dove sono??», chiuso allora come guasto passeggero. Modello: Opus (scena 3D della partita).

## Cosa dicono le foto
Ingrandite: sedili vuoti, sciarpe appese ai muretti, striscioni e bandieroni. Manca SOLO la folla (né corpi 3D né sagome).

## Causa (misurata sul banco, meccanismo sul telefono dedotto)
- Sul banco, stesso stadio del Monaco («catino», 27.000 posti, riempimento 53%), la folla c'è: 8.225 tifosi, sia corpi 3D sia sagome, anche col tempo di gioco avanzato di 3 ore.
- La folla a sagome usa un atlante disegnato su UNA tela 2D tenuta per tutta la sessione (`_F129_ATLAS`). Sul telefono Chrome può svuotare le tele 2D
  (app in sottofondo, memoria della scheda grafica: la tela torna trasparente) e da lì ogni partita carica un atlante vuoto. Il telefono usa le sagome
  dopo il declassamento automatico sotto 22 fps (giro 499, ricordato per sempre in `cpm-folla-decl`).
- Prova: svuotando le due tele come fa la perdita e passando alle sagome, il banco dà ESATTAMENTE la foto di Antonio (sedili vuoti, solo sciarpe e striscioni):
  vedi `spalti-prima-dopo.jpg` (sinistra senza correzione, destra con).
- Non posso confermare dal banco che sul telefono la tela si perda proprio così (il banco non va mai in sottofondo): è la spiegazione che riproduce la foto al pixel.

## Correzione (src/11)
`_folla129Atlas()` prima di riusare l'atlante controlla due pixel noti (uno pieno della prima figura, uno della maschera) e `isContextLost()`;
se la tela è persa o vuota la ridisegna (conteggio in `__CPM_RIDISEGNI1312`). Costo: due letture di un pixel a partita. Rosso `__CPM_NO_G1312`.

## Controlli
- Guardiano nuovo `npm run folla-1312` (stadio del Monaco, perdita delle tele, passaggio alle sagome): verde alfa 255, maschera 255, 1 ridisegno, nessun errore;
  rosso alfa 0 (spalti vuoti). Nella riga src/11|17 della MAPPA.
- `folla-499` verde (verde + rossi A e B) · `test:logic` 51/51 · `mappa-unica` verde.
- Non girati: mappa intera (al treno).

Da tenere d'occhio: se Antonio rivede gli spalti vuoti dopo questa versione, la causa è un'altra e serve una nuova misura sul telefono
(il contatore fps di collaudo `?fps=1` e il testimone `__CPM_FOLLA129` dicono forma e numero di tifosi).

Voce nuova: PO-1312 «tifosi spariti dagli spalti in partita» (da scrivere nel BACKLOG dal treno).
