# Giri 3076-3077 · PO-3303, PO-3304 · Scene 3D: i casi «a volte»

Richiesta di Antonio, 26/12: «occhio ai tempi di caricamento delle scene 3D, a volte ci mettono davvero tanto».
Seguito del blocco 3033-3037. Tempi del banco (telefono 384x758, processore x2, scheda grafica simulata): valgono come confronto fra due bracci. Il telefono vero non e' misurato.

## 3076 · Subito dopo una partita
- Misura: firma e spogliatoio, riaperte, 1,7-2,9 s; dopo una partita 4,5-5,9 s.
- Causa: la partita buttava il contesto grafico parcheggiato del giro 3033. Il profilo mostra che il tempo in piu' e' attesa della scheda grafica.
- Strada scartata: salvare i programmi sul disco e riprepararli a riposo nella Home. Trovati pronti 30 su 30, tempo uguale (5,4-7,0 s contro 5,2-6,1). Anche disegnandoli una volta con un triangolo: 5,4-6,5 s. Il costo e' legato allo stato vero di ogni disegno.
- Correzione: durante la partita resta un solo contesto, senza trame ne' geometrie, coi 36 programmi piu' recenti. Solo se `navigator.deviceMemory` e' almeno 6. Si butta con l'app sullo sfondo o se la partita perde il suo contesto.
- Dopo: 1,7-2,4 s.
- Costo: 14-24 MB nel processo grafico. Senza tetto, dopo la parata (57-59 programmi) sarebbero 40-60.
- Guardiano `npm run dopo-partita-3076`, rosso `__CPM_NO_G3076`.

## 3077 · Due preparazioni insieme
- Misura: firma a gioco riaperto 8,1 s da sola; 12,1-14,3 s se si apre mentre la Home cuoce il volto di un altro.
- Causa: la cottura gia' iniziata continuava sotto il velo, con le fette grandi pensate per i volti della scena.
- Correzione: il volto della Home si mette da parte a meta', lascia il turno e riprende quando la scena si vede (al massimo dopo 30 s). Se la scena vuole proprio quel volto non si ferma.
- Dopo: 7,8-8,2 s.
- Guardiano `npm run insieme-3077`, rosso `__CPM_NO_G3077`.

## Memoria del telefono piena (solo misura)
- Spazio del sito ridotto a 100 KB: nessun errore e nessun blocco. La riapertura della firma resta a 14,2-14,3 s invece di 8,7-9,3, perche' volto e abito non si possono salvare e si rifanno ogni volta.
- Nessuna correzione: senza spazio il gioco non puo' scrivere. Con spazio libero il tempo torna normale da solo.

## Controlli
- Catena `giro` con dopo-partita-3076, insieme-3077, volti-casa-3013, volti-nuova-3017, casa-2356, cottura-2170, contesti-mf, programmi-3037 e le sentinelle: 25 su 25.
- cottura-2170 (limite 25 ms) e' instabile gia' prima di questo giro. Prima: 25, 0, 28 ms. Dopo: 33, 40, 24, 9, 8, 17 ms. Da riparare come guardiano, non toccato qui.
- volti-parata-2716: 0 corpi su 66 senza la loro testa; 15,7 s contro 21,1 del rosso.
- memoria-2483 (tutte le scene e due partite vere) col solo 3076: nessuna scena viva, 185 MB (tetto 260). Non rifatta dopo il 3077.
