# Giro 2824 · PO-3051 — angolo della mandibola dello stesso colore della barba

**Difetto.** Sotto l'orecchio, all'angolo della mandibola, la barba tornava grigio-blu scura.

**Causa.** Sopra la bocca la barba di lato era gia' schiarita (giro 620), sotto no: all'angolo la luce saltava.

**Correzione** (src/16, `_g2824()`, solo preparazione della testa). All'angolo (oltre 44 gradi, piena a 72) la barba prende la stessa schiaritura. Tetto al 70 % della luce della pelle, cosi' una barba rada resta barba: senza tetto `barba-bordo-2161` usciva rosso. Interruttore `window.__CPM_NO_G2824`.

**Misura** (13 teste). Barba piu' scura sotto che sopra: mediana 19,9 % → 4,1 %, peggiore 6,2 %. Le teste con la barba rada (oltre il 78 % della luce della pelle) non si contano: li' il ritocco si ferma apposta e un piccolo stacco resta (12 % sulla 958, prima 16,5 %).

**Guardiano.** `npm run barba-angolo-2824` (due bracci), nella riga di src/16.

**Prove verdi sulla versione finale (2823 + 2824).** barba-angolo-2824, basetta-rasati-2823, barba-collo-2768, attaccatura-tinta-2767, rasati-uniformi-2766, raccolti-2765, chioma-piena-2738, barba-bordo-2161, mandibola-2160, barba-589, barba-2231, basetta-620, basetta-2359, pizzetto-667, guance-2159, stacco-guancia-2503, rasati-2112, rasati-2309, ombra-2310, tempia-rasati-2311, fronte-rasati-2312, orecchio-2360, tempia-pelle-2361, aloni-guancia-2362, fronte-pulita-2504, visi-493, viso-intero-2622, viso-impegni-2663, neutro-2196, pelle-1043, capelli-2230 (cinque scene), capelli-parata-1029, teste-470 (verde e bracci 474, 478), teste-568, teste-502, mappa-unica.

**Instabili.** viso-impegni-2663 e pelle-1043 (spot 6,1 contro 6) rossi girati in coppia, verdi rifatti da soli.

**Non girate.** Gate completo, partita-vera, sentinelle, spalle-146, pelle-240, attaccatura-414, braccio 488 di teste-470 e le prove sui soli capelli lunghi (ciocche-2764, cucitura-2741, ricci-luce-2740, ciuffo-nodo-2739, fronte-liscia-2737): al treno.
