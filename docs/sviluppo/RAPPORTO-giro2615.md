# Giro 2615 / PO-2842 — chi scappa di corsa guarda dove va

Trovato guardando 10 highlights mai visti (semi 61-70, partite vere a 384×758).

## Difetto
Sul contrasto dell'eroe fallito, il portatore che lo salta scappava a 8-11 u/s col corpo girato verso l'eroe, fino a 146 gradi dalla corsa
(seme 64 hl 1 corpo 17, seme 65 hl 2 corpo 13; 15-21 fotogrammi). Prima lo scatto, poi la scivolata laterale, poi la corsa all'indietro.

## Causa misurata
Trappola sulle scritture di `rotation.y` (corpi di movimento oltre 7 u/s col corpo a più di 60 gradi dalla corsa): le scritture venivano dalla
regola del giro 650 in src/12 (`_du650`: il portatore del duello guarda l'eroe se il pallone è entro 1,5 u e l'eroe entro 7 u), che valeva
anche mentre il portatore correva via.

## Correzione
`_du650` non vale se il corpo corre oltre 4 u/s (`_a._spS`): la regola normale lo gira verso la corsa. Rosso `__CPM_NO_G2615`.

## Misure (stesse partite, stesso film)
| | prima | dopo |
|---|---|---|
| fotogrammi oltre 7 u/s col corpo a più di 100 gradi dalla corsa (semi 64+65) | 29 | 0 |

Guardiano `npm run spalle-2615` (verde e rosso nella stessa corsa, ~9 min). `interventi-650` verde (verde + rosso).
Video: `giri/giro2615/fuga-prima-dopo.mp4` (seme 65, 8 fotogrammi/s).
Costo: nessuno (un confronto in più per corpo).
Altri difetti visti nei 10 highlights: piede dell'eroe che striscia nell'allungo (già noto, vincolato da allungo-605), svolte veloci normali.
