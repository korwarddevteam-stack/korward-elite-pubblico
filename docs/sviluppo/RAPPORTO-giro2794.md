# Giro 2794 · PO-3021 — Interfaccia «Il filo»

Richiesta (25/12 22:27): interfaccia più moderna, usabile, fuori dagli schemi, senza schermate ridondanti, tutto molto logico; «Vai al prossimo
momento» sempre sopra gli eventi o in una freccia a destra. Scelta sulla scheda (22:43): «Il filo, tutto subito».

**Stato: dietro un interruttore SPENTO** (`?filo=1`, `cpm-filo`=1 in localStorage, `__CPM_G2794`). Si accende solo con controlli verdi e prova da giocatore.

## Cosa cambia col filo acceso
- Quattro schede: Adesso · Tu · Squadra · Affari. In basso sempre il passo da fare («Gioca», «Vivi la settimana») e la freccia del tempo.
- Adesso: la striscia delle settimane, poi UN momento alla volta («Da decidere» o «La tua storia»), poi la partita o la settimana.
- Una scelta si può tenere per dopo e riprendere; il resto sta in «Cosa succede intorno a te».
- Attributi, Storia e trofei in pagine brevi (giro 2810). Indietro torna di un passo, anche col tasto di Android.
- Infortunato, squalificato, svincolato: la schermata lo dice subito e il tasto non propone di giocare.

## Misure (384×758)
- 12 compiti: oggi 12 tocchi e 5,9 schermi di scorrimento; filo 10 tocchi e 0,2 (`misura-2794.mjs`).
- Prova al buio 1 (chi non conosce il gioco): filo 7, interfaccia di oggi 6,5.
- Prova al buio 2: 14 compiti su 14, 28 tocchi; intuitività 7, bellezza 7,5.
- Provati: sei salvataggi, carriera nuova, partita intera, salto a fine stagione, galà, bilancio, stagione nuova, testo +30%.

## Difetti trovati e corretti anche fuori dal filo
- «Domani parti titolare» detto a un infortunato.
- L'episodio di spogliatoio senza risposta cambiava compagno ogni settimana (il sorteggio usava la settimana corrente).
- «Prima convocazione» alla dodicesima giornata; «Form» al posto di «Forma»; rigori «sei il secondo» contro «la strada è lunga».

Guardiani: `filo-2794` (verde + rosso), `profilo-2810`.
