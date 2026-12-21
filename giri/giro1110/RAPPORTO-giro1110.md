# Giro 1110 · PO-1341 (provvisorio) · tiri-367 rosso (noto del runner)

## Causa misurata
- Sul runner: «gi3 tiro-potenza provocato: non giudicato (scelta dopo 5 giri del pressing di scena, servono 4)».
- Il ciclo del pressing (src/15) gira a orologio da polso (550 ms nelle scene d'area); la sonda sceglie un fotogramma dopo il 4° giro.
  Sul runner un fotogramma può durare più di 550 ms: fra due fotogrammi passano due giri e la scelta cade al 5°.
- Dal giro 688 il portiere logico fa al più 4 passi (`gkBase688Ref.k <= 4`): al 5° giro sta esattamente dove stava al 4°. Il lato del
  tiro fuori (che dipende dal portiere) è lo stesso; il «non giudicato» era dello strumento.
- Sul banco: `CPM_SOLO=verde` → 19 tiri giudicati su 19 · mediana 1,16 m · massimo 4,00 m → «✅ tiri-367 VERDE».

## Correzione (solo guardiano)
- `tiri-367.mjs`: la scelta vale se il pressing ha fatto ALMENO 4 giri (era: esattamente 4). Nessuna soglia di distanza cambiata.

## Misure
- verde sul banco prima della modifica: VERDE (19/19). La modifica allarga solo il caso «5 o più giri», che sul banco non capita.
- `CPM_NO_G680=1` (attese di parete): resta ❌ ROSSO (scelte senza giri del pressing, «non giudicato») → il rosso del giro 680 vede ancora.
- Il verdetto sul runner lo dà il prossimo treno.
