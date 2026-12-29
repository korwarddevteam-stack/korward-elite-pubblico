# Giro 3461 · PO-3688 — Bambini: posizione dritta, arti piu' corti e pieni

Richiesta (29/12): «I bambini sono ancora deformati, arti troppo lunghi rispetto al corpo». Il giro 3460 era online e intero.

## Causa misurata nelle scene vere
- I bambini copiano le ossa di un adulto nascosto (`_tieni1108`) e quindi la sua posa: ginocchia piegate di 11-24 gradi, busto avanti di 4-8, collo avanti di 16-38. Accucciati, con gli arti sottili e il busto stretto, sembravano avere arti lunghi.
- Le lunghezze erano gia' uguali o sotto le medie vere (CDC, Series 11 n. 249, https://www.cdc.gov/nchs/data/series/sr_11/sr11_249.pdf): guardare solo i rapporti non bastava.
- Di profilo la gamba del modello faceva una S e il sedere sporgeva; l'avambraccio scende di traverso e lo spessore lo allungava.

## Cosa cambia (`src/16-scene-3d-cerimonie.jsx`), spegnimento `window.__CPM_NO_G3461`
- `_dritto3461` (dopo la copia, prima delle mani): gambe dritte sulla linea anca-caviglia, busto e collo raddrizzati, piedi e sguardo dove li mette la clip. Chi cammina, corre o siede tiene le sue gambe.
- `_corpo3461` con la tabella `ETA3461` (sostituisce `_corpo3460`): collo corto e largo, spalle che scendono, petto stretto, pancia tonda nei piccoli, dita corte, gambe con coscia, ginocchio e polpaccio, tutto diverso per eta'. `ORLO3461`: maglia sui fianchi.
- `_rig1108` non raddrizza piu' la clavicola del bambino su quella dell'adulto: rifaceva le spalle a gruccia qualunque fosse la forma.
- Ritocchi collegati: dita morbide sulla palla (`mani2575`), altezza del cinque al campetto (`HP`), presa della mano sotto il metro (`tiene3389`), `testimone1108` giudica la copia prima del raddrizzamento.

## Numeri (prima → dopo)
Ginocchia 11-24 → 2-4 gradi · busto +4/+8 → circa -2 · collo 16-38 → 6-9 gradi.

Prova a occhio nuovo (un revisore automatico che non conosceva le versioni, sei immagini mescolate, corpi della stessa altezza): eta' vere 4, 6, 9 → stimate 5, 6, 8; versione online 7, 8, 10. I tre nuovi ai primi tre posti per naturalezza. Osservazioni rimaste: maglia liscia a tubo, pantaloni un po' grumosi, viso da bambola.

## Controlli sul file finale
- bimbo-1109 e applausi-bimbi-3408 (scuola, ospedale) girati sulla stessa forma, prima dell'ultimo ritocco all'orlo della maglia (2 numeri).
- Nuovo `npm run posa-bimbi-3461` (verde + rosso), riga di src/16 della MAPPA. `gambe-bimbi-3125` e `ingresso-2149`: il braccio rosso spegne anche il 3461; soglie uguali.
- Verdi: posa-bimbi-3461, aspetto-bimbi-3460, viso-bimbi-3359, bimbo-coperto-3405, manica-bimbi-3425, mano-figlio-3389, bimbo-1108, campetto-2816, gambe-bimbi-3125, calzoni-figlio-3126, figlio-2575, vivaio-piedi-2837, mappa-unica. ingresso-2149 verde.
- Rossi anche sulla 799 di partenza: applausi-bimbi-3408 (solo parata, un bambino non batte le mani); abbraccio-mano-3358 (mano degli sposi, adulti: 1 su 3 sia prima sia dopo); braccia-vita-2570 (coppia al ristorante, adulti: 1 su 5 sulla 799, 2 su 4 qui).
- NON girati: gate completo, partita-vera, career-critical, telefono vero. Scena estiva al campetto non fotografata.

## Lezioni
- Un corpo che copia le ossa di un altro ne copia anche la postura: guardarlo di profilo nella scena vera.
- Le scene «gente» si aprono montando `GenteScena2580` con `sc:{tipo,liv,variante}` (`misura-bimbi-3460.mjs`).
- Se due corpi si allineano osso per osso, una forma nuova delle spalle viene annullata dall'allineamento: escludere quell'osso.
- `bimbi-lab.mjs` con CPM_CLIP=idle mostra le sagome per eta' a braccia giu'.
