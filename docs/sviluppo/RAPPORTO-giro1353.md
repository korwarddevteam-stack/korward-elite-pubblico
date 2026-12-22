# Giro 1353 · PO-1580 · La carriera lunga dice i fatti

Richiesta (coordinatore 22/12 sera, «Sì alla tua proposta sulla carriera lunga»): albo d'oro, record, premi e statistiche di
carriera confrontati coi fatti in carriere lunghe con trasferimenti; correggere solo i difetti che si riproducono.

## Come si e' misurato
Sonda `tests/visual/misura-carriera-1353.mjs`: carriera vera coi gestori del gioco, trasferimento vero ogni N stagioni.
Due carriere da 10 stagioni: FC Bologna OVR 70 a 19 anni (poi Belgio, Portogallo, Germania) e FC Manchester OVR 82 (poi un altro
club inglese, poi Spagna). Ricontati a ogni fine stagione: gol, assist e presenze di stagione contro le partite giocate,
totali di carriera contro la somma dello storico, trofei contro classifica finale e coppe, premi, record, ruolo.

Coerenti: totali di carriera = somma dello storico in tutte le 20 stagioni; gol di stagione = gol delle partite; trofei di
campionato solo col club primo; record di stagione aggiornati al passaggio di stagione; premi giovani fino ai 23 anni.

## Contraddizioni trovate e corrette (riprodotte)
1. **Trofei a uno svincolato.** Contratto scaduto e mai rinnovato: il gioco dice «sei svincolato e non puoi giocare con il
   club» e infatti 0 presenze, ma in bacheca entravano lo scudetto e la Coppa vinti da quel club (misurato: tre stagioni
   svincolato, due campionati e due coppe; l'albo segnava il titolo come tuo). Ora una stagione giocata TUTTA da svincolato
   non da' trofei di club (restano quelli della Nazionale) e nell'albo non conta come tuo titolo ne' come tuo piazzamento.
   Chi firma a meta' stagione non cambia.
2. **Record e gol per stagione raddoppiati a stagione chiusa.** Nella scheda Carriera, fra la chiusura della stagione e
   «Inizia stagione», i gol della stagione si sommavano due volte (storico + stagione in corso): «Record: 40» con 20 gol.
3. **«Primavera» per un professionista.** Col ruolo piu' basso (fiducia del mister sotto 40) un professionista di OVR 89
   risultava «Primavera» nel Profilo, nella scheda Carriera e nel confronto dell'offerta. Ora «fuori rosa».

## Non corretti (da segnalare)
- La stagione da svincolato resta nello storico col nome dell'ultimo club e 0 presenze.
- Nella stagione da svincolato gli avvisi delle gare simulate del club (anche «COPPA VINTA») arrivano lo stesso.

## Guardiano
`npm run carriera-1353` (tests/visual/carriera-1353.mjs): stagione intera da svincolato col club campione (nessun trofeo di
club), scheda Carriera a stagione chiusa (record = gol della stagione), funzioni pure e punti fermi nel sorgente. Rosso
`window.__CPM_NO_G1353` (env `CPM_NO_G1353=1`): 4 controlli falliti («record 40 con 20 gol»).

Girati: carriera-1353 (verde + rosso), albo-122, albo-340, albo-mix, svincolato-198, svincolato-264, svincolato-913,
career-critical, test:logic, save-compat. Non girati: gate completo, partita-vera.
