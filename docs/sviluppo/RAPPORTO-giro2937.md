# Giro 2937 · PO-3164 — Biondi e rossi col colore della figurina

Richiesta: «Cura tutte le scene 3d» (Antonio, 25/12).

**Difetto:** nelle scene fuori partita i capelli biondi e castani uscivano grigio-castani e i rossi scuri. La correzione di luce per scena (`C2230`) è la stessa per tutti i capelli, ma la resa dei colori esagera i contrasti di tinta: una chioma neutra esce con una punta di blu, una bionda perde il giallo.

**Cosa cambia** (`src/16`, `_tinta2937`): la correzione della scena dipende dal colore dei capelli di quella persona. Meno blu ai meno saturi, più luce ai chiari. Solo un numero passato allo shader che c'è già: niente cottura, niente programmi in più, partita non toccata. Medico, presidente, mister, giornalisti, tifosi e fisioterapista restano come prima. Rosso `__CPM_NO_G2937`.

**Misura** (`npm run biondi-2937`, testa vista dall'alto nello spot; tinta = rosso/blu del gioco diviso quello della figurina):

| figurina | tinta prima | dopo | luce prima | dopo |
|---|---|---|---|---|
| 497 biondo | 0,79 | 0,89 | 1,17 | 1,32 |
| 200 biondo | 0,82 | 0,93 | 1,10 | 1,27 |
| 42 castano | 0,80 | 0,96 | 1,04 | 1,00 |
| 858 castano | 0,73 | 0,95 | 1,00 | 0,92 |
| 824 rosso | 1,14 | 1,07 | 1,00 | 1,18 |

Il rosso/verde dei biondi è 1,31-1,34; nei ciuffi illuminati delle due figurine è 1,29-1,31.

**Controllo adattato:** `raccolti-chiari-2936` era diventato rosso perché il suo braccio di prova non separava più: misura quanto l'arancione spicca sulla chioma, e una chioma più calda lo copre. I suoi due bracci ora usano la tinta di prima; soglie invariate, braccio rosso rifatto (6,45 % contro 0,12 %).

**Verdi:** biondi-2937, capelli-2230 (dodici scene, dominante fra 0,75 e 1,48, limite 0,6-1,6), ciuffo-nodo-2739, ciocche-2764, raccolti-2765, raccolti-chiari-2936, crespi-2935, capelli-luce-2929, capelli-medico-2853, ricci-luce-2740, riccioli-1841, capelli-serata-2898, barba-2231, viso-intero-2622, pelle-1043, viso-impegni-2663, persone-1902 (infermeria e fisio), teste-502, mappa-unica. `capelli-parata-1029` rosso una volta sul braccio di prova (la parata aveva caricato in tempo solo parte delle trame), verde da solo.

**Rosso come prima:** programmi-2194.

**Non girati:** gate completo, partita-vera, budget-1631, sentinelle, attaccatura-414.
