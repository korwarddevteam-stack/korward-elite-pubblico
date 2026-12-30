# Giro 3720 · PO-3947 · RITIRATO (30/12/2026)

**Idea.** Chi salta l'ingresso in campo non aspetta la compilazione degli oggetti nascosti (fumo, fiato, coriandoli, 22 bambini dell'ingresso): la fa la passata rimandata del giro 2920, a partita in 2D, senza aspettare la scheda grafica.

**Fatto.** I programmi costruiti sotto l'attesa scendevano da 67 a 48 (790 oggetti rimandati).

**Misure** (save-1541, «Salta formazioni e ingresso», coppie alternate, profilo del browser già caldo):

| Processore | con il 3720 | senza | pause oltre 0,45 s nei primi 20 s di partita |
|---|---|---|---|
| normale, 6 coppie | 9,1 s | 8,9 s | nessuna in entrambi |
| 4 volte più lento, 3 coppie buone | 29,4 s | 30,2 s | con: 3 prove su 3 (1,05 · 1,31 · 1,50 s) · senza: 1 su 3 (1,27 s) |

La differenza a x4 è dentro il rumore (prove uguali distano fino a 7 s).

**Perché ritirato.** L'attesa non si accorcia in modo misurabile e la partita parte con più pause. La stima iniziale di 2,4-2,7 s veniva da una singola prova a browser freddo, dove ogni programma sembrava costare molto; a browser caldo quei programmi si rileggono dal disco e non costano quasi nulla.

**Non misurato.** La primissima partita in assoluto (nessun programma sul disco) con coppie alternate senza altri lavori in corso.

**Lezione.** Contare i programmi in meno non basta: conta il tempo a coppie alternate. Nel codice del gioco non resta niente.
