# Giro 979 (PO-1187) — spalle-146 stabile

Sintomo: su main spalle-146 dava 3 verdi, 1 rosso (nuca panchina 0,0055 > 0,005) e 1 timeout di 120 s in 5 giri.
Causa: la nuca della panchina oscilla fra -0,005 e +0,0055 con la clip d'attesa (8 campioni, a cavallo della soglia); l'ingresso
dalla panchina aspettava un tempo fisso di 120 s il clock di partita, che su macchina carica arriva tardi.
Correzione (solo tests/visual/spalle-146-scene.mjs): 16 campioni invece di 8 (la mediana era gia' per corpo/scena); attesa
dell'ingresso ad evento (__CPM_G127.se >= 0) fino a 240 s con riarmo ogni 60 s. Soglie invariate.
Misura dopo: verde 2/2 (nuca panchina -0,0041, -0,0021) + giro a tre bracci: verde, rossi __CPM_NO_G146 e __CPM_NO_G146B cadono.
Non girato: GitHub Actions (coda bloccata dal treno da 59 job).
