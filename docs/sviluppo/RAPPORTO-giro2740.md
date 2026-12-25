# Giro 2740 · PO-2967 — Ricci e afro credibili da vicino («migliora tutti i dettagli 3D»)

**Sintomo.** Sui capelli neri i ricci sembravano foglie grigie appoggiate sulla testa.

**Causa misurata.** Le ciocche di geometria usano il materiale della testa e tenevano il riflesso della pelle, che sulla chioma cotta e' spento dal giro 496; erano anche di una tinta quasi
unita e chiare fin dalla radice.

**Correzione** (`_g2740`, src/16). Riflesso spento come sulla chioma, radice scura e punta chiara, fili piu' leggibili nella trama; sui capelli chiari la ciocca resta alla luce del cranio.
Stesse ciocche, stessi triangoli, stessa trama da 256. Rosso `__CPM_NO_G2740`.

**Guardiano** `npm run ricci-luce-2740` (~35 s, tre teste): punti di ciocca staccati dalla chioma 0-8 % (rosso 37-69 %); ciocche ancora visibili e in numero uguale.

**Controlli rifatti.** ricci-2090, riccioli-1841, teste-470 (compreso il rilievo dei ricci), teste-502, teste-568, visi-493, tondo-2186, fili-2111, viso-intero-2622, capelli-parata-1029,
ciuffo-nodo-2739, chioma-piena-2738, capelli-2230 (infermeria, spogliatoio, spot, firma) verdi. teste-568, ciuffo-nodo e chioma-piena girati prima di un ultimo ritocco alle sole normali dei ricci.
`teste-502` prova C giudica i riccioli di allora: spegne anche il 2740, soglie intatte. Non girati (li fa il treno): gate, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2740-prima-dopo.jpg`.
