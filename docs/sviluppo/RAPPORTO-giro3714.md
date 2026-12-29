# Giro 3714 · PO-3941: l'intervista della settimana passa prima dell'ufficio

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Sintomo.** Robot al ritmo di una persona (processore a metà, telefono da 4 GB, `save-194-primavera-w38`), prima settimana nel club nuovo: toccando «Vivi la Settimana» la zona mista si apriva dopo 2,6 s.

**Causa.** I due posti per le scene pronte erano presi da sala stampa e ufficio del mister. L'intervista della settimana accettava solo un posto libero, quindi non si preparava mai, anche se si vede per prima.

**Correzione** (src/16). Con almeno due posti (da 4 GB) l'ufficio cede il posto all'intervista sorteggiata e si rimonta sotto l'intervista mentre la si guarda. Finché l'intervista aspetta, l'ufficio non la butta. Con un posto solo non cambia niente. Rosso `__CPM_NO_G3714`.

**Guardiano** `npm run zona-ufficio-3714` (funzioni vere, 4 GB dichiarati):

| | prima | dopo |
|---|---|---|
| zona mista quando si tocca | fredda | pronta |
| sala stampa | pronta | pronta |
| ufficio | pronto | in fila, pronto di nuovo sotto l'intervista |

Ogni scena si monta una volta sola: la prima stesura faceva rimpiazzare zona e ufficio a vicenda (26 e 35 montaggi) e il guardiano lo ha visto.

**Provato e tolto.** L'arrivo nel club nuovo (7,6 s in una corsa del robot col processore a un quarto) sembrava rallentato dalla scena di una scelta montata sotto: impedendolo i tempi restano uguali (1,62 s contro 1,57), quindi la modifica non c'è. La scena della scelta che non si apriva dopo il trasferimento non è un difetto: aspettava la risposta alla finestra «Il rivale in casa».

**Unione** della 809: il 3695 (la sala della presentazione resta pronta quando arriva la scelta) e il mio 3712 convivono, tutti e due i guardiani verdi.

**Non girati:** gate completo, partita-vera, sentinelle, career-critical (li fa il treno). Tempo sul telefono vero non misurato.
