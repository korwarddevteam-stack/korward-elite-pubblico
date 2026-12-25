# Giro 2334 / PO-2561: chi vince il contrasto non parte a scatti

**Il difetto, visto in partita vera** (film-1700, seme 45, highlight 1, tiro fallito, di giorno; corpo 18):
il difensore che vince il contrasto passava da 0 a 7,8 u/s in un solo fotogramma. Poi correva di lato o
all'indietro a 11 u/s con la clip della corsa in avanti (5 fotogrammi così), e alla fine scendeva da 12 a 3 u/s
in un fotogramma.

**La causa:** la spinta del vincitore col pallone (blocco `_tw2145` in src/12) lo sposta di 11 u/s *subito*,
in aggiunta alla sua corsa, e si spegne di colpo quando l'arco si chiude.

**La correzione** (rosso `__CPM_NO_G2334`):
- la spinta diventa una velocità `_m._v2334`, legata alla scena (`P.hlSitKey`);
- cambia al massimo di 90 u/s² e resta sotto 11 u/s;
- quando la spinta finisce, la velocità si smaltisce a 40 u/s².

A 40 u/s², o con un tetto a 9 u/s, il pallone scappava al portatore: `portatore-2145` misurava 2,4-3,1 u,
contro una soglia di 2,2. Con 90 u/s² e 11 u/s misura 2,10.

**Misure (seme 45):**
- **prima:** partenza da 0 a 7,8 u/s in un fotogramma, 5 fotogrammi di corsa di lato, frenata da 12 a 3 u/s;
- **dopo:** sale per gradi fino a 12 u/s, 0 fotogrammi di lato, frenata per gradi.

**Guardiani:**
- `scatti-2212`: il seme di default ora è `45:shot:fail:day`. Un seme scritto con «:» imposta anche
  politica, esito e ora. Su quel seme si giudicano solo le partenze da fermo (sotto 3 u/s): uno scatto
  da 8,6 a 16 u/s esce 1 corsa su 3 e con la trappola sulla posizione non si riproduce. Verde 0, rosso 2.
  Il braccio rosso spegne anche il 2334.
- **Verdi:** `portatore-2145` (verde e rosso), `scatti-2212`, `partenze-2209`, `frenata-2210`.

**Video:** `giri/giro2334/contrasto-prima-dopo.mp4`, 384×758, fotogrammi 95-140 a 8 fotogrammi al secondo.
Il costo per fotogramma non cambia: due ipot e una moltiplicazione per corpo.
