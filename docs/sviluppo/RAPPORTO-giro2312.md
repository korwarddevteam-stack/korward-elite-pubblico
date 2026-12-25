# Giro 2312 · PO-2539 — Rasati: via le righine grigie sulla fronte

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** In cima alla fronte di molti rasati (142, 82, 738 e altri) il bordo della ricrescita era a isole, con righine chiare e scure attorno e un ricciolo verso la tempia.

**Causa.** Al centro la ricrescita si leggeva punto per punto dal ritratto, dove è quasi del colore della pelle: ne usciva una maschera a macchie. Sopra restava il contorno del ritratto, non allineato. Provato spegnendo il ritratto: le isole restano, le righine sottili no.

**Correzione** (`src/16`, dentro `_tempia2158`, rosso `window.__CPM_NO_G2312`). La quota dell'attaccatura al centro è una sola, quella che sbaglia meno punti rispetto al ritratto; da lì parte l'arco del giro 2311. Il bordo sfuma in 28 mm e lì il ritratto cede. Le rughe della fronte, più in basso, restano del ritratto. Vale per gli 89 rasati con la cima coperta; calvi veri e i volti del giro 2310 non cambiano.

**Limite.** Chi nella figurina ha il bordo disegnato netto (142) ora lo ha un po' più sfumato.

**Guardiano** `npm run fronte-rasati-2312` (12 volti e 3 calvi veri): salto di luce di lato sulla trama, percentile 99,5. Limiti: verde mediana ≤ 10 e peggiore ≤ 13, rosso mediana ≥ 12; calvi identici nei due bracci.

**Verdi dopo l'ultimo ritocco:** fronte-rasati-2312, tempia-rasati-2311, ombra-2310, rasati-2309, rasati-2112, fili-2111, teste-470, teste-568, teste-502, visi-493, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, neutro-2196, capelli-2230, barba-2231, mappa-unica. Guardati a occhio di fronte tutti gli 89 volti.
**Non girati:** attaccatura-414 (rosso di notte già su main), gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

Contiene main 7.999.704. Foto: `giro2312-prima-dopo.jpg`.
