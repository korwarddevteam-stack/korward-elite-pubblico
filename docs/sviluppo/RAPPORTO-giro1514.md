# Giro 1514 — testi contro fatti dai 30 anni al ritiro, e un Mondiale fino in fondo

Mandato del coordinatore (23/12 10:18 UTC): le parti di carriera meno lette (stagione fisica, ultimo contratto, capitano,
traguardi, leggende, ritiro) e un Mondiale giocato fino in fondo, sempre testi contro fatti.

## Come
Sonda `tests/visual/misura-racconti-1480.mjs` con tre aggiunte (giro 1514): `ETA` (eta' iniziale), `ADDIO` (eta' a cui il
giocatore annuncia il ritiro: dai 34 anni l'apertura chiede «e' l'ultima stagione?» e il banco `resolveOpening` non la chiude,
la carriera restava ferma alla settimana 1), `PATCH` (stato iniziale, per il Mondiale gia' qualificato), e risposta
all'intervista aperta. Passi per stagione 90 → 140 (le estati con torneo ne usano di piu').

Sette carriere: FC Capitale da 29/31/33/35 anni, FC Felsineo da 30/32/33 anni, fino a 34-36 anni; una con il Mondiale
qualificato giocato fino alla finale (vinto, il giocatore segna negli ottavi e nella finale).

## Difetti trovati e corretti (rosso unico `__CPM_NO_G1514`)
1. **L'ex capitano sbagliato** (src/18 `exCap1514`). «Ibrahim Fontana ti cede la fascia», poi nei saluti «Valerio Carbone ·
   L'Ex Capitano» e Fontana «Il Mentore»: diventava ex capitano il compagno col ruolo «capitano», anche quando la fascia
   l'aveva un altro (il piu' anziano, regola del giro 302). Ora diventa ex capitano chi l'ha ceduta; il compagno «capitano»
   prende il suo ruolo (i ruoli restano unici).
2. **Sfide da grande** (src/17 `corpoSfide1514`). Capitano dalla 4ª stagione, alla 5ª il diario: «ti aspettano quattro imprese:
   ... la fascia ...» e subito «Sfida compiuta: Diventare capitano». Ora l'annuncio elenca solo quelle da fare e dice quelle
   gia' fatte. Premi invariati.
3. **Rinnovo dopo l'annuncio del ritiro** (src/18 `addio1514`). Annuncio a 35 anni, poi «Il presidente ti richiama: il
   contratto scade a fine stagione e il club vuole parlarne» e il riquadro «Il contratto scade a fine stagione». Nella
   stagione d'addio niente avviso, niente richiamo, niente riquadro.
4. **Punti delle qualificazioni** (src/18 `ptQual1514`). «Italia prima nel girone con 15 punti: siamo all'Europeo!» e sotto,
   nella card del torneo, «Qualificati ✓ · 7 pt» (i soli 4 incontri del ritorno). Ora la card usa il girone vero
   (cammino440, stesso tipo di torneo), come l'avviso del giro 1351. Misurato dopo: «Qualificati ✓ · 17 pt» con «17 punti».
5. **Galà della stagione d'addio** (src/16). «Nessun premio individuale · la prossima puoi prenderteli tu» nell'ultima
   stagione: ora «Era l'ultima: quello che hai vinto prima resta».
6. **Il mentore piu' giovane di te** (src/08 `_giovane1514`). In tutte e sette le carriere mentori di 30-31 anni salutavano
   eroi di 33-36 «quello che ti ho insegnato... / Ti ho insegnato tutto quello che sapevo». Se il mentore non e' piu' vecchio
   di te saluta da compagno («Smetto. E' stato un onore giocare con te.» / «Vado al ... Ci vediamo in campo.»).

## Visti e giusti
Stagione fisica dai 30 anni (tre piani, effetti dichiarati), «Il corpo comincia a parlare» con le partite vere, domanda
Nazionale «Continui?» dai 32, capitano per merito con la scena, fascia della Nazionale a 80 presenze, «Hai annunciato
l'addio... tre proposte», «L'ultima stagione — ogni partita è un saluto», Mondiale: girone, ottavi-finale, interviste
coerenti col gol e col turno, «Mondiale VINTO!», intervista «Campioni con la Nazionale». Mancato Mondiale: «Italia 3ª nel
girone con 13 punti: il Mondiale si guarda da casa».

## Non toccato (voci per il treno)
- Il **ruolo** «Il Mentore» resta sull'etichetta anche quando e' piu' giovane dell'eroe (cambiare chi e' mentore e' una regola
  della rosa). Ho cambiato solo le parole del saluto.
- Il banco `resolveOpening` non chiude la domanda «e' l'ultima stagione?»: chi simula una carriera oltre i 34 anni con
  `career-sim-test` resta fermo alla settimana 1. Solo banco, non gioco.
- La schermata del ritiro vero non e' raggiungibile dalla sonda (dopo l'ultima stagione `startNewSeason` del banco non porta
  avanti): da leggere con un collaudo a mano o una sonda sui tasti.
- Le carriere create a 30 anni producono frasi come «la tradizione l'hai portata tu, anni fa» alla seconda stagione: e'
  la sonda (carriera nata vecchia), non il gioco.

## Controlli
testi-1514 VERDE (verde e rosso su sei bracci) · fascia-434 verde (rosso la prima volta per un clic coperto dalla finestra
«L'Ultimo Ballo», verde al secondo giro: stesso caso del giro 1489 con «Il Sorpasso») · sfide-390 · cammino-440 · agente-198
· svincolato-198 · compagni-437 · contratto-438 · testi-1351 · career-critical · test:logic · save-compat · lingua-1426: tutti 0.

## 1514b — carriere di conferma
Due carriere nuove con le correzioni (FC Partenope dai 31 anni con addio a 35, FC Felsineo dai 32 con addio a 35): le sei
correzioni si vedono in gioco («Vincenzo Terzi si ritira a 34 anni · «Smetto. È stato un onore giocare con te.»» con l'eroe di
35; «ti aspettano tre imprese ... Una l'hai gia' fatta: la fascia»). Un'ultima famiglia, stessa causa del punto 3:
7. **Il mercato nella stagione d'addio** (src/03 `addioEv1514`, src/18 `_mercVis621`). A 35 anni, addio annunciato: «Notizia
   bomba: un grande club segue da settimane i tuoi allenamenti» e il riquadro «Sei sulla lista di mercato e la finestra chiude
   questa settimana: le prossime ore possono cambiare la tua carriera», mentre il procuratore dice «nessun club ingaggia chi a
   fine stagione appende gli scarpini». Ora nella stagione d'addio niente riquadro del mercato invernale e niente quattro voci
   di WEEKLY_EVENTS (grande club che ti segue, osservatori stranieri, offerta da 15M respinta, rinnovo del direttore sportivo).
   Le voci col procuratore avevano gia' `_mktOk`.
testi-1514 ha il braccio G (verde 0 voci su 4, rosso 4 su 4). Verdi: mercato-621, mercato-635, voci-1395, career-critical,
test:logic, save-compat, lingua-1426.

## 1514c — ultima coppia di carriere
Due carriere nuove (FC Zebre dai 31 a 35 con fascia per merito; FC Felsineo dai 33 a 35): corretti in gioco ex capitano, sfide,
saluti, niente rinnovo ne' voci di mercato nell'addio. Un solo testo ancora contro i fatti: dopo una vittoria a 35 anni, addio
annunciato, il giornalista chiede «Con questa forma smagliante, il mercato estivo si scalda. Ne sei consapevole?». Ora la domanda
(src/07 INTERVIEW_QS) non esce nella stagione d'addio; testi-1514 braccio G conta 5 testi. Verdi: testi-1514, domande-1352,
interviste-211. Il blocco veterani si chiude qui: la seconda coppia di carriere non ha trovato altre famiglie.
