# Giri 2263 e 2264 · PO-2490 e PO-2491 — La settimana da professionista senza ripetizioni

Origine: Antonio, 25/12 «Prendi spunto dal test critico e correggiamo / evolviamo il gioco» e «spingi, spingi».

## Misura (sonda `misura-2263.mjs`, handler veri del gioco)
Tre carriere da professionista di 3 stagioni (Lega B, club di vertice, trentenne in un club piccolo) e una di 8 stagioni.

| | Prima | Dopo |
|---|---|---|
| Eventi già visti nella stessa stagione | 0-1 | 0 |
| Settimane senza evento o in riabilitazione, a stagione | 0-4 | 0-5 (solo infortuni e casi rari, non toccate) |
| Righe del mister a stagione | 26-33 | 26-32 |
| Righe del mister diverse a stagione | 7-12 | tutte |
| Riga del mister più ripetuta in una stagione | 4-6 volte | 1 volta |

Gli eventi (impulsi, vita, interviste, verifiche) reggono: nella carriera di 8 stagioni il più ripetuto degli impulsi esce 3 volte. Il punto debole era
il mister: 7 frasi generiche. Il secondo, piccolo: «sm_mentor_storia» dello spogliatoio, stessa frase 5 volte in 8 stagioni.
Le carriere sono sorteggiate a ogni passata: i numeri degli eventi si muovono da soli, quelli del mister no.

## 2263 · Il mister parla della tua settimana
109 righe nuove: 84 legate a 18 fatti veri (derby, coppa, Europa, avversario più forte o più debole, casa, trasferta, settimana senza gara, ultimo
risultato, tuo gol, attaccante a secco, panchina, classifica alta o bassa, avvio e finale di stagione), 25 di allenamento. Una riga torna solo quando le
altre adatte sono finite (`misterVisti2263`, ultime 60, campo additivo: nessun aumento di SAVE_VERSION). Squalificato o svincolato: niente righe sulla
gara. In Primavera restano le frasi sue, più i fatti della gara. Rosso `__CPM_NO_G2263`.

## 2264 · Spogliatoio
22 varianti: ogni momento ha almeno 3 forme. Scelte, effetti e probabilità uguali. Rosso `__CPM_NO_G2264`.

Nessuna finestra o fermata in più, nessun effetto cambiato: solo testo. Guardiano `mister-2263`. `primavera-2244` riallineato: controlla che in Primavera
non escano le frasi generiche da professionista (prima confrontava tutto, e i fatti della gara ora sono comuni).

**Girati, verdi:** `mister-2263` (verde e rosso), `primavera-2244`, `settimana-2243`, `settimana-1265`, `zona-2237`, `coach-review-variety`, `testi-1981`,
`career-invariants`, `career-sim`, `career-critical`, `save-compat`, `test:logic`, `mappa-unica`, tri-path, controllo dei marchi.
**Non girati:** catena completa, sentinelle, `partita-vera`. Foto: `mister-2263-384.png`.
