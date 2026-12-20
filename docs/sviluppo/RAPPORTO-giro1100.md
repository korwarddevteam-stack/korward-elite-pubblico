# Rapporto giro 1100 · PO-1330 (numeri provvisori)

Richiesta di Antonio, 20/12 23:14: «Ottimizza / migliora il vai al prossimo momento!»
(seguito di 19/12 «deve fare tutto da solo… fermarsi veramente quando ne vale la pena»).

## Misura prima
La sonda `misura-1060.mjs` girava sul banco (`?cpmtest=1`), dove i riquadri della Home con una scelta restano
riquadri. Sul telefono quegli stessi riquadri diventano FINESTRE (`_pop224`) e ognuna fermava la corsa
(«scelta da fare · finestra pop224»). Con `CPM_FLAG660=__CPM_POP224` (= come sul telefono), FC Alanya, da W2,
una stagione: **18 fermate** a stagione per entrambi i nomi, di cui **12-13 finestre della Home**:
vita privata, spogliatoio (episodi 1-4, la cena), «La tua storia», esonero, il progetto del club, sponsor,
il mondo fuori, cessione del compagno. Più «💬 Il mister ti cerca» (colloquio).

## Cosa cambia (src/18-career-app.jsx, regola delle finestre col velo della corsa)
- Una finestra `pop224` o una finestra senza nome (`finestra-corpo`, es. «Il mister ti cerca») in primo piano
  durante la corsa: la corsa tocca un tasto della finestra e va avanti. Tasto scelto col seme
  (nome+stagione+settimana+titolo, come `_pick660`); per il colloquio col mister il primo tasto (tono positivo,
  come le interviste). La scelta va nel riepilogo «Scelte fatte da solo».
- Restano FERME le finestre su procuratore, contratto, rinnovo, trasferimento, offerte di mercato, clausole
  (`_FERMA1100`). Una finestra che dopo 3 tocchi non si chiude ferma la corsa come prima.
- Il testimone delle fermate dice anche il titolo delle finestre `pop224`.
- Rosso `window.__CPM_NO_G1100` = comportamento di prima.

## Misura dopo (stessa sonda, stesso salvataggio)
Marco Sonda 18 → **6** fermate, Antonio Prova 18 → **7**: restano partite decisive (rivale, salvezza, finale),
mercato, fine stagione.

## Non toccato
- Velocità della corsa: il lavoro sulle prestazioni (giro 1071 provvisorio) porta il passo a 220 ms anche sul telefono.
- Etichetta «Prossima» («Scontro diretto»/«Scontro al vertice»): descrive la partita, non ferma la corsa.
- Avviso social «Partita importante»: già cambiato dal giro 1310 (post per i seguaci), non legato alla corsa.
- Anteprima del tasto: usa già la regola della corsa (`_chiave165`, pezzo 3 del giro 1060).

## Guardiani
- Nuovo `npm run salto-1100` (verde + rosso `__CPM_NO_G1100`): A finestra della Home a W3, B «Il mister ti cerca».
  Verde: entrambe scelte dalla corsa, prima fermata w12 (partita chiave). Rosso: fermate w3 e w5 come prima.
- `momento-165`: il controllo del rinnovo guarda che la seconda corsa si sia fermata (`LW`), perché ora arriva
  fino al richiamo del rinnovo della W33 che il filtro della stessa settimana toglie.
- Verdi: salto-1100, salto-1060, salto-660, salta-163, momento-165, momento-165b, momento-173, momento-185,
  gioca-188, rinnovo-354, agente-198, ferma-salto, popup-224, test:logic, mappa-unica.
- Non girati qui: gate completo e partita-vera (la modifica non tocca partita né motore).

Voce nuova: nessuna.
