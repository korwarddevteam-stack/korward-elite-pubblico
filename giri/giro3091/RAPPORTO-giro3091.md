# Giro 3091 · PO-3318 — la memoria si ferma dopo la 3ª partita (guardiano memoria-3091)

Richiesta (coordinatore, 26/12 23:48 e 23:49, correzione del treno): controllare subito che la 4ª partita non superi la
3ª di oltre 10 MB. Il tetto di `memoria-938` (400 MB) **non si cambia** in questo giro: si sceglie dopo il giro 3083
(volti più leggeri), sui numeri nuovi. Nessun codice di gioco toccato.

## Perché serve
Sulla 754 `memoria-938` era rossa a 418 MB, con una scena sola e gli oggetti 3D uguali alla 1ª partita
(15.684 contro 15.676): cresceva solo la cache dei volti, che si riempie a 48 teste alla 3ª partita. Il robot coi
tocchi veri (7 partite, misure/tenuta-754) restava fra 392 e 393 MB dalla 3ª alla 7ª. Un tetto assoluto non separa
«la cache si è riempita» da «una partita resta in memoria»; il confronto fra due partite consecutive a cache piena sì.

## Come misura
`memoria-275.mjs` con `CPM_PIANO3091=1`, quattro partite di **carriera** (`CPM_CARRIERA1235=1`): nel percorso dei
provini la 4ª non esiste, dopo il 3° provino arrivano le offerte dei club (misurato: la tappa «avvio-4» trovava 0 scene).
- All'avvio della 3ª si tolgono gli agganci di collaudo `window.__CPM*` **tranne** autoplay, fase e carriera, che
  servono a giocarla e ad arrivare alla 4ª. All'avvio della 4ª si tolgono tutti, come in `memoria-938`.
- Verde: all'avvio della 4ª una scena sola **e** heap dopo GC ≤ 3ª + 10 MB (`CPM_PIANO_MB3091`).
- Rosso: `CPM_ROSSO=__CPM_NO_G2482` (la scena della partita vecchia resta): scene ≥ 2 o heap oltre.
- Sonda cieca (penultima pulita non misurata) = uscita 2.

## Misure (banco, 7.999.754 + ramo, Chrome del banco)
| braccio | 3ª pulita | 4ª pulita | scene | esito |
|---|---|---|---|---|
| verde | 451 MB | 404 MB | 1 → 1 | ✅ PASS |
| rosso `__CPM_NO_G2482` | 1.013 MB | 1.247 MB | 4 → 5 | ✅ rosso come atteso |

Ritratti 48 → 48 in entrambi i bracci: la cache era piena prima del confronto. La 4ª sta sotto la 3ª perché
all'avvio della 3ª la coda dei volti sta ancora cuocendo (40 su 48 cotte).

## Guardiano
`npm run memoria-3091`: i due bracci in parallelo (~30 min), verde se entrambi escono 0. Riga della MAPPA:
quella di src/12-13, accanto a `memoria-938` (`npm run mappa-unica` verde).

## Per il tetto di memoria-938 (da scegliere dopo il 3083, dal coordinatore)
Misurato sul ramo col 3083 (`claude/project-thread-soxrmh`), `memoria-938` invariato:
tre corse per lato, sempre una scena e 48 ritratti.

| disco dei volti | corsa 1 | corsa 2 | corsa 3 |
|---|---|---|---|
| acceso (`__CPM_DISCO502=1`, come il telefono) | 400 MB | 422 MB | 444 MB |
| spento (com'e' oggi `memoria-938`) | 454 MB | 430 MB | 430 MB |

Fra due corse uguali il banco varia fino a 44 MB; il disco vale ~12 MB (lo spessore che il 3083 toglie dopo la
scrittura), quindi con tre corse le due condizioni non si separano. 

### Il tetto è stato alzato: 400 → 470 MB, col disco acceso
Scelta provvisoria del coordinatore (27/12 02:24, «facile da cambiare»), sulla mia proposta. `memoria-938` gira ora
con `CPM_DISCO502=1` e `CPM_MB938=470` (anche i due bracci rossi). Perché: col disco acceso la corsa più alta è 444 MB,
con quello spento 454 MB; fra corse uguali il banco varia fino a 44 MB, e 400 cadeva dentro quel rumore. Il tetto non
deve più distinguere la cache piena da una partita trattenuta: quello lo fa `memoria-3091` (rosso a 1.013-1.247 MB).

⚠️ **Il tetto nuovo accetta una crescita che nessuno ha spiegato.** Quando il guardiano è nato (12/12, 7.999.287) la
3ª partita misurava 322 MB col tetto a 400; oggi 400-454 MB, cioè circa 100 MB in più, con gli oggetti 3D al livello
della 1ª partita. Nell'heap le 48 teste ne spiegano 13-17 MB (giro 3092). Da dove viene il resto è la voce successiva
proposta (prestazioni e stabilità, dal 27/12). Le due misure sono confrontabili solo in parte: stesso banco, ma il
percorso dei provini e il numero di volti in coda sono cambiati da allora (non verificato). Il 3083 toglie lo spessore dei capelli solo dopo la scrittura sul
disco dei volti, che sul banco è spento: il disco va acceso (`__CPM_DISCO502=1`) per avvicinarsi al telefono
(non confermato sul telefono).

## Rituale
- `memoria-3091` verde e rosso misurati a parte (tabella sopra), `npm run mappa-unica` verde.
- `memoria-938` nuovo (disco acceso, tetto 470) su questo ramo (sopra la 754, senza il 3083): ✅ 415 MB, una scena.
- ⚠️ La catena `giro memoria-3091` (18 passi, piu' di un'ora: il guardiano da solo ~50 min) **non e' arrivata in fondo**:
  la macchina della sessione si e' riavviata due volte a meta' (02:44 e 03:30 UTC) e una corsa interrotta non vale.
  Le 17 sentinelle non sono state rigirate su questo commit (il commit tocca solo sonde e script). La giudica il treno.
