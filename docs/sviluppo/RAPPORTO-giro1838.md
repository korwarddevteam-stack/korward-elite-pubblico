# Giro 1838 · PO-2065 — Lo stemma del club su maglie e tute

Antonio, 24/12: «logo del club sulle maglie e tute?»

**Prima.** Nessuna maglia e nessuna tuta aveva lo stemma, né in partita né nelle scene fuori dal campo (foto `oggi-senza-stemma.jpg`). Il quadro dell'ufficio della firma e i sedili di bordocampo mostravano uno stemma diverso da quello delle schermate.

**Adesso.** Sul petto a sinistra, sopra lo sponsor, c'è lo stemma vero del club: lo stesso disegno delle schermate (`TeamBadge`: forma, motivo, colori, sigla), con un contorno scuro perché si legga anche sulle righe.
- Partita: eroe, compagni, avversari, i due portieri, tute delle panchine. Arbitro e guardalinee senza.
- Nazionale: stemma con la sigla (ITA), nessuno sponsor.
- Fuori dal campo: 14 scene (ufficio, spogliatoio, festa, autografi, presentazione, firma, bordocampo, parata, infermeria, sala stampa, ritiro, scuola, ospedale, beneficenza).
- Il quadro della firma e i sedili di bordocampo ora hanno lo stemma vero.

**Come.** `_disegna1838` (src/12) disegna lo stemma, `_telaStemma1838` tiene una trama 128×128 per club, `_stemma1838` la mette nello shader della maglia e della giacca. Chi crea un kit di club scrive `kit.stemma = club`.
Chi cambia `TeamBadge` cambia anche `_disegna1838`: il guardiano confronta i due disegni.

**Peso.** La prima stesura portava un programma grafico in più (71 contro il tetto 70,1 di budget-1631). La divisa dei guardalinee ora usa lo stesso shader delle maglie: il conto torna a 68, come senza stemma. Effetto visibile: colletto e polsini dei guardalinee scuri, come i pantaloncini.

**Prove.**
- `stemma-1838` verde: 21 forme e motivi contro `TeamBadge`, scarto massimo 2,33 su 255; stemma del club giusto su ogni ruolo; cinque scene. Rosso `__CPM_NO_G1838`: 0 punti ovunque.
- Verdi: `budget-1631`, `scritte-1742`, `tuta-1106`, `guardalinee-222`, `mappa-unica`.
- Italia-Francia: guardata con una pagina di prova che forza la Nazionale nel provino, non da una carriera vera.
- Rossi già prima (girati sul commit precedente 42211210, stesso risultato): `sponsor-1588` (cerca le scritte nella trama, dal giro 1742 stanno nello shader) e `abito-573` («calzoncini sopra i pantaloni» in premiazione).
- `memoria-938` ROSSO, ma non per lo stemma: la scena 3D della partita precedente resta in memoria. Alla seconda partita: 508 MB sul commit precedente, 509 con lo stemma spento, 519 con lo stemma; alla terza 751 contro 400. Si cura subito nel giro 1839.
- Non girati qui: gate completo, partita-vera, sentinelle, spalle-146, pelle-240 (li fa il treno).

Voce nuova: aggiornare `sponsor-1588` alle scritte nello shader; guardare «calzoncini sopra i pantaloni» in premiazione (`abito-573`).
