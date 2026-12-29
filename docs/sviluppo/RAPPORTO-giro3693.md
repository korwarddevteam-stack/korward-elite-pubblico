# Giro 3693 · PO-3920 · la serata di presentazione non perde il posto per l'intervista della settimana

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Misura.** Robot censo-3559 su save-2521-690-pro-sett40 (CPU x2), fine stagione e stagione nuova: serata di presentazione aperta fredda, 5,59 s. Al suo turno i due posti erano occupati da conferenza d'apertura e intervista della settimana (`zona`).

**Causa.** In settimana 1 l'intervista viene solo dopo i passi di «Avvia Stagione». Il giro 3502 la fermava col ritiro da fare; finito il ritiro si preparava lo stesso, pronta e inutile, e la serata restava in fila.

**Correzione.** src/18, `ape3693`: in settimana 1 l'intervista non si prepara finché resta un passo d'apertura. Finiti i passi si prepara come sempre. Rosso `window.__CPM_NO_G3693`.

**Guardiano.** `npm run pronta-3693`: conferenza e serata pronte insieme in 17,4 s dalla Home (CPU x2), intervista dopo; col rosso dopo 40 s la serata è ancora in fila.

**Non misurato.** Telefono vero. Non girati: gate completo, partita-vera, mappa intera.
