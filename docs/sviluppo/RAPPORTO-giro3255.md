# Giro 3255 (PO-3482)

**Richiesta.** Antonio, 27/12 (parole riportate dal coordinatore): «gli highlights secondo me sono ancora migliorabili…». Difetto trovato guardando partite vere, semi 427-429.

**Difetto.** Dopo il calcio, in tre azioni su tre, un avversario in corsa passava dentro l'eroe: 0,55-0,6 u fra le teste (seme 427: 1,16). Due cause: la separazione fra i corpi non conta l'eroe; nel tiro il marcatore veniva disegnato fino a 1,7 u accanto al suo punto vero (giri 2845 e 2848) e a tiro finito ci tornava attraversando l'eroe, l'ultimo metro in un fotogramma.

**Correzione (src/12, rosso `__CPM_NO_G3255`).** Partito il pallone, chi arriverebbe a meno di 1,3 u dall'eroe entro 0,8 s allarga la corsa (al massimo 4 u/s di lato, con salita e discesa graduali). Al calcio il punto vero del marcatore passa sotto il corpo disegnato e riparte da lì.
Ritocco: col giro 3254 il tiro parte prima e lo spazio del giro 2845 non era pronto (1,07 u): si apre a 2,2 u/s invece di 1,2 (1,23 u).

**Misura.** Distanza minima dall'eroe: seme 428 0,62 → 1,23; seme 429 0,59 → 1,24; seme 427 1,16 → 1,27.

**Guardiano.** `npm run largo-eroe-3255` (due scene, verde e rosso).

**Verdi.** spazio-tiro-2845, calcio-scoperto-2848, corsia-tiro-2849, corsia-volo-2864, parata-porta-2206, tiro-perso-3122, tiro-diretto-2542, passaggio-piedi-3253, esultanza-avversari-1414, passaggio-lungo-3168, dopo-passaggio-3204, cross-corsa-3203, mappa-unica, check-src.
