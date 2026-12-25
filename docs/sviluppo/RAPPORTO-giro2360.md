# Giro 2360 · PO-2587 — I capelli girano attorno all'orecchio

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Su tutte le teste: rettangolo di pelle sopra l'orecchio, taglio dritto in diagonale dietro, spigolo in fondo alla nuca.

**Causa.** La linea anatomica dei capelli (`figurine.json`, «att») era fatta di pochi punti: piatta 12-16 mm sopra gli occhi fra 91 e 110 gradi (l'orecchio finisce a circa 7 mm), poi una retta fino a 119 e 135 gradi.

**Correzione** (`src/16`, `ATT2360`/`_att2360`, rosso `window.__CPM_NO_G2360`). Da 84 a 180 gradi la linea ha 16 punti che girano attorno al padiglione e si raccordano in tondo con la nuca. Davanti e al centro della nuca resta quella di prima. Negli stempiati (`_dT568`) lo spostamento della tempia si riassorbe sopra l'orecchio, poi la linea segue il padiglione.

**Guardiano** `npm run orecchio-2360` (14 non rasate, 3 rasate): pelle coperta sopra e dietro l'orecchio. Verde: ogni testa ≥ 75 % (misurato 100 %); rosso: mediana ≤ 25 % (0 e 11 %); collo sotto il lobo mai coperto.

**Effetto su teste-568** (stempiati, gradino dietro la tempia, soglia 32 mm): 23,5 mm. La prima stesura lo portava a 43 ed è stata corretta.

**Verdi dopo l'ultimo ritocco:** orecchio-2360, teste-470, teste-568, teste-502, visi-493, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, neutro-2196, capelli-2230, barba-2231, rasati-2309, ombra-2310, tempia-rasati-2311, fronte-rasati-2312, tempia-curva-2358, basetta-2359, mappa-unica. Guardate a occhio circa 20 teste.
**Non girati:** attaccatura-414 (rosso di notte già su main), gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2360-prima-dopo.jpg`.
