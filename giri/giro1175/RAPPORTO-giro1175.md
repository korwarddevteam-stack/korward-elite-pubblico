# Giro 1175 · PO-1401 · Il palco del galà come una serata vera

**Richiesta.** Antonio 21/12 14:27: «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e
realistici.» Coordinatore 21/12 17:43: secondo blocco di scene fuori partita, stesso metodo e stesso tetto di costo (15%).

**Scena.** `GalaStage3D` (src/16), a tutto schermo (412 x 915).

## Prima (foto `docs/sviluppo/giro1175/gala-prima.jpg`)
Podio a due scatole scure col filo d'oro, colonnina liscia sotto il trofeo, pavimento del palco grigio uniforme, cornice della parete LED
piatta, sopra il palco il buio.

## Dopo (`_gala1175`, rosso `window.__CPM_NO_G1175`, testimone `window.__CPM_GALA1175`)
- americana delle luci sopra il palco (quattro correnti, traversi a zig-zag) con nove proiettori appesi, lente accesa;
- podio con la targa «NOTTE DEI PREMI», strisce LED sotto i bordi dei gradini e a terra;
- colonnina del trofeo con base e capitello d'oro e scanalature;
- due vasi con rose bianche e crema (corolla e cinque petali) tra foglie allungate;
- pavimento del palco a lastre con le fughe; cornice della parete in metallo spazzolato.
- Costo: i pezzi nuovi a tinta unita sono UNA maglia coi colori nei vertici (Lambert), le luci accese un'altra (Basic), più la targa.

## Misure (guardiano `npm run gala-1175`, 412 x 915, pagine nuove, proclamazione a camera larga)
| | verde | rosso |
|---|---|---|
| dettaglio fascia americana (righe 8-20%) | 5,54 | 1,52 |
| dettaglio podio e fiori (righe 52-62%) | 14,65 | 8,49 |
| chiamate di disegno | 54 | 51 |
| fotogrammi/s (migliore di 4 finestre) | 15,0 | 16,0 (−6%) |
| texture | 5,28 Mpx | 4,97 Mpx |
| heap dopo 2 raccolte | 25 MB | 24 MB |

## Guardiani vicini (VERDI)
gala-1029, pavimento-sf7, scene-fuori-137, gala-presentatori-516, gala-3d.

## Fuori ambito
Presentatori, trofeo, regia, luci e coriandoli non sono toccati. Le colonne luminose ai lati della parete restano come sono (si animano).
