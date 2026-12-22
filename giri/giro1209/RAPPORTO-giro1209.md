# Giro 1209 (PO-1435) — braccia-704: l'esultanza non partiva col processore lento

## Rimisura
- Sulla macchina carica (altre prove in parallelo) cadeva un braccio a ogni corsa: «l'esultanza a braccia al cielo non e' partita», una volta nel verde e una nel rosso. Il treno della notte 17-18/12 lo dava rosso.
- Da solo: 6 corse su 6 ok.
- Col processore rallentato 6 volte (`CPM_CPU_LENTO=6`, come sul runner): 2 corse su 3 cadono, poi 3 su 3 anche aspettando 400 s.

## Causa: è il controllo
Il registro della partita dice `ActionTimeout: intercept`, punteggio 0-0, fase `hl_result`.

La sonda aspettava `hl_choose` da fuori, poi dormiva 600 ms e chiamava `__CPM_RESOLVE`. Col processore lento quel giro di andata e ritorno arrivava dopo il timer di scelta del gioco. Il difensore rubava palla, niente gol e quindi niente esultanza.

Il gioco fa quello che deve: chi non sceglie in tempo perde il pallone.

## Correzione (solo sonda, `sonda-704-rigori.mjs`)
La scelta si risolve dentro la pagina, 600 ms dopo l'ingresso in `hl_choose`, misurati con l'orologio della pagina, lo stesso del timer. `CPM_NO1209=1` rimette il percorso di prima.

## Misura
| Corsa | Percorso | Esito |
|---|---|---|
| sonda, `CPM_CPU_LENTO=6` | di prima | 3 corse su 3 senza esultanza |
| sonda, `CPM_CPU_LENTO=6` | nuovo | 3 su 3 ok (50-55 campioni) |
| `braccia-704`, `CPM_CPU_LENTO=6` | nuovo | ✅ PASS |

Nel PASS: verde 57 campioni, 0 orfani, 0 mani sopra la testa; rosso 58 campioni, 114 orfani, mani sopra la testa in 58 su 58.
