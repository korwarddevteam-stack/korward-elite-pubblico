# Giro 1391 · PO-1618 — il presidente giudica la classifica contro l'obiettivo dichiarato

**Richiesta (coordinatore 22/12, da Antonio «Spingi il più possibile»):** verifica «testi contro fatti» su notizie, compagni e
dialoghi con agente, mister e presidente.

## Difetto trovato
`player.seasonObjectives` è un **elenco** (`generateSeasonObjectives`, src/06): l'obiettivo di classifica è
`{type:"standing", target:N, label:"Finisci nei primi N"}` (3 per club di prestigio ≥80, 6 ≥65, 9 ≥50, 12 sotto).
Le voci del club (`clubVoices`, src/18) e il clima con presidente/mister (`deriveStances`, src/17) leggevano
`seasonObjectives.position`, che su un elenco non esiste: l'obiettivo era **sempre la metà classifica** (9° su 18).
In un club «primi 3» il presidente diceva «In tribuna sorride: 5° con un obiettivo da 9°», e con la squadra 8°
(obiettivo mancato di 5 posti) restava neutro.

## Correzione
`objPos1391(p,n)` (src/17): obiettivo = `target` della voce `standing`; ripiego sul vecchio `.position` e poi su metà classifica.
Usata in `deriveStances` e in `clubVoices`. Nessun testo nuovo, nessuna regola nuova.

## Misura (carriera vera, FC Nerazzurri prestigio 86, obiettivo «Finisci nei primi 3»)
| | objPos | 5° | 8° |
|---|---|---|---|
| prima (rosso `__CPM_NO_G1391`) | 9 | contento | neutro |
| dopo | 3 | neutro | freddo |

## Guardiano
`npm run voci-1391` (verde; braccio rosso interno con `__CPM_NO_G1391`, deve uscire «contento» al 5°).
Verdi anche `test:logic`, `save-compat` 15/15. Non girati: gate completo, partita-vera (nessun file del motore toccato).

## Guardati senza contraddizioni riproducibili
Riga ex capitano di `mateEcho` (assegnata solo se l'eroe ha avuto la fascia, src/08), voce della curva sulla sconfitta,
scelta del procuratore. Sonda: `misura-carriera-1353.mjs` con `VOCI=1` (voci della Home accanto a classifica e ultima gara).
Restano per il giro 1392: altri testi di `mateEcho`, `SPOGLIATOIO_MOMENTS`, testi dell'agente, `STANCE_EVENT`.
