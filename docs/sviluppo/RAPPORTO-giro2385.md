# Giro 2385 · PO-2612 — due stagioni senza giocare: il procuratore si fa avanti

**Da dove viene.** Segnalazione del coordinatore del 25/12: una carriera sintetica ferma 10 stagioni nello stesso club con 0 presenze.

**Può capitare a un giocatore vero? In parte.** Misura `misura-2385.mjs`, handler veri, 4 stagioni, professionista di 19 anni, nessuna offerta accettata:

| inizio | presenze per stagione |
|---|---|
| grande club, fiducia 30 | 17 · 7 · 6 · 45 (altra corsa: 12 · 9 · 38 · 44) |
| grande club, fiducia 60 | 23 · 41 · 41 · 46 |
| club da 80, fiducia 60 | 31 · 35 · 38 · poi svincolato |
| club da 70, fiducia 30 | 30 · 34 · 34 · poi svincolato |

Due stagioni quasi senza giocare capitano. Dieci no, in queste corse: chi cresce rientra, e il contratto finisce prima.

**Ora.** A mercato aperto il procuratore apre lui il discorso se sei professionista, riserva o fuori rosa, e nelle ultime due stagioni chiuse nello stesso club hai fatto al massimo 12 presenze l'una (soglia nostra, una gara su tre).
- «Trovami un prestito dove gioco»: gli stessi club del giro 2383, dove parti titolare, e l'offerta vera.
- «Portami via»: vai in lista e, se un club si muove, l'offerta è definitiva. Prima, sotto 70 di valutazione, il mercato generava solo prestiti.
- «Resto»: non te lo richiede fino alla stagione dopo.

Una volta per stagione. Tace se un altro club si è già mosso per te, se sei in prestito, infortunato, svincolato, in lista o in pausa.

**Salvataggi.** Campo facoltativo `panchina2385{s,r}`, nessun cambio di SAVE_VERSION.

**Controlli.** `npm run panchina-2385` verde (8 corse su 8 prima di portare la soglia da 10 a 12, poi rifatto), rosso `__CPM_NO_G2385` bocciato. Verdi: cuore-2278, prestito-2383, vita-2384, agente-198, agente-cuore, agente-1007, offerte-351, offerta-1247, prestito-91, impulsi-769, mercato-2120, salto-1100, procuratore-253, design-system, griglia-mobile, test:logic, save-compat, career-critical, tripath-chokepoint, mappa-unica (solo cuore-2278 e test:logic rifatti dopo il cambio di soglia).
Non girati: gate 14/14, partita-vera, mappa intera.
