# Giro 1522 · PO-1749 — ritiro e firma: tifosi e tute a pezzi

Seguito del giro 1521 (stessa richiesta del coordinatore, 23/12 09:59: scene 3D fuori partita sopra i 3 s).

## Misura (prima, processore x4, 412x816, corpi accesi, notte, una scena per pagina)
- **Ritiro** 3,6-4,7 s: profilo CPU = tute dei tifosi a bordo campo (`_vesti573`, 2,7 s in un compito solo, colori diversi).
- **Firma** 2,8-3,3 s: le due tute di rappresentanza (eroe e presidente), 1,5 s dentro il fermo della costruzione (2,5 s).

## Correzione (src/16)
- Ritiro: i tifosi in un generatore passato a `_pezzi1521` (un tifoso per pezzo, `yield*` dentro la tuta); entrano in scena e in
  `S.tif701` tutti insieme alla fine, come quando nascevano in un colpo.
- Firma: prima della costruzione, `_primaF1522` veste a pezzi due corpi di prova coi due kit nella stessa cassa (`_Kf1522`): i
  corpi veri trovano le trame pronte.
- Rosso `__CPM_NO_G1522` (o `__CPM_NO_G1521`): come prima.

## Dopo (guardiano `npm run vesti-1522`, stesso script del 1521 con `CPM_SCENE=ritiro,firma`)
| scena | verde | rosso | trame dei vestiti |
|---|---|---|---|
| ritiro | 1,85-2,3 s | 3,3-4,7 s | 140/140, impronta uguale |
| firma | 1,2-1,4 s | 2,8-3,3 s | 10/10, impronta uguale |

Tetto 0,75 (non 0,6 come il 1521): nel ritiro, tolti i vestiti, il fermo piu' lungo che resta e' la cottura dei volti
(`_msg534`, 1,2-1,7 s), che questo giro non tocca. Braccio `CPM_PROVA_ROSSO=1`: rosso (0 pezzi, fermi uguali).

## Altri controlli
ritiro-1182, ritiro-968, firma-1178, firma-1019, tifosi-1029 verdi.

## Resta
- Ospedale (3,3 s) e spogliatoio: il fermo e' la cottura dei volti sotto il velo, che dal giro 1029 prende fette grandi apposta
  (la scena e' coperta). Prossimo giro: misurare se fette piu' piccole tengono il tasto «Salta» vivo senza allungare il velo.
- Presentazione (3,4 s) e pullman (3,1 s): primo disegno della scena.
