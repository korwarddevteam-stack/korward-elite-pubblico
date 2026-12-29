# Giro 3320 · PO-3547 — i gesti costruiti si calcolano una volta sola e si conservano sul telefono

**Richiesta (Antonio, 28/12 10:57 UTC):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento … le prestazioni del gioco devono essere davvero importanti.»

## Causa misurata
Sotto il velo «Si entra in campo», nel profilo a CPU 8x (giro 3318), la formazione costava 7,2 s; di questi 2,66 s erano
`_sterzata570`: la funzione che costruisce i gesti di ogni giocatore (clip rallentata + ossa mosse dalla tabella). Si rifaceva
identica a ogni partita e a ogni riapertura del gioco.

## Correzione (src/12, dopo `STERZATA570-FINE`)
- La funzione vera si chiama ora `_sterzata570v`; `_sterzata570` la avvolge.
- Chiave: versione del gioco · nome · lato · impronta della clip di partenza · impronta della tabella · impronta delle ossa
  (nomi, padri, posa) · interruttori `__CPM_NO_*` accesi. Qualunque cambiamento = chiave nuova = si ricalcola.
- Si conservano **solo le piste che la funzione crea**; le copie della clip di partenza si rifanno in memoria come prima
  (`_lenta2317`). Prima versione: 121 clip = 7,7 MB; ora 1,0-1,1 MB.
- **Prima di scrivere** la clip si ricostruisce dal riassunto e si confronta bit per bit con quella calcolata: se non coincide
  non si conserva (contatore `scarte`). Riassunto, verifica e disco partono 4 s dopo, una clip ogni 60 ms (non sotto il velo).
- IndexedDB `cpm-gesti3320`, letta in un colpo solo (`getAll`) 2,5 s dopo l'avvio; in RAM al massimo 2 MB, sul disco al massimo
  240 clip, le versioni vecchie si cancellano.
- Sul banco (`?cpmtest=1`) è spenta salvo `__CPM_DISCO3320`. Interruttore: `__CPM_NO_G3320`.
- Testimone `window.__CPM_W3320` {calcolate, riprese, scritte, scarte, ms, msr, msm, kb, pronto, primo}.

## Misure
- Guardiano `gesti-3320` (percorso vero, carriera di prova, CPU 4x, stessa partita riaperta):
  verde 121 clip calcolate in 1854 ms, 119 scritte (1117 KB), 2 scartate; dopo la riapertura **118 riprese, identiche bit per
  bit, in 207 ms**, 2 ricalcolate (le scartate). Rosso: 0 riprese, ricalcolate in 2141 ms.
- Partita successiva, CPU 8x, gioco riaperto, 8 corse alternate (A B B A B A A B):
  tempo dei gesti per partita **3,5-8,4 s → 1,7-2,0 s** (55-63 calcolate, 57-65 riprese in 0,25-0,36 s). La partita dopo ha un
  avversario nuovo: i nostri si riprendono, gli avversari si calcolano (la chiave contiene il nome).
  Disco pronto a 10,2 s, primo gesto a 20,8 s: la lettura arriva in tempo.
- **Velo sul banco: nessuna differenza misurabile** (A 49,0 s mediana contro B 46,8, corse sovrapposte, rumore 36-47 s):
  a CPU 8x il velo lo comanda la scheda grafica simulata. Il guadagno è tempo di filo principale; non confermato sul telefono.

## Guardiano
`npm run gesti-3320` (verde + rosso `CPM_ROSSO=1` → `__CPM_NO_G3320`), riga `src/12-|src/13-` della mappa.

## Fuori ambito
Disegno e movimenti dei corpi: nessuna clip cambia (verifica bit per bit). Restano nel velo: panchina, maglie, compilazione.
