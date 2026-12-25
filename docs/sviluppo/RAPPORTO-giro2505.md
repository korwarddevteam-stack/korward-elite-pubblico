# Giro 2505 · PO-2732 — La pelle dell'eroe in sala stampa è quella della sua figurina

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** Nella sala stampa del dopo partita il viso dell'eroe usciva grigio-oliva, molto più spento che in ogni altra scena.

**Causa.** Ogni scena 3D corregge l'effetto delle sue luci sulla pelle con una riga della tabella `RESA240`. La sala stampa (`sala1187`) non aveva la riga: valeva [1, 1, 1].

**Misura** (distanza CIE76 fra viso reso e pelle della figurina, cinque carnagioni):

| Eroe | Prima | Dopo |
|---|---|---|
| Omar Santos (scura) | 23,3 | 6,0 |
| Kevin Diallo (scura, barba folta) | 29,5 | 16,7 |
| Luca Diallo | 17,8 | 3,5 |
| Marco Reyes | 17,7 | 4,4 |
| Luca Reyes (chiara) | 17,7 | 6,9 |
| **Mediana** | **17,8** | **6,0** |

Kevin Diallo resta alto perché il riquadro del testimone è centrato sulla bocca e la barba lo scurisce; accanto al ritratto il viso è giusto a occhio.

**Correzione** (solo `src/16`): riga `sala1187` in `RESA240` (viso), in `C2230` (capelli e barba, che non prendono la correzione della pelle) e in `CORPO1879` (mani). La prima taratura, che azzerava la distanza, arrossava i visi accanto al ritratto: è stata scelta quella un po' più fredda.

**Interruttore:** `__CPM_NO_G2505`. **Guardiano:** `npm run sala-pelle-2505` (mediana ≤ 8, ogni viso almeno 8 più vicino che nel braccio rosso; rosso ≥ 12).

**Controlli:** verdi sala-pelle-2505, sala-1187, sala-1360, sala-1751, capelli-2230 (le sue scene e «sala»: 0,98), barba-2231 su «sala», mappa-unica. viso-braccia-1879 rosso anche sulla base, per il braccio rosso del ritiro di giorno (6 prima, 7 dopo); le cinque scene nel braccio verde sono a posto. Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
