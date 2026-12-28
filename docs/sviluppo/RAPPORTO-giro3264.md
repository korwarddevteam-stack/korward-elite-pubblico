# Giro 3264 (PO-3491) — Il colpo di testa «in corsa» è uno stacco vero

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto**: partita vera, seme 439 hl 2, «Stacco in corsa potente», gol. Il pallone arrivava a 1,33-1,45 (altezza del petto) e i piedi dell'eroe si alzavano di 8 cm: un gol di testa in cui la testa non toccava il pallone. Quota pensata per un tuffo, ma i corpi di oggi non hanno una clip di tuffo. Il giro 2698 lo aveva corretto solo sui calci d'angolo.

**Correzione**: `_angolo2698()` (src/11) vale su ogni cross. Src/12, blocco 2191: chi sta davanti si scosta anche se il pallone passa a 2,2 (prima fino a 2). Rosso `__CPM_NO_G3264`.

**Misura** (seme 439 hl 2): colpo a 2,20 invece di 1,45; piedi a 0,60 da terra. Probabilità di riuscita non toccate.

**Guardiano**: `corsa-testa-3264` (partita vera, due bracci).

**Verdi**: corsa-testa-3264, stacco-testa-3201, testa-angolo-2698, testa-fronte-1890, testa-scatti-3148, testa-area-2711, testa-distanza-2931, testa-murata-2933, testa-lontana-2639, tiro-perso-3122, testa-consegna-1282, mappa-unica; testa-libera-2866 sul caso di testa (862:7).

**Controlli adeguati**: testa-consegna-1282 gira col 3200 spento (dal 3200 il pallone a terra ha un'altra firma: la costruzione c'è ma il controllo non la vedeva).

**Non finiti**: testa-libera-2866, caso punizione 861:3: il braccio rosso non separa (il verde è sano, 1,25 u); la modifica riguarda solo i colpi di testa. Non girati: testa-342, prestacco-422, angolo-117, testa-419, testa-569, gate completo.
