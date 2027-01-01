# Giro 4119 · PO-4346 — il galà ha ogni anno una sala, una città e parole diverse

Richiesta di Antonio (01/01/2027 02:20 di Roma): «Il galà di fine stagione deve essere sempre un po' diverso, ad esempio location, ospiti o quant'altro, altrimenti diventa ripetitivo.» Alle 12:18 ha scelto «Tutte e quattro» sulla scheda del coordinatore: oggi del galà si fanno **solo la sala e i testi**. Presentatori, palco, luci, ospiti in scena e volti restano come sono e passano a dopo la produzione.

## Causa misurata (main 7c8305b4)
- Il titolo era sempre «La notte del Galà · Stagione N» e non diceva dove si teneva la serata.
- Le quattro frasi dei presentatori erano sempre le stesse, in ogni stagione e per ogni busta: «Chiara Loreti e Tommaso Varesi presentano la serata», «Chiara Loreti apre la prima busta», «Chiara Loreti apre la busta…» e «E il premio va a…».
- Sul palco 3D cambiavano solo il tono oro/platino e un piccolo spostamento di camera, per seme, e potevano ripetersi l'anno dopo. Questo giro non li tocca.

## Cosa cambia (src/16, `serata4119`, `SALE4119`, `FRASI4119`)
- **Sala:** la serata si tiene in una di 8 sale inventate. L'indice avanza di 3 su 8 a ogni stagione, quindi la sala non è mai quella dell'anno prima e in 8 stagioni le sale compaiono tutte.
- **Città:** la città è una di quelle del campionato che il gioco disegna già (`CITTA2508`). Cambia ogni anno, se il campionato ne ha più d'una.
- **Riga sotto il titolo:** «Sala · Città», piccola, solo nell'apertura della serata.
- **Frasi:** ognuna delle quattro frasi ha 4 varianti. Cambiano con la stagione e, per la busta, anche da un premio all'altro, così due buste di fila non dicono la stessa cosa.
- **Stabilità:** tutto dipende solo dal nome del giocatore e dalla stagione. Riaprendo l'app la serata è la stessa, e nel salvataggio non si aggiunge niente.
- **Inglese:** tutte le sale e le frasi nuove sono in `tools/lingua/diz/zz-serata-4119.json`, con `assets/lingua/en.js` ricostruito.
- **Interruttore:** con `window.__CPM_NO_G4119` la serata torna quella di prima.

## Cosa NON cambia
- Chi riceve i premi e come si assegnano (ci lavora il thread «Premiare entrambi a pari merito»).
- Presentatori, palco 3D, luci, ospiti, volti.
- Il percorso vecchio a buste (con il rosso `__CPM_NO_GALA51`).
- La frase «Stasera non sei fra i primi tre».

## Controlli
- **`npm run serata-4119`** (nuovo, nella riga src/16 della MAPPA):
  - verde PASSA: A) 12 stagioni × 3 carriere (Liga Ibérica, campionato italiano, inglese), 0 ripetizioni dall'anno prima, 8/8 sale, stessa risposta a una seconda chiamata; B) dalla stagione 9 alla 10 cambiano sala, apertura e busta; C) a 384 e a 360 px con testo al 130 % la riga sta sullo schermo e non tocca la fascia; D) 0 traduzioni mancanti;
  - rosso `--rosso` CADE come deve.
- **Altri controlli:** mappa-unica verde; design-system OK; test:logic verde; lingua-3410 verde; save-compat 15/15; griglia-mobile 14 schermate × 5 larghezze; career-critical verde; gala-2246 verde e rosso; stagione-2992 verde e rosso.
- **fine-2388:** al primo giro il braccio B («dopo il ritiro la finestra d'apertura riprende») è uscito rosso: riguarda l'apertura di stagione, non il galà. Rifatto, è passato verde, quindi è instabile; il suo braccio rosso non l'ho rigirato.

## Foto
In `/mnt/project-files/giri/4119/`: apertura e busta a 360 e 412 px, ognuna con tre riquadri: prima, dopo alla stagione 9, dopo alla stagione 10.

## Resta aperto (dopo la produzione)
Vedi la memoria `gala-vario-dopo-produzione`:
- allestimenti del palco diversi;
- coppie di presentatori con ritratto proprio, che cambiano ogni 3 stagioni;
- ospiti che consegnano i premi.
