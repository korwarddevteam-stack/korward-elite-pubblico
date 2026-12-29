# Giro 3789 · PO-4016 · le mani sulle gambe costano meno

Antonio, 29/12: «ora spingi sul gioco!».

**Difetto.** Ogni volta che una scena mette qualcuno seduto, `_maniSu1884` (src/16) cerca dove appoggiare le mani sulle cosce e la pagina intanto sta ferma. Il robot l'ha trovato in almeno sei scene.

**Causa.** Tre conti ripetuti: per ogni dito si ripassavano i pesi di tutti i punti del corpo; la quota della coscia guardava nove celle una alla volta; per i polpastrelli, dove serve solo il punto piu' basso, si ordinava l'elenco intero e si ricalcolava tutto il corpo.

**Correzione.** I punti di un dito si cercano fra quelli gia' trovati della sua mano; le nove celle diventano una lista sola, dall'alto in basso; per i polpastrelli si tiene solo il minimo. Stesse formule nello stesso ordine: il risultato e' lo stesso numero, non uno vicino. Rosso `__CPM_NO_G3789`.

**Misure.**
- Sito (`dist-web`), CPU x4, prima persona seduta di ogni apertura, tempo dentro `_maniSu1884` letto col profilo a campioni, aperture alternate: infermeria 189 · 214 · 215 ms -> 142 · 141 · 137; mental coach 172 · 198 -> 137 · 147. Circa 60 ms in meno a persona.
- Stesso corpo, codice gia' caldo, CPU x1: 28 -> 15 ms (guardiano).
- Il blocco piu' lungo di quelle due scene NON cambia (704-848 contro 713-737 ms): e' un altro lavoro. Il guadagno si somma dove ci sono piu' persone sedute; il totale su quelle scene non l'ho misurato.
- Telefono vero non misurato.

**Guardiano.** `npm run mani-3789`: stesso corpo, cinque pose per parte alternate, 1440 cifre su 1440 uguali (nessuna tolleranza) e tempo <= 0,8 volte. Rosso `CPM_ROSSO=1`: cade solo il tempo.

Sonda: `/mnt/project-files/misure/giro3789/_q89.mjs` (va copiata in `tests/visual`, vuole `node tools/build-dist.mjs --web`).
