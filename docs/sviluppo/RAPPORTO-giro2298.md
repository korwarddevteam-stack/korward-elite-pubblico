# Giro 2298 · PO-2525 — la visita dei colori delle scene fuori partita non ripercorre tutta la scena

Richiesta: Antonio 25/12 01:44 «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)», area del
coordinatore: scene 3D fuori partita, fps e scatti a CPU x4, pose e durate identiche.

## Misura (banco senza scheda grafica: numeri indicativi, il JavaScript è l'unico confrontabile col telefono)

JavaScript per fotogramma a CPU x4, corpi accesi, teste già preparate come nel gioco vero (`prepara233('partita')` prima della scena):

| scena | JS/fot | primo pezzo |
|---|---|---|
| parata | 55 ms | disegno di three 33 ms, di cui **scene.onBeforeRender 9 ms** (sviluppoColore178) |
| autografi | 59 ms → 23 ms | cottura dei volti dei tifosi (_msg534 → _cuoci470g) finché dura, poi disegno |
| spogliatoio | 20 ms | disegno |
| presentazione | 11 ms | disegno |
| firma | 10 ms | disegno |

Scatti singoli (300-900 ms) di autografi e spogliatoio: quasi tutto «(program)», cioè il disegno della scheda grafica simulata
del banco, e il caricamento delle mappe dei capelli da 2048 (265-300 ms l'una) **solo se il gioco non le ha già preparate**: con
`prepara233('partita')` (che il gioco fa entrando nella carriera) spariscono. Non toccati.

## Causa e correzione

`sviluppoColore178` (src/11) a ogni fotogramma faceva `s.traverse` su tutti i nodi (2.005 nella parata, quasi tutti ossa senza
materiale) per convertire una volta i colori e moltiplicare le luci. Ora tiene l'elenco degli oggetti con materiale o luce,
nell'ordine della visita, e lo rifà quando la scena cambia forma (`_VER1338` di src/12, che conta add/remove/clear di three; il
gioco non tocca mai `children` a mano, giri 1338 e 2195). Colori, trame e luci si leggono dal vivo: stessa conversione, stesso
guadagno.

## Risultato

- parata, finestre alternate sulla stessa pagina: scene.onBeforeRender **7,3-8,2 → 2,7-2,9 ms a fotogramma** (x0,37);
  autografi 0,64 → 0,40; presentazione uguale (pochi nodi).
- elenchi diversi da una visita completa: **0** (verificato a ogni fotogramma dalla nascita della scena, parata e presentazione).

## Guardiano

`npm run colori-2298` (verde + rosso `CPM_ROSSO2298=1`, che deve far cadere solo B). Rosso del gioco `__CPM_NO_G2298`.
Testimone `window.__CPM_V2298[nome]` {giri, rifatti, diversi}. Riga nella MAPPA su src/11 e riga di file.

## Controlli

- colori-2298 verde e rosso · test:logic 81/81 · mappa-unica verde · check-src.
- scene-178: partita, parata, galà e intro verdi; **presentazione instabile anche sulla base b45351ad** (alternati base/mio:
  nero/nero, poi 0,4858/0,4861): la misura arriva a 6,5 s dall'apertura e a volte il velo non è ancora alzato (`rivelate 0`).
  Non nato qui; da sistemare nel guardiano (aspettare il velo, non un tempo fisso).

## Voci nuove

- scene-178: la presentazione si misura dopo un tempo fisso di 6,5 s, va aspettato il velo (`__CPM_VELO1029.rivelate`).
- autografi: la cottura dei volti dei tifosi pesa ~30 ms a fotogramma (x4) per alcuni secondi dopo il velo.
