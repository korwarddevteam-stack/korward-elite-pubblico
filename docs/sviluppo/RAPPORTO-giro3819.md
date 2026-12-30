# Giro 3819 · PO-4046 — chi passeggia nel ritiro e il padre col bimbo

Richiesta di Antonio, 30/12 02:28 UTC: «Nelle scene del ritiro sembrano zombie, camminano spaesati. Brutta anche la passeggiata con il bimbo, innaturale».

## Cause misurate (sui corpi veri, ossa)
- **Ritiro, arrivo**: chi cammina teneva le mani in media a 0,10·H davanti al bacino (braccia in avanti, da zombie). L'applauso del giro 3751 (`batte:1`) faceva camminare 4 giocatori su 11 con le mani al petto. Il corpo era girato fino a ~15 gradi verso il vicino, con un'oscillazione: camminavano di sbieco («spaesati»).
- **Estate, passeggiata col figlio** (monti, lungomare): il padre faceva il passo lungo dell'adulto alla velocità del bambino (affondi lenti), mani avanti 0,09·H; il bimbo camminava davanti; nessuno dei due guardava l'altro (0% dei passi).

## Correzione (src/16)
- `_passeggio3819(walk,calm,s)`: braccia di chi passeggia = media della clip calma (`rohr-swaying-arms`) più l'oscillazione della camminata scalata (spalle 0,3, avambraccio 0,8·s). Usata con `_passoCorto3108` nel ritiro (`clipDi('walk')`) e per gli adulti nella passeggiata d'estate.
- Ritiro arrivo: chi cammina guarda i tifosi ma non applaude; il corpo va dove va il passo (sbandata 0,18 invece di 0,5-1).
- Estate col bimbo: il bimbo cammina al fianco del padre (lato lontano, mezzo passo avanti); a intervalli il padre abbassa lo sguardo sul bimbo e il bimbo lo alza sul padre.
- Rosso `window.__CPM_NO_G3819`.

## Misure (guardiano `npm run passeggio-3819`, due giri uguali)
| | verde | rosso |
|---|---|---|
| A ritiro arrivo, mani avanti | 0,025 | 0,097 |
| A mani al petto camminando | 0 | 4 |
| B padre, mani avanti | 0,012 | 0,090 |
| B padre guarda il bimbo | 48% | 0% |

Altri controlli verdi: ritiro-vivi-3751, estate-2951, ritiro-1905, braccia-vita-2570, check-src.

## Video
`/mnt/project-files/giri/3819/` (ritiro-arrivo-prima-dopo.mp4, estate-1-figlio5-prima-dopo.mp4 e i singoli). Sonda `tests/visual/filma-passi-3819.mjs` (CPM_VISTA=vicino).

## Restano
- La vista di profilo (`CPM_VISTA=lato`) finisce dietro la recinzione: non usata.
- Mano nella mano nella passeggiata d'estate non fatta (nell'addio c'è già).
- Nella passeggiata d'estate il bimbo che cammina ha la coda, quello in posa no: già così prima, da guardare.
