# Giro 2451 · PO-2678 · Stessa maglia in ogni scena

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Un club a strisce giocava a strisce ma aveva la maglia in tinta unita agli autografi, in infermeria e negli impegni
(spot, scuola, ospedale). Sul pullman scoperto la divisa della partita non veniva messa: calzettoni bianchi, calzoncini del secondo
colore, niente disegno, numero e sponsor.

**Causa.** Le tre scene costruivano la divisa con `buildKit` senza chiedere `kitPatternFor`; `ParataBus3D` non chiamava `_applyHyperKit`.

**Correzione** (`src/16`): `_motivo2451` nelle tre scene; `kitParata2451` + `_veste2451` sul pullman, colori compensati per la luce della
parata come al giro 1615. Interruttore `__CPM_NO_G2451`; sul pullman si spegne anche con i rossi 1615, 204, 208.

**Guardiano** `npm run maglia-scene-2451`: quattro scene, verde e rosso (circa 2 minuti).

**Peso del pullman**: 457 chiamate di disegno contro 441, trame +0,2 Mpx, tempo del velo 14,8 s contro 14,4 s sul banco.

**Prove verdi**: maglia-scene-2451, parata-1029, 1163, 1193, 1755, parata-figurine-2155, maglia-1615, pullman-1029, infermeria-1018 e 1753,
autografi-883, 1023, 1719, impegni-863, spot-1773, scarpe-2229, mappa-unica. parata-1755 (trame) e parata-1193 (fotogrammi) erano rosse
al primo giro in parallelo e verdi rifatte da sole: sono vicine alla soglia.

**Prova ritoccata**: `maglia-1615` usa ora un club a tinta unita, perche' col motivo la fascia al centro del petto falsava la lettura
del colore. Soglie invariate.

**Rosso gia' prima**: `pullman-204` prova M (legge nero in tutti i bracci, uguale sul commit precedente).

**Non girati**: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
