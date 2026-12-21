# Giro 1111 · PO-1342 (provvisorio) · portiere-410 rosso (noto del runner) — NON riprodotto

## Cosa dice il runner (RIEPILOGO-TRENO, parte 21)
- «VERDE braccio C "sul tiro centrale resta sulla traiettoria": 2 difetti su 9 giudicate, 0 non giudicate → NON VERDE», 1423 s.
- Il riepilogo tronca la riga: quali scene e quale difetto (tuffo, pallone lontano dal bacino, riflesso oltre la posa, corpo steso)
  non si leggono, e gli artifact non sono scaricabili dalla sessione.

## Banco
- `CPM_SOLO=verde node portiere-410.mjs`: C 0 difetti su 10 · L 0 su 20 · «✅ portiere-410 VERDE».
- Con CPU rallentata ×3 (`CPM_CPU_LENTO=3`, come il runner conteso; L ridotto a un caso per tempo): C 0 difetti su 7 giudicate.
  Il difetto del runner non si riproduce.

## Decisione
- Nessuna correzione: senza la scena e il difetto non si corregge alla cieca (No Blind Fix). Resta fra i rossi noti del runner.
- Per chiuderlo serve la riga intera dei difetti di C dal runner: proposta al treno di stampare, per i rossi noti, le righe «✗» intere
  (scena + difetto) nel riepilogo invece della prima riga troncata.
