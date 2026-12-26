# Giro 2929 · PO-3156 — I capelli scuri non sono più un casco

**Difetto.** Quando l'eroe guarda in basso (spot, fisioterapista) la chioma nera era una calotta uniforme: le ciocche c'erano, ma tutte nere uguali.

**Causa.** Il riflesso dei capelli è spento apposta (giri 496 e 2740: ingrigiva i neri), quindi niente distingueva una ciocca dall'altra.

**Cosa cambia** (`src/16`, `_lucido2929`): ogni ciocca conosce il suo verso e si alza di luce dove corre di traverso fra camera e alto, come la fascia che gira attorno a una testa vera. Moltiplica la luce che c'è già: la tinta resta e di notte non brilla. Forte sui neri, leggera su castani e biondi. Solo fuori dalla partita: in campo niente cambia. Rosso `__CPM_NO_G2929`.

**Misura** (`npm run capelli-luce-2929`), distacco fra ciocche in luce e in ombra:

| Testa | Prima | Dopo | Luce media |
|---|---|---|---|
| Marco Ferrante (nero) | 7,1 | 25,6 | 12,9 → 19,4 |
| Diego Ruiz (nero) | 10 | 37,2 | 27,3 → 36,3 |
| Luca Marin (castano) | 21,5 | 30,7 | 85,2 → 91 |
| Paolo Costa (castano chiaro) | 21,5 | 28,5 | 133,3 → 135,4 |

**Controlli verdi:** capelli-luce-2929, mappa-unica, ciocche-2764, raccolti-2765, rasati-uniformi-2766, attaccatura-tinta-2767, chioma-piena-2738, cucitura-2741, ricci-luce-2740, nuca-2087, capelli-medico-2853, capelli-serata-2898, fronte-liscia-2737, ciuffo-nodo-2739, capelli-parata-1029, capelli-2230 (infermeria, spogliatoio, firma, presentazione, autografi), persone-1902 (infermeria, fisio, firma), volti-autografi-2715.

**Ballano sul limite**
- `pelle-1043`, viso nello spot (soglia 6): con la modifica 6,3 · 6,3 · 5,8 · 5,8; senza 5,7 · 5,7 · 6,1. Legge la pelle attorno alla bocca, che questo giro non tocca.
- `viso-impegni-2663`: con la modifica rosso due volte (una insieme ad altri, una da solo col solo braccio rosso che non separava), poi verde; senza verde una volta.
- `programmi-2194` rosso come prima (64 contro 68).

**Non girati:** gate completo, partita-vera, sentinelle.
