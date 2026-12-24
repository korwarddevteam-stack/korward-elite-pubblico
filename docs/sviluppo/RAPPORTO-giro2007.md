# Giri 2007-2011 / PO-2234-2238 — grafica TV intorno alla partita

Mandato (coordinatore 24/12 13:26, dopo «Spingi» di Antonio): formazioni, «Finale» con tabellino, marcatori e migliore in campo, recupero e
rigori nello stile delle grafiche TV dei giri 1985-1989; guardare cosa esiste e rifare solo ciò che stona; niente sopra gioco e tasti; nessun
costo per fotogramma. Criterio di Antonio (24/12 14:00, «troppa accozaglia di statistiche»): ogni dato una volta sola, poche cose e grandi.

## Censimento (360x780, partite vere: save-190, save-1540, finale di coppa ai rigori di rigori-1374)
1. Testata «Fischio finale» della rassegna: nomi senza stemmi, nessun marcatore, migliore in campo solo nella scheda 2.
2. Serie dei rigori: sigle in testo semplice, nessuno stemma né colore del club.
3. Recupero: il cronometro passava 90' → 93' senza dirlo.
4. Formazioni: testata di ogni squadra con un pallino e il nome.
5. Festa a fine partita: titolo su fascia granata, diversa dalle altre grafiche.
Già a posto: prepartita, ingresso (scheda tv225).

## Cosa cambia (tutto DOM, nessun lavoro per fotogramma; rosso __CPM_NO_G<giro>)
- 2007 (src/15): testata del fischio finale con stemmi sopra i nomi, marcatori di ciascuna squadra sotto la sua barra (anche i gol dei compagni
  sugli assist dell'eroe: `marcatori1986` conta ora `player_assist`), chip «MIGLIORE IN CAMPO» col voto (voto più alto delle pagelle, regola
  del giro 1555). Guardiano `fine-2007`: 1–3, stemmi 2, marcatori 1 e 3 righe = risultato, «MARCO FERRI 8,2»; rosso senza.
- 2008 (src/15): titolo «CALCI DI RIGORE» su fascia oro, ogni fila con sigla sul colore del club e stemma (struttura conservata per sonda-214/217
  e rigori-1374). Guardiano `rigori-2008` in casa e in trasferta; rigori-1374 resta verde e rosso.
- 2009 (src/15): al 90' il cartello «RECUPERO +3» (il minimo della regola del giro 202) per 4 s sotto la barra; minuto «90+1'», «90+2'»...
  Guardiano `recupero-2009`: cartello sotto la barra, minuto «90+1'» al 91'; rosso: niente cartello, «91'».
- 2010 (src/13): testata di ogni formazione su fascia del club con stemma 20 px, nome maiuscolo, pallino della maglia accanto al modulo;
  altezza 34 px (≤ 36 di prima), tasto «Ingresso in campo» nello schermo. Guardiano `formazioni-2010`.
- 2011 (src/15): titolo della festa su fascia oro con lo stemma dell'eroe. Il riquadro col punteggio resta: festa-3d, festa-537 e
  box-fischio-169 lo vogliono (decisioni PO precedenti); box-fischio-169 verde e rosso. Guardiano `festa-2011`.
- Dato doppio rimasto, da decidere con Antonio: nel riquadro della festa il risultato ripete la barra sopra (protetto da tre guardiani).

## Controlli (24/12)
mappa-unica, design-system, test:logic 81/81, griglia-mobile (14 schermate x 5 larghezze), save-compat, career-critical: verdi. I cinque
guardiani nuovi verdi e rossi. box-fischio-169 e rigori-1374 verdi e rossi. Non eseguiti: gate completo, partita-vera.
