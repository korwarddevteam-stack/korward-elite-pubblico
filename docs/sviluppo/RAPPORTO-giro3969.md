# Giri 3969-3972 · PO-4196-4199 · prima prova su iPhone vero (30/12)

Prima prova del gioco su un iPhone vero (online 7.999.825). Parole di chi prova: «non si capisce bene dov'è la palla… troppo veloce vanno», «Ma audio non ne ha?».
Decisione di Antonio, 30/12 19:00: «Devi diminuire la velocità in modalità campo e lasciare invariata la modalità salienti e far vedere di più il pallone.
Nella modalità campo poi sarà il giocatore a scegliere la velocità 1 per 1,5 o 2 per.»

| Giro | Causa misurata | Cosa cambia | Rosso |
|---|---|---|---|
| 3969 pallone | cerchietto di circa 5 punti fra pedine da 13, quasi tutto bordo scuro | 0,56 della pedina (era 0,34), anello bianco bordato di scuro, alone chiaro; in campo e nei salienti | `__CPM_NO_G3969` |
| 3970 audio | iPhone in silenzioso, e contesto audio che Safari può rifiutare al primo contatto del dito | `audioSession` «playback» («ambient» col muto del gioco); si riprova al rilascio del dito | `__CPM_NO_G3970` |
| 3971 pizzico | Safari ingrandisce la pagina con due dita | gesto annullato | `__CPM_NO_G3971` |
| 3972 velocità | fino al primo highlight i minuti correvano a 2x (giri 115 e 3281) | 1x dal primo minuto; tre tasti 1x · 1,5x · 2x sotto il campo, scelta salvata; salienti invariati | `__CPM_NO_G3972` |
| 3972b campo vuoto | dopo «Continua» la tela si montava vuota e il primo disegno partiva al fotogramma dopo | primo disegno prima che la tela si veda | `__CPM_NO_G3972B` |

I tre tasti ci sono sul telefono in verticale con testo sotto il 150%, eroe in campo. Altrove (PC, orizzontale, testo molto grande, panchina) resta il tasto
unico in testata. Dove ci sono i tre tasti la testata non ha la velocità, nemmeno nelle scene, dove i minuti sono fermi.
Chi aveva già scelto 1,5x o 2x ritrova la sua scelta. Lo stacco nero voluto di fine azione non è cambiato (sul video 0,17-0,18 s).

Effetto da sapere: con «playback» il gioco ferma la musica di altre app sull'iPhone; col muto del gioco no.

## Prove
Verdi sulla versione finita: iphone-vero-3969 (verde e rosso), campo-nero-3972 (verde e rosso), fermo-3190, fascia-3194, pallino-278, pulsantini-658, tasti-498,
momento-173, campo-2986, salienti-2987, match-speed (1779 · 1140 · 914 ms al minuto), match-speed-change, match-sequence, sfondo-ritorno, partita-vera, test:logic,
design-system, tema-unico, save-compat, mappa-unica. Verdi su una stesura precedente dello stesso ramo: ritmo-3281 (1717 ms al minuto prima del primo highlight; rosso 899),
career-critical, passaggio-476, ritmo-1979, tocchi-3891, typing-shortcuts, accessibilita-234, regia-3493, volumi-3517.

Rossi o non giudicati anche sulla base ad149233: testata-209 (verde del tabellino non letto), prima-partita-237 (parsing 220 ms sulla base, 290-472 qui, tetto 200; gia' fra i
rossi dichiarati), testo-grande-400 (nomi delle squadre a fine partita al 130/200%), partita2d-151 (oltre 15 minuti, non giudicata), campo2d-2198 (la prova non arriva in partita).

cronaca-testo-533: al 200% su 375 px il riquadro prendeva la misura nuova del testo al minuto dopo, che ora dura 1,7 s: la prova aspetta 2 s invece di 0,45. Il caso che falliva (gioco, 375 px, 200%) ora e' verde e il rosso taglia; le ultime misure girano alla consegna.

Prove cambiate per la decisione di Antonio: ritmo-3281 (1x al posto della corsa a 2x), pallino-278 (tetto 0,60 e anello). Riparata: match-speed-change (cercava un tasto che non esisteva).
Non girato: il gate completo delle scene.

## Aperto
- Comportamento di Safari vero (audio, pizzico) simulato in Chromium: lo conferma solo un nuovo tentativo sul telefono.
- Il secondo campione nero del collaudo (81', riquadro tutto nero senza statistiche) ha l'aspetto dello stacco nero voluto, allungato dal banco a CPU 4x:
  non riprodotto a parte. Da rigirare col robot del collaudo da giocatore sulla versione nuova.
