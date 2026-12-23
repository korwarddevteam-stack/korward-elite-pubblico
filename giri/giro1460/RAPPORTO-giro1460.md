# Giro 1460 · PO-1687 — avvio-714 rosso sul runner: tempi di parete contro il Chrome 161

Treno grande 51155370941, braccio verde: «P1 scena non preparata prima del clic · P3 l'ingresso non finisce (fase walkout)».
Sul runner gira Chrome 161 (giro 1421), il cui disegno 3D simulato e' circa due volte piu' lento del 158 del banco.

## Misura

| | P1 (preparazione dopo 12 s) | P3 ingresso |
|---|---|---|
| 161, sonda vecchia | pronta | `playing` a 101-110 s di parete, tetto 110 s |
| 161, sonda nuova | pronta dopo +8 s di attesa a pezzi | `playing` a 120,6 s (vecchia: rosso), scena 23,16 s |
| runner | non pronta a 12 s | non finita in 110 s |

Nessun difetto del gioco: la preparazione lavora a pezzi e finisce, l'ingresso dura sempre 23,1 s di scena.

## Correzione (solo sonda)

- P1: dopo la sosta di 12 s la sonda aspetta finche' arrivano pezzi nuovi della preparazione (`__CPM_W720`), fino a 90 s; 10 s senza
  pezzi = si giudica. Col rosso `__CPM_NO_G714` non parte nessun pezzo e si giudica subito (rosso invariato).
- P3: l'ingresso si giudica sul tempo di scena (`__CPM_WALK245`, come tocco-720 giro 1424): si aspetta finche' la scena avanza
  (tetto 600 s), rosso se resta ferma 45 s. Braccio rosso nuovo `CPM_ROSSO1460=1` (ingresso trattenuto al tunnel): riconosciuto,
  scena ferma a 0,15 s. Nello script npm.
- BACK: dal giro 1251 la scena nascosta si prepara gia' sul pre-partita, quindi dopo «Indietro» la tela c'e' (nascosta). La sonda
  pretendeva «nessuna tela» ed era rossa anche sulla base col 158 (tela 410x849 presente per 20 s, invisibile). Ora pretende «tela
  non visibile». Il rosso `__CPM_NO_G714` cade ancora su BACK («scena non ripreparata al ritorno»).

Esiti: 158 tutte e quattro le prove verde + rosso 714 + rosso 1460; 161 ING verde + rosso 714.
