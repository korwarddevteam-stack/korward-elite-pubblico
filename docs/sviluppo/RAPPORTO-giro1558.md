# Giro 1558 — I pareggi rari dal vivo (solo misura, gioco NON toccato)

Mandato del coordinatore (23/12 18:17 UTC): «i pareggi rari dal vivo. Solo misura, su un campione più grande e per forza delle
squadre … se la differenza è reale trova da dove viene … e prepara 2-3 alternative con pro e contro, senza toccare il motore».
Scelta di Antonio, da chiudere entro il 26/12.

## Strumenti
- `tests/visual/misura-fine-1555.mjs`, corretta: con l'eroe infortunato o squalificato la gara non si gioca, e la sonda ripeteva
  il resoconto della gara di prima (15 doppioni nel conteggio del 1557). Ora la settimana si simula e una gara non registrata non si
  conta. Le partite si contano una volta sola (stagione.settimana per carriera).
- `tests/visual/misura-sim-1558.mjs` (nuova, sonda): una stagione intera simulata (env CLUB/OVR), conta i pareggi della tua squadra e
  di tutta la lega.

## Numeri
| Dove | Partite | Pareggi | Quota |
|---|---|---|---|
| Dal vivo (11 carriere, Lega A e B, OVR 62-83) | 93 | 13 | **14%** |
| Gare simulate della tua squadra (3 stagioni: Felsineo, Cittadino, Genova) | 99 | 26 | 26% |
| Tutte le altre gare di lega simulate (3 stagioni) | 891 | 217 | 24% |
| Motore simulato col dettaglio (giro 1557) | 240 | 48 | 20% |

Sotto il 25% atteso, 13 su 93 sta a circa 2,4 deviazioni: **la differenza è reale** (probabilità di caso circa 1%).
Per forza: carriere che dominano (differenza reti oltre +10) 4 pareggi su 32 (12%); carriere equilibrate 9 su 61 (15%).
Il difetto c'è in tutte e due.

## Da dove viene
I gol dal vivo sono 258 su 89 partite lette per intero, 2,9 a partita: come il motore simulato (2,87). Il numero totale dei gol
quindi torna. Cambia come si distribuiscono.
- **98 gol su 258 (38%) nascono dalle azioni dell'eroe** (highlight e piazzati), e si **aggiungono** a quelli che il motore della
  cronaca ha già deciso.
- Togliendo dal conto i soli gol delle azioni, i pareggi sarebbero **20 su 89 (22%)**: le azioni ne rompono 19 e ne creano 11.
- Gol nel finale: 20 partite pari all'80', 10 poi decise. Gol decisivi dopo l'80': 8 degli avversari dalla cronaca, 2 tuoi dalla cronaca,
  2 tuoi dalle azioni. I gol per quarto d'ora sono piatti (39-50, recupero 7): niente valanga nel finale.
- Le schede di fine gara («Andiamo a vincerla», «Tutti avanti»): 20 schede in 46 partite, troppo rare per spiegare da sole la
  differenza. Non ho fatto il braccio senza schede.

## Alternative per Antonio
1. **Le azioni dell'eroe mostrano un gol che il motore ha già deciso, invece di aggiungerne uno** (consigliata).
   Pro: pareggi intorno al 22-25%, come nelle gare simulate; è la regola del motore (`docs/REAL-MATCH-ENGINE.md`: «l'highlight
   rappresenta ciò che il motore ha già deciso»). Contro: l'eroe decide meno il risultato; tocca il motore della partita, quindi
   la catena completa e più prove.
2. **Il motore della cronaca tiene conto dei gol delle azioni** (dopo un tuo gol gli avversari spingono un po' di più, e così
   via). Pro: modifica più piccola, l'eroe pesa ancora. Contro: la rimonta può sembrare pilotata; i pareggi risalgono solo in parte
   (stima, non misurata).
3. **Lasciare com'è.** Pro: nessun rischio a ridosso del 26/12; le partite dal vivo restano più «decise». Contro: 1 pareggio su 7
   dal vivo contro 1 su 4 nel calcio vero e nelle gare simulate; classifiche dal vivo diverse da quelle simulate.

## Cosa resta fuori
Gioco non toccato. Nessun guardiano (solo misura).
