# Giro 3919 · PO-4146 · Le misure del banco restano sul banco

Mandato (Antonio, 29/12): «ora spingi sul gioco!». Solo prestazioni: nessuna immagine cambia.

## Difetto
Due misure fatte per i controlli automatici giravano anche nel gioco vero: la pelle delle mani contro la fascia in infermeria (una volta, vertice per vertice) e contro la scrivania nell'ufficio del mister (di continuo, ogni 10 fotogrammi).

## Correzione (src/16)
`_banco3919()`: si fanno solo sul banco. Sola lettura, quindi la scena non cambia. Rosso `__CPM_NO_G3919`; `__CPM_GIOCO3919` imita il gioco vero dentro il banco.

## Misura (sito `dist-web`, processore x4, 2+2 alternate)
Mani del fisioterapista, chiamata piu' lunga: 558 · 671 ms prima, 389 · 549 ms dopo (circa 0,15 s in media, poche prove). Ufficio: guadagno non misurato.

## Guardiano
`npm run misure-banco-3919`: nel gioco nessuna misura, sul banco ci sono tutte e due (le usano polso-fisio-3363, dita-sf5, spogliatoio-1026). Rosso con `CPM_ROSSO=1`.
