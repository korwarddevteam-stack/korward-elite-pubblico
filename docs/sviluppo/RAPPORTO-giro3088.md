# Giro 3088 · PO-3315 — a ogni passo dell'apertura l'immagine di ciò di cui si parla

**Richiesta (Antonio, 27/12 00:05):** «Non ci deve essere sempre il faccione dell'eroe mentre avanzo nell'avvio di stagione.»

**Causa, misurata.** Il foglio dell'apertura non diceva quale quadro mostrare: `Quadro2797` metteva quello di ripiego, stadio e volto dell'eroe, a tutti e nove i passi.

**Che cosa cambia.** `quadro3088(passo)` in src/17:

| Passo | Si vede |
|---|---|
| Estate | mare e ombrellone nei colori del club |
| Ritiro | pullman del club, in montagna (al mare se il ritiro è al mare) |
| Presidente | ufficio e presidente |
| Mercato | spogliatoio e volto del primo acquisto; un pallone se non arriva nessuno |
| Conferenza | fondale con gli scudetti e microfoni |
| Maglia | la maglia col tuo nome e il tuo numero |
| Presentazione | stadio, microfono, coriandoli |
| Ultima stagione | campo al tramonto e scarpini |
| Sorteggi | palco e urna |
| Fine, apertura veloce | stadio e pallone |

Quattro luoghi nuovi in `luogo2797` (mare, monti, stampa, palco) e otto oggetti in `Cosa2797`, tutti disegnati nel codice: nessun file da scaricare. Arrivi e partenze del passo del mercato ora si calcolano una volta sola, nello stesso modo di prima.

**Che cosa non cambia.** Testi, tasti, effetti, ordine dei passi, altezza dei fogli, le altre finestre del gioco.

**Interruttore.** `__CPM_NO_G3088` = stadio ed eroe (il passo del presidente resta quello del 3087).

**Prove sulla build finale.**
- `npm run immagini-3088`: verde (30 passi, 384x758, 360x640 col testo grande, PC), rosso con 56 difetti. Nessuna immagine scaricata durante i passi.
- Verdi: presidente-3087, quadro-2797, apertura-425, apertura-1536, estate-ritiro-2245, home-opening, presidente-724, presidente-1008, trofei-721, coerenza-2943, design-system, test:logic, save-compat, tripath-chokepoint, career-invariants, career-critical, mappa-unica.
- **Non girati:** gate completo, partita-vera, treno grande.

**Aperto.**
- A 360x640 col testo grande il foglio riempie quasi lo schermo: in cinque passi sopra resta una striscia di 57-68 px, si vede il fondo ma non l'oggetto.
- Nella griglia per scegliere il numero la maglia non ci sta (i numeri occupano lo schermo).
- Su PC, come prima, l'immagine è solo lo sfondo dietro il foglio.
