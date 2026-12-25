# Giri 2330-2333 — gambe che partono col corpo, e tre spinte che non partono piu' secche

Richiesta di Antonio (25/12 01:44): «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».
Pezzo assegnato: la parte bassa del corpo in partita.

## 2330 (PO-2557) — l'eroe che riparte pattina per qualche fotogramma
Misura (film-1700, partite vere, corpi accesi): quando l'eroe riparte da fermo nell'esito, il corpo si muove gia' a 2-10 u/s
mentre la miscela corsa/riposo e' ancora sul riposo (peso di `idle` > 0,5): piedi fermi che scivolano. La stima della velocita'
(`_spS`) e la miscela (`_locB`) salivano a 6/s e 5/s per l'eroe (il giro 2209 le aveva alzate a 16/s solo per i compagni).
Ora `_up2330` (src/12, accanto a `_up2209`) le porta a 16/s anche per l'eroe quando accelera. Rosso `__CPM_NO_G2330`.
Guardiano: `eroe-fermo-2328` esteso (conta i fotogrammi dell'eroe tra 1,8 e 12 u/s con riposo > 0,5): verde 0, rosso 8.
`partenze-2209` ora spegne anche il 2330 nel braccio rosso: altrimenti la stessa stima accelerata nasconde il difetto che quel
guardiano cerca.

## 2331-2333 — scatti-2212 rosso sulla 7.999.706
Il treno ha visto `scatti-2212` rosso sulla 705 e sulla 706. Rifatto da solo sulla 706: rosso davvero (seme 6 hl 1: un corpo da
7 a 22 u/s in un fotogramma, un altro da 2,6 a 10). Trappole sulla posizione (setter su `position.x/z`, righe del precompilato):
**nessuna unione ha riportato il difetto**. Sono tre spinte vecchie (in main dal 23/12, versione 7.999.644) che la partita del
seme 6 non attraversava prima: le partite vere cambiano con ogni versione.
- **2331 (PO-2558)**, src/12 blocco del duello 226: la spinta che toglie l'avversario dalla strada dell'eroe in dribbling era a
  10 u/s subito e rovesciava il lato quando il corpo passava la linea dell'eroe (+0,33 u in un verso, poi nell'altro). Ora e' una
  velocita' che cambia al massimo di 90 u/s² e si smaltisce anche fuori dalla zona. Rosso `__CPM_NO_G2331`.
- **2332 (PO-2559)**, src/12 blocco 598 (scivolata del difensore): il passo partiva a 9-15 u/s in un fotogramma. Ora cresce al
  massimo di 60 u/s² dalla velocita' che il corpo aveva; sul muro col tiro in volo accelera quanto serve per arrivarci
  (2,6 × distanza / tempo², fra 60 e 400). Rosso `__CPM_NO_G2332`.
- **2333 (PO-2560)**, src/12 `_sulCorpo1863` (ultimo tratto del muro verso il pallone): passo a 12 u/s subito e direzione che
  girava in un fotogramma; ora velocita' che cambia al massimo di 30 u/s² e si smaltisce quando il passo finisce. Rosso
  `__CPM_NO_G2333`.

`scatti-2212`: verde 0 scatti e 0 sterzate, rosso (2212-2217 + 2331-2333 spenti) 6 scatti e 8 sterzate.

## Controlli
- `scatti-2212` VERDE · `eroe-fermo-2328` VERDE · `gambe-2208` VERDE · `muro-1596` VERDE.
- `muro-tocca-1863` ROSSO su gi46 az. 1, **anche con 2331-2333 spenti** (2 corse su 3 in parallelo): in quelle corse il tiro
  dura 0,28 s col difensore a 6,7 u, nessuno ci arriva (a 15 u/s fin dal primo fotogramma ne copre 4,2). Instabile sulla base.
- Gli altri guardiani: vedi il messaggio al treno.

## Fuori ambito
Le soglie dei guardiani non sono cambiate. Il passo del muro e la scivolata del fallo (631) restano a 15 u/s di tetto.
- `partenze-2209` VERDE (0,89 contro 0,61): il braccio rosso spegne anche 2330-2333, che accelerano la stessa stima o rampano le
  partenze; senza, il rosso stava a 0,72 e non vedeva il difetto.
- `frenata-2210` era ROSSO anche sulla 706 pulita (bf76ed31): il braccio rosso trovava 2 arresti (uno per seme) contro la soglia
  3. Ora pretende l'arresto in ogni seme: VERDE (verde 0). Il braccio rosso spegne anche 2331-2333.
- `scivolate-381` ROSSO identico sulla 706 pulita (eroe in mx-soccer-tackle p90 0,126 u e tackle-3 0,117 sopra il prato, soglia
  0,10): non toccato.
- `dribbling-226` VERDE 34/34 (1330 s) · `ferma-455` VERDE.
- Video: project-files `giri/giro2331/difensore-prima-dopo.mp4` (seme 6 hl 1, fotogrammi 85-190, prima a sinistra).
