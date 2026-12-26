# Giro 2936 · PO-3163 — I capelli chiari non hanno più chiazze color pelle

**Difetto.** Sui biondi coi capelli raccolti c'erano una chiazza chiara sull'attaccatura, con una ciocca scura isolata, e macchie arancioni sulla cima (figurina 497). Sui corti mossi rossi, scarabocchi scuri e arancioni davanti (824).

**Due cause.**
1. Lo shader della testa sceglie fra tinta della pelle e tinta dei capelli dalla luce del punto: su un biondo bastava una ciocca più chiara della media per prendere la tinta della pelle.
2. I riflessi e la pelle della figurina venivano cotti sull'attaccatura così com'erano.

**Cosa cambia** (`src/16`): dentro la chioma la soglia si sposta (`uS2936`, tutte le classi tranne i rasati); nelle classi L (raccolti) e K (corti mossi) la cottura stringe quei punti attorno al colore dei capelli, o del ciuffo dove c'è (`G2936`). Nessun programma grafico in più. Rosso `__CPM_NO_G2936`.

**Misura** (`npm run raccolti-chiari-2936`): macchie in cima sulla 497 da circa 7 % a 0,1 %; punti cotti fuori colore 2,02 → 0,23 % (497), 1,74 → 0,49 % (200), 4,89 → 0,91 % (824). Luce media della chioma entro il 3 %.

**Trovato dai controlli e corretto:** `ciuffo-nodo-2739` rosso sulla figurina 803 (stringevo verso il colore della chioma e non del ciuffo).

**Controllo riparato:** `riccioli-1841` era rosso anche senza questo giro, dalla luce sui capelli del 2929: misurava anche le ciocche lisce. Ora guarda solo i riccioli, soglie invariate, braccio rosso rifatto (0,07 e 0,06).

**Verdi sulla versione finale:** raccolti-chiari-2936, ciuffo-nodo-2739, teste-470 (braccio verde), crespi-2935, visi-493, attaccatura-tinta-2767, chioma-piena-2738, fronte-liscia-2737, fronte-pulita-2504, teste-568, capelli-luce-2929, ciocche-2764.

**Verdi prima dell'ultimo ritocco** (che tocca solo i corti mossi col ciuffo), non rifatti: teste-502, capelli-2230, riccioli-1841, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, barba-2231, neutro-2196, rasati-2309, ombra-2310, tempia-rasati-2311, fronte-rasati-2312, tempia-curva-2358, basetta-2359, orecchio-2360, tempia-pelle-2361, aloni-guancia-2362, stacco-guancia-2503, barba-angolo-2824, basetta-rasati-2823, barba-collo-2768, rasati-uniformi-2766, raccolti-2765, cucitura-2741, ricci-luce-2740, capelli-medico-2853, capelli-serata-2898, capelli-parata-1029, viso-intero-2622.

**Rosso come prima:** programmi-2194 (64 contro 68).

**Non girati:** gate completo, partita-vera, budget-1631, sentinelle, attaccatura-414, pelle-1043, viso-impegni-2663.
