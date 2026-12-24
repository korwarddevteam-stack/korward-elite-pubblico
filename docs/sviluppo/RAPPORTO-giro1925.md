# Giro 1925 / PO-2152 — I marchi veri sul petto

Richiesta di Antonio, 24/12 10:07: «migliora la grafica degli sponsor, in particolare sulla maglia».

## Cosa c'era
Lo sponsor sul petto era il nome in stampatello Arial, bianco o nero, in una fascia di 20 x 5 cm: uguale
per tutti e quattordici i marchi. Sembrava una scritta, non uno sponsor (foto «prima», riga in alto).

## Cosa cambia (src/12)
- Ogni marchio di `CLUB_SPONSOR_POOL` ha il suo logo (`_MARCHI1925`, `marchio1925`): un simbolo nel suo
  colore (fulmine, skyline, torre, pixel, scia, monti, triangolo, cometa, arco, quadrifoglio, onde,
  cristallo, anello, vela), un carattere suo (corsivo, graziato, largo, stretto, due pesi per VELATOUR) e,
  per FORTEZZA, NORDIK, TITANIO e CRISTALLA, il riquadro pieno come le maglie vere. Tutti inventati.
  Un nome che non e' nella tabella (salvataggi vecchi) riceve un logo fisso ricavato dal nome.
- La tela delle scritte passa da due a tre canali (bordo, scritta, simbolo): il terzo colore e' quello del
  marchio, scelto da `accento1925` perche' stacchi dalla maglia, dalle righe o dal riquadro (schiarito o
  scurito, altrimenti il colore della scritta).
- La fascia sale da 20 x 5 a 26 x 7,8 cm (`_FASCIA1925`), scendendo: il bordo alto resta sotto lo stemma
  del giro 1838 (1,288 contro 1,3035).
- Cognome e numero non cambiano. Rosso `__CPM_NO_G1925` = scritta Arial di prima su due canali.

## Misure
- Guardiano `npm run sponsor-1925` (entra nella riga src/12 della MAPPA): 14 marchi con simbolo a colori,
  tutti diversi, dentro la fascia; 7.056 prove colore (ogni marchio sulle maglie di tutti i club): 0 senza
  stacco. Verde; rosso col flag (14 marchi senza simbolo).
- `stemma-1838` verde (busti in partita, tute, scene fuori campo, arbitro senza stemma).
- Catena grafica: test:logic, save-compat, design-system, griglia-mobile, career-critical verdi.
- Foto: `sponsor-1925-prima-dopo.jpg` (sopra prima, sotto dopo; busti in partita, corpi accesi).
- Sonda `foglio-marchi-1925.mjs` (FOTO=file.png): i 14 marchi su quattro maglie.

## Non fatto / dopo
- Gli altri posti dove compaiono gli sponsor (cartelloni dello stadio, sala stampa, scheda Club): giri
  1926-1929, i cartelloni da accordare col thread degli stadi.
- La strada senza WebGL2 (decalco 1588 e trama 256) resta con la scritta di prima.
