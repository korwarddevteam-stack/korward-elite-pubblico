# Giro 2506 · PO-2733 — In infermeria la pelle non è più rossa del ritratto

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** Nelle visite mediche e in fisioterapia viso, braccia e gambe uscivano arancioni accanto alla figurina.

**Causa.** Il fattore della testa cotta (`D532.infermeria`) era tarato su un solo volto e sulla sola distanza media dal colore della figurina: toglieva troppo verde e blu. Le braccia (`CORPO1879`) erano state poi portate sul colore di quel viso.

**Misura** (fisioterapia, cinque carnagioni, mediana):

| | Prima | Dopo |
|---|---|---|
| Scarto di tinta dalla figurina (gradi, meno = più rosso) | −4,9 | 0,6 |
| Distanza CIE76 dalla figurina | 12,2 | 7,2 |

**Correzione** (solo `src/16`): `D532.infermeria` da [0,66 0,44 0,41] a [0,62 0,52 0,49]; `CORPO1879.infermeria` eroe e medico in proporzione. Il bordo campo, guardato accanto alla figurina del mister, va bene e non è stato toccato.

**Interruttore:** `__CPM_NO_G2506`. **Guardiano:** `npm run infermeria-pelle-2506` (verde entro 3 gradi, rosso almeno 4 più rosso).

**Controlli:** verdi infermeria-pelle-2506, infermeria-1018, -1029, -1183, -1753, mappa-unica. Rossi anche sulla base, per il loro braccio rosso che non separa: infermiera-1049 e viso-braccia-1879 (ritiro di giorno). Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
