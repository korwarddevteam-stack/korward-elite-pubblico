# Rapporto giro 1022 — PO-1211 «migliora tutti gli highlights, rendili sempre più realistici possibile»

Ramo `claude/project-thread-oegsdt`, base 7.999.363 (repo pubblico). GAME_VERSION non toccata, docs/governo non toccata.
Lavoro a pezzi: questo rapporto cresce a ogni pezzo.

## Passo 1 — Elenco dei difetti di realismo (misurato, non a occhio libero)

Sonda nuova `tests/visual/misura-1022-filmini.mjs` (sonda, non guardiano): partite vere dal salvataggio S12, pilota automatico,
**corpi accesi**, schermo **412×915**, teatro acceso. Durante le fasi `hl_*` fotografa lo schermo e annota tipo d'azione, esito,
pallone, eroe e portiere. Sei partite (semi 1234, 99, 7, 2021, 55, 808), **39 highlight** filmati.
Limite dichiarato: in headless i fotogrammi sono radi (uno ogni ~0,6 s reali, il tempo di scena scorre lento); il movimento fine
(piedi che scivolano, scatti di camera) non si giudica qui. Nessun gol dell'eroe, nessun rigore e nessuna punizione nel campione:
per quei tipi non ho misura, quindi non li metto in elenco.

Ordinati per impatto visivo (il più evidente in alto):

| # | Tipo | Difetto visto | Dove (seme, highlight) | Stato |
|---|---|---|---|---|
| 1 | Cross parato | «Il portiere esce e blocca il cross», ma il portiere resta sulla linea, il pallone cade a terra 2,7 m davanti a lui e rotola verso il campo fino a 5,6 m: testo e 3D si contraddicono | 1234 h4 (68') | **corretto, pezzo 1** |
| 2 | Dopo ogni esito non-gol (muro, parata, respinta, contrasto) | il pallone resta fermo nel cerchio della zona e i 22 stanno immobili per 9-22 s reali: nessuno va sul pallone vagante | 1234 h1/h6/h7, 55 h5, 99 h2 | da fare (pezzo 2) |
| 3 | Contrasto finito in fallo | la scivolata parte lontano dal portatore, il pallone se ne va da solo, nessuno cade: fallo fischiato senza contatto visibile | 1234 h1 (7') | da fare |
| 4 | Colpo di testa murato | il difensore «mura» un colpo di testa con una scivolata a terra: gesto incoerente con l'altezza del pallone | 1234 h6 (88') | da fare |
| 5 | Conclusione di prima murata | prima del muro il pallone sale a campanile sopra la testa dell'eroe e poi riappare a terra fra i piedi del difensore | 1234 h7 (93') | da fare |
| 6 | Cross dalla fascia | l'eroe e il suo marcatore si compenetrano nel gesto del cross (due corpi uno dentro l'altro) | 1234 h4 | da fare |
| 7 | Cross e testa, camera | dopo il cross la regia resta sull'eroe lontano: la presa/parata in area si vede piccola o non si vede | 1234 h4, 55 h5 | da fare |

## Pezzo 1 — La presa del portiere sul cross finisce in mano (rosso `__CPM_NO_G1022`)

**Causa misurata.** Sul cross parato col gesto della PRESA (`gk_catch`, non il tuffo che il testo chiede col giro 23) l'arco arrivava
alla quota del prato (0,22) 1 u davanti al portiere, il post-arco gli dava un rimbalzo (`deflect`, VY 0,8) e il pallone rotolava
verso il campo; il portiere si spostava solo di lato e chiudeva le mani sul vuoto. Guardiano col braccio rosso: pallone a terra
(quota 0,22) a **7,3 · 7,6 · 7,4 · 7,8 u** dal portiere, 0 fotogrammi su 57 «in mano».

**Cosa cambia (src/12):**
1. All'armo della presa: il portiere **esce** di 2,2 u verso il cross (mai oltre 3,2 u dalla linea), l'arco arriva a quota 1,42
   (mani, come la presa del portiere di casa del 7.238) 0,5 u davanti al punto d'uscita.
2. Nell'ultimo tratto del volo il pallone converge sulle **mani vere** del corpo (stesso blocco «Presa del portiere» del portiere di
   casa, ora usato anche per quello avversario).
3. Niente respinta dopo l'arrivo.
4. Per il resto della scena il pallone resta fra le mani (mani vicine) o al petto (clip finita), ultimo scrittore prima del disegno,
   firmato `presa1022` (codice scrittore 34). Testimone solo-sonde `__CPM_W1022`.

**Cosa NON cambia.** Il tuffo sul cross quando il testo dice «tuffo», le parate sui tiri, il portiere di casa, gli esiti, i testi, la
camera. A corpi spenti (banco del gate) non cambia la posizione del pallone durante il volo se non per la quota d'arrivo.

**Misure.**

| braccio | scene | pallone «in mano» (quota ≥ 0,6 e entro 0,9 u) | distanza mediana | quota mediana | portiere fuori dalla linea |
|---|---|---|---|---|---|
| rosso `__CPM_NO_G1022` | gi16 · gi83 · gi100 · gi93 | 0/19 · 0/17 · 0/21 · 0/22 | 7,3-7,8 u | 0,22 | — |
| verde | gi16 · gi83 · gi100 · gi93 | 21/21 · 21/21 · 21/21 · 22/22 | 0,27-0,35 u | 0,95 | 2,0-2,1 u |

Foto prima/dopo: `docs/sviluppo/giro1022/presa-prima-dopo.jpg`.

**Controlli.**
- `npm run presa-1022` (nuovo guardiano, riga nella MAPPA `src/12|src/13`): verde 3/3, rosso vede il difetto 3/3.
- `npm run portiere-295` (regola «la parata si chiude al portiere», tocca lo stesso ramo): verde col verde, rosso col rosso.
- `npm run test:logic`: verde. `npm run mappa-unica`: verde.
- **Non girati qui** (pesanti, li gira il treno su Actions): gate `validate-situations`, `partita-vera`, `replay`, `career-critical`,
  `save-compat`. Il gate gira a corpi spenti: la presa cambia solo quota d'arrivo e coda della scena del cross parato forzato.

## Cosa resta aperto
I difetti 2-7 dell'elenco, uno per pezzo. Prossimo: il 2 (dopo l'esito qualcuno va sul pallone vagante).
