# Giro 1990 / PO-2217: preparazione dei corpi più veloce

**Perché:** segnalato dal lavoro sulla velocità (giro 1942): `_colletto1817` ~430 ms a CPU x2 all'apertura della scheda partita.

**Causa misurata (profilo dei tre livelli del corpo):** `_orlo1586` 239 ms, `_colletto1817` 74-190 ms. Per ogni punto guardavano tutti i vertici e tutti i triangoli della maglia.

**Correzione (src/11):** `_vicino1990` (vertici in ordine d'altezza) e `_spicchi1990` (triangoli in caselle attorno all'asse). Stesse formule, si saltano solo i confronti che non possono contare. Rosso `__CPM_NO_G1990`.

| | prima | dopo |
|---|---|---|
| lod0 orlo | 204 ms | 13 ms |
| lod0 colletto | 171 ms | 40 ms |
| lod1 orlo + colletto | 65 ms | 20 ms |
| lod2 orlo + colletto | 12 ms | 4 ms |

Banco, CPU non rallentata, minimo di tre. Sul telefono non misurato.

**Stesso risultato:** i 108 attributi e indici dei tre corpi, confrontati numero per numero con la versione prima della modifica, sono identici.

**Controlli**
- `ritocchi-1990` (nuovo, nella MAPPA): impronte uguali, lod0 almeno due volte più veloce.
- Riparati due bracci rossi che non riproducevano già PRIMA di questa modifica (provato sulla versione precedente):
  - `colletto-1817`: il giro 1740 oggi nasconde da solo la chiazza; ora è spento nei due bracci (verde 0, rosso 105-129 px, tre volte su tre da sola; una volta 4 px con altre due prove insieme).
  - `orlo-1586`: il difetto non torna nemmeno spegnendo tutti gli interruttori dal 1500 in su. Il rosso ora lo provoca (1,71%, soglia 1,5%): dimostra che la misura vede, non che il 1586 serva ancora.
- Verdi: test:logic, `orlo-1793`, `collo-1795`, `mappa-unica`.

**Non girati:** gate completo, partita-vera, sentinelle, budget-1631.
