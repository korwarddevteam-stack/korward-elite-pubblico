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

## Controlli (sopra la 814)
- `mani-svelte-3454` confrontava anche i dati che chi chiede solo il punto piu' basso adesso non riceve: li' si confrontano numero di punti e minimo. Verde: 358 misure, 0 diverse, 557 -> 135 ms.
- Rossi che c'erano gia' sulla 813 senza questo giro (rifatti su un albero della 813): `mano-coscia-3314` (nello spogliatoio polpastrelli fino a 17-19 mm sopra la coscia), `discesa-mani-3488` (numeri identici), `riposo-2287` (una testa scatta di 9,6 gradi).
- `riposo-2287` sulla 814 da' anche mani a 7,9-16,7 cm dal femore; sulla 813 erano 12,0-12,9. Con `__CPM_NO_G3789` acceso i numeri della 814 restano gli stessi: il cambio e' arrivato con la 814, non da qui. Causa non cercata.

# Giro 3790 · PO-4017 · memoria-2483 non scambia per un avanzo una scena preparata

Una scena preparata dietro la Home (giro 3441) e' viva apposta, ma il guardiano la contava come scena finita rimasta in memoria. Provato: dalla Home si prepara la parata -> 1 scena viva, nel registro `_PR3441`; si butta -> 0. Ora quelle scene si leggono dal registro, si contano a parte e si stampano per nome. Verde su due corse intere (scene di troppo 0; 189 e 191 MB dopo la seconda partita). Rosso `CPM_ROSSO=3463`: la scena di troppo resta 1 con nessuna preparata, quindi cade ancora. In una terza corsa, da tre partite, il robot si e' fermato sulla Home alla settimana 10: non so se sia il robot o il gioco, nelle altre non e' successo. Il gioco non e' stato toccato.
Sonda: `/mnt/project-files/misure/giro3789/_pro.mjs`.
