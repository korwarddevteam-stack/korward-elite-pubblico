# Giro 1163 · PO-1389 — la parata sul pullman: piedi sul tetto, la rosa intera col mister, bambini fra i tifosi

**Richiesta di Antonio (21/12 14:26, con foto):** «I giocatori hanno i piedi sotto il livello del tettuccio, sembra che stanno con i piedi
nell'acqua. Inoltre sul tetto dell'autobus e pullman ci dovrebbero essere anche tutti gli altri giocatori e il mister. E poi nella folla 3D
ci metterei anche qualche bambino a questo punto e non solo adulti.» (e 14:27: dettagli di qualità, credibili e realistici)

## Misura (prima)
Sonda sui vertici delle scarpe di ogni corpo, nel riferimento del pullman, 412x915, corpi accesi:
- piano scoperto (raggio dall'alto sulla scocca): **5,40** in tutti i punti;
- corpi posati a 5,30, **suole a 5,28-5,34**: 6-12 cm dentro il pavimento. È il «piedi nell'acqua».
- sul tetto 8 corpi (l'eroe e 7 compagni), nessun mister; tifosi solo adulti (72).

## Correzione (src/16, `ParataBus3D`, rosso `__CPM_NO_G1163`)
1. **Suole sul tetto** (`_suola1163` / `_appoggia1163`): una volta per corpo si misura la suola vera sui vertici e lo scostamento dalle ossa
   del piede; a ogni giro di fotogrammi (un terzo dei corpi per fotogramma, l'eroe sempre) il corpo si alza quanto serve perché la suola stia
   a 5,40, mai sotto la quota di riposo (un saltello resta un saltello).
2. **La rosa e il mister**: 16 giocatori (l'eroe davanti, 15 compagni su sei file alternate da tre e da due, i laterali girati verso la via,
   quelli al centro verso la marcia) e il **mister in tuta del club** a sinistra dell'eroe che applaude (`rohr-standing-clapping`, volto
   dalla figurina del mister, nome dal salvataggio: nuova prop `coachName`). Le quattro file dietro metà tetto usano il corpo leggero (lod2).
3. **Bambini fra i tifosi**: circa un tifoso su quattro della prima fila (8 su 36) diventa un bimbo col modello leggero del giro 1109
   (`bimbo1108`, pilotato dal corpo del tifoso come le mascotte), in maglia del club; si liberano all'uscita (`libera1109`).
Tutto vive dietro il giro 705 (`_g705`): il rosso `__CPM_NO_G705` resta la scena di prima.

## Misura (dopo)
Guardiano nuovo `npm run parata-1163` (riga src/16 della MAPPA):
- verde: 16 + mister, **suole 5,400-5,420** in tre momenti (51 campioni, 0 sotto 5,39), 8 bambini in scena;
- rosso `__CPM_NO_G1163`: 8 corpi, suole 5,283-5,344 (24/24 sotto), niente mister, niente bimbi.

**Costo (banco, rendering software, 412x915):** 7,5 → 6,0 fotogrammi al secondo; heap JS +5…15 MB (rumoroso fra corse: 63→71, 66→81, 77→72).
Misurato da dove viene: nascondendo i corpi in più si torna a 7,0; togliendo solo le loro animazioni no (4,8), i bimbi non pesano (6,2→6,0).
È il disegno dei corpi (7 maglie con ossa ciascuno), non le animazioni; il corpo leggero dietro non cambia i fotogrammi ma risparmia memoria.
Sul telefono la scheda grafica fa la pelle delle ossa in hardware: il banco esagera, ma lo dico.

## Guardiani vicini
- verdi: parata-1163 (nuovo), parata-198 (17 corpi, 0 figurine), pullman-204, alzata-trofeo, parata-705 (rosso ancora visibile: sotto
  `__CPM_NO_G705` la 1163 è spenta), test:logic 81/81, mappa-unica 0.
- **parata-838** braccio A rosso («eroe in primo piano 0,093-0,115 del ciclo < 0,12»): **già rosso senza questa modifica** sul banco
  (stessa corsa con `__CPM_NO_G1163`: 0,099). Non causato da me. Il guardiano ora esclude il mister dai «compagni che salutano» (il
  mister applaude, non alza le mani): prima della correzione B dava «1 compagno con le mani ferme».
- non girati: pelle-240 (lungo), statura-eroe-431, cerimonie-192 (non tocca la parata oltre ai corpi).

## Foto (412 px)
`docs/sviluppo/giro1163/confronto-primo-piano.jpg` (l'inquadratura della foto di Antonio: prima | dopo), `confronto-tetto.jpg`,
`mister-sul-tetto.jpg`, `bimbo-fra-i-tifosi.jpg`.

## Voce nuova
Nessuna. Possibile seguito (da proporre): parata-838 A, quota del primo piano dell'eroe sotto soglia sul banco anche prima.
