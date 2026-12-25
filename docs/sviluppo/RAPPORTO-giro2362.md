# Giro 2362 · PO-2589 — Via gli aloni sulla guancia

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Macchie grigie o scure sulla guancia, fra occhio e orecchio, viste di tre quarti. Contate su tutte le 930 teste: 98 ne hanno una, 12 evidente (le peggiori 160, 476, 793, 261).

**Causa.** Il bordo del ritratto (34-50 gradi) porta sulla guancia ombra, basetta e orecchio della figurina visti di taglio. La pulizia del giro 2159 lì saltava chi ha la barba e lavorava solo sullo scuro forte.

**Correzione** (`src/16`, rosso `window.__CPM_NO_G2362`). `_conche2362` fa la mappa del ritratto sulla guancia (2 gradi × 3 mm, un canale per volta) e trova le conche chiuse: punti più scuri di quello che hanno intorno da ogni lato (con la barba il lato di sotto non conta). `_alza2362` le alza al loro bordo, mai più chiaro. Barbe e ombre larghe restano.

| | prima | dopo |
|---|---|---|
| teste con un alone (su 930) | 98 | 18, tutte leggere (≤ 13) |
| teste con alone evidente (> 20) | 12 | 0 |
| guardiano, otto teste peggiori | mediana 59,9 | massimo 13,3 (limite 16) |
| davanti della guancia / barba bassa | | 0,0 % / 0,7 % di scarto (limite 2 %) |

**Guardiano** `npm run aloni-guancia-2362` (12 teste, due bracci).

**Verdi:** aloni-guancia-2362, tempia-pelle-2361, orecchio-2360, basetta-2359, tempia-curva-2358, fronte-rasati-2312, tempia-rasati-2311, ombra-2310, rasati-2309, barba-2231, capelli-2230, neutro-2196, tondo-2186, barba-bordo-2161, mandibola-2160, guance-2159, tempia-2158, rasati-2112, fili-2111, ricci-2090, tempia-2089, nuca-2087, pizzetto-667, basetta-620, barba-589, teste-568, teste-502, visi-493, teste-470, mappa-unica.
**Non girati:** attaccatura-414 (rosso di notte già su main), gate completo, partita-vera, sentinelle, spalle-146, pelle-240. Tempo di cottura non misurato a parte.

**Resta:** un segnetto leggero sulla 160 e sulla 261; le striature grigie sulla fronte delle pelli scure (482) non sono in questo giro.

Foto: `giro2362-prima-dopo.jpg`.
