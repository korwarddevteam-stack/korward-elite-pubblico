# Giri 2544-2548 (PO-2771 / PO-2775) · Home semplice e guidata

Richiesta di Antonio, 25/12/2026 11:53: «la home in modo tale che il giocatore abbia facilità di manovra, fruibilità, usabilità, e la user
experience deve essere molto semplice e guidata.» Base: main `faa379af` (7.999.711). Misura di riferimento 384×758; controllo a 360×640 testo 30.

| Giro | PO | Cosa cambia | Rosso |
|---|---|---|---|
| 2544 | 2771 | La carta «Prossima» (partita + tasto principale) sta in cima; «Vai al prossimo momento» scende sotto, e torna sopra solo mentre corre o col riepilogo | `__CPM_NO_G2544` (spegne tutti e cinque) |
| 2545 | 2772 | Riga dei passi (Apertura · Settimana · Partita) col passo di adesso pieno; nelle settimane senza partita sta sotto il tasto | `__CPM_NO_G2545` |
| 2546 | 2773 | Finché «Simula» non si può usare non si vede: un tasto solo, largo. «Calendario ›» diventa un collegamento | `__CPM_NO_G2546` |
| 2547 | 2774 | Il tasto spento del salto non si vede, resta «Salto in pausa: prima gioca questa partita ↑»; frasi intere al posto di «W.35 → W.36» | `__CPM_NO_G2547` |
| 2548 | 2775 | Via i doppioni della Home (pillola CASA/TRASFERTA, titolo della settimana ripetuto, «Giovane promessa», conto delle qualificazioni) | `__CPM_NO_G2548` |

Solo presentazione (`src/18-career-app.jsx`): nessun campo salvato nuovo, nessuna regola del salto o della settimana toccata.

## Guardiano
`npm run home-2544` (5 salvataggi × 2 misure, verde + rosso), nella riga src/18 della MAPPA.

## Guardiani aggiornati, col perché
- motivo-1531, salto-1457, infortunio-1544, salta-163, momento-165/165b/185/194 e le sonde 1650: accettano la frase nuova del salto in pausa.
- simula-v2, pulsanti-263: Simula spento non deve essere in vista. barra-221: rimette in vista il tasto spento per provare la vibrazione.
- titoli-2456: prima di vivere la settimana il titolo si legge una volta, sul tasto.

## Esiti
- Verdi: i guardiani della Home, salta-163, salto-1101, salto-1457, momento-194, design-system, grafica-v2, tema-unico, griglia-mobile, test:logic,
  save-compat, mappa-unica, career-critical (eseguita in due parti).
- Rossi uguali sulla base (rifatti su `faa379af`): home-066, prossima-131, momento-165 (fermate per sorte), salto-1013.
- guida-929: braccio verde e braccio rosso come attesi; il processo ha superato i 9 minuti del banco in chiusura.
- Non girati: gate completo e partita-vera (il motore non è toccato).
- Prova da giocatore a 384×758: tre provini di una carriera nuova; salvataggio di Primavera dalla settimana 15 alla 17 (settimana, partita, ritorno in Home, due volte). Nessun errore di pagina.

## Dopo l'unione con main
Conflitti in src/18 (due blocchi aggiunti nello stesso punto) e nella riga della MAPPA: tenuti entrambi. Rifatti sulla versione unita, tutti verdi:
home-2544, mappa-unica, settimana-1265, motivo-1531, salto-1457, titoli-2456, simula-v2, barra-1939, test:logic, design-system, prossima-1936,
scelte-1253, save-compat. testo-2256 non ha finito nei 9 minuti del banco: non giudicato qui, lo gira il treno.
