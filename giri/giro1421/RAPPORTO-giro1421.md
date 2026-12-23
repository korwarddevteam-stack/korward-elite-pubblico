# Giro 1421 · PO-1648 — folla-1312 e presentazione-1313 rossi solo su GitHub: il browser del runner

Treno grande 51155370941 (main 3c8e1dfb): `folla-1312` «rosso NON SEPARA: alfa 255» e `presentazione-1313` «rosso NON SEPARA:
tifo «sagome», prova 429». Sul banco, sullo stesso commit (worktree di 3c8e1dfb), entrambi verdi con verde e rosso separati, anche
con `CPM_CPU_LENTO=6`.

## Causa misurata

Il runner di GitHub installa ogni volta l'ultimo Chromium di Playwright: nel log della corsa «Chrome for Testing 161.0.8219.4
(playwright chromium v1260)». Il banco ha il 158.0.8127.88 (`/opt/pw-browsers/chromium-1243`). Il 161 si scarica da
`https://storage.googleapis.com/chrome-for-testing-public/161.0.8219.4/linux64/chrome-linux64.zip` (host permesso) e si usa con
`CPM_CHROME=/tmp/c161/chrome-linux64/chrome`.

Col 161 il rosso si riproduce subito: `folla-1312` rosso `{"alfa":255,"maschera":0,"ridisegni":0}`, identico al runner.

Dentro la pagina (sonda a perdere, braccio rosso, Chrome 161): sull'atlante delle sagome la PRIMA `clearRect(0,0,w,h)` resta senza
effetto (pixel testimone letto subito dopo: alfa 255); una seconda pulizia lo svuota (alfa 0). Se prima della pulizia si disegna
o si legge un pixel, la prima basta. Su una tela nuova nella stessa pagina e in pagine vuote (tela 2048x512, con e senza
caricamento WebGL, con e senza save/clip, attese fino a 12 s) non si riproduce: la condizione esatta del 161 non e' trovata.
Il gioco non pulisce mai quell'atlante (lo ricrea da zero), quindi qui il difetto e' della SONDA, che simula la perdita con una
sola pulizia.

## Correzione (solo sonde)

`folla-1312.mjs` e `presentazione-1313.mjs`: la perdita si simula con `svuota()`, che pulisce finche' la tela letta per intero e'
vuota (al massimo tre volte) e mette il numero di pulizie nel risultato; il braccio rosso pretende che la sonda ci sia riuscita.
Soglie e criteri invariati.

| browser | folla-1312 verde / rosso (alfa) | pulizie | presentazione-1313 verde / rosso | pulizie |
|---|---|---|---|---|
| 161 prima | 255 / **255** (non separa) | 1 | sagome / **sagome** (non separa) | 1 |
| 161 dopo | 255 / 0 | [2,1] | sagome 429 px / dipinti 0 px | [2,1] |
| 158 dopo | 255 / 0 | [1,1] | sagome 481 px / dipinti 0 px | [1,1] |

## Per tutti i rossi «solo su GitHub»

Prima di cercare la lentezza del runner, rifarli col Chrome 161: e' la differenza piu' grossa fra banco e runner, ed e' gratis.

Voce aperta (non di questo giro): capire quale stato della tela fa perdere la prima `clearRect` al 161; se capita anche su tele
che il gioco pulisce e ridisegna (HUD, tabelloni), sul telefono con Chrome aggiornato si vedrebbero disegni sovrapposti.
