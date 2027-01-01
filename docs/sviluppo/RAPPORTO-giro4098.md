# Giro 4098 (PO-4325) — Procuratori e procuratrici diversi

Richiesta di Antonio (01/01/2027 01:07): «può esserci anche un procuratore donna. Vedo sempre lo stesso quasi
per tutte le carriere, il famoso Lanzi. È bene cambiare, non deve essere ripetitivo il gioco.»

## Causa misurata
- Il nome del procuratore era `AGENT_NAME_POOL[hashStr(nome del giocatore) % 8]`: otto nomi, tutti uomini.
  Chi rifà la carriera con lo stesso nome ritrova sempre la stessa persona (per il nome di Antonio: Fabio Lanzi).
- Il ritratto veniva da 6 volti soli (staff maschile).
- Il procuratore non ha un corpo 3D in nessuna scena (solo il telefono con la scritta): nessun modello nuovo.

## Correzione
- `AGENTI4098` (src/06): 40 persone inventate, 17 uomini e 23 donne, in 10 Paesi, ognuna con volto fisso
  (ritratti staff esistenti, polo grigia, aspetto curato; le donne dai 25 volti femminili già verificati) e una
  voce (diretta, calorosa, formale, ironica) che apre i suoi discorsi.
- Scelta una tantum alla prima assegnazione, salvata nella carriera (campi additivi `agent.sesso/naz/voce`):
  ~88% del Paese del giocatore, ~12% dall'estero. Il catalogo «Cambia procuratore» propone persone diverse.
- Carriere già iniziate: tengono il loro (anche «Fabio Lanzi»). Nessun cambio di soldi: archetipi e prezzi uguali.
- Testi al femminile (`femProc4098` + strato su React.createElement in src/19): «la tua procuratrice»,
  «Scelgo lei», «Economica», «Ambiziosa», telefono «PROCURATRICE»; inglese con she/her (90 voci in zz-correzioni).
- I ritratti delle procuratrici non si usano per le giornaliste.

## Misure
- 300 carriere col nome «Mario Rossi»: 29 persone diverse, la più frequente 16,3% (prima: 1 persona, 100%),
  donne 58%, del Paese 87%.
- Guardiano `npm run procuratori-4098` (verde + rosso `__CPM_NO_G4098`): distribuzione, giornaliste, carriera
  nuova stabile dopo due riaperture, testi femminili e ritratto, vecchio salvataggio con Lanzi.
- Verdi: career-critical, save-compat, test:logic (81), lingua-3410, audit-copyright, asset-pubblici,
  sotto-2466, funzioni-2467, doppioni-2525 (adattato: la scheda può chiamarsi «Procuratrice»), agent-relation,
  agent-lifecycle, agente-1007, agente-cuore, contratto-438, home-066, passaggi-2391, procuratore-673,
  riepilogo-2119, salto-1060, testo-grande-400.
- Rossi anche su main senza questo giro (identici): affari-2796 (F primavera 384x758 grande), doppio-1935
  («Salta il galà» non giudicato).

## Fuori ambito / note
- Dopo «Chiudo il rapporto» il gioco riassegna subito un procuratore (comportamento di prima, non toccato).
- GAME_VERSION non toccata (rilascio automatico).
