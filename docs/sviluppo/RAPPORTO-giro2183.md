# Giro 2183 · PO-2410 — la vita della tuta non si strappa sui pantaloni

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12). Dove: chi porta la tuta visto da vicino (tifosi agli autografi, medico, mister, compagni in ritiro).

**Sintomo.** Sotto la giacca, su fianchi e inguine, schegge scure e chiare a punta, come stoffa strappata.

**Causa misurata.** Nella tuta la vita sono i calzoncini portati *esattamente* sulla coscia (vertice sul vertice piu' vicino, giro 863): due stoffe nello stesso punto si bucano a vicenda. Il rimedio del giro 1049 (disegnare la vita un poco dietro) lasciava vincere una o l'altra a pezzi.

**Correzione** (interruttore `__CPM_NO_G2183`)
- `src/16`, `calzoncini863` (solo tuta): la vita sta 6 mm fuori dalla coscia fino a quota 0,80 e poi scende dolcemente 10 mm dentro (`_coscia2183`: punto piu' vicino sui triangoli, con luce e pesi delle ossa di quel punto): le due stoffe si incrociano una volta sola.
- `_cima2183`: l'orlo aperto della gamba, coperto dalla vita, rientra e i triangoli tutti sopra 0,82 non si disegnano (qualche triangolo in meno, nessuno in piu').
- `src/12`: vita dello stesso colore e della stessa opacita' dei pantaloni; niente piu' disegno «dietro» dove non serve.

L'abito con la giacca non cambia. Nessun programma grafico nuovo.

**Misura** (`npm run bacino-2183`, tre tifosi da otto lati, a colori pieni): confine fra vita e gambe 5,71 → 2,0 volte la larghezza dei fianchi; pezzi di gamba staccati 1175 → 94-119 punti.

**Guardiano riparato.** `infermiera-1049` ballava gia' prima (braccio rosso caduto 2 volte su 3 senza questo giro): confrontava due foto a 1,5 s l'una dall'altra mentre il medico respira. Ora la scena e' ferma, e si giudica anche lo scambio fra vita e gambe (0 px contro 102-134): tre giri su tre verdi, tre su tre rossi col rimedio spento. Nel braccio rosso si spegne anche il 2183. Soglie vecchie invariate.

**Provati verdi:** bacino-2183, infermiera-1049, tuta-2091, abito-573, abito-581, mister-tuta, tuta-1106, dentino-2162, orlo-1793, mister-583, mappa-unica.
**Rosso:** pantaloni-1717, solo perche' il suo braccio rosso non separa piu' (verde a posto; segnalato rosso anche prima di questo giro da un altro lavoro).
**Non provati:** gate completo, partita-vera, sentinelle, budget-1631 (li fa il treno).

**Resta:** al centro dell'inguine, di tre quarti, un filo chiaro molto sottile, visibile solo schiarendo la foto.
