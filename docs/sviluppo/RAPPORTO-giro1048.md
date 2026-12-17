# Giro 1048 · PO-1250 — «Migliora esteticamente il tunnel»

Richiesta di Antonio del 17/12 07:56 con la foto dell'ingresso in campo (project-files `giri/giro1048/tunnel-foto-antonio.jpg`).

## Causa misurata

Riprodotto sul percorso vero (salvataggio → partita → ingresso in campo, corpi accesi, telefono 412×915, notte) con la sonda
`tests/visual/misura-1048.mjs`: negli stadi con la tribuna arretrata (stile `telescopico`: comunale, moderno_it, sudamericano,
storico_it, tedesco, spagnolo…) il tratto che porta la bocca fino a bordo campo era **tre scatole**: due pareti grigie piatte
spesse 0,16 (`0x2a2f38`), un tetto piatto e una fascia nel colore del club (src/11, `buildStadium`, blocco del giro 46). Sotto le
luci dello stadio le pareti diventano un blocco grigio uniforme, senza spessore né dettagli: è il «blocco grigio con tettoia
azzurra» della tua foto.

## Cosa cambia (solo grafica, src/11)

Nuova funzione `_tunnel1048` (prima di `buildStadium`), usata al posto delle tre scatole nello stile telescopico:

- **tunnel a soffietto**: 2-4 moduli (uno ogni ~1,7 u) che si allargano di qualche centimetro verso il campo, come i tunnel
  retrattili veri; ogni modulo ha pareti e **volta ribassata** in lamiera chiara, con colore per vertice più scuro in basso
  (dà il contatto col prato senza ombre vere);
- **zoccolo** scuro, **riga nel colore del club** sul fianco, **costole metalliche** agli innesti;
- dentro: una **striscia luminosa** sotto la chiave di volta per modulo e due **battiscopa a LED** nel colore del club schiarito;
- sulla bocca un **portale** nel colore del club con il **bordo interno a LED**.

Peso: nessuna texture, nessun asset, 6 materiali, 55 mesh in tutto (4 moduli + portale). Testimone inerte `window.__CPM_T1048`.
Rosso `window.__CPM_NO_G1048`: torna il tubo di prima.

## Cosa NON cambia

- La bocca (x 0, z -35,9), la larghezza utile (facce interne a ±2,90 come prima), il corridoio scavato e i veli del giro 411,
  le panchine, i cartelloni, il varco.
- Stili `borgo` (pensilina), `arena` (vetro) e `cemento` (bocca nella faccia della tribuna): invariati.
- Etichette `ost245`: pareti, zoccoli, costole e montanti del portale restano etichettati come prima.

## Vincoli rispettati (misurati dal testimone)

| | prima | dopo |
|---|---|---|
| pezzo più avanti (z) | -35,90 | -35,90 (mai oltre la bocca) |
| larghezza dal centro | 3,30 (fascia) | 3,16 |
| altezza | 3,30 | 3,80 (tetto del volume di tunnel-485: 3,9) |
| faccia interna | 2,92 | 2,90 |

Nota: la prima stesura aveva il portale largo fino a 3,30; **tunnel-304 è diventato rosso** (1 sostituzione su 8 con l'eroe dentro
il montante del portale, eroe a x -3,57 · z -35,74). Il portale e lo zoccolo sono stati stretti a 3,16; il guardiano nuovo ora
pretende ≤ 3,16.

## Controlli

- `npm run tunnel-1048` (nuovo): verde (comunale, moderno_it, sudamericano: 4 moduli, 55 pezzi, dentro i vincoli) + rosso visto
  (col rosso il testimone manca e lo stile è il tubo telescopico di prima). Riga nella MAPPA (src/11 e accanto a tunnel-411),
  `npm run mappa-unica` verde.
- `tunnel-285` verde + rosso visto (195 s) · `tunnel-485` verde 10 scenari + rosso 4/4 (755 s) · `tunnel-529` verde + rosso (203 s) ·
  `tunnel-411` verde + rosso (417 s) · `tunnel-245` verde 17 stadi + rossi 245 e 255 visti (921 s) — girati sulla prima stesura
  (portale a 3,30); la versione finale è solo più stretta, facce interne invariate.
- `tunnel-304`: rosso sulla prima stesura (vedi sopra), verde + rosso visto dopo il restringimento; verde (8 uscite, 0 dentro un oggetto) + rosso visto (7 su 8).
- `memoria-938`: verde: heap dopo GC alla 3ª partita 309 MB (budget 400; ultimi valori noti in memoria 322-330 MB). Il tunnel aggiunge 55 mesh e nessuna texture.
- Foto prima/dopo (notte e giorno, comunale e moderno_it): `docs/sviluppo/foto-giro1048/`.

Non girati qui: gate 14/14, catena grafica completa, partita-vera (il treno su Actions).

## Aperto

- Mani e dita: non toccate da questo giro (nessun corpo cambiato).
- Stili arena (vetro) e borgo (pensilina) non ridisegnati: se vuoi, sono il pezzo successivo.
