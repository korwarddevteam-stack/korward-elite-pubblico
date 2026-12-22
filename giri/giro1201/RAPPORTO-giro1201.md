# Giro 1201 · PO-1427 — «Caricamento dei giocatori» scritto sopra «Si accendono i riflettori»

## Difetto
Trovato dalla prova del sito (giro 1199) sulla 7.999.524, ed è anche nella foto di Antonio del 22/12 00:10. Con la rete del telefono i corpi si caricano per 7-8 s. In quel tempo il riquadro dell'attesa (`AttesaScena1175a`, marca `attesa196`, zIndex 42) sta sopra il velo dell'ingresso («Si accendono i riflettori / Le squadre sono nel tunnel…», `walkhold74`, zIndex 40), e i due testi si leggono uno sull'altro.

## Causa
Lo sfondo del riquadro era solo un gradiente radiale. Al centro c'era il colore del club al 22% (`c+'38'`), che si apriva su `#050814` al 68%. Sotto le scritte quindi lo sfondo era quasi trasparente, mentre il giro 196 l'aveva voluto opaco («dietro non si vede nessun corpo»).

## Correzione (`src/11`, `_dati1175a`)
Il gradiente resta uguale ma ora poggia su un fondo pieno `#050814`. Vale per tutte le attese di scena che usano `_dati1175a`: partita, intro, presentazione, parata, ritiro, spogliatoio. Rosso `__CPM_NO_G1201`.

## Misura
Prova del sito, partita intera, 412×816, rete a 16 Mbit/s, CPU ×2:
- **prima** (`__CPM_NO_G1201`): due schermate sovrapposte per 7,3 s → rosso;
- **dopo:** velo 7,3-7,9 s, nessuna sovrapposizione → verde. Lo stesso vale per la partita «salienti».

Foto `docs/sviluppo/giro1201/caricamento-prima-dopo.jpg`: a sinistra prima, a destra dopo.

## Guardiano
`npm run caricamento-1201`, riga src/15 della MAPPA: prova-sito verde, poi la stessa prova col rosso deve cadere. Corsa ✓.

Tocca solo un colore di sfondo. Ho girato anche test:logic (81/0) e mappa-unica (verde). Non ho girato la catena grafica completa.
