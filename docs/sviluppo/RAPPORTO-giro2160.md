# Giri 2160 e 2161 · PO-2387 e PO-2388 · Mandibola e bordo della barba

**2160, riga scura sotto la mandibola.** Causa: il ritratto finisce sul contorno del mento 3D e di lato, lì, la figurina mostra già il collo in ombra. Ora, dove il ritratto è più scuro di ciò che ha sotto (pelle o barba), cede (`_mandibola2160`, src/16); il centro del mento non cambia. Rosso `__CPM_NO_G2160`.

**2161, barba squadrata sotto l'orecchio.** Causa: la barba di lato finiva a quota fissa e ad angolo fisso, con uno spigolo quadrato sul collo. Ora il bordo basso sale dal mento all'angolo della mandibola, sfumato e irregolare di ±3 mm (`_orlo2161`). Rosso `__CPM_NO_G2161`.

| Guardiano | Prima | Dopo |
|---|---|---|
| mandibola-2160: punti neri, 25 teste senza barba di lato | 4,13 % (17 teste oltre il limite) | 0,93 % (3 teste, col pizzetto) |
| barba-bordo-2161: barba dipinta sotto l'angolo, 17 teste | 35,9 % | 0,4 % |
| barba-bordo-2161: barba sulla guancia (deve restare) | 97,7 % | 97,7 % |

I due interruttori sono nella firma delle teste salvate (`_firma502`): senza, i due bracci si passavano una testa dal disco.

**Verdi:** teste-470 (tutti i bracci), 488, volto-478, 568, visi-493, barba-589, basetta-620, pizzetto-667, teste-502, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mappa-unica.
**Rosso già prima, stessi numeri:** attaccatura-414 di notte (mister 6,9 e vice 6,1 contro 5).
**Non girati:** gate completo, partita-vera, sentinelle (al treno).

Foto: `giro2160-prima-dopo.jpg` (sopra prima, sotto dopo).
