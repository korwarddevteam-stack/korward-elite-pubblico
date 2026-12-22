# Giro 1184 · PO-1410 — gli autografi al centro sportivo

Richiesta: Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»; coordinatore 17:43 «stesso metodo e stesso tetto di costo».

## Prima
Un quinto del quadro era un azzurro piatto, la facciata del centro sportivo un muro liscio con una fascia blu senza vetri, il piazzale (un terzo del quadro) una griglia grigia tutta uguale.

## Fatto (src/16, `_g1184` + `_aut1184`, chiamata in `AutografiStage883` dopo gli alberi)
- Cielo: una volta sola con sfumatura e nuvole dipinte nella stessa tela (una chiamata).
- Oltre il tetto: 22 chiome (una InstancedMesh, tinte per istanza) e due torri faro dei campi.
- Facciata a pannelli con fughe, zoccolo, colature sotto il cornicione; pluviali, due lampade a muro, pensilina sull'ingresso coi tiranti.
- Vetrata con montanti ogni 1,25 m, riflesso del cielo, tende a metà, luci dentro; porta a vetri con maniglie.
- Piazzale in masselli di cemento a correre con fughe, tinte, macchie e foglie.
- Unione dei pezzi piccoli fermi per finitura (59 pezzi in 7 chiamate; i pezzi nuovi, torri comprese, nella stessa finitura metallica), escluso il tavolino del giro 991 (si accende e spegne).
- Rosso `__CPM_NO_G1184`. Testimone `__CPM_AUT1184`.

## Misura (guardiano `autografi-1184`, 412x915, corpi accesi, 4 s dopo la rivelazione dei volti)
- Dettaglio piazzale: gradiente 4,83 contro 0,56 (x8,6); cielo 0,45 contro 0 (era una tinta piatta).
- Costo: chiamate 106 contro 106; fotogrammi/s 5,7 contro 5,7; texture della scena (fuori i corpi) 1,09 contro 0,44 Mpx; heap 66 contro 53 MB (entro +15).
- Lezione del guardiano: il velo dei volti nasce solo quando arrivano i volti (prima velate = rivelate = 0); si aspetta velate > 0.

## Vicini
autografi-883 e autografi-1023 verdi; test:logic 81/81; mappa-unica verde.

Foto: docs/sviluppo/giro1184/autografi-prima-dopo.jpg (sinistra prima, destra dopo).
