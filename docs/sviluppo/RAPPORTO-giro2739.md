# Giro 2739 · PO-2966 — Ciuffo e codino dello stesso colore dei capelli («migliora tutti i dettagli 3D»)

**Sintomo.** Davanti il ciuffo era una toppa nera su capelli castani; il codino era grigio-marrone su capelli neri e, se la rete era lenta, usciva bucato.

**Cause misurate.**
- Ciuffo: davanti i capelli sono quelli del ritratto, dietro il colore unico del catalogo. Su sei teste more la cima era piu' chiara del ciuffo del 14-62 %.
- Codino: materiale suo, senza la luce della scena che ha la chioma: 1,8-1,9 volte piu' luminoso.
- Buchi: la mappa dei capelli del pacchetto, arrivata tardi, finiva anche su codino, ricci e ciocche lunghe.

**Correzione** (`_g2739`, src/16; due righe in src/12). La cima raggiunge la luce del ciuffo (solo la luce, non la tinta; esclusi i capelli tirati indietro); il codino usa il materiale delle
ciocche lunghe; i capelli di geometria non prendono piu' la mappa tardiva. Capelli del medico in infermeria (C2230, rosso/blu 2,6 → 1,5) e del mister nello spogliatoio meno rossicci.
Rossi `__CPM_NO_G2739`, `__CPM_NO_G2739B` (solo mappa tardiva).

**Guardiano** `npm run ciuffo-nodo-2739` (~40 s): stacco del ciuffo sotto il 12 % su sei teste (era 14-62 %), codino 1,1-1,2 volte la chioma (era 1,8-1,9), trama tenuta con la mappa in ritardo.

**Controlli rifatti.** 37 guardiani di volti, capelli, barbe e pelle verdi. `teste-502` prova C giudica i capelli di allora: spegne anche il 2739, come gia' 2090, 2186 e 2361 (riccio 575: 3,163
contro 3,16 di limite), soglie intatte. `capelli-parata-1029`: braccio rosso cieco alla prima prova, verde alla seconda. `attaccatura-414` rosso di notte come prima (6,8 contro 5).
Non girati (li fa il treno): gate, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2739-prima-dopo.jpg`.
