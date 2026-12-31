# Giro 3905 · PO-4132 — Preparatore, accademia, contestazione, murale e campetto: misura e alleggerimento

Antonio, 30/12: «spingi mi raccomando su stabilizzazione, ottimizzazione e collaudo!». Le scene all'aperto curate coi giri 3935-3938 (alberi, prato, oggetti) misurate con e senza i dettagli
nuovi (`__CPM_NO_G3935..3938`), stesso codice e stessa macchina, giri alternati. Base: 724c5267 unito alla 826.

## Misure (secondi di apertura; ms per immagine; con / senza dettagli)
| scena | apertura x2 (3 giri) | apertura x4 (2 giri) | immagine x2 | geometria + tele MB | chiamate |
|---|---|---|---|---|---|
| preparatore 1 | 16,4 / 16,2 (a freddo) | 26,6 / 25,8 (a freddo) | 126 / 101 | 29,8 / 21,0 | 21 / 19-23 |
| accademia 2 | 7,1 / 6,9 | 11,3 / 10,3 | 201 / 185 | 63,6 / 56,6 | 89 / 83 |
| contestazione | 9,5 / 9,9 | 18,2 / 18,1 | 331 / 304 | 64,6 / 60,8 | 85 / 81 |
| murale | 8,1 / 8,2 | 13,7 / 15,0 | 293 / 288 | 59,2 / 53,8 | 83 / 80 |
| campetto | 4,4 / 3,9 | 7,4 / 6,9 | 175 / 155 | 77,4 / 73,9 | 73 / 69 |

- **Apertura:** alla pari, tranne accademia (+0,2 s a x2, +1 s a x4) e campetto (+0,5 s). La prima scena della pagina paga anche i programmi grafici comuni («a freddo»).
- **Fotogrammi:** 2-25% piu' lenti sul banco. La scheda grafica del banco e' simulata dal processore, quindi paga ogni punto colorato; il lavoro del codice per immagine e' uguale (4,8 contro 4,7 ms nel
  preparatore, circa 11 contro 11 nelle altre). Sul telefono vero NON e' misurato.
- **Memoria:** 3,5-9 MB in piu' a scena aperta, che si liberano alla chiusura.

## Fatto (src/16, rosso `__CPM_NO_G3905`)
Le masse delle chiome usano il programma grafico delle foglie e l'erba quello degli arredi: due programmi in meno in accademia, contestazione e campetto, uno nel preparatore. Immagine identica (0 punti diversi su sette scene).
Accademia a freddo, x4: 28,2 -> 27,0 s, meglio in tutte e tre le coppie. Campetto: 8,23 -> 8,17 s, cioe' nessuna differenza misurabile.

## Provato e scartato
- **Non disegnare cio' che e' fuori dal quadro** (il 75-95% dei triangoli di alberi, erba e arredi): triangoli del preparatore 73 -> 24 mila, tempo per immagine uguale (128 contro 126 ms). Tolto.
- **Sfondi per ultimi**, cosi' la parte coperta dalle persone non si colora: guadagno 0-13 ms, ma la stessa misura senza cambiare niente si sposta di 5-18 ms. Non dimostrato, non messo.
- Tele del prato piu' piccole: cambierebbero l'aspetto, non provate.

## Guardiano
`npm run aria-3905` (verde + rosso): sette scene, immagine e programmi. Riga della mappa di src/16.
