# Giro 3715 · PO-3942: la cena del presidente è pronta a campionato finito

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Sintomo.** Robot al ritmo di una persona (processore a metà, telefono da 4 GB, `save-1541-sett35`): a campionato finito «Vai alla cena» si apriva dopo 5,3 s.

**Causa.** La riunione tecnica di una partita già giocata restava pronta fino alla fine della stagione e teneva uno dei due posti. L'altro lo prendeva il gala, che però si vede dopo «Chiudi la stagione».

**Correzione.**
- src/18: la riunione che non serve più se ne va dopo 1,5 s di Home.
- src/16: con almeno due posti (da 4 GB) prima si monta la cena, che ha il tasto sulla Home, poi il gala o la parata. Attesa massima 20 s. Con un posto solo resta il giro 3689.
- Rosso `__CPM_NO_G3715`.

**Guardiano** `npm run cena-prima-3715` (carriera vera a campionato finito, 4 GB, processore a metà):

| | prima | dopo |
|---|---|---|
| cena pronta dopo l'arrivo in Home | mai | 7,4 s |
| riunione vecchia | tiene il posto | andata via |
| gala | pronto | pronto, dopo la cena |

**Rimisura col robot**, stessa carriera e stesso ritmo: dal tocco alla cena 5,3 → 0,47 s; chiusa la cena il gala era già pronto.

**Costo.** Chi salta la cena e chiude subito la stagione trova il gala cominciato più tardi.

**Non girati:** gate completo, partita-vera, sentinelle, career-critical (li fa il treno). Tempo sul telefono vero non misurato.
