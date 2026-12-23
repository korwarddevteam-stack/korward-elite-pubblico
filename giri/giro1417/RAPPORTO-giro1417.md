# Giro 1417 · PO-1644 — i modelli 3D restano sul telefono anche dopo un aggiornamento

**Voce (coordinatore 23/12, sulla segnalazione di Antonio dei corpi di riserva):** capire se i modelli già scaricati restano sul
telefono fra un avvio e l'altro e dopo un aggiornamento, e fare in modo che i corpi di riserva si vedano solo quando non c'è altra scelta.

## Misura (prima)
- `sw.js` teneva tutto in `korward-<versione>`; all'attivazione di una versione nuova cancellava ogni altra cache. Con tre
  aggiornamenti al giorno, i corpi 3D (decine di MB) uscivano dalla cache del service worker a ogni versione.
- La cache del browser non copre il buco: il sito risponde `cache-control: public, max-age=0, must-revalidate`, quindi senza rete
  (o con la rete che non risponde) il file non si può usare.
- Guardiano sul `sw.js` della base: dopo l'aggiornamento A→B, senza rete, il modello **non si legge** («Failed to fetch»), cache
  rimaste `["korward-B"]`.

## Cosa cambia (solo `sw.js`)
- I file sotto `assets/` vanno in una cache stabile `korward-modelli-1`, che l'attivazione di una versione nuova **non cancella**.
- Con la rete resta network-first: si vede sempre il file pubblicato, e la copia si aggiorna.
- Se la rete non dà risposta entro 6 s e la copia c'è, si usa la copia (la rete intanto finisce e la aggiorna). Senza rete, la copia.
- Il precaricamento in sottofondo (messaggio `cpm-cache`, giro 1070) mette i file di `assets/` nella stessa cache stabile.
- Pagina, script e il resto: come prima (cache della versione).
- Disegno e movimenti: niente di cambiato.

## Guardiano `npm run sw-modelli-1417` (statico sul service worker vero, ~15 s)
Server minimo con `sw.js` vero e un modello finto: 1) lettura con la rete; 2) aggiornamento `?v=A` → `?v=B`; 3) senza rete il
modello si legge con gli stessi byte; 4) rete che tace: copia in 6,0 s; 5) con la rete torna il file pubblicato nuovo.
Verde: 5/5 (cache `korward-modelli-1` + `korward-B`). Rosso `CPM_ROSSO1417=1` = `sw.js` della base 7247269a: ✗ al passo 3.

**Altri controlli (riga MAPPA di `sw.js`):** avvio-1070 verde (verde + rosso), avviso-923 verde (tre bracci), sw-cache-120 verde
(dist-web: seconda e terza apertura senza rete montano, 0 richieste fallite), mappa-unica verde.

**Spazio sul telefono:** stessi URL sovrascritti, la cache non cresce con le versioni; un file tolto dal gioco resta finché non si
cambia il nome della cache (`korward-modelli-2`).
