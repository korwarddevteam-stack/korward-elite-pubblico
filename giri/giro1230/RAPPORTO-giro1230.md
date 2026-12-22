# Giro 1230 · PO-1457 · macchie-556 (rosso del treno)

**Esito: difetto dello strumento, non del gioco.** Nessuna modifica al codice di gioco.

## Cosa misura
Pixel «macchiati» sui visi cotti (resa piu' scura e virata rispetto al ritratto) nel ritiro di giorno e in
partita di notte. Verde: ogni volto <= 0,5 %. Rosso (`__CPM_NO_G556` + `__CPM_NO_G604`, la luce e le
normali di prima): doveva avere almeno 2 volti sopra 1 %.

## Misure
| Corsa | Valori per volto (%) | Esito col criterio vecchio |
|---|---|---|
| verde ritiro + partita | 0 · 0 · 0 · 0 / 0 · 0 · 0 · 0 | verde |
| rosso 1 | 0,65 · 0,9 · 0 · 1,04 | non visto |
| rosso 2 | 0,6 · 0,82 · 0 · 1,02 | non visto |
| rosso 3 | 0,99 · 3,21 · 0,11 · 0,5 | non visto |
| rosso + ritiro di prima (`__CPM_NO_G1182`) | 1,23 · 3,69 · 0,52 · 0,41 / 0,71 · 1,87 · 0,04 · 0,91 | 1 su 2 |
| **dopo** (rosso + ritiro di prima, somma) | 1,33 · 3,84 · 0,63 · 0,32 / 0,92 · 2,98 · 0,11 · 0,51 / 1,76 · 9,27 · 0,39 · 0,24 | **3 su 3** (somme 6,1 · 4,5 · 11,7 contro 2,0) |

Foto dei quattro volti del rosso (resa · ritratto): `rosso-volti-prima.jpg`. Le macchie si vedono sul
secondo volto (ombra verdastra sotto l'occhio); gli altri appena.

## Cause
- Il ritiro nuovo del giro 1182 (cielo, colline, albergo) cambia la luce che arriva ai visi: col rosso vecchio
  le macchie restano, ma piu' deboli e su un volto solo.
- «Due volti sopra 1 %» e' un criterio fragile quando il difetto sta su un volto.

## Correzione (solo strumento)
- Il braccio rosso spegne anche il ritiro nuovo (`__CPM_NO_G1182`): torna davvero «come prima».
- Il rosso si giudica sulla **somma dei volti > SOGLIA_V x volti** (2,0 % con 4 volti): il rosso deve essere
  peggio del verde peggiore che si accetta. SOGLIA_V (0,5) e SOGLIA_R (1,0) non cambiano. Motivo scritto accanto
  al criterio.
- `CPM_NO_M1230` = criterio e ritiro di prima (cade 4 volte su 5 nelle misure sopra).

## Guardiano
`npm run macchie-1230` (= solo il braccio rosso di macchie-556 col criterio nuovo, deve uscire verde), riga MAPPA
accanto a `macchie-556`.
