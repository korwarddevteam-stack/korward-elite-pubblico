# Giro 3559 · PO-3786 — Le scene 3D preparate in anticipo fanno la fila

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Difetto misurato
Ogni scena, presa da sola, era già veloce. In una carriera vera, dove più scene si preparano nella stessa settimana, no: il posto d'attesa era uno solo. Chi arrivava dopo buttava la scena che si stava montando; chi trovava occupato rinunciava.
Robot `censo-3559` sulla 796, processore a un quarto, scheda grafica simulata: zona mista buttata dopo 0,6 s e aperta fredda in 6,6 s; riunione toccata a metà in 10,7 s; discorso del presidente mai preparato, 3,6 s.

## Correzione (src/16)
- Se ne monta una alla volta; chi arriva aspetta in fila (`_CODA3559`, al massimo 60 s; svuotata in partita).
- Da 6 GB in su due scene possono restare pronte insieme, sotto una sola (sotto 4 GB la preparazione resta spenta come prima).
- Le scene che si aprono da sole (`_SUB3559`) passano davanti; quella che si stava montando torna in fila.
- Quando si apre una scena, le altre che si stavano montando dietro (`_DIETRO3559`) si fermano e riprendono alla chiusura. Trovato da `pronta-3489` caso K: l'intervista che si montava dietro teneva la scena appena aperta fuori dallo stato «visibile» della sonda.
- `libero()` del giro 3526 usa la stessa regola del posto.

Rosso: `window.__CPM_NO_G3559`.

## Controlli
- `fila-3559` (nuovo, cinque casi) verde; `fila-3559:rosso` boccia i casi A e B con le regole di prima.
- `censo-3559` = robot di misura che gioca la carriera e cronometra ogni apertura 3D. Non è un guardiano.
- `pronta-3489`: «F chiusa» conta solo la scena della firma (dopo la chiusura un'altra in fila può ripartire, ed è giusto).
- `pronta-3534` caso A è al limite del tetto sul banco anche senza questo giro: 1,46-1,73 s con, 1,94 s senza (tetto 1,5).

- `pronta-3498`: «D» conta solo le scene del ritiro (a ritiro chiuso un'altra in fila puo' ripartire) e scrive quali altre ci sono.
- Verdi dopo la correzione: 3437, 3466, 3489, 3492, 3498 (due volte), 3504, 3505, 3524, 3547. Anche 3464, 3537 e 3544. Verdi solo prima dell'ultima correzione: 3525, fine-3538.
- Robot sulla 797 con la fila (processore a un quarto, circa 6 minuti): 7 aperture, 5 pronte in 0,44-0,60 s, 2 interviste fredde in 1,86 e 1,44 s.

## Non fatto
Telefono vero non misurato. Gate completo, partita-vera e mappa intera non girati. Una scena toccata entro 1-3 s dall'arrivo nella Home si apre ancora a metà preparazione.
