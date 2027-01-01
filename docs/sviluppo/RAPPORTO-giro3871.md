# Giro 3871 — il ponte fra le stagioni, versione stretta

Richiesta di Antonio (1/1): «curare il ponte tra una stagione e un'altra. Non deve essere un'accettata, ma deve essere un qualcosa di
sfumato che ti porta da una stagione all'altra, sempre tramite racconto. Nulla nel gioco deve essere duro, ma raccontato.»
E: «le cose più semplici mettile in campo subito, quelle che ritieni più complicate post produzione.»

## Come l'ho vissuto (robot che tocca i tasti veri della Home, `misura-3871.mjs`)
Salvataggio S5 al FC Frankfurt in prestito dal FC Rotterdam Kralingen, dalla settimana 36 alla 3 della stagione 6, due giri:
rientro dal prestito e resto al club.

Buono, da non toccare: ultime partite, galà, premi, bilancio col mister e il presidente, «Inizia stagione 6», apertura a passi.

Dove si sentiva il taglio:
1. Subito dopo il passaggio, un avviso piatto «🆕 Nuova stagione iniziata!».
2. I verdetti della stagione chiusa uscivano come avvisi secchi DOPO l'apertura («❌ Mancato: Segna 10 gol col nuovo club · ✅ …»,
   «🎯 RECORD PERSONALE! 6 assist»): la stagione vecchia rientrava dalla finestra quando la nuova era già partita.
3. Il passo «La tua estate» diceva solo «Il campionato è finito e il ritiro è ancora lontano», senza un fatto della stagione chiusa.
4. A settimana 1 un evento raro («Non mi era mai successo») arrivava prima dell'apertura della stagione.
5. A settimana 2, prima di ogni partita, lo spogliatoio parlava delle gare di maggio («ti deve una cena: 2 assist nelle ultime gare»,
   «Dopo un gol importante…»).

## Cosa cambia (rosso `__CPM_NO_G3871`)
- Il passaggio scrive i fatti della stagione chiusa in `p.ponte3871` (piazzamento, Europa, promozione/retrocessione, coppa, gol, assist,
  partite, record, obiettivi centrati e mancati; campo facoltativo, nessun cambio di salvataggio).
- Il passo «La tua estate» li racconta (`ponte3871`, src/03) prima della domanda: «Campioni in …», «La retrocessione brucia ancora…»,
  «10 gol e 6 assist in 25 partite: mai così tanti assist in una stagione», «Un solo obiettivo è sfuggito: «…». Il club se lo
  ricorda.» Col rientro dal prestito i titoli li racconta già il saluto del club (giro 3814) e il piazzamento non si ripete.
- Al passaggio: «☀️ È finita un'altra stagione. L'estate ti aspetta.» al posto di «Nuova stagione iniziata!»; tolti gli avvisi
  degli obiettivi e dei record (restano contratto, cambio di panchina, coppa europea, retrocessione/promozione, investimenti).
- «Non mi era mai successo» non esce a settimana 1 (dalla seconda stagione).
- Lo spogliatoio conta solo le gare della stagione in corso: cena/sostegno (le gare giocate in diretta non portano la stagione, si
  contano le ultime `p.matches`) e cinque eventi che leggono «l'ultima gara» (gol importante, sconfitta, mister furioso, tensione,
  tifosi) aspettano la prima partita dell'anno nuovo.

Foto: `giri/3871/estate-rientro.jpg` (passo «La tua estate» al rientro), `giri/3871/bilancio.jpg`.

## Prove
- Guardiano nuovo `npm run ponte-3871` (tre fini stagione vere: titolo con record e obiettivo mancato, retrocessione, rientro dal
  prestito): verde 3/3; rosso (`CPM_NO_G3871=1`) cade con 22 guasti. Nella riga della MAPPA accanto a `passaggi-3816`.
- Verdi: test:logic 81/81, save-compat 15/15, career-critical (13 prove, a pezzi), coppa-662, momenti-3519 10/10, testi-1845,
  passaggi-3816 A e B, mappa-unica. Non girati: gate completo e partita-vera (non tocco motore né partita).

## Visto e lasciato com'è
- Rientro dal prestito: l'avviso «QUALIFICATO IN KCC» parla della coppa del club del prestito anche se torni al club madre
  (esistente prima, non riprodotto sul club madre; da guardare a parte).
- A settimana 2 un'offerta ufficiale di un altro club arriva subito dopo l'apertura: mercato, non ponte.

## Progetto per dopo la produzione (non costruito: serve il sì di Antonio, una cosa alla volta)
1. **Le ultime settimane annunciano la prossima** (W36-38): il procuratore accenna alle voci di mercato vere, il mister parla del
   ritiro, il capitano del ritiro d'estate. Tocca i racconti di settimana, nessuna schermata.
2. **Estate in tre giorni raccontati** invece di un passo: vacanza/preparazione/scuola calcio diventano tre momenti brevi con
   famiglia e città (lega «Prima notte in una città nuova» e «La città nuova»).
3. **Scena 3D del ritorno**: l'eroe arriva al centro sportivo il primo giorno di raduno, saluti coi compagni rimasti (nuova scena,
   registro della regia).
4. **Numeri che si azzerano con una parola**: la pagina Carriera mostra «stagione 6 al via · l'anno scorso 10 gol» invece di zeri
   secchi nelle prime settimane.
5. **Anniversari**: a un anno da un titolo o da un gol decisivo, un compagno o un tifoso lo ricorda.
