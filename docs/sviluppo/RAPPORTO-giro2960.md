# Giro 2960 · PO-3187 · Niente lineetta tratteggiata sul collo

- **Richiesta:** «migliora tutti i dettagli 3D» (Antonio).
- **Difetto:** alla firma del contratto, in primo piano, due linee sottili di puntini scuri sotto l'orecchio (tutti gli 8 giocatori fotografati).
- **Causa (misurata):** lungo la piega fra orecchio e collo il modello ha triangolini girati al contrario. La testa si disegna da due lati e per quelli lo shader rovesciava la normale: luce dal lato opposto, punti scuri in fila. Con le sole facce anteriori, o a tinta piatta, le linee spariscono; non sono crepe (fondo magenta: nessun punto magenta) ne' la trama.
- **Correzione:** `_materiale470` (src/16): la normale della testa cotta resta quella della superficie da qualunque lato la si veda. Nessuna faccia tolta, ombre e geometria invariate, nessuna variante di programma in piu'. Rosso `window.__CPM_NO_G2960`.
- **Misura:** punti della testa che cambiano fra disegno a due lati e sole facce anteriori: 4-9 contro 51-82 senza la correzione.
- **Guardiano:** `npm run collo-puntini-2960` (~70 s, tre giocatori, verde + rosso). `braccia-passi-1610.mjs` ha l'opzione `subito`: orologio fermo dal primo fotogramma con un corpo (sotto carico la scena correva via).
- **Prove verdi:** visi-spogliatoio-2939, biondi-2937, raccolti-chiari-2936, crespi-2935, capelli-luce-2929, viso-intero-2622, viso-impegni-2663, neutro-2196, aloni-guancia-2362, tempia-pelle-2361, orecchio-2360, basetta-2359, tempia-curva-2358, barba-angolo-2824, barba-collo-2768, rasati-2309, riccioli-1841, pelle-1043, volti-1029, teste-470 (cinque bracci), teste-568, visi-493, guance-2159, barba-bordo-2161, stacco-guancia-2503, mappa-unica.
- **Balla gia' prima:** barba-2231, braccio rosso a 1,13-1,18 contro il minimo 1,15 (sulla versione senza questa correzione: verde una volta, rosso una volta).
- **Gia' rosso prima:** programmi-2194, stesso numero (64 contro 68: nessun programma in piu').
- **Non girati:** gate completo, partita-vera, sentinelle.
