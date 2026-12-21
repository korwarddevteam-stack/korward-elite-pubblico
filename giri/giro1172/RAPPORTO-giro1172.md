# Giro 1172 · PO-1398 — Scuola calcio: un campetto vero

**Richiesta (Antonio, 21/12 14:27):** «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici.»
Quarto pezzo del giro sulle scene 3D fuori partita.

## Cosa si vedeva (a tutto schermo, 412 x 915)
Cielo di un colore solo, quattordici coni verdi piatti al posto degli alberi, un piano grigio mezzo trasparente come recinzione,
prato liscio: il 40% basso del quadro era verde uniforme. Foto: `docs/sviluppo/giro1172/scuola-prima.jpg`.

## Cosa cambia (src/16, `_scuola1172`, rosso `__CPM_NO_G1172`)
- Cielo sfumato (mezza volta davanti alla camera) con tre nuvole nel quadro del telefono.
- Alberi veri: tronco e chioma a otto ciuffi con la trama delle foglie, verdi diversi; seconda fila lontana più spenta; siepe dietro la rete.
  Tutto a istanze (quattro chiamate di disegno per alberi, siepe e pali).
- Rete metallica a maglie con pali e corrimano verdi; lo striscione della scuola resta appeso.
- La casetta della scuola calcio (intonaco, finestre, porta, fascia col colore del club, tettoia) e due pali dei fari.
- Prato: righe del tosaerba, chiazze, erba consumata davanti alla porticina e al centro, linee gessate e area piccola;
  la trama fine dei fili d'erba sta nello STESSO materiale del campo (un secondo strato trasparente costava un terzo dei fotogrammi).
- Attrezzi: scaletta a terra, dischetti, ostacolini, paletti dello slalom (a istanze), sacca dei palloni con la rete, due palloni sparsi,
  panchina con le borse e la cassetta delle borracce.
- Nessuna luce nuova: la compensazione della pelle di «impegno-scuola» resta quella tarata.
Foto dopo: `docs/sviluppo/giro1172/scuola-dopo.jpg`; affiancate: `docs/sviluppo/giro1172/scuola-prima-dopo.jpg`.

## Misure (guardiano `npm run scuola-1172`, due pagine nuove)
| | verde | rosso (campetto di prima) |
|---|---|---|
| oggetti aggiunti | 23 | 0 |
| dettaglio nella fascia degli alberi (righe 22-38%) | 9,55 | 2,17 |
| dettaglio del prato davanti (righe 72-98%) | 10,77 | 0,08 |
| fotogrammi/s sul banco software | 9-10,3 | 14-14,3 |
| texture della scena | 9,24 Mpx | 9,07 Mpx |
| heap dopo due raccolte forzate | 45 MB | 44 MB |
Sul banco il costo era sopra il 35% alla prima stesura: misurato pezzo per pezzo (sonda che spegne ogni gruppo), il grosso era la
trama fine dell'erba con l'anisotropia; ora è senza anisotropia e nello stesso materiale del campo. Colori degli attrezzi convertiti
nello spazio lineare (con `sviluppoColore178` uscivano slavati).

## Guardiani vicini
`impegni-863` verde (cinque bracci) · `bimbi-1095` verde · `pelle-1043` verde (scuola: eroe 2,3/0,9) · `test:logic` 81/81 · `mappa-unica` verde.
