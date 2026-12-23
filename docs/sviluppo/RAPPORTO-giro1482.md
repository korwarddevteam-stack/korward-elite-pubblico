# Giro 1482 · PO-1712 — la Nazionale gioca senza di te quando sei infortunato

**Visto con la sonda** `misura-racconti-1480.mjs` (STAG=2 OVR=78 INFORT=2:34:8, eroe fermo 8 settimane dalla W.34):
l'eroe ai box giocava la qualificazione della W.35 («Ultima: Italia 1-1 Turchia (con te in campo)», zona mista
«Hai segnato ma la squadra non ha vinto») e le gare 2 e 3 del girone dell'Europeo alla W.39 («Oggi l'assist l'hai fatto tu»).

**Causa.** `simulateEuroMondialeMatch` e `simulateNationsCupMatch` (src/18) davano sempre all'eroe gol, assist e voto
(`_pSimStats` + `votoSimEroe`), e `onMatchEnd` contava la presenza e apriva l'intervista. Le amichevoli lo facevano già
giusto (Avanza, 7.8.28: «la Nazionale gioca senza di te»).

**Correzione (un punto per percorso).**
- `assente1482(p)` (src/17): infortunato con settimane da scontare.
- Nelle due simulazioni: gol e assist 0, niente voto, `assente1482:true` sul risultato, avviso «giocata senza di te (sei infortunato)».
- `onMatchEnd`, rami qualificazione/girone/eliminazione/Coppa delle Nazioni: presenza +0, voce dello storico con `assente:true`,
  cammino delle qualificazioni registrato senza «con te in campo», nessuna intervista. Il torneo va avanti uguale (risultato contato).
- Storico «Partite in Nazionale»: «· senza di te» al posto di «· simulata»; il conteggio delle presenze di stagione per il CT
  (`_natStag782`) salta le gare senza di te.
- Non cambiano regole del torneo, morale, popolarità, trofei (la squadra vince anche senza di te).

**Guardiano** `npm run testi-1482` (rosso `__CPM_NO_G1482`): due gare vere dal percorso vero (`C.step` con `__CPM_SIM_NAT`),
girone dell'Europeo e Coppa delle Nazioni, eroe infortunato. Verde: presenze 6→6, storico `assente`, gol/assist 0, voto nullo,
nessuna intervista, torneo 0→1. Rosso: presenze 6→7 e intervista aperta (loss/win).

**Controlli girati (tutti verdi):** testi-1482 (verde+rosso), testi-1481, mondiale-706, nazionale-155, cammino-440, career-critical, test:logic, save-compat. Non girati: gate 14/14 e partita-vera (il percorso dal vivo non cambia).

Voce nuova: il tasto «Gioca» di una gara della Nazionale da infortunato non è stato verificato in questo giro.
