# Giri 3763 e 3764 · i piedi di chi si gira e di chi fa un passo

Solo correzioni. Probabilità ed esiti non cambiano. Sorgente: `src/12-three-match-view.jsx`.

| Giro | Difetto | Correzione | Rosso | Guardiano |
|---|---|---|---|---|
| 3763 / PO-3990 | L'eroe che aspetta un pallone alto si girava come una statua: i piedi strisciavano di circa 45 cm | Il giro passa prima della regola dei passi: i piedi restano piantati e seguono il corpo a passi | `__CPM_NO_G3763` | `gira-passi-3763` |
| 3764 / PO-3991 | A fine passo il piede era già sul prato ma seguiva ancora la posa. Chi cambiava posa da fermo spostava un piede di 50-90 cm in un fotogramma | A metà passo il punto d'arrivo si ferma; il piede lontano fa un passo invece di un salto; il passo corto si alza di 7-13 cm | `__CPM_NO_G3764` | `gira-passi-3763` |

## Misure
- `gira-passi-3763`: giro da statua 0 cm (rosso 67-228), scivolamento all'atterraggio 28-101 cm in tutto (rosso 267-436).
- Salti oltre 50 cm di un piede a terra, 9 scene a passo fisso: da 13 a 3 (due sono tagli di scena, uno è la scivolata dell'eroe).

- `piedi-1022`: da fermi il piede scivola nel 4,9% dei fotogrammi (rosso 8,3%, tetto 6%): prima era rossa.

## Provato e tolto
- 3701 / PO-3928 (piede del difensore sotto il prato): la causa l'ha già corretta il giro 3750 (il bacino accompagna le gambe). La correzione doppia è stata tolta, il numero resta libero.

## Prove riallineate
- `corpo-tiro-2314`, `inizio-gesto-2363`, `portiere-fluido-2268`, `piedi-1022`: il braccio rosso spegne anche le due regole nuove, che da sole coprono parte degli scatti.
- `testa-libera-2866`: il rosso deve mostrare il difetto in almeno una delle due scene di testa (sul runner gi64 usciva a 0,77 u senza la regola). Verde invariato.
- `linea-continua-2967`: verde più severo (90% invece di 80%), rosso sotto il 75% (dipende da dove cade il fotogramma: 15-72%).
- `pattinamento-451`: `CPM_GI451` sceglie le scene, `CPM_SONDA451` aggiunge una sonda.
