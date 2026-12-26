# Giro 2768 · PO-2995 — la barba segue la mandibola, il collo resta pulito

**Difetto.** Di lato la barba finiva in una macchia scura sotto l'orecchio, dipinta sul collo.

**Causa.** La cucitura sotto il mento portava la barba sui lati del collo fino a 80 gradi, con lo scuro del contorno del mento in ombra.

**Correzione** (src/16, `_g2768()`). L'orlo basso della barba sale prima, lungo la mandibola; sotto il mento la barba sfuma fra 28 e 56 gradi; fra mento e bocca la luce non scende sotto quella della barba all'altezza della bocca. Nessun conto in piu' per fotogramma: cambia solo la preparazione della testa. Interruttore `window.__CPM_NO_G2768`.

**Nello stesso giro.** Ritocco del 2766: la grana dei capelli rasati e' piu' fine (rumore di luce da 0,05 a 0,022 e sale e pepe uniforme), perche' la figurina 990 di lato era ancora a chiazze. Non dipende dall'interruttore del 2768.

**Misura** (17 teste con la barba, texel scuri sul lato del collo): mediana 39,4 % → 0,5 %, peggiore 45,2 % → 1,3 %. La barba davanti resta: luce 0,49 della pelle (prima 0,45).

**Guardiano.** `npm run barba-collo-2768` (~20 s, due bracci), nella riga di src/16.

**Prove verdi.** rasati-uniformi-2766, attaccatura-tinta-2767, raccolti-2765, chioma-piena-2738, barba-589, barba-2231, barba-bordo-2161, mandibola-2160, basetta-620, basetta-2359, pizzetto-667, rasati-2112, rasati-2309, ombra-2310, tempia-rasati-2311, fronte-rasati-2312, fronte-pulita-2504, guance-2159, aloni-guancia-2362, tempia-pelle-2361, stacco-guancia-2503, orecchio-2360, visi-493, viso-intero-2622, viso-impegni-2663, neutro-2196, pelle-1043, capelli-2230 (cinque scene), capelli-parata-1029, teste-470 (verde e bracci 474, 478, 488), teste-568, teste-502, mappa-unica.

**Non girate.** Gate completo, partita-vera, sentinelle, spalle-146, pelle-240, attaccatura-414 e le prove sui soli capelli lunghi (ciocche-2764, cucitura-2741, ricci-luce-2740, ciuffo-nodo-2739, fronte-liscia-2737): al treno.

**Resta.** Un'ombra scura sottile sotto l'angolo della mandibola e una macchiolina in cima alla basetta, accanto all'orecchio.

Foto: `giro2768-prima-dopo.jpg`.
