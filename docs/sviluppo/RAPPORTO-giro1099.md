# Giro 1099 (PO-1329, numeri provvisori) — rossi 3D rimasti nel blocco rilasci

Mandato: i rossi 3D del collaudo rimasti in `BLOCCO-RILASCI.json` (corsa 50204408131, 18/12): spogliatoio-854, arrivo-750,
volti-1053, capelli-526, uno per commit. Regola di Antonio (16/12): scene 3D dettagliate, di qualita', credibili.

## Esiti
- **spogliatoio-854**: gia' fra gli «sbloccati» dell'ultimo treno grande; verde anche col metro nuovo del giro 1096 (753f1f6).
- **arrivo-750**: verde da solo sul banco, verde e rosso separano (9 tiri: arco chiuso a 0 m dal bersaglio nel verde, fino a 0,58 m
  nel rosso). Il rosso del treno era carico (molti TimeoutError nella stessa corsa). Nessuna modifica.
- **capelli-526**: rosso VERO, riprodotto da solo e deterministico: di giorno all'ingresso in campo il vice dell'allenatore ospite
  (chiave `vice/mister/new`, volto 587) ha 6,2 punti di chiaro all'attaccatura (soglia 5; tutti gli altri volti <= 3,5). La foto
  mostra una striscia grigio-chiara sulla tempia attaccata alla chioma e lungo la guancia: il ritratto 587 ha il riflesso del flash
  sul contorno di fronte e guance, che la cottura (contorno usato fino a 54 gradi, giro 488) porta sulla testa.
  Provato e tolto: smorzare il lucido in cottura su tutti i volti (pelle oltre il 12 % della pelle intorno riportata al 30 %):
  6,2 -> 5,8, la striscia resta (e' grigia, la pelle intorno non e' piu' scura). Correzione: `_LUCIDI1099` (src/01), lo staff non
  pesca piu' il volto 587 (i giocatori non lo usano: e' nell'elenco staff). Rosso `window.__CPM_NO_G1099`.
  Misure: capelli-526 VERDE (notte ingresso max 2,5 · serata 3,4 · giorno ingresso 1,4 · serata 3,5; il rosso della sonda vede la
  fascia 36-40 punti). Prova del rosso del giro: con `CPM_FLAGS=__CPM_NO_G1099` il vice torna 587 a 6,2 punti.
  Foto prima/dopo: project-files `giri/giro1099/vice-ospite-prima-dopo.png`.
- **volti-1053**: rosso vero DA SOLO (verde: mediana degli scuri 4,52 % contro la soglia 2,2), ma non per i volti: il guardiano
  contava come «ombra doppia» l'ombra VOLUTA sotto il mento del giro 1056, nata dopo di lui e accesa proprio in partita di giorno e al
  tramonto. Misurato (di giorno, 10 foto per braccio, scuri per decimo di riga del viso, 1056 accesa/spenta): righe 0,2-0,8 uguali,
  righe 0,8-0,95 4,3/0,7 e 5,6/0,5. Con 1056 spenta il verde torna 1,45 %. Correzione nello STRUMENTO: entrambi i bracci di volti-1053
  girano con `__CPM_NO_G1056` (l'ombra del mento ha il suo guardiano, ombra-1056); soglie invariate. Esito: verde 1,36 % (chiari max
  0,77), rosso 4,38 %: VERDE e il rosso si vede. Nota: in una passata il verde ha avuto una foto con chiari 3,28 % (soglia 3), nella
  successiva 0,77: la soglia dei chiari e' vicina al rumore fra corse, da guardare se torna.

## Fuori
- Il volto nuovo del vice (859) ha la basetta scura sulla tempia di sinistra (-6,4 punti, scuro e non chiaro): non e' il difetto del
  526, da guardare in un giro sulle teste cotte se Antonio lo nota.
