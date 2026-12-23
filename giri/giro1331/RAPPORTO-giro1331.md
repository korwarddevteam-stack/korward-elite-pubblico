# Giro 1331 · PO-1558 — Fluidità degli highlights: i corpi nascosti non si ricalcolano

**Richiesta (coordinatore 22/12):** fluidità durante gli highlights a processore x2/x4, dopo i corpi in più in area (giro 1272) e la
camera del giro 1261; se la punizione dalla fascia rallenta, alleggerire i corpi lontani.

## Misura (banco, corpi accesi, 412x915, fase di scelta, sonda /tmp/sonde/hl.mjs)
Calcolo del ciclo di disegno per fotogramma (somma dei rAF dello stesso fotogramma), processore x4, coda delle teste vuota:

| scena | 1272 acceso | 1272 spento |
|---|---|---|
| gi14 punizione fascia sx | 65 ms | 59 ms |
| gi15 punizione fascia dx | 73 ms | 65 ms |
| gi0 | 62 ms | 55 ms |

La punizione dalla fascia costa ~10% più delle altre scene: non è il difetto. Il profilo CPU mostra invece `updateMatrixWorld`/`traverse`
come voce più grande dopo il disegno: la scena ha **13.592 nodi, se ne disegnano 2.140**. I nascosti, ricalcolati a ogni fotogramma:
22 bambini dell'ingresso (199 nodi l'uno sul banco, 85 dopo il ritiro del bimbo nel gioco vero), i corpi fuori dal roster della scena
(253 l'uno) e le due versioni lontane di ogni corpo (lod, 84 l'una).

## Correzione (src/12, `dorme1331`)
Su radici dei corpi del campo, loro versioni di dettaglio e radici dei bambini: un ramo nascosto salta `updateMatrixWorld`; quando torna
visibile (setter di `visible`) si ricalcola subito dalla matrice del genitore, così chi legge mani/piedi nello stesso fotogramma (cambio di
lod) trova la matrice giusta. `getWorldPosition`/`Box3.setFromObject` usano `updateWorldMatrix`, non toccato. Rosso `__CPM_NO_G1331`;
`__CPM_NO_G1331S` toglie solo il ricalcolo al riapparire.

**Dopo:** matrici della scena **4,0 → 1,8 ms a fotogramma** a processore pieno (circa 9 ms in meno a x4); calcolo per fotogramma a x4 gi14
75 → 64 ms, gi15 71 → 64, gi0 invariato (misure rumorose ±10%).

## Guardiano `npm run fluidita-1331` (verde + rosso)
Verde: ≥22 rami dormienti (misurati 114), matrici ≤ 0,6 × rosso (1,79 contro 4,04 ms), cambio di dettaglio forzato su un corpo spostato:
ossa della versione appena mostrata identiche a un ricalcolo completo (scarto 0). Prova che il guardiano vede: `CPM_SENZA_SETTER=1` →
scarto 74,7, verde cade. Riga MAPPA `src/12-|src/13-`.

## Controlli
fluidita-1331 verde+rosso · piedi-252 · bimbi-1095 · walkout-fermi-197 · hero-in-frame · avvio-1237 · gk-dive-sync · quick-gate ·
test:logic 81/81 · mappa-unica. **Non girato:** gate completo validate-situations (gira a corpi spenti, il cambio vive sui corpi accesi) e
partita-vera: li lascio al treno.

## Resta
Mixer e posture (`_updateAvatarMixerLod`, `_corrPostura23`, `_spalle146`) girano anche sui corpi nascosti del roster: altro pezzo possibile.
