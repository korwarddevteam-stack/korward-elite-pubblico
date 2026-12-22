# Giro 1218: tifosi-1029 contava i bambini come un tifoso in più

**Rosso del treno del 22/12:** «B tifosi 73» invece di 72.

## Causa: il controllo
Dal giro 1163 sulla parata ci sono 8 bambini fra i tifosi (`bimbo1108`). Stanno tutti in un solo gruppo sotto la scena, e il guardiano, che conta i corpi risalendo fino al figlio diretto della scena, li contava come un tifoso in più.

Censimento dei gruppi contati: 60 tifosi + 12 tifosi `b23` + 1 gruppo senza etichette (i bambini).

## Correzione (`tifosi-1029.mjs`)
Il guardiano salta i corpi che hanno un antenato `bimbo1163` o `mister1163`. `CPM_NO1218=1` rimette il conteggio di prima.

## Misura
Senza i bambini anche trame e maglie scendono: 14→12 e 7→6.

| Braccio | Trame | Tifosi | Maglie |
|---|---|---|---|
| verde | 12 | 72 | 6 |
| rosso `__CPM_NO_G1029K` | 40 | | |
| rosso `__CPM_NO_G1087` | 18 | | |

✅ Verde. Le soglie non cambiano.
