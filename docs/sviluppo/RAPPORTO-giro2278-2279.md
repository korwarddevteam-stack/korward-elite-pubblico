# Giri 2278-2279 · PO-2505/2506 — La squadra del cuore: può chiederlo l'agente, e la tua domanda si trova

Richiesta di Antonio (25/12): «L'agente chiede se vuoi giocare nella squadra del cuore, o viceversa l'eroe può chiederlo».

## Misura sulla 7.999.700
- Lato eroe (dalla 7.999.313): funziona, `agente-cuore` verde fino all'offerta. Ma «Chiedi al procuratore» era **chiuso e a 1.741 px**
  dall'inizio della scheda Agente (telefono 412×915: due schermate sotto, dopo contratto e mercato). Non si trovava.
- Lato agente: non esisteva (solo «Tornare a casa», dai 30 anni, dentro lo stesso riquadro chiuso).

## Giro 2278 — la domanda dell'agente
- Non è una finestra in più: quando il confronto periodico è maturo (16-20 settimane) e le condizioni ci sono, quel confronto parla della
  squadra del cuore invece di «sei felice qui?» (`agentCheckin.tema="cuore"`, deciso nel chokepoint settimanale). Stessa cadenza, stessa fila
  di finestre, stesse fermate di «Vai al prossimo momento».
- Se il cuore non l'hai mai detto te lo fa scegliere; se lo sa, chiede solo quando `valutaClubAgente` dice «si». Poi valutazione, contatto e
  pista sono quelli di sempre: nessun secondo mercato, nessuna regola di mercato nuova.
- Tace se: giochi già lì · Primavera · svincolato (la sua scena è trovare squadra) · prestito · infortunio · ritiro o anno fermo · mercato chiuso o
  ricerca già usata · altra trattativa o pista aperta · primo confronto dopo l'ingaggio.
- Quante volte: «no» o contatto avviato = mai più; pista aperta = torna una volta sola quando diventa possibile. Su 12 stagioni simulate con le
  regole vere: 1 domanda (2 con la pista) su 23 confronti, la prima a inizio terza stagione in quel caso.
- «Lascia perdere» su una pista del cuore vale come no. Campo nuovo `cuoreChiesto`, additivo: nessun SAVE bump. Rosso `__CPM_NO_G2278`.

## Giro 2279 — la tua domanda si trova
«Chiedi al procuratore» sta aperto subito sotto le parole del procuratore (907 px, prima 1.741). Le parole del procuratore restano in testa
(scelta del 7.999.49). Chi l'aveva chiuso a mano lo ritrova chiuso, ma in alto. Rosso `__CPM_NO_G2279`.

## Controlli
`cuore-2278` (nuovo, riga src/18 della MAPPA): verde, coi due rossi bocciati. Comprende il passo settimanale vero e i percorsi sì, scelta e no.
Verdi: agente-cuore, agente-1007, agente-198, agent-relation, confronto-531, cornice-408, dopo-trasferimento-409, testi-1981, testi-2057,
salto-1100, mercato-2120, griglia-mobile, design-system, test:logic, save-compat, mappa-unica, career-critical.
- `agent-lifecycle`: rosso anche sulla 7.999.700 senza modifiche. Causa nel controllo: cercava «Dimmi sinceramente», una delle quattro forme
  della domanda (giro 1981). Ora le conosce tutte: verde.
- `ferma-salto`: rosso («tasto spento»), già rosso nell'ultimo riepilogo del treno. Non riparato.
Non girati: gate 14/14, `partita-vera`, mappa intera (motore e partita non toccati; li gira il treno).

## Da sapere
- L'offerta che nasce dal «si» è quella del generatore di sempre: può essere anche un prestito o durare una stagione.
- Quante carriere vere incontrino la domanda non è misurato: la conta è sulle regole, con un giocatore di livello adatto.
