# Giro 1489 (PO-1731) — salvezza-394 rossa solo su GitHub: sbagliava la misura, non il gioco

**Cosa faceva rosso.** Sul treno (job 158372236282, punta c39b6570) l'unico controllo rosso era «verde 6 SCENA»:
`piedi {"max":1.51,"n":1}`. Sul banco la stessa scena da' 0,13-0,16 con n 0, sia sulla punta sia sul ramo.

**Causa misurata.** Il testimone dei piedi (`terra()`, src/16, scene delle cerimonie) divide la correzione della quota per il
tempo d'ORA fra due fotogrammi. Ma il controllo gira col passo fisso di scena (`__CPM_PASSO854` = 0,05 s a fotogramma, giro 1375):
la scena avanza sempre di 0,05 s, qualunque sia l'orologio. Quindi il numero misurava la velocita' della macchina:
fotogrammi brevi (runner di GitHub) = velocita' alta. Con la CPU rallentata 6 volte la vecchia misura passa da 0,15 a 0,12,
cioe' cambia del 20% sulla stessa scena.

**Correzione (solo la misura, il gioco non cambia).** Col passo fisso attivo si divide per il passo di scena; nel gioco vero
(senza passo fisso) resta l'orologio. Misurato: 0,50 a velocita' normale e 0,51 rallentata (scarto 2%), sempre sotto 1,5.
Rosso `__CPM_NO_G1489` = misura sull'orologio.

**Guardiano** `npm run piedi-1489`: gira salvezza-394 quattro volte (normale/rallentata 6×, misura nuova/vecchia):
verde se la misura nuova ha scarto <= 15% e n 0, e la vecchia si separa (> 15%). Esito: VERDE (2% contro 20%).
`salvezza-394.mjs` accetta `CPM_LENTO1489=<n>` (CPU rallentata dal banco) e `CPM_NO_G1489=1`.

**Prove.** salvezza-394, piedi-1489, festa-387, festa-882, gavettone-931, gesti-884, fascia-434 (al secondo giro: il primo si
era fermato su un clic coperto dalla finestra «Il Sorpasso», non sui piedi): tutte 0.

⚠️ Non sono riuscito a far salire la vecchia misura a 1,51 sul banco (rallentare la CPU la abbassa). Che la causa sia questa lo
dice il conto, non una riproduzione: se il treno la rivede rossa con la misura nuova, va riaperta.
