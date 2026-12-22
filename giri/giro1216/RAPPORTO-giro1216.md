# Giro 1216: transenne-1029 aveva i due bracci uguali

**Rosso del treno del 22/12.** Il braccio verde contava 147 mesh e 132 geometrie, quello rosso 146 e 130: i due bracci erano praticamente uguali.

## Causa: il controllo
Il giro 1180 (`_pullman1180`) unisce i pezzi fermi della scena del pullman, e unisce anche le 484 scatole delle transenne del braccio rosso (`__CPM_NO_G1029U`). Così la differenza che il guardiano doveva vedere spariva.

## Correzione (`transenne-1029.mjs`)
In entrambi i bracci si spegne il giro 1180 con `__CPM_NO_G1180`, come fa bordocampo-1029 col 1173. Così si misura solo la transenna.

Il gioco non cambia. `CPM_NO1216=1` rimette la misura di prima.

## Misura
| Braccio | Mesh | Geometrie |
|---|---|---|
| verde | 256 | 203 (44 transenne in un InstancedMesh) |
| rosso | 739 | 449 |

Esito: VERDE, e il rosso è distinto.
