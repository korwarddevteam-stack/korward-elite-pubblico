# Giro 2753 · PO-2980 — la card «Prossima» nella settimana della chiamata in prima squadra

Dal test critico 7.999.719 (settimana 8 a 360x640 col testo +30%): la card diceva «Questa settimana sei convocato in prima squadra:
FC Pisano - FC Salernum 1919», sotto mostrava gli stemmi della partita della Primavera (FC Bruzio - FC Pisano) e il tasto «Gioca vs
FC Salernum 1919». Tre partite diverse nella stessa card. In più la riga metteva sempre prima il club, anche in trasferta: il
pre-partita mostrava «FC Salernum 1919 · Casa».

Correzione (src/18, `_ch2753`): nella settimana della chiamata non ancora giocata la card ha in testa «Prossima · Prima squadra», gli
stemmi della prima squadra e del suo avversario in ordine casa-fuori, la pillola CASA/TRASFERTA della chiamata e la riga nello
stesso ordine; niente forma/classifica/ex compagno della Primavera. Rosso `__CPM_NO_G2753`.

Guardiano `npm run prossima-2753` (fixture del giro 1579; 384x758, 360x640 +30%, e la stessa chiamata in trasferta): verde 3/3, rosso
3/3 (stemmi della Primavera, pillola e ordine sbagliati). Verdi anche tasto-1579, vs-2751, griglia-mobile, design-system,
career-critical, test:logic, save-compat, mappa-unica.
