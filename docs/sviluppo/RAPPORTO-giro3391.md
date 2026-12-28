# Giro 3391 · PO-3618 — Il cartello «Area medica» sta tutto nello schermo

**Difetto:** dal fisioterapista e in infermeria il cartello col nome del club usciva dal bordo destro e la scritta gli stava attaccata.
**Correzione** (`src/16`): cartello da 2,6 a 2,1 m, scritta su due righe («AREA MEDICA» e il nome, più grande). Rosso `__CPM_NO_G3391`.

| club | scritta dal bordo destro, prima | dopo | cartello dal bordo, prima | dopo |
|---|---|---|---|---|
| Manchester Rovers | 0,6% | 13,8% | −7,3% | 7,2% |
| FC Wolverhampton | 0,7% | 14,6% | −7,3% | 7,1% |
| FC Friulano | 1,5% | 22,8% | −7,2% | 7,2% |

Guardiano `npm run area-medica-3391` (misurato sul fisioterapista). In `seduto-1710` e `revisione-1775` il braccio rosso ora chiede anche il cartello di prima: con quello nuovo non cadeva più.

**Verdi:** area-medica-3391, scritte-club-3309, croce-3333, seduto-1710, revisione-1775 (15/15 e 0/15), mappa-unica.
`revisione-1775`, voce «autografi: insegna intera»: rossa una volta su tre nel braccio verde (424 px su 384, poi 341): dipende dal momento della foto, non da questo giro. Causa non cercata.
Non girati: gate, partita-vera, sentinelle.
