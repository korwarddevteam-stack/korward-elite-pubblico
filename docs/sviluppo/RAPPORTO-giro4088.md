# Giro 4088 · PO-4315 — La parata prima del torneo della Nazionale

Richiesta di Antonio (01/01/2027 00:57): «Se c'è una stagione dove vado a giocare in nazionale, la parata con i tifosi del club, dopo una stagione di trofei, deve avvenire prima della competizione con la nazionale e non dopo, altrimenti non ha senso.»

## Causa misurata
La parata vive solo in `SeasonEndScreen` (src/16), che si apre quando si chiude la stagione: avanzando DALLA W.39. I tornei estivi (Europeo, Mondiale, Coppa delle Nazioni) si giocano proprio alla W.39 (giro 723). Quindi l'ordine era: fine campionato → lista del CT → torneo → «Chiudi la stagione» → galà → parata.
Riprodotto sul main 845 col guardiano nuovo (braccio rosso): W.39, club primo in classifica, Europeo da cominciare → tasto grande «Segui le convocazioni», e la parata arriva solo a fine stagione.

## Cosa cambia
- `parata4088(p)` (src/17): alla W.39, se il club ha vinto (stesse regole della fine stagione: primo in classifica o coppa europea; da svincolato niente) e il torneo della Nazionale deve ancora cominciare (Coppa delle Nazioni alla prima gara, Europeo/Mondiale alla prima gara del girone, oppure la lista del CT in attesa, anche da non convocato), il tasto grande della Home diventa «La parata dei campioni — Prima dell'Europeo, la festa con i tifosi». Stessa precedenza su tasto A e sulla settimana che parte da sola.
- La parata è la stessa di fine stagione (`VistaParata4088` in src/16, estratta dal blocco di `SeasonEndScreen` senza cambiarne il disegno), con una riga in più: «Poi si parte per l'Europeo». Si prepara dietro la Home come quella di fine stagione (`preparaParata3441`).
- Con «Continua»: `p.parata4088 = stagione` (campo facoltativo, nessun bump del salvataggio), una riga di registro e una di diario («Parata del … per lo scudetto, prima di partire per l'Europeo»), poi la Home con «Segui le convocazioni».
- A fine stagione la parata non si ripete (anche la sua preparazione dietro il galà è saltata).
- Musica: quella di fine stagione durante la parata, come prima.

## Cosa NON cambia
- Anni senza torneo: tutto come prima (parata a fine stagione).
- Galà dei premi e bilancio restano a fine stagione, dopo l'estate (i premi contano anche il torneo). Il festeggiamento del torneo della Nazionale resta il suo, dopo.
- Regole di convocazione, calendario, trofei: invariati.
- Salvataggi già dentro il torneo (almeno una gara giocata): niente parata alla W.39, resta a fine stagione (non sparisce). App chiusa durante la parata: la si ritrova sul tasto (si segna solo a «Continua»). App chiusa dopo: segnata, non torna.

## Controlli
- `npm run parata-4088` (nuovo, riga della MAPPA src/18|src/10): verde 8/8 (E Europeo convocato · F non convocato · C Coppa delle Nazioni + coppa europea «CAMPIONI D'EUROPA!» · N nessun torneo · M torneo già cominciato · V già vista · X nessun trofeo · R ricaricamento), rosso `__CPM_NO_G4088` cade (tasto «Segui le convocazioni», parata a fine stagione).
- career-critical verde · save-compat 15/15 · test:logic 81/81 · mappa-unica verde · stagione-2992, pronta-3545, segui-4026, parata-legibility, parata-pulita-2757 verdi.
- Non girati: gate completo (validate-situations), partita-vera: il motore non è toccato.
- Foto: `/mnt/project-files/giri/4088/` (Home col tasto, parata con «Poi si parte per l'Europeo», Home dopo, fine stagione senza parata).

## Aperto
- Se durante la W.39 un trasferimento cambiasse il club prima della parata, la parata resterebbe a fine stagione col club nuovo (comportamento di prima). Non l'ho trovato possibile nel codice, ma non posso confermarlo con una prova.
- «Simula» della gara della Nazionale, se raggiungibile prima della parata, la farebbe slittare a fine stagione: non misurato.
- Telefono vero: non provato.
