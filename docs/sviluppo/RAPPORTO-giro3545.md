# Giri 3545-3547 (PO-3772, PO-3773, PO-3774): parata pronta anche senza podio, e il pullman del colore giusto

**Richiesta (Antonio, 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## 3545 · Campione senza podio
**Causa.** La parata si prepara durante il gala dei premi (giro 3441). Chi vince il campionato ma non è sul podio di nessun premio il gala non lo vede (giro 2992): passava dalla Home alla parata, che si montava solo allora. Intanto dietro la Home si preparava il gala, che non sarebbe comparso.
**Correzione.** I premi dipendono solo dai dati della stagione, senza sorteggi: a campionato finito la Home sa già se ci sarà il gala. Se non c'è, prepara la parata al suo posto.
**Misura** (banco, processore a metà velocità, scheda grafica simulata; telefono vero mai misurato): dal tocco su «Chiudi la stagione» alla parata **19,68 → 0,47 s**. La preparazione dietro la Home dura circa 25 s sul banco: chi tocca prima aspetta quello che resta.

## 3546 · Il colore convertito due volte
**Trovato guardando le foto del 3545.** Nelle scene preparate dietro la schermata la carrozzeria del pullman era blu quasi nera (000006 invece di 01042a).
**Causa misurata.** L'anti-sfarfallio (`_antiZ1241`) copia il materiale degli oggetti sovrapposti; Three non copia lo shader proprio del materiale, e da quello la conversione dei colori capiva di non doverlo toccare. Se la copia nasce prima del primo disegno, il colore si converte una seconda volta. Riguarda ogni scena preparata in anticipo, quindi probabilmente anche la parata dopo il gala già online dal 3441 (non misurata).
**Correzione.** `_copia3546`: la copia si porta dietro il segno «già convertito». Nelle scene aperte normalmente non cambia nulla: la tinta è la stessa di prima.

## 3547 · Chi salta il gala in fretta
**Causa.** Col podio il gala si apre subito (giro 3466), ma la parata cominciava a prepararsi solo dietro il gala: chi lo saltava appena visto aspettava tutto il montaggio.
**Correzione.** Quando il gala è pronto e la Home è ancora davanti, si prepara anche la parata. Solo se il telefono dichiara 6 GB o più: sotto resta com'era.
**Misura** (stesso banco): dal tocco che apre la parata **20,16 → 0,55 s**. Servono circa 38 s di Home per averle pronte tutte e due; chi chiude prima la stagione guadagna meno o niente. Memoria JavaScript nella Home con tutte e due in attesa: 213 MB contro 157 col solo gala (una lettura ciascuna, senza pulizia forzata), liberata quando le scene si chiudono.

## Controlli
`pronta-3547` (e `:rosso` = `__CPM_NO_G3547`): stesse parti, caso col podio e gala saltato subito. Vicini verdi: pronta-3441, pronta-3466, stagione-2992 (braccio rosso compreso), lampeggi-1241 (nessuna faccia che lampeggia nelle scene provate), mappa-unica.

`pronta-3545` (verde; `:rosso` = `__CPM_NO_G3545`; `:colore` = `__CPM_NO_G3546`). Parti: tempo, copia invisibile e non toccabile, corpi e volti, niente resti, col podio si prepara il gala, tinta della carrozzeria.

## Non risolto qui
Sul tetto si vedono 3-5 compagni su 17 finché i volti degli altri non sono pronti (regola del giro 3397), anche senza questi giri. La prende il thread dei volti, giro 3527.

**Non girati:** gate completo, partita-vera, memoria-2483 parte A, mappa intera.
