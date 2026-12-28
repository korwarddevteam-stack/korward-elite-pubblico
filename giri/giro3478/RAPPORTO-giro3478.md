# Giro 3478 · PO-3705 — la trama dei vestiti si dipinge una volta sola e si conserva sul telefono

**Richiesta (Antonio, 28/12 10:57 UTC):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento … le prestazioni del gioco devono essere davvero importanti.»

## Causa misurata
Profilo del velo «Si entra in campo» a CPU 8x, gioco riaperto, dopo 3319 e 3320 (49,1 s di profilo):
- la panchina (`_b720`) costava 6,9 s: vestiti `_vesti573g` 2,7 s, mani `_maniSu1884` 2,6 s, gambali 1,1 s;
- dentro i vestiti, la trama di giacca e pantaloni (`_trama573`) costava 1,3 s.

La trama ricolora maniche e gambe e lascia a pelle mani e scarpe. Si rifaceva identica a ogni apertura del gioco: la cache in memoria
(`_abitoTex573`) vale solo per la sessione.

## Correzione (src/12)
- In `_trama573`, dopo la cache in memoria, c'è una chiave per il disco. La chiave contiene:
  - versione del gioco, colore, tipo, scarpa;
  - impronta dei punti della trama di partenza a S×S, cioè esattamente quelli che la funzione legge (calcolata una volta per immagine);
  - impronta delle geometrie con punti, coordinate, ossa e pesi, più i nomi delle ossa;
  - gli interruttori `__CPM_NO_*` accesi.
- Trama e maschera della pelle si conservano come due PNG in IndexedDB `cpm-trame3478` (al massimo 64; le versioni vecchie si
  cancellano), insieme al conto dei punti vestiti e della mano.
- All'apertura c'è una sola lettura (`getAll`). In memoria restano le chiavi e i riferimenti ai Blob, mentre i byte restano sul disco
  fino alla decodifica. Prima la lettura avveniva al momento del bisogno, e col filo occupato aspettava fino a 5,8 s.
- Alla ripresa la tela nasce col disegno di partenza e la scena resta sotto il velo (`_TIENI1521`) finché le due immagini non sono
  decodificate. Se il disco non dà l'immagine, la trama si dipinge come prima sulla stessa tela (ripiego).
- La scrittura parte 4 s dopo, a partita avviata, una trama alla volta.
- Sul banco la regola è spenta salvo `__CPM_DISCO3034` (come il 3034). Interruttore `__CPM_NO_G3478`. Testimone `window.__CPM_W3478`
  {dipinte, riprese, ripiego, scritte, ms, lat, fine, kb}.

## Misure
- Guardiano `trame-3478` (percorso vero, carriera di prova, CPU 4x, stessa partita riaperta):
  - verde: 6 trame dipinte in 643 ms, 6 scritte (604 KB); dopo la riapertura **6 riprese, identiche bit per bit con la maschera**,
    l'attesa più lunga 1,1 s, 0 ripieghi, 0 ridipinte;
  - rosso: 0 riprese, ridipinte in 705 ms.
- Partita successiva, CPU 8x, gioco riaperto, 8 corse alternate:
  - pittura delle trame **1,12-1,35 s → 0,39-0,47 s** a partita (4 riprese, 2 dipinte per l'avversario nuovo);
  - attesa delle riprese 1,7-2,6 s, tutte pronte prima della fine del velo.
- **Velo sul banco: nessuna differenza misurabile** (A 39,95 s mediana contro B 39,6, corse sovrapposte). A CPU 8x comanda la scheda
  grafica simulata. Il guadagno è tempo di filo principale; non è confermato sul telefono.

## Guardiano
`npm run trame-3478` (verde + rosso `CPM_ROSSO=1` → `__CPM_NO_G3478`), nella riga `src/12-|src/13-` della mappa.

## Fuori ambito
Il disegno non cambia: i pixel di trama e maschera sono identici bit per bit. Restano nel velo: mani della panchina (`_posaMano1882`
1,7 s), gambali, maniche, compilazione.
