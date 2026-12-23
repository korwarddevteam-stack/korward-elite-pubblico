# Giro 1335 · PO-1562 — aprire una carriera con giornate da recuperare fermava la pagina 9 s + 4 s + 4 s

Voce: apertura dell'app con un salvataggio lungo (coordinatore 22/12, blocco 1330-1339).

## Misura
Sito (dist-web), telefono 412 px, processore x4, rete 1000 KB/s, primo accesso col salvataggio S.12 (`fixtures/save-190-s12-ovr93.json`):
entrando in carriera compiti lunghi da **9.179 ms, 3.920 ms, 3.839 ms** (TBT nei 10 s dopo la Home 13.072 ms).
Profilo CPU: 16,1 s su 25 dentro `recuperaGiornateMancate → simulateMatch → simulaPartitaMotore`.

Il salvataggio ha 7 giornate di campionato da recuperare (19-25, il caso del PO: Europeo S.12). Contate col banco:
**4 ricostruzioni da 7 partite col motore = 28 partite**, 2,1-2,2 s col processore normale.

## Causa
1. L'effetto del recupero (src/18) faceva la ricostruzione intera (7 partite) solo per sapere SE c'era qualcosa, poi la rifaceva
   dentro `setPlayer`.
2. La migrazione del salvataggio (effetto dichiarato dopo, prima esecuzione) fa `setPlayer(_m.player)` con lo stato del
   caricamento: buttava via il recupero appena calcolato, e al giro dopo si rifaceva tutto.

## Correzione
- `recuperaGiornateMancate(p, isStale, soloVerifica)` (src/09): il controllo guarda solo le giornate candidate, senza giocare;
  lo stesso oggetto non si ricalcola (memoria debole);
- il recupero aspetta la migrazione (src/18, `_mig1335`); se la migrazione non cambia niente, parte da lì.
Rosso `__CPM_NO_G1335` = com'era.

## Dopo
- partite simulate all'apertura: **28 → 7**; col processore normale **2,1 s → 0,9 s** (a x4 ~8 s → ~3,6 s, un solo compito);
- salvataggio scritto identico nei due bracci: stessi risultati delle 7 giornate (2-0, 2-2, 2-0, 5-2, 3-0, 4-2, 2-0), stessa classifica.
Succede una volta per salvataggio con giornate saltate; le aperture successive non hanno nulla da recuperare.

## Guardiano
`npm run recupero-1335` (verde: 7 partite e salvataggio uguale al rosso; `CPM_ROSSO1335=1` deve uscire rosso: misurato 28).
Righe MAPPA `src/05-|src/09-`, `src/18-|src/10-` e file.

## Altri controlli
Verdi: career-critical, save-compat 15/15, recupero-103, salvataggio-321, test:logic 81/81, mappa-unica.
