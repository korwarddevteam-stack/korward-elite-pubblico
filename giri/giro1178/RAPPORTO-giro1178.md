# Giro 1178 · PO-1404 · La firma in un ufficio vero

**Richiesta.** Antonio 21/12 14:27: «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e
realistici.» Coordinatore 21/12 17:43: secondo blocco di scene fuori partita, stesso metodo e stesso tetto di costo (15%).

**Scena.** `FirmaStage1019` (src/16), a tutto schermo (412 x 915).

## Prima (foto `docs/sviluppo/giro1178/firma-prima.jpg`)
- La vetrina dei trofei era un BLOCCO PIENO (`box(1.5,2.1,0.42)`) con il fondo scuro incollato davanti al vetro: coppe, ripiani, libri e
  pallone stavano dentro e non si vedevano mai; in foto un'anta nera alle spalle del presidente.
- Sedie a scatole (lo schienale dell'ospite, in primo piano quando la camera sta alle spalle dell'eroe, era un blocco scuro piatto).
- Pareti color crema lisce, nessun cornicione, nessuna luce a parete.

## Dopo (`_firma1178` + `_sedia1178`, rosso `window.__CPM_NO_G1178`, testimone `window.__CPM_FIRMA1178`)
- vetrina aperta (fianchi, cielo, zoccolo, fondo) con strisce di luce calda sotto i ripiani: si vedono coppe, libri e pallone;
- poltrona direzionale in pelle capitonné con poggiatesta, braccioli e base a cinque razze cromata con le ruote; sedia dell'ospite con
  gambe in noce e cuscini cuciti a canali, bordi arrotondati;
- carta da parati a righe damascate, cornicione sui tre muri, due applique accese ai lati dello stemma, due foto storiche della squadra
  incorniciate sul muro di sinistra.
- Costo: i pezzi fermi della stanza (108) diventano 13 maglie coi colori nei vertici, una per finitura (ruvidezza e metallo restano
  Standard: l'oro resta oro); ogni sedia è un pezzo per materiale.

## Misure (guardiano `npm run firma-1178`, 412 x 915, pagine nuove, foto a 0,2 s di regia: inquadratura larga)
| | verde | rosso |
|---|---|---|
| dettaglio fascia alta (pareti, vetrina: righe 5-40%) | 4,39 | 1,78 |
| dettaglio scrivania (righe 45-75%) | 5,47 | 5,18 |
| chiamate di disegno | 79 | 91 |
| fotogrammi/s (migliore di 4 finestre) | 9,7 | 8,3 |
| texture | 3,33 Mpx | 3,16 Mpx |
| heap dopo 2 raccolte | 44 MB | 44 MB |

Nota sul banco: la fase «seduti» si dichiara prima che il velo dei volti si alzi; la foto aspetta il tempo di regia (`__CPM_F1019.t`).

## Guardiani vicini (VERDI)
`firma-1019`, `firma-1029`, `ombre-1029`, `statura-1096`, `polsini-1105`; `mani-primo-piano-1105` (sonda) esce 0; `test:logic` 81/81;
`mappa-unica` 0. Il guardiano nuovo sta nella riga di src/16 della MAPPA.

## Foto
`docs/sviluppo/giro1178/firma-prima-dopo.jpg` (rosso a sinistra, verde a destra, stessa inquadratura).
