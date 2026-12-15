# Giro 990 · PO-941 · la coppa della parata del titolo e' oro, non crema

**Voce nuova:** nessuna.

**Difetto (giro 705, voce aperta):** nella parata del titolo la coppa appare color crema invece che oro.

**Causa misurata:** il materiale `gold` (src/16, scena della parata) era scritto per luce x1 (`0xffdf6b` + emissivo `0xb98a14`); la parata
moltiplica le luci per 4 (`LUCE178.parata`) e in piu' c'e' una lampada calda agganciata alla coppa: verde e blu saturano verso il bianco.
Saturazione mediana dei pixel della sola coppa (foto 412x915, corpi accesi): **0,15-0,18** (crema).

**Correzione:** come per livrea e folla (giri 192/705) la tinta si scrive in lineare e scalata per la luce (`#f2c63a` ×0,55, emissivo
`#7a5a08` ×0,4) e la lampada della coppa scende da 1,15 a 0,5. Fatta in prove: con un oro piu' scuro la coppa veniva marrone (sat 0,30), con
`#e8a800` arancio (0,96); la scelta finale e' un giallo-oro (0,86).

**Prima/dopo:** [`giro990-coppa-prima-dopo.png`](giro990-coppa-prima-dopo.png) (sinistra prima, destra dopo).

**Guardiano:** `npm run coppa-oro-941` — misura sui pixel della sola coppa (foto con e senza coppa, differenza) la saturazione mediana; verde
0,86 (soglia 0,45), rosso `__CPM_NO_G941` 0,15-0,18.

**Non-regressione:** `parata-705` verde. `parata-legibility` resta rosso come prima del giro (luminosita' 61,3 contro soglia 64; il giro 747 la
misurava 59,7: il giro non la peggiora). Non girati: griglia-mobile, design-system, career-critical, test:logic, save-compat, catena completa
(le prove lunghe le lascio al treno).

**Non posso confermare:** la resa sul tuo telefono; la foto e' del banco headless.
