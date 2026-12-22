# Giro 1222 (PO-1448) — la fila delle teste non tiene in vita una scena chiusa

Voce nuova: rosso `contesti-mf` del treno grande del 22/12 (corsa 50941874567), pezzo 2: «tele schermo vive» 79 → 141 fra il primo e il
secondo giro di scene (soglia ≤ 1).

## Misura della causa
- Attribuzione per scena (una scena montata una volta, poi altre due, GC forzato, tele ≥ 200.000 px): **AutografiStage883 +120**,
  ParataCompleta198 +110 (con le props del guardiano), presentazione +2, intervista +4, tutte le altre 0.
- Con `__CPM_NO_G573` (niente trame dei vestiti) la crescita degli autografi scende a 23: le tele trattenute sono le trame a 512 dei
  vestiti dei tifosi (_trama573).
- Istantanea dell'heap (tele marcate, cammino più corto dalla radice): `_TURNO496.q → chiusura del lavoro → corpo (av) → scena → mesh →
  materiale → map → tela`. I lavori della fila delle teste (lettura del ritratto + cottura, uno alla volta) chiudevano il corpo.
- Allo smontaggio ci sono **23 lavori in fila**; la fila si svuota in ~20 s (tele di nuovo 7). Quindi: memoria trattenuta per ~20 s per
  ogni scena chiusa e, peggio, le teste di una scena già chiusa venivano lette, cotte e indossate da corpi che nessuno disegna più (CPU sprecata
  proprio mentre si apre la schermata successiva). Su un runner lento la fila non fa in tempo a svuotarsi fra due giri: da qui il rosso.

## Correzione (src/16)
- `testa470`: il lavoro in fila tiene il corpo con un `WeakRef` (`_rif1222`); quando tocca a lui, se il corpo non c'è più (o ha un'altra
  testa) passa oltre senza leggere né cuocere (`_salto1222`, testimone `__CPM_T1222.saltati`).
- `_subito502` (testa già preparata / in preparazione): stesso riferimento debole, firma `_subito502(wav, …)` (unico chiamante).
- Rosso `__CPM_NO_G1222` = riferimento forte (comportamento di prima), in una funzione a parte (`_forte1222`) perché la chiusura non
  rimetta il corpo nel contesto di `testa470`.

## Misura dopo
| | crescita tele (autografi, 3 montaggi) |
|---|---|
| verde | +3 (60 → 63) |
| rosso `__CPM_NO_G1222` | +120 (60 → 180) |

`contesti-mf` sul banco: verde (tele 70 → 27). Nota: anche col rosso 1222 il banco dà 70 → 27, perché nel giro di 12 scene la fila ha il tempo
di svuotarsi; il rosso del treno viene dal runner più lento. Per questo il guardiano nuovo misura la scena da sola.
⚠️ `contesti-mf` ha anche un altro punto instabile: «contesti spenti alla chiusura» è uscito 20 in una corsa e 22 in un'altra (soglia ≥ 22).
Non toccato qui, da guardare a parte.

## Guardiano
`npm run teste-fila-1222` (verde + rosso, ~3 min), riga src/16 della MAPPA (`ci-runner.mjs`). Verde: crescita ≤ 6; rosso: ≥ 60;
non giudicato se allo smontaggio ci sono meno di 5 teste in fila.
