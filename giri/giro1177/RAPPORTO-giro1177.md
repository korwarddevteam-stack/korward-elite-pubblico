# Giro 1177 · PO-1403 · Lo spogliatoio come uno vero

**Richiesta.** Antonio 21/12 14:27: «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e
realistici.» Coordinatore 21/12 17:43: secondo blocco di scene fuori partita, stesso metodo e stesso tetto di costo (15%).

**Scena.** `Spogliatoio854` (src/16), a tutto schermo (412 x 915).

## Prima (foto `docs/sviluppo/giro1177/spogliatoio-prima.jpg`)
Metà del quadro era pavimento a scacchi grigi lisci; armadietti a scatole di legno vuote con una scatola grigia per borsa; la fascia del
club sopra gli armadietti senza scritte; il muro della porta con lavagna e porta, il resto intonaco nudo.

## Dopo (`_spogliatoio1177`, rosso `window.__CPM_NO_G1177`, testimone `window.__CPM_SPOG1177`)
- pavimento a piastrelle da 50 cm con le fughe e la grana, niente scacchiera;
- al centro il tappeto del club (bordo, stemma con la sigla, nome): il cerchio prima della partita ci sta sopra;
- sulla fascia il nome del club ripetuto;
- in ogni armadietto la striscia di luce sotto il tetto, l'asciugamano piegato sul ripiano, a volte la borraccia, la sacca del club a
  cilindro con le bande e la maniglia; dove non c'è la maglia appesa, l'asciugamano al gancio con le righe del club;
- scarpini (18) sotto la panca; borracce e asciugamani sulla panca nei posti liberi;
- sul muro della porta orologio e televisore con la formazione; cassa d'acqua; sacca dei palloni in rete e coni accanto alla panca del
  fianco; quadro del club col motto sul muro del fianco; seconda fila di plafoniere e bocchette sul soffitto.
- Costo: i pezzi piccoli fermi (armadietti e panca del fianco compresi, 304 pezzi) diventano UNA maglia Lambert coi colori nei vertici,
  le luci UNA maglia Basic, i palloni UNA; le superfici grandi (pavimento, pareti, tappeto) restano Standard perché la luce delle
  plafoniere è a pixel.

## Misure (guardiano `npm run spogliatoio-1177`, 412 x 915, pagine nuove, a 10 s il mister davanti al muro della porta)
| | verde | rosso |
|---|---|---|
| dettaglio fascia di mezzo (righe 38-56%) | 7,82 | 4,68 |
| dettaglio pavimento col tappeto (righe 60-85%) | 6,74 | 2,59 |
| chiamate di disegno | 63 | 60 |
| fotogrammi/s (migliore di 4 finestre) | 16,3 | 17,0 (−4%) |
| texture | 6,61 Mpx | 6,02 Mpx |
| heap dopo 2 raccolte | 49 MB | 48 MB |

Tre passate del guardiano: fotogrammi 16,3/15,7, 14,7/17,0, 16,3/17,0 (sempre sopra 0,85 x rosso).
Censimento (`censimento-scene-1029.mjs spogliatoio`): maglie 172 → 91, chiamate 60 → 66, triangoli 87,7k → 95,2k.

## Guardiani vicini (VERDI)
`spogliatoio-854`, `soffitto-sf2`, `spogliatoio-879`, `festa-882`, `spogliatoio-1026`, `scene-spogliatoio`; `test:logic` 81/81;
`mappa-unica` 0. Il guardiano nuovo sta nella riga di src/16 della MAPPA.

## Foto
`docs/sviluppo/giro1177/spogliatoio-prima-dopo.jpg` (stessa inquadratura a 9 s), `spogliatoio-dopo.jpg`, `mister-dopo.png`.
