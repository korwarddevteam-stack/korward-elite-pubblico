# Giro 1601 — la Primavera e il primo anno da professionista raccontati per quello che sono

Mandato del coordinatore (23/12): testi e fatti in notizie, post, telefonate, «Il mondo fuori», messaggi di compagni, famiglia e
tifosi, promesse; si comincia dalla Primavera e dalla prima stagione, quelle che vedranno i tester nuovi dal 27/12. Solo frasi false
o fuori luogo riprodotte.

## Come si è guardato

- Nuova sonda `tests/visual/misura-primavera-1601.mjs`: un giocatore nuovo arriva a «Offerte ricevute» dopo i provini e firma con un
  club di Primavera cliccando «SCEGLI →», come chi gioca; salva tutto il localStorage. Poi `misura-racconti-1480.mjs` con `SAVE_FILE`
  gioca le stagioni e registra ogni testo.
- ⚠️ Prima stesura sbagliata, scartata: lo stato dei provini della libreria grafica (`c178-graf-lib.mjs`) porta `proStatus: 'youth'`
  ed età 16, che la creazione vera non produce mai. Con quello il ragazzo restava «svincolato» dalla seconda stagione. Ora la sonda
  fa nascere il giocatore come `CreateScreen` (età 17, `u18`). Nessun difetto del gioco lì.
- Tre carriere: Zebre Primavera (OVR 58), Biancocelesti Primavera (58), Capitale Primavera (64, Spagna), 2-3 stagioni ciascuna.
- Due limiti della sonda corretti (non del gioco): dopo la firma da pro restava la pagina «Primo contratto professionistico» e la
  prima stagione da pro scorreva sotto (ora clicca «Inizia la tua storia»); una finestra con il solo «Chiudi» (il confronto col
  procuratore) restava aperta per tutta la stagione (ora la chiude); la presentazione al club, che il gioco fa prima della prima
  partita anche con «Simula», col banco restava in sospeso (ora la sonda la segna fatta).

⚠️ Limite che resta: nella prima stagione da pro la sonda vede ancora un solo evento della settimana (Primavera: 24-25). Dalla
2ª settimana la Home dice «chiudi prima la finestra aperta» e nessuna finestra è a schermo: il confronto col procuratore
(`agentCheckin`) passa davanti e nasconde la settimana (giro 984), e qualcosa della fila resta aperto senza vedersi. Col gioco vero
non l'ho riprodotto (chi gioca chiude il confronto con «Chiudi»); non so ancora se è solo la sonda. Voce nuova per il giro dopo:
riprodurlo a mano (partita vera, non banco) e, se è del gioco, correggerlo; se è della sonda, insegnarle a chiudere la fila.

## Frasi false riprodotte e corrette

| Dove | Prima | Fatto vero | Ora |
|---|---|---|---|
| Evento della settimana `wi_es_busta` | «La prima busta paga vera della tua vita» alla 2ª-3ª settimana di Primavera, in tutte e tre le carriere | In Primavera il club non paga stipendio (`weeklyEconomyFields` esce subito per `u18`), conto 0 € | Esce nel primo anno da pro, con uno stipendio vero |
| `wi_orologio` | «Costa quanto un mese del tuo ingaggio» (30.000 €) a un ragazzo con 0 € e nessun ingaggio (2 carriere su 3) | Nessun ingaggio | Solo a chi ha un ingaggio |
| `wi_giornata_libera` | «mare coi compagni» alla settimana 20 | Settimana 18 = dicembre (mesi del Giocatore del mese) | Il giorno libero al mare solo fino alla settimana 6 o dalla 33 |
| `wi_opinionista` | «Un opinionista TV ti critica pesantemente in diretta» a un ragazzo di Primavera alla 4ª settimana | La TV nazionale non stronca la Primavera | Solo a un professionista |
| Passaggio da pro a fine Primavera (src/18) | `proSeason` = stagione appena chiusa: i sei eventi «Primo anno da pro» (firma, armadietto, procuratore, store, regola del veterano, battesimo) non uscivano mai (0 su 2 carriere) | Il primo anno da pro è la stagione nuova | `proSeason` = stagione nuova; nella riprova escono (armadietto, battesimo, busta) |
| Ruolo al passaggio | «Italia · Attaccante · 18 anni · fuori rosa» per le prime 9 settimane, mentre giocava tutte le partite (2 carriere su 2) | Ruolo mai assegnato: restava «primavera», che per un pro si legge «fuori rosa» | Parte «riserva», come lo mette la prima verifica del mister alla settimana 10 |

Nota sul ruolo: `squadRole` non entra nella scelta del mister (`calcCoachDecision` non lo legge): cambia la scritta e le condizioni
di alcuni testi. «Riserva» è il valore che il gioco stesso gli dava dieci settimane dopo. Scelta mia, da dire al coordinatore.

Salvataggi vecchi: chi è già passato da pro tiene il suo `proSeason` (non si può distinguere dal salto di gennaio, che era giusto).

## Visti e lasciati (veri o regola)

- «Il tuo contratto si avvicina alla scadenza» alla 2ª settimana da pro: il primo contratto può durare 1 stagione (`_ri(1,3)`), quindi è vero.
- Costi bloccati in Primavera («🔒 Costa 6000 € · sul conto hai 0 €»): il gioco lo dice già.
- Due cifre di rinnovo (415 e 465 mila) in una carriera: due rinnovi diversi.

## Guardiano

`npm run testi-1601` (tests/visual/testi-1601.mjs, fixture `fixtures/primavera-1601.json`, ~3 min):
- A: condizioni vere dei quattro eventi su un ragazzo di Primavera e su un pro al primo anno;
- B: stagione di Primavera giocata col banco fino al passaggio da pro: `proSeason` = stagione, ruolo non «primavera».
- Rosso `window.__CPM_NO_G1601`: tutto torna come prima, e il guardiano lo vede. Verde e rosso provati.

Altri controlli: test:logic 81/81, save-compat 15/15, career-critical PASS.
