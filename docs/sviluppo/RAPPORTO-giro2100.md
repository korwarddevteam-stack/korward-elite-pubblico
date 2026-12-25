# Giro 2100 — lo svincolato non ha mister né compagni

**Origine:** coordinatore 25/12, segnalazione del thread «Trovare errori giocando carriere intere» sulla 7.999.698 (Antonio 25/12 «spingi sull'acceleratore»).

**Ci si arriva giocando: sì.** Guardiano, braccio A:
- partenza: ultima stagione di contratto, fiducia 10, riserva;
- la stagione si chiude dal banco (`avanza912` alla W.39, poi `startNewSeason`);
- risultato: alla S.3 l'eroe è svincolato e il tasto «⏸ Fermati un anno» c'è e funziona.

**Prima** (braccio rosso, stesso percorso):
- la Home diceva «⚽ GIOCA VS FC FIRENZE», cioè la gara del club lasciato;
- sulla Home c'era la card «Lo spogliatoio cambia», con l'ex capitano che dice «lascio a voi lo spogliatoio»;
- «Vivi la settimana» proponeva i momenti di carriera («Il Sorpasso», «L'Ultimatum» del mister: la fase «lotta» vale per riserva e fiducia sotto 55, anche senza squadra);
- restavano gli impulsi coi compagni (torneo di padel), i dialoghi proattivi del mister, le saghe del club e le notizie del rivale «Forse diventerà un tuo compagno?».

**Correzione** (`svincolato2100` in src/17, rosso `window.__CPM_NO_G2100`):
- **Settimana vissuta:** è una settimana da solo, 7 testi in `SVINC2100`, scelti dal seme e mai uguali a quello della settimana prima. Nessun effetto sui numeri: crescita e forma restano quelle dell'anno fermo del giro 913.
- **Scene del club spente:**
  - momenti di carriera;
  - saghe;
  - dialoghi proattivi del mister;
  - card dei saluti dello spogliatoio (src/08);
  - notizie del rivale su «tuo compagno» e «Momento tuo».
- **Home:** con la gara del club lasciato in settimana il tasto dice «⏭️ Avanza settimana · Senza squadra: il campionato va avanti senza di te». Il tocco avanza senza aprire il prompt della partita: la gara si simula senza di te, come col tasto Avanza di prima.
- **Nazionale:** invariata (lo svincolato era già escluso).

**Guardiano:** `npm run svincolato-2100` (verde + rosso, «Fermati un anno» col tasto vero, estrazione dei momenti forzata a «esce sempre» per 4 settimane).

**Controlli verdi:** svincolato-913, svincolato-198, svincolato-264, agente-198, compagni-437 (verde col verde, rosso col rosso), nazionale-155, testi-1828, career-critical, test:logic, save-compat.

**Voce:** a S.3 la Home dello svincolato mostra ancora la card «CAMPIONI! FC Zebre · Stagione 2 · 🎉 Festeggia» del titolo vinto l'anno prima col club lasciato. È vera (lui c'era), ma la festa arriva da svincolato. Non toccata.
