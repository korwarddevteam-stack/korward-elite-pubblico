# Giro 3676 · PO-3903 · La parata dopo il gala, anche sui telefoni con 2-3 GB

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto.** Con 2-3 GB dichiarati (giro 3658: una sola scena viva) la parata restava in fila finche' il gala era aperto e si montava fredda alla fine della serata.

**Correzione (src/16).** `_SEGUITO3659` dichiara la parata come seguito del gala: si monta sotto la serata che si guarda, come le visite sotto la firma (giro 3659). Da 4 GB in su era gia' cosi'. Interruttore del rosso: `window.__CPM_NO_G3676`.

**Misura (banco, processore x2, telefono finto; telefono vero non misurato).** Con 2 GB, dal tocco alla parata visibile e senza velo: 12,6 s prima (guardando 35 s di serata non si preparava lo stesso), 0,4 s dopo. Serve guardare la serata finche' la parata e' montata, circa 18-20 s sul banco; chi salta prima aspetta il resto (saltando a 14 s: 1,8 s, 4,3 s col banco carico). Con 4 GB: 0,4 s, era gia' a posto. In Home resta viva una scena sola (il gala).

**Guardiano.** `npm run pronta-3676` (caso «poca» di pronta-3545.mjs): rosso che deve fallire solo A, poi verde. Aspetta che la parata sia pronta, non un tempo fisso.

**Girati sul build (3675 + 3676):** pronta-3676, seguito-3659, poca-memoria-3658, pronta-3545, pronta-3547, apertura-stampa-3655, calma-3657, una-alla-volta-3598, pullman-3675, design-system, test:logic, mappa-unica verdi. seguito-3659 rosso una volta (B, 5,4 s) insieme a un altro controllo, verde da solo.
**Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
