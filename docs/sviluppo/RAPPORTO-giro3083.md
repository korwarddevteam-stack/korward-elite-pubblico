# Giro 3083 · PO-3310 — i volti pronti non tengono in memoria gli appunti della cottura

**Cosa cambia per chi gioca:** fino a circa 12 MB in meno con 48 volti pronti (due partite), qualche MB in piu' sui volti cotti nella sessione.
I volti sono identici.

**Causa misurata** (istantanea dopo due partite vere, 45 volti): 44 spessori dei capelli da 262 KB (`cotta.den8`), che servono solo a calcolare le
posizioni della chioma e a scrivere la testa sul disco; 29 file di riempimento dello sfondo vuote ma con lo spazio ancora preso (~200 KB l'una).

**Correzione** (src/16): `_sgombra3083` toglie lo spessore appena la testa e' scritta o letta dal disco, solo con le posizioni dei tre livelli gia'
calcolate; la fila si svuota davvero. La firma del disco non cambia: le teste gia' salvate restano buone. Senza disco (rarissimo) resta com'era.

**Guardiano** `npm run volti-appunti-3083` (~45 s), sei figurine nei due bracci, cotte e rilette: trama, copertura e posizioni con la stessa impronta;
spessori rimasti 6 contro 0; blocchi da 256 KB vivi 17 contro 10-11. Rosso `__CPM_NO_G3083`. La memoria totale balla di qualche MB fra due corse:
per questo si contano i blocchi. La soglia (4 blocchi su 6) e' stata scelta dopo la misura.

**Girati:** volti-appunti-3083, volti-lenti-3046, teste-502 (braccio verde), test:logic, mappa-unica. **Non girati:** gate completo, partita-vera.

**Trovato intanto:** partite di fila dalla carriera, Home a 150 / 186 / 181 MB dopo 1 / 2 / 3 partite (la quarta non misurata: il robot si e' fermato).
