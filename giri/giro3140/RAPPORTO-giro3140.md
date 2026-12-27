# Giro 3140 · PO-3367 — da dove vengono i ~100 MB in più di memoria-938

Solo misura, nessun codice. Voce proposta dal coordinatore il 27/12 dopo il giro 3091 (tetto 400 → 470).

## Risposta breve

Non è una perdita. La memoria in più cresce **già alla prima partita** e si ferma: la portano funzioni
entrate fra il 23/12 e il 25/12 (codice più grande, teste in cache più pesanti, più gesti nel mixer,
scritte delle maglie). Il numero di scene, oggetti 3D, trame e tele resta lo stesso.

## Misure (banco, Chromium 158, `memoria-275.mjs`, disco volti spento come il 12/12)

Ogni versione con i suoi modelli dell'epoca (repo asset: ae72145 per la 368, 121c7e3 fino alla 672, d2d36d9 dopo).

| Versione | Data | heap dopo GC, avvio 1ª partita | memoria-938 (3ª partita) |
|---|---|---|---|
| 7.999.368 | 15/12 | 263 / 261 MB | 324 / 326 MB |
| 7.999.494 | 21/12 | 253 MB | 321 MB |
| 7.999.573 | 22/12 | 249 MB | — |
| 7.999.647 | 23/12 | 265 / 264 MB | — |
| 7.999.672 | 24/12 | 298 MB | — |
| 7.999.692 | 24/12 | 322 MB | — |
| 7.999.720 | 25/12 | 355 / 343 MB | — |
| 7.999.720 con i modelli del 21/12 | — | 354 MB | — |
| 7.999.754 (main) | 26/12 | 341 MB | 415 MB |

Una corsa per punto (due dove ce ne sono due), rumore del banco ±25 MB: la salita è graduale
(265 → 298 → 322 → 355), non un salto solo. I modelli non c'entrano: la 720 coi modelli del 21/12 dà lo stesso numero.
Conteggi della sonda all'avvio della 1ª partita uguali fra 573 e 720 (O3D 15.869/15.676, Mesh 2.602/2.570,
Tex 355/364, Canvas 214/189, Scene 1).

⚠️ Sulla 720 la 2ª partita tiene ancora la scena della 1ª (avvio-2 senza agganci 593 MB contro 319 della 647):
è il difetto chiuso poi dal giro 2482. Per questo il confronto per tipo è fatto fra 368 e 754, dove la scena non c'è.

## Istantanea della memoria, 368 contro 754, avvio della 3ª partita senza agganci

Somma delle dimensioni proprie: 347 MB contro 455 MB (+108). Le voci che crescono:

| Voce | 368 | 754 | Differenza | Cos'è |
|---|---|---|---|---|
| Testo del gioco (stringhe esterne) | ~17 MB | 29 MB | +12 | il sorgente della pagina è più lungo |
| Codice compilato | | | +10 | più funzioni |
| Teste in cache (`TESTE470.rit`: ps/val/cap/val2/d) | 5 teste, ~26 MB | 7 teste, ~34 MB | +8 | più teste tenute all'istante della foto |
| `cov8` delle teste | 2,4 MB | 10,2 MB | +8 | una copertura 512×512 per testa (giro 3092) |
| Trame volto `mk496` con i pixel in memoria | ~1,4 MB | ~8,8 MB | +7 | ogni testa tiene anche i dati della sua trama |
| Scritte delle maglie (`_sc1742`, `t1742`, trame 124) | 0 | ~6,7 MB | +7 | giro 1742, tenute dalla cache dei materiali delle maglie |
| Gesti del mixer (interpolanti `_interpolants`, campioni) | | | ~+18 | più azioni per mixer (gesti di tutti i 22, esultanze, tunnel) |
| Geometrie `_d1072t` (Float64) | 0 | 3,7 MB | +4 | |
| Resto (oggetti piccoli) | | | ~+10 | |

⚠️ La foto della 754 cade mentre una testa è in cottura (`_cuoci470g`, ~6 MB di lavoro che poi si libera):
una parte della voce «teste» è di passaggio.

## Cosa ne segue

- Il tetto 470 del giro 3091 ora è spiegato: la crescita è il peso di funzioni nuove, limitato e fermo dopo la 3ª
  partita (giro 3091: la 4ª non cresce).
- Non propongo correzioni in questo giro. Se si vuole recuperare memoria, i candidati in ordine di peso sono:
  1. i gesti del mixer (~18 MB): azioni create per corpo anche se non si suonano;
  2. le teste (cov8 + pixel della trama `mk496`, ~15 MB su 32 teste): tenere i pixel solo dove servono;
  3. le scritte delle maglie (~7 MB).
  Ognuno va misurato con un suo guardiano prima di toccarlo; il disegno dei corpi non si tocca.
- Non confermato sul telefono.

## Sonde

`/mnt/project-files/misure/giro3140/`: `agg2.mjs` (somma per tipo di un `.heapsnapshot`), `buf3140.mjs` (memoria dei
buffer per catena di chi li tiene), `cls3140.mjs` (stessa cosa per una classe: `node cls3140.mjs foto.heapsnapshot qo`),
più i due riepiloghi per tipo. Foto prese con `CPM_PARTITE275=3 CPM_VIAHOOK275=1 CPM_SNAP275=<file> node memoria-275.mjs`.
