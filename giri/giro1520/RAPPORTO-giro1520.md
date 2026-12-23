# Giro 1520 · PO-1747 — fluidità a metà di una carriera lunga: «Simula» a pezzi

Richiesta (coordinatore 23/12 09:25, per Antonio «Spingi mi raccomando!»): misurare la fluidità nel mezzo di una carriera lunga
(Home, avanzamento settimana, Classifica, Rosa) e sistemare la più lenta.

## Misura (banco, Chrome 158, telefono 412×915, processore ×4)

Carriera di prova stagione 5 settimana 20 (fixture `save-c177-s5w20.json`) e stagione 12 (`save-190-s12-ovr93.json`).
Pausa più lunga fra due fotogrammi (i compiti lunghi del browser smettevano di essere contati a metà prova: misurato coi fotogrammi).

| Azione | stagione 5 | stagione 12 |
|---|---|---|
| Schede (Classifica, Calendario, Club/Rosa, Profilo, Coppe, Nazionale, Ufficio, Home) | 70-260 ms | 80-180 ms |
| «Vivi la Settimana» e risposte alle finestre | ≤ 83 ms | — |
| **«Simula» (ogni settimana con partita)** | **270-880 ms, tutto in un compito** | — |
| Galà di fine stagione (scena 3D) | — | 8,3 s (compiti fino a 1,2 s) |
| Apertura con giornate da recuperare | — | 6,5 s a pezzi, **una volta sola** (dopo è salvata) |

La cosa lenta che torna a ogni settimana è «Simula». Profilo CPU: il 90% del fermo è `simulaPartitaMotore` (la partita dell'eroe
giocata dal motore senza grafica), dentro l'aggiornamento di `setPlayer` del tocco. Il galà è una scena 3D (disegno, fuori ambito per
ora); il recupero è una riparazione che avviene una volta.

## Correzione

- `src/14`: il corpo di `simulaPartitaMotore` diventa il generatore `_simMotoreG1520`, che si ferma dopo ogni minuto.
  `simulaPartitaMotore` lo consuma tutto in una volta: chi la chiama ha lo stesso risultato per costruzione (stessi tick, stesso ordine).
- `preparaSimula1520`: al tocco di «Simula» la Simula gira una volta in «cattura» sullo stato del tocco (l'aggiornamento vero, che si
  ferma con un segnale alla chiamata del motore, prima di qualsiasi effetto), prende l'`o` della partita, gioca il generatore a pezzi
  da 40 ms fra un compito e l'altro e lascia il risultato pronto (chiave JSON di `o`). Poi parte la Simula vera, che lo trova.
  Se lo stato è cambiato nel frattempo la chiave non coincide e si simula subito, come prima.
- `src/10` `simulateMatch`: il segnale di cattura esce dal suo `try` (il ripiego Poisson non lo assorbe).
- `src/18` `simulateAndAdvance`: preparazione solo dal tocco (non per squalificato e settimana della chiamata in prima squadra, che
  restano come prima); un secondo tocco durante la preparazione non conta; «Gioca» non riapre la partita mentre finisce.
- Sotto `?cpmtest=1` resta tutto sincrono (i guardiani che chiamano `step()` a raffica non cambiano) salvo `__CPM_SI1520=1`.
- Rosso: `__CPM_NO_G1520` = tutto nel tocco, come prima.

## Risultato

Guardiano `npm run simula-1520` (stagione 5, tre Simula, ×4): risultati identici al rosso partita per partita (avversario, punteggio,
gol, assist, voto); pausa massima mediana **verde 67-100 ms, rosso 533-567 ms**; testimone `__CPM_W1520` 9-12 pezzi.
Braccio `CPM_PROVA_ROSSO=1`: rosso come atteso.

Corsa «Vai al prossimo momento» con la Simula a pezzi (`misura-1060.mjs`, `CPM_FLAG660=__CPM_SI1520`): arriva a fine stagione, 29
gare simulate dal tasto, bilancio 8V 6N 16P come senza; le fermate (mercato a w19/20/22/23, scontro diretto) variano già fra due giri
senza la modifica (impulsi non seminati).

Verdi: career-critical, save-compat, test:logic.

## Fuori ambito / resta

- Galà di fine stagione 3D: 8 s a ×4, compiti fino a 1,2 s (costruzione scena + primo disegno). Disegno da non toccare: serve decisione.
- Apertura della carriera: primo compito 400-720 ms (montaggio CareerApp + migrazione).
- Il risultato dei numeri sul telefono si vede nel riepilogo 📊 (pausa più lunga).
