# Giro 1121 · PO-1352 (provvisorio) · portatore-293 rosso (noto del runner) — secondo pezzo, VERDE

Seguito del giro 1116 (pezzo 1: gancio __CPM_RIC293). Restavano: verde rosso su gi129/gi44 difensive, rosso che non separava (3 su 5 «foto»).

## Causa 1 — i «cambi di padrone» di gi129/gi44 sono a schermo nero (strumento)
- Sonda scratch con lo scrittore del pallone per fotogramma (`_bj0.srcs`) e `__CPM_CUTLIVE` accanto a ogni campione:
  il salto di 13-26 u nasce dal ri-taglio della messa in scena (giro 758, `_hlSnap` «staging»): il pallone torna per un fotogramma sul punto
  logico (`scena`), il portatore viene rimesso dal giro 31 e l'avvicinamento lo riporta ai suoi piedi. Tutti i salti cadono a nero vivo
  (es. gi129: salti a 0,90/0,95 s di scena, nero 0,20-1,40 s). A schermo non si vede nulla: regia, non difetto (regola 7.471/7.504).
- Correzione (solo guardiano): i campioni a nero vivo non si giudicano e due tratti separati da un nero non si confrontano
  (inversioni, strada, cambi di padrone). Rosso dello strumento `CPM_NO_NERO1121=1`. Ogni riga stampa quanti fotogrammi erano a nero.
- Nessun codice di gioco toccato.

## Causa 2 — il rosso pretendeva 4 «foto» su 5, ma due casi passano dalla fase move
- gi50 e gi37 entrano in `hl_move`: il testimone del conflitto c'e' (92-93) ma col rosso `__CPM_NO_G293` non oscillano (0 inversioni, come
  sul runner): in move il compagno e' gia' tenuto fermo da un altro giro. Il rosso ora pretende il difetto su TUTTI i casi «foto» in scelta,
  almeno 3 (prima: 4 su 5 qualsiasi). I casi in move restano giudicati nel verde.

## Esito
- VERDE: 0 difetti su 14 scene (gi129 e gi44: 0 cambi di padrone fuori dal nero).
- ROSSO: «foto» in scelta 3 su 3 col difetto (8,4-8,8 inversioni/s), difensive 2 su 2 col pallone che cambia padrone.
- «✅ portatore-293 VERDE (verde col verde, rosso col rosso)».
