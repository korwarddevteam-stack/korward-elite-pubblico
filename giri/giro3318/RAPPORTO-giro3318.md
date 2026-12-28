# Giro 3318 · PO-3545 — Sotto il velo «Si entra in campo» il giro 3D si ferma

Richiesta: Antonio 28/12 10:57 UTC, «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi […] le prestazioni del gioco devono essere davvero importanti». A questo thread tocca la partita: il velo e l'ingresso in campo.

## Misura della causa
Il percorso è quello vero: salvataggio di carriera, «Continua», «Gioca vs», «Gioca la partita», «Ingresso in campo» toccato **subito**. CPU 4×, telefono 384×758, sonda `gioca3318.mjs` con il profilo CPU dal tocco fino alla fine del velo.

Il velo dura circa 29 s con il profilo acceso. Il filo principale è occupato per tutto il tempo, senza attese vuote:
- `readPixels` 5,5 s e `(program)` 3,2 s: è la scheda grafica simulata del banco;
- formazione 4,8 s, panchina 2,9 s, gesti 3,1 s, divise 2,3 s, volti 1,7 s;
- **giro 3D (`loop`) 3,6 s**, di cui 1,8 s nei mixer dei corpi (`_updateAvatarMixerLod`) e 0,6 s nel giro stesso.

Il disegno sotto il velo era già spento (giro 1237), ma il giro continuava ad aggiornare animazioni e logica di 23 corpi che nessuno vede. Quel tempo veniva tolto alla preparazione.

## Correzione
In `src/12-three-match-view.jsx`, nel giro (`loop`), prima della pausa del giro 1944, si applica la stessa regola della pausa: con il velo acceso (`_sotto1237()`), dopo due fotogrammi il giro esce subito. Niente logica, niente disegno, e il tempo di scena non corre, perché `last` segue l'orologio. Alla fine del velo il primo passo è lungo un fotogramma.

La preparazione non dipende dal giro: la prova 720b alza `__CPM_HYPER_COMPILED74` da sé, ed è quello il segnale che toglie il velo (src/15). L'ingresso, durante il velo, era già fermo al tunnel (`_hold74`).

- Interruttore: `__CPM_NO_G3318`.
- Testimone: `__CPM_W3318 = {s, f}`, cioè giri fermati e giri eseguiti sotto il velo, contati in entrambi i bracci.

## Ri-misura: velo dal tocco su «Ingresso in campo» alla prima schermata della partita
I bracci sono alternati nei due ordini. A = regola accesa, B = `__CPM_NO_G3318`.

| CPU | coppie | A (regola) | B (senza) | mediana A / B |
|---|---|---|---|---|
| 4× | 4 (ABBA BAAB) | 25,9 · 25,5 · 26,2 · 22,6 | 24,5 · 26,1 · 29,0 · 26,9 | 25,7 / 26,5 s |
| 8× | 4 (ABBA + BAAB) | 43,0 · 41,0 · 41,9 · 39,2 | 46,2 · 43,9 · 45,5 · 46,9 | **41,5 / 45,9 s** |

- A **CPU 8×** i bracci non si sovrappongono: il massimo di A è 43,0 s, il minimo di B è 43,9 s. La differenza è di −4,4 s, circa il 10%. A 8× conta il processore, come su un telefono lento.
- A **CPU 4×** la differenza (−0,8 s) sta nel rumore. Lì il banco aspetta la scheda grafica simulata, che gira in un altro processo e non viene rallentata: il tempo di CPU liberato non accorcia l'attesa. Lo conferma un secondo profilo con la regola accesa: il giro sparisce dal profilo, ma il velo resta di 29 s.
- **Sul telefono non confermato.** Lì la scheda grafica è vera, e il filo principale conta come a CPU alta.

## Cosa non cambia
- Disegno e movimenti dei corpi non cambiano: dopo il velo il giro riparte dallo stesso stato. L'ingresso, nella prova del guardiano, parte con 2,2-2,4 s di scena dopo 21 fotogrammi.
- Nitidezza e volti non sono toccati.

## Guardiano
`npm run velo-3318`, in `tests/visual/velo-3318.mjs`. Percorso vero senza banco, salvataggio `fixtures/carriera-2483.json`, tocco subito, CPU 4×.

- **Verde:** sotto il velo al massimo 4 giri eseguiti e almeno 5 fermati; dopo il velo l'ingresso parte, con almeno 20 fotogrammi e almeno 2 s di scena. Misurato: 2 eseguiti, 104 fermati, ingresso a 2,4 s di scena.
- **Rosso** (`CPM_ROSSO=1`, cioè `__CPM_NO_G3318`): deve fallire con almeno 10 giri eseguiti. Misurato: 23 eseguiti, 0 fermati, quindi fallisce come previsto.
- In `ci-runner.mjs` il guardiano è nella riga `src/12-|src/13-`.

## Sonde
In `/mnt/project-files/misure/giro3318/`:
- `gioca3318.mjs`: giocatore istantaneo, `PROF=` per il profilo del velo, `FL=` con l'elenco JSON delle bandiere;
- `ab.sh`: bracci alternati, `ORD=`, `CPU=`, `D=`;
- `velo.py`, `top.py`, `sub.py`.

## Catena
`node ci-runner.mjs giro velo-3318` su 7.999.786 con il giro 3281: **18/18 verdi**, compresi velo-3318 (verde e rosso), partita-vera e career-critical.
