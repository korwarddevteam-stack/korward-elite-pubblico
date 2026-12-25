# Giro 2168 · PO-2395 — scatto all'inizio del gioco: le cache di presa e abbraccio non si copiano più in testo

Richiesta (coordinatore 25/12, con le parole di Antonio «ora concentriamoci sul realismo, la fluidità dei movimenti»): cercare i singoli
fotogrammi lunghi negli highlights e toglierne la causa lasciando pose e tempi identici.

## Censimento

- **Banco forzato** (`apriPartita780`, scene gi14/15/0/50/138/168 forzate, corpi accesi, notte, processore x2): nessun fotogramma oltre 2,5
  volte la mediana dalla scelta alla fine dell'esito. Sul banco i corpi sono già pronti quando la scena parte.
- **Partita vera senza banco** (salvataggio del banco v2, settimana con partita, tocchi veri, corpi accesi, processore x2, 3 minuti di
  gioco registrati con un involucro su requestAnimationFrame e il profilo CPU): il fotogramma peggiore è all'inizio del gioco, **549-663 ms
  di JS in un solo fotogramma**. Il profilo lo attribuisce a `_passoNaturale7` → `SkeletonUtils.clone` → `Object3D.copy` →
  `JSON.stringify(userData)` → `Texture.toJSON` → `toDataURL`: 386 ms in un tratto solo.
- Un aggancio su `Object3D.copy` dice cosa veniva scritto: `userData.a1025l` e `a1025r` (cache delle braccia dell'abbraccio dello scambio di
  maglia, giro 1025) del corpo «Scene», con dentro la maglia disegnata (`vis`) e le ossa. 10 trame trasformate in immagine.

È la stessa classe dei giri 1200 e 1952 (ossa e maglie in userData come proprietà normali). Le altre cache dello stesso tipo, scritte nello
stesso modo: `b874` (presa, giro 874), `b1025` (ossa dello scambio), `g1031l/r` (gambe), `v1031` (vita del corpo).

## Correzione (src/12-three-match-view.jsx)

`_nc2168(u,k,v)`: la cache si scrive come proprietà non enumerabile (come `_nc1952`), quindi `JSON.stringify` non la vede e la copia di
misura non la porta. Le sei funzioni restituiscono le stesse ossa; il controllo «la cache vale ancora» (`vis.visible`) è lo stesso. Prima la
copia riceveva una versione in testo inutilizzabile (che le funzioni scartavano comunque, perché `vis.visible` non esiste nel testo), ora
non riceve niente: pose e passi identici. Rosso `__CPM_NO_G2168` (proprietà normali).

## Misure

| | verde | rosso `__CPM_NO_G2168` |
|---|---|---|
| partita vera x2, fotogramma di JS più lungo nei primi 40 s di gioco | 223 ms | 663 ms |
| trame scritte in testo (`Texture.toJSON`) | 0 (0 ms) | 10 (148 ms) |
| guardiano, userData del corpo in testo | 0 KB | 5.370 KB |
| guardiano, copia di un corpo più lunga | 2 ms | 101 ms |
| guardiano, trame scritte copiando 8 corpi | 0 | 56 |

Non confermato sul telefono.

## Guardiano

`npm run copie-2168`: banco, corpi accesi; su 8 corpi in scena chiama le sei funzioni e giudica A cache presenti e stabili, B userData
sotto 20 KB e nessuna trama scritta copiando il corpo, C la copia trova le sue ossa. `CPM_ROSSO2168=1` deve fallire (verificato: boccia per
B). Riga MAPPA `src/12|src/13` e riga del file.

## Resta (prossimo giro)

- Nel verde il fotogramma peggiore all'inizio del gioco resta 223 ms: da attribuire.
- Primo disegno degli spalti: `_folla129Atlas` (atlante delle sagome) + `getImageData`, 166 ms in un fotogramma.
- `__CPM_PHASE` non esiste fuori dal banco: la sonda della partita vera non sa in che fase è il fotogramma.

## Giro dei controlli

`node ci-runner.mjs giro copie-2168` su 7.999.699 + questo giro: 17/18 verdi. Unico rosso `schermate-97` D17 («Sostieni il progetto»,
strisce), rosso anche su main 699 senza questa modifica (verificato nel giro 2167): non di questo giro.
