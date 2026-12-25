# Giro 2170 · PO-2397 — i volti non si cuociono mentre l'azione si muove

Richiesta (coordinatore 25/12 04:00): misurare se la coda delle teste lavora anche durante gli highlights e quanto toglie a ogni
fotogramma; se pesa, rallentarla o fermarla mentre l'azione si muove e recuperare nelle pause, nei menu e nel gioco 2D. Condizione:
nessun volto in ritardo in un primo piano.

## Misura (partita vera, senza banco, corpi accesi, processore x2, 200 s di gioco)
Involucri su `requestAnimationFrame` e `MessageChannel` (ogni fetta della coda `_msg534` con la fase in cui gira).

| fase | cottura | fette |
|---|---|---|
| playing (2D) | 215 ms/s | 20/s |
| hl_intro | 40 ms/s | 4/s |
| hl_choose | 41 ms/s | 4/s |
| hl_result | 44 ms/s | 5/s |

La coda NON si fermava negli highlights: dal giro 508 scende alla fetta minima (8 ms) ma passa prima di **ogni** fotogramma
(57 su 57), 9,4 ms di cottura in mediana fra due fotogrammi, 21,6 al 95° percentile, 39 al massimo. A 40 ms al secondo una testa
(~2 s di lavoro) vuole circa 50 s: durante l'azione non se ne finisce quasi nessuna, quindi il lavoro tolto al fotogramma non serve
ai primi piani della scena in corso.

## Correzione (src/16, `_cotto496` → `passo`)
In `hl_intro`, `hl_move` e `hl_result` la coda aspetta (riprova ogni 100 ms) e riprende nella scelta (`hl_choose`, scena ferma), nel
gioco 2D, nei menu e fra un highlight e l'altro. Tetto di 8 s per fase, poi torna la fetta minima. Trama, ordine della coda e volti
non cambiano. Testimone `window.__CPM_C2170`, rosso `__CPM_NO_G2170`.

## Dopo (stessa sonda, due pagine in parallelo)
| | verde | rosso (`__CPM_NO_G2170`) |
|---|---|---|
| fotogrammi highlight con una fetta prima | 64 su 137 (quelli della scelta) | 55 su 55 |
| cottura fra due fotogrammi, mediana / p95 / max | 0 / 17,5 / 36 ms | 10,1 / 31,1 / 45 ms |
| volti cotti dopo ~155 s di gioco | 19 | 16 |

Nessun volto arriva più tardi: la cottura totale cala di ~5% e si recupera nel 2D (215 ms/s). Precedenza ai volti della prossima
scena: non aggiunta, la coda li serve già in ordine di richiesta e la scelta (ferma 2-8 s) cuoce prima dell'esito. Non confermato sul
telefono.

## Guardiano `npm run cottura-2170`
Banco, corpi accesi: due scene forzate con la coda piena, campione ogni 100 ms del contatore della coda con la fase. A cottura nei
primi 8 s delle fasi in movimento <= 25 ms · B la coda riprende nella scelta · C testimone con attese.
Verde 17 ms in movimento (462 ms nella scelta) PASS · rosso `CPM_ROSSO2170=1` 731 ms, boccia per A.
