# Giro 3461 · PO-3688 — Bambini: posizione dritta, arti piu' corti e pieni

Richiesta (29/12): «I bambini sono ancora deformati, arti troppo lunghi rispetto al corpo». Il giro 3460 era online e intero.

## Causa misurata nelle scene vere
- I bambini copiano le ossa di un adulto nascosto (`_tieni1108`) e quindi la sua posa: ginocchia piegate di 11-24 gradi, busto avanti di 4-8, collo avanti di 16-38. Accucciati, con gli arti sottili e il busto stretto, sembravano avere arti lunghi.
- Le lunghezze erano gia' uguali o sotto le medie vere (CDC, Series 11 n. 249, https://www.cdc.gov/nchs/data/series/sr_11/sr11_249.pdf): guardare solo i rapporti non bastava.
- Di profilo la gamba del modello faceva una S e il sedere sporgeva; l'avambraccio scende di traverso e lo spessore lo allungava.

## Cosa cambia (`src/16-scene-3d-cerimonie.jsx`), spegnimento `window.__CPM_NO_G3461`
- `_dritto3461` (dopo la copia, prima delle mani): gambe dritte sulla linea anca-caviglia, busto e collo raddrizzati, piedi e sguardo dove li mette la clip. Chi cammina, corre o siede tiene le sue gambe.
- `ETA3461`: braccia, mani e gambe piu' corte, arti piu' pieni, busto piu' largo; profilo della gamba e del sedere raddrizzati.
- Ritocchi collegati: dita morbide sulla palla (`mani2575`), altezza del cinque al campetto (`HP`), presa della mano sotto il metro (`tiene3389`), `testimone1108` giudica la copia prima del raddrizzamento.

## Numeri (prima → dopo)
Ginocchia 11-24 → 2-4 gradi · busto +4/+8 → circa -2 · collo 16-38 → 6-9 gradi.

## Controlli sul file finale
- Nuovo `npm run posa-bimbi-3461` (verde + rosso), riga di src/16 della MAPPA. `gambe-bimbi-3125` e `ingresso-2149`: il braccio rosso spegne anche il 3461; soglie uguali.
- Verdi: posa-bimbi-3461, aspetto-bimbi-3460, viso-bimbi-3359, bimbo-coperto-3405, manica-bimbi-3425, mano-figlio-3389, bimbo-1108, bimbo-1109, braccia-vita-2570, campetto-2816, gambe-bimbi-3125, calzoni-figlio-3126, figlio-2575, vivaio-piedi-2837, mappa-unica. ingresso-2149: prima corsa «rosso non giudicato» a banco carico, verde rifatto da solo.
- Rossi anche sulla 799 di partenza: applausi-bimbi-3408 (solo parata, un bambino non batte le mani); abbraccio-mano-3358 (mano degli sposi, adulti: 1 su 3 sia prima sia dopo).
- NON girati: gate completo, partita-vera, career-critical, telefono vero. Scena estiva al campetto non fotografata.

## Lezioni
- Un corpo che copia le ossa di un altro ne copia anche la postura: guardarlo di profilo nella scena vera.
- Le scene «gente» si aprono montando `GenteScena2580` con `sc:{tipo,liv,variante}` (`misura-bimbi-3460.mjs`).
