# Giro 1119 · PO-1350 (provvisorio) · difesa-220-giro31 rosso (noto del runner) — NON riprodotto

## Cosa dice il runner
- Riga del treno: braccio (B) «forti» al 33% (soglia del guardiano piu' bassa), cioe' un intervento difensivo su tre giudicato
  «forte» (pallone e corpi lontani al contatto). Il riepilogo non porta le scene: gli artifact non sono scaricabili dalla sessione.

## Banco
- `node difesa-220.mjs` (parte giro 31): VERDE, (B) forti 11%; il braccio rosso viola 6 soglie (il difetto si vede).
- Con CPU rallentata ×3 (`CPM_CPU_LENTO=3`, come il runner conteso): VERDE, (B) forti 6%; il rosso viola 7 soglie.
  Il 33% del runner non si riproduce, neanche rallentando la macchina.

## Decisione
- Nessuna correzione: senza le scene del runner non si corregge alla cieca (No Blind Fix). Resta fra i rossi noti del runner.
- Come per portiere-410 (giro 1111): per chiuderlo serve la riga intera dei casi «forti» dal runner (scena + distanza al contatto).
