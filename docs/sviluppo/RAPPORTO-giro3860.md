# Giro 3860 (PO-4087) · I modelli si leggono a tratti

**Causa (profilo, sito costruito, CPU x4).** Circa un secondo dopo che «Continua» e' apparso, il lettore dei modelli apre `cgtrader-review-lod1-kit-adapter.glb` (33 animazioni, 7.425 tracce) e le costruisce tutte nello stesso compito: 301, 337, 399 e 456 ms di schermata ferma in 4 aperture. Un tocco su «Continua» in quel momento aspettava.

**Correzione (src/11, `_tratti3860` dentro `_carica1552`, la porta di tutti i modelli).** Le animazioni si costruiscono una dopo l'altra e ogni 12 ms il lettore lascia passare tocchi e disegno. I nodi si chiedono subito nell'ordine di prima, perche' da quello dipende l'ordine dei figli nell'albero. Vale per i file con almeno 4 animazioni. Rosso `__CPM_NO_G3860`.

**Dopo.** In quella finestra il compito piu' lungo e' 89-126 ms (2 aperture). Banco, CPU x4: 93 ms contro 213; il modello arriva negli stessi tempi (362-493 ms contro 422-461 in quattro corse).

**Guardiano.** `npm run modelli-3860`: compito piu' lungo, 87 animazioni e 9.427 tracce identiche numero per numero, tempo di arrivo. `CPM_ROSSO=1` fa cadere il primo punto.

**Resta.** 0,16-0,26 s quando la schermata d'avvio scalda in anticipo il salvataggio (giro 3473): voluto, toglie lo stesso tempo dal tocco. Non misurato su un telefono.

# Giro 3861 (PO-4088) · La data del salvataggio senza i dati delle lingue

**Causa.** La prima `toLocaleDateString("it-IT")` della sessione cade nel primo disegno della schermata d'avvio e costa 70 ms (profilo, CPU x4): il browser carica i dati delle lingue.
**Correzione (src/17, `data3861`).** La stessa scritta («30/12/26, 06:51») composta a mano. Rosso `__CPM_NO_G3861`.
**Misura (sito, CPU x4, 6 aperture per parte alternate).** «Continua» visibile a 1,28-1,65 s (media 1,39) prima, 1,13-1,43 s (media 1,25) dopo; primo disegno da 402-465 a 272-420 ms.
**Guardiano.** `npm run data-3861`: 4.084 istanti uguali carattere per carattere, cambi d'ora compresi, e nessuna chiamata alle date delle lingue fino a «Continua».
