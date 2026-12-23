# Giro 1662: Nazionale e tornei d'estate contro i fatti

**Misura.** Ho confrontato con i fatti le schermate della Nazionale nelle due carriere del giro 1603 (Spagna e Italia, 11 stagioni). Le schermate coprono qualificazioni Europeo e Mondiale, gironi e eliminazione diretta della fase finale, e Coppa delle Nazioni.

**Difetto trovato.** Col cammino (PO-440) il girone di qualificazione dura due stagioni: l'andata si gioca nelle soste della stagione prima, il ritorno in quella in corso. Le etichette però contavano solo le gare del ritorno:
- «Qualificazione 4/4 · 9 pt», e poco dopo «Spagna prima nel girone con 20 punti»;
- «4/4 · 6 pt», poi «15 punti»;
- «4/4 · 7 pt», poi «22 punti»;
- nel riquadro della Nazionale, «Punti qualif.: 9/6».

**Corretto** (src/18, `qual1662`). Giornata e punti vengono dal girone intero: 8 gare, punti da `classifica440`, come già fa la riga «Qualificati ✓» del giro 1514. Le schermate toccate:
- tasto Gioca;
- riga «Prossima» della Home;
- riquadro del torneo («… pt nel girone»);
- pannello Nazionale («Punti qualif.: N/24»).

Senza cammino, cioè nei salvataggi vecchi, resta il conto di prima. Rosso `__CPM_NO_G1662`.

**Coerenti, nessuna modifica**
- Esito delle qualificazioni («4ª con 11 punti: l'Europeo si guarda da casa. Passavano le prime due.»).
- Girone finale («Punti gironi: N/9 · Passano le prime due»).
- «Partita da eliminazione diretta · Nessun pareggio».
- Coppa delle Nazioni a W.39 («partita 2/3, 3/3, finale»).
- Squalificato: «l'hai guardata dalla tribuna».

**Guardiano** `npm run testi-1662`. Con l'andata giocata (4 vittorie) e 2 vittorie del ritorno:
- verde: «7/8 · 18 pt» su 24;
- rosso: «1/2 · 6 pt».

**Prove:** testi-1662 verde e rosso, riquadro-euro-105, cammino-440 (tre bracci), testi-1351 (verde e rosso), testi-1513, testi-1514, test:logic 81/0.
