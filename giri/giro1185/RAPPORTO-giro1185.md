# Giro 1185 · PO-1411 — la festa nello spogliatoio sembra una festa

Richiesta: Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»; blocco scene del coordinatore (17:43), tetto di costo ~15% (16:44).

## Cosa cambia (src/16, `_festa1185`, chiamata solo quando lo spogliatoio è una festa)
Prima la festa (gavettone, cerchio, selfie dopo coppa/derby vinti, titolo, promozione, salvezza) si svolgeva nella stanza di un giorno qualunque. Ora:
- spumante: 12 bottiglie (vetro verde, etichetta, collo d'oro; aperte), sulla panca, per terra, due rovesciate, tre nel secchio del ghiaccio;
- 12 bicchieri di plastica (alcuni rovesciati), 6 lattine, la cassa della musica sulla panca;
- 3 sciarpe del club appese agli armadietti e una buttata sulla panca;
- 14 stelle filanti che pendono dalla luce sotto il tetto degli armadietti;
- 900 coriandoli per terra (più fitti al centro) e 240 in volo, colori del club + oro e bianco.

I pezzi fermi sono creati PRIMA dell'unione del giro 1177 e finiscono nelle sue maglie unite; i coriandoli in volo li muove il vertex shader (nessun lavoro per fotogramma in JS). Seme proprio (il seme della scena su indici vicini metteva i coriandoli in fila).

## Misure (guardiano `festa-1185`, 412×915, DSF 1, gavettone a 2 s)
| | verde | rosso (`__CPM_NO_G1185`) |
|---|---|---|
| chiamate di disegno | 85 | 82 |
| fotogrammi/s (migliore di 4 finestre) | 7,7 | 7,3 |
| trame | 7,54 Mpx | 7,53 Mpx |
| heap dopo gc | 69 MB | 66 MB |
| dettaglio pavimento (gradiente) | 15,89 | 11,8 (×1,35) |
| dettaglio panca | 16,03 | 13,81 (×1,16) |

Il costo resta entro il tetto (+3 chiamate, fotogrammi pari). Una prima corsa ha dato trame 8,33 vs 7,53: le uniche trame diverse fra i bracci sono la sciarpa (32×256); il resto è la cottura delle teste che varia fra due pagine, quindi il margine è +1,0 Mpx come nello spogliatoio-1177.

## Guardiano
`npm run festa-1185` (riga src/16 della MAPPA): testimone `__CPM_FESTA1185`, dettaglio, costo; rosso `__CPM_NO_G1185` = festa di prima. Vicini: test:logic 81/0, mappa-unica 0.

## Foto
`docs/sviluppo/giro1185/festa-prima-dopo.jpg` (gavettone, cerchio, selfie prima/dopo), `festa-dettaglio-dsf2.jpg` (ingrandimento a DSF 2).
